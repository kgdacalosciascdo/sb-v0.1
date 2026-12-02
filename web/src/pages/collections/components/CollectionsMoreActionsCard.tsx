import { ChevronDown, GripVertical, Lock, FileText, PlusSquare, Receipt, Undo2, Layers } from 'lucide-react'
import { useCardCollapse } from '../../../hooks/useCardCollapse'

export function CollectionsMoreActionsCard() {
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
            <Layers aria-hidden="true" className="size-5 text-slate-800 shrink-0" />
            <h2 className="text-[14px] font-bold text-slate-900 truncate">More Actions</h2>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              toggle()
            }}
            aria-label={isExpanded ? 'Collapse More Actions' : 'Expand More Actions'}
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
            <div className="mt-3 flex flex-col gap-2">
              {/* 1. Record Other Receipt */}
              <a
                href="#record-other-receipt"
                className="group flex items-center gap-2.5 rounded-lg border border-sky-200 bg-sky-100/75 px-3 py-2 text-xs font-semibold text-sky-950 shadow-2xs transition hover:bg-sky-200 hover:border-sky-300 active:scale-[0.99]"
              >
                <Receipt className="size-4 text-sky-700 shrink-0" />
                <span className="truncate">Record Other Receipt</span>
              </a>

              {/* 2. Apply Payment */}
              <a
                href="#apply-payment"
                className="group flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs font-medium text-slate-700 shadow-2xs transition hover:border-slate-300 hover:bg-slate-100"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <PlusSquare className="size-4 text-slate-400 shrink-0" />
                  <span className="truncate">Apply Payment</span>
                </div>
                <Lock className="size-3.5 text-slate-400 shrink-0" />
              </a>

              {/* 3. Create Billing Statement */}
              <a
                href="#create-billing-statement"
                className="group flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs font-medium text-slate-700 shadow-2xs transition hover:border-slate-300 hover:bg-slate-100"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="size-4 text-slate-400 shrink-0" />
                  <span className="truncate">Create Billing Statement</span>
                </div>
                <Lock className="size-3.5 text-slate-400 shrink-0" />
              </a>

              {/* 4. Issue Customer Refund */}
              <a
                href="#issue-customer-refund"
                className="group flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-2 text-xs font-medium text-slate-700 shadow-2xs transition hover:border-slate-300 hover:bg-slate-100"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Undo2 className="size-4 text-slate-400 shrink-0" />
                  <span className="truncate">Issue Customer Refund</span>
                </div>
                <Lock className="size-3.5 text-slate-400 shrink-0" />
              </a>
            </div>

            {/* Footer link */}
            <div className="mt-2 text-right">
              <a
                href="#all-collection-actions"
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
