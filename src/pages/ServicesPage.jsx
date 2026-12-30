import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { ResponsiveImage } from '../components/ResponsiveImage'
import { groupClasses } from '../data/siteData'

const classHighlights = [
  {
    title: 'Start with a plan',
    body: 'Your coach explains the workout, leads the warm-up, and demonstrates the movements before you get started.',
  },
  {
    title: 'Train at your level',
    body: 'New and experienced athletes train together. Your coach helps you choose movements, weights, and a pace that fit your experience.',
  },
  {
    title: 'Find your routine',
    body: 'Choose from weekday morning and evening sessions or join the Saturday community workout.',
  },
]

export function ServicesPage() {
  return (
    <>
      <section id="group-classes" className="services-hero" aria-labelledby="group-classes-title">
        <div className="services-hero__copy">
          <span className="eyebrow">Our Services · Wylie, Texas</span>
          <h1 id="group-classes-title">{groupClasses.name}</h1>
          <p>{groupClasses.description}</p>
          <div className="button-row">
            <Link className="button" to="/schedule">
              See Class Times
            </Link>
            <Link className="button button--ghost" to="/contact">
              Plan Your First Visit
            </Link>
          </div>
        </div>

        <div className="services-hero__visual">
          <ResponsiveImage
            image={groupClasses.image}
            alt="Members of The Regimen Trained gathering for a group class"
            sizes="(max-width: 1080px) calc(100vw - 3rem), 52vw"
            priority
            style={{ objectPosition: groupClasses.imagePosition }}
          />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="group-class-expectations">
        <Reveal className="service-principles">
          <div className="section-head">
            <span className="eyebrow">What to Expect</span>
            <h2 id="group-class-expectations">The same workout, scaled for you.</h2>
          </div>
          <div className="service-principles__grid">
            {classHighlights.map((item) => (
              <div key={item.title} className="service-principles__item">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
          <div className="button-row">
            <Link className="inline-link" to="/group-fitness-wylie-tx">
              What happens in a class <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="inline-link" to="/functional-fitness-wylie-tx">
              How functional fitness works <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
