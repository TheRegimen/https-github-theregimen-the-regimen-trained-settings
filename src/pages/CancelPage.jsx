import { useEffect, useState } from 'react'
import {
  CalendarClock,
  CheckCircle2,
  Mail,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { web3FormsAccessKey } from '../config/forms'
import { business } from '../data/siteData'

const cancellationReasons = [
  'Moving away',
  'Schedule or availability',
  'Membership cost',
  'Health or injury',
  'Training goals changed',
  'Not using the membership',
  'Other',
  'Prefer not to say',
]

function getTodayForDateInput() {
  const now = new Date()
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)

  return localDate.toISOString().slice(0, 10)
}

export function CancelPage() {
  const [formStatus, setFormStatus] = useState({
    tone: 'idle',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [today, setToday] = useState('')

  useEffect(() => {
    setToday(getTodayForDateInput())
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()

    if (!web3FormsAccessKey) {
      setFormStatus({
        tone: 'error',
        message:
          'The cancellation form is not configured. Please email the team directly.',
      })
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 15_000)

    setIsSubmitting(true)
    setFormStatus({
      tone: 'pending',
      message: 'Sending your cancellation request...',
    })

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
        signal: controller.signal,
      })
      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'The request could not be sent.')
      }

      form.reset()
      setFormStatus({
        tone: 'success',
        message: `Your request was sent to ${business.email}. The team will follow up with confirmation and any next steps.`,
      })
    } catch {
      setFormStatus({
        tone: 'error',
        message: `We could not send the request. Please email ${business.email} directly or call the gym.`,
      })
    } finally {
      window.clearTimeout(timeout)
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Membership Cancellation"
        title="Request membership cancellation."
        body="Use this secure form to send a written cancellation request to The Regimen Trained. Share the details needed to locate your membership, and the team will follow up with confirmation and any next steps."
        actions={
          <a className="button button--ghost" href={`mailto:${business.email}`}>
            Email The Team
          </a>
        }
      />

      <section className="section cancel-section">
        <div className="cancel-page-grid">
          <Reveal className="cancel-support">
            <span className="eyebrow">What Happens Next</span>
            <h2>A clear written request, handled by the team.</h2>
            <ol className="cancel-process-list">
              <li>
                <span>01</span>
                <div>
                  <strong>Submit your details</strong>
                  <p>
                    Provide the account information and requested cancellation
                    date.
                  </p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <strong>The team reviews the request</strong>
                  <p>
                    The Regimen will use the information to locate the correct
                    membership.
                  </p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <strong>You receive confirmation</strong>
                  <p>
                    The team will contact you with confirmation and any
                    applicable next steps.
                  </p>
                </div>
              </li>
            </ol>

            <div className="cancel-support__contact">
              <span className="eyebrow">Need Help?</span>
              <a href={`mailto:${business.email}`}>
                <Mail size={18} />
                <span>{business.email}</span>
              </a>
              <a href={`tel:${business.primaryPhone.number.replace(/\D/g, '')}`}>
                <Phone size={18} />
                <span>
                  {business.primaryPhone.name} · {business.primaryPhone.number}
                </span>
              </a>
            </div>
          </Reveal>

          <div className="contact-form-wrap cancel-form-wrap">
            <div className="contact-form-panel cancel-form-panel">
              <div
                className="contact-form-panel__backdrop"
                aria-hidden="true"
              />

              <form
                className="contact-form"
                action="https://api.web3forms.com/submit"
                method="POST"
                onSubmit={handleSubmit}
              >
                <input
                  type="hidden"
                  name="access_key"
                  value={web3FormsAccessKey}
                />
                <input
                  type="hidden"
                  name="subject"
                  value="Membership cancellation request — The Regimen Trained"
                />
                <input
                  type="hidden"
                  name="from_name"
                  value="The Regimen Trained Cancellation Form"
                />
                <input
                  type="hidden"
                  name="destination_email"
                  value={business.email}
                />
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
                      <strong>Membership details</strong>
                      <p>
                        Use the contact information associated with the
                        membership whenever possible.
                      </p>
                    </div>
                  </div>

                  <div className="contact-form__grid">
                    <label className="contact-field">
                      <span>Member full name</span>
                      <input
                        type="text"
                        name="name"
                        placeholder="Full name on the membership"
                        autoComplete="name"
                        required
                      />
                    </label>

                    <label className="contact-field">
                      <span>Email on membership</span>
                      <input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                      />
                    </label>

                    <label className="contact-field contact-field--full">
                      <span>Phone number</span>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Best number to reach you"
                        autoComplete="tel"
                        required
                      />
                    </label>

                  </div>
                </div>

                <div className="contact-form__section">
                  <div className="contact-form__section-head">
                    <span className="contact-form__section-step">02</span>
                    <div>
                      <strong>Cancellation timing</strong>
                      <p>
                        Tell the team when you would like the cancellation to
                        take effect and how to reach you.
                      </p>
                    </div>
                  </div>

                  <div className="contact-form__grid">
                    <label className="contact-field">
                      <span>Requested cancellation date</span>
                      <input
                        type="date"
                        name="requested_cancellation_date"
                        min={today || undefined}
                        required
                      />
                    </label>

                    <label className="contact-field">
                      <span>Preferred reply method</span>
                      <select
                        name="preferred_reply_method"
                        defaultValue="Email"
                        required
                      >
                        <option>Email</option>
                        <option>Phone call</option>
                        <option>Text message</option>
                      </select>
                    </label>
                  </div>
                </div>

                <div className="contact-form__section">
                  <div className="contact-form__section-head">
                    <span className="contact-form__section-step">03</span>
                    <div>
                      <strong>Reason and feedback</strong>
                      <p>
                        This information is optional, but it can help the team
                        understand your request and improve the member
                        experience.
                      </p>
                    </div>
                  </div>

                  <div className="contact-form__grid">
                    <label className="contact-field contact-field--full">
                      <span>Primary reason</span>
                      <select name="cancellation_reason" defaultValue="">
                        <option value="">Select a reason — optional</option>
                        {cancellationReasons.map((reason) => (
                          <option key={reason}>{reason}</option>
                        ))}
                      </select>
                    </label>

                    <label className="contact-field contact-field--full">
                      <span>Additional details or feedback</span>
                      <textarea
                        name="additional_details"
                        rows="5"
                        placeholder="Optional — include anything the team should know about this request."
                      />
                    </label>
                  </div>
                </div>

                <div className="contact-form__section">
                  <div className="contact-form__section-head">
                    <span className="contact-form__section-step">04</span>
                    <div>
                      <strong>Confirm and submit</strong>
                      <p>
                        Review the information above and confirm that you are
                        requesting cancellation.
                      </p>
                    </div>
                  </div>

                  <label className="contact-field">
                    <span>Typed signature</span>
                    <input
                      type="text"
                      name="typed_signature"
                      placeholder="Type your full name"
                      autoComplete="name"
                      required
                    />
                  </label>

                  <label className="cancel-confirmation">
                    <input
                      type="checkbox"
                      name="request_confirmation"
                      value="I confirm this membership cancellation request"
                      required
                    />
                    <span>
                      <strong>I confirm this cancellation request.</strong>
                      <small>
                        I understand this form sends a request to The Regimen
                        Trained and that the team will contact me with
                        confirmation and any next steps.
                      </small>
                    </span>
                  </label>

                  <div className="cancel-privacy-note">
                    <ShieldCheck size={18} />
                    <p>
                      Please do not include payment-card numbers, passwords, or
                      detailed medical information in this form.
                    </p>
                  </div>
                </div>

                <div className="contact-form__actions">
                  <button
                    className="button"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending Request...' : 'Submit Request'}
                    <Send size={18} />
                  </button>
                  <p>
                    Requests are delivered to{' '}
                    <a href={`mailto:${business.email}`}>{business.email}</a>.
                    {' '}See our <a href="/privacy">privacy notice</a>.
                  </p>
                </div>

                {formStatus.message ? (
                  <p
                    className={`contact-form__status contact-form__status--${formStatus.tone}`}
                    aria-live="polite"
                  >
                    {formStatus.tone === 'success' ? (
                      <CheckCircle2 size={18} />
                    ) : null}
                    {formStatus.message}
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="cta-panel cancel-final-note">
          <CalendarClock size={30} />
          <span className="eyebrow">Before You Submit</span>
          <h2>Choose the date you want the team to review.</h2>
          <p>
            This page does not publish or assume a cancellation policy. The
            Regimen team will review your membership details and respond with
            confirmation and any applicable next steps.
          </p>
        </div>
      </section>
    </>
  )
}
