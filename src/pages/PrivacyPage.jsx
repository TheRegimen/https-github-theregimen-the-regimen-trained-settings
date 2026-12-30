import { Link } from 'react-router-dom'
import { LockKeyhole, Mail, ShieldCheck } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { business } from '../data/siteData'

const privacySections = [
  {
    title: 'Information you choose to submit',
    body: 'The contact and membership-cancellation forms collect the details shown on each form, such as your name, email address, phone number, training interests, preferred reply method, and the message or request you provide.',
  },
  {
    title: 'How form information is used',
    body: 'Form submissions are used to answer inquiries, plan first visits, provide membership support, and respond to cancellation requests. Website forms are delivered to The Regimen Trained through Web3Forms.',
  },
  {
    title: 'Website measurement and embedded services',
    body: 'The site uses Vercel Web Analytics to understand aggregate visits and page usage. It includes a Google Maps embed and links to Google reviews and social profiles. Those providers may process technical information under their own privacy terms.',
  },
  {
    title: 'Your choices',
    body: 'You may contact the gym directly by email or phone instead of using a website form. Please do not submit payment-card numbers, passwords, or detailed medical information through the forms.',
  },
]

export function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Clear information about the data used on this website."
        body="This notice explains what the website collects, why it is used, and which services help deliver forms, analytics, maps, and review links."
        actions={
          <a className="button" href={`mailto:${business.email}`}>
            Ask A Privacy Question
          </a>
        }
      />

      <section className="section">
        <Reveal className="privacy-intro">
          <ShieldCheck size={30} />
          <div>
            <span className="eyebrow">Last Updated</span>
            <h2>July 24, 2026</h2>
            <p>
              This notice applies to theregimentrained.com and the forms
              available on the website.
            </p>
          </div>
        </Reveal>

        <div className="privacy-grid">
          {privacySections.map((section, index) => (
            <Reveal
              key={section.title}
              className="privacy-section"
              delay={index * 0.04}
            >
              <span className="privacy-section__number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="privacy-contact">
          <LockKeyhole size={28} />
          <div>
            <span className="eyebrow">Questions Or Requests</span>
            <h2>Contact The Regimen directly.</h2>
            <p>
              For questions about information submitted through this website,
              email the team at{' '}
              <a href={`mailto:${business.email}`}>{business.email}</a>.
            </p>
          </div>
          <div className="button-row">
            <a className="button" href={`mailto:${business.email}`}>
              <Mail size={18} />
              Email The Team
            </a>
            <Link className="button button--ghost" to="/contact">
              Contact Page
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
