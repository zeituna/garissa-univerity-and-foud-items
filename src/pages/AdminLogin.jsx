// src/pages/AdminLogin.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Shield, Users, Calendar, Phone, CreditCard, Eye, EyeOff, Mail, CheckCircle, XCircle, Clock, Key, Save } from 'lucide-react'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [users, setUsers] = useState([])
  const [claims, setClaims] = useState([])
  const [contactMessages, setContactMessages] = useState([])
  const [showUsers, setShowUsers] = useState(false)
  const [showContactMessages, setShowContactMessages] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showResetModal, setShowResetModal] = useState(false)
  const [resetForm, setResetForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [resetting, setResetting] = useState(false)

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Never'
    try {
      const date = new Date(dateString)
      if (isNaN(date.getTime())) return 'Invalid date'
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch {
      return 'Invalid date'
    }
  }

  const handleLogin = async () => {
    if (!form.email.trim() || !form.password.trim()) {
      toast.error('Please enter email and password')
      return
    }
    
    setLoading(true)
    try {
      const storedAdmin = JSON.parse(localStorage.getItem('admin_credentials') || '{"email":"admin@system.com","password":"admin123"}')
      
      if (form.email === storedAdmin.email && form.password === storedAdmin.password) {
        toast.success('Admin login successful!')
        localStorage.setItem('admin', JSON.stringify({ email: form.email, role: 'admin' }))
        fetchAllData()
      } else {
        toast.error('Invalid admin credentials')
      }
    } catch (error) {
      toast.error('Login failed')
    } finally {
      setLoading(false)
    }
  }

  const fetchAllData = () => {
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]')
    const allClaims = JSON.parse(localStorage.getItem('claims') || '[]')
    setUsers(allUsers)
    setClaims(allClaims)
    setShowUsers(true)
    toast.success(`Found ${allUsers.length} users and ${allClaims.length} claims`)
  }

  const fetchContactMessages = () => {
    const messages = JSON.parse(localStorage.getItem('contact_messages') || '[]')
    setContactMessages(messages)
    setShowContactMessages(true)
    setShowUsers(false)
    toast.success(`Found ${messages.length} messages`)
  }

  const markMessageAsRead = (messageId) => {
    const messages = JSON.parse(localStorage.getItem('contact_messages') || '[]')
    const updated = messages.map(m => 
      m.id === messageId ? { ...m, status: 'read' } : m
    )
    localStorage.setItem('contact_messages', JSON.stringify(updated))
    fetchContactMessages()
    toast.success('Message marked as read')
  }

  const deleteMessage = (messageId) => {
    if (window.confirm('Delete this message?')) {
      const messages = JSON.parse(localStorage.getItem('contact_messages') || '[]')
      const filtered = messages.filter(m => m.id !== messageId)
      localStorage.setItem('contact_messages', JSON.stringify(filtered))
      fetchContactMessages()
      toast.success('Message deleted')
    }
  }

  const handleResetPassword = async () => {
    if (!resetForm.currentPassword || !resetForm.newPassword || !resetForm.confirmPassword) {
      toast.error('Please fill in all fields')
      return
    }
    
    if (resetForm.newPassword !== resetForm.confirmPassword) {
      toast.error('New passwords do not match')
      return
    }
    
    if (resetForm.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }
    
    const storedAdmin = JSON.parse(localStorage.getItem('admin_credentials') || '{"email":"admin@system.com","password":"admin123"}')
    
    if (resetForm.currentPassword !== storedAdmin.password) {
      toast.error('Current password is incorrect')
      return
    }
    
    setResetting(true)
    try {
      const adminData = {
        email: 'admin@system.com',
        password: resetForm.newPassword,
        updatedAt: new Date().toISOString()
      }
      localStorage.setItem('admin_credentials', JSON.stringify(adminData))
      
      toast.success('Password reset successfully! Use new password to login.')
      setShowResetModal(false)
      setResetForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (error) {
      toast.error('Failed to reset password')
    } finally {
      setResetting(false)
    }
  }

  const getRoleColor = (role) => {
    switch(role) {
      case 'admin': return 'bg-red-100 text-red-800'
      case 'finder': return 'bg-blue-100 text-blue-800'
      case 'seeker': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (isActive) => {
    return isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
  }

  const getClaimStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'approved': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      case 'completed': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getClaimStatusIcon = (status) => {
    switch(status) {
      case 'pending': return <Clock size={14} />
      case 'approved': return <CheckCircle size={14} />
      case 'rejected': return <XCircle size={14} />
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Admin Login Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
            <div className="bg-gradient-to-r from-green-800 to-green-700 px-6 py-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Shield className="text-white" size={24} />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Admin Portal</h1>
                  <p className="text-green-100 text-sm">View all users, claims, and contact messages</p>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Admin Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handle}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="admin@system.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Admin Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={form.password}
                      onChange={handle}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 pr-10"
                      placeholder="••••••••"
                      onKeyDown={e => e.key === 'Enter' && handleLogin()}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleLogin}
                  disabled={loading}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Logging in...' : 'Admin Login'}
                </button>
                <button
                  onClick={fetchAllData}
                  disabled={loading}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Users size={18} />
                  View All Users
                </button>
                <button
                  onClick={fetchContactMessages}
                  disabled={loading}
                  className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Mail size={18} />
                  Contact Messages ({contactMessages.filter(m => m.status === 'unread').length})
                </button>
              </div>

              <div className="mt-4 text-center">
                <button
                  onClick={() => setShowResetModal(true)}
                  className="text-sm text-green-600 hover:text-green-700 hover:underline flex items-center gap-1 mx-auto"
                >
                  <Key size={14} />
                  Reset Admin Password
                </button>
              </div>
            </div>
          </div>

          {/* Reset Password Modal */}
          {showResetModal && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-md w-full">
                <div className="bg-gradient-to-r from-green-700 to-green-600 px-6 py-4">
                  <h2 className="text-xl font-bold text-white">Reset Admin Password</h2>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                    <input
                      type="password"
                      value={resetForm.currentPassword}
                      onChange={(e) => setResetForm({ ...resetForm, currentPassword: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Enter current password"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                    <input
                      type="password"
                      value={resetForm.newPassword}
                      onChange={(e) => setResetForm({ ...resetForm, newPassword: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="New password (min 6 characters)"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      value={resetForm.confirmPassword}
                      onChange={(e) => setResetForm({ ...resetForm, confirmPassword: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Confirm new password"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={handleResetPassword}
                      disabled={resetting}
                      className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      <Save size={18} />
                      {resetting ? 'Resetting...' : 'Reset Password'}
                    </button>
                    <button
                      onClick={() => setShowResetModal(false)}
                      className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Display All Users */}
          {showUsers && (
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8"
              >
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <Users size={20} />
                    All Users ({users.length})
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">Showing registration numbers, phone numbers, and account dates</p>
                </div>
                
                {users.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Users size={48} className="mx-auto mb-3 text-gray-300" />
                    <p>No users found.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration #</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {users.map((user, index) => (
                          <tr key={user.id || index} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4">
                              <div>
                                <div className="font-medium text-gray-900">{user.name || 'N/A'}</div>
                                <div className="text-sm text-gray-500">{user.email || 'N/A'}</div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <CreditCard size={14} className="text-gray-400" />
                                <span className="font-mono text-sm">{user.regNo || 'Not provided'}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <Phone size={14} className="text-gray-400" />
                                <span className="text-sm">{user.phone || 'Not provided'}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                                {user.role || 'user'}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <Calendar size={14} className="text-gray-400" />
                                <span className="text-sm">{formatDate(user.createdAt)}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <Calendar size={14} className="text-gray-400" />
                                <span className="text-sm">{formatDate(user.lastLogin)}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.isActive)}`}>
                                {user.isActive ? 'Active' : 'Inactive'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>

              {/* Claims Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden"
              >
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <CheckCircle size={20} />
                    All Claims ({claims.length})
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">Showing all claims from seekers to finders</p>
                </div>
                
                {claims.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <CheckCircle size={48} className="mx-auto mb-3 text-gray-300" />
                    <p>No claims yet.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Seeker</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Finder</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Claim Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {claims.map((claim, index) => (
                          <tr key={claim.id || index} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4">
                              <div>
                                <div className="font-medium text-gray-900">{claim.itemTitle}</div>
                                <div className="text-sm text-gray-500 line-clamp-1">{claim.message?.substring(0, 50)}</div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div>
                                <div className="font-medium">{claim.seekerName}</div>
                                <div className="text-xs text-gray-500">{claim.seekerPhone}</div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div>
                                <div className="font-medium">{claim.finderName}</div>
                                <div className="text-xs text-gray-500">{claim.finderPhone}</div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getClaimStatusColor(claim.status)}`}>
                                {getClaimStatusIcon(claim.status)}
                                {claim.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className="text-sm">{formatDate(claim.claimedAt)}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </motion.div>
            </>
          )}

          {/* Contact Messages Section */}
          {showContactMessages && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <Mail size={20} />
                  Contact Messages ({contactMessages.length})
                </h2>
                <p className="text-sm text-gray-500 mt-1">Messages sent from the landing page contact form</p>
              </div>
              
              {contactMessages.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Mail size={48} className="mx-auto mb-3 text-gray-300" />
                  <p>No contact messages yet.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-200">
                  {contactMessages.map((message) => (
                    <div key={message.id} className={`p-6 ${message.status === 'unread' ? 'bg-blue-50' : ''}`}>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900">{message.name}</h3>
                          <p className="text-sm text-gray-500">{message.email}</p>
                        </div>
                        <div className="flex gap-2">
                          {message.status === 'unread' && (
                            <button
                              onClick={() => markMessageAsRead(message.id)}
                              className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded hover:bg-green-200"
                            >
                              Mark Read
                            </button>
                          )}
                          <button
                            onClick={() => deleteMessage(message.id)}
                            className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded hover:bg-red-200"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <p className="text-gray-700 mb-2">{message.message}</p>
                      <p className="text-xs text-gray-400">
                        Sent: {new Date(message.createdAt).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}