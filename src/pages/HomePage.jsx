import { Link } from 'react-router-dom'
import { MapPinned, ShieldCheck } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { ResponsiveImage } from '../components/ResponsiveImage'
import { ReviewMarquee } from '../components/ReviewMarquee'
import { media } from '../data/mediaData'
import { business, heroStats } from '../data/siteData'

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <span className="eyebrow hero-enter hero-enter--eyebrow">
            Functional Fitness | Wylie, Texas
          </span>
          <h1 className="hero-enter hero-enter--title">
            Train with purpose at Wylie&apos;s coach-led functional fitness
            gym.
          </h1>
          <p className="hero-enter hero-enter--body">
            Build strength and confidence in coach-led group classes. Train
            with a clear plan, a workout you can scale, and a community that
            helps you keep showing up.
          </p>
          <div className="button-row hero-enter hero-enter--actions">
            <Link className="button" to="/contact">
              Start Here
            </Link>
            <Link className="button button--ghost" to="/schedule">
              View Schedule
            </Link>
          </div>
          <div className="hero-stats hero-enter hero-enter--stats">
            {heroStats.map((item) => (
              <div key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__visual hero-enter hero-enter--visual">
          <div className="hero__frame">
            <ResponsiveImage
              image={media.coachLogan}
              alt="Logan Collins competing"
              sizes="(max-width: 1080px) calc(100vw - 3rem), 46vw"
              priority
            />
          </div>
          <div className="hero__badge hero__badge--top">
            <ShieldCheck size={18} />
            <span>Founder-led. Coaching-first.</span>
          </div>
          <div className="hero__badge hero__badge--bottom">
            <MapPinned size={18} />
            <span>
              {business.city}, {business.state}
            </span>
          </div>
        </div>
      </section>

      <section className="section section--surface" id="reviews-home">
        <Reveal className="section-head">
          <span className="eyebrow">Community Feedback</span>
          <h2>Trusted by members who train here every week.</h2>
          <p>
            Real feedback from The Regimen Trained community, pulled from the
            gym&apos;s Google business profile and linked directly to the live
            listing.
          </p>
          <div className="button-row">
            <a
              className="button button--ghost"
              href={business.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Read All Google Reviews
            </a>
          </div>
        </Reveal>
        <ReviewMarquee />
      </section>

      <PageHero
        eyebrow="Ready To Begin"
        title="The strongest first step is the one you actually schedule."
        body="If you want coaching, accountability, and a gym culture that expects more from itself, The Regimen gives you a place to start."
        headingLevel="h2"
        actions={
          <>
            <Link className="button" to="/contact">
              Book Your First Visit
            </Link>
            <Link className="button button--ghost" to="/schedule">
              See Class Times
            </Link>
          </>
        }
      />
    </>
  )
}
