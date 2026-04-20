import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Package, X } from 'lucide-react'
import type { Card, RevealBoard } from '../types'
import { drawCard } from '../data/reveals'
import { formatDollars, sportEmoji, tierColor, tierBg } from '../lib/utils'
import { useStore } from '../store'
import type { PurchasedCard } from '../types'

type Phase = 'idle' | 'loading' | 'revealing' | 'revealed'

interface Props {
  board: RevealBoard
  onClose: () => void
  onComplete?: (card: Card) => void
}

const TIER_GLOWS: Record<string, string> = {
  monster: 'shadow-[0_0_60px_rgba(234,179,8,0.5)]  border-yellow-400',
  strong:  'shadow-[0_0_40px_rgba(251,146,60,0.4)]  border-orange-400',
  decent:  'shadow-[0_0_30px_rgba(96,165,250,0.3)]   border-blue-400',
  base:    'shadow-[0_0_20px_rgba(156,163,175,0.2)]  border-gray-400',
}

export default function RevealAnimation({ board, onClose, onComplete }: Props) {
  const [phase,  setPhase]  = useState<Phase>('idle')
  const [card,   setCard]   = useState<Card | null>(null)
  const { state, dispatch, openAuth } = useStore()

  const startReveal = () => {
    if (!state.user) { openAuth('login'); return }
    setPhase('loading')
    setTimeout(() => {
      const drawn = drawCard(board)
      setCard(drawn)
      setPhase('revealing')
      setTimeout(() => {
        setPhase('revealed')
        if (drawn) {
          const pc: PurchasedCard = {
            ...drawn,
            purchaseId:     `rev_${Date.now()}`,
            purchasedAt:    new Date(),
            boardId:        board.id,
            shipmentStatus: 'pending',
          }
          dispatch({ type: 'ADD_CARD', payload: pc })
          onComplete?.(drawn)
        }
      }, 1200)
    }, 1800)
  }

  const requestShip = () => {
    if (card && state.user) {
      const pc = state.user.collection.find(c => c.boardId === board.id)
      if (pc) dispatch({ type: 'REQUEST_SHIP', payload: pc.purchaseId })
    }
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget && phase !== 'loading') onClose() }}>
      <div className="bg-aura-dark border border-aura-border rounded-2xl w-full max-w-sm p-6 animate-slideUp relative overflow-hidden" onClick={e => e.stopPropagation()}>

        {/* Close */}
        {phase !== 'loading' && (
          <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-lg hover:bg-aura-card text-gray-400 hover:text-white transition-colors z-10">
            <X size={18} />
          </button>
        )}

        <AnimatePresence mode="wait">

          {/* ── IDLE ─────────────────────────────────────────────────────── */}
          {phase === 'idle' && (
            <motion.div key="idle" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="text-center">
              <div className="text-6xl mb-4">🃏</div>
              <h3 className="font-display font-black text-2xl text-white mb-2">{board.name}</h3>
              <p className="text-gray-400 text-sm mb-1">Chase: <span className="text-aura-gold font-bold">{board.chaseCard.player}</span></p>
              <p className="text-gray-500 text-xs mb-6">
                {board.remainingReveals.toLocaleString()} reveals remaining · {formatDollars(board.price)} per reveal
              </p>
              <div className="reveal-card w-40 mx-auto mb-6 border-aura-border" onClick={startReveal}>
                <div className="text-5xl mb-2">?</div>
                <div className="text-xs text-gray-500 font-medium">Tap to Reveal</div>
              </div>
              <button onClick={startReveal} className="btn-gold w-full py-3 rounded-xl font-display font-bold flex items-center justify-center gap-2">
                <Sparkles size={16} />
                Reveal My Card — {formatDollars(board.price)}
              </button>
              <p className="text-[11px] text-gray-600 mt-3">Guaranteed real sports card. Ships to you after reveal.</p>
            </motion.div>
          )}

          {/* ── LOADING ──────────────────────────────────────────────────── */}
          {phase === 'loading' && (
            <motion.div key="loading" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="text-center py-8">
              <motion.div
                className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-aura-gold/10 border-2 border-aura-gold/30 flex items-center justify-center text-4xl"
                animate={{ rotateY: [0, 180, 360] }}
                transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
              >
                🃏
              </motion.div>
              <div className="font-display font-bold text-white text-lg mb-2">Searching Inventory…</div>
              <div className="text-gray-400 text-sm">Finding your card from our premium collection</div>
              <div className="flex justify-center gap-1.5 mt-4">
                {[0,1,2].map(i => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-aura-gold"
                    animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* ── REVEALING ────────────────────────────────────────────────── */}
          {phase === 'revealing' && card && (
            <motion.div
              key="revealing"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <div className="text-sm font-bold text-aura-gold tracking-widest uppercase mb-4 animate-pulse">REVEALING…</div>
              <motion.div
                className={`aspect-[2.5/3.5] rounded-2xl border-2 flex flex-col items-center justify-center mx-auto w-44 ${TIER_GLOWS[card.tier]}`}
                style={{ background: 'linear-gradient(145deg, #1e1e1e, #0a0a0a)' }}
                animate={{ rotateY: [0, 90] }}
                transition={{ duration: 0.6, ease: 'easeIn' }}
              >
                <div className="text-5xl mb-3">{sportEmoji(card.sport)}</div>
                <div className="text-xs text-gray-500">Revealing…</div>
              </motion.div>
            </motion.div>
          )}

          {/* ── REVEALED ─────────────────────────────────────────────────── */}
          {phase === 'revealed' && card && (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="text-center"
            >
              {card.tier === 'monster' && (
                <div className="text-2xl mb-2 animate-bounce">🎉</div>
              )}
              <div className={`text-xs font-black tracking-widest uppercase mb-3 ${tierColor(card.tier)}`}>
                {card.tier === 'monster' ? '🔥 MONSTER HIT!' : card.tier === 'strong' ? '⭐ STRONG HIT' : card.tier === 'decent' ? '✨ DECENT PULL' : 'YOUR CARD'}
              </div>

              <motion.div
                className={`aspect-[2.5/3.5] rounded-2xl border-2 flex flex-col items-center justify-center mx-auto w-44 mb-5 ${TIER_GLOWS[card.tier]}`}
                style={{ background: 'linear-gradient(145deg, #1e1e1e, #0a0a0a)' }}
                initial={{ rotateY: -90 }}
                animate={{ rotateY: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <div className="text-4xl mb-2">{sportEmoji(card.sport)}</div>
                <div className="font-display font-black text-white text-sm px-3 leading-tight text-center">{card.player}</div>
                <div className="text-[11px] text-gray-400 mt-1 text-center px-2">{card.year} {card.set}</div>
                {card.grade && (
                  <div className="mt-2 bg-aura-gold text-aura-black text-[10px] font-black rounded-full px-2 py-0.5">{card.grade}</div>
                )}
              </motion.div>

              <div className={`inline-block text-2xl font-display font-black mb-1 ${tierColor(card.tier)}`}>
                {formatDollars(card.estimatedValue)}
              </div>
              <div className="text-gray-500 text-xs mb-5">estimated value</div>

              <div className="space-y-2">
                <button
                  onClick={requestShip}
                  className="btn-gold w-full py-3 rounded-xl font-display font-bold flex items-center justify-center gap-2"
                >
                  <Package size={16} />
                  Ship This Card to Me
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-2.5 rounded-xl border border-aura-border text-gray-400 hover:border-aura-gold/30 transition-all text-sm font-medium"
                >
                  Save to Collection
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  )
}
