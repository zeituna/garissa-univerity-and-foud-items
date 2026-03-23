import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { getMeetings, getItems, getUsers, updateMeeting } from '../../services/api'
import MeetingCard from '../../components/MeetingCard'
import ConfirmModal from '../../components/ConfirmModal'

export default function FinderMeetings() {
  const { user } = useAuth()
  const [meetings, setMeetings] = useState([])
  const [items, setItems] = useState([])
  const [users, setUsers] = useState([])
  const [cancelTarget, setCancelTarget] = useState(null)
  const [rescheduleTarget, setRescheduleTarget] = useState(null)
  const [rescheduleForm, setRescheduleForm] = useState({ place: '', dateTime: '' })

  const load = () => Promise.all([getMeetings(), getItems(), getUsers()]).then(([m, i, u]) => {
    setMeetings(m.data.filter(x => x.finderId === user.id))
    setItems(i.data); setUsers(u.data)
  })
  useEffect(() => { load() }, [])

  const getItemTitle = id => items.find(i => i.id === id)?.title || 'Unknown'
  const getSeekerName = id => users.find(u => u.id === id)?.name || 'Unknown'

  const startReschedule = m => {
    setRescheduleTarget(m)
    setRescheduleForm({ place: m.place, dateTime: m.dateTime.slice(0, 16) })
  }

  const saveReschedule = async () => {
    if (!rescheduleForm.place.trim() || !rescheduleForm.dateTime) return toast.error('Fill in all fields')
    try {
      await updateMeeting(rescheduleTarget.id, { place: rescheduleForm.place.trim(), dateTime: new Date(rescheduleForm.dateTime).toISOString(), updatedAt: new Date().toISOString() })
      toast.success('Meeting rescheduled')
      setRescheduleTarget(null)
      load()
    } catch { toast.error('Update failed') }
  }

  const markDone = async m => {
    try {
      await updateMeeting(m.id, { status: 'done', updatedAt: new Date().toISOString() })
      toast.success('Meeting marked as done')
      load()
    } catch { toast.error('Update failed') }
  }

  const confirmCancel = async () => {
    try {
      await updateMeeting(cancelTarget.id, { status: 'cancelled', updatedAt: new Date().toISOString() })
      toast.success('Meeting cancelled')
      setCancelTarget(null)
      load()
    } catch { toast.error('Cancel failed') }
  }

  return (
    <div>
      <h1 className="font-display text-2xl text-green-900 mb-6">My Meetings</h1>
      {meetings.length === 0 ? (
        <div className="card p-12 text-center text-gray-400">No meetings scheduled yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {meetings.map(m => (
            <div key={m.id}>
              <MeetingCard
                meeting={m}
                itemTitle={getItemTitle(m.itemId)}
                otherUserName={`Seeker: ${getSeekerName(m.seekerId)}`}
                onReschedule={startReschedule}
                onMarkDone={markDone}
                onCancel={setCancelTarget}
              />
              {/* Reschedule form inline */}
              <AnimatePresence>
                {rescheduleTarget?.id === m.id && (
                  <motion.div className="card p-4 mt-2 border-green-200"
                    initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <p className="text-sm font-medium text-gray-700 mb-3">Reschedule Meeting</p>
                    <div className="space-y-2">
                      <div><label className="label">New Location</label>
                        <input value={rescheduleForm.place} onChange={e => setRescheduleForm(p => ({ ...p, place: e.target.value }))} className="input-field text-sm" />
                      </div>
                      <div><label className="label">New Date & Time</label>
                        <input type="datetime-local" value={rescheduleForm.dateTime} onChange={e => setRescheduleForm(p => ({ ...p, dateTime: e.target.value }))} className="input-field text-sm" />
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button onClick={() => setRescheduleTarget(null)} className="btn-outline text-xs py-1.5 px-3">Cancel</button>
                      <button onClick={saveReschedule} className="btn-primary text-xs py-1.5 px-3">Save</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      )}
      <ConfirmModal isOpen={!!cancelTarget} onConfirm={confirmCancel} onCancel={() => setCancelTarget(null)}
        title="Cancel Meeting" message="Are you sure you want to cancel this meeting?" confirmLabel="Cancel Meeting" danger />
    </div>
  )
}
