import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './home.css'
import welcomeIcon from '../../assets/images/home/welcome-icon.png'
import { WelcomeIntroductionDialog, type WelcomeIntroductionAction } from '../../components/common/WelcomeIntroductionDialog'
import { getDemoProfileKey } from '../../features/auth/utils/demoAuth'
import { saveWelcomeIntroductionPreference } from '../../features/onboarding/welcomeIntroductionPreference'
import { FeaturedCard } from './components/FeaturedCard'
import { LearnSimpleBizCard } from './components/LearnSimpleBizCard'
import { GettingStartedCard } from './components/GettingStartedCard'
import { YourListingCard } from './components/YourListingCard'
import { BusinessSpotlightCard } from './components/BusinessSpotlightCard'
import { BusinessDirectoryCard } from './components/BusinessDirectoryCard'
import { MastermindCard } from './components/MastermindCard'
import { ProductEditionsCard } from './components/ProductEditionsCard'

export function HomePage() {
  const location = useLocation()
  const navigate = useNavigate()
  const homeHeading = useRef<HTMLHeadingElement>(null)
  const [welcomeRouteState] = useState(() => location.state as {
    showWelcomeIntroduction?: boolean
    welcomeProfileKey?: string | null
  } | null)
  const [shouldShowIntroduction] = useState(() => welcomeRouteState?.showWelcomeIntroduction === true)
  const [welcomeProfileKey] = useState(() => welcomeRouteState?.welcomeProfileKey ?? getDemoProfileKey())
  const [isIntroductionOpen, setIsIntroductionOpen] = useState(false)
  const [introductionNotice, setIntroductionNotice] = useState('')
  const hasClearedWelcomeState = useRef(false)

  useLayoutEffect(() => {
    if (!shouldShowIntroduction || hasClearedWelcomeState.current) return
    hasClearedWelcomeState.current = true
    navigate(`${location.pathname}${location.search}${location.hash}`, { replace: true, state: null })
  }, [location.hash, location.pathname, location.search, navigate, shouldShowIntroduction])

  useEffect(() => {
    if (!shouldShowIntroduction) return
    const frame = window.requestAnimationFrame(() => setIsIntroductionOpen(true))
    return () => window.cancelAnimationFrame(frame)
  }, [shouldShowIntroduction])

  function handleIntroductionAction(action: WelcomeIntroductionAction, doNotShowAgain: boolean) {
    const notices: string[] = []

    if (welcomeProfileKey) {
      if (!saveWelcomeIntroductionPreference(welcomeProfileKey, doNotShowAgain)) {
        notices.push('The introduction preference could not be saved in this browser.')
      }
    } else if (doNotShowAgain) {
      notices.push('This preview has no stable account ID, so this preference could not be saved.')
    }

    const notice = notices.join(' ')
    setIntroductionNotice(notice)
    setIsIntroductionOpen(false)

    if (action === 'watch') {
      navigate('/learning?video=introduction', {
        state: notice ? { learningNotice: notice } : null,
      })
    }
  }

  return (
    <div className="workspace-landing workspace-home w-full">
      {/* Page Header */}
      <header className="workspace-heading animate-home-fade-in-up delay-[50ms] motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none flex items-center gap-3 px-[clamp(1rem,1.75vw,2rem)] pt-0.5">
        <div className="flex size-11 shrink-0 items-center justify-center sm:size-12">
          <img
            src={welcomeIcon}
            alt=""
            aria-hidden="true"
            className="size-10 shrink-0 object-contain drop-shadow-xs sm:size-11"
          />
        </div>
        <div>
          <h1 className="sb-page-title text-slate-900" ref={homeHeading} tabIndex={-1}>
            Welcome to SimpleBIZ
          </h1>
          <p className="text-xs text-slate-600 sm:text-[13px]">
            Stay informed, discover helpful resources, and explore new opportunities for your business.
          </p>
        </div>
      </header>

      <section
        className="home-layout animate-home-scale-in delay-[120ms] motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none px-[clamp(1rem,1.75vw,2rem)]"
        aria-label="Home overview"
      >
        <section className="home-layout__card home-layout__getting-started" aria-label="Getting Started">
          <GettingStartedCard />
        </section>
        <section className="home-layout__card home-layout__learn" aria-label="Learn SimpleBIZ One">
          <LearnSimpleBizCard />
        </section>
        <section className="home-layout__card home-layout__featured" aria-label="Featured SimpleBIZ One">
          <FeaturedCard />
        </section>
        <section className="home-layout__card home-layout__editions" aria-label="Product Editions">
          <ProductEditionsCard />
        </section>
        <section className="home-layout__card home-layout__spotlight" aria-label="Business Spotlight">
          <BusinessSpotlightCard />
        </section>
        <section className="home-layout__card home-layout__listing" aria-label="Your Business Listing">
          <YourListingCard />
        </section>
        <section className="home-layout__promos" aria-label="SimpleBEE Marketplace and SimpleBIZ Mastermind">
          <section className="home-layout__card home-layout__marketplace" aria-label="SimpleBEE Marketplace">
            <BusinessDirectoryCard />
          </section>
          <section className="home-layout__card home-layout__mastermind" aria-label="SimpleBIZ Mastermind">
            <MastermindCard />
          </section>
        </section>
      </section>

      {isIntroductionOpen && (
        <WelcomeIntroductionDialog
          canSavePreference={Boolean(welcomeProfileKey)}
          onAction={handleIntroductionAction}
          returnFocusRef={homeHeading}
        />
      )}
      {introductionNotice && (
        <div className="welcome-introduction-notice" role="status" aria-live="polite">
          <p>{introductionNotice}</p>
          <button aria-label="Dismiss introduction message" onClick={() => setIntroductionNotice('')} type="button">Dismiss</button>
        </div>
      )}
    </div>
  )
}
