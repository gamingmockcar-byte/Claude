import React, { useState, useEffect, useRef } from 'react'
import { Activity } from 'lucide-react'
import { SEED_EVENTS } from '../data/feed'
import type { LiveFeedEvent } from '../types'
import { randomAvatarColor } from '../lib/utils'

const TYPE_COLORS: Record<string, string> = {
  hit:      'text-yellow-400',
  reveal:   'text-blue-400',
  purchase: 'text-green-400',
  soldout:  'text-red-400',
  chase:    'text-aura-gold',
}

const TYPE_BG: Record<string, string> = {
  hit:      'bg-yellow-400/10 border-yellow-400/20',
  reveal:   'bg-blue-400/10  border-blue-400/20',
  purchase: 'bg-green-400/10 border-green-400/20',
  soldout:  'bg-red-400/10   border-red-400/20',
  chase:    'bg-aura-gold/10 border-aura-gold/20',
}

function EventRow({ ev, isNew }: { ev: LiveFeedEvent; isNew: boolean }) {
  return (
    <div className={`flex items-start gap-3 px-4 py-3 rounded-xl border ${TYPE_BG[ev.type]} ${isNew ? 'animate-slideUp' : ''} transition-all`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-base shrink-0 ${ev.userName ? randomAvatarColor(ev.userName) : 'bg-aura-border'}`}>
        {ev.avatar}
      </div>
      <div className="flex-1 min-w-0">
        {ev.type === 'chase' || ev.type === 'soldout' ? (
          <p className={`text-sm font-medium ${TYPE_COLORS[ev.type]}`}>{ev.message}</p>
        ) : (
          <p className="text-sm text-gray-300">
            <span className="font-bold text-white">{ev.userName}</span>
            {' '}{ev.message}{' '}
            {ev.cardName && (
              <span className={`font-bold ${TYPE_COLORS[ev.type]}`}>{ev.cardName}</span>
            )}
            {ev.value && (
              <span className="text-aura-gold font-bold"> — ${ev.value.toLocaleString()}</span>
            )}
            {ev.productName && !ev.cardName && (
              <span className="font-bold text-white"> {ev.productName}</span>
            )}
          </p>
        )}
        {ev.timeAgo && (
          <p className="text-[11px] text-gray-500 mt-0.5">{ev.timeAgo}</p>
        )}
      </div>
    </div>
  )
}

export default function LiveFeed() {
  const [events, setEvents] = useState<LiveFeedEvent[]>(SEED_EVENTS.slice(0, 8))
  const [newId, setNewId] = useState<string | null>(null)
  const seedRef = useRef(8)

  useEffect(() => {
    const id = setInterval(() => {
      const next = SEED_EVENTS[seedRef.current % SEED_EVENTS.length]
      seedRef.current++
      const ev: LiveFeedEvent = { ...next, id: `ev_${Date.now()}`, timeAgo: 'just now' }
      setNewId(ev.id)
      setEvents(prev => [ev, ...prev.slice(0, 9)])
      setTimeout(() => setNewId(null), 600)
    }, 4500)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="w-full h-px bg-gradient-to-r from-transparent via-aura-border to-transparent mb-16" />

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Activity size={16} className="text-aura-green" />
            <span className="text-xs font-bold text-aura-green tracking-widest uppercase">Live Feed</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
            What's <span className="text-gold-shimmer">Happening</span>
          </h2>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400 bg-aura-card border border-aura-border rounded-full px-4 py-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Live activity
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          { label: 'Viewers Now',     value: '247' },
          { label: 'Spots Claimed',   value: '0'   },
          { label: 'Cards Revealed',  value: '0'   },
          { label: 'Drops Live',      value: '6'   },
        ].map(({ label, value }) => (
          <div key={label} className="bg-aura-card border border-aura-border rounded-xl p-3 text-center">
            <div className="font-display font-black text-2xl text-white">{value}</div>
            <div className="text-[11px] text-gray-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Feed */}
      <div className="space-y-2">
        {events.map(ev => (
          <EventRow key={ev.id} ev={ev} isNew={ev.id === newId} />
        ))}
      </div>
    </section>
  )
}
