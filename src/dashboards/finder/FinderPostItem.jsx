import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { createItem } from '../../services/api'

const CATS = ['Bags','Electronics','Books','Clothing','Documents','Other']

export default function FinderPostItem() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', description: '', category: 'Bags', location: '', image: '' })
  const [loading, setLoading] = useState(false)

  const handle = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const submit = async () => {
    if (!form.title.trim()) return toast.error('Title is required')
    if (!form.description.trim()) return toast.error('Description is required')
    if (!form.location.trim()) return toast.error('Location is required')
    if (!user) {
      toast.error('You must be logged in to post an item.')
      return
    }

    setLoading(true)
    try {
      await createItem({
        id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        finderId: user.id,
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        location: form.location.trim(),
        image: form.image.trim(),
        status: 'unclaimed',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      toast.success('Item posted successfully!')
      navigate('/finder')
    } catch { toast.error('Failed to post item. Is the server running?') }
    finally { setLoading(false) }
  }

  return (
    <div>
      <h1 className="font-display text-2xl text-green-900 mb-6">Post a Found Item</h1>
      <motion.div className="card p-6 max-w-xl" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <div className="space-y-4">
          <div>
            <label className="label">Item Title <span className="text-red-500">*</span></label>
            <input name="title" value={form.title} onChange={handle} className="input-field" placeholder="e.g. Black Backpack" />
          </div>
          <div>
            <label className="label">Description <span className="text-red-500">*</span></label>
            <textarea name="description" value={form.description} onChange={handle} className="input-field" rows={4}
              placeholder="Describe the item in detail — color, brand, contents, any identifying marks..." />
          </div>
          <div>
            <label className="label">Category <span className="text-red-500">*</span></label>
            <select name="category" value={form.category} onChange={handle} className="input-field">
              {CATS.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Location Found <span className="text-red-500">*</span></label>
            <input name="location" value={form.location} onChange={handle} className="input-field" placeholder="e.g. Main Library, Lecture Hall B" />
          </div>
          <div>
            <label className="label">Image URL <span className="text-gray-400 font-normal">(optional)</span></label>
            <input name="image" value={form.image} onChange={handle} className="input-field" placeholder="https://example.com/photo.jpg" />
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={() => navigate('/finder')} className="btn-outline">Cancel</button>
          <button onClick={submit} disabled={loading} className="btn-primary disabled:opacity-60">
            {loading ? 'Posting...' : 'Post Item'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
