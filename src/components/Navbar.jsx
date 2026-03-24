// src/components/Navbar.jsx
import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Bell, User, LogOut, Menu, X, Info } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Navbar({ scrollToAbout }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (user) {
      loadNotifications()
      const interval = setInterval(loadNotifications, 30000)
      return () => clearInterval(interval)
    }
  }, [user])

  const loadNotifications = () => {
    const allNotifications = JSON.parse(localStorage.getItem('notifications') || '[]')
    const userNotifications = allNotifications.filter(n => n.userId === user?.id)
    setNotifications(userNotifications)
  }

  const unreadCount = notifications.filter(n => !n.read).length

  const handleNotificationClick = (notification) => {
    const allNotifications = JSON.parse(localStorage.getItem('notifications') || '[]')
    const updated = allNotifications.map(n => 
      n.id === notification.id ? { ...n, read: true } : n
    )
    localStorage.setItem('notifications', JSON.stringify(updated))
    
    if (notification.type === 'new_claim') {
      navigate('/finder')
    } else if (notification.type === 'claim_response') {
      navigate('/seeker')
    }
    
    setShowNotifications(false)
    loadNotifications()
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleAboutClick = () => {
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        if (scrollToAbout) {
          scrollToAbout()
        }
      }, 100)
    } else {
      if (scrollToAbout) {
        scrollToAbout()
      }
    }
    setMobileMenuOpen(false)
  }

  return (
    <nav className="bg-green-800 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-14 w-14 rounded-full bg-green-900 flex items-center justify-center overflow-hidden">
              <img
                src="/images/image.png"
                alt="Garissa University logo"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="text-sm md:text-base font-light tracking-widest text-white/90 italic" style={{fontFamily: '"Arial Narrow", Arial, sans-serif'}}>Garissa University Lost and Found Items</span>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={handleAboutClick}
              className="hover:text-green-200"
            >
              About
            </button>

            {user ? (
              <>
                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="relative hover:bg-green-700 p-2 rounded-lg transition-colors"
                  >
                    <Bell size={20} />
                    {unreadCount > 0 && (
                      <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50">
                      <div className="p-3 border-b border-gray-200">
                        <h3 className="font-semibold text-gray-800">Notifications</h3>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-4 text-center text-gray-500">No notifications</div>
                        ) : (
                          notifications.map(notification => (
                            <button
                              key={notification.id}
                              onClick={() => handleNotificationClick(notification)}
                              className={`w-full text-left p-3 hover:bg-gray-50 border-b border-gray-100 ${!notification.read ? 'bg-blue-50' : ''}`}
                            >
                              <p className="font-medium text-gray-800 text-sm">{notification.title}</p>
                              <p className="text-gray-600 text-xs mt-1">{notification.message}</p>
                              <p className="text-gray-400 text-xs mt-1">
                                {new Date(notification.createdAt).toLocaleDateString()}
                              </p>
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-sm">{user.name}</span>
                  <button onClick={handleLogout} className="hover:bg-green-700 p-2 rounded-lg">
                    <LogOut size={18} />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-green-200">Login</Link>
                <Link to="/register" className="hover:text-green-200">Register</Link>
                <Link to="/adminlogin" className="hover:text-green-200">Admin</Link>
              </>
            )}
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-green-700">
            <button 
              onClick={handleAboutClick}
              className="flex items-center gap-2 w-full p-2 hover:bg-green-700 rounded-lg mb-2"
            >
              <Info size={18} />
              About
            </button>
            {user ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">{user.name}</span>
                  <button onClick={handleLogout} className="hover:bg-green-700 p-2 rounded-lg">
                    <LogOut size={18} />
                  </button>
                </div>
                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="flex items-center gap-2 w-full p-2 hover:bg-green-700 rounded-lg"
                  >
                    <Bell size={20} />
                    <span>Notifications</span>
                    {unreadCount > 0 && (
                      <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <Link to="/login" className="block py-2 hover:text-green-200">Login</Link>
                <Link to="/register" className="block py-2 hover:text-green-200">Register</Link>
                <Link to="/adminlogin" className="block py-2 hover:text-green-200">Admin</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}