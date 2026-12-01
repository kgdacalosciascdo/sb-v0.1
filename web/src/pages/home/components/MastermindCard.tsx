import { MessageSquare } from 'lucide-react'

export function MastermindCard() {
  return (
    <div className="home-green flex flex-col justify-between rounded-xl border border-[#32bcf7] bg-[#67d0fc] p-4 shadow-xs transition hover:shadow-sm">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <MessageSquare
            aria-hidden="true"
            className="size-4.5 fill-[#84cc16] text-[#84cc16]"
          />
          <h2 className="text-[14px] font-bold text-[#053d5a]">SimpleBIZ Mastermind</h2>
        </div>
        <h3 className="mt-2 border-t border-green-600/40 pt-2 font-semibold text-green-800">Build Wealth.</h3>
        <p className="mt-1 max-w-xs text-[11px] leading-relaxed text-green-800">
          Connect with entrepreneurs and professionals. Share knowledge, discover opportunities, and build wealth together.
        </p>
      </div>

      {/* Sub-pills / tags */}
      <div className="my-2 text-center text-[11px] font-medium text-[#074667]">
        Community · Groups · Circles · Elite
      </div>

      {/* Action CTA */}
      <div className="flex justify-center">
        <button
          type="button"
          className="home-cta"
        >
          Explore Mastermind
        </button>
      </div>
    </div>
  )
}
