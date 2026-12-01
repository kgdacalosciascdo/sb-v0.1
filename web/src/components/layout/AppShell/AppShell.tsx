import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { cn } from '../../../lib/cn'
import { Navbar } from '../Navbar/Navbar'
import { Sidebar } from '../Sidebar/Sidebar'
import '../../../styles/workspace.css'

export function AppShell() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 48rem)')
    function closeDrawerOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setIsSidebarOpen(false)
    }

    desktop.addEventListener('change', closeDrawerOnDesktop)
    return () => desktop.removeEventListener('change', closeDrawerOnDesktop)
  }, [])

  return (
    <div className={cn('app-shell min-h-screen', isSidebarCollapsed && 'app-shell-compact')}>
      <Sidebar
        isCollapsed={isSidebarCollapsed && !isSidebarOpen}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onNavigate={() => setIsSidebarOpen(false)}
      />
      <div className="app-shell-content transition-[padding] duration-300">
        <Navbar
          isSidebarCollapsed={isSidebarCollapsed}
          onMenuClick={() => setIsSidebarOpen(true)}
          onToggleSidebar={() => setIsSidebarCollapsed((collapsed) => !collapsed)}
        />
        <main className="app-shell-main" id="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
