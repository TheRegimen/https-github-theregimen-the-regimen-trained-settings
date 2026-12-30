import { business, groupClasses } from './siteData.js'
import { serviceLandingPages } from './serviceLandingData.js'

export const siteUrl = 'https://www.theregimentrained.com'

function socialImage(name, alt) {
  return {
    url: `${siteUrl}/media/v1/social-${name}.jpg`,
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt,
  }
}

const servicePageMetadata = {
  'group-fitness-wylie-tx': {
    title: 'What to Expect at Group Fitness Classes in Wylie | The Regimen',
    description:
      'Learn how a group fitness class at The Regimen Trained in Wylie works, from the warm-up and movement demonstrations to choosing the right pace.',
    socialImage: socialImage(
      'services',
      'Coach-led group fitness classes at The Regimen Trained in Wylie, Texas',
    ),
    service: {
      name: groupClasses.name,
      description: groupClasses.description,
    },
  },
  'functional-fitness-wylie-tx': {
    title: 'How Functional Fitness Works | The Regimen Trained',
    description:
      'See how The Regimen Trained combines strength, conditioning, and movement practice in its coach-led group classes in Wylie, TX.',
    socialImage: socialImage(
      'home',
      'Functional fitness coaching at The Regimen Trained in Wylie, Texas',
    ),
  },
}

const serviceSeoPages = serviceLandingPages.map((page) => ({
  path: `/${page.slug}`,
  label: page.serviceName,
  ...servicePageMetadata[page.slug],
}))

export const seoPages = [
  {
    path: '/',
    label: 'Home',
    title: 'The Regimen Trained',
    description:
      'Build strength and confidence in coach-led functional fitness group classes at The Regimen Trained in Wylie, TX.',
    socialImage: socialImage(
      'home',
      'Members of The Regimen Trained community in Wylie, Texas',
    ),
  },
  {
    path: '/services',
    label: 'Our Services',
    title: 'Group Classes in Wylie, TX | The Regimen Trained',
    description:
      'Explore the coach-led group classes at The Regimen Trained in Wylie, TX. See how workouts are scaled and find a class time that works for you.',
    socialImage: socialImage(
      'services',
      'Coach-led group functional fitness at The Regimen Trained',
    ),
  },
  {
    path: '/coaches',
    label: 'Coaches',
    title: 'Functional Fitness Coaches in Wylie, TX | The Regimen',
    description:
      'Meet the experienced coaches at The Regimen Trained, a coaching-first functional fitness gym serving Wylie, Texas and nearby communities.',
    socialImage: socialImage(
      'coaches',
      'The Regimen Trained coaching team in Wylie, Texas',
    ),
  },
  {
    path: '/community',
    label: 'Our Community',
    title: 'Wylie Fitness Community | The Regimen Trained',
    description:
      'Get to know The Regimen Trained’s group fitness community in Wylie, TX through member reviews.',
    socialImage: socialImage(
      'community',
      'The Regimen Trained fitness community in Wylie, Texas',
    ),
  },
  {
    path: '/schedule',
    label: 'Schedule',
    title: 'Functional Fitness Class Schedule in Wylie, TX | The Regimen',
    description:
      'View the group class schedule at The Regimen Trained in Wylie, TX, including weekday classes and the Saturday community workout.',
    socialImage: socialImage(
      'schedule',
      'Members training together at The Regimen Trained',
    ),
  },
  {
    path: '/location',
    label: 'Location',
    title: 'Gym in Wylie, TX | The Regimen Trained Location',
    description:
      'Find The Regimen Trained at 1141 Bozman Rd, Unit 102, Wylie, TX 75098 for coach-led functional fitness group classes.',
    socialImage: socialImage(
      'location',
      'The Regimen Trained gym serving Wylie, Texas',
    ),
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Start Training in Wylie, TX | Contact The Regimen',
    description:
      'Contact The Regimen Trained in Wylie, Texas to ask about group classes, plan your first visit, or get membership help.',
    socialImage: socialImage(
      'contact',
      'The Regimen Trained fitness community in Wylie, Texas',
    ),
  },
  {
    path: '/cancel',
    label: 'Membership Cancellation',
    title: 'Membership Cancellation Request | The Regimen Trained',
    description:
      'Submit a membership cancellation request to The Regimen Trained in Wylie, Texas and receive confirmation from the gym team.',
    socialImage: socialImage(
      'cancel',
      'The Regimen Trained membership support',
    ),
    indexable: false,
    includeInSitemap: false,
  },
  {
    path: '/privacy',
    label: 'Privacy',
    title: 'Privacy Notice | The Regimen Trained',
    description:
      'Learn how The Regimen Trained handles information submitted through its website forms and the third-party services used on the site.',
    socialImage: socialImage(
      'contact',
      'The Regimen Trained fitness community in Wylie, Texas',
    ),
  },
  ...serviceSeoPages,
]

export const notFoundSeoPage = {
  path: '/404',
  label: 'Page Not Found',
  title: 'Page Not Found | The Regimen Trained',
  description:
    'The requested page could not be found. Return to The Regimen Trained website or contact the gym team in Wylie, Texas.',
  socialImage: socialImage(
    'not-found',
    'The Regimen Trained fitness community in Wylie, Texas',
  ),
  indexable: false,
  includeInSitemap: false,
}

export const defaultSocialImage = seoPages[0].socialImage

export function normalizeSeoPath(pathname) {
  if (!pathname || pathname === '/') {
    return '/'
  }

  return pathname.replace(/\/+$/, '') || '/'
}

export function getSeoPage(pathname) {
  const normalizedPath = normalizeSeoPath(pathname)
  return (
    seoPages.find((page) => page.path === normalizedPath) ||
    notFoundSeoPage
  )
}

export function getCanonicalUrl(pathname) {
  const normalizedPath = normalizeSeoPath(pathname)
  return normalizedPath === '/' ? `${siteUrl}/` : `${siteUrl}${normalizedPath}`
}

export function buildStructuredData(page) {
  const canonicalUrl = getCanonicalUrl(page.path)
  const pageSocialImage = page.socialImage || defaultSocialImage
  const businessId = `${siteUrl}/#business`
  const websiteId = `${siteUrl}/#website`
  const webpageId = `${canonicalUrl}#webpage`
  const primaryImageId = `${siteUrl}/#primaryimage`
  const serviceId = `${canonicalUrl}#service`

  const graph = [
    {
      '@type': 'ExerciseGym',
      '@id': businessId,
      name: business.name,
      alternateName: business.shortName,
      description:
        'A coach-led functional fitness gym offering group classes in Wylie, Texas.',
      url: `${siteUrl}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/media/v1/logo-960.webp`,
        width: 960,
        height: 540,
      },
      image: [
        pageSocialImage.url,
        `${siteUrl}/media/v1/social-community.jpg`,
        `${siteUrl}/media/v1/social-coaches.jpg`,
      ],
      telephone: `+1-${business.primaryPhone.number}`,
      email: business.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '1141 Bozman Rd, Unit 102',
        addressLocality: 'Wylie',
        addressRegion: 'TX',
        postalCode: '75098',
        addressCountry: 'US',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 32.9897584,
        longitude: -96.5197821,
      },
      hasMap: business.googleMapsProfileUrl,
      areaServed: {
        '@type': 'City',
        name: 'Wylie',
        containedInPlace: {
          '@type': 'State',
          name: 'Texas',
        },
      },
      sameAs: business.socials.map((social) => social.url),
      founder: {
        '@type': 'Person',
        name: 'Logan Collins',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Group Classes',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: groupClasses.name,
              description: groupClasses.description,
              provider: {
                '@id': businessId,
              },
              areaServed: {
                '@type': 'City',
                name: business.city,
              },
            },
          },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${siteUrl}/`,
      name: business.name,
      alternateName: business.shortName,
      publisher: {
        '@id': businessId,
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'ImageObject',
      '@id': primaryImageId,
      url: pageSocialImage.url,
      contentUrl: pageSocialImage.url,
      width: pageSocialImage.width,
      height: pageSocialImage.height,
      caption: pageSocialImage.alt,
    },
    {
      '@type': 'WebPage',
      '@id': webpageId,
      url: canonicalUrl,
      name: page.title,
      description: page.description,
      isPartOf: {
        '@id': websiteId,
      },
      about: {
        '@id': businessId,
      },
      primaryImageOfPage: {
        '@id': primaryImageId,
      },
      inLanguage: 'en-US',
    },
  ]

  if (page.path !== '/') {
    const breadcrumbId = `${canonicalUrl}#breadcrumb`
    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${siteUrl}/`,
      },
    ]

    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: page.label,
      item: canonicalUrl,
    })

    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: breadcrumbItems,
    })

    graph.find((entry) => entry['@id'] === webpageId).breadcrumb = {
      '@id': breadcrumbId,
    }
  }

  if (page.service) {
    graph.push({
      '@type': 'Service',
      '@id': serviceId,
      name: page.service.name,
      description: page.service.description,
      url: canonicalUrl,
      provider: {
        '@id': businessId,
      },
      areaServed: {
        '@type': 'City',
        name: 'Wylie',
        containedInPlace: {
          '@type': 'State',
          name: 'Texas',
        },
      },
    })

    graph.find((entry) => entry['@id'] === webpageId).mainEntity = {
      '@id': serviceId,
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

function escapeHtmlAttribute(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function safeJsonLd(value) {
  return JSON.stringify(value).replaceAll('<', '\\u003c')
}

function isPageIndexable(page, indexable) {
  return indexable && page.path === '/' && page.indexable !== false
}

export function getRobotsDirective(page, indexable = true) {
  return isPageIndexable(page, indexable) ? 'index, follow' : 'noindex, follow'
}

export function getSitemapPages(indexable = true) {
  return seoPages.filter((page) => isPageIndexable(page, indexable) && page.includeInSitemap !== false)
}

export function renderSeoHead(page, { indexable = true } = {}) {
  const canonicalUrl = getCanonicalUrl(page.path)
  const pageSocialImage = page.socialImage || defaultSocialImage
  const robots = getRobotsDirective(page, indexable)
  const title = escapeHtmlAttribute(page.title)
  const description = escapeHtmlAttribute(page.description)
  const imageAlt = escapeHtmlAttribute(pageSocialImage.alt)

  return `    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="${robots}" />
    <meta name="googlebot" content="${robots}" />
    <meta name="bingbot" content="noindex, follow" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:type" content="${page.ogType || 'website'}" />
    <meta property="og:site_name" content="${business.name}" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:image" content="${pageSocialImage.url}" />
    <meta property="og:image:secure_url" content="${pageSocialImage.url}" />
    <meta property="og:image:type" content="${pageSocialImage.type}" />
    <meta property="og:image:width" content="${pageSocialImage.width}" />
    <meta property="og:image:height" content="${pageSocialImage.height}" />
    <meta property="og:image:alt" content="${imageAlt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${pageSocialImage.url}" />
    <meta name="twitter:image:alt" content="${imageAlt}" />
    <script id="route-structured-data" type="application/ld+json">${safeJsonLd(buildStructuredData(page))}</script>`
}
