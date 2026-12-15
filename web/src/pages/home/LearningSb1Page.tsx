import { useState } from 'react'
import {
  Calculator,
  ChevronLeft,
  Landmark,
  Layers,
  Pause,
  Play,
  Rocket,
  Settings,
  Store,
  Volume2,
  VolumeX,
  type LucideIcon,
} from 'lucide-react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import cashAccountsThumbnail from '../../assets/icons/cash-accounts.png'
import cashierThumbnail from '../../assets/icons/cashier.png'
import learnGuideThumbnail from '../../assets/images/home/learn-guide.png'
import learnSetupThumbnail from '../../assets/images/home/learn-setup.png'
import './learning-sb1-page.css'

type Tutorial = {
  id: string
  title: string
  subtitle: string
  thumbnail: string
  thumbnailColor: string
  thumbnailIcon: LucideIcon
  thumbnailIconColor: string
  durationSeconds: number
  description: string
}

const INTRODUCTION_TUTORIAL: Tutorial = {
  id: 'introduction',
  title: 'What is SimpleBIZ One?',
  subtitle: 'SB1 Introduction',
  thumbnail: learnGuideThumbnail,
  thumbnailColor: '#dff3f9',
  thumbnailIcon: Layers,
  thumbnailIconColor: '#1688c5',
  durationSeconds: 60,
  description: 'Discover the seven integrated business workspaces of SB1.',
}

const TUTORIALS: Tutorial[] = [
  {
    id: 'getting-started',
    title: 'Getting Started with SB1',
    subtitle: 'SB1 Guide',
    thumbnail: learnSetupThumbnail,
    thumbnailColor: '#dff3f9',
    thumbnailIcon: Rocket,
    thumbnailIconColor: '#ef493b',
    durationSeconds: 180,
    description: 'Take the first steps to prepare your SimpleBIZ One workspace.',
  },
  {
    id: 'workspaces',
    title: 'The 7 Business Workspaces',
    subtitle: 'SB1 Guide',
    thumbnail: learnGuideThumbnail,
    thumbnailColor: '#60c9e8',
    thumbnailIcon: Layers,
    thumbnailIconColor: '#1285c2',
    durationSeconds: 240,
    description: 'See how the seven integrated workspaces help run your business.',
  },
  {
    id: 'business-setup',
    title: 'Setting Up Your Business',
    subtitle: 'SB1 Guide',
    thumbnail: learnSetupThumbnail,
    thumbnailColor: '#e4f2d5',
    thumbnailIcon: Store,
    thumbnailIconColor: '#1688c5',
    durationSeconds: 300,
    description: 'Configure your business profile and essential settings.',
  },
  {
    id: 'first-sale',
    title: 'Recording Your First Sale',
    subtitle: 'SB1 Guide',
    thumbnail: cashierThumbnail,
    thumbnailColor: '#f5e7c1',
    thumbnailIcon: Calculator,
    thumbnailIconColor: '#147eae',
    durationSeconds: 210,
    description: 'Learn the basic steps for recording a customer sale.',
  },
  {
    id: 'cash-accounts',
    title: 'Managing Your Cash Accounts',
    subtitle: 'SB1 Guide',
    thumbnail: cashAccountsThumbnail,
    thumbnailColor: '#b9e2ee',
    thumbnailIcon: Landmark,
    thumbnailIconColor: '#0877ad',
    durationSeconds: 195,
    description: 'Review cash account setup and everyday account activity.',
  },
]

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`
}

export function LearningSb1Page() {
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const requestedTutorialId = searchParams.get('video')
  const [activeTutorialId, setActiveTutorialId] = useState(() => {
    if (requestedTutorialId === INTRODUCTION_TUTORIAL.id) return INTRODUCTION_TUTORIAL.id
    return TUTORIALS.some((tutorial) => tutorial.id === requestedTutorialId)
      ? requestedTutorialId as string
      : INTRODUCTION_TUTORIAL.id
  })
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(() =>
    requestedTutorialId === INTRODUCTION_TUTORIAL.id || !requestedTutorialId ? 30 : 0
  )

  const activeTutorial = activeTutorialId === INTRODUCTION_TUTORIAL.id
    ? INTRODUCTION_TUTORIAL
    : TUTORIALS.find((tutorial) => tutorial.id === activeTutorialId) ?? INTRODUCTION_TUTORIAL
  const progress = (elapsedSeconds / activeTutorial.durationSeconds) * 100
  const navigationNotice = (location.state as { learningNotice?: string } | null)?.learningNotice

  function selectTutorial(tutorialId: string) {
    setActiveTutorialId(tutorialId)
    setElapsedSeconds(0)
    setIsPlaying(false)
  }

  return (
    <div className="workspace-landing learning-sb1-page">
      <header className="workspace-heading flex flex-col gap-4 px-[clamp(1rem,1.75vw,2rem)] pt-0.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center text-[#38a8e8] sm:size-14">
            <Layers aria-hidden="true" className="size-11 sm:size-12" strokeWidth={1.8} />
          </span>
          <div className="min-w-0">
            <h1 className="sb-page-title text-slate-900">Learning SB1</h1>
            <p className="text-xs text-slate-700 sm:text-[13px]">Learn how to make the most of SimpleBIZ One.</p>
          </div>
        </div>
        <Link
          className="inline-flex items-center gap-1 self-start text-sm font-medium text-[#0b5b84] transition hover:text-[#073c5b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#168cc3] sm:self-center"
          to="/"
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
          Back to Welcome Page
        </Link>
      </header>

      {navigationNotice && (
        <p className="mx-[clamp(1rem,1.75vw,2rem)] rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900" role="status">
          {navigationNotice}
        </p>
      )}

      <section
        aria-label="SB1 tutorials"
        className="learning-sb1-card mx-[clamp(1rem,1.75vw,2rem)] grid min-w-0 gap-4 rounded-2xl bg-[#1584bc] p-3 text-white shadow-sm sm:p-4 lg:grid-cols-[minmax(0,3fr)_minmax(17rem,1fr)] lg:p-4"
      >
        <section aria-label="Video player and tutorial details" className="min-w-0">
          <div className="learning-sb1-player rounded-xl" role="group" aria-label={`${activeTutorial.title} preview player`}>
            <img src={activeTutorial.thumbnail} alt="" className="learning-sb1-poster-image" />
            <div className="learning-sb1-controls flex flex-wrap items-center gap-x-3 gap-y-2 text-white">
              <button
                aria-label={isPlaying ? 'Pause tutorial preview' : 'Play tutorial preview'}
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-full transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                onClick={() => setIsPlaying((playing) => !playing)}
                type="button"
              >
                {isPlaying ? <Pause aria-hidden="true" className="size-5 fill-current" /> : <Play aria-hidden="true" className="size-5 fill-current" />}
              </button>
              <button
                aria-label={isMuted ? 'Unmute preview' : 'Mute preview'}
                aria-pressed={isMuted}
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-md transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                onClick={() => setIsMuted((muted) => !muted)}
                type="button"
              >
                {isMuted ? <VolumeX aria-hidden="true" className="size-5" /> : <Volume2 aria-hidden="true" className="size-5" />}
              </button>
              <input
                aria-label="Tutorial preview position"
                className="learning-sb1-progress min-w-24 flex-1"
                max={activeTutorial.durationSeconds}
                min={0}
                onChange={(event) => setElapsedSeconds(Number(event.target.value))}
                step={1}
                style={{
                  background: `linear-gradient(to right, #f43f3f ${progress}%, rgb(255 255 255 / 88%) ${progress}%)`,
                }}
                type="range"
                value={elapsedSeconds}
              />
              <span aria-live="off" className="shrink-0 text-xs font-medium tabular-nums sm:text-sm">
                {formatTime(elapsedSeconds)} / {formatTime(activeTutorial.durationSeconds)}
              </span>
              <span aria-hidden="true" className="inline-flex size-8 shrink-0 items-center justify-center rounded-md">
                <Settings aria-hidden="true" className="size-5" />
              </span>
            </div>
          </div>

          <div className="mt-4 px-1">
            <h2 className="text-xl font-semibold leading-tight sm:text-2xl">{activeTutorial.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-white/90 sm:text-base">{activeTutorial.description}</p>
          </div>
        </section>

        <aside aria-label="Up Next tutorial playlist" className="flex min-w-0 flex-col" id="learning-playlist">
          <h2 className="mb-3 text-xl font-semibold sm:text-2xl">Up Next</h2>
          <div className="flex min-w-0 flex-col gap-4">
            {TUTORIALS.map((tutorial) => {
              const isActive = tutorial.id === activeTutorialId
              const ThumbnailIcon = tutorial.thumbnailIcon

              return (
                <button
                  aria-pressed={isActive}
                  className="learning-sb1-playlist-item flex min-w-0 items-center gap-3 rounded-lg border border-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  key={tutorial.id}
                  onClick={() => selectTutorial(tutorial.id)}
                  type="button"
                >
                  <span
                    className={`learning-sb1-thumbnail-wrap grid shrink-0 place-items-center overflow-hidden rounded-lg ${isActive ? 'ring-2 ring-white ring-offset-2 ring-offset-[#1584bc]' : ''}`}
                    style={{ backgroundColor: tutorial.thumbnailColor }}
                  >
                    <ThumbnailIcon aria-hidden="true" className="size-9" strokeWidth={1.8} style={{ color: tutorial.thumbnailIconColor }} />
                  </span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="text-sm font-semibold leading-snug text-white sm:text-base">{tutorial.title}</span>
                    <span className="text-xs text-[#b8dced]">{tutorial.subtitle}</span>
                  </span>
                </button>
              )
            })}
          </div>
          <a className="mt-4 self-center text-sm font-semibold text-white underline-offset-4 transition hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href="#learning-playlist">
            View All Videos &gt;
          </a>
        </aside>
      </section>
    </div>
  )
}
