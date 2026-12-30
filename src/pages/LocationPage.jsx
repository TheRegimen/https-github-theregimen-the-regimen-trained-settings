import { Link } from 'react-router-dom'
import { Mail, MapPinned, Phone } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { business } from '../data/siteData'

export function LocationPage() {
  return (
    <>
      <PageHero
        eyebrow="Location"
        title="Your coach-led functional fitness gym in Wylie, Texas."
        body="The Regimen gives local members a serious training environment with a welcoming community feel at 1141 Bozman Rd, Unit 102."
        actions={
          <a
            className="button"
            href={business.mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open In Maps
          </a>
        }
      />

      <section className="section">
        <div className="location-preview">
          <Reveal className="location-preview__panel location-preview__panel--centered">
            <h2>{business.address}</h2>
            <div className="contact-list">
              <a href={business.mapsUrl} target="_blank" rel="noreferrer">
                <MapPinned size={18} />
                <span>{business.address}</span>
              </a>
              <a href={`mailto:${business.email}`}>
                <Mail size={18} />
                <span>{business.email}</span>
              </a>
              {business.phones.map((person) => (
                <a key={person.number} href={`tel:${person.number.replace(/\D/g, '')}`}>
                  <Phone size={18} />
                  <span>
                    {person.label}: {person.name} {person.number}
                  </span>
                </a>
              ))}
            </div>
            <Link className="button" to="/contact">
              Plan Your First Visit
            </Link>
          </Reveal>

          <Reveal className="location-preview__map">
            <iframe
              title="The Regimen Trained location map"
              src={business.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>

      <section className="section section--surface">
        <Reveal className="cta-panel">
          <span className="eyebrow">First Visit</span>
          <h2>Walking in should feel clear, not intimidating.</h2>
          <p>
            If you have questions before your first class, reach out ahead of
            time. The goal is to make the first visit feel welcoming, simple,
            and easy to follow.
          </p>
          <Link className="button" to="/contact">
            Plan Your Visit
          </Link>
        </Reveal>
      </section>
    </>
  )
}
