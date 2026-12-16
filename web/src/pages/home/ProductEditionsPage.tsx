import { Check, ChevronLeft, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  productEditions,
  type ProductEditionDefinition,
  type ProductEditionId,
} from '../../features/product-editions/productEditions'

type ProductEditionCardProps = {
  edition: ProductEditionDefinition
  currentEdition: ProductEditionId | null
}

function ProductEditionCard({ edition, currentEdition }: ProductEditionCardProps) {
  const isCurrentEdition = currentEdition === edition.id
  const hasCurrentEdition = currentEdition !== null

  return (
    <div className="flex h-full min-w-0 flex-col">
      {hasCurrentEdition && (
        <div className="flex h-11 shrink-0 items-start">
          {isCurrentEdition && (
            <div className="flex h-9 w-full items-center justify-center rounded-[10px] bg-[#00d9b5] px-3 text-center text-[14px] font-semibold text-[#211760]">
              Your current edition
            </div>
          )}
        </div>
      )}

      <article
        aria-labelledby={`edition-${edition.id}-title`}
        className={`flex min-w-0 flex-1 flex-col rounded-xl border p-3 text-[#211760] shadow-sm sm:p-4 ${edition.id === 'free' ? 'border-2' : 'border'}`}
        id={`edition-${edition.id}`}
        style={{ backgroundColor: edition.colors.surface, borderColor: edition.colors.border }}
      >
        <div className="flex min-w-0 -translate-x-8 items-center justify-center gap-3">
          <img
            aria-hidden="true"
            alt=""
            className="size-10 shrink-0 scale-[1.75] object-contain"
            src={edition.illustration}
          />
          <div className="min-w-0 self-center text-center">
            <p className="text-[16px] font-normal leading-tight text-[#211760]">
              Simple<span className="font-bold">BIZ</span>
            </p>
            <h2 className="text-[28px] font-bold leading-tight sm:text-[30px]" id={`edition-${edition.id}-title`}>
              {edition.name}
            </h2>
          </div>
        </div>

        <a
          className="mt-4 inline-flex h-8 w-fit max-w-full shrink-0 items-center justify-center self-center rounded-full border-2 border-[#0071bd] px-4 text-center text-[13px] font-medium leading-tight no-underline transition-colors hover:bg-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071bd]"
          href={`#${edition.guide.id}`}
        >
          {edition.tagline}
        </a>
        <p className="mt-3 min-h-10 text-left text-[14px] leading-[1.4] text-slate-700">
          {edition.description}
        </p>

        <div aria-hidden="true" className="mb-3 mt-3 h-px w-full bg-slate-500/60" />

        <ul className="flex flex-col gap-2.5 text-[13px] leading-snug text-slate-800">
          {edition.features.map((feature) => (
            <li className="flex min-w-0 items-start gap-2" key={feature}>
              <span className="mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-full border border-[#0871b5] bg-[#13b85a] text-white">
                <Check aria-hidden="true" className="size-3" strokeWidth={3} />
              </span>
              <span className="min-w-0">{feature}</span>
            </li>
          ))}
        </ul>

        <footer className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
          <div>
            <p className="text-[22px] font-semibold leading-none text-[#211760]">
              {edition.price}
            </p>
            <p className="mt-1 text-[13px] leading-tight text-slate-700">{edition.priceDetail}</p>
          </div>
          <a
            className="inline-flex min-h-9 items-center justify-center rounded-md bg-[#0b91dc] px-4 py-2 text-[13px] font-medium text-white transition hover:bg-[#0879bd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0879bd]"
            href={`#${edition.guide.id}`}
          >
            Learn More
          </a>
        </footer>
      </article>
    </div>
  )
}

type ProductEditionsPageProps = {
  currentEdition?: ProductEditionId | null
}

export function ProductEditionsPage({ currentEdition = 'free' }: ProductEditionsPageProps) {
  return (
    <div className="workspace-landing product-editions-page">
      <header className="workspace-heading flex flex-col gap-4 px-[clamp(1rem,1.75vw,2rem)] pt-0.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center text-[#38a8e8] sm:size-14">
            <Layers aria-hidden="true" className="size-11 sm:size-12" strokeWidth={1.8} />
          </span>
          <div className="min-w-0">
            <h1 className="sb-page-title !text-[30px] !font-semibold !leading-tight text-slate-900 sm:!text-[32px]">
              SB1 Product Editions
            </h1>
            <p className="text-[13px] leading-relaxed text-slate-700">
              Choose the edition that fits your business stage. Same platform. More capabilities as you grow.
              {' '}Not sure where to start? Start with SB1 Free. It&apos;s FREE! :)
            </p>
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

      <section
        aria-label="SB1 product editions and guide"
        className="mx-[clamp(1rem,1.75vw,2rem)] rounded-2xl bg-[#218dcb] p-3 text-white shadow-sm sm:p-4 lg:p-5"
      >
        <div
          aria-label="Edition comparison"
          className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-2 2xl:grid-cols-4 lg:gap-4"
          id="edition-comparison"
        >
          {productEditions.map((edition) => (
            <ProductEditionCard
              currentEdition={currentEdition}
              edition={edition}
              key={edition.id}
            />
          ))}
        </div>

        <section aria-labelledby="edition-guide-title" className="mt-5 sm:mt-6">
          <header className="flex items-center justify-between gap-4 border-b border-[#9fd9f2] pb-2">
            <h2 className="text-base font-semibold" id="edition-guide-title">Edition Guide</h2>
            <a
              className="shrink-0 text-[13px] font-semibold text-white underline-offset-4 transition hover:underline sm:text-sm"
              href="#edition-comparison"
            >
              Compare All Features &gt;
            </a>
          </header>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-4 lg:gap-4">
            {productEditions.map((edition) => {
              return (
                <article
                  className="flex min-w-0 items-center gap-3 rounded-xl p-3 text-[#211760] sm:gap-4 sm:p-4"
                  id={edition.guide.id}
                  key={edition.id}
                  style={{ backgroundColor: edition.colors.surface }}
                >
                  <img
                    aria-hidden="true"
                    alt=""
                    className="size-12 shrink-0 scale-125 object-contain sm:size-[52px]"
                    src={edition.guide.illustration}
                  />
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold leading-tight">
                      {edition.guide.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-[1.4] text-slate-700">
                      {edition.guide.description}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </section>
    </div>
  )
}
