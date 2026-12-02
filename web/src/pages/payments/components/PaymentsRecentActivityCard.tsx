import { ChevronDown, ListFilter, GripVertical } from 'lucide-react'
import { useCardCollapse } from '../../../hooks/useCardCollapse'

import { Link } from 'react-router-dom'
import { peso } from '../../purchases/purchase-entry/api'
import { purposes, type PaymentsOverview } from '../disbursements/api'

export function PaymentsRecentActivityCard({ overview }: { overview?: PaymentsOverview }) {
  const { isExpanded, isFullHeight, toggle } = useCardCollapse(false)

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
            <ListFilter aria-hidden="true" className="size-5 text-slate-800 shrink-0" />
            <h2 className="text-[14px] font-bold text-slate-900 truncate">Recent Activity</h2>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              toggle()
            }}
            aria-label={isExpanded ? 'Collapse Recent Activity' : 'Expand Recent Activity'}
            className="grid size-6 place-items-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
          >
            <ChevronDown
              className={`size-4 transition-transform duration-300 ease-in-out ${
                isExpanded ? 'rotate-180 text-slate-600' : 'rotate-0 text-slate-400'
              }`}
            />
          </button>
        </div>

        {/* Collapsible Activity Table Container */}
        <div
          className={`card-collapse-grid grid min-h-0 transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-[grid-template-rows,opacity] ${
            isExpanded
              ? 'is-expanded grid-rows-[1fr] opacity-100 pointer-events-auto'
              : 'is-collapsed grid-rows-[0fr] opacity-0 pointer-events-none'
          }`}
        >
          <div className="card-collapse-inner min-h-0 overflow-hidden">
            <div className="mt-2.5 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-900">
                    <th scope="col" className="py-2 pr-2">Date</th>
                    <th scope="col" className="py-2 px-2">Activity</th>
                    <th scope="col" className="py-2 px-2 text-right">Amount</th>
                    <th scope="col" className="py-2 pl-2 text-right">Payee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100/70">
                  {!overview?.recent.length && <tr><td colSpan={4} className="py-3">No recent activity available.</td></tr>}
                  {overview?.recent.map((item) => (
                    <tr key={item.id} className="transition hover:bg-slate-50/60">
                      <td className="py-2.5 pr-2 text-[11px] text-slate-500 whitespace-nowrap">
                        {item.payment_date}
                      </td>
                      <td className="py-2.5 px-2 text-[11.5px] font-medium text-slate-800">
                        <Link to={'/payments/history?record=' + item.id}>{item.number} · {purposes[item.purpose]}</Link>
                      </td>
                      <td className="py-2.5 px-2 text-[11.5px] font-semibold text-slate-900 text-right whitespace-nowrap">
                        {peso(item.amount_cents)}
                      </td>
                      <td className="py-2.5 pl-2 text-right">
                        <span className="inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                          {item.snapshot.payee.name}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
