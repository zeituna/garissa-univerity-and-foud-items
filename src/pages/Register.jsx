import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { UserPlus } from 'lucide-react'
import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'
import { createUser } from '../services/api'

export default function Register() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({
    name: '',
    email: '',
    regNo: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'finder'
  })
  const [loading, setLoading] = useState(false)

  const handle = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const submit = async () => {
    if (!form.name.trim()) return toast.error('Please enter your full name')
    if (!form.email.trim()) return toast.error('Please enter your email')
    if (!form.regNo.trim()) return toast.error('Please enter your registration number')
    if (!form.phone.trim()) return toast.error('Please enter your phone number')
    if (!form.password) return toast.error('Please enter a password')
    if (form.password !== form.confirmPassword) return toast.error('Passwords do not match')
    
    const phoneRegex = /^07[0-9]{8}$|^01[0-9]{8}$/
    if (!phoneRegex.test(form.phone)) {
      return toast.error('Please enter a valid Kenyan phone number (e.g., 0712345678)')
    }
    
    setLoading(true)
    try {
      const userData = {
        ...form,
        isActive: true,
        role: form.role,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        lastLogin: null,
        itemsFound: 0,
        itemsClaimed: 0
      }
      
      // Store user in localStorage
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
      const userExists = existingUsers.find(u => u.email === form.email)
      if (userExists) {
        return toast.error('Email already registered')
      }
      
      userData.id = Date.now()
      existingUsers.push(userData)
      localStorage.setItem('users', JSON.stringify(existingUsers))
      
      login(userData)
      toast.success('Account created successfully!')
      navigate(userData.role === 'finder' ? '/finder' : '/seeker')
    } catch (error) {
      toast.error('Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-green-50">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          className="bg-white rounded-2xl shadow-md p-8 w-full max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="w-9 h-9 bg-green-800 rounded-lg flex items-center justify-center text-white">
              <UserPlus size={18} />
            </div>
            <h1 className="font-display text-2xl text-green-900">Create Account</h1>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input 
                name="name" 
                type="text" 
                value={form.name} 
                onChange={handle} 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="enter your full name" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input 
                name="email" 
                type="email" 
                value={form.email} 
                onChange={handle} 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="enter your email address" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Registration Number *</label>
              <input 
                name="regNo" 
                type="text" 
                value={form.regNo} 
                onChange={handle} 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="enter your registration number" 
              />
              <p className="text-xs text-gray-500 mt-1">Your student/staff ID number</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
              <input 
                name="phone" 
                type="tel" 
                value={form.phone} 
                onChange={handle} 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="0712345678" 
              />
              <p className="text-xs text-gray-500 mt-1">Kenyan phone number (e.g., 0712345678)</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">I am a *</label>
              <select 
                name="role" 
                value={form.role} 
                onChange={handle} 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="finder">Finder - I report lost items I found</option>
                <option value="seeker">Seeker - I'm looking for my lost items</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
              <input 
                name="password" 
                type="password" 
                value={form.password} 
                onChange={handle} 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Minimum 6 characters" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password *</label>
              <input 
                name="confirmPassword" 
                type="password" 
                value={form.confirmPassword} 
                onChange={handle} 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Confirm your password" 
                onKeyDown={e => e.key === 'Enter' && submit()} 
              />
            </div>
          </div>
          
          <button 
            onClick={submit} 
            disabled={loading} 
            className="w-full mt-6 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Register'}
          </button>
          
          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account? <Link to="/login" className="text-green-700 font-medium hover:underline">Login here</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}