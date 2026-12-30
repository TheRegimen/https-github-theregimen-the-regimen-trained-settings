import { useEffect } from 'react'
import { track } from '@vercel/analytics/react'
import { business } from '../data/siteData'

function identifyEvent(anchor) {
  const rawHref = anchor.getAttribute('href') || ''

  if (rawHref.startsWith('tel:')) {
    return ['phone_click', { location: 'website' }]
  }

  if (rawHref.startsWith('mailto:')) {
    return ['email_click', { location: 'website' }]
  }

  if (anchor.href === business.mapsUrl) {
    return ['directions_click', { destination: 'wylie_gym' }]
  }

  if (anchor.href === business.googleReviewsUrl) {
    return ['google_reviews_click', { location: 'website' }]
  }

  if (rawHref === '/contact') {
    return [
      'contact_cta_click',
      { source_path: window.location.pathname.slice(0, 80) || '/' },
    ]
  }

  return null
}

export function ConversionAnalytics() {
  useEffect(() => {
    function handleClick(event) {
      const anchor = event.target.closest('a')

      if (!anchor) {
        return
      }

      const analyticsEvent = identifyEvent(anchor)

      if (analyticsEvent) {
        track(...analyticsEvent)
      }
    }

    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('click', handleClick)
    }
  }, [])

  return null
}
