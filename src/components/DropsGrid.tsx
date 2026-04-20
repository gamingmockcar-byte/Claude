import React from 'react'
import { Package } from 'lucide-react'
import { REPACK_DROPS } from '../data/drops'
import DropCard from './DropCard'

export default function DropsGrid() {
  const live = REPACK_DROPS.filter(d => d.isLive)

  return (
    <section id="drops" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Package size={16} className="text-aura-gold" />
            <span className="text-xs font-bold text-aura-gold tracking-widest uppercase">Active Drops</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
            Live Repack <span className="text-gold-shimmer">Drops</span>
          </h2>
          <p className="text-gray-400 mt-2 text-sm max-w-lg">
            Limited spots. Premium inventory. Transparent odds. Every box is a guaranteed collector experience.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400 shrink-0">
          <span className="w-2 h-2 rounded-full bg-aura-red animate-pulse" />
          {live.length} drops live now
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {live.map((drop, i) => (
          <DropCard key={drop.id} drop={drop} featured={drop.isFeatured} />
        ))}
      </div>

      {/* Free shipping banner */}
      <div className="mt-8 bg-aura-gold/10 border border-aura-gold/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <div className="font-display font-black text-aura-gold text-lg">🚚 FREE SHIPPING on $99.99+</div>
          <div className="text-gray-400 text-sm mt-0.5">All drops $99.99 and above ship absolutely free. Standard orders ship for $5.99.</div>
        </div>
        <a
          href="#drops"
          className="btn-gold px-6 py-2.5 rounded-xl font-display font-bold text-sm shrink-0 whitespace-nowrap"
        >
          Shop All Drops
        </a>
      </div>
    </section>
  )
}
