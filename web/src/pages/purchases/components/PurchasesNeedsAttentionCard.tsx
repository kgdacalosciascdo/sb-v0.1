import { AlertTriangle, ChevronDown, ChevronRight, GripVertical } from 'lucide-react'
import { useCardCollapse } from '../../../hooks/useCardCollapse'

interface AttentionItem {
  id: string
  count: number
  badgeColor: string
  title: string
  subtitle: string
  href: string
}

const ATTENTION_ITEMS: AttentionItem[] = [
  {
    id: 'payables-due-today',
    count: 5,
    badgeColor: 'bg-[#e53935] text-white',
    title: 'Payables due today',
    subtitle: '₱6,750 requires follow-up',
    href: '#payables-due-today',
  },
  {
    id: 'overdue-supplier-balances',
    count: 1,
    badgeColor: 'bg-[#e53935] text-white',
    title: 'Overdue supplier balances',
    subtitle: '₱18,750 requires follow-up',
    href: '#overdue-suppliers',
  },
  {
    id: 'unapplied-payments',
    count: 1,
    badgeColor: 'bg-[#f57c00] text-white',
    title: 'Unapplied payments',
    subtitle: '₱1000 payments is not applied to supplier payables',
    href: '#unapplied-payments',
  },
  {
    id: 'voided-purchases',
    count: 7,
    badgeColor: 'bg-[#78909c] text-white',
    title: 'Voided or failed purchases',
    subtitle: '₱300 worth of purchase transaction is voided',
    href: '#voided-purchases',
  },
  {
    id: 'due-next-7-days',
    count: 3,
    badgeColor: 'bg-[#78909c] text-white',
    title: 'Due in the next 7 days',
    subtitle: '₱50,580 Due for payment in the next 7 days',
    href: '#due-next-7-days',
  },
]

export function PurchasesNeedsAttentionCard() {
  const { isExpanded, isFullHeight, toggle } = useCardCollapse(true)

  return (
    <div
      className={`w-full flex flex-col justify-between rounded-xl border border-[#72bee9] bg-white p-3.5 shadow-2xs transition-shadow duration-200 hover:shadow-xs ${
        isFullHeight ? 'h-full' : 'h-auto self-start'
      }`}
    >
      {/* Header */}
      <div>
        <div
          className="flex items-center justify-between cursor-pointer select-none"
          onClick={toggle}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <span
              className="drag-handle p-0.5 text-slate-300 hover:text-slate-600 transition shrink-0 cursor-grab touch-none active:cursor-grabbing"
              title="Drag to reposition"
            >
              <GripVertical className="size-3.5" />
            </span>
            <AlertTriangle aria-hidden="true" className="size-5 text-slate-800 shrink-0" />
            <h2 className="text-[14px] font-bold text-slate-900 truncate">Needs Attention</h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-normal text-slate-500">17 items</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                toggle()
              }}
              aria-label={isExpanded ? 'Collapse Needs Attention' : 'Expand Needs Attention'}
              className="grid size-6 place-items-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
            >
              <ChevronDown
                className={`size-4 transition-transform duration-300 ease-in-out ${
                  isExpanded ? 'rotate-180 text-slate-600' : 'rotate-0 text-slate-400'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Collapsible Content Container */}
        <div
          className={`card-collapse-grid grid min-h-0 transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-[grid-template-rows,opacity] ${
            isExpanded
              ? 'is-expanded grid-rows-[1fr] opacity-100 pointer-events-auto'
              : 'is-collapsed grid-rows-[0fr] opacity-0 pointer-events-none'
          }`}
        >
          <div className="card-collapse-inner min-h-0 overflow-hidden">
            {/* List of items */}
            <div className="mt-2.5 space-y-1.5">
              {ATTENTION_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="group flex items-start gap-2.5 py-0.5 transition hover:opacity-85"
                >
                  {/* Circular Count Badge */}
                  <span
                    className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold leading-none shadow-2xs ${item.badgeColor}`}
                  >
                    {item.count}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center text-[11.5px] font-bold text-slate-900 group-hover:text-[#0288d1]">
                      <span className="truncate">{item.title}</span>
                      <ChevronRight className="size-3 shrink-0 ml-0.5 text-slate-400 group-hover:translate-x-0.5 group-hover:text-[#0288d1] transition" />
                    </div>
                    <p className="text-[10px] text-slate-500 leading-none truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Footer link */}
            <div className="mt-2 text-right">
              <a
                href="#all-purchase-attention"
                className="text-[11px] font-medium text-[#0288d1] transition hover:underline"
              >
                View all
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
