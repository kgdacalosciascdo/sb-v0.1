import { useState, type DragEvent } from 'react'
import { Link } from 'react-router-dom'
import { RotateCcw } from 'lucide-react'
import cartonIcon from '../../assets/icons/carton.png'
import { InventoryActionCards } from './components/InventoryActionCards'
import { InventoryNeedsAttentionCard } from './components/InventoryNeedsAttentionCard'
import { InventoryOverviewCard } from './components/InventoryOverviewCard'
import { InventoryMoreActionsCard } from './components/InventoryMoreActionsCard'
import { InventoryRecentMovementsCard } from './components/InventoryRecentMovementsCard'
import { InventoryReportsCard } from './components/InventoryReportsCard'
import { InventoryRecordsLedgersCard } from './components/InventoryRecordsLedgersCard'
import { useInventoryCardOrder, type InventoryCardId } from '../../hooks/useInventoryCardOrder'

const CARD_COMPONENTS: Record<InventoryCardId, React.ComponentType> = {
  'needs-attention': InventoryNeedsAttentionCard,
  'overview': InventoryOverviewCard,
  'more-actions': InventoryMoreActionsCard,
  'recent-activity': InventoryRecentMovementsCard,
  'reports': InventoryReportsCard,
  'records-ledgers': InventoryRecordsLedgersCard,
}

export function InventoryPage() {
  const {
    cardOrder,
    draggedId,
    dragOverId,
    isCustomOrder,
    setDraggedId,
    setDragOverId,
    moveCard,
    resetOrder,
  } = useInventoryCardOrder()

  const [canDrag, setCanDrag] = useState<InventoryCardId | null>(null)

  const handleDragStart = (e: DragEvent, id: InventoryCardId) => {
    e.dataTransfer.setData('text/plain', id)
    e.dataTransfer.effectAllowed = 'move'
    setDraggedId(id)
  }

  const handleDragOver = (e: DragEvent, id: InventoryCardId) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverId !== id) {
      setDragOverId(id)
    }
  }

  const handleDragEnter = (e: DragEvent, id: InventoryCardId) => {
    e.preventDefault()
    if (dragOverId !== id) {
      setDragOverId(id)
    }
  }

  const handleDragLeave = (e: DragEvent, id: InventoryCardId) => {
    if (e.currentTarget.contains(e.relatedTarget as Node)) return
    if (dragOverId === id) {
      setDragOverId(null)
    }
  }

  const handleDrop = (e: DragEvent, targetId: InventoryCardId) => {
    e.preventDefault()
    const sourceId = (e.dataTransfer.getData('text/plain') as InventoryCardId) || draggedId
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

  const renderCardSlot = (cardId: InventoryCardId) => {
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
          isDragging ? 'opacity-[0.35] scale-[0.97] border-dashed border-[#8b5e3c]' : ''
        } ${isDragOver ? "relative scale-[1.015] shadow-[0_10px_25px_-5px_rgba(139,94,60,0.15),0_8px_10px_-6px_rgba(139,94,60,0.1)] after:content-[''] after:absolute after:-inset-0.5 after:rounded-[0.85rem] after:border-2 after:border-dashed after:border-[#8b5e3c] after:pointer-events-none after:animate-inventory-pulse-drop-ring" : ''}`}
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
      <header className="workspace-heading animate-inventory-fade-up flex flex-col gap-2 px-[clamp(1rem,1.75vw,2rem)] pt-0.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center sm:size-12">
            <img
              src={cartonIcon}
              alt=""
              aria-hidden="true"
              className="size-11 shrink-0 object-contain drop-shadow-xs sm:size-12 ![transform:scale(1.9)]"
            />
          </div>
          <div>
            <h1 className="sb-page-title text-slate-900">
              Inventory Management
            </h1>
            <p className="text-xs text-slate-600 sm:text-[13px]">
              Know what's in stock, track movements, and keep quantities accurate.
            </p>
          </div>
        </div>

        {/* Reset Layout button (shown when card positions have been customized) */}
        {isCustomOrder && (
          <button
            type="button"
            onClick={resetOrder}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 shadow-2xs transition hover:border-amber-300 hover:bg-amber-50/60 hover:text-amber-800 active:scale-95 cursor-pointer"
            title="Restore cards to default layout"
          >
            <RotateCcw className="size-3.5 text-slate-400" />
            <span>Reset layout</span>
          </button>
        )}
      </header>
      <div className="flex gap-4 text-sm">
        <Link className="underline" to="/inventory/items">View Items</Link>
        <Link className="underline" to="/inventory/items?add=1">Add Inventory Item</Link>
      </div>

      <div className="grid min-w-0 gap-[var(--workspace-gap)] px-[clamp(1rem,1.75vw,2rem)] pt-[0.5rem] pb-[clamp(1rem,1.75vw,2rem)]">
        {/* Row 1: Primary Action Cards (Receive Stock, Issue Stock, Physical Count) */}
        <section
          className="animate-inventory-fade-up-row-1 opacity-0"
          aria-label="Inventory Primary Action Cards"
        >
          <InventoryActionCards />
        </section>

        {/* Row 2: Repositionable Cards Slot 1, 2, 3 */}
        <section
          className="workspace-insights animate-inventory-fade-up-row-2 opacity-0 [@container(min-width:58rem)]:!gap-[clamp(0.75rem,1.3vw,1rem)] [@container(min-width:58rem)]:![grid-template-columns:minmax(0,2.1fr)_minmax(0,2.1fr)_minmax(0,1fr)]"
          aria-label="Inventory Insights and Indicators"
        >
          {row2Cards.map(renderCardSlot)}
        </section>

        {/* Row 3: Repositionable Cards Slot 4, 5, 6 */}
        <section
          className="workspace-insights animate-inventory-fade-up-row-3 opacity-0 [@container(min-width:58rem)]:!gap-[clamp(0.75rem,1.3vw,1rem)] [@container(min-width:58rem)]:![grid-template-columns:minmax(0,2.1fr)_minmax(0,2.1fr)_minmax(0,1fr)]"
          aria-label="Inventory Activities and Ledgers"
        >
          {row3Cards.map(renderCardSlot)}
        </section>
      </div>
    </div>
  )
}
