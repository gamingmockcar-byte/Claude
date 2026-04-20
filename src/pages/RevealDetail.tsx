import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Sparkles, Shield, Package, TrendingUp } from 'lucide-react'
import { getBoardBySlug } from '../data/reveals'
import RevealAnimation from '../components/RevealAnimation'
import { useStore } from '../store'
import { formatDollars, sportEmoji, tierColor } from '../lib/utils'
import type { Card } from '../types'

export default function RevealDetail() {
  const { slug } = useParams<{ slug: string }>()
  const board = slug ? getBoardBySlug(slug) : undefined
  const { state, openCheckout, openAuth } = useStore()
  const [showReveal, setShowReveal] = useState(false)

  if (!board) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🃏</div>
          <h2 className="font-display font-black text-2xl text-white mb-2">Board not found</h2>
          <Link to="/#reveals" className="text-aura-gold hover:underline">← Back to Reveals</Link>
        </div>
      </div>
    )
  }

  const handleReveal = () => {
    if (!state.user) { openAuth('login'); return }
    openCheckout({
      id:        `cart_${board.id}_${Date.now()}`,
      type:      'reveal',
      productId: board.id,
      name:      board.name,
      price:     board.price,
      quantity:  1,
    })
    setShowReveal(true)
  }

  const sampleCards = board.inventory.slice(0, 6)

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/#reveals" className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-6 transition-colors group">
          <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to Reveals
        </Link>

        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-[10px] bg-aura-green/15 text-green-400 border border-green-500/30 rounded-full px-2 py-0.5 font-bold tracking-widest uppercase flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse" /> LIVE BOARD
            </span>
            {board.badge && <span className="chase-badge">{board.badge}</span>}
          </div>
          <h1 className="font-display font-black text-4xl text-white mb-2">{board.name}</h1>
          <p className="text-gray-400 max-w-lg mx-auto">{board.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          {/* Chase card */}
          <div className="card-surface p-6 text-center animate-pulseGold">
            <div className="text-[10px] text-aura-gold font-bold tracking-widest uppercase mb-4">CHASE CARD</div>
            <div className="w-32 aspect-[2.5/3.5] rounded-xl bg-gradient-to-br from-aura-border to-aura-black flex flex-col items-center justify-center mx-auto mb-4 border-2 border-aura-gold/40 shadow-gold">
              <div className="text-4xl mb-2">{sportEmoji(board.chaseCard.sport)}</div>
              <div className="text-xs font-bold text-white text-center px-2 leading-tight">{board.chaseCard.player}</div>
            </div>
            <div className="font-display font-black text-3xl text-aura-gold mb-1">{formatDollars(board.chaseValue)}</div>
            <div className="font-medium text-white mb-0.5">{board.chaseCard.player}</div>
            <div className="text-sm text-gray-400">{board.chaseCard.year} {board.chaseCard.set}</div>
            {board.chaseCard.trending && (
              <div className="flex items-center justify-center gap-1 text-xs text-orange-400 mt-2">
                <TrendingUp size={12} /> Trending Now
              </div>
            )}
          </div>

          {/* Stats & CTA */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Price', value: formatDollars(board.price) },
                { label: 'Chase Value', value: formatDollars(board.chaseValue) },
                { label: 'Reveals Left', value: board.remainingReveals.toLocaleString() },
                { label: 'Total Reveals', value: board.totalReveals.toLocaleString() },
              ].map(({ label, value }) => (
                <div key={label} className="card-surface p-3 text-center">
                  <div className="font-display font-black text-xl text-white">{value}</div>
                  <div className="text-[11px] text-gray-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>

            {/* Odds */}
            <div className="card-surface p-4">
              <div className="text-[10px] text-gray-500 font-bold tracking-widest uppercase mb-3">Reveal Odds</div>
              <div className="space-y-2 text-sm">
                {[
                  { label: 'Monster Hit',   pct: '1%',  color: 'text-yellow-400', bar: 'bg-yellow-400' },
                  { label: 'Strong Hit',    pct: '5%',  color: 'text-orange-400', bar: 'bg-orange-400' },
                  { label: 'Decent Pull',   pct: '14%', color: 'text-blue-400',   bar: 'bg-blue-400'   },
                  { label: 'Base Card',     pct: '80%', color: 'text-gray-400',   bar: 'bg-gray-400'   },
                ].map(({ label, pct, color, bar }) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="text-gray-400 w-24 shrink-0">{label}</span>
                    <div className="flex-1 progress-track h-1.5">
                      <div className={`h-1.5 rounded-full ${bar}`} style={{ width: pct }} />
                    </div>
                    <span className={`font-bold text-xs w-8 text-right ${color}`}>{pct}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleReveal}
              className="btn-gold w-full py-4 rounded-xl font-display font-black text-lg flex items-center justify-center gap-2"
            >
              <Sparkles size={18} />
              Reveal Now — {formatDollars(board.price)}
            </button>

            <div className="flex items-center gap-4 justify-center text-xs text-gray-500">
              <span className="flex items-center gap-1"><Shield size={11} /> Real card guaranteed</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Package size={11} /> Ships to you</span>
            </div>
          </div>
        </div>

        {/* Sample inventory */}
        <div>
          <h2 className="font-display font-bold text-white text-lg mb-4">Example Cards in This Board</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {sampleCards.map((card, i) => (
              <div key={`${card.id}-${i}`} className="card-surface p-3 flex items-center gap-3">
                <div className="w-9 h-12 rounded-md bg-gradient-to-br from-aura-border to-aura-black flex items-center justify-center text-lg border border-aura-border shrink-0">
                  {sportEmoji(card.sport)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white leading-tight truncate">{card.player}</div>
                  <div className="text-[11px] text-gray-500 truncate">{card.year}</div>
                  <div className={`text-xs font-bold mt-0.5 ${tierColor(card.tier)}`}>{formatDollars(card.estimatedValue)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reveal modal */}
      {showReveal && (
        <RevealAnimation
          board={board}
          onClose={() => setShowReveal(false)}
        />
      )}
    </div>
  )
}
