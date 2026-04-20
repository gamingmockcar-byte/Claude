import React, { useState } from 'react'
import { BarChart2, Package, Sparkles, Truck, Users, Settings, Eye, EyeOff, Lock } from 'lucide-react'
import { REPACK_DROPS } from '../data/drops'
import { REVEAL_BOARDS } from '../data/reveals'
import { formatDollars } from '../lib/utils'

const ADMIN_PASS = 'aura2025'

type Tab = 'drops' | 'reveals' | 'orders' | 'shipping' | 'analytics'

export default function Admin() {
  const [authed,   setAuthed]   = useState(false)
  const [pass,     setPass]     = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error,    setError]    = useState('')
  const [tab,      setTab]      = useState<Tab>('drops')

  const login = (e: React.FormEvent) => {
    e.preventDefault()
    if (pass === ADMIN_PASS) { setAuthed(true); setError('') }
    else setError('Incorrect password.')
  }

  if (!authed) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center px-4">
        <div className="card-surface w-full max-w-sm p-6 text-center">
          <Lock size={32} className="text-aura-gold mx-auto mb-4" />
          <h2 className="font-display font-black text-xl text-white mb-1">Admin Access</h2>
          <p className="text-gray-500 text-sm mb-5">Aura Repacks Admin Dashboard</p>
          <form onSubmit={login} className="space-y-3 text-left">
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={pass}
                onChange={e => setPass(e.target.value)}
                placeholder="Admin password"
                className="w-full bg-aura-black border border-aura-border rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-aura-gold/50 pr-10 transition-all"
              />
              <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {error && <p className="text-red-400 text-xs">{error}</p>}
            <button type="submit" className="btn-gold w-full py-3 rounded-lg font-display font-bold text-sm">
              Sign In
            </button>
          </form>
          <p className="text-[11px] text-gray-600 mt-4">Demo password: aura2025</p>
        </div>
      </div>
    )
  }

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'analytics', label: 'Analytics',  icon: <BarChart2 size={16} /> },
    { id: 'drops',     label: 'Drops',      icon: <Package size={16} /> },
    { id: 'reveals',   label: 'Reveals',    icon: <Sparkles size={16} /> },
    { id: 'orders',    label: 'Orders',     icon: <Users size={16} /> },
    { id: 'shipping',  label: 'Shipping',   icon: <Truck size={16} /> },
  ]

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display font-black text-3xl text-white">Admin Dashboard</h1>
            <p className="text-gray-400 text-sm mt-0.5">Aura Repacks · Management Panel</p>
          </div>
          <button onClick={() => setAuthed(false)} className="text-xs text-gray-400 hover:text-red-400 transition-colors flex items-center gap-1">
            <Lock size={13} /> Lock
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-aura-card border border-aura-border rounded-xl p-1 mb-6 overflow-x-auto">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                tab === t.id ? 'bg-aura-gold text-aura-black font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        {/* ── ANALYTICS ─────────────────────────────────────────────────── */}
        {tab === 'analytics' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Total Revenue',      value: '$0',   sub: 'All time' },
                { label: 'Active Drops',        value: '6',    sub: 'Live now' },
                { label: 'Reveal Boards Live',  value: '3',    sub: 'Active' },
                { label: 'Total Spots Sold',    value: '0',    sub: 'Fresh start' },
              ].map(({ label, value, sub }) => (
                <div key={label} className="card-surface p-4 text-center">
                  <div className="font-display font-black text-2xl text-aura-gold">{value}</div>
                  <div className="text-sm text-white mt-0.5">{label}</div>
                  <div className="text-[11px] text-gray-500">{sub}</div>
                </div>
              ))}
            </div>
            <div className="card-surface p-6 text-center text-gray-500">
              <BarChart2 size={32} className="mx-auto mb-3 text-gray-600" />
              <p className="text-sm">Analytics charts will appear here once orders come in.</p>
            </div>
          </div>
        )}

        {/* ── DROPS ─────────────────────────────────────────────────────── */}
        {tab === 'drops' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-white text-lg">Repack Drops</h2>
              <button className="btn-gold px-4 py-2 rounded-lg font-bold text-sm">+ New Drop</button>
            </div>
            <div className="card-surface divide-y divide-aura-border">
              {REPACK_DROPS.map(drop => (
                <div key={drop.id} className="p-4 flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-white truncate">{drop.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {formatDollars(drop.price)} · {drop.soldSpots}/{drop.totalSpots} spots · Ends {drop.endsAt.toLocaleDateString()}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${drop.isLive ? 'text-green-400 bg-green-400/10 border-green-400/20' : 'text-gray-400 bg-gray-400/10 border-gray-400/20'}`}>
                      {drop.isLive ? 'Live' : 'Paused'}
                    </span>
                    <button className="text-xs text-gray-400 hover:text-white px-2 py-1 rounded border border-aura-border hover:border-aura-gold/30 transition-all">Edit</button>
                    <button className="text-xs text-red-400 hover:text-red-300 px-2 py-1 rounded border border-red-400/20 hover:border-red-400/40 transition-all">Pause</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── REVEALS ───────────────────────────────────────────────────── */}
        {tab === 'reveals' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-white text-lg">Reveal Boards</h2>
              <button className="btn-gold px-4 py-2 rounded-lg font-bold text-sm">+ New Board</button>
            </div>
            <div className="card-surface divide-y divide-aura-border">
              {REVEAL_BOARDS.map(board => (
                <div key={board.id} className="p-4 flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-white truncate">{board.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {formatDollars(board.price)} · {board.remainingReveals}/{board.totalReveals} remaining
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs px-2 py-0.5 rounded-full border font-medium text-green-400 bg-green-400/10 border-green-400/20">Live</span>
                    <button className="text-xs text-gray-400 hover:text-white px-2 py-1 rounded border border-aura-border hover:border-aura-gold/30 transition-all">Edit</button>
                    <button className="text-xs text-orange-400 hover:text-orange-300 px-2 py-1 rounded border border-orange-400/20 hover:border-orange-400/40 transition-all">Reset</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── ORDERS ────────────────────────────────────────────────────── */}
        {tab === 'orders' && (
          <div>
            <h2 className="font-display font-bold text-white text-lg mb-4">Orders</h2>
            <div className="card-surface p-12 text-center text-gray-500">
              <Users size={32} className="mx-auto mb-3 text-gray-600" />
              <p className="text-sm">No orders yet. Orders will appear here once customers purchase.</p>
            </div>
          </div>
        )}

        {/* ── SHIPPING ──────────────────────────────────────────────────── */}
        {tab === 'shipping' && (
          <div>
            <h2 className="font-display font-bold text-white text-lg mb-4">Shipping Queue</h2>
            <div className="card-surface p-12 text-center text-gray-500">
              <Truck size={32} className="mx-auto mb-3 text-gray-600" />
              <p className="text-sm">No pending shipments. Ship requests will appear here.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
