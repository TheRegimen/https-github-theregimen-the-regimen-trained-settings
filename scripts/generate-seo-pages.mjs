import { mkdir, readFile, writeFile } from 'node:fs/promises'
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
import { render } from '../dist-ssr/entry-server.js'

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(scriptDirectory, '..')
const distDirectory = path.join(projectRoot, 'dist')
const indexPath = path.join(distDirectory, 'index.html')
const template = await readFile(indexPath, 'utf8')
const isVercelPreview = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production'
const indexingMode = isVercelPreview ? 'disabled' : 'homepage'
const sitemapPages = getSitemapPages(!isVercelPreview)
const markerPattern = /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/
const rootPattern = /<div id="root"><\/div>/
const routePages = [...seoPages, notFoundSeoPage]

if (!markerPattern.test(template)) {
  throw new Error('SEO head markers were not found in the built index.html.')
}

if (!rootPattern.test(template)) {
  throw new Error('The empty React root was not found in the built index.html.')
}

for (const page of routePages) {
  const routeHead = `<!-- SEO_HEAD_START -->\n${renderSeoHead(page, {
    indexable: !isVercelPreview,
  })}\n    <!-- SEO_HEAD_END -->`
  const prerenderedMarkup = render(page.path)
  const html = template
    .replace('data-search-indexing="disabled"', `data-search-indexing="${indexingMode}"`)
    .replace(markerPattern, routeHead)
    .replace(rootPattern, `<div id="root">${prerenderedMarkup}</div>`)
  const outputPath = page.path === '/'
    ? indexPath
    : page.path === '/404'
      ? path.join(distDirectory, '404.html')
      : path.join(distDirectory, `${page.path.slice(1)}.html`)

  await mkdir(path.dirname(outputPath), { recursive: true })
  await writeFile(outputPath, html, 'utf8')
}

if (sitemapPages.length) {
  const urls = sitemapPages
    .map((page) => `  <url>
    <loc>${getCanonicalUrl(page.path)}</loc>
  </url>`)
    .join('\n')
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
  await writeFile(path.join(distDirectory, 'sitemap.xml'), sitemap, 'utf8')
}

const robots = sitemapPages.length
  ? `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`
  : `User-agent: *
Allow: /
`

await writeFile(path.join(distDirectory, 'robots.txt'), robots, 'utf8')

console.log(
  `Generated pre-rendered HTML for ${routePages.length} routes with ${sitemapPages.length} sitemap URLs.`,
)
