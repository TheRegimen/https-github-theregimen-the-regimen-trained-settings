import { Check, Clock3, MapPinned } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { ResponsiveImage } from '../components/ResponsiveImage'
import { business } from '../data/siteData'
import { getServiceLandingPage } from '../data/serviceLandingData'

export function ServiceLandingPage({ slug }) {
  const page = getServiceLandingPage(slug)

  if (!page) {
    return <Navigate to="/404" replace />
  }

  return (
    <>
      <section className="local-service-hero">
        <Reveal className="local-service-hero__copy">
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
          <div className="button-row">
            <Link className="button" to="/contact">
              Plan Your First Visit
            </Link>
            <Link className="button button--ghost" to="/schedule">
              View Current Schedule
            </Link>
          </div>
          <div className="local-service-hero__facts" aria-label="Group class highlights">
            {page.quickFacts.map((fact) => (
              <span key={fact}>
                <Check size={15} aria-hidden="true" />
                {fact}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="local-service-hero__media" delay={0.08}>
          <ResponsiveImage
            image={page.image}
            alt={page.imageAlt}
            sizes="(max-width: 1080px) calc(100vw - 3rem), 52vw"
            priority
            style={{ objectPosition: page.imagePosition }}
          />
          <div className="local-service-hero__shade" />
          <div className="local-service-hero__location">
            <MapPinned size={18} />
            <span>{business.address}</span>
          </div>
        </Reveal>
      </section>

      <section className="section">
        <Reveal className="local-service-intro">
          <div>
            <span className="eyebrow">Who It Is For</span>
            <h2>{page.audienceTitle}</h2>
            <p>{page.audienceBody}</p>
          </div>
          <ul className="local-service-intro__list">
            {page.audiencePoints.map((point) => (
              <li key={point}>
                <Check size={18} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="section section--surface">
        <Reveal className="section-head">
          <span className="eyebrow">What To Expect</span>
          <h2>A clear path from the first conversation to consistent training.</h2>
          <p>
            Coaching should make the next step easier to understand. Here is
            the basic rhythm members can expect.
          </p>
        </Reveal>
        <div className="local-service-steps">
          {page.steps.map((step, index) => (
            <Reveal key={step.title} className="local-service-step" delay={index * 0.05}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal className="local-service-schedule">
          <Clock3 size={28} aria-hidden="true" />
          <div>
            <span className="eyebrow">Schedule & Availability</span>
            <h2>Find the option that fits your week.</h2>
            <p>{page.scheduleNote}</p>
          </div>
          <Link className="button button--ghost" to="/schedule">
            See Class Times
          </Link>
        </Reveal>
      </section>

      <section className="section section--surface">
        <Reveal className="section-head">
          <span className="eyebrow">Common Questions</span>
          <h2>Know what to expect before you walk in.</h2>
        </Reveal>
        <div className="local-service-faq">
          {page.faqs.map((item, index) => (
            <Reveal key={item.question} className="local-service-faq__item" delay={index * 0.04}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="local-service-cta">
        <Reveal>
          <span className="eyebrow">Start In Wylie</span>
          <h2>Tell us what you want training to change.</h2>
          <p>
            The team will help you choose the most useful starting point and
            answer questions about the current program.
          </p>
          <div className="button-row">
            <Link className="button" to="/contact">
              Contact The Team
            </Link>
            <a className="button button--ghost" href={business.mapsUrl} target="_blank" rel="noreferrer">
              Get Directions
            </a>
          </div>
        </Reveal>
      </section>
    </>
  )
}
