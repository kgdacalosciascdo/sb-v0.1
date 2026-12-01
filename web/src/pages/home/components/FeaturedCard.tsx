import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Megaphone, MoreHorizontal, Star } from 'lucide-react'
import featuredDashboardImg from '../../../assets/images/home/featured-dashboard.png'

export function FeaturedCard() {
  const [showNoticeMenu, setShowNoticeMenu] = useState(false)

  return (
    <div className="home-sky home-featured flex flex-col rounded-2xl border border-[#fbc02d]/70 bg-[#fde887] p-4 shadow-xs transition hover:shadow-sm">
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-[0.83fr_1.17fr]">
        {/* Left Column: Featured, Title, Divider, Body, Learn more */}
        <div className="flex flex-col">
          {/* Featured Header */}
          <div className="flex items-center gap-1.5">
            <Star aria-hidden="true" className="size-4.5 fill-[#3aa4e8] text-[#3aa4e8]" />
            <h2 className="text-[15px] font-bold text-[#211760]">Featured</h2>
          </div>

          {/* Title */}
          <h3 className="mt-2 text-[13px] font-bold leading-tight text-slate-900">
            What is<br />SimpleBIZ One (SB1)?
          </h3>

          {/* Subtle Divider */}
          <div className="my-1.5 h-px w-full bg-[#82cbea]" />

          {/* Description Text */}
          <p className="leading-snug text-slate-800">
            SimpleBIZ One offers a simpler, faster way to manage your day-to-day business activities. Discover intuitive workspaces, guided setup, and practical tools that help you stay organized, in control, and ready to grow.
          </p>

          {/* Learn More Button directly below paragraph, aligned right */}
          <div className="mt-2 flex justify-end">
            <Link className="home-cta" to="/dashboard">Learn More</Link>
          </div>
        </div>

        {/* Right Column: Tablet Dashboard Preview + Updates & Notices */}
        <div className="flex flex-col">
          {/* Tablet Mockup Preview (Lowered more) */}
          <div className="overflow-hidden rounded-xl border border-slate-900 bg-white shadow-xs">
            <img
              src={featuredDashboardImg}
              alt="SimpleBIZ One Dashboard Preview"
              className="home-preview"
            />
          </div>

          {/* Updates & Notices Section immediately below preview */}
          <div className="mt-2">
            {/* Header with Authentic Blue Megaphone */}
            <div className="flex items-center gap-2">
              <span className="text-[13.5px] font-bold text-slate-900 sm:text-[14px]">
                Updates &amp; Notices
              </span>
              <Megaphone
                aria-hidden="true"
                className="size-4.5 fill-[#38bdf8] text-[#00a2e8] -rotate-12"
              />
            </div>

            {/* Subtle Divider */}
            <div className="my-1.5 h-px w-full bg-[#82cbea]" />

            {/* Maintenance Info + Options Ellipsis */}
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[12.5px] font-bold leading-tight text-slate-900 sm:text-[13px]">
                  Scheduled maintenance
                </div>
                <div className="mt-1 text-[11px] leading-tight text-slate-700 sm:text-[11.5px]">
                  29 August 2026, 1:00-2:00 AM
                </div>
              </div>

              <div className="relative">
                <button
                  type="button"
                  aria-label="More notices options"
                  onClick={() => setShowNoticeMenu((prev) => !prev)}
                  className="home-cta"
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
    </div>
  )
}
