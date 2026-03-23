import { useEffect, useState } from 'react'
import { Trash2, ToggleLeft, ToggleRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { getUsers, updateUser, deleteUser } from '../../services/api'
import ConfirmModal from '../../components/ConfirmModal'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [deleteTarget, setDeleteTarget] = useState(null)

  const load = () => getUsers().then(r => setUsers(r.data))
  useEffect(() => { load() }, [])

  const toggleActive = async (user) => {
    try {
      await updateUser(user.id, { isActive: !user.isActive })
      toast.success(`User ${user.isActive ? 'deactivated' : 'activated'}`)
      load()
    } catch { toast.error('Update failed') }
  }

  const confirmDelete = async () => {
    try {
      await deleteUser(deleteTarget.id)
      toast.success('User deleted')
      setDeleteTarget(null)
      load()
    } catch { toast.error('Delete failed') }
  }

  return (
    <div>
      <h1 className="font-display text-2xl text-green-900 mb-6">All Users</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {['Name', 'Email', 'Role', 'Joined', 'Status', 'Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map(user => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-900">{user.name}</td>
                <td className="px-4 py-3 text-gray-500">{user.email}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${user.role === 'finder' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-400 text-xs">{new Date(user.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${user.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => toggleActive(user)} className="p-1.5 hover:bg-gray-100 rounded transition-colors" title={user.isActive ? 'Deactivate' : 'Activate'}>
                      {user.isActive ? <ToggleRight size={18} className="text-green-600" /> : <ToggleLeft size={18} className="text-gray-400" />}
                    </button>
                    <button onClick={() => setDeleteTarget(user)} className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">No users found</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <ConfirmModal isOpen={!!deleteTarget} onConfirm={confirmDelete} onCancel={() => setDeleteTarget(null)}
        title="Delete User" message={`Delete user "${deleteTarget?.name}"? All their data will be lost.`} confirmLabel="Delete" danger />
    </div>
  )
}
