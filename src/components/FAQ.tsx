import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const ITEMS = [
  { q: 'What exactly is a repack drop?', a: 'A repack drop is a limited-quantity product where you buy one or more "spots." Each spot gives you one sealed repack box containing curated real sports cards. The box contents are randomly assigned from our premium inventory. You receive the physical cards shipped directly to you.' },
  { q: 'What is an Instant Reveal Board?', a: 'A Reveal Board lets you buy a single reveal for a fixed price ($5, $20, or $50). You see your card instantly via an animation. The only next step is requesting shipment. You get one guaranteed real physical sports card per purchase.' },
  { q: 'Are the cards real?', a: 'Yes. Every single product on Aura Repacks results in ownership of real physical sports cards. We source from hobby boxes and reputable dealers. We do not sell digital or virtual cards.' },
  { q: 'How does shipping work?', a: 'Orders totaling $99.99 or more ship for FREE with full tracking. Orders under $99.99 ship for a flat $5.99. Cards are carefully packaged in card sleeves, top loaders, and padded mailers. Estimated delivery: 5–10 business days after your box is opened or your reveal is processed.' },
  { q: 'What are the odds?', a: 'Every drop and reveal board displays exact odds before you purchase. We show tier percentages, expected hit rates, and specific examples of what each tier contains. Transparency is a core Aura value — no hidden odds.' },
  { q: 'Can I get a refund?', a: 'All sales are final once a spot is purchased and inventory is locked. If there is a shipping error or damaged card, contact us within 7 days of delivery and we will make it right.' },
  { q: 'Is this gambling?', a: 'No. Aura Repacks is a collectible e-commerce platform. Every purchase results in guaranteed physical ownership of real sports cards. There are no cash prizes, no monetary redemptions, and no wagering involved.' },
  { q: 'How do I request my cards be shipped?', a: 'After your reveal or once your repack box is processed, go to My Collection in your account. Each card will show a "Ship My Card" button. Enter your shipping address and we\'ll send it to you.' },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      <div className="w-full h-px bg-gradient-to-r from-transparent via-aura-border to-transparent mb-16" />

      <div className="text-center mb-10">
        <h2 className="font-display font-black text-3xl sm:text-4xl text-white mb-3">
          Frequently Asked <span className="text-gold-shimmer">Questions</span>
        </h2>
      </div>

      <div className="space-y-2">
        {ITEMS.map(({ q, a }, i) => (
          <div key={i} className="card-surface overflow-hidden">
            <button
              className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-aura-card/50 transition-colors"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="font-medium text-white text-sm sm:text-base">{q}</span>
              <ChevronDown
                size={18}
                className={`text-aura-gold shrink-0 transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}
              />
            </button>
            {open === i && (
              <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed border-t border-aura-border pt-4 animate-fadeIn">
                {a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
