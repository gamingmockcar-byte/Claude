import React from 'react'
import { Sparkles } from 'lucide-react'
import { REVEAL_BOARDS } from '../data/reveals'
import RevealCard from './RevealCard'

export default function RevealSection() {
  return (
    <section id="reveals" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-aura-border to-transparent mb-16" />

      {/* Header */}
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Sparkles size={16} className="text-aura-gold" />
          <span className="text-xs font-bold text-aura-gold tracking-widest uppercase">Instant Reveals</span>
        </div>
        <h2 className="font-display font-black text-3xl sm:text-4xl text-white mb-3">
          Instant Reveal <span className="text-gold-shimmer">Boards</span>
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
          Buy one reveal. See your card instantly. Ship it to yourself.
          Guaranteed real sports card every single time. No gimmicks.
        </p>
      </div>

      {/* Boards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {REVEAL_BOARDS.map(board => (
          <RevealCard key={board.id} board={board} />
        ))}
      </div>

      {/* How it works */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { num: '01', title: 'Buy a Reveal', desc: 'Choose your board — $5, $20, or $50 per reveal.' },
          { num: '02', title: 'See Your Card', desc: 'Instant animation reveals your real card. No waiting.' },
          { num: '03', title: 'Ship to You', desc: 'Request shipment and we send the physical card to your door.' },
        ].map(({ num, title, desc }) => (
          <div key={num} className="bg-aura-card border border-aura-border rounded-xl p-5 text-center">
            <div className="text-3xl font-display font-black text-aura-gold/30 mb-2">{num}</div>
            <div className="font-display font-bold text-white mb-1">{title}</div>
            <div className="text-gray-400 text-sm">{desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
