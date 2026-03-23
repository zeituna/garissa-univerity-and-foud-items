import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Search, ClipboardList, CalendarCheck, LogOut, Menu, User } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const links = [
  { to: '/seeker', label: 'Browse Items', icon: <Search size={18} />, end: true },
  { to: '/seeker/claims', label: 'My Claims', icon: <ClipboardList size={18} /> },
  { to: '/seeker/meetings', label: 'My Meetings', icon: <CalendarCheck size={18} /> },
]

export default function SeekerLayout() {
  const { user, logout, isSeeker } = useAuth()
  const navigate = useNavigate()
  const [sideOpen, setSideOpen] = useState(false)

  if (!isSeeker) { navigate('/login'); return null }

  const handleLogout = () => { logout(); toast.success('Logged out'); navigate('/') }

  const Sidebar = () => (
    <aside className="w-60 bg-green-900 text-white flex flex-col min-h-full">
      <div className="px-5 py-5 border-b border-green-800">
        <div className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center mb-2">
          <User size={18} className="text-white" />
        </div>
        <p className="font-semibold text-sm">{user?.name}</p>
        <p className="text-green-400 text-xs">Seeker</p>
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
      <div className="hidden md:flex flex-col"><Sidebar /></div>
      {sideOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="w-60 flex flex-col bg-green-900"><Sidebar /></div>
          <div className="flex-1 bg-black/40" onClick={() => setSideOpen(false)} />
        </div>
      )}
      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-gray-200 h-14 flex items-center px-4 gap-3">
          <button className="md:hidden p-1 text-green-800" onClick={() => setSideOpen(true)}><Menu size={22} /></button>
          <span className="text-sm font-medium text-gray-700">Seeker Dashboard</span>
          <span className="ml-auto text-xs text-gray-400 hidden sm:block">{user?.email}</span>
        </header>
        <main className="flex-1 p-4 md:p-6"><Outlet /></main>
      </div>
    </div>
  )
}
