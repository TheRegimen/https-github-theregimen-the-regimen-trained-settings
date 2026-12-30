import { useState } from 'react'
import { track } from '@vercel/analytics/react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Mail, Phone, Send } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { web3FormsAccessKey } from '../config/forms'
import { business, groupClasses } from '../data/siteData'

const interestOptions = [
  {
    id: 'group-classes',
    label: groupClasses.name,
    detail: groupClasses.kicker,
  },
  {
    id: 'first-visit',
    label: 'First Visit Help',
    detail: 'I want help choosing the right starting point',
  },
]

const readinessOptions = [
  'I am brand new to this',
  'I have trained before',
  'I am getting back into it',
]

const contactMethods = ['Email me', 'Call me', 'Text me']

export function ContactPage() {
  const [formStatus, setFormStatus] = useState({
    tone: 'idle',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [contactMethod, setContactMethod] = useState(contactMethods[0])
  const phoneIsRequired = contactMethod !== 'Email me'

  async function handleSubmit(event) {
    event.preventDefault()

    if (!web3FormsAccessKey) {
      setFormStatus({
        tone: 'error',
        message: `The form is temporarily unavailable. Please email ${business.email} directly.`,
      })
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 15_000)

    setIsSubmitting(true)
    setFormStatus({ tone: 'pending', message: 'Sending your message...' })

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
        signal: controller.signal,
      })
      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'The message could not be sent.')
      }

      track('contact_form_success', {
        interest: String(formData.get('interest') || 'not_selected').slice(0, 80),
        preferred_contact: String(
          formData.get('contact-method') || 'not_selected',
        ).slice(0, 40),
      })
      form.reset()
      setContactMethod(contactMethods[0])
      setFormStatus({
        tone: 'success',
        message: 'Message sent successfully. We will be in touch soon.',
      })
    } catch {
      setFormStatus({
        tone: 'error',
        message: `We could not send your message. Please email ${business.email} directly or call the gym.`,
      })
    } finally {
      window.clearTimeout(timeout)
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Questions, first visits, and next steps should feel clear from the start."
        body="Ask about group classes, plan your first visit, or get help with your membership at The Regimen Trained in Wylie."
        actions={
          <a className="button" href={`mailto:${business.email}`}>
            Email The Team
          </a>
        }
      />

      <section className="section">
        <div className="contact-page-shell">
          <div className="contact-grid">
            <Reveal className="contact-card">
              <span className="eyebrow">Email</span>
              <h2>Send Us A Message</h2>
              <a className="contact-card__link" href={`mailto:${business.email}`}>
                <Mail size={18} />
                <span>{business.email}</span>
              </a>
              <p className="contact-card__copy">
                Best for first questions, membership interest, and coaching inquiries.
              </p>
            </Reveal>

            {business.phones.map((person, index) => (
              <Reveal key={person.number} delay={index * 0.05} className="contact-card">
                <span className="eyebrow">{person.label}</span>
                <h2>{person.name}</h2>
                <a
                  className="contact-card__link"
                  href={`tel:${person.number.replace(/\D/g, '')}`}
                >
                  <Phone size={18} />
                  <span>{person.number}</span>
                </a>
                <p className="contact-card__copy">
                  Call for first-visit questions, scheduling, or membership details.
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="contact-form-wrap" delay={0.1}>
            <div className="contact-form-panel contact-form-panel--wide">
            <div className="contact-form-panel__backdrop" aria-hidden="true" />

            <form
              className="contact-form"
              action="https://api.web3forms.com/submit"
              method="POST"
              onSubmit={handleSubmit}
            >
              <input type="hidden" name="access_key" value={web3FormsAccessKey || ''} />
              <input type="hidden" name="subject" value="New website inquiry from The Regimen Trained" />
              <input type="hidden" name="from_name" value="The Regimen Trained Website" />
              <input
                type="checkbox"
                name="botcheck"
                className="contact-form__botcheck"
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="contact-form__section">
                <div className="contact-form__section-head">
                  <span className="contact-form__section-step">01</span>
                  <div>
                    <strong>Basic info</strong>
                    <p>Tell us who you are and when you would like to get started.</p>
                  </div>
                </div>

                <div className="contact-form__grid">
                  <label className="contact-field">
                    <span>Name</span>
                    <input type="text" name="name" placeholder="Your full name" autoComplete="name" required />
                  </label>

                  <label className="contact-field">
                    <span>Email</span>
                    <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
                  </label>

                  <label className="contact-field">
                    <span>
                      Phone{phoneIsRequired ? ' (required for calls or texts)' : ''}
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Best number to reach you"
                      autoComplete="tel"
                      required={phoneIsRequired}
                      aria-describedby="contact-phone-help"
                    />
                    <small id="contact-phone-help">
                      Required only when you choose a phone call or text.
                    </small>
                  </label>

                  <label className="contact-field">
                    <span>Preferred Start Timing</span>
                    <select name="timing" defaultValue="This week">
                      <option>This week</option>
                      <option>Within two weeks</option>
                      <option>This month</option>
                      <option>Just exploring for now</option>
                    </select>
                  </label>
                </div>
              </div>

              <div className="contact-form__section">
                <div className="contact-form__section-head">
                  <span className="contact-form__section-step">02</span>
                  <div>
                    <strong>What are you looking for?</strong>
                    <p>Choose the option that best matches the kind of help you want.</p>
                  </div>
                </div>

                <fieldset className="contact-choice-group">
                  <legend>I am interested in</legend>
                  <div className="contact-choice-grid">
                    {interestOptions.map((option, index) => (
                      <label key={option.id} className="contact-choice-card">
                        <input
                          type="radio"
                          name="interest"
                          value={option.label}
                          defaultChecked={index === 0}
                        />
                        <span className="contact-choice-card__surface">
                          <strong>{option.label}</strong>
                          <small>{option.detail}</small>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="contact-form__section">
                <div className="contact-form__section-head">
                  <span className="contact-form__section-step">03</span>
                  <div>
                    <strong>A little context</strong>
                    <p>Help the team understand your background and how to reach back out.</p>
                  </div>
                </div>

                <div className="contact-form__split">
                  <fieldset className="contact-choice-group">
                    <legend>Training background</legend>
                    <div className="contact-pill-row">
                      {readinessOptions.map((option, index) => (
                        <label key={option} className="contact-pill">
                          <input
                            type="radio"
                            name="experience"
                            value={option}
                            defaultChecked={index === 0}
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="contact-choice-group">
                    <legend>Best way to follow up</legend>
                    <div className="contact-pill-row">
                      {contactMethods.map((option) => (
                        <label key={option} className="contact-pill">
                          <input
                            type="radio"
                            name="contact-method"
                            value={option}
                            checked={contactMethod === option}
                            onChange={() => setContactMethod(option)}
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>
              </div>

              <div className="contact-form__section">
                <div className="contact-form__section-head">
                  <span className="contact-form__section-step">04</span>
                  <div>
                    <strong>Anything else we should know?</strong>
                    <p>Share goals, schedule details, or questions so the reply can be more helpful.</p>
                  </div>
                </div>

                <label className="contact-field contact-field--full">
                  <span>Message</span>
                  <textarea
                    name="message"
                    rows="6"
                    placeholder="Tell us a little about your goals, schedule, or what kind of help you are looking for."
                    required
                  />
                </label>
              </div>

              <div className="contact-form__actions">
                <button className="button" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                  <Send size={18} />
                </button>
                <p>
                  Prefer to see class times first? <Link to="/schedule">View the schedule</Link>.
                  {' '}See our <Link to="/privacy">privacy notice</Link>.
                </p>
              </div>

              {formStatus.message ? (
                <p className={`contact-form__status contact-form__status--${formStatus.tone}`} aria-live="polite">
                  {formStatus.tone === 'success' ? (
                    <CheckCircle2 size={18} />
                  ) : null}
                  {formStatus.message}
                </p>
              ) : null}
            </form>
            </div>
          </Reveal>
        </div>
      </section>

    </>
  )
}
