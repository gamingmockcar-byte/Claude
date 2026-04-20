import React from 'react'
import { Link } from 'react-router-dom'
import { Zap, Users } from 'lucide-react'
import type { RepackDrop } from '../types'
import CountdownTimer from './CountdownTimer'
import { formatDollars, spotsLeft, pctSold, dropTierColor } from '../lib/utils'

interface Props {
  drop: RepackDrop
  featured?: boolean
}

const TIER_LABELS: Record<string, string> = {
  entry:   'ENTRY',
  value:   'VALUE',
  mid:     'MID-TIER',
  premium: 'PREMIUM',
  elite:   'ELITE',
  ultra:   'ULTRA',
}

export default function DropCard({ drop, featured }: Props) {
  const left = spotsLeft(drop.soldSpots, drop.totalSpots)
  const pct  = pctSold(drop.soldSpots, drop.totalSpots)
  const urgency = left <= 5

  return (
    <div className={`card-surface overflow-hidden flex flex-col transition-all duration-300 hover:shadow-gold hover:-translate-y-0.5 ${featured ? 'ring-1 ring-aura-gold/40' : ''}`}>
      {/* Top tier bar */}
      <div className={`h-0.5 w-full ${featured ? 'bg-gold-gradient' : 'bg-gradient-to-r from-aura-border to-aura-muted'}`} />

      <div className="p-5 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-[10px] bg-aura-red/15 text-red-400 border border-red-500/30 rounded-full px-2 py-0.5 font-bold tracking-widest uppercase flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-red-400 animate-pulse" />
                LIVE
              </span>
              <span className={`text-[10px] font-bold tracking-widest uppercase ${dropTierColor(drop.tier)}`}>
                {TIER_LABELS[drop.tier]}
              </span>
              {drop.badge && <span className="chase-badge">{drop.badge}</span>}
            </div>
            <h3 className="font-display font-black text-white text-base leading-tight">{drop.name}</h3>
          </div>
          <div className="text-right shrink-0 ml-2">
            <div className="font-display font-black text-aura-gold text-xl">{formatDollars(drop.price)}</div>
            <div className="text-[10px] text-gray-500">per spot</div>
          </div>
        </div>

        {/* Chase card */}
        {drop.chaseCards[0] && (
          <div className="bg-aura-black/50 rounded-lg p-3 border border-aura-border mb-4">
            <div className="text-[9px] text-aura-gold font-bold tracking-widest uppercase mb-1">{drop.chaseCards[0].label}</div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-white">{drop.chaseCards[0].player}</div>
                <div className="text-[11px] text-gray-400">{drop.chaseCards[0].year} {drop.chaseCards[0].set}</div>
              </div>
              <div className="font-display font-black text-aura-gold text-base">
                {formatDollars(drop.chaseCards[0].estimatedValue)}
              </div>
            </div>
          </div>
        )}

        {/* Odds preview */}
        <div className="grid grid-cols-2 gap-1.5 mb-4 text-[11px]">
          <div className="bg-yellow-500/8 border border-yellow-500/20 rounded-lg p-2 text-center">
            <div className="text-yellow-400 font-bold">{drop.odds.monster.odds}</div>
            <div className="text-gray-500 text-[9px]">Monster Hit</div>
          </div>
          <div className="bg-orange-500/8 border border-orange-500/20 rounded-lg p-2 text-center">
            <div className="text-orange-400 font-bold">{drop.odds.strong.odds}</div>
            <div className="text-gray-500 text-[9px]">Strong Hit</div>
          </div>
        </div>

        {/* Spots progress */}
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="flex items-center gap-1 text-gray-400">
              <Users size={11} />
              {drop.soldSpots} claimed
            </span>
            <span className={urgency ? 'text-red-400 font-bold animate-pulse' : 'text-aura-gold font-bold'}>
              {urgency ? `⚡ Only ${left} left!` : `${left} spots left`}
            </span>
          </div>
          <div className="progress-track h-1.5">
            <div className="progress-bar h-1.5" style={{ width: `${Math.max(1, pct)}%` }} />
          </div>
        </div>

        {/* Countdown */}
        <div className="mb-4">
          <div className="text-[9px] text-gray-500 font-bold tracking-widest uppercase mb-1.5">ENDS IN</div>
          <CountdownTimer target={drop.endsAt} compact />
        </div>

        <div className="mt-auto">
          <Link
            to={`/drops/${drop.slug}`}
            className="btn-gold w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-display font-bold text-sm"
          >
            <Zap size={14} />
            View Drop
          </Link>
        </div>
      </div>
    </div>
  )
}
