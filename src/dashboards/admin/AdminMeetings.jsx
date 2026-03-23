import { useEffect, useState } from 'react'
import { XCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { getMeetings, getItems, getUsers, updateMeeting } from '../../services/api'
import StatusBadge from '../../components/StatusBadge'
import ConfirmModal from '../../components/ConfirmModal'

export default function AdminMeetings() {
  const [meetings, setMeetings] = useState([])
  const [items, setItems] = useState([])
  const [users, setUsers] = useState([])
  const [cancelTarget, setCancelTarget] = useState(null)

  const load = () => Promise.all([getMeetings(), getItems(), getUsers()])
    .then(([m, i, u]) => { setMeetings(m.data); setItems(i.data); setUsers(u.data) })
  useEffect(() => { load() }, [])

  const confirmCancel = async () => {
    try {
      await updateMeeting(cancelTarget.id, { status: 'cancelled', updatedAt: new Date().toISOString() })
      toast.success('Meeting cancelled')
      setCancelTarget(null)
      load()
    } catch { toast.error('Cancel failed') }
  }

  const getName = id => users.find(u => u.id === id)?.name || 'Unknown'
  const getItem = id => items.find(i => i.id === id)?.title || 'Unknown item'

  return (
    <div>
      <h1 className="font-display text-2xl text-green-900 mb-6">All Meetings</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {['Item', 'Finder', 'Seeker', 'Place', 'Date & Time', 'Status', 'Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {meetings.map(m => (
              <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-900">{getItem(m.itemId)}</td>
                <td className="px-4 py-3 text-gray-500">{getName(m.finderId)}</td>
                <td className="px-4 py-3 text-gray-500">{getName(m.seekerId)}</td>
                <td className="px-4 py-3 text-gray-500">{m.place}</td>
                <td className="px-4 py-3 text-gray-400 text-xs">{new Date(m.dateTime).toLocaleString('en-KE', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</td>
                <td className="px-4 py-3"><StatusBadge status={m.status} /></td>
                <td className="px-4 py-3">
                  {m.status === 'scheduled' && (
                    <button onClick={() => setCancelTarget(m)} className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors" title="Cancel meeting">
                      <XCircle size={16} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {meetings.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400">No meetings yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <ConfirmModal isOpen={!!cancelTarget} onConfirm={confirmCancel} onCancel={() => setCancelTarget(null)}
        title="Cancel Meeting" message="Are you sure you want to cancel this meeting?" confirmLabel="Cancel Meeting" danger />
    </div>
  )
}
