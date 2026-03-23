// Seeker.jsx
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { Search, Clock, CheckCircle, XCircle, Phone, Mail, CreditCard } from 'lucide-react'
import toast from 'react-hot-toast'

export default function SeekerDashboard() {
  const { user, updateUser } = useAuth()
  const [items, setItems] = useState([])
  const [myClaims, setMyClaims] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showClaimForm, setShowClaimForm] = useState(null)
  const [claimMessage, setClaimMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    // Load all available items
    const allItems = JSON.parse(localStorage.getItem('items') || '[]')
    const availableItems = allItems.filter(item => item.status === 'available')
    setItems(availableItems)

    // Load user's claims
    const allClaims = JSON.parse(localStorage.getItem('claims') || '[]')
    const userClaims = allClaims.filter(claim => claim.seekerId === user?.id)
    setMyClaims(userClaims)
  }

  const handleClaim = async (item) => {
    if (!claimMessage.trim()) {
      toast.error('Please provide details about your lost item')
      return
    }

    setLoading(true)
    try {
      const claim = {
        id: Date.now(),
        itemId: item.id,
        itemTitle: item.title,
        itemDescription: item.description,
        finderId: item.userId,
        finderName: item.userName,
        finderEmail: item.userEmail,
        finderPhone: item.userPhone,
        seekerId: user.id,
        seekerName: user.name,
        seekerEmail: user.email,
        seekerPhone: user.phone,
        seekerRegNo: user.regNo,
        message: claimMessage,
        contactInfo: user.phone,
        status: 'pending',
        claimedAt: new Date().toISOString(),
        finderRead: false,
        seekerRead: true
      }

      const allClaims = JSON.parse(localStorage.getItem('claims') || '[]')
      allClaims.push(claim)
      localStorage.setItem('claims', JSON.stringify(allClaims))

      // Notify finder
      const notifications = JSON.parse(localStorage.getItem('notifications') || '[]')
      notifications.push({
        id: Date.now(),
        userId: item.userId,
        type: 'new_claim',
        title: 'New Claim on Your Item',
        message: `${user.name} has claimed your item: ${item.title}`,
        itemId: item.id,
        claimId: claim.id,
        read: false,
        createdAt: new Date().toISOString()
      })
      localStorage.setItem('notifications', JSON.stringify(notifications))

      // Update user stats
      const updatedUser = { ...user, itemsClaimed: (user.itemsClaimed || 0) + 1 }
      updateUser(updatedUser)

      toast.success('Claim submitted! The finder will contact you.')
      setShowClaimForm(null)
      setClaimMessage('')
      loadData()
    } catch (error) {
      toast.error('Failed to submit claim')
    } finally {
      setLoading(false)
    }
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

  const filteredItems = items.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-green-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Seeker Dashboard</h1>
            <p className="text-gray-600">Search for lost items and submit claims</p>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search for items by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          {/* My Claims Section */}
          {myClaims.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">My Claims</h2>
              <div className="space-y-4">
                {myClaims.map(claim => (
                  <div key={claim.id} className="bg-white rounded-lg shadow-md p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{claim.itemTitle}</h3>
                        <p className="text-sm text-gray-500">Found by: {claim.finderName}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(claim.status)}`}>
                        {claim.status === 'pending' && <Clock size={12} />}
                        {claim.status === 'approved' && <CheckCircle size={12} />}
                        {claim.status === 'rejected' && <XCircle size={12} />}
                        {claim.status}
                      </span>
                    </div>
                    
                    <div className="mt-2 text-sm text-gray-600">
                      <p>{claim.message}</p>
                      <div className="mt-2 flex items-center gap-4 text-xs text-gray-400">
                        <span>Claimed: {new Date(claim.claimedAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {claim.status === 'approved' && (
                      <div className="mt-3 p-3 bg-green-50 rounded-lg">
                        <p className="text-sm font-medium text-green-800">Finder Contact Information:</p>
                        <div className="mt-1 space-y-1 text-sm">
                          <div className="flex items-center gap-2">
                            <Mail size={14} className="text-gray-500" />
                            <span>{claim.finderEmail}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone size={14} className="text-gray-500" />
                            <span>{claim.finderPhone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CreditCard size={14} className="text-gray-500" />
                            <span>Reg No: {claim.finderRegNo || 'Not provided'}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Available Items Section */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Available Items ({filteredItems.length})
            </h2>
            {filteredItems.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-500">
                <Search size={48} className="mx-auto mb-3 text-gray-300" />
                <p>No items found matching your search.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredItems.map(item => (
                  <div key={item.id} className="bg-white rounded-lg shadow-md p-4">
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-gray-600 mt-1">{item.description}</p>
                    <div className="mt-2 text-sm text-gray-500">
                      <p>Found by: {item.userName}</p>
                      <p>Location: {item.location || 'Not specified'}</p>
                      <p>Date: {new Date(item.foundDate).toLocaleDateString()}</p>
                    </div>

                    {showClaimForm === item.id ? (
                      <div className="mt-3 space-y-3">
                        <textarea
                          value={claimMessage}
                          onChange={(e) => setClaimMessage(e.target.value)}
                          placeholder="Please describe how you lost this item, unique features, etc..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                          rows="3"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleClaim(item)}
                            disabled={loading}
                            className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
                          >
                            {loading ? 'Submitting...' : 'Submit Claim'}
                          </button>
                          <button
                            onClick={() => setShowClaimForm(null)}
                            className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowClaimForm(item.id)}
                        className="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                      >
                        Claim This Item
                      </button>
                    )}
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