import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Package, Users, ClipboardList, CalendarCheck } from 'lucide-react'
import { getItems, getUsers, getClaims, getMeetings } from '../../services/api'
import StatusBadge from '../../components/StatusBadge'

export default function AdminOverview() {
  const [data, setData] = useState({ items: [], users: [], claims: [], meetings: [] })

  useEffect(() => {
    Promise.all([getItems(), getUsers(), getClaims(), getMeetings()])
      .then(([i, u, c, m]) => setData({ items: i.data, users: u.data, claims: c.data, meetings: m.data }))
      .catch(() => {})
  }, [])

  const stats = [
    { label: 'Total Items', value: data.items.length, icon: <Package size={22} />, color: 'bg-green-100 text-green-800' },
    { label: 'Total Users', value: data.users.length, icon: <Users size={22} />, color: 'bg-blue-100 text-blue-800' },
    { label: 'Pending Claims', value: data.claims.filter(c => c.status === 'pending').length, icon: <ClipboardList size={22} />, color: 'bg-yellow-100 text-yellow-800' },
    { label: 'Scheduled Meetings', value: data.meetings.filter(m => m.status === 'scheduled').length, icon: <CalendarCheck size={22} />, color: 'bg-purple-100 text-purple-800' },
  ]

  return (
    <div>
      <h1 className="font-display text-2xl text-green-900 mb-6">Overview</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div key={i} className="card p-5" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${s.color}`}>{s.icon}</div>
            <div className="text-2xl font-bold text-gray-900">{s.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Recent Items</h2>
          <div className="space-y-3">
            {data.items.slice(-5).reverse().map(item => (
              <div key={item.id} className="flex items-center justify-between gap-2 text-sm">
                <div>
                  <span className="font-medium text-gray-800">{item.title}</span>
                  <span className="text-gray-400 ml-2 text-xs">{item.category}</span>
                </div>
                <StatusBadge status={item.status} />
              </div>
            ))}
            {data.items.length === 0 && <p className="text-sm text-gray-400">No items yet</p>}
          </div>
        </div>
        <div className="card p-5">
          <h2 className="font-semibold text-gray-900 mb-4">Recent Claims</h2>
          <div className="space-y-3">
            {data.claims.slice(-5).reverse().map(claim => {
              const item = data.items.find(i => i.id === claim.itemId)
              return (
                <div key={claim.id} className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-gray-800 truncate">{item?.title || 'Unknown item'}</span>
                  <StatusBadge status={claim.status} />
                </div>
              )
            })}
            {data.claims.length === 0 && <p className="text-sm text-gray-400">No claims yet</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
