import { useEffect, useState } from 'react'
import { Pencil, Trash2, Search } from 'lucide-react'
import toast from 'react-hot-toast'
import { getItems, getUsers, updateItem, deleteItem } from '../../services/api'
import StatusBadge from '../../components/StatusBadge'
import ConfirmModal from '../../components/ConfirmModal'

const CATS = ['All', 'Bags', 'Electronics', 'Books', 'Clothing', 'Documents', 'Other']
const STATUSES = ['All', 'unclaimed', 'claimed', 'pending']

export default function AdminItems() {
  const [items, setItems] = useState([])
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [editItem, setEditItem] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [form, setForm] = useState({})

  const load = () => Promise.all([getItems(), getUsers()]).then(([i, u]) => { setItems(i.data); setUsers(u.data) })
  useEffect(() => { load() }, [])

  const filtered = items.filter(i => {
    const matchSearch = i.title.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'All' || i.status === filterStatus
    return matchSearch && matchStatus
  })

  const startEdit = (item) => { setEditItem(item); setForm({ title: item.title, category: item.category, location: item.location, status: item.status, description: item.description }) }

  const saveEdit = async () => {
    if (!form.title?.trim()) return toast.error('Title is required')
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

  const finderName = (finderId) => users.find(u => u.id === finderId)?.name || 'Unknown'

  return (
    <div>
      <h1 className="font-display text-2xl text-green-900 mb-6">All Items</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by title..." className="input-field pl-8 w-56 text-sm py-2" />
        </div>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="input-field w-auto text-sm py-2">
          {STATUSES.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {['Title', 'Category', 'Finder', 'Status', 'Date', 'Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map(item => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-900">{item.title}</td>
                <td className="px-4 py-3 text-gray-500">{item.category}</td>
                <td className="px-4 py-3 text-gray-500">{finderName(item.finderId)}</td>
                <td className="px-4 py-3"><StatusBadge status={item.status} /></td>
                <td className="px-4 py-3 text-gray-400 text-xs">{new Date(item.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(item)} className="p-1.5 text-green-700 hover:bg-green-50 rounded transition-colors"><Pencil size={15} /></button>
                    <button onClick={() => setDeleteTarget(item)} className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">No items found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
            <h2 className="font-semibold text-gray-900 mb-4">Edit Item</h2>
            <div className="space-y-3">
              <div><label className="label">Title</label><input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} className="input-field" /></div>
              <div><label className="label">Category</label>
                <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))} className="input-field">
                  {['Bags','Electronics','Books','Clothing','Documents','Other'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div><label className="label">Location</label><input value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} className="input-field" /></div>
              <div><label className="label">Status</label>
                <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))} className="input-field">
                  {['unclaimed','claimed','pending'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div><label className="label">Description</label><textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} className="input-field" rows={3} /></div>
            </div>
            <div className="flex gap-3 justify-end mt-5">
              <button onClick={() => setEditItem(null)} className="btn-outline text-sm py-2 px-4">Cancel</button>
              <button onClick={saveEdit} className="btn-primary text-sm py-2 px-4">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal isOpen={!!deleteTarget} onConfirm={confirmDelete} onCancel={() => setDeleteTarget(null)}
        title="Delete Item" message={`Are you sure you want to delete "${deleteTarget?.title}"? This cannot be undone.`} confirmLabel="Delete" danger />
    </div>
  )
}
