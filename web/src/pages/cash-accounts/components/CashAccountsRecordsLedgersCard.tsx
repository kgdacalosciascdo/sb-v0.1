import { ChevronDown, GripVertical, LayoutGrid } from 'lucide-react'
import { useCardCollapse } from '../../../hooks/useCardCollapse'
import cashAccountsIcon from '../../../assets/new-svg/cash-accounts.svg'
import cashDrawerIcon from '../../../assets/new-svg/cash-drawer.svg'
import moneyIcon from '../../../assets/new-svg/money.svg'
import cashRemittanceIcon from '../../../assets/new-svg/cash-remitance.svg'
import physicalCountIcon from '../../../assets/new-svg/physical-count.svg'
import cashHandIcon from '../../../assets/new-svg/cash-hand.svg'
import receiptHistoryIcon from '../../../assets/new-svg/receipt-history.svg'
import settingsIcon from '../../../assets/new-svg/settings.svg'

interface LedgerItem {
  id: string
  label: string
  icon: string
  href: string
}

const CASH_LEDGERS: LedgerItem[] = [
  {
    id: 'bank-accounts',
    label: 'Bank Accounts',
    icon: cashAccountsIcon,
    href: '#bank-accounts',
  },
  {
    id: 'vault-registers',
    label: 'Vault Registers',
    icon: cashDrawerIcon,
    href: '#vault-registers',
  },
  {
    id: 'petty-cash-ledgers',
    label: 'Petty Cash Ledgers',
    icon: moneyIcon,
    href: '#petty-cash-ledgers',
  },
  {
    id: 'cash-remittances',
    label: 'Cash Remittances',
    icon: cashRemittanceIcon,
    href: '#cash-remittances',
  },
  {
    id: 'fund-transfers',
    label: 'Fund Transfers',
    icon: cashHandIcon,
    href: '#fund-transfers',
  },
  {
    id: 'cash-count-sheets',
    label: 'Cash Count Sheets',
    icon: physicalCountIcon,
    href: '#cash-count-sheets',
  },
  {
    id: 'deposit-slips',
    label: 'Deposit Slips',
    icon: receiptHistoryIcon,
    href: '#deposit-slips',
  },
  {
    id: 'reconciliation-logs',
    label: 'Reconciliation Logs',
    icon: settingsIcon,
    href: '#reconciliation-logs',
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

export function CashAccountsRecordsLedgersCard({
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
            <LayoutGrid aria-hidden="true" className="size-5 text-slate-800 shrink-0" />
            <h2 className="text-[14px] font-bold text-slate-900 truncate">Records &amp; Ledgers</h2>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              toggle()
            }}
            aria-label={isExpanded ? 'Collapse Records & Ledgers' : 'Expand Records & Ledgers'}
            className="grid size-6 place-items-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
          >
            <ChevronDown
              className={`size-4 transition-transform duration-300 ease-in-out ${
                isExpanded ? 'rotate-180 text-slate-600' : 'rotate-0 text-slate-400'
              }`}
            />
          </button>
        </div>

        {/* Collapsible 4-column Grid */}
        <div
          className={`card-collapse-grid grid min-h-0 transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-[grid-template-rows,opacity] ${
            isExpanded
              ? 'is-expanded grid-rows-[1fr] opacity-100 pointer-events-auto'
              : 'is-collapsed grid-rows-[0fr] opacity-0 pointer-events-none'
          }`}
        >
          <div className="card-collapse-inner min-h-0 overflow-hidden">
            <div className="mt-3 grid grid-cols-4 gap-2.5 py-1">
              {CASH_LEDGERS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="group flex flex-col items-center justify-center rounded-lg border border-transparent p-1.5 text-center transition hover:border-lime-200 hover:bg-lime-50/50"
                >
                  <div className="flex h-16 sm:h-18 w-full items-center justify-center">
                    <img
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      className="h-14 sm:h-16 max-w-[72px] sm:max-w-[84px] object-contain transition duration-200 group-hover:scale-110 drop-shadow-xs"
                    />
                  </div>
                  <span className="mt-1 line-clamp-2 text-[11px] sm:text-[11.5px] font-medium leading-tight text-slate-800 group-hover:text-lime-800">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
