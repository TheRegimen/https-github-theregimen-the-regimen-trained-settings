import { getCanonicalUrl, getSitemapPages, siteUrl } from '../src/data/seoData.js'

const key = 'regimen-indexnow-2026'
const keyLocation = `${siteUrl}/${key}.txt`
const urlList = getSitemapPages().map((page) => getCanonicalUrl(page.path))

if (!urlList.length) {
  console.log('No indexable sitemap URLs to submit to IndexNow.')
  process.exit(0)
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
  },
  body: JSON.stringify({
    host: new URL(siteUrl).host,
    key,
    keyLocation,
    urlList,
  }),
})

if (!response.ok) {
  const responseBody = await response.text()
  throw new Error(
    `IndexNow notification failed (${response.status}): ${responseBody}`,
  )
}

console.log(`Notified IndexNow about ${urlList.length} public URLs.`)
