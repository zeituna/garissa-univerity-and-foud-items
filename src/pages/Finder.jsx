// Finder.jsx
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { Package, Plus, X, CheckCircle, XCircle, Clock, Phone, Mail, CreditCard } from 'lucide-react'
import toast from 'react-hot-toast'

export default function FinderDashboard() {
  const { user, updateUser } = useAuth()
  const [items, setItems] = useState([])
  const [claims, setClaims] = useState([])
  const [showPostForm, setShowPostForm] = useState(false)
  const [activeClaim, setActiveClaim] = useState(null)
  const [newItem, setNewItem] = useState({
    title: '',
    description: '',
    location: '',
    foundDate: new Date().toISOString().split('T')[0]
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    // Load items posted by this finder
    const allItems = JSON.parse(localStorage.getItem('items') || '[]')
    const myItems = allItems.filter(item => item.userId === user?.id)
    setItems(myItems)

    // Load claims for these items
    const allClaims = JSON.parse(localStorage.getItem('claims') || '[]')
    const myClaims = allClaims.filter(claim => claim.finderId === user?.id)
    setClaims(myClaims)
  }

  const handlePostItem = async () => {
    if (!newItem.title.trim()) return toast.error('Please enter item title')
    if (!newItem.description.trim()) return toast.error('Please enter item description')
    
    setLoading(true)
    try {
      const item = {
        id: Date.now(),
        ...newItem,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        userPhone: user.phone,
        userRegNo: user.regNo,
        status: 'available',
        createdAt: new Date().toISOString()
      }
      
      const allItems = JSON.parse(localStorage.getItem('items') || '[]')
      allItems.push(item)
      localStorage.setItem('items', JSON.stringify(allItems))
      
      // Update user stats
      const updatedUser = { ...user, itemsFound: (user.itemsFound || 0) + 1 }
      updateUser(updatedUser)
      
      toast.success('Item posted successfully!')
      setShowPostForm(false)
      setNewItem({ title: '', description: '', location: '', foundDate: new Date().toISOString().split('T')[0] })
      loadData()
    } catch (error) {
      toast.error('Failed to post item')
    } finally {
      setLoading(false)
    }
  }

  const handleClaimResponse = (claim, status) => {
    const allClaims = JSON.parse(localStorage.getItem('claims') || '[]')
    const updatedClaims = allClaims.map(c => 
      c.id === claim.id ? { ...c, status: status } : c
    )
    localStorage.setItem('claims', JSON.stringify(updatedClaims))

    // Update item status if approved
    if (status === 'approved') {
      const allItems = JSON.parse(localStorage.getItem('items') || '[]')
      const updatedItems = allItems.map(item => 
        item.id === claim.itemId ? { ...item, status: 'claimed' } : item
      )
      localStorage.setItem('items', JSON.stringify(updatedItems))
    }

    // Notify seeker
    const notifications = JSON.parse(localStorage.getItem('notifications') || '[]')
    notifications.push({
      id: Date.now(),
      userId: claim.seekerId,
      type: 'claim_response',
      title: status === 'approved' ? 'Claim Approved!' : 'Claim Status Update',
      message: status === 'approved' 
        ? `${user.name} has approved your claim for "${claim.itemTitle}". Contact them to arrange pickup.`
        : `${user.name} has ${status} your claim for "${claim.itemTitle}".`,
      claimId: claim.id,
      read: false,
      createdAt: new Date().toISOString()
    })
    localStorage.setItem('notifications', JSON.stringify(notifications))

    toast.success(`Claim ${status}! The seeker has been notified.`)
    loadData()
    setActiveClaim(null)
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'approved': return 'bg-green-100 text-green-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      case 'completed': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getItemStatusColor = (status) => {
    return status === 'available' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen bg-green-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Finder Dashboard</h1>
              <p className="text-gray-600">Manage your found items and review claims</p>
            </div>
            <button
              onClick={() => setShowPostForm(true)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700"
            >
              <Plus size={18} />
              Report Found Item
            </button>
          </div>

          {/* Post Item Form Modal */}
          {showPostForm && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-lg w-full">
                <div className="bg-gradient-to-r from-green-700 to-green-600 px-6 py-4 flex justify-between items-center">
                  <h2 className="text-xl font-bold text-white">Report Found Item</h2>
                  <button onClick={() => setShowPostForm(false)} className="text-white hover:bg-white/20 p-1 rounded">
                    <X size={20} />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Item Title *</label>
                    <input
                      type="text"
                      value={newItem.title}
                      onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="e.g., Black Wallet, iPhone 13"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                    <textarea
                      rows="3"
                      value={newItem.description}
                      onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="Describe the item, color, brand, etc."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location Found</label>
                    <input
                      type="text"
                      value={newItem.location}
                      onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="e.g., Library, Cafeteria"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date Found</label>
                    <input
                      type="date"
                      value={newItem.foundDate}
                      onChange={(e) => setNewItem({ ...newItem, foundDate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <button
                    onClick={handlePostItem}
                    disabled={loading}
                    className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
                  >
                    {loading ? 'Posting...' : 'Post Item'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Active Claim Modal */}
          {activeClaim && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
                <div className="bg-gradient-to-r from-green-700 to-green-600 px-6 py-4">
                  <h2 className="text-xl font-bold text-white">Claim Details</h2>
                </div>
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="font-bold text-lg">{activeClaim.itemTitle}</h3>
                    <span className={`inline-flex items-center gap-1 mt-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(activeClaim.status)}`}>
                      {activeClaim.status === 'pending' && <Clock size={14} />}
                      {activeClaim.status === 'approved' && <CheckCircle size={14} />}
                      {activeClaim.status === 'rejected' && <XCircle size={14} />}
                      {activeClaim.status.charAt(0).toUpperCase() + activeClaim.status.slice(1)}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-gray-500">Claimant Information</p>
                      <p className="font-semibold">{activeClaim.seekerName}</p>
                      <div className="flex items-center gap-2 mt-1 text-sm">
                        <Mail size={14} className="text-gray-400" />
                        <span>{activeClaim.seekerEmail}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-sm">
                        <Phone size={14} className="text-gray-400" />
                        <span>{activeClaim.seekerPhone}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-sm">
                        <CreditCard size={14} className="text-gray-400" />
                        <span>Reg No: {activeClaim.seekerRegNo}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-500">Claim Message</p>
                      <p className="mt-1 p-3 bg-gray-50 rounded-lg">{activeClaim.message}</p>
                    </div>

                    {activeClaim.status === 'pending' && (
                      <div className="flex gap-3 mt-4">
                        <button
                          onClick={() => handleClaimResponse(activeClaim, 'approved')}
                          className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
                        >
                          Approve Claim
                        </button>
                        <button
                          onClick={() => handleClaimResponse(activeClaim, 'rejected')}
                          className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
                        >
                          Reject Claim
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => setActiveClaim(null)}
                    className="mt-6 w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* My Items Section */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">My Found Items</h2>
            {items.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
                <Package size={48} className="mx-auto mb-3 text-gray-300" />
                <p>You haven't reported any found items yet.</p>
                <button onClick={() => setShowPostForm(true)} className="mt-2 text-green-600 hover:underline">
                  Report your first found item
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map(item => (
                  <div key={item.id} className="bg-white rounded-lg shadow-md p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        <p className="text-gray-600 mt-1">{item.description}</p>
                        <div className="mt-2 text-sm text-gray-500">
                          <p>Location: {item.location || 'Not specified'}</p>
                          <p>Found: {new Date(item.foundDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getItemStatusColor(item.status)}`}>
                        {item.status === 'available' ? 'Available' : 'Claimed'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Claims on My Items */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Claims on My Items</h2>
            {claims.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
                <Clock size={48} className="mx-auto mb-3 text-gray-300" />
                <p>No claims on your items yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {claims.map(claim => (
                  <div key={claim.id} className="bg-white rounded-lg shadow-md p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{claim.itemTitle}</h3>
                        <p className="text-sm text-gray-500">Claimed by: {claim.seekerName}</p>
                        <p className="text-sm text-gray-600 mt-1">{claim.message.substring(0, 100)}...</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(claim.status)}`}>
                        {claim.status === 'pending' && <Clock size={12} />}
                        {claim.status === 'approved' && <CheckCircle size={12} />}
                        {claim.status === 'rejected' && <XCircle size={12} />}
                        {claim.status}
                      </span>
                    </div>
                    <button
                      onClick={() => setActiveClaim(claim)}
                      className="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm"
                    >
                      Review Claim
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}