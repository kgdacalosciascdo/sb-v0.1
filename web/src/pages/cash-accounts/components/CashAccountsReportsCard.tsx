import { ChevronDown, FileSpreadsheet, GripVertical, ChevronRight } from 'lucide-react'
import { useCardCollapse } from '../../../hooks/useCardCollapse'
import { ReportsIcon } from '../../../components/common/ReportsIcon'

interface ReportItem {
  id: string
  title: string
  description: string
  href: string
}

const CASH_REPORTS: ReportItem[] = [
  {
    id: 'cash-position-summary',
    title: 'Cash Position & Balance Summary',
    description: 'Real-time balances across bank accounts, petty cash, and vaults',
    href: '#cash-position-report',
  },
  {
    id: 'bank-reconciliation',
    title: 'Bank Reconciliation Statement',
    description: 'Book versus bank statement discrepancy audit and uncleared items',
    href: '#bank-reconciliation-report',
  },
  {
    id: 'cash-movement-journal',
    title: 'Cash Flow / Movement Journal',
    description: 'Daily cash inflows, outflows, and inter-account transfer records',
    href: '#cash-flow-report',
  },
  {
    id: 'variance-audit',
    title: 'Cash Variance & Shortage Audit',
    description: 'Physical count discrepancies, overages, and shortage tracking',
    href: '#variance-audit-report',
  },
]

interface Props {
  isDragging?: boolean
  isDragOver?: boolean
  onDragStart?: (e: React.DragEvent) => void
  onDragOver?: (e: React.DragEvent) => void
  onDragLeave?: () => void
  onDrop?: (e: React.DragEvent) => void
  onDragEnd?: () => void
}

export function CashAccountsReportsCard({
  isDragging,
  isDragOver,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
}: Props) {
  const { isExpanded, toggle } = useCardCollapse(false)

  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={`w-full flex flex-col justify-between rounded-xl border border-[#72bee9] bg-white p-3.5 shadow-2xs transition-[transform,box-shadow,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-xs ${
        isDragging ? 'opacity-[0.35] scale-[0.97] border-dashed border-[#65a30d]' : ''
      } ${isDragOver ? "relative scale-[1.015] shadow-[0_10px_25px_-5px_rgba(101,163,13,0.15),0_8px_10px_-6px_rgba(101,163,13,0.1)] after:content-[''] after:absolute after:-inset-0.5 after:rounded-[0.85rem] after:border-2 after:border-dashed after:border-[#65a30d] after:pointer-events-none after:animate-cash-accounts-pulse-drop-ring" : ''}`}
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
            <ReportsIcon className="size-5 text-slate-800 shrink-0" />
            <h2 className="text-[14px] font-bold text-slate-900 truncate">Reports</h2>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              toggle()
            }}
            aria-label={isExpanded ? 'Collapse Reports' : 'Expand Reports'}
            className="grid size-6 place-items-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
          >
            <ChevronDown
              className={`size-4 transition-transform duration-300 ease-in-out ${
                isExpanded ? 'rotate-180 text-slate-600' : 'rotate-0 text-slate-400'
              }`}
            />
          </button>
        </div>

        {/* Collapsible Content */}
        <div
          className={`card-collapse-grid grid min-h-0 transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-[grid-template-rows,opacity] ${
            isExpanded
              ? 'is-expanded grid-rows-[1fr] opacity-100 pointer-events-auto'
              : 'is-collapsed grid-rows-[0fr] opacity-0 pointer-events-none'
          }`}
        >
          <div className="card-collapse-inner min-h-0 overflow-hidden">
            <div className="mt-2.5 flex flex-col gap-1.5">
              {CASH_REPORTS.map((report) => (
                <a
                  key={report.id}
                  href={report.href}
                  className="group flex items-center justify-between rounded-lg border border-slate-100 p-2 transition hover:border-lime-200 hover:bg-lime-50/50"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="grid size-7 shrink-0 place-items-center rounded-md bg-slate-100 text-slate-600 group-hover:bg-lime-100 group-hover:text-lime-700">
                      <FileSpreadsheet className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11.5px] font-semibold text-slate-800 group-hover:text-lime-700 truncate">
                        {report.title}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {report.description}
                      </div>
                    </div>
                  </div>

                  <ChevronRight className="size-3.5 shrink-0 text-slate-400 group-hover:text-lime-700 group-hover:translate-x-0.5 transition" />
                </a>
              ))}
            </div>

            {/* Footer link */}
            <div className="mt-2 text-right">
              <a
                href="#all-cash-reports"
                className="text-[11px] font-medium text-blue-600 transition hover:underline"
              >
                View all reports
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
