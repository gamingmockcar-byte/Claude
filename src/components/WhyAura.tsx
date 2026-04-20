import React from 'react'
import { Shield, TrendingUp, Truck, Star, Package, Eye } from 'lucide-react'

const REASONS = [
  { icon: <Eye size={22} />,        title: 'Transparent Odds',    desc: 'Every drop shows exact odds upfront. No mystery. No fine print. You know what you\'re getting.' },
  { icon: <Shield size={22} />,     title: 'Real Cards Guaranteed', desc: 'Every purchase — repack or reveal — results in you owning a real, physical sports card.' },
  { icon: <Truck size={22} />,      title: 'Free Ship $99.99+',   desc: 'All orders over $99.99 ship completely free. Tracked and insured straight to your door.' },
  { icon: <TrendingUp size={22} />, title: 'Premium Inventory',   desc: 'We source from hobby boxes, not retail. Our inventory is curated for collector-grade value.' },
  { icon: <Package size={22} />,    title: 'Limited Drops',       desc: 'Every drop is limited quantity. Scarcity means better value. No endless supply diluting your pull.' },
  { icon: <Star size={22} />,       title: 'Collector Trusted',   desc: 'Built by collectors, for collectors. We only list cards we\'d want to pull ourselves.' },
]

export default function WhyAura() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="w-full h-px bg-gradient-to-r from-transparent via-aura-border to-transparent mb-16" />

      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 mb-3 bg-aura-gold/10 border border-aura-gold/30 rounded-full px-3 py-1">
          <Star size={13} className="text-aura-gold" />
          <span className="text-xs font-bold text-aura-gold tracking-widest uppercase">Why Aura</span>
        </div>
        <h2 className="font-display font-black text-3xl sm:text-4xl text-white mb-3">
          Built for <span className="text-gold-shimmer">Collectors</span>
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto text-sm">
          We're not just another repack company. Aura is built on transparency, trust, and premium inventory that actually delivers value.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {REASONS.map(({ icon, title, desc }) => (
          <div
            key={title}
            className="card-surface p-6 flex gap-4 hover:border-aura-gold/20 hover:shadow-gold/20 hover:shadow-lg transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-aura-gold/10 border border-aura-gold/20 flex items-center justify-center text-aura-gold shrink-0">
              {icon}
            </div>
            <div>
              <h3 className="font-display font-bold text-white mb-1">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
