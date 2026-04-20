import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, Package } from 'lucide-react'
import type { RevealBoard } from '../types'
import { formatDollars } from '../lib/utils'

const TIER_COLORS: Record<string, string> = {
  rookie: 'text-blue-400',
  prime:  'text-orange-400',
  vault:  'text-aura-gold',
}

const TIER_BG: Record<string, string> = {
  rookie: 'bg-blue-500/10 border-blue-500/30',
  prime:  'bg-orange-500/10 border-orange-500/30',
  vault:  'bg-aura-gold/10 border-aura-gold/30',
}

interface Props { board: RevealBoard }

export default function RevealCard({ board }: Props) {
  const pct = Math.round(((board.totalReveals - board.remainingReveals) / board.totalReveals) * 100)
  const urgency = board.remainingReveals <= 20

  return (
    <div className={`card-surface overflow-hidden flex flex-col transition-all duration-300 hover:shadow-gold hover:-translate-y-0.5 border ${TIER_BG[board.tier]}`}>
      <div className="p-5 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-[10px] bg-aura-green/15 text-green-400 border border-green-500/30 rounded-full px-2 py-0.5 font-bold tracking-widest uppercase flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
                LIVE
              </span>
              {board.badge && <span className="chase-badge">{board.badge}</span>}
            </div>
            <h3 className={`font-display font-black text-xl ${TIER_COLORS[board.tier]}`}>{board.name}</h3>
          </div>
          <div className="text-right shrink-0 ml-2">
            <div className="font-display font-black text-white text-2xl">{formatDollars(board.price)}</div>
            <div className="text-[10px] text-gray-500">per reveal</div>
          </div>
        </div>

        {/* Chase card */}
        <div className="bg-aura-black/50 rounded-lg p-3 border border-aura-border mb-4">
          <div className="text-[9px] text-aura-gold font-bold tracking-widest uppercase mb-1">CHASE CARD</div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-white">{board.chaseCard.player}</div>
              <div className="text-[11px] text-gray-400">{board.chaseCard.year} {board.chaseCard.set}</div>
            </div>
            <div className="text-right">
              <div className="font-display font-black text-aura-gold text-base">
                {formatDollars(board.chaseValue)}
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="bg-aura-black/30 rounded-lg p-2.5 text-center border border-aura-border">
            <div className="font-display font-black text-white text-lg">{board.remainingReveals.toLocaleString()}</div>
            <div className="text-[9px] text-gray-500 tracking-wide">Reveals Left</div>
          </div>
          <div className="bg-aura-black/30 rounded-lg p-2.5 text-center border border-aura-border">
            <div className="font-display font-black text-aura-gold text-lg">{formatDollars(board.chaseValue)}</div>
            <div className="text-[9px] text-gray-500 tracking-wide">Chase Value</div>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-gray-400">{board.totalReveals - board.remainingReveals} revealed</span>
            <span className={urgency ? 'text-red-400 font-bold animate-pulse' : 'text-gray-400'}>
              {urgency ? `⚡ Only ${board.remainingReveals} left!` : `${board.remainingReveals} remaining`}
            </span>
          </div>
          <div className="progress-track h-1.5">
            <div className="progress-bar h-1.5" style={{ width: `${Math.max(1, pct)}%` }} />
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-400 text-xs mb-4 leading-relaxed">{board.description}</p>

        <div className="mt-auto flex gap-2">
          <Link
            to={`/reveals/${board.slug}`}
            className="btn-gold flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-display font-bold text-sm"
          >
            <Sparkles size={14} />
            Reveal Now
          </Link>
        </div>
      </div>
    </div>
  )
}
