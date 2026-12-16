export function MastermindCard() {
  return (
    <div className="relative flex min-w-0 flex-col overflow-hidden rounded-[12px] border border-[#58ba79] bg-[#e8f5ed] px-[clamp(1.25rem,3vw,2.5rem)] pb-4 pt-4">
      <div className="mastermind-art absolute right-5 top-3 flex w-[9rem] flex-col items-center gap-1">
        <svg
          className="pointer-events-none h-[7rem] w-[7rem] opacity-95"
          viewBox="0 0 120 110"
          aria-hidden="true"
        >
          <g fill="none" stroke="#70c99a" strokeWidth="1.5">
            <path d="m45 5 17 10v20L45 45 28 35V15L45 5Z" />
            <path d="m79 5 17 10v20L79 45 62 35V15L79 5Z" />
            <path d="m28 35 17 10v20L28 75 11 65V45l17-10Z" />
            <path d="m62 35 17 10v20L62 75 45 65V45l17-10Z" />
            <path d="m45 65 17 10v20L45 105 28 95V75l17-10Z" />
          </g>
          <path d="m96 35 17 10v20L96 75 79 65V45l17-10Z" fill="#53bf8b" stroke="#70c99a" strokeWidth="1.5" />
          <path d="m79 65 17 10v20L79 105 62 95V75l17-10Z" fill="#66c99a" stroke="#70c99a" strokeWidth="1.5" />
        </svg>
        <button
          type="button"
          className="inline-flex h-7 items-center justify-center whitespace-nowrap rounded-[0.35rem] bg-[#149bd7] px-3 text-[0.75rem] font-normal text-white transition hover:bg-[#0879bd]"
        >
          Explore Mastermind
        </button>
      </div>

      <div className="mastermind-copy relative z-10 w-[calc(100%_-_8.5rem)] min-w-0">
        <p className="m-0 text-[1.05rem] font-semibold leading-[1.05] text-[#267c4d]">SimpleBIZ</p>
        <h2 className="m-0 text-[1.45rem] font-medium leading-[1.05] text-[#209c70]">Mastermind</h2>
        <div className="mt-[0.4rem] border-t border-[#8bcda1]" aria-hidden="true" />
        <h3 className="mt-2 text-[1.05rem] font-semibold leading-[1.1] text-[#267c4d]">Build Wealth.</h3>
        <p className="mb-0 mt-1 w-full text-[0.85rem] leading-[1.25] text-[#75b387]">
          Connect with entrepreneurs and professionals. Share knowledge, discover opportunities, and build wealth together.
        </p>
      </div>

      <p className="relative z-10 mx-auto mb-0 mt-auto pt-3 text-center text-[0.7rem] leading-[1.1] text-[#8bb897]">
        Community &middot; Groups &middot; Circles &middot; Elite
      </p>
    </div>
  )
}
