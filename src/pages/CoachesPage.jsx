import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { ResponsiveImage } from '../components/ResponsiveImage'
import { coaches } from '../data/siteData'

export function CoachesPage() {
  return (
    <>
      <PageHero
        eyebrow="Coaches"
        title="A coaching team that leads from experience, not just from the whiteboard."
        body="Every class feels different when the room is led by coaches who care how you move, how you progress, and how you show up over time."
        actions={
          <Link className="button" to="/contact">
            Connect With The Team
          </Link>
        }
      />

      <section className="section">
        <div className="coach-grid">
          {coaches.map((coach, index) => (
            <Reveal key={coach.name} delay={index * 0.05} className="coach-card">
              <ResponsiveImage
                image={coach.image}
                alt={`${coach.name}, ${coach.role} at The Regimen Trained`}
                sizes="(max-width: 720px) calc(100vw - 3rem), (max-width: 1080px) 46vw, 30vw"
                style={{ objectPosition: coach.imagePosition }}
              />
              <div className="coach-card__body">
                <span className="coach-card__highlight">{coach.highlight}</span>
                <h2>{coach.name}</h2>
                <p className="coach-card__role">{coach.role}</p>
                <p>{coach.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--surface">
        <Reveal className="cta-panel">
          <span className="eyebrow">Meet Them In Person</span>
          <h2>The best way to understand the coaching is to step into the room.</h2>
          <p>
            The Regimen coaching style is hands-on, personal, and rooted in
            helping people move with more confidence. Reach out and start the
            conversation.
          </p>
          <Link className="button" to="/contact">
            Start Here
          </Link>
        </Reveal>
      </section>
    </>
  )
}
