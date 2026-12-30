import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ChevronUp,
  ClipboardX,
  Dumbbell,
  Mail,
  MapPinned,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react'
import { business, navLinks } from '../data/siteData'
import { media } from '../data/mediaData'
import { ResponsiveImage } from './ResponsiveImage'
import { Seo } from './Seo'

function InstagramGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="4.25"
        y="4.25"
        width="15.5"
        height="15.5"
        rx="4.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle
        cx="12"
        cy="12"
        r="3.65"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="17.15" cy="6.9" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M13.9 20v-6.2h2.9l.45-3.35H13.9V8.31c0-.97.27-1.63 1.66-1.63H17.5V3.72c-.34-.05-1.5-.14-2.84-.14-2.81 0-4.73 1.72-4.73 4.88v2H6.75v3.35h3.18V20Z"
        fill="currentColor"
      />
    </svg>
  )
}

function YouTubeGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M21.1 8.15a2.98 2.98 0 0 0-2.1-2.1C17.15 5.55 12 5.55 12 5.55s-5.15 0-7 .5a2.98 2.98 0 0 0-2.1 2.1c-.5 1.85-.5 3.85-.5 3.85s0 2 .5 3.85a2.98 2.98 0 0 0 2.1 2.1c1.85.5 7 .5 7 .5s5.15 0 7-.5a2.98 2.98 0 0 0 2.1-2.1c.5-1.85.5-3.85.5-3.85s0-2-.5-3.85Z"
        fill="currentColor"
      />
      <path d="m10.15 15.35 4.35-2.68-4.35-2.68Z" fill="var(--bg)" stroke="none" />
    </svg>
  )
}

const socialMeta = {
  Instagram: {
    Icon: InstagramGlyph,
  },
  Facebook: {
    Icon: FacebookGlyph,
  },
  YouTube: {
    Icon: YouTubeGlyph,
  },
}

function RouteChangeManager() {
  const location = useLocation()
  const hasMounted = useRef(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })

    if (!hasMounted.current) {
      hasMounted.current = true
      return
    }

    const animationFrame = window.requestAnimationFrame(() => {
      const destination =
        document.querySelector('#main-content h1') ||
        document.querySelector('#main-content')

      destination?.setAttribute('tabindex', '-1')
      destination?.focus({ preventScroll: true })
    })

    return () => window.cancelAnimationFrame(animationFrame)
  }, [location.pathname])

  return null
}

export function Layout() {
  const location = useLocation()
  const [menuState, setMenuState] = useState({
    pathname: location.pathname,
    open: false,
  })
  const [showScrollTop, setShowScrollTop] = useState(false)
  const menuOpen =
    menuState.pathname === location.pathname && menuState.open

  useEffect(() => {
    function handleScroll() {
      setShowScrollTop(window.scrollY > 480)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      <RouteChangeManager />
      <Seo />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="site-shell">
        <header className="site-header">
          <div className="site-header__inner">
            <Link className="brand-mark" to="/">
              <ResponsiveImage
                image={media.logo}
                alt="The Regimen Trained"
                sizes="(max-width: 720px) 140px, 178px"
                priority
              />
            </Link>
            <nav className="desktop-nav" aria-label="Primary">
              {navLinks.slice(1).map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `desktop-nav__link${isActive ? ' is-active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <Link className="button button--small" to="/contact">
              Start Here
            </Link>
            <button
              className="menu-toggle"
              type="button"
              onClick={() =>
                setMenuState({
                  pathname: location.pathname,
                  open: !menuOpen,
                })
              }
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
          {menuOpen ? (
            <div className="mobile-panel">
              <nav className="mobile-nav" aria-label="Mobile">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() =>
                      setMenuState({
                        pathname: item.to,
                        open: false,
                      })
                    }
                    className={({ isActive }) =>
                      `mobile-nav__link${isActive ? ' is-active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>
          ) : null}
        </header>

        <main id="main-content" tabIndex="-1">
          <Outlet />
        </main>

        <footer className="site-footer">
          <div className="site-footer__grid">
            <div>
              <ResponsiveImage
                className="footer-logo"
                image={media.logo}
                alt="The Regimen Trained"
                sizes="(max-width: 720px) 140px, 178px"
              />
              <p>
                Coach-led functional fitness in Wylie designed to build
                strength, confidence, and a stronger life outside the gym.
              </p>
            </div>

            <div className="footer-stack">
              <h3>Visit</h3>
              <a href={business.mapsUrl} target="_blank" rel="noreferrer">
                <MapPinned size={16} />
                <span className="footer-item__text">
                  <strong>Address</strong>
                  {business.addressLines.map((line) => (
                    <small key={line}>{line}</small>
                  ))}
                </span>
              </a>
              <a href={`mailto:${business.email}`}>
                <Mail size={16} />
                <span className="footer-item__text">
                  <strong>Email</strong>
                  <small>{business.email}</small>
                </span>
              </a>
              {business.phones.map((person) => (
                <a
                  key={person.number}
                  className="footer-phone"
                  href={`tel:${person.number.replace(/\D/g, '')}`}
                >
                  <Phone size={16} />
                  <span className="footer-item__text">
                    <strong>{person.label}</strong>
                    <small>{person.name}</small>
                    <small>{person.number}</small>
                  </span>
                </a>
              ))}
            </div>

            <div className="footer-stack">
              <h3>Explore</h3>
              {navLinks.slice(1).map((item) => (
                <Link key={item.to} to={item.to}>
                  <Dumbbell size={16} />
                  <span>{item.label}</span>
                </Link>
              ))}
              <Link to="/cancel">
                <ClipboardX size={16} />
                <span>Membership Cancellation</span>
              </Link>
              <Link to="/privacy">
                <ShieldCheck size={16} />
                <span>Privacy</span>
              </Link>
            </div>

            <div className="footer-stack">
              <h3>Social</h3>
              <div className="social-icon-list">
                {business.socials.map((item) => {
                  const social = socialMeta[item.label] || socialMeta.Instagram
                  const Icon = social.Icon

                  return (
                    <a
                      key={item.label}
                      className={`social-icon-link social-icon-link--${item.label.toLowerCase()}`}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.label}
                      title={item.label}
                    >
                      <span className="social-icon-link__badge">
                        <Icon />
                      </span>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </footer>

        {showScrollTop ? (
          <button
            type="button"
            className="scroll-top-button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
          >
            <ChevronUp size={18} />
            <span>Top</span>
          </button>
        ) : null}
      </div>
    </>
  )
}
