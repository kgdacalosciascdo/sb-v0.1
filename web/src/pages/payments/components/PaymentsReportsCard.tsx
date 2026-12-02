import { Link } from 'react-router-dom'
import { ChevronDown, GripVertical, FileSpreadsheet, ChevronRight } from 'lucide-react'
import { useCardCollapse } from '../../../hooks/useCardCollapse'
import { ReportsIcon } from '../../../components/common/ReportsIcon'

interface ReportItem {
  id: string
  title: string
  description: string
  href: string
}

const PAYMENT_REPORTS: ReportItem[] = [
  {
    id: 'disbursements-summary',
    title: 'Disbursements Summary Report',
    description: 'Breakdown of supplier, expense, and other disbursements',
    href: '/payments/history',
  },
  {
    id: 'check-register',
    title: 'Check Register & Issuance Report',
    description: 'Issued, cleared, stale, and voided bank checks',
    href: '/payments/history?method=Check',
  },
  {
    id: 'supplier-settlement',
    title: 'Supplier Settlement Report',
    description: 'Vouchers, invoices paid, and payment reference numbers',
    href: '/purchases/payables',
  },
  {
    id: 'outflow-summary',
    title: 'Cash & Bank Outflow Summary',
    description: 'Total funds disbursed across all cash accounts',
    href: '/cash-accounts',
  },
]

export function PaymentsReportsCard() {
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
              {PAYMENT_REPORTS.map((report) => (
                <Link
                  key={report.id}
                  to={report.href}
                  className="group flex items-center justify-between rounded-lg border border-slate-100 p-2 transition hover:border-sky-200 hover:bg-sky-50/50"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="grid size-7 shrink-0 place-items-center rounded-md bg-slate-100 text-slate-600 group-hover:bg-sky-100 group-hover:text-[#0288d1]">
                      <FileSpreadsheet className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11.5px] font-semibold text-slate-800 group-hover:text-[#0288d1] truncate">
                        {report.title}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {report.description}
                      </div>
                    </div>
                  </div>

                  <ChevronRight className="size-3.5 shrink-0 text-slate-400 group-hover:text-[#0288d1] group-hover:translate-x-0.5 transition" />
                </Link>
              ))}
            </div>

            {/* Footer link */}
            <div className="mt-2 text-right">
              <Link
                to="/payments/history"
                className="text-[11px] font-medium text-[#0288d1] transition hover:underline"
              >
                View all reports
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
