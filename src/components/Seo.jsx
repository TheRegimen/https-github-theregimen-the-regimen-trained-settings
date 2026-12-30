import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  buildStructuredData,
  defaultSocialImage,
  getCanonicalUrl,
  getRobotsDirective,
  getSeoPage,
} from '../data/seoData'

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector)

  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }

  Object.entries(attributes).forEach(([name, value]) => {
    element.setAttribute(name, value)
  })
}

function updateMeta(page) {
  const canonicalUrl = getCanonicalUrl(page.path)
  const socialImage = page.socialImage || defaultSocialImage
  const indexable = document.documentElement.dataset.searchIndexing === 'homepage'
  const robots = getRobotsDirective(page, indexable)
  const canonical = document.head.querySelector('link[rel="canonical"]')
  const structuredData = document.head.querySelector('#route-structured-data')

  document.title = page.title

  if (canonical) {
    canonical.setAttribute('href', canonicalUrl)
  }

  upsertMeta('meta[name="description"]', {
    name: 'description',
    content: page.description,
  })
  upsertMeta('meta[name="robots"]', {
    name: 'robots',
    content: robots,
  })
  upsertMeta('meta[name="googlebot"]', {
    name: 'googlebot',
    content: robots,
  })
  upsertMeta('meta[property="og:title"]', {
    property: 'og:title',
    content: page.title,
  })
  upsertMeta('meta[property="og:type"]', {
    property: 'og:type',
    content: page.ogType || 'website',
  })
  upsertMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: page.description,
  })
  upsertMeta('meta[property="og:url"]', {
    property: 'og:url',
    content: canonicalUrl,
  })
  upsertMeta('meta[property="og:image"]', {
    property: 'og:image',
    content: socialImage.url,
  })
  upsertMeta('meta[property="og:image:secure_url"]', {
    property: 'og:image:secure_url',
    content: socialImage.url,
  })
  upsertMeta('meta[property="og:image:type"]', {
    property: 'og:image:type',
    content: socialImage.type,
  })
  upsertMeta('meta[property="og:image:width"]', {
    property: 'og:image:width',
    content: String(socialImage.width),
  })
  upsertMeta('meta[property="og:image:height"]', {
    property: 'og:image:height',
    content: String(socialImage.height),
  })
  upsertMeta('meta[property="og:image:alt"]', {
    property: 'og:image:alt',
    content: socialImage.alt,
  })
  upsertMeta('meta[name="twitter:title"]', {
    name: 'twitter:title',
    content: page.title,
  })
  upsertMeta('meta[name="twitter:description"]', {
    name: 'twitter:description',
    content: page.description,
  })
  upsertMeta('meta[name="twitter:image"]', {
    name: 'twitter:image',
    content: socialImage.url,
  })
  upsertMeta('meta[name="twitter:image:alt"]', {
    name: 'twitter:image:alt',
    content: socialImage.alt,
  })

  if (structuredData) {
    structuredData.textContent = JSON.stringify(buildStructuredData(page))
  }
}

export function Seo() {
  const location = useLocation()

  useEffect(() => {
    updateMeta(getSeoPage(location.pathname))
  }, [location.pathname])

  return null
}
