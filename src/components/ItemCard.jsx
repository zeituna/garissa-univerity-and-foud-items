// components/ItemCard.jsx (or wherever you display items to seekers)
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function ItemCard({ item, currentUser, onClaim }) {
  const [claimMessage, setClaimMessage] = useState('')
  const [showClaimForm, setShowClaimForm] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleClaim = async () => {
    if (!claimMessage.trim()) {
      toast.error('Please provide details about your lost item')
      return
    }

    setLoading(true)
    try {
      // Create claim object
      const claim = {
        id: Date.now(), // Temporary ID
        itemId: item.id,
        itemTitle: item.title,
        itemDescription: item.description,
        finderId: item.userId,
        finderName: item.userName,
        finderEmail: item.userEmail,
        finderPhone: item.userPhone,
        seekerId: currentUser.id,
        seekerName: currentUser.name,
        seekerEmail: currentUser.email,
        seekerPhone: currentUser.phone,
        seekerRegNo: currentUser.regNo,
        message: claimMessage,
        status: 'pending', // pending, approved, rejected, completed
        claimedAt: new Date().toISOString(),
        finderRead: false, // Track if finder has seen the claim
        seekerRead: true
      }

      // Store claim in localStorage
      const existingClaims = JSON.parse(localStorage.getItem('claims') || '[]')
      existingClaims.push(claim)
      localStorage.setItem('claims', JSON.stringify(existingClaims))

      // Also store notification for the finder
      const notifications = JSON.parse(localStorage.getItem('notifications') || '[]')
      notifications.push({
        id: Date.now(),
        userId: item.userId,
        type: 'new_claim',
        title: 'New Claim on Your Item',
        message: `${currentUser.name} has claimed your item: ${item.title}`,
        itemId: item.id,
        claimId: claim.id,
        read: false,
        createdAt: new Date().toISOString()
      })
      localStorage.setItem('notifications', JSON.stringify(notifications))

      toast.success('Claim submitted! The finder will be notified.')
      setShowClaimForm(false)
      setClaimMessage('')
      if (onClaim) onClaim(claim)
    } catch (error) {
      toast.error('Failed to submit claim')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <h3 className="font-bold text-lg">{item.title}</h3>
      <p className="text-gray-600 mt-1">{item.description}</p>
      <div className="mt-2 text-sm text-gray-500">
        <p>Found by: {item.userName}</p>
        <p>Location: {item.location}</p>
        <p>Date: {new Date(item.foundDate).toLocaleDateString()}</p>
      </div>

      {!showClaimForm ? (
        <button
          onClick={() => setShowClaimForm(true)}
          className="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          Claim This Item
        </button>
      ) : (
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
              onClick={handleClaim}
              disabled={loading}
              className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Claim'}
            </button>
            <button
              onClick={() => setShowClaimForm(false)}
              className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}