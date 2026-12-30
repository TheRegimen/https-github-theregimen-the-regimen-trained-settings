import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { isGroupClassReview } from '../src/data/reviewScope.js'

const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY
const PLACE_ID = 'ChIJhwmfEyIFTIYREos7gP-ajwc'

function normalizeText(value = '') {
  if (!value) {
    return ''
  }

  const decoded = /[Ãâ€]/.test(value)
    ? Buffer.from(value, 'latin1').toString('utf8')
    : value

  return decoded
    .replace(/[’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[—–]/g, '-')
    .trim()
}

if (!GOOGLE_MAPS_API_KEY) {
  console.error('Missing GOOGLE_MAPS_API_KEY')
  process.exit(1)
}

const endpoint = `https://places.googleapis.com/v1/places/${PLACE_ID}`

const response = await fetch(endpoint, {
  headers: {
    'X-Goog-Api-Key': GOOGLE_MAPS_API_KEY,
    'X-Goog-FieldMask':
      'displayName,formattedAddress,rating,userRatingCount,reviews',
  },
})

if (!response.ok) {
  const errorText = await response.text()
  console.error(errorText)
  process.exit(1)
}

const payload = await response.json()

const transformed = {
  placeId: PLACE_ID,
  businessName: payload.displayName?.text ?? 'The Regimen Trained',
  formattedAddress: normalizeText(payload.formattedAddress ?? ''),
  rating: payload.rating ?? null,
  userRatingCount: payload.userRatingCount ?? null,
  fetchedAt: new Date().toISOString(),
  reviews: (payload.reviews ?? []).map((review) => ({
    author: normalizeText(review.authorAttribution?.displayName ?? 'Google reviewer'),
    authorUrl: review.authorAttribution?.uri ?? '',
    rating: review.rating ?? 5,
    publishTime: review.publishTime ?? '',
    text: normalizeText(review.originalText?.text ?? review.text?.text ?? ''),
    googleMapsUri: review.googleMapsUri ?? '',
  })).filter((review) => isGroupClassReview(review.text)),
}

const moduleContents = `export const googleReviewsData = ${JSON.stringify(
  transformed,
  null,
  2,
)}
`

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outputDir = path.resolve(__dirname, '../src/data')
await mkdir(outputDir, { recursive: true })
await writeFile(path.join(outputDir, 'googleReviewsData.js'), moduleContents, 'utf8')

console.log(
  `Saved ${transformed.reviews.length} Google reviews for ${transformed.businessName} (${transformed.userRatingCount} total ratings).`,
)
