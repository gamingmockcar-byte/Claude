import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Zap, Users, Shield, Truck, ChevronRight, TrendingUp } from 'lucide-react'
import { getDropBySlug } from '../data/drops'
import CountdownTimer from '../components/CountdownTimer'
import { useStore } from '../store'
import { formatDollars, spotsLeft, pctSold, getShipping, sportEmoji, tierColor } from '../lib/utils'
import type { CartItem } from '../types'

export default function DropDetail() {
  const { slug } = useParams<{ slug: string }>()
  const drop = slug ? getDropBySlug(slug) : undefined
  const { openCheckout, openAuth, state } = useStore()
  const [qty, setQty] = useState(1)

  if (!drop) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🃏</div>
          <h2 className="font-display font-black text-2xl text-white mb-2">Drop not found</h2>
          <Link to="/" className="text-aura-gold hover:underline">← Back to Drops</Link>
        </div>
      </div>
    )
  }

  const left     = spotsLeft(drop.soldSpots, drop.totalSpots)
  const pct      = pctSold(drop.soldSpots, drop.totalSpots)
  const subtotal = drop.price * qty
  const shipping = getShipping(subtotal)
  const total    = subtotal + shipping
  const freeShip = subtotal >= 99.99

  const handleBuy = () => {
    const item: CartItem = {
      id:        `cart_${drop.id}_${Date.now()}`,
      type:      'repack',
      productId: drop.id,
      name:      drop.name,
      price:     drop.price,
      quantity:  qty,
    }
    openCheckout(item)
  }

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Link to="/#drops" className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-6 transition-colors group">
          <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to Drops
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left — Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-[10px] bg-aura-red/15 text-red-400 border border-red-500/30 rounded-full px-2 py-0.5 font-bold tracking-widest uppercase flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-red-400 animate-pulse" /> LIVE
                </span>
                {drop.badge && <span className="chase-badge">{drop.badge}</span>}
              </div>
              <h1 className="font-display font-black text-3xl sm:text-4xl text-white mb-2">{drop.name}</h1>
              <p className="text-gray-400 leading-relaxed">{drop.description}</p>
            </div>

            {/* Spots & countdown */}
            <div className="card-surface p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <div className="text-[10px] text-gray-500 font-bold tracking-widest uppercase mb-1">Spots Remaining</div>
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-aura-gold" />
                    <span className="font-display font-black text-2xl text-white">{left}</span>
                    <span className="text-gray-500 text-sm">/ {drop.totalSpots} total</span>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 font-bold tracking-widest uppercase mb-1">Drop Ends</div>
                  <CountdownTimer target={drop.endsAt} />
                </div>
              </div>
              <div className="progress-track h-2.5">
                <div className="progress-bar h-2.5" style={{ width: `${Math.max(1, pct)}%` }} />
              </div>
              {left <= 5 && (
                <div className="mt-2 text-xs text-red-400 font-bold animate-pulse">⚡ Only {left} spots left!</div>
              )}
            </div>

            {/* Chase cards */}
            <div>
              <h2 className="font-display font-bold text-white text-lg mb-3">Chase Cards</h2>
              <div className="space-y-3">
                {drop.chaseCards.map(card => (
                  <div key={card.id} className="card-surface p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-16 rounded-lg bg-gradient-to-br from-aura-border to-aura-black flex items-center justify-center text-2xl border border-aura-border shrink-0">
                        {sportEmoji(card.sport)}
                      </div>
                      <div>
                        <div className="chase-badge mb-1">{card.label}</div>
                        <div className="font-bold text-white">{card.player}</div>
                        <div className="text-xs text-gray-400">{card.year} {card.brand} {card.set}</div>
                        {card.trending && (
                          <div className="flex items-center gap-1 text-[11px] text-orange-400 mt-0.5">
                            <TrendingUp size={10} /> Trending Now
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-display font-black text-aura-gold text-xl">{formatDollars(card.estimatedValue)}</div>
                      <div className="text-[11px] text-gray-500">est. value</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Odds breakdown */}
            <div>
              <h2 className="font-display font-bold text-white text-lg mb-3">Odds Breakdown</h2>
              <div className="card-surface p-4 space-y-3">
                {Object.entries(drop.odds).map(([tier, data]) => (
                  <div key={tier} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${tier === 'monster' ? 'bg-yellow-400' : tier === 'strong' ? 'bg-orange-400' : tier === 'decent' ? 'bg-blue-400' : 'bg-gray-400'}`} />
                      <span className="text-sm text-gray-300">{data.label}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-gray-500">{data.count} cards</span>
                      <span className={`font-display font-bold text-sm ${tier === 'monster' ? 'text-yellow-400' : tier === 'strong' ? 'text-orange-400' : tier === 'decent' ? 'text-blue-400' : 'text-gray-400'}`}>
                        {data.odds}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Example cards */}
            <div>
              <h2 className="font-display font-bold text-white text-lg mb-3">Example Cards in This Drop</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {drop.exampleCards.map(card => (
                  <div key={card.id} className="card-surface p-3 flex items-center gap-3">
                    <div className="w-10 h-14 rounded-md bg-gradient-to-br from-aura-border to-aura-black flex items-center justify-center text-xl border border-aura-border shrink-0">
                      {sportEmoji(card.sport)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-white text-sm truncate">{card.player}</div>
                      <div className="text-[11px] text-gray-400 truncate">{card.year} {card.set}</div>
                    </div>
                    <div className={`font-bold text-sm shrink-0 ${tierColor(card.tier)}`}>
                      {formatDollars(card.estimatedValue)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Buy panel (sticky) */}
          <div className="lg:col-span-1">
            <div className="card-surface p-5 sticky top-24 animate-pulseGold">
              <div className="text-center mb-5">
                <div className="font-display font-black text-4xl text-aura-gold">{formatDollars(drop.price)}</div>
                <div className="text-gray-500 text-sm mt-0.5">per spot</div>
              </div>

              {/* Quantity selector */}
              <div className="mb-4">
                <label className="text-xs text-gray-400 font-medium mb-2 block">Spots to Buy</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQty(q => Math.max(1, q - 1))}
                    className="w-10 h-10 rounded-lg bg-aura-card border border-aura-border text-white font-bold hover:border-aura-gold/50 transition-all"
                  >
                    −
                  </button>
                  <div className="flex-1 text-center font-display font-black text-2xl text-white">{qty}</div>
                  <button
                    onClick={() => setQty(q => Math.min(left, q + 1))}
                    className="w-10 h-10 rounded-lg bg-aura-card border border-aura-border text-white font-bold hover:border-aura-gold/50 transition-all"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price breakdown */}
              <div className="bg-aura-black/50 rounded-xl p-3 mb-4 space-y-1.5 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>{qty} spot{qty > 1 ? 's' : ''} × {formatDollars(drop.price)}</span>
                  <span>{formatDollars(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span className="flex items-center gap-1"><Truck size={12} /> Shipping</span>
                  <span className={freeShip ? 'text-aura-green font-bold' : ''}>{freeShip ? 'FREE' : formatDollars(shipping)}</span>
                </div>
                {!freeShip && (
                  <div className="text-[11px] text-gray-500 mt-1">
                    Add {formatDollars(99.99 - subtotal)} more for free shipping
                  </div>
                )}
                {freeShip && (
                  <div className="text-[11px] text-aura-green">🚚 Free shipping unlocked!</div>
                )}
                <div className="border-t border-aura-border pt-1.5 flex justify-between font-bold text-white">
                  <span>Total</span>
                  <span className="text-aura-gold">{formatDollars(total)}</span>
                </div>
              </div>

              <button
                onClick={handleBuy}
                disabled={left === 0}
                className="btn-gold w-full py-4 rounded-xl font-display font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed mb-3"
              >
                <Zap size={18} />
                {left === 0 ? 'Sold Out' : `Buy ${qty} Spot${qty > 1 ? 's' : ''}`}
              </button>

              <div className="flex items-center justify-center gap-3 text-[11px] text-gray-500 mb-4">
                <span className="flex items-center gap-1"><Shield size={11} /> Secure</span>
                <span>•</span>
                <span>Apple Pay</span>
                <span>•</span>
                <span>Google Pay</span>
              </div>

              {/* Trust items */}
              <div className="space-y-2 border-t border-aura-border pt-4">
                {[
                  'Real physical cards guaranteed',
                  'Transparent odds shown upfront',
                  freeShip ? '🚚 FREE shipping on this order!' : 'Ships in 5–10 business days',
                ].map(t => (
                  <div key={t} className="flex items-center gap-2 text-xs text-gray-400">
                    <span className="text-aura-green">✓</span>
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
