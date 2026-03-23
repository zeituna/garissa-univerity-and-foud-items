import { Link } from 'react-router-dom'
import { MapPin, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-lg font-bold mb-2">GU Lost &amp; Found</h3>
          <p className="text-green-200 text-sm leading-relaxed">
            Garissa University's official platform for reporting and recovering lost items on campus.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wide mb-3 text-green-300">Quick Links</h4>
          <ul className="space-y-2 text-sm text-green-200">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/seeker/browse" className="hover:text-white transition-colors">Browse Items</Link></li>
            <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
            <li><Link to="/register" className="hover:text-white transition-colors">Register</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wide mb-3 text-green-300">Contact</h4>
          <ul className="space-y-2 text-sm text-green-200">
            <li className="flex items-center gap-2"><Mail size={14} /> lostandfound@gu.ac.ke</li>
            <li className="flex items-center gap-2"><MapPin size={14} /> Garissa University, Garissa, Kenya</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-green-800 text-center py-4 text-xs text-green-400">
        © {new Date().getFullYear()} Garissa University Lost &amp; Found. All rights reserved.
      </div>
    </footer>
  )
}
