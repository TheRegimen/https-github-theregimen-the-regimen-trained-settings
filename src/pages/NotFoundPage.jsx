import { ArrowLeft, MapPinned } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { business } from '../data/siteData'

export function NotFoundPage() {
  return (
    <section className="not-found-page">
      <Reveal className="not-found-page__content">
        <span className="not-found-page__code" aria-hidden="true">
          404
        </span>
        <span className="eyebrow">Page Not Found</span>
        <h1>This route is not part of the regimen.</h1>
        <p>
          The page may have moved or the address may be incomplete. Return home,
          view the class schedule, or contact the gym team in Wylie.
        </p>
        <div className="button-row">
          <Link className="button" to="/">
            <ArrowLeft size={18} />
            Return Home
          </Link>
          <Link className="button button--ghost" to="/schedule">
            View Schedule
          </Link>
        </div>
        <a
          className="not-found-page__location"
          href={business.mapsUrl}
          target="_blank"
          rel="noreferrer"
        >
          <MapPinned size={18} />
          {business.address}
        </a>
      </Reveal>
    </section>
  )
}
