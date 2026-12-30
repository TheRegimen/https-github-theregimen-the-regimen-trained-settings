import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  getCanonicalUrl,
  getSitemapPages,
  notFoundSeoPage,
  renderSeoHead,
  seoPages,
  siteUrl,
} from '../src/data/seoData.js'
import { googleReviewsData } from '../src/data/googleReviewsData.js'
import { isGroupClassReview } from '../src/data/reviewScope.js'
import { business, groupClasses } from '../src/data/siteData.js'

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(scriptDirectory, '..')
const distDirectory = path.join(projectRoot, 'dist')
const routePages = [...seoPages, notFoundSeoPage]
const knownPaths = new Set(routePages.map((page) => page.path))
const isVercelPreview = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production'
const indexingMode = isVercelPreview ? 'disabled' : 'homepage'
const failures = []

function fail(message) {
  failures.push(message)
}

function outputPathFor(page) {
  if (page.path === '/') {
    return path.join(distDirectory, 'index.html')
  }

  if (page.path === '/404') {
    return path.join(distDirectory, '404.html')
  }

  return path.join(distDirectory, `${page.path.slice(1)}.html`)
}

function matchValue(html, pattern) {
  return html.match(pattern)?.[1] || ''
}

function normalizeInternalHref(href) {
  if (!href?.startsWith('/') || href.startsWith('//')) {
    return null
  }

  const pathname = href.split(/[?#]/, 1)[0].replace(/\/+$/, '') || '/'

  if (/\.[a-z0-9]{2,5}$/i.test(pathname)) {
    return null
  }

  return pathname
}

function collectSchemaTypes(value, types = new Set()) {
  if (Array.isArray(value)) {
    value.forEach((item) => collectSchemaTypes(item, types))
    return types
  }

  if (!value || typeof value !== 'object') {
    return types
  }

  const schemaType = value['@type']
  if (Array.isArray(schemaType)) {
    schemaType.forEach((type) => types.add(type))
  } else if (schemaType) {
    types.add(schemaType)
  }

  Object.values(value).forEach((item) => collectSchemaTypes(item, types))
  return types
}

const rows = []
const linksByPath = new Map()

for (const page of routePages) {
  const filePath = outputPathFor(page)
  let html = ''

  try {
    html = await readFile(filePath, 'utf8')
  } catch {
    fail(`${page.path}: generated HTML file is missing.`)
    continue
  }

  const title = matchValue(html, /<title>([\s\S]*?)<\/title>/i)
  const description = matchValue(
    html,
    /<meta name="description" content="([\s\S]*?)"\s*\/?>/i,
  )
  const robots = matchValue(
    html,
    /<meta name="robots" content="([\s\S]*?)"\s*\/?>/i,
  )
  const googlebot = matchValue(
    html,
    /<meta name="googlebot" content="([\s\S]*?)"\s*\/?>/i,
  )
  const bingbot = matchValue(
    html,
    /<meta name="bingbot" content="([\s\S]*?)"\s*\/?>/i,
  )
  const canonical = matchValue(
    html,
    /<link rel="canonical" href="([\s\S]*?)"\s*\/?>/i,
  )
  const h1Count = (html.match(/<h1(?:\s|>)/gi) || []).length
  const mainCount = (html.match(/<main(?:\s|>)/gi) || []).length
  const expectedRobots = !isVercelPreview && page.path === '/' ? 'index, follow' : 'noindex, follow'
  const schemaText = matchValue(
    html,
    /<script id="route-structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/i,
  )

  if (!title) fail(`${page.path}: title is missing.`)
  if (!description) fail(`${page.path}: meta description is missing.`)
  if (canonical !== getCanonicalUrl(page.path)) {
    fail(`${page.path}: canonical URL is missing or incorrect.`)
  }
  if (robots !== expectedRobots) {
    fail(`${page.path}: expected a ${expectedRobots} robots directive.`)
  }
  if (googlebot !== robots) {
    fail(`${page.path}: Googlebot directive differs from the robots directive.`)
  }
  if (bingbot !== 'noindex, follow') {
    fail(`${page.path}: expected a Bingbot noindex directive.`)
  }
  if (!html.includes(`data-search-indexing="${indexingMode}"`)) {
    fail(`${page.path}: client and rendered indexing modes do not match.`)
  }
  if (h1Count !== 1) fail(`${page.path}: expected exactly one pre-rendered H1; found ${h1Count}.`)
  if (mainCount !== 1) fail(`${page.path}: expected exactly one pre-rendered main element; found ${mainCount}.`)
  if (html.includes('<div id="root"></div>')) {
    fail(`${page.path}: React root is still an empty app shell.`)
  }

  const imageTags = html.match(/<img\b[^>]*>/gi) || []
  imageTags.forEach((tag, index) => {
    if (!/\salt="[^"]*"/i.test(tag)) {
      fail(`${page.path}: image ${index + 1} is missing an alt attribute.`)
    }
  })

  try {
    const schema = JSON.parse(schemaText)
    const schemaTypes = collectSchemaTypes(schema)
    if (schemaTypes.has('FAQPage')) {
      fail(`${page.path}: obsolete FAQPage rich-result markup is present.`)
    }
    const businessEntity = schema['@graph']?.find(
      (entry) => entry['@type'] === 'ExerciseGym',
    )
    const expectedPhone = `+1-${business.primaryPhone.number}`
    if (businessEntity?.telephone !== expectedPhone) {
      fail(`${page.path}: structured business phone is not the canonical public number.`)
    }
    const offers = businessEntity?.hasOfferCatalog?.itemListElement ?? []
    if (offers.length !== 1 || offers[0]?.itemOffered?.name !== groupClasses.name) {
      fail(`${page.path}: the structured offer catalog must list Group Classes only.`)
    }
  } catch {
    fail(`${page.path}: JSON-LD is missing or invalid.`)
  }

  const internalLinks = new Set(
    [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>/gi)]
      .map((match) => normalizeInternalHref(match[1]))
      .filter(Boolean),
  )

  internalLinks.forEach((href) => {
    if (!knownPaths.has(href)) {
      fail(`${page.path}: internal link points to an unknown route (${href}).`)
    }
  })

  linksByPath.set(page.path, internalLinks)
  rows.push({ page, title, description })
}

const indexableRows = rows.filter(({ page }) => page.indexable !== false)

for (const field of ['title', 'description']) {
  const grouped = new Map()
  indexableRows.forEach((row) => {
    grouped.set(row[field], [...(grouped.get(row[field]) || []), row.page.path])
  })
  grouped.forEach((paths, value) => {
    if (paths.length > 1) {
      fail(`Duplicate ${field} on ${paths.join(', ')}: ${value}`)
    }
  })
}

const reachable = new Set(['/'])
const queue = ['/']

while (queue.length) {
  const current = queue.shift()
  for (const linkedPath of linksByPath.get(current) || []) {
    if (!reachable.has(linkedPath)) {
      reachable.add(linkedPath)
      queue.push(linkedPath)
    }
  }
}

seoPages
  .filter((page) => page.indexable !== false)
  .forEach((page) => {
    if (!reachable.has(page.path)) {
      fail(`${page.path}: indexable route is orphaned from crawlable internal links.`)
    }
  })

const sitemap = await readFile(path.join(distDirectory, 'sitemap.xml'), 'utf8').catch((error) => {
  if (error.code === 'ENOENT') return null
  throw error
})
const sitemapUrls = [...(sitemap ?? '').matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (match) => match[1],
)
const expectedSitemapUrls = getSitemapPages(!isVercelPreview).map((page) => getCanonicalUrl(page.path))

if (!expectedSitemapUrls.length && sitemap !== null) {
  fail('A sitemap must be omitted when there are no sitemap URLs.')
}
if (JSON.stringify(sitemapUrls) !== JSON.stringify(expectedSitemapUrls)) {
  fail('Sitemap URLs do not exactly match the intended canonical indexable routes.')
}
if (sitemap && /<lastmod>/i.test(sitemap)) {
  fail('Sitemap contains lastmod values without page-level modification tracking.')
}

const robots = await readFile(path.join(distDirectory, 'robots.txt'), 'utf8')
if (!/^User-agent: \*$/m.test(robots) || !/^Allow: \/$/m.test(robots)) {
  fail('Production robots.txt does not allow crawling.')
}
if (expectedSitemapUrls.length && !robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) {
  fail('Production robots.txt does not advertise the canonical sitemap.')
}
if (!expectedSitemapUrls.length && /^Sitemap:/im.test(robots)) {
  fail('robots.txt advertises an unpublished sitemap.')
}
if (/^\s*Disallow:\s*\//im.test(robots)) {
  fail('robots.txt blocks crawlers from seeing noindex directives.')
}

const vercelConfig = JSON.parse(await readFile(path.join(projectRoot, 'vercel.json'), 'utf8'))
const indexingHeaders = vercelConfig.headers.flatMap(({ source, headers }) =>
  headers
    .filter(({ key }) => key.toLowerCase() === 'x-robots-tag')
    .map(({ value }) => [source, value]),
)
const expectedIndexingHeaders = [['/', 'bingbot: noindex'], ['/(.+)', 'noindex']]
if (JSON.stringify(indexingHeaders) !== JSON.stringify(expectedIndexingHeaders)) {
  fail('Vercel robots headers do not match the homepage-only indexing policy.')
}

const previewHead = renderSeoHead(seoPages[0], { indexable: false })
if (!previewHead.includes('content="noindex, follow"')) {
  fail('Preview metadata does not expose a crawlable noindex directive.')
}

const combinedHtml = (
  await Promise.all(routePages.map((page) => readFile(outputPathFor(page), 'utf8')))
).join('\n')
const forbiddenFacts = [
  [/crossfitrejoice\.com/i, 'retired crossfitrejoice.com domain'],
  [/1225\s+boze?man\s+rd/i, 'previous 1225 Bozman/Bozeman address'],
  [/\b(?:kids?|youth|personal[\s-]+(?:train(?:ing|ers?)|coaching)|nutrition|regimen cup)\b/i, 'retired program or event content'],
  [/\/(?:events|resources|guides|sponsorships-vendors-donations)(?=[/"?#<]|$)/i, 'retired Events or Resources URL'],
]

forbiddenFacts.forEach(([pattern, label]) => {
  if (pattern.test(combinedHtml)) {
    fail(`Generated HTML still contains the ${label}.`)
  }
})

if (googleReviewsData.reviews.some((review) => !isGroupClassReview(review.text))) {
  fail('The checked-in Google review snapshot contains content outside the live group class offering.')
}

const retiredMedia = /^(?:kids-class-|nutrition-|resource-|event-regimen-cup-|social-events\.)/
const builtMedia = await readdir(path.join(distDirectory, 'media', 'v1'))
if (builtMedia.some((name) => retiredMedia.test(name))) {
  fail('Retired program, event, or resource media is still packaged in the live build.')
}

if (failures.length) {
  console.error(`SEO audit failed with ${failures.length} issue(s):`)
  failures.forEach((message) => console.error(`- ${message}`))
  process.exit(1)
}

console.log(
  `SEO audit passed: ${routePages.length} pre-rendered routes, ${expectedSitemapUrls.length} sitemap URLs, unique metadata, valid schema, and no orphaned indexable pages.`,
)
