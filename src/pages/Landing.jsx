// src/pages/Landing.jsx
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import { 
  Shield, UserPlus, LogIn, Users, Calendar, Phone, CreditCard, 
  Package, Bell, MessageCircle, Heart, Award, Globe, MapPin, 
  Clock, CheckCircle, Mail, Facebook, Twitter, Instagram, 
  ChevronRight, Zap, Target, Eye, Sparkles, ArrowRight,
  TrendingUp, ThumbsUp, Star, Gift, Camera, Search,
  Headphones, Truck, Clock as ClockIcon, BadgeCheck,
  ArrowUpRight, Play, PlayCircle, Layers, Layout, 
  Smartphone, Cloud, Database, Lock, RefreshCw, Activity
} from 'lucide-react'

export default function Landing() {
  const { user } = useAuth()
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.8])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95])
  
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [sending, setSending] = useState(false)

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in')
        }
      })
    }, observerOptions)

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: Package,
      title: 'Smart Item Reporting',
      description: 'Quickly post found items with AI-powered categorization and location tagging',
      gradient: 'from-emerald-400 to-teal-500',
      delay: 0.1
    },
    {
      icon: Bell,
      title: 'Smart Notifications',
      description: 'AI-powered matching alerts when your lost item gets found nearby',
      gradient: 'from-blue-400 to-cyan-500',
      delay: 0.2
    },
    {
      icon: MessageCircle,
      title: 'Instant Messaging',
      description: 'Real-time encrypted chat with finders and seekers',
      gradient: 'from-purple-400 to-pink-500',
      delay: 0.3
    },
    {
      icon: Shield,
      title: 'Identity Verification',
      description: 'Multi-layer verification with registration numbers and phone validation',
      gradient: 'from-orange-400 to-red-500',
      delay: 0.4
    },
    {
      icon: CheckCircle,
      title: 'Claim Management',
      description: 'Track claims with real-time status updates and dispute resolution',
      gradient: 'from-green-400 to-emerald-500',
      delay: 0.5
    },
    {
      icon: Activity,
      title: 'Analytics Dashboard',
      description: 'View statistics, success rates, and community impact metrics',
      gradient: 'from-indigo-400 to-purple-500',
      delay: 0.6
    }
  ]

  const howItWorks = [
    {
      step: '01',
      title: 'Create Account',
      description: 'Sign up with your institution registration number',
      icon: UserPlus,
      gradient: 'from-emerald-500 to-teal-500'
    },
    {
      step: '02',
      title: 'Choose Role',
      description: 'Select as Finder (found item) or Seeker (lost item)',
      icon: Users,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      step: '03',
      title: 'Post or Search',
      description: 'Finders post items, Seekers search and claim',
      icon: Search,
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      step: '04',
      title: 'Connect & Claim',
      description: 'Chat and arrange safe item pickup',
      icon: MessageCircle,
      gradient: 'from-orange-500 to-red-500'
    }
  ]

  const stats = [
    { 
      number: '547', 
      label: 'Items Reunited', 
      icon: Heart, 
      trend: '+32%',
      color: 'from-rose-500 to-pink-500'
    },
    { 
      number: '209', 
      label: 'Active Users', 
      icon: Users, 
      trend: '+38%',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      number: '88.5%', 
      label: 'Success Rate', 
      icon: Award, 
      trend: '+8%',
      color: 'from-emerald-500 to-teal-500'
    },
    { 
      number: '234', 
      label: 'Daily Chats', 
      icon: MessageCircle, 
      trend: '+34%',
      color: 'from-purple-500 to-pink-500'
    }
  ]

  const testimonials = [
    {
      name: 'Dr. Ismail Juma',
      role: 'University Dean',
      content: 'This platform has revolutionized how our campus handles lost items. The verification system gives us complete confidence.',
      avatar: 'SK',
      rating: 5,
      institution: 'Garissa University'
    },
    {
      name: 'Abdullahi Aden',
      role: 'Tech Lead',
      content: 'The real-time chat and notification system is exceptional. Found my laptop within hours of posting.',
      avatar: 'MO',
      rating: 5,
      institution: 'Garissa University'
    },
    {
      name: 'Aden Abdi',
      role: 'Student Leader',
      content: 'Finally a reliable solution for lost items on campus. The community response has been incredible.',
      avatar: 'GW',
      rating: 5,
      institution: 'Garissa University'
    }
  ]

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      toast.error('Please fill in all fields')
      return
    }
    
    setSending(true)
    try {
      const contactMessages = JSON.parse(localStorage.getItem('contact_messages') || '[]')
      const newMessage = {
        id: Date.now(),
        ...contactForm,
        status: 'unread',
        createdAt: new Date().toISOString()
      }
      contactMessages.push(newMessage)
      localStorage.setItem('contact_messages', JSON.stringify(contactMessages))
      
      toast.success('Message sent! Our team will respond within 24 hours.')
      setContactForm({ name: '', email: '', message: '' })
    } catch (error) {
      toast.error('Failed to send message')
    } finally {
      setSending(false)
    }
  }

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar scrollToAbout={() => scrollToSection('about')} />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Animated Background */}
        <div className="absolute inset-0 w-full h-full">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1577563908411-5077b6dc7624?ixlib=rb-4.0.3')] bg-cover bg-center opacity-10"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-purple-900/80 to-slate-900/90"></div>
          
          {/* Animated Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
          
          {/* Floating Orbs */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
            animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
            animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="text-center max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.2]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Lost Something?
              <span className="block bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Found Something?
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Connect with your community through our intelligent lost and found platform. 
              AI-powered matching, real-time chat, and secure verification.
            </motion.p>
            
            {!user ? (
              <motion.div 
                className="flex gap-5 justify-center flex-wrap"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Link
                  to="/register"
                  className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-8 py-4 rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all font-semibold shadow-2xl hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <UserPlus size={20} />
                  Get Started Free
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-xl hover:bg-white/20 transition-all border border-white/20"
                >
                  <LogIn size={20} />
                  Sign In
                </Link>
                <Link
                  to="/adminlogin"
                  className="inline-flex items-center gap-2 bg-gray-800/80 backdrop-blur-md text-white px-8 py-4 rounded-xl hover:bg-gray-800 transition-all border border-gray-700"
                >
                  <Shield size={20} />
                  Admin Portal
                </Link>
              </motion.div>
            ) : (
              <motion.div 
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-2xl mx-auto border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-2xl font-bold text-white mb-4">
                  Welcome back, {user.name}!
                </h2>
                <div className="grid grid-cols-2 gap-4 text-left">
                  <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl">
                    <CreditCard className="text-emerald-400" size={20} />
                    <div>
                      <p className="text-sm text-gray-300">Registration Number</p>
                      <p className="font-medium text-white">{user.regNo || 'Not provided'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl">
                    <Phone className="text-emerald-400" size={20} />
                    <div>
                      <p className="text-sm text-gray-300">Phone Number</p>
                      <p className="font-medium text-white">{user.phone || 'Not provided'}</p>
                    </div>
                  </div>
                </div>
                <Link
                  to={user.role === 'finder' ? '/finder' : '/seeker'}
                  className="mt-4 inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-3 rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-colors font-medium"
                >
                  Go to Dashboard
                  <ChevronRight size={18} />
                </Link>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                  <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-500 mb-2">{stat.label}</div>
                  <div className="inline-flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                    <TrendingUp size={12} />
                    {stat.trend}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-4">
              <BadgeCheck size={18} />
              <span className="text-sm font-medium">About Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Revolutionizing Lost & Found
              <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                For Modern Communities
              </span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We're building the most trusted platform for reuniting lost items with their owners,
              leveraging cutting-edge technology and community collaboration.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Why Choose Our Platform?</h3>
              <div className="space-y-4">
                <div className="flex gap-4 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl">
                  <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                    <Lock size={18} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Enterprise-Grade Security</h4>
                    <p className="text-sm text-gray-600">Multi-factor verification with institutional registration numbers</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                  <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                    <Zap size={18} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">AI-Powered Matching</h4>
                    <p className="text-sm text-gray-600">Smart algorithms that automatically match lost items with found reports</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                  <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                    <RefreshCw size={18} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Real-Time Sync</h4>
                    <p className="text-sm text-gray-600">Instant updates across all devices with live notifications</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-8 shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <Target size={32} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">Our Mission</h3>
                    <p className="text-sm text-gray-500">Driving impact through technology</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed mb-6">
                  To create the world's most trusted lost and found platform, leveraging AI and community 
                  collaboration to ensure every lost item finds its way back home.
                </p>
                <div className="border-t border-gray-200 pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                      <Eye size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">Our Vision</h4>
                      <p className="text-sm text-gray-500">Zero lost items, infinite connections</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-gray-100">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-4">
              <ClockIcon size={18} />
              <span className="text-sm font-medium">Simple Process</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Get Started in 4 Easy Steps
            </h2>
            <p className="text-lg text-gray-600">Your journey to reuniting lost items starts here</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <motion.div
                key={item.step}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-center">
                  <div className={`w-24 h-24 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300 relative`}>
                    <item.icon className="w-10 h-10 text-white" />
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-sm font-bold text-emerald-600">{item.step}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/3 right-0 transform translate-x-1/2">
                    <ArrowRight className="w-6 h-6 text-gray-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-4">
              <Sparkles size={18} />
              <span className="text-sm font-medium">Features</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Powerful Features for
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent"> Everyone</span>
            </h2>
            <p className="text-lg text-gray-600">Everything you need to manage lost and found items effectively</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-emerald-200"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: feature.delay }}
              >
                <div className="p-6">
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
                <div className={`h-1 bg-gradient-to-r ${feature.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left`}></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 to-purple-900">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-4">
              <Star size={18} className="text-yellow-400" />
              <span className="text-sm font-medium">Testimonials</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Trusted by Community Leaders
            </h2>
            <p className="text-lg text-gray-300">Join thousands who have successfully reunited lost items</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                    <p className="text-xs text-emerald-600 font-medium">{testimonial.role}</p>
                    <p className="text-xs text-gray-400">{testimonial.institution}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">"{testimonial.content}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to Reunite Lost Items?
            </h2>
            <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
              Join thousands of users who are already making a difference in their communities
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-white text-emerald-600 px-8 py-4 rounded-xl hover:bg-emerald-50 transition-all font-semibold shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5"
            >
              <UserPlus size={20} />
              Get Started Now
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full mb-4">
                <Mail size={18} />
                <span className="text-sm font-medium">Contact Us</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Have Questions? We're Here to Help
              </h2>
              <p className="text-lg text-gray-600">Our support team is available 24/7 to assist you</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>
                <p className="text-emerald-100 mb-6">
                  Reach out to us through any of these channels
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl">
                    <Mail size={20} />
                    <span>support@lostandfound.com</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl">
                    <Phone size={20} />
                    <span>+254722812645</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl">
                    <MapPin size={20} />
                    <span>Garissa, Kenya</span>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <a href="#" className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors">
                    <Facebook size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors">
                    <Twitter size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors">
                    <Instagram size={18} />
                  </a>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8">
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Your Email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                  <div>
                    <textarea
                      rows="4"
                      placeholder="Your Message"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none"
                      required
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={sending}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all font-semibold shadow-lg disabled:opacity-50"
                  >
                    {sending ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                  <Package size={16} className="text-white" />
                </div>
                <h4 className="text-xl font-bold">Lost & Found</h4>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Connecting communities to reunite lost items with their owners through innovative technology.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => scrollToSection('about')} className="hover:text-emerald-400 transition-colors">About</button></li>
                <li><Link to="/login" className="hover:text-emerald-400 transition-colors">Login</Link></li>
                <li><Link to="/register" className="hover:text-emerald-400 transition-colors">Register</Link></li>
                <li><Link to="/adminlogin" className="hover:text-emerald-400 transition-colors">Admin</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">Features</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>AI-Powered Matching</li>
                <li>Real-time Chat</li>
                <li>Instant Notifications</li>
                <li>Secure Verification</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>support@lostandfound.com</li>
                <li>+254 700 123 456</li>
                <li>Garissa, Kenya</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 Lost & Found System. All rights reserved. Made with ❤️ for the community.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}