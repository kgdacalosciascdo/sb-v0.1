import { useEffect, useRef, useState } from 'react'
import { BrandMark } from './BrandMark'
import './splash-screen.css'

const EXIT_START_MS = 2280
const SPLASH_COMPLETE_MS = 2580
const REDUCED_EXIT_START_MS = 500
const REDUCED_COMPLETE_MS = 520

const wordmark = 'SimpleBIZ'

type SplashScreenProps = {
  onComplete: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [isExiting, setIsExiting] = useState(false)
  const hasCompleted = useRef(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const exitStart = prefersReducedMotion ? REDUCED_EXIT_START_MS : EXIT_START_MS
    const completion = prefersReducedMotion ? REDUCED_COMPLETE_MS : SPLASH_COMPLETE_MS

    const exitTimer = window.setTimeout(() => setIsExiting(true), exitStart)
    const completionTimer = window.setTimeout(() => {
      if (hasCompleted.current) return
      hasCompleted.current = true
      onComplete()
    }, completion)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(completionTimer)
    }
  }, [onComplete])

  return (
    <div className={`sb-splash${isExiting ? ' sb-splash--exiting' : ''}`} role="status" aria-live="polite" aria-atomic="true">
      <span className="sr-only">SimpleBIZ One. One solution. Business made simple.</span>
      <div className="sb-splash__content" aria-hidden="true">
        <div className="sb-splash__brand">
          <BrandMark className="sb-splash__mark" compact showEdition={false} />
          <div className="sb-splash__wordmark">
            {wordmark.split('').map((letter, index) => (
              <span
                className={`sb-splash__letter${index >= 6 ? ' sb-splash__letter--accent' : ''}`}
                key={`${letter}-${index}`}
                style={{ animationDelay: `${150 + index * 60}ms` }}
              >
                {letter}
              </span>
            ))}
          </div>
          <div className="sb-splash__one" aria-hidden="true">
            <svg viewBox="0 0 100 116" focusable="false">
              <polygon points="50,2 95,28 95,88 50,114 5,88 5,28" />
            </svg>
            <span>1</span>
          </div>
        </div>
        <div className="sb-splash__tagline">
          <p className="sb-splash__tagline-line sb-splash__tagline-line--first">One solution.</p>
          <p className="sb-splash__tagline-line sb-splash__tagline-line--second">Business made simple.</p>
        </div>
      </div>
    </div>
  )
}
