import { AlertTriangle, ChevronDown, ChevronRight, GripVertical } from 'lucide-react'
import { useCardCollapse } from '../../../hooks/useCardCollapse'

import { Link } from 'react-router-dom'
import { peso } from '../../purchases/purchase-entry/api'
import type { PaymentsOverview } from '../disbursements/api'

const attentionItems = [
  { id: 'suppliers_due', title: 'Supplier balances due or overdue', href: '/purchases/payables', badgeColor: 'bg-red-700 text-white' },
  { id: 'expenses_due', title: 'Expense balances due or overdue', href: '/payments/entry?purpose=expense', badgeColor: 'bg-red-700 text-white' },
  { id: 'unallocated', title: 'Unallocated supplier payments', href: '/payments/history?purpose=supplier', badgeColor: 'bg-amber-700 text-white' },
] as const

export function PaymentsNeedsAttentionCard({ overview }: { overview?: PaymentsOverview }) {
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
            <span className="text-xs font-normal text-slate-500">{overview ? Object.values(overview.attention).reduce((sum, item) => sum + item.count, 0) + ' items' : '—'}</span>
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
              {overview && attentionItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.href}
                  className="group flex items-start gap-2.5 py-0.5 transition hover:opacity-85"
                >
                  {/* Circular Count Badge */}
                  <span
                    className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold leading-none shadow-2xs ${item.badgeColor}`}
                  >
                    {overview.attention[item.id].count}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center text-[11.5px] font-bold text-slate-900 group-hover:text-[#0288d1]">
                      <span className="truncate">{item.title}</span>
                      <ChevronRight className="size-3 shrink-0 ml-0.5 text-slate-400 group-hover:translate-x-0.5 group-hover:text-[#0288d1] transition" />
                    </div>
                    <p className="text-[10px] text-slate-500 leading-none truncate mt-0.5">
                      {peso(overview.attention[item.id].amount_cents)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Footer link */}
            <div className="mt-2 text-right">
              <Link
                to="/payments/history"
                className="text-[11px] font-medium text-[#0288d1] transition hover:underline"
              >
                View all
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
