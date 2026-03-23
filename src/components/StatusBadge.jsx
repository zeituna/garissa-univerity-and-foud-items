export default function StatusBadge({ status }) {
  const styles = {
    unclaimed: 'bg-green-100 text-green-800',
    claimed:   'bg-gray-100 text-gray-700',
    pending:   'bg-yellow-100 text-yellow-800',
    approved:  'bg-green-700 text-white',
    rejected:  'bg-red-100 text-red-700',
    scheduled: 'bg-blue-100 text-blue-800',
    done:      'bg-gray-200 text-gray-600',
    cancelled: 'bg-red-100 text-red-700',
  }
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${styles[status] || 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  )
}
