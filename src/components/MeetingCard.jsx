import { MapPin, Clock, User } from 'lucide-react'
import StatusBadge from './StatusBadge'

export default function MeetingCard({ meeting, itemTitle, otherUserName, onReschedule, onMarkDone, onCancel }) {
  const dt = new Date(meeting.dateTime)
  const dateStr = dt.toLocaleDateString('en-KE', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
  const timeStr = dt.toLocaleTimeString('en-KE', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="card p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-gray-900 text-sm">{itemTitle}</h3>
          {otherUserName && (
            <span className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
              <User size={12} /> {otherUserName}
            </span>
          )}
        </div>
        <StatusBadge status={meeting.status} />
      </div>
      <div className="flex flex-col gap-1">
        <span className="flex items-center gap-1 text-xs text-gray-600">
          <MapPin size={12} className="text-green-700" /> {meeting.place}
        </span>
        <span className="flex items-center gap-1 text-xs text-gray-600">
          <Clock size={12} className="text-green-700" /> {dateStr} at {timeStr}
        </span>
      </div>
      {(onReschedule || onMarkDone || onCancel) && meeting.status !== 'done' && meeting.status !== 'cancelled' && (
        <div className="flex gap-2 flex-wrap">
          {onReschedule && (
            <button onClick={() => onReschedule(meeting)} className="btn-outline text-xs py-1.5 px-3">
              Reschedule
            </button>
          )}
          {onMarkDone && (
            <button onClick={() => onMarkDone(meeting)} className="btn-primary text-xs py-1.5 px-3">
              Mark Done
            </button>
          )}
          {onCancel && (
            <button onClick={() => onCancel(meeting)} className="text-red-600 border border-red-200 hover:bg-red-50 text-xs py-1.5 px-3 rounded-lg transition-colors">
              Cancel
            </button>
          )}
        </div>
      )}
    </div>
  )
}
