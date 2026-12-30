import { useState } from 'react'
import { ExternalLink, Pause, Play, Star } from 'lucide-react'
import { googleReviewsData } from '../data/googleReviewsData'
import { business } from '../data/siteData'

const reviews = googleReviewsData.reviews
const slides =
  reviews.length > 1
    ? [
        ...reviews.map((review) => ({ review, duplicate: false })),
        ...reviews.map((review) => ({ review, duplicate: true })),
      ]
    : reviews.map((review) => ({ review, duplicate: false }))

function trimReview(text, maxLength = 280) {
  if (text.length <= maxLength) {
    return text
  }

  return `${text.slice(0, maxLength).trim()}...`
}

function formatReviewDate(publishTime) {
  if (!publishTime) {
    return 'Published on Google'
  }

  const date = new Date(publishTime)

  if (Number.isNaN(date.getTime())) {
    return 'Published on Google'
  }

  return `Published ${new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(date)}`
}

export function ReviewMarquee() {
  const [isPaused, setIsPaused] = useState(false)

  if (reviews.length === 0) {
    return null
  }

  return (
    <section className="review-marquee" aria-label="Google reviews">
      {reviews.length > 1 ? (
        <div className="review-marquee__controls">
          <button
            type="button"
            className="review-marquee__toggle"
            onClick={() => setIsPaused((value) => !value)}
            aria-pressed={isPaused}
          >
            {isPaused ? <Play size={16} /> : <Pause size={16} />}
            {isPaused ? 'Resume reviews' : 'Pause reviews'}
          </button>
        </div>
      ) : null}
      <div
        className={`review-marquee__track${isPaused ? ' is-paused' : ''}`}
      >
        {slides.map(({ review, duplicate }, index) => (
          <article
            className="review-card"
            key={`${review.author}-${index}`}
            aria-hidden={duplicate || undefined}
          >
            <div className="review-card__topline">
              <div
                className="review-card__stars"
                role="img"
                aria-label={`${review.rating} star review`}
              >
                {Array.from({ length: review.rating }).map((_, starIndex) => (
                  <Star key={starIndex} size={16} fill="currentColor" />
                ))}
              </div>
              <a
                href={review.googleMapsUri || business.googleReviewsUrl}
                target="_blank"
                rel="noreferrer"
                tabIndex={duplicate ? -1 : undefined}
              >
                Google Review <ExternalLink size={14} />
              </a>
            </div>
            <strong>{review.author}</strong>
            <p>{trimReview(review.text)}</p>
            <span>{formatReviewDate(review.publishTime)}</span>
          </article>
        ))}
      </div>
    </section>
  )
}
