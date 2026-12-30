import { createElement } from 'react'

export function PageHero({
  eyebrow,
  title,
  body,
  actions,
  headingLevel = 'h1',
}) {
  const HeadingTag = headingLevel

  return (
    <section className="page-hero">
      <div className="page-hero__grid">
        <div className="hero-enter hero-enter--copy">
          <span className="eyebrow">{eyebrow}</span>
          {createElement(HeadingTag, null, title)}
          <p>{body}</p>
          {actions ? <div className="button-row">{actions}</div> : null}
        </div>
        <div className="page-hero__accent hero-enter hero-enter--accent">
          <span className="page-hero__accent-word">REGIMEN</span>
          <span className="page-hero__accent-line" />
        </div>
      </div>
    </section>
  )
}
