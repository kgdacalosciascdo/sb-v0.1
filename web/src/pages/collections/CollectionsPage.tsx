import { useState, type DragEvent } from 'react'
import { RotateCcw } from 'lucide-react'
import cashHandIcon from '../../assets/icons/cash-hand.png'
import { CollectionsActionCards } from './components/CollectionsActionCards'
import { CollectionsNeedsAttentionCard } from './components/CollectionsNeedsAttentionCard'
import { CollectionsOverviewCard } from './components/CollectionsOverviewCard'
import { CollectionsMoreActionsCard } from './components/CollectionsMoreActionsCard'
import { CollectionsRecentActivityCard } from './components/CollectionsRecentActivityCard'
import { CollectionsReportsCard } from './components/CollectionsReportsCard'
import { CollectionsRecordsLedgersCard } from './components/CollectionsRecordsLedgersCard'
import { useCollectionsCardOrder, type CollectionsCardId } from '../../hooks/useCollectionsCardOrder'

const CARD_COMPONENTS: Record<CollectionsCardId, React.ComponentType> = {
  'needs-attention': CollectionsNeedsAttentionCard,
  'overview': CollectionsOverviewCard,
  'more-actions': CollectionsMoreActionsCard,
  'recent-activity': CollectionsRecentActivityCard,
  'reports': CollectionsReportsCard,
  'records-ledgers': CollectionsRecordsLedgersCard,
}

export function CollectionsPage() {
  const {
    cardOrder,
    draggedId,
    dragOverId,
    isCustomOrder,
    setDraggedId,
    setDragOverId,
    moveCard,
    resetOrder,
  } = useCollectionsCardOrder()

  const [canDrag, setCanDrag] = useState<CollectionsCardId | null>(null)

  const handleDragStart = (e: DragEvent, id: CollectionsCardId) => {
    e.dataTransfer.setData('text/plain', id)
    e.dataTransfer.effectAllowed = 'move'
    setDraggedId(id)
  }

  const handleDragOver = (e: DragEvent, id: CollectionsCardId) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverId !== id) {
      setDragOverId(id)
    }
  }

  const handleDragEnter = (e: DragEvent, id: CollectionsCardId) => {
    e.preventDefault()
    if (dragOverId !== id) {
      setDragOverId(id)
    }
  }

  const handleDragLeave = (e: DragEvent, id: CollectionsCardId) => {
    if (e.currentTarget.contains(e.relatedTarget as Node)) return
    if (dragOverId === id) {
      setDragOverId(null)
    }
  }

  const handleDrop = (e: DragEvent, targetId: CollectionsCardId) => {
    e.preventDefault()
    const sourceId = (e.dataTransfer.getData('text/plain') as CollectionsCardId) || draggedId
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

  const renderCardSlot = (cardId: CollectionsCardId) => {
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
        } ${isDragOver ? "relative scale-[1.015] shadow-[0_10px_25px_-5px_rgba(2,136,209,0.15),0_8px_10px_-6px_rgba(2,136,209,0.1)] after:content-[''] after:absolute after:-inset-0.5 after:rounded-[0.85rem] after:border-2 after:border-dashed after:border-[#0288d1] after:pointer-events-none after:animate-collections-pulse-drop-ring" : ''}`}
      >
        <Component />
      </div>
    )
  }

  const row2Cards = cardOrder.slice(0, 3)
  const row3Cards = cardOrder.slice(3, 6)

  return (
    <div className="workspace-landing">
      {/* Page Header */}
      <header className="workspace-heading animate-collections-fade-up flex flex-col gap-2 px-[clamp(1rem,1.75vw,2rem)] pt-0.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center sm:size-12">
            <img
              src={cashHandIcon}
              alt=""
              aria-hidden="true"
              className="size-11 shrink-0 object-contain drop-shadow-xs sm:size-12 ![transform:scale(1.9)]"
            />
          </div>
          <div>
            <h1 className="sb-page-title text-slate-900">
              Collections &amp; Receipts
            </h1>
            <p className="text-xs text-slate-600 sm:text-[13px]">
              Receive customer payments, issue receipts, follow up what&apos;s due, and review collection activity.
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
        {/* Row 1: Primary Action Cards (Collections, Receipt History, Cash Remittance, Customer Ledger) */}
        <section
          className="animate-collections-fade-up-row-1 opacity-0"
          aria-label="Collections Primary Action Cards"
        >
          <CollectionsActionCards />
        </section>

        {/* Row 2: Repositionable Cards Slot 1, 2, 3 */}
        <section
          className="workspace-insights animate-collections-fade-up-row-2 opacity-0 [@container(min-width:58rem)]:!gap-[clamp(0.75rem,1.3vw,1rem)] [@container(min-width:58rem)]:![grid-template-columns:minmax(0,2.1fr)_minmax(0,2.1fr)_minmax(0,1fr)]"
          aria-label="Collections Insights and Indicators"
        >
          {row2Cards.map(renderCardSlot)}
        </section>

        {/* Row 3: Repositionable Cards Slot 4, 5, 6 */}
        <section
          className="workspace-insights animate-collections-fade-up-row-3 opacity-0 [@container(min-width:58rem)]:!gap-[clamp(0.75rem,1.3vw,1rem)] [@container(min-width:58rem)]:![grid-template-columns:minmax(0,2.1fr)_minmax(0,2.1fr)_minmax(0,1fr)]"
          aria-label="Collections Activities and Ledgers"
        >
          {row3Cards.map(renderCardSlot)}
        </section>
      </div>
    </div>
  )
}
