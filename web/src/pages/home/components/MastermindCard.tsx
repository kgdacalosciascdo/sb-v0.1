export function MastermindCard() {
  return (
    <div className="relative h-full min-h-0 min-w-0 overflow-hidden rounded-[0.7rem] border border-[#58ba79] bg-[#e8f5ed] px-[1.85rem] pb-[1rem] pt-[0.85rem] max-[36rem]:px-[1.25rem]">
      <svg
        className="pointer-events-none absolute right-[0.45rem] top-[0.35rem] h-[7rem] w-[7rem] opacity-95 max-[36rem]:right-[0.2rem] max-[36rem]:w-[6.5rem]"
        viewBox="0 0 120 140"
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

      <div className="relative z-10 flex h-full w-[58%] min-w-0 flex-col max-[36rem]:w-[57%]">
        <p className="m-0 text-[0.78rem] font-medium leading-[1.05] text-[#267c4d]">SimpleBIZ</p>
        <h2 className="m-0 text-[1.12rem] font-medium leading-[1.05] text-[#209c70]">Mastermind</h2>
        <h3 className="mt-[0.65rem] w-full border-t border-[#8bcda1] pt-[0.4rem] text-[0.84rem] font-medium leading-[1.1] text-[#267c4d]">Build Wealth.</h3>
        <p className="mb-0 mt-[0.35rem] w-[95%] text-[0.68rem] leading-[1.2] text-[#75b387]">
          Connect with entrepreneurs and professionals. Share knowledge, discover opportunities, and build wealth together.
        </p>
      </div>

      <button
        type="button"
        className="absolute bottom-[1.65rem] right-[0.9rem] z-20 inline-flex items-center justify-center whitespace-nowrap rounded-[0.35rem] bg-[#149bd7] px-[0.7rem] py-[0.25rem] text-[0.62rem] leading-[1.15] text-white transition hover:bg-[#0879bd] max-[36rem]:right-[0.65rem]"
      >
        Explore Mastermind
      </button>

      <p className="absolute bottom-[0.4rem] right-[0.55rem] z-10 m-0 whitespace-nowrap text-right text-[0.55rem] leading-[1.1] text-[#8bb897]">
        Community &middot; Groups &middot; Circles &middot; Elite
      </p>
    </div>
  )
}
