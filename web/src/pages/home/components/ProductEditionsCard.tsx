import { CheckCircle2, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import { productEditions, type ProductEditionId } from '../../../features/product-editions/productEditions'

interface ProductEditionsCardProps {
  currentEdition?: ProductEditionId | null
}

export function ProductEditionsCard({ currentEdition }: ProductEditionsCardProps) {
  return (
    <article className="home-editions-card flex min-w-0 flex-col rounded-xl border border-[#b5dcec] bg-[#d9f0f8] p-4">
      <header className="mb-3 flex items-center gap-2">
        <Layers aria-hidden="true" className="size-7 shrink-0 text-[#42a9e7]" strokeWidth={1.8} />
        <h2 className="text-[16px] font-semibold text-[#211760]">Product Editions</h2>
      </header>

      <div className="flex flex-col gap-3">
        {productEditions.map(({ id, name, tagline, icon: Icon, colors }) => {
          const isCurrentEdition = currentEdition === id
          const defaultCardHeight = id === 'free' ? 'min-h-[5.25rem]' : 'min-h-[5.125rem]'
          const cardHeight = isCurrentEdition ? 'min-h-[5.75rem]' : defaultCardHeight

          return (
            <Link
              aria-label={`${name} edition${isCurrentEdition ? ', current edition' : ''}`}
              className={`home-edition flex ${cardHeight} flex-none items-center gap-3 rounded-xl ${id === 'free' ? 'border-2' : 'border'} px-3 py-2 no-underline transition-[transform,filter,box-shadow] duration-150 hover:-translate-y-0.5 hover:brightness-[0.98] hover:shadow-sm focus-visible:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0879bd] motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0`}
              key={id}
              style={{ backgroundColor: colors.surface, borderColor: colors.border }}
              to={`/product-editions#edition-${id}`}
            >
              <Icon
                aria-hidden="true"
                className="size-7 shrink-0"
                style={{ color: colors.icon }}
                strokeWidth={1.9}
              />
              <div className="min-w-0 flex-1">
                <h3 className="text-[16px] font-semibold leading-tight text-slate-900">{name}</h3>
                <p className="mt-0.5 text-[13px] leading-tight text-slate-700">{tagline}</p>
                {isCurrentEdition && (
                  <span className="mt-1 flex items-center gap-1.5 text-[11px] font-medium leading-tight text-emerald-700">
                    <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.8} />
                    Your current edition
                  </span>
                )}
              </div>
            </Link>
          )
        })}
      </div>

      <p className="mt-3 text-center text-[12px] leading-tight text-slate-700">
        Same platform. More capabilities as you grow your business.
      </p>

      <Link
        className="mt-2 inline-flex min-h-8 items-center justify-center self-center rounded-md bg-[#0b91dc] px-3 py-1 text-[12px] font-medium text-white transition-[background-color,transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:bg-[#0879bd] hover:shadow-sm focus-visible:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0879bd] motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0"
        to="/product-editions"
      >
        Explore Product Editions
      </Link>
    </article>
  )
}
