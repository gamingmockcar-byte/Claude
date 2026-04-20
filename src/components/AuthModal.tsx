import React, { useState } from 'react'
import { X, Mail, User, Lock, Eye, EyeOff } from 'lucide-react'
import { useStore } from '../store'

export default function AuthModal() {
  const { state, closeAuth, login } = useStore()
  const [mode,      setMode]      = useState<'login' | 'signup'>(state.authMode)
  const [name,      setName]      = useState('')
  const [email,     setEmail]     = useState('')
  const [password,  setPassword]  = useState('')
  const [showPass,  setShowPass]  = useState(false)
  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState('')

  if (!state.isAuthOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (mode === 'signup' && !name.trim()) { setError('Please enter your name.'); return }
    if (!email.includes('@')) { setError('Please enter a valid email.'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return }

    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    login(email, mode === 'signup' ? name : email.split('@')[0])
  }

  const switchMode = () => {
    setMode(m => m === 'login' ? 'signup' : 'login')
    setError('')
  }

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) closeAuth() }}>
      <div
        className="bg-aura-dark border border-aura-border rounded-2xl w-full max-w-sm animate-slideUp overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-aura-border">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <div className="w-6 h-6 rounded-md bg-aura-gold flex items-center justify-center">
                <span className="font-display font-black text-aura-black text-xs">A</span>
              </div>
              <span className="font-display font-black text-white">AURA REPACKS</span>
            </div>
            <p className="text-xs text-gray-500">
              {mode === 'login' ? 'Welcome back, collector.' : 'Join the collector community.'}
            </p>
          </div>
          <button onClick={closeAuth} className="p-2 rounded-lg hover:bg-aura-card text-gray-400 hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="p-5">
          {/* Tabs */}
          <div className="flex bg-aura-black rounded-xl p-1 mb-5">
            {(['login', 'signup'] as const).map(m => (
              <button
                key={m}
                onClick={() => { setMode(m); setError('') }}
                className={`flex-1 py-2 rounded-lg text-sm font-display font-bold transition-all ${mode === m ? 'bg-aura-gold text-aura-black' : 'text-gray-400 hover:text-white'}`}
              >
                {m === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <div>
                <label className="text-xs text-gray-400 font-medium mb-1.5 block">Full Name</label>
                <div className="relative">
                  <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="John Smith"
                    className="w-full bg-aura-card border border-aura-border rounded-lg pl-9 pr-4 py-2.5 text-white text-sm focus:outline-none focus:border-aura-gold/50 focus:ring-1 focus:ring-aura-gold/20 transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-xs text-gray-400 font-medium mb-1.5 block">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="w-full bg-aura-card border border-aura-border rounded-lg pl-9 pr-4 py-2.5 text-white text-sm focus:outline-none focus:border-aura-gold/50 focus:ring-1 focus:ring-aura-gold/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-400 font-medium mb-1.5 block">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  required
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full bg-aura-card border border-aura-border rounded-lg pl-9 pr-10 py-2.5 text-white text-sm focus:outline-none focus:border-aura-gold/50 focus:ring-1 focus:ring-aura-gold/20 transition-all"
                />
                <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-3 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading
                ? <><div className="w-4 h-4 border-2 border-aura-black/30 border-t-aura-black rounded-full animate-spin" /> Processing…</>
                : mode === 'login' ? 'Sign In' : 'Create Account'
              }
            </button>
          </form>

          <p className="text-center text-xs text-gray-500 mt-4">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button onClick={switchMode} className="text-aura-gold hover:underline font-medium">
              {mode === 'login' ? 'Sign up free' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
