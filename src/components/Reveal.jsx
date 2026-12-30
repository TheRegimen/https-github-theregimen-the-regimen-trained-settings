import { useEffect, useRef } from 'react'

let revealObserver

function getRevealObserver() {
  if (revealObserver || typeof window === 'undefined') {
    return revealObserver
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return
        }

        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      })
    },
    {
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.12,
    },
  )

  return revealObserver
}

export function Reveal({ children, delay = 0, y = 36, className = '' }) {
  const elementRef = useRef(null)

  useEffect(() => {
    const element = elementRef.current

    if (!element) {
      return undefined
    }

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      element.classList.add('is-visible')
      return undefined
    }

    const observer = getRevealObserver()
    observer.observe(element)

    return () => observer.unobserve(element)
  }, [])

  return (
    <div
      ref={elementRef}
      className={`reveal ${className}`.trim()}
      style={{
        '--reveal-delay': `${delay}s`,
        '--reveal-distance': `${y}px`,
      }}
    >
      {children}
    </div>
  )
}
