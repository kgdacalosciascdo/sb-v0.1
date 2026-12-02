import { useState, type FormEvent } from 'react'
import simpleBee from '../../../assets/images/home/simplebee-bee.png'

const marketplaceBenefits = [
  { badge: 'B2B', text: 'Wholesale, quotations, bulk purchases, and repeat orders.' },
  { badge: 'B2C', text: 'Retail shopping, local stores, delivery, and pickup.' },
  { badge: 'SME', text: 'Buy local. Sell local. Grow local.' },
]

export function BusinessDirectoryCard() {
  const [searchQuery, setSearchQuery] = useState('')

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
  }

  return (
    <div className="relative flex h-full min-h-0 min-w-0 flex-col justify-between gap-[0.3rem] overflow-visible rounded-[0.8rem] border border-[#efc342] bg-[#f7f2e5] p-3 shadow-none max-[36rem]:min-h-[12rem]">
      <svg className="pointer-events-none absolute left-[-0.5rem] top-[0.3rem] z-10 h-[5.8rem] w-[7rem] max-w-none select-none max-[36rem]:h-[5.4rem] max-[36rem]:w-[6rem]" viewBox="0 0 112 105" preserveAspectRatio="none" aria-hidden="true">
        <path d="M65 64 81 73v18l-16 9-16-9V73l16-9Z" fill="#ffe9a3" opacity=".72" />
        <path d="M81 35 97 44v18l-16 9-16-9V44l16-9Z" fill="#f8d95d" opacity=".62" />
        <path d="M17 35 33 44v18l-16 9-16-9V44l16-9Z" fill="#ffd744" stroke="#f5c43b" strokeOpacity=".35" strokeWidth="1" />
        <path d="M49 35 65 44v18l-16 9-16-9V44l16-9Z" fill="#ffdc57" stroke="#f5c43b" strokeOpacity=".35" strokeWidth="1" />
        <path d="M33 3 49 12v18l-16 9-16-9V12l16-9Z" fill="#ffcf24" stroke="#f5bd25" strokeOpacity=".4" strokeWidth="1" />
      </svg>
      <img className="pointer-events-none absolute left-[2.8rem] top-[1rem] z-10 h-[2.5rem] w-[3rem] object-contain max-[36rem]:left-[2.5rem]" src={simpleBee} alt="" aria-hidden="true" />

      <div className="relative z-20 flex min-w-0 items-start pl-[5rem] max-[36rem]:pl-[4.4rem]">
        <div className="w-fit min-w-0">
          <h2 className="!m-0 flex gap-0 text-[clamp(1.2rem,1.4vw,1.5rem)] font-medium leading-none tracking-[-0.03em] text-[#1f2b44]"><span>Simple</span><strong className="font-medium text-[#f4b400]">BEE</strong></h2>
          <p className="mt-[0.15rem] text-center text-[clamp(0.78rem,0.95vw,0.9rem)] leading-[1.1] text-[#7d5f3b]">Marketplace</p>
        </div>
      </div>

      <div className="relative z-20 ml-[2.6rem] flex w-[calc(100%_-_6.5rem)] min-w-0 max-w-none flex-col gap-[0.3rem] max-[36rem]:ml-[2rem] max-[36rem]:w-[calc(100%_-_5rem)]">
        <p className="m-0 text-center text-[clamp(0.82rem,1vw,0.95rem)] font-medium leading-[1.15] text-[#6b4d2b]">Do Business.</p>

        <form className="flex h-[1.8rem] w-full min-w-0 items-center gap-[0.35rem] rounded-full border border-[#e6c45e] bg-white p-[0.15rem] pl-[1rem] pr-1 transition focus-within:border-[#e6a900] focus-within:ring-2 focus-within:ring-[#e6a90026]" aria-label="Search SimpleBEE Marketplace" onSubmit={handleSearch}>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search products, services, or businesses..."
            aria-label="Search products, services, or businesses"
            className="h-full w-full min-w-0 flex-1 border-0 bg-transparent px-1 text-[clamp(0.62rem,0.72vw,0.75rem)] text-slate-700 outline-none placeholder:text-[#9a9da3]"
          />
          <button className="h-full min-w-[5rem] shrink-0 rounded-full bg-[#078fda] px-3 text-[clamp(0.68rem,0.8vw,0.78rem)] font-medium text-white transition hover:bg-[#0879bd]" type="submit">Search</button>
        </form>
      </div>

      <ul className="relative z-20 mt-[0.45rem] grid min-w-0 grid-cols-3 gap-[clamp(0.35rem,0.8vw,0.85rem)] p-0 [list-style:none] max-[36rem]:grid-cols-1 max-[36rem]:gap-[0.4rem]" aria-label="Marketplace benefits">
        {marketplaceBenefits.map(({ badge, text }) => (
          <li className="flex min-w-0 items-center gap-[0.35rem] text-[clamp(0.58rem,0.68vw,0.72rem)] leading-[1.2] text-[#8f7758] max-[36rem]:text-[0.68rem]" key={badge}>
            <span className="grid size-[1.6rem] shrink-0 place-items-center [clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)] bg-[#f8db70] text-[0.53rem] font-bold text-[#fffdf5]" aria-hidden="true">{badge}</span>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
