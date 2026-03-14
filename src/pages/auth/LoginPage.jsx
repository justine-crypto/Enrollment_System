import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.jsx'
import { Eye, EyeOff, GraduationCap, Lock, Mail, ArrowRight, BookOpen, Users, BarChart3 } from 'lucide-react'

const DEMO_USER  = { id: 1, name: 'Admin User', email: 'admin@edu.ph', role: 'Administrator' }
const DEMO_TOKEN = 'mock-jwt-token-demo'

export default function LoginPage() {
  const [email, setEmail]       = useState('admin@edu.ph')
  const [password, setPassword] = useState('password')
  const [showPw, setShowPw]     = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const { login }  = useAuth()
  const navigate   = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 900)) // simulate API call
    if (email === 'admin@edu.ph' && password === 'password') {
      login(DEMO_USER, DEMO_TOKEN)
      navigate('/dashboard')
    } else {
      setError('Invalid credentials. Try admin@edu.ph / password')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen login-bg grid-pattern flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-14 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full border border-white/5" />
        <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full border border-white/5" />
        <div className="absolute bottom-20 right-0 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(219,39,119,0.12) 0%, transparent 70%)' }} />

        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
            <GraduationCap size={20} className="text-white" />
          </div>
          <span className="font-display text-white text-xl font-semibold tracking-tight">EduEnroll</span>
        </div>

        <div className="relative z-10">
          <p className="text-primary-400 text-sm font-medium uppercase tracking-widest mb-4">
            Enrollment Management System
          </p>
          <h1 className="font-display text-white text-5xl font-bold leading-tight mb-6">
            Shape the future<br />of education.
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed max-w-md">
            A powerful platform to manage student enrollments, track academic progress, and generate insightful reports — all in one place.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              { icon: Users,    label: 'Students',   value: '248+' },
              { icon: BookOpen, label: 'Courses',     value: '32'   },
              { icon: BarChart3,label: 'Success Rate',value: '87%'  },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-2xl p-4"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <Icon size={18} className="text-primary-400 mb-2" />
                <div className="text-white font-display text-2xl font-bold">{value}</div>
                <div className="text-slate-500 text-xs mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-slate-600 text-xs relative z-10">
          © 2024 EduEnroll. Integrative Programming Project.
        </p>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-3 mb-10 justify-center">
            <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
              <GraduationCap size={20} className="text-white" />
            </div>
            <span className="font-display text-white text-xl font-semibold">EduEnroll</span>
          </div>

          <div className="rounded-3xl p-8"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)' }}>
            <h2 className="font-display text-white text-3xl font-bold mb-1">Welcome back</h2>
            <p className="text-slate-400 text-sm mb-8">Sign in to your admin account</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-2 block">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3.5 rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
                    style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
                    placeholder="admin@edu.ph"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-2 block">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full pl-10 pr-11 py-3.5 rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-primary-500 transition-all"
                    style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
                    placeholder="••••••••"
                    required
                  />
                  <button type="button" onClick={() => setShowPw(!showPw)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-xl px-4 py-3 text-sm text-red-300"
                  style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
                  {error}
                </div>
              )}

              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white transition-all duration-200 active:scale-95 mt-2"
                style={{ background: loading ? 'rgba(219,39,119,0.5)' : 'linear-gradient(135deg, #db2777, #ec4899)' }}>
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity=".3" />
                      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">Sign In <ArrowRight size={16} /></span>
                )}
              </button>
            </form>

            <div className="mt-6 rounded-xl p-4"
              style={{ background: 'rgba(219,39,119,0.08)', border: '1px solid rgba(219,39,119,0.15)' }}>
              <p className="text-slate-400 text-xs text-center">
                Demo: <span className="text-primary-400 font-mono">admin@edu.ph</span> / <span className="text-primary-400 font-mono">password</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
