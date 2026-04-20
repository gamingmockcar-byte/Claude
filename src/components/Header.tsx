import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShoppingCart, User, Menu, X, Zap } from 'lucide-react'
import { useStore } from '../store'

export default function Header() {
  const { state, cartCount, openAuth, openCheckout, addToCart } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled]  = useState(false)
  const loc = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => setMenuOpen(false), [loc.pathname])

  const nav = [
    { label: 'Drops',   href: '/#drops'   },
    { label: 'Reveals', href: '/#reveals' },
    { label: 'Big Hits',href: '/#hits'    },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-aura-black/95 backdrop-blur-md shadow-lg border-b border-aura-border' : 'bg-transparent'
      }`}
    >
      {/* Top ticker */}
      <div className="bg-aura-gold text-aura-black text-xs font-display font-700 py-1.5 overflow-hidden">
        <div className="ticker-wrap">
          <span className="ticker-inner font-bold tracking-wide">
            {Array(4).fill(null).map((_, i) => (
              <span key={i} className="mx-8">
                🔥 FREE SHIPPING on orders $99.99+&nbsp;&nbsp;⭐ PREMIUM HITS. TRANSPARENT ODDS.&nbsp;&nbsp;
                👑 ELITE DROP #001 — 15 SPOTS — LIVE NOW&nbsp;&nbsp;💎 VAULT CHASE — $1,750 CHASE CARD LIVE
              </span>
            ))}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-aura-gold flex items-center justify-center shadow-gold group-hover:shadow-gold-lg transition-all">
              <span className="font-display font-black text-aura-black text-sm">A</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-black text-white text-lg tracking-tight">AURA</span>
              <span className="font-display font-black text-aura-gold text-lg tracking-tight ml-1">REPACKS</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {nav.map(n => (
              <a
                key={n.label}
                href={n.href}
                className="text-sm font-medium text-gray-300 hover:text-aura-gold transition-colors tracking-wide"
              >
                {n.label}
              </a>
            ))}
            <Link
              to="/collection"
              className="text-sm font-medium text-gray-300 hover:text-aura-gold transition-colors tracking-wide"
            >
              My Collection
            </Link>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <button
              onClick={() => {/* future cart drawer */}}
              className="relative p-2 rounded-lg hover:bg-aura-card transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart size={20} className="text-gray-300" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-aura-gold text-aura-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Auth */}
            {state.user ? (
              <Link
                to="/account"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-aura-border hover:border-aura-gold/50 transition-all"
              >
                <div className="w-6 h-6 rounded-full bg-aura-gold flex items-center justify-center">
                  <span className="text-aura-black text-xs font-bold">
                    {state.user.name[0].toUpperCase()}
                  </span>
                </div>
                <span className="hidden sm:block text-sm font-medium text-gray-200">
                  {state.user.name.split(' ')[0]}
                </span>
              </Link>
            ) : (
              <button
                onClick={() => openAuth('login')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-aura-border hover:border-aura-gold/50 text-sm font-medium text-gray-300 hover:text-white transition-all"
              >
                <User size={15} />
                <span className="hidden sm:block">Sign In</span>
              </button>
            )}

            {/* Live drop CTA */}
            <a
              href="/#drops"
              className="hidden sm:flex items-center gap-1.5 btn-gold px-4 py-1.5 rounded-lg text-sm font-display font-bold"
            >
              <Zap size={14} />
              Shop Drops
            </a>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-aura-card transition-colors"
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="md:hidden bg-aura-dark border-t border-aura-border animate-fadeIn">
          <div className="px-4 py-4 space-y-1">
            {nav.map(n => (
              <a
                key={n.label}
                href={n.href}
                className="block py-3 px-4 rounded-lg text-gray-300 hover:text-white hover:bg-aura-card font-medium transition-colors"
              >
                {n.label}
              </a>
            ))}
            <Link
              to="/collection"
              className="block py-3 px-4 rounded-lg text-gray-300 hover:text-white hover:bg-aura-card font-medium transition-colors"
            >
              My Collection
            </Link>
            {!state.user && (
              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={() => openAuth('login')}
                  className="w-full py-3 rounded-lg border border-aura-border text-gray-300 font-medium hover:border-aura-gold/50 transition-all"
                >
                  Sign In
                </button>
                <button
                  onClick={() => openAuth('signup')}
                  className="w-full py-3 rounded-lg btn-gold font-display font-bold"
                >
                  Create Account
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
