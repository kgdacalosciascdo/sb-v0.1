import { MapPin } from 'lucide-react'

export function YourListingCard() {
  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col justify-between rounded-xl border border-[#e2b625] bg-[#f6f0e2] p-3 shadow-none">
      {/* Top Header */}
      <div>
        <div className="flex items-center gap-2">
          <div className="flex size-5 items-center justify-center rounded-full bg-[#00a2e8] text-white shadow-xs">
            <MapPin className="size-3" />
          </div>
          <h2 className="text-[14px] font-bold text-[#084869]">Your Business Listing</h2>
        </div>
        <p className="mt-1 text-[11px] leading-tight text-[#0d557a]">
          Manage how customers find your business in the SimpleBEE Marketplace.
        </p>
      </div>

      {/* Middle Company Info */}
      <div className="my-2 text-center">
        <h3 className="text-sm font-bold text-slate-900 sm:text-[15px]">XYZ Enterprise</h3>
        <p className="mt-0.5 text-[11px] text-[#0d557a]">Business description</p>
      </div>

      {/* Bottom Action */}
      <div className="flex justify-end">
        <button
          type="button"
          className="inline-flex items-center justify-center self-end rounded-md bg-[#0b86c7] px-2.5 py-1 text-xs text-white transition hover:bg-[#086795]"
        >
          Manage Listing
        </button>
      </div>
    </div>
  )
}
