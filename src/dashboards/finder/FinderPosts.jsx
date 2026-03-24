import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { PlusCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { getItems, getClaims, updateItem, deleteItem } from '../../services/api'
import StatusBadge from '../../components/StatusBadge'
import ConfirmModal from '../../components/ConfirmModal'

const CATS = ['Bags','Electronics','Books','Clothing','Documents','Other']

export default function FinderPosts() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [claims, setClaims] = useState([])
  const [editItem, setEditItem] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState({})

  const load = () => Promise.all([getItems(), getClaims()]).then(([i, c]) => {
    setItems(i.data.filter(x => x.finderId === user.id))
    setClaims(c.data)
  })
  useEffect(() => { if (!user) return; load() }, [user])

  const startEdit = item => { setEditItem(item); setForm({ title: item.title, description: item.description, category: item.category, location: item.location, image: item.image || '' }) }

  const saveEdit = async () => {
    if (!form.title?.trim()) return toast.error('Title required')
    try {
      await updateItem(editItem.id, { ...form, updatedAt: new Date().toISOString() })
      toast.success('Item updated')
      setEditItem(null)
      load()
    } catch { toast.error('Update failed') }
  }

  const confirmDelete = async () => {
    try {
      await deleteItem(deleteTarget.id)
      toast.success('Item deleted')
      setDeleteTarget(null)
      load()
    } catch { toast.error('Delete failed') }
  }

  const claimCount = id => claims.filter(c => c.itemId === id).length

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl text-green-900">My Posts</h1>
        <Link to="/finder/post" className="btn-primary flex items-center gap-2 text-sm">
          <PlusCircle size={16} /> Post New Item
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-400 mb-4">You haven't posted any found items yet.</p>
          <Link to="/finder/post" className="btn-primary inline-block">Post Your First Item</Link>
        </div>
      ) : (
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.07 } } }}>
          {items.map(item => (
            <motion.div key={item.id} className="card overflow-hidden"
              variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
              <div className="h-36 bg-green-50 flex items-center justify-center text-5xl">
                {item.image ? <img src={item.image} alt={item.title} className="w-full h-full object-cover" /> : '📦'}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-gray-900 text-sm">{item.title}</h3>
                  <StatusBadge status={item.status} />
                </div>
                <p className="text-xs text-gray-500 mb-1">{item.category} · {item.location}</p>
                <p className="text-xs text-green-700 font-medium mb-3">{claimCount(item.id)} claim(s)</p>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(item)} className="btn-outline text-xs py-1.5 px-3 flex-1">Edit</button>
                  <button onClick={() => setDeleteTarget(item)} className="text-red-600 border border-red-200 hover:bg-red-50 text-xs py-1.5 px-3 rounded-lg transition-colors">Delete</button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Edit Modal */}
      {editItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="font-semibold text-gray-900 mb-4">Edit Item</h2>
            <div className="space-y-3">
              <div><label className="label">Title</label><input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} className="input-field" /></div>
              <div><label className="label">Description</label><textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} className="input-field" rows={3} /></div>
              <div><label className="label">Category</label>
                <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))} className="input-field">
                  {CATS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div><label className="label">Location Found</label><input value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} className="input-field" /></div>
              <div><label className="label">Image URL (optional)</label><input value={form.image} onChange={e => setForm(p => ({ ...p, image: e.target.value }))} className="input-field" placeholder="https://..." /></div>
            </div>
            <div className="flex gap-3 justify-end mt-5">
              <button onClick={() => setEditItem(null)} className="btn-outline text-sm py-2 px-4">Cancel</button>
              <button onClick={saveEdit} className="btn-primary text-sm py-2 px-4">Save</button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal isOpen={!!deleteTarget} onConfirm={confirmDelete} onCancel={() => setDeleteTarget(null)}
        title="Delete Item" message={`Delete "${deleteTarget?.title}"? This cannot be undone.`} confirmLabel="Delete" danger />
    </div>
  )
}
