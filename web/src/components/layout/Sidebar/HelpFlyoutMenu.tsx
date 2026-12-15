import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronRight, CircleHelp } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '../../../lib/cn'

type HelpFlyoutMenuProps = {
  isCollapsed: boolean
  onNavigate: () => void
}

type HelpMenuEntry = {
  label: string
  to?: string
}

const helpMenuPrimaryEntries: readonly HelpMenuEntry[] = [
  { label: 'Search Help' },
  { label: 'Ask a Question' },
  { label: 'Getting Started', to: '/learning?video=getting-started' },
  { label: 'Learning Center', to: '/learning' },
  { label: 'Help Center', to: '/help' },
  { label: 'Contact Support' },
]

const helpMenuSecondaryEntries: readonly HelpMenuEntry[] = [
  { label: 'Account & Subscription', to: '/settings' },
  { label: 'Product Editions', to: '/product-editions' },
  { label: 'What’s New' },
  { label: 'Keyboard Shortcuts' },
  { label: 'Terms & Conditions' },
  { label: 'Privacy Policies' },
  { label: 'Send Feedback / Report a bug' },
  { label: 'About SimpleBIZ', to: '/about-simplebiz' },
]

const helpMenuItemClass = 'flex min-h-9 items-center px-4 py-1 text-[14px] leading-5 text-[#333] no-underline transition-colors hover:bg-[#f1f1f1]'

export function HelpFlyoutMenu({ isCollapsed, onNavigate }: HelpFlyoutMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLElement>(null)
  const location = useLocation()
  const isHelpPage = ['/help', '/about-simplebiz'].includes(location.pathname)
  const isActive = isOpen || isHelpPage

  useLayoutEffect(() => {
    if (!isOpen) return

    if (!triggerRef.current || !menuRef.current) return

    function positionMenu() {
      const trigger = triggerRef.current
      const menu = menuRef.current
      if (!trigger || !menu) return

      const triggerBounds = trigger.getBoundingClientRect()
      const menuBounds = menu.getBoundingClientRect()
      const maxLeft = Math.max(8, window.innerWidth - menuBounds.width - 8)
      const maxTop = Math.max(8, window.innerHeight - menuBounds.height - 8)
      const left = Math.max(8, Math.min(triggerBounds.right, maxLeft))
      const top = Math.max(8, Math.min(triggerBounds.bottom - menuBounds.height, maxTop))

      menu.style.left = `${left}px`
      menu.style.top = `${top}px`
      menu.style.visibility = 'visible'
    }

    positionMenu()
    window.addEventListener('resize', positionMenu)
    window.addEventListener('scroll', positionMenu, true)

    return () => {
      window.removeEventListener('resize', positionMenu)
      window.removeEventListener('scroll', positionMenu, true)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    function handlePointerDown(event: PointerEvent) {
      const target = event.target
      if (!(target instanceof Node)) return
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) return
      setIsOpen(false)
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      event.preventDefault()
      setIsOpen(false)
      triggerRef.current?.focus()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  function handleMenuNavigate() {
    setIsOpen(false)
    onNavigate()
  }

  function renderMenuEntry(entry: HelpMenuEntry) {
    return (
      <li key={entry.label}>
        {entry.to ? (
          <Link
            className={cn(helpMenuItemClass, 'focus-visible:bg-[#f1f1f1] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0877b4]')}
            onClick={handleMenuNavigate}
            to={entry.to}
          >
            {entry.label}
          </Link>
        ) : (
          <span className={helpMenuItemClass}>{entry.label}</span>
        )}
      </li>
    )
  }

  return (
    <>
      <button
        aria-controls="help-flyout-menu"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={isCollapsed ? 'Help menu' : undefined}
        aria-current={isHelpPage ? 'page' : undefined}
        className={cn(
          'sidebar-link group relative flex min-h-[40px] w-full items-center gap-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-inset',
          isCollapsed ? 'justify-center px-2 py-1.5' : 'px-4 py-1.5',
          isActive ? 'font-semibold text-white' : 'text-white/90 hover:bg-white/10 hover:text-white',
        )}
        onClick={() => setIsOpen((open) => !open)}
        ref={triggerRef}
        style={isActive ? { background: 'linear-gradient(90deg, #399fe6 35%, #8ed4f8 100%)' } : undefined}
        type="button"
      >
        <CircleHelp aria-hidden="true" className="size-5 shrink-0 text-white" strokeWidth={1.8} />
        <span className={cn('truncate text-[13.5px]', isCollapsed && 'sr-only')}>Help</span>
        {!isCollapsed && <ChevronRight aria-hidden="true" className="ml-auto size-4 text-white" />}
        {isActive && <span aria-hidden="true" className="absolute inset-y-0 right-0 w-2.5 bg-[#00c9a7]" />}
      </button>

      {isOpen && createPortal(
        <nav
          aria-labelledby="help-flyout-title"
          className="fixed z-[60] w-[280px] max-w-[calc(100vw-16px)] overflow-y-auto rounded-[2px] border border-[#0877b4] bg-white text-[#333] shadow-[0_1px_3px_rgba(0,0,0,0.14)]"
          id="help-flyout-menu"
          ref={menuRef}
          style={{ left: 0, maxHeight: 'calc(100dvh - 16px)', top: 0, visibility: 'hidden' }}
        >
          <h2 className="px-4 pb-2 pt-3 text-[16px] font-bold leading-5" id="help-flyout-title">
            Help Menu Item
          </h2>
          <ul className="m-0 list-none p-0">
            {helpMenuPrimaryEntries.map(renderMenuEntry)}
          </ul>
          <div aria-hidden="true" className="mx-3 my-2 border-t border-[#d6d6d6]" />
          <ul className="mb-2 m-0 list-none p-0">
            {helpMenuSecondaryEntries.map(renderMenuEntry)}
          </ul>
        </nav>,
        document.body,
      )}
    </>
  )
}
