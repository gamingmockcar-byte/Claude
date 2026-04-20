import React from 'react'
import { Trophy } from 'lucide-react'
import { BIG_HITS } from '../data/feed'
import { sportEmoji } from '../lib/utils'

export default function BigHits() {
  return (
    <section id="hits" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="w-full h-px bg-gradient-to-r from-transparent via-aura-border to-transparent mb-16" />

      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Trophy size={16} className="text-aura-gold" />
            <span className="text-xs font-bold text-aura-gold tracking-widest uppercase">Recent Pulls</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
            Previous <span className="text-gold-shimmer">Big Hits</span>
          </h2>
          <p className="text-gray-400 mt-2 text-sm">What collectors have actually pulled from Aura Repacks.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {BIG_HITS.map(hit => (
          <div
            key={hit.id}
            className="card-surface p-4 flex flex-col gap-3 hover:shadow-gold hover:-translate-y-0.5 transition-all duration-300"
          >
            {/* Card art placeholder */}
            <div className="aspect-[2.5/3.5] rounded-lg bg-gradient-to-br from-aura-border to-aura-black flex items-center justify-center text-4xl border border-aura-border">
              {sportEmoji(hit.sport)}
            </div>

            <div>
              <div className="font-display font-black text-aura-gold text-lg">${hit.value.toLocaleString()}</div>
              <div className="font-medium text-white text-sm leading-tight">{hit.cardName}</div>
              <div className="text-gray-500 text-xs mt-1">{hit.drop}</div>
            </div>

            <div className="flex items-center justify-between border-t border-aura-border pt-2">
              <div className="text-xs text-gray-400">
                <span className="text-white font-medium">{hit.userName}</span>
              </div>
              <div className="text-[11px] text-gray-500">{hit.timeAgo}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
