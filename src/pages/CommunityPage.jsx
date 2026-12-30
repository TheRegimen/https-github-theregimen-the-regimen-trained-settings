import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { ReviewMarquee } from '../components/ReviewMarquee'
import { business } from '../data/siteData'

export function CommunityPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Community"
        title="Not just a gym floor. A place where consistency feels shared."
        body="People come here for the workouts, but they stay because they feel supported, challenged, and part of something bigger than training alone."
        actions={
          <a
            className="button"
            href={business.socials[0].url}
            target="_blank"
            rel="noreferrer"
          >
            Follow On Instagram
          </a>
        }
      />

      <section className="section section--surface">
        <Reveal className="section-head">
          <span className="eyebrow">Member Voices</span>
          <h2>What members say about the coaching and community matters more than anything we could write.</h2>
          <p>
            Read what members say about the support, accountability, and
            everyday experience of training together at The Regimen.
          </p>
          <div className="button-row">
            <a
              className="button button--ghost"
              href={business.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Read All Reviews On Google
            </a>
            <a
              className="button"
              href={business.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Share An Honest Review
            </a>
          </div>
        </Reveal>

        <Reveal className="community-review-marquee-wrap" delay={0.05}>
          <ReviewMarquee />
        </Reveal>
      </section>
    </>
  )
}
