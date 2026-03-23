import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import { getMeetings, getItems, getUsers, updateMeeting, createMeeting, getClaims } from '../../services/api'
import MeetingCard from '../../components/MeetingCard'
import ConfirmModal from '../../components/ConfirmModal'

export default function SeekerMeetings() {
  const { user } = useAuth()
  const [meetings, setMeetings] = useState([])
  const [approvedClaims, setApprovedClaims] = useState([])
  const [items, setItems] = useState([])
  const [users, setUsers] = useState([])
  const [cancelTarget, setCancelTarget] = useState(null)
  const [rescheduleTarget, setRescheduleTarget] = useState(null)
  const [rescheduleForm, setRescheduleForm] = useState({ place: '', dateTime: '' })
  const [proposeTarget, setProposeTarget] = useState(null)
  const [proposeForm, setProposeForm] = useState({ place: '', dateTime: '' })

  const load = () => Promise.all([getMeetings(), getItems(), getUsers(), getClaims()]).then(([m, i, u, c]) => {
    setMeetings(m.data.filter(x => x.seekerId === user.id))
    setItems(i.data); setUsers(u.data)
    const approved = c.data.filter(x => x.seekerId === user.id && x.status === 'approved')
    const meetingClaimIds = m.data.map(x => x.claimId)
    setApprovedClaims(approved.filter(x => !meetingClaimIds.includes(x.id)))
  })
  useEffect(() => { load() }, [])

  const getItemTitle = id => items.find(i => i.id === id)?.title || 'Unknown'
  const getFinderName = id => users.find(u => u.id === id)?.name || 'Unknown'

  const saveReschedule = async () => {
    if (!rescheduleForm.place.trim() || !rescheduleForm.dateTime) return toast.error('Fill in all fields')
    try {
      await updateMeeting(rescheduleTarget.id, { place: rescheduleForm.place.trim(), dateTime: new Date(rescheduleForm.dateTime).toISOString(), updatedAt: new Date().toISOString() })
      toast.success('Meeting rescheduled')
      setRescheduleTarget(null)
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

  const savePropose = async () => {
    if (!proposeForm.place.trim() || !proposeForm.dateTime) return toast.error('Fill in all fields')
    const claim = proposeTarget
    const item = items.find(i => i.id === claim.itemId)
    try {
      await createMeeting({
        id: crypto.randomUUID(),
        claimId: claim.id,
        itemId: claim.itemId,
        finderId: item?.finderId || '',
        seekerId: user.id,
        place: proposeForm.place.trim(),
        dateTime: new Date(proposeForm.dateTime).toISOString(),
        status: 'scheduled',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      toast.success('Meeting proposed!')
      setProposeTarget(null)
      load()
    } catch { toast.error('Failed to propose meeting') }
  }

  return (
    <div>
      <h1 className="font-display text-2xl text-green-900 mb-6">My Meetings</h1>

      {/* Approved claims without meetings — propose */}
      {approvedClaims.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-green-700 mb-3 uppercase tracking-wide">Approved Claims — Schedule a Meeting</h2>
          <div className="space-y-3">
            {approvedClaims.map(claim => (
              <div key={claim.id} className="card p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-gray-900 text-sm">{getItemTitle(claim.itemId)}</p>
                  <button onClick={() => { setProposeTarget(claim); setProposeForm({ place: '', dateTime: '' }) }}
                    className="btn-primary text-xs py-1.5 px-3">Propose Meeting</button>
                </div>
                <AnimatePresence>
                  {proposeTarget?.id === claim.id && (
                    <motion.div className="mt-3 space-y-2" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                      <div><label className="label">Location</label>
                        <input value={proposeForm.place} onChange={e => setProposeForm(p => ({ ...p, place: e.target.value }))} className="input-field text-sm" placeholder="e.g. Student Center" />
                      </div>
                      <div><label className="label">Date & Time</label>
                        <input type="datetime-local" value={proposeForm.dateTime} onChange={e => setProposeForm(p => ({ ...p, dateTime: e.target.value }))} className="input-field text-sm" />
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setProposeTarget(null)} className="btn-outline text-xs py-1.5 px-3">Cancel</button>
                        <button onClick={savePropose} className="btn-primary text-xs py-1.5 px-3">Confirm</button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      )}

      {meetings.length === 0 ? (
        <div className="card p-12 text-center text-gray-400">No meetings scheduled yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {meetings.map(m => (
            <div key={m.id}>
              <MeetingCard
                meeting={m}
                itemTitle={getItemTitle(m.itemId)}
                otherUserName={`Finder: ${getFinderName(m.finderId)}`}
                onReschedule={mt => { setRescheduleTarget(mt); setRescheduleForm({ place: mt.place, dateTime: mt.dateTime.slice(0, 16) }) }}
                onCancel={setCancelTarget}
              />
              <AnimatePresence>
                {rescheduleTarget?.id === m.id && (
                  <motion.div className="card p-4 mt-2" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                    <p className="text-sm font-medium mb-3">Reschedule Meeting</p>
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
        title="Cancel Meeting" message="Cancel this meeting?" confirmLabel="Cancel Meeting" danger />
    </div>
  )
}
