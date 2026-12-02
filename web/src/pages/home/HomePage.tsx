import welcomeIcon from '../../assets/images/home/welcome-icon.png'
import { FeaturedCard } from './components/FeaturedCard'
import { LearnSimpleBizCard } from './components/LearnSimpleBizCard'
import { GettingStartedCard } from './components/GettingStartedCard'
import { YourListingCard } from './components/YourListingCard'
import { BusinessSpotlightCard } from './components/BusinessSpotlightCard'
import { BusinessDirectoryCard } from './components/BusinessDirectoryCard'
import { MastermindCard } from './components/MastermindCard'

export function HomePage() {
  const businessSpotlight = (
    <section className="animate-home-row-2 animate-home-scale-in delay-[220ms] motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none grid h-full min-h-0 grid-cols-1 gap-[var(--workspace-gap)]" aria-label="Business Directory and Spotlight">
      <YourListingCard />
      <BusinessSpotlightCard />
    </section>
  )

  return (
    <div className="workspace-landing workspace-home w-full">
      {/* Page Header */}
      <header className="workspace-heading animate-home-fade-in-up delay-[50ms] motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none flex items-center gap-3 pt-0.5">
        <div className="flex size-11 shrink-0 items-center justify-center sm:size-12">
          <img
            src={welcomeIcon}
            alt=""
            aria-hidden="true"
            className="size-10 shrink-0 object-contain drop-shadow-xs sm:size-11"
          />
        </div>
        <div>
          <h1 className="sb-page-title text-slate-900">
            Welcome to SimpleBIZ
          </h1>
          <p className="text-xs text-slate-600 sm:text-[13px]">
            Stay informed, discover helpful resources, and explore new opportunities for your business.
          </p>
        </div>
      </header>

      {/* Row 1: Featured, Learn SimpleBIZ, Getting Started */}
      <section
        className="animate-home-row-1 animate-home-scale-in delay-[120ms] motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none grid h-full min-h-0 grid-cols-1 items-stretch gap-[var(--workspace-gap)] xl:grid-cols-[2.1fr_1fr_1fr]"
        aria-label="Highlights and Getting Started"
      >
        <FeaturedCard />
        <LearnSimpleBizCard />
        <GettingStartedCard />
      </section>

      {businessSpotlight}

      <div className="home-discovery h-full min-h-0">
        <section className="animate-home-row-3 animate-home-scale-in delay-[320ms] motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none grid h-full min-h-0 grid-cols-1 gap-[var(--workspace-gap)]" aria-label="Marketplace and Mastermind">
          <BusinessDirectoryCard />
          <MastermindCard />
        </section>
      </div>
    </div>
  )
}
