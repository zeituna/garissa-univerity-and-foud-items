import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { getClaims, getItems, deleteClaim, updateItem } from '../../services/api'
import StatusBadge from '../../components/StatusBadge'
import ConfirmModal from '../../components/ConfirmModal'

export default function SeekerClaims() {
  const { user } = useAuth()
  const [claims, setClaims] = useState([])
  const [items, setItems] = useState([])
  const [cancelTarget, setCancelTarget] = useState(null)

  const load = () => Promise.all([getClaims(), getItems()]).then(([c, i]) => {
    setClaims(c.data.filter(x => x.seekerId === user.id))
    setItems(i.data)
  })
  useEffect(() => { load() }, [])

  const confirmCancel = async () => {
    try {
      await deleteClaim(cancelTarget.id)
      // Reset item status if it was this claim
      const item = items.find(i => i.id === cancelTarget.itemId)
      if (item && item.status === 'claimed') {
        await updateItem(item.id, { status: 'unclaimed', updatedAt: new Date().toISOString() })
      }
      toast.success('Claim cancelled')
      setCancelTarget(null)
      load()
    } catch { toast.error('Cancel failed') }
  }

  const getItemTitle = id => items.find(i => i.id === id)?.title || 'Unknown item'

  return (
    <div>
      <h1 className="font-display text-2xl text-green-900 mb-6">My Claims</h1>
      {claims.length === 0 ? (
        <div className="card p-12 text-center text-gray-400">You haven't claimed any items yet.</div>
      ) : (
        <motion.div className="space-y-3" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.07 } } }}>
          {claims.map(claim => (
            <motion.div key={claim.id} className="card p-4 flex items-center justify-between gap-4"
              variants={{ hidden: { opacity: 0, x: -15 }, visible: { opacity: 1, x: 0 } }}>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">{getItemTitle(claim.itemId)}</p>
                <p className="text-xs text-gray-400 mt-0.5">Claimed on {new Date(claim.createdAt).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                <p className="text-xs text-gray-500 mt-1 line-clamp-1 italic">"{claim.message}"</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <StatusBadge status={claim.status} />
                {claim.status === 'pending' && (
                  <button onClick={() => setCancelTarget(claim)} className="text-xs text-red-600 border border-red-200 hover:bg-red-50 py-1 px-2 rounded-lg transition-colors">
                    Cancel
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
      <ConfirmModal isOpen={!!cancelTarget} onConfirm={confirmCancel} onCancel={() => setCancelTarget(null)}
        title="Cancel Claim" message="Are you sure you want to cancel this claim?" confirmLabel="Cancel Claim" danger />
    </div>
  )
}
