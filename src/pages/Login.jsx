import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { LogIn } from 'lucide-react'
import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)

  const handle = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const submit = async () => {
    if (!form.email.trim() || !form.password) return toast.error('Please fill in all fields')
    setLoading(true)
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const user = users.find(u => u.email === form.email && u.password === form.password)
      
      if (!user) return toast.error('Invalid email or password')
      if (!user.isActive) return toast.error('Your account has been deactivated')
      
      // Update last login date
      const updatedUser = {
        ...user,
        lastLogin: new Date().toISOString()
      }
      
      // Update user in localStorage
      const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u)
      localStorage.setItem('users', JSON.stringify(updatedUsers))
      
      login(updatedUser)
      toast.success(`Welcome back, ${user.name.split(' ')[0]}!`)
      navigate(user.role === 'finder' ? '/finder' : '/seeker')
    } catch {
      toast.error('Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-green-50">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          className="bg-white rounded-2xl shadow-md p-8 w-full max-w-sm"
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="w-9 h-9 bg-green-800 rounded-lg flex items-center justify-center text-white">
              <LogIn size={18} />
            </div>
            <h1 className="font-display text-2xl text-green-900">Welcome Back</h1>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input 
                name="email" 
                type="email" 
                value={form.email} 
                onChange={handle} 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" 
                placeholder="you@student.gu.ac.ke" 
                onKeyDown={e => e.key === 'Enter' && submit()} 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input 
                name="password" 
                type="password" 
                value={form.password} 
                onChange={handle} 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" 
                placeholder="Your password" 
                onKeyDown={e => e.key === 'Enter' && submit()} 
              />
            </div>
          </div>
          
          <button 
            onClick={submit} 
            disabled={loading} 
            className="w-full mt-6 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
          
          <p className="text-center text-sm text-gray-500 mt-4">
            No account? <Link to="/register" className="text-green-700 font-medium hover:underline">Register here</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}