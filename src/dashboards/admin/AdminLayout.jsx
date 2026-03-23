import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { LayoutDashboard, Package, Users, CalendarCheck, LogOut, Menu, X, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const links = [
  { to: '/admin', label: 'Overview', icon: <LayoutDashboard size={18} />, end: true },
  { to: '/admin/items', label: 'All Items', icon: <Package size={18} /> },
  { to: '/admin/users', label: 'All Users', icon: <Users size={18} /> },
  { to: '/admin/meetings', label: 'All Meetings', icon: <CalendarCheck size={18} /> },
]

export default function AdminLayout() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()
  const [sideOpen, setSideOpen] = useState(false)

  if (!isAdmin) {
    navigate('/admin-login')
    return null
  }

  const handleLogout = () => {
    logout()
    toast.success('Logged out')
    navigate('/')
  }

  const Sidebar = () => (
    <aside className="w-60 bg-green-900 text-white flex flex-col min-h-full">
      <div className="px-5 py-5 border-b border-green-800">
        <div className="flex items-center gap-2">
          <ShieldCheck size={20} className="text-green-400" />
          <span className="font-display text-lg font-bold">Admin Panel</span>
        </div>
        <p className="text-green-400 text-xs mt-0.5">Garissa University</p>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map(l => (
          <NavLink key={l.to} to={l.to} end={l.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${isActive ? 'bg-green-700 text-white font-medium' : 'text-green-200 hover:bg-green-800'}`
            }
            onClick={() => setSideOpen(false)}
          >
            {l.icon} {l.label}
          </NavLink>
        ))}
      </nav>
      <div className="px-3 py-4 border-t border-green-800">
        <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-green-300 hover:text-white transition-colors w-full px-3 py-2">
          <LogOut size={16} /> Logout
        </button>
      </div>
    </aside>
  )

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Desktop sidebar */}
      <div className="hidden md:flex flex-col">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sideOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="w-60 flex flex-col bg-green-900"><Sidebar /></div>
          <div className="flex-1 bg-black/40" onClick={() => setSideOpen(false)} />
        </div>
      )}

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-gray-200 h-14 flex items-center px-4 gap-3">
          <button className="md:hidden p-1 text-green-800" onClick={() => setSideOpen(true)}><Menu size={22} /></button>
          <span className="text-sm font-medium text-gray-700">Admin Panel — Garissa University</span>
          <span className="ml-auto text-xs text-gray-400">{user?.email}</span>
        </header>
        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
