import { useEffect, useState, type DragEvent } from 'react'
import { Link } from 'react-router-dom'
import { RotateCcw } from 'lucide-react'
import penIcon from '../../assets/icons/pen.png'
import { PaymentsActionCards } from './components/PaymentsActionCards'
import { PaymentsNeedsAttentionCard } from './components/PaymentsNeedsAttentionCard'
import { PaymentsOverviewCard } from './components/PaymentsOverviewCard'
import { PaymentsMoreActionsCard } from './components/PaymentsMoreActionsCard'
import { PaymentsRecentActivityCard } from './components/PaymentsRecentActivityCard'
import { PaymentsReportsCard } from './components/PaymentsReportsCard'
import { PaymentsRecordsLedgersCard } from './components/PaymentsRecordsLedgersCard'
import { usePaymentsCardOrder, type PaymentsCardId } from '../../hooks/usePaymentsCardOrder'
import { PurchaseSystemPanel } from '../purchases/purchase-entry/PurchaseSystemPanel'
import { request, type PaymentsOverview } from './disbursements/api'

const CARD_COMPONENTS: Record<PaymentsCardId, React.ComponentType<{ overview?: PaymentsOverview }>> = {
  'needs-attention': PaymentsNeedsAttentionCard,
  'overview': PaymentsOverviewCard,
  'more-actions': PaymentsMoreActionsCard,
  'recent-activity': PaymentsRecentActivityCard,
  'reports': PaymentsReportsCard,
  'records-ledgers': PaymentsRecordsLedgersCard,
}

export function PaymentsPage() {
  const {
    cardOrder,
    draggedId,
    dragOverId,
    isCustomOrder,
    setDraggedId,
    setDragOverId,
    moveCard,
    resetOrder,
  } = usePaymentsCardOrder()

  const [canDrag, setCanDrag] = useState<PaymentsCardId | null>(null)
  const [overview, setOverview] = useState<PaymentsOverview>()
  const [overviewError, setOverviewError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let active = true
    request<{ data: PaymentsOverview }>('/overview')
      .then(({ data }) => { if (active) setOverview(data) })
      .catch((error: Error) => { if (active) setOverviewError(error.message) })
    return () => { active = false }
  }, [retry])

  const handleDragStart = (e: DragEvent, id: PaymentsCardId) => {
    e.dataTransfer.setData('text/plain', id)
    e.dataTransfer.effectAllowed = 'move'
    setDraggedId(id)
  }

  const handleDragOver = (e: DragEvent, id: PaymentsCardId) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverId !== id) {
      setDragOverId(id)
    }
  }

  const handleDragEnter = (e: DragEvent, id: PaymentsCardId) => {
    e.preventDefault()
    if (dragOverId !== id) {
      setDragOverId(id)
    }
  }

  const handleDragLeave = (e: DragEvent, id: PaymentsCardId) => {
    if (e.currentTarget.contains(e.relatedTarget as Node)) return
    if (dragOverId === id) {
      setDragOverId(null)
    }
  }

  const handleDrop = (e: DragEvent, targetId: PaymentsCardId) => {
    e.preventDefault()
    const sourceId = (e.dataTransfer.getData('text/plain') as PaymentsCardId) || draggedId
    if (sourceId && sourceId !== targetId) {
      moveCard(sourceId, targetId)
    }
    setDraggedId(null)
    setDragOverId(null)
    setCanDrag(null)
  }

  const handleDragEnd = () => {
    setDraggedId(null)
    setDragOverId(null)
    setCanDrag(null)
  }

  const renderCardSlot = (cardId: PaymentsCardId) => {
    const Component = CARD_COMPONENTS[cardId]
    const isDragging = draggedId === cardId
    const isDragOver = dragOverId === cardId

    return (
      <div
        key={cardId}
        draggable={canDrag === cardId}
        onDragStart={(e) => handleDragStart(e, cardId)}
        onDragOver={(e) => handleDragOver(e, cardId)}
        onDragEnter={(e) => handleDragEnter(e, cardId)}
        onDragLeave={(e) => handleDragLeave(e, cardId)}
        onDrop={(e) => handleDrop(e, cardId)}
        onDragEnd={handleDragEnd}
        onMouseEnter={() => setCanDrag(cardId)}
        onMouseLeave={() => {
          if (!draggedId) setCanDrag(null)
        }}
        className={`min-w-0 h-full transition-[transform,box-shadow,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDragging ? 'opacity-[0.35] scale-[0.97] border-dashed border-[#0288d1]' : ''
        } ${isDragOver ? "relative scale-[1.015] shadow-[0_10px_25px_-5px_rgba(2,136,209,0.15),0_8px_10px_-6px_rgba(2,136,209,0.1)] after:content-[''] after:absolute after:-inset-0.5 after:rounded-[0.85rem] after:border-2 after:border-dashed after:border-[#0288d1] after:pointer-events-none after:animate-payments-pulse-drop-ring" : ''}`}
      >
        <Component overview={overview} />
      </div>
    )
  }

  const row2Cards = cardOrder.slice(0, 3)
  const row3Cards = cardOrder.slice(3, 6)

  return (
    <div className="workspace-landing">
      {/* Page Header */}
      <header className="workspace-heading animate-payments-fade-up flex flex-col gap-2 px-[clamp(1rem,1.75vw,2rem)] pt-0.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center sm:size-12">
            <img
              src={penIcon}
              alt=""
              aria-hidden="true"
              className="size-11 shrink-0 object-contain drop-shadow-xs sm:size-12 ![transform:scale(1.9)]"
            />
          </div>
          <div>
            <h1 className="sb-page-title text-slate-900">
              Payments &amp; Disbursements
            </h1>
            <p className="text-xs text-slate-600 sm:text-[13px]">
              Manage outgoing payments, settle outstanding obligations, and record other business disbursements.
            </p>
          </div>
        </div>

        {/* Reset Layout button (shown when card positions have been customized) */}
        {isCustomOrder && (
          <button
            type="button"
            onClick={resetOrder}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 shadow-2xs transition hover:border-sky-300 hover:bg-sky-50/60 hover:text-[#0288d1] active:scale-95 cursor-pointer"
            title="Restore cards to default layout"
          >
            <RotateCcw className="size-3.5 text-slate-400" />
            <span>Reset layout</span>
          </button>
        )}
      </header>

      <div className="grid min-w-0 gap-[var(--workspace-gap)] px-[clamp(1rem,1.75vw,2rem)] pt-[0.5rem] pb-[clamp(1rem,1.75vw,2rem)]">
      {/* Row 1: Primary Action Cards (Pay Supplier, Pay Expense, Other Payments) */}
      <section
        className="animate-payments-fade-up-row-1 opacity-0"
        aria-label="Payments Primary Action Cards"
      >
        <PaymentsActionCards />
      </section>

      {/* Row 2: Repositionable Cards Slot 1, 2, 3 */}
      <section
        className="workspace-insights animate-payments-fade-up-row-2 opacity-0 [@container(min-width:58rem)]:!gap-[clamp(0.75rem,1.3vw,1rem)] [@container(min-width:58rem)]:![grid-template-columns:minmax(0,2.1fr)_minmax(0,2.1fr)_minmax(0,1fr)]"
        aria-label="Payments Insights and Indicators"
      >
        {row2Cards.map(renderCardSlot)}
      </section>

      {/* Row 3: Repositionable Cards Slot 4, 5, 6 */}
      <section
        className="workspace-insights animate-payments-fade-up-row-3 opacity-0 [@container(min-width:58rem)]:!gap-[clamp(0.75rem,1.3vw,1rem)] [@container(min-width:58rem)]:![grid-template-columns:minmax(0,2.1fr)_minmax(0,2.1fr)_minmax(0,1fr)]"
        aria-label="Payments Activities and Ledgers"
      >
        {row3Cards.map(renderCardSlot)}
      </section>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs">
        <nav className="flex flex-wrap gap-x-3 gap-y-1 font-semibold text-sky-900" aria-label="Payments links">
          <Link to="/payments/history" className="underline">Disbursement History</Link>
          <Link to="/payments/sources" className="underline">Payment Source Records</Link>
          <Link to="/payments/entry?purpose=employee_benefit" className="underline">Record Employee Benefit</Link>
        </nav>
        {!overview && <p role={overviewError ? 'alert' : 'status'} className="text-slate-700">
          {overviewError || 'Fetching payment activity…'} {overviewError && <button type="button" className="underline" onClick={() => {
            setOverviewError('')
            setRetry((value) => value + 1)
          }}>Retry</button>}
        </p>}
      </div>

      <details className="workspace-detail">
        <summary>Supplier Payments Due</summary>
        <PurchaseSystemPanel variant="payables" />
      </details>
      </div>
    </div>
  )
}
