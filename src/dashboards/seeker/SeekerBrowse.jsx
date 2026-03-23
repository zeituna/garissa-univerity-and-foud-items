import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getItems } from '../../services/api'
import ItemCard from '../../components/ItemCard'

const CATS = ['All', 'Bags', 'Electronics', 'Books', 'Clothing', 'Documents', 'Other']

export default function SeekerBrowse() {
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')
  const navigate = useNavigate()

  useEffect(() => {
    getItems().then(r => setItems(r.data.filter(i => i.status === 'unclaimed'))).catch(() => {})
  }, [])

  const filtered = items.filter(i => {
    const matchSearch = i.title.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase())
    const matchCat = cat === 'All' || i.category === cat
    return matchSearch && matchCat
  })

  return (
    <div>
      <h1 className="font-display text-2xl text-green-900 mb-6">Browse Found Items</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search items..." className="input-field pl-8 w-56 text-sm py-2" />
        </div>
        <select value={cat} onChange={e => setCat(e.target.value)} className="input-field w-auto text-sm py-2">
          {CATS.map(c => <option key={c}>{c}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="card p-12 text-center text-gray-400">
          {search || cat !== 'All' ? 'No items match your search.' : 'No unclaimed items at the moment.'}
        </div>
      ) : (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
        >
          {filtered.map(item => (
            <motion.div key={item.id} variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}>
              <ItemCard item={item} onClaim={() => navigate(`/seeker/items/${item.id}`)} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  )
}
