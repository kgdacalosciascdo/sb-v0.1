import { useEffect, useRef } from 'react'
import {
  Bell,
  ChevronDown,
  CircleHelp,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  UserCircle,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

type NavbarProps = {
  isSidebarCollapsed: boolean
  onMenuClick: () => void
  onToggleSidebar: () => void
}

export function Navbar({ isSidebarCollapsed, onMenuClick, onToggleSidebar }: NavbarProps) {
  const navigate = useNavigate()
  const searchInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && searchInput.current?.offsetWidth) {
        event.preventDefault()
        searchInput.current.focus()
      }
    }

    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  return (
    <header className="workspace-navbar sticky top-0 z-30">
      <div className="workspace-navbar-inner flex items-center gap-3">
        <button
          aria-controls="app-sidebar"
          aria-label="Open navigation menu"
          className="grid size-9 shrink-0 place-items-center rounded-xl text-ink-900 transition hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 md:hidden"
          onClick={onMenuClick}
          type="button"
        >
          <Menu aria-hidden="true" size={20} />
        </button>

        <button
          aria-controls="app-sidebar"
          aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-pressed={isSidebarCollapsed}
          className="hidden size-9 shrink-0 place-items-center rounded-xl text-ink-900 transition hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 md:grid"
          onClick={onToggleSidebar}
          title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          type="button"
        >
          {isSidebarCollapsed ? <PanelLeftOpen aria-hidden="true" size={19} /> : <PanelLeftClose aria-hidden="true" size={19} />}
        </button>

        <div className="min-w-0 shrink-0">
          <p className="workspace-company truncate text-ink-900">XYZ Enterprise</p>
        </div>

        <div className="ml-auto flex min-w-0 items-center gap-1.5 sm:gap-2.5">
          <label className="workspace-search relative hidden md:block">
            <span className="sr-only">Search SimpleBIZ</span>
            <Search aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" size={16} />
            <input
              aria-label="Search customers, sales, products, and records"
              className="w-full rounded-xl border border-brand-500/60 bg-white/85 py-1.5 pl-9 pr-14 text-xs text-ink-900 outline-none transition placeholder:text-ink-500 focus:border-brand-700 focus:ring-4 focus:ring-white/50"
              placeholder="Search customers, sales, products, and records..."
              ref={searchInput}
              type="search"
            />
            <span className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 px-1.5 text-[0.6rem] font-medium text-ink-500 xl:block">
              Ctrl + K
            </span>
          </label>

          <button
            aria-label="Notifications"
            className="relative grid size-9 place-items-center rounded-xl text-ink-900 transition hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700"
            type="button"
          >
            <Bell aria-hidden="true" size={18} />
            <span aria-hidden="true" className="absolute right-0.5 top-0.5 grid size-3.5 place-items-center rounded-full bg-red-600 text-[9px] leading-none text-white">5</span>
          </button>
          <button
            aria-label="Help and support"
            className="hidden size-9 place-items-center rounded-xl text-ink-900 transition hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 sm:grid"
            onClick={() => navigate('/help')}
            type="button"
          >
            <CircleHelp aria-hidden="true" size={18} />
          </button>

          <button
            aria-haspopup="true"
            aria-label="Open profile menu for Juan dela Cruz"
            className="flex items-center gap-2 rounded-xl px-1.5 py-1 text-left transition hover:bg-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700"
            type="button"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#3f68ac] text-sm font-bold text-white shadow-sm">
              <UserCircle aria-hidden="true" size={19} />
            </span>
            <span className="hidden min-w-0 lg:block">
              <span className="block truncate text-xs font-semibold text-ink-900">Juan dela Cruz</span>
              <span className="block text-[0.65rem] text-ink-700">Business Owner</span>
            </span>
            <ChevronDown aria-hidden="true" className="hidden text-ink-700 lg:block" size={15} />
          </button>
        </div>
      </div>
    </header>
  )
}
