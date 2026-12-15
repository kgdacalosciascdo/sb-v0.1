import { Link } from 'react-router-dom'
import { createPortal } from 'react-dom'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Expand, Megaphone, MoreHorizontal, Star, X } from 'lucide-react'
import featuredDashboardVideo from '../../../assets/videos/dashboard_animation.mp4'

export function FeaturedCard() {
  const [showNoticeMenu, setShowNoticeMenu] = useState(false)
  const [isVideoExpanded, setIsVideoExpanded] = useState(false)
  const previewButtonRef = useRef<HTMLButtonElement>(null)
  const previewVideoRef = useRef<HTMLVideoElement>(null)
  const closeExpandedVideo = useCallback(() => {
    setIsVideoExpanded(false)
    window.requestAnimationFrame(() => previewButtonRef.current?.focus())
  }, [])

  useEffect(() => {
    const previewVideo = previewVideoRef.current
    if (!previewVideo) return

    if (isVideoExpanded) {
      previewVideo.pause()
    } else {
      void previewVideo.play().catch(() => {})
    }
  }, [isVideoExpanded])

  useEffect(() => {
    if (!isVideoExpanded) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeExpandedVideo()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [closeExpandedVideo, isVideoExpanded])

  return (
    <div className="flex min-w-0 flex-col rounded-xl border border-[#b5dcec] bg-[#d9f0f8] px-4 py-3 shadow-none">
      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[0.83fr_1.17fr]">
        {/* Left Column: Featured, Title, Divider, Body, Learn more */}
        <div className="flex min-w-0 flex-col">
          {/* Featured Header */}
          <div className="flex items-center gap-1.5">
            <Star aria-hidden="true" className="size-6 fill-[#3aa4e8] text-[#3aa4e8]" />
            <h2 className="text-[16px] font-semibold text-[#211760]">Featured</h2>
          </div>

          {/* Title */}
          <h3 className="mt-1.5 text-[15px] font-semibold leading-tight text-slate-900">
            What is SimpleBIZ One (SB1)?
          </h3>

          {/* Subtle Divider */}
          <div className="my-1 h-px w-full bg-[#b5dcec]" />

          {/* Description Text */}
          <p className="m-0 text-[13px] font-normal leading-[1.45] text-slate-800">
            SimpleBIZ One offers a simpler, faster way to manage your day-to-day business activities. Discover intuitive workspaces, guided setup, and practical tools that help you stay organized, in control, and ready to grow.
          </p>

          {/* Learn More Button directly below paragraph, aligned right */}
          <div className="mt-[0.35rem] flex justify-end">
            <Link className="inline-flex items-center justify-center rounded-md bg-[#0b86c7] px-[0.45rem] py-[0.18rem] text-[13px] font-medium leading-[1.2] text-white transition hover:bg-[#086795]" to="/learning?video=introduction">Learn More</Link>
          </div>
        </div>

        {/* Right Column: Tablet Dashboard Preview + Updates & Notices */}
        <div className="flex min-w-0 flex-col">
          {/* Dashboard preview */}
          <div className="overflow-hidden rounded-lg border border-slate-900 bg-white shadow-none">
            <button
              ref={previewButtonRef}
              type="button"
              aria-label="Enlarge the SimpleBIZ dashboard video"
              aria-haspopup="dialog"
              onClick={() => setIsVideoExpanded(true)}
              className="group relative block w-full cursor-zoom-in bg-white p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0288d1]"
            >
              <video
                ref={previewVideoRef}
                src={featuredDashboardVideo}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
                className="block aspect-[1.55] w-full object-contain"
              />
              <span className="pointer-events-none absolute right-2 top-2 inline-flex size-7 items-center justify-center rounded-md bg-slate-950/[0.65] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand aria-hidden="true" className="size-4" />
              </span>
            </button>
          </div>

          {/* Updates & Notices Section immediately below preview */}
          <div className="mt-2">
            {/* Header with Authentic Blue Megaphone */}
            <div className="flex items-center gap-2">
              <span className="text-[15px] font-semibold text-slate-900">
                Updates &amp; Notices
              </span>
              <Megaphone
                aria-hidden="true"
                className="size-6 fill-[#38bdf8] text-[#00a2e8] -rotate-12"
              />
            </div>

            {/* Subtle Divider */}
            <div className="my-1.5 h-px w-full bg-[#b5dcec]" />

            {/* Maintenance Info + Options Ellipsis */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[14px] font-semibold leading-tight text-slate-900">
                  Scheduled maintenance
                </div>
                <div className="mt-1 text-[13px] font-normal leading-tight text-slate-700">
                  29 August 2026, 1:00-2:00 AM
                </div>
              </div>

              <div className="relative">
                <button
                  type="button"
                  aria-label="More notices options"
                  onClick={() => setShowNoticeMenu((prev) => !prev)}
                  className="inline-flex items-center justify-center rounded-md bg-[#0b86c7] px-2 py-1 text-white transition hover:bg-[#086795]"
                >
                  <MoreHorizontal className="size-4" />
                </button>

                {showNoticeMenu && (
                  <div className="absolute right-0 bottom-full mb-1 w-48 rounded-lg border border-amber-300 bg-white p-2 text-xs text-slate-700 shadow-lg z-20">
                    <p className="font-semibold text-slate-900">System Maintenance</p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      Routine server performance optimizations. SB1 services may briefly be offline.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {isVideoExpanded && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-3 sm:p-8"
          onClick={closeExpandedVideo}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged SimpleBIZ dashboard video"
            className="relative w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              autoFocus
              aria-label="Close enlarged video"
              onClick={closeExpandedVideo}
              className="absolute -right-2 -top-3 z-10 inline-flex size-9 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition hover:bg-slate-100 sm:-right-3 sm:-top-4"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
            <video
              src={featuredDashboardVideo}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="aspect-video max-h-[88vh] w-full rounded-lg bg-black object-contain shadow-2xl"
            />
          </div>
        </div>,
        document.body,
      )}
    </div>
  )
}
