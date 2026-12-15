import { MapPin } from 'lucide-react'

export function YourListingCard() {
  return (
    <div className="flex h-full min-w-0 flex-col gap-2 rounded-xl border border-[#b5dcec] bg-[#d9f0f8] p-3 shadow-none">
      {/* Top Header */}
      <div>
        <div className="flex items-center gap-2">
          <div className="flex size-6 items-center justify-center rounded-full bg-[#00a2e8] text-white shadow-xs">
            <MapPin className="size-[22px]" />
          </div>
          <h2 className="text-[16px] font-semibold text-[#084869]">Your Business Listing</h2>
        </div>
        <p className="mt-1 text-[13px] font-normal leading-[1.4] text-[#0d557a]">
          Manage how customers find your business in the SimpleBEE Marketplace.
        </p>
      </div>

      {/* Middle Company Info */}
      <div className="flex min-h-0 flex-1 flex-col justify-center text-center">
        <h3 className="text-[18px] font-semibold text-slate-900">XYZ Enterprise</h3>
        <p className="mt-0.5 text-[13px] font-normal text-[#0d557a]">Business description</p>
      </div>

      {/* Bottom Action */}
      <div className="mt-auto flex justify-end">
        <button
          type="button"
          className="inline-flex items-center justify-center self-end rounded-md bg-[#0b86c7] px-2.5 py-1 text-[13px] font-medium text-white transition hover:bg-[#086795]"
        >
          Manage Listing
        </button>
      </div>
    </div>
  )
}
