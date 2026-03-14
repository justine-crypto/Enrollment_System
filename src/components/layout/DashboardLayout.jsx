import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import { Menu, Bell, Search } from 'lucide-react'

const pageTitles = {
  '/dashboard':  { title: 'Dashboard',  subtitle: 'Overview of your enrollment system' },
  '/students':   { title: 'Students',   subtitle: 'Manage registered students' },
  '/courses':    { title: 'Courses',    subtitle: 'Browse and manage courses' },
  '/enrollment': { title: 'Enrollment', subtitle: 'Manage student enrollments' },
  '/reports':    { title: 'Reports',    subtitle: 'Analytics and insights' },
  '/settings':   { title: 'Settings',   subtitle: 'System configuration' },
}

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const page = pageTitles[location.pathname] || { title: 'Page', subtitle: '' }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden lg:block flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 h-full">
            <Sidebar mobile onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-slate-100 px-6 py-4 flex items-center gap-4 flex-shrink-0">
          <button onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-slate-500 hover:text-slate-700 transition-colors">
            <Menu size={22} />
          </button>

          <div>
            <h1 className="font-display text-slate-800 text-xl font-semibold">{page.title}</h1>
            <p className="text-slate-400 text-xs">{page.subtitle}</p>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 w-52">
              <Search size={14} className="text-slate-400" />
              <input placeholder="Quick search..." className="bg-transparent text-sm text-slate-600 placeholder-slate-400 focus:outline-none flex-1 min-w-0" />
            </div>
            <button className="relative p-2.5 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-primary-500 rounded-full" />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
