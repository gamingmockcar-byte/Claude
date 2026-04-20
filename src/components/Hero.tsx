import React from 'react'
import { Link } from 'react-router-dom'
import { Zap, Shield, TrendingUp, ChevronRight } from 'lucide-react'
import { FEATURED_DROP } from '../data/drops'
import CountdownTimer from './CountdownTimer'
import { formatDollars, spotsLeft } from '../lib/utils'

export default function Hero() {
  const drop = FEATURED_DROP
  const left = spotsLeft(drop.soldSpots, drop.totalSpots)

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient pt-20">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-aura-gold/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-aura-gold/30 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left — copy */}
          <div className="animate-in order-2 lg:order-1">
            {/* Live badge */}
            <div className="inline-flex items-center gap-2 bg-aura-red/10 border border-aura-red/30 rounded-full px-3 py-1 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-aura-red animate-pulse" />
              <span className="text-xs font-bold text-red-400 tracking-widest uppercase">Live Drop</span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-4">
              Chase<br />
              <span className="text-gold-shimmer">Greatness.</span>
            </h1>
            <p className="text-gray-300 text-lg mb-8 max-w-lg leading-relaxed">
              Premium sports card repacks with transparent odds. Real cards. Limited drops.
              Every purchase ships a guaranteed collectible to your door.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <Link
                to={`/drops/${drop.slug}`}
                className="btn-gold flex items-center gap-2 px-6 py-3 rounded-xl text-base font-display font-bold shadow-gold"
              >
                <Zap size={16} />
                Buy a Spot — {formatDollars(drop.price)}
              </Link>
              <a
                href="#reveals"
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-aura-border text-gray-300 hover:border-aura-gold/50 hover:text-white transition-all text-base font-medium"
              >
                Reveal Boards <ChevronRight size={16} />
              </a>
            </div>

            {/* Trust pills */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: <Shield size={14} />, text: 'Real Cards Guaranteed' },
                { icon: <TrendingUp size={14} />, text: 'Transparent Odds' },
                { icon: <Zap size={14} />, text: 'Free Ship $99.99+' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-xs text-gray-400 bg-aura-card border border-aura-border rounded-full px-3 py-1.5">
                  <span className="text-aura-gold">{icon}</span>
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Right — featured drop card */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end animate-in">
            <div className="w-full max-w-sm card-surface shadow-gold animate-pulseGold p-6">
              {/* Drop header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] bg-aura-red/15 text-red-400 border border-red-500/30 rounded-full px-2 py-0.5 font-bold tracking-widest uppercase flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-red-400 animate-pulse" /> LIVE
                    </span>
                    {drop.badge && (
                      <span className="chase-badge">{drop.badge}</span>
                    )}
                  </div>
                  <h3 className="font-display font-black text-white text-lg">{drop.name}</h3>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-display font-black text-aura-gold">{formatDollars(drop.price)}</div>
                  <div className="text-xs text-gray-500">per spot</div>
                </div>
              </div>

              {/* Chase cards */}
              <div className="mb-4">
                <div className="text-[10px] text-gray-500 font-bold tracking-widest uppercase mb-2">Chase Cards</div>
                <div className="space-y-2">
                  {drop.chaseCards.slice(0, 2).map(card => (
                    <div key={card.id} className="flex items-center justify-between bg-aura-black/50 rounded-lg px-3 py-2 border border-aura-border">
                      <div>
                        <div className="text-[10px] font-bold text-aura-gold tracking-wide">{card.label}</div>
                        <div className="text-sm font-medium text-white leading-tight">{card.player}</div>
                        <div className="text-[11px] text-gray-400">{card.year} {card.set}</div>
                      </div>
                      <div className="text-aura-gold font-display font-bold text-sm">{formatDollars(card.estimatedValue)}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Spots progress */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                  <span>{drop.soldSpots} spots claimed</span>
                  <span className="text-aura-gold font-bold">{left} left</span>
                </div>
                <div className="progress-track h-2">
                  <div
                    className="progress-bar h-2"
                    style={{ width: `${Math.max(2, (drop.soldSpots / drop.totalSpots) * 100)}%` }}
                  />
                </div>
                <div className="text-[10px] text-gray-500 mt-1">{drop.totalSpots} total spots</div>
              </div>

              {/* Countdown */}
              <div className="mb-4">
                <div className="text-[10px] text-gray-500 font-bold tracking-widest uppercase mb-2">Drop Ends</div>
                <CountdownTimer target={drop.endsAt} />
              </div>

              <Link
                to={`/drops/${drop.slug}`}
                className="btn-gold w-full flex items-center justify-center gap-2 py-3 rounded-xl font-display font-bold text-sm"
              >
                <Zap size={15} />
                Buy Your Spot
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
