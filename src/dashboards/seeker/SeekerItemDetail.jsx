import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Calendar, Tag, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { getItemById, getClaims, createClaim, updateItem } from '../../services/api'
import StatusBadge from '../../components/StatusBadge'

export default function SeekerItemDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [item, setItem] = useState(null)
  const [existingClaim, setExistingClaim] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    Promise.all([getItemById(id), getClaims()]).then(([itemRes, claimsRes]) => {
      setItem(itemRes.data)
      const mine = claimsRes.data.find(c => c.itemId === id && c.seekerId === user.id)
      setExistingClaim(mine || null)
    }).catch(() => navigate('/seeker'))
  }, [id])

  const submitClaim = async () => {
    if (!message.trim()) return toast.error('Please describe why this item is yours')
    setLoading(true)
    try {
      await createClaim({
        id: crypto.randomUUID(),
        itemId: id,
        seekerId: user.id,
        message: message.trim(),
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      await updateItem(id, { status: 'claimed', updatedAt: new Date().toISOString() })
      toast.success('Claim submitted! Wait for the finder to approve.')
      setShowModal(false)
      setMessage('')
      const [itemRes, claimsRes] = await Promise.all([getItemById(id), getClaims()])
      setItem(itemRes.data)
      setExistingClaim(claimsRes.data.find(c => c.itemId === id && c.seekerId === user.id) || null)
    } catch { toast.error('Failed to submit claim') }
    finally { setLoading(false) }
  }

  if (!item) return <div className="p-8 text-center text-gray-400">Loading...</div>

  const date = new Date(item.createdAt).toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div>
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-green-700 hover:text-green-900 mb-5 transition-colors">
        <ArrowLeft size={16} /> Back
      </button>

      <motion.div className="card p-6 max-w-2xl" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-start justify-between gap-4 mb-4">
          <h1 className="font-display text-2xl text-green-900">{item.title}</h1>
          <StatusBadge status={item.status} />
        </div>

        {item.image && (
          <div className="h-52 rounded-xl overflow-hidden mb-4 bg-green-50">
            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
          </div>
        )}

        <p className="text-gray-600 text-sm mb-5 leading-relaxed">{item.description}</p>

        <div className="flex flex-col gap-2 mb-6">
          <span className="flex items-center gap-2 text-sm text-gray-500"><Tag size={14} className="text-green-700" /> {item.category}</span>
          <span className="flex items-center gap-2 text-sm text-gray-500"><MapPin size={14} className="text-green-700" /> Found at: {item.location}</span>
          <span className="flex items-center gap-2 text-sm text-gray-500"><Calendar size={14} className="text-green-700" /> Reported on: {date}</span>
        </div>

        {existingClaim ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="text-sm font-medium text-green-800">You've already claimed this item</p>
            <p className="text-xs text-green-600 mt-1">Status: <span className="font-semibold capitalize">{existingClaim.status}</span></p>
          </div>
        ) : item.status === 'unclaimed' ? (
          <button onClick={() => setShowModal(true)} className="btn-primary">Claim This Item</button>
        ) : (
          <p className="text-sm text-gray-400 italic">This item has already been claimed by someone else.</p>
        )}
      </motion.div>

      {/* Claim Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div className="absolute inset-0 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowModal(false)} />
            <motion.div className="relative bg-white rounded-2xl shadow-xl p-6 w-full max-w-md z-10"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
              <h2 className="font-semibold text-gray-900 mb-1">Claim "{item.title}"</h2>
              <p className="text-xs text-gray-500 mb-4">Describe why this item belongs to you. Be specific to help the finder verify your identity.</p>
              <textarea value={message} onChange={e => setMessage(e.target.value)} className="input-field" rows={4}
                placeholder="e.g. I lost my black backpack near the library on Monday. It contains my CS textbooks and has a red keychain..." />
              <div className="flex gap-3 justify-end mt-4">
                <button onClick={() => setShowModal(false)} className="btn-outline text-sm py-2 px-4">Cancel</button>
                <button onClick={submitClaim} disabled={loading} className="btn-primary text-sm py-2 px-4 disabled:opacity-60">
                  {loading ? 'Submitting...' : 'Submit Claim'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
