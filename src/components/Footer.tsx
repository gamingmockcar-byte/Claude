import React from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Youtube, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-aura-dark border-t border-aura-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-aura-gold flex items-center justify-center">
                <span className="font-display font-black text-aura-black text-sm">A</span>
              </div>
              <span className="font-display font-black text-white text-lg">AURA REPACKS</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Premium Hits. Transparent Odds.<br />Built for Collectors.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 rounded-lg bg-aura-card hover:bg-aura-border text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="#" className="p-2 rounded-lg bg-aura-card hover:bg-aura-border text-gray-400 hover:text-white transition-colors" aria-label="YouTube">
                <Youtube size={16} />
              </a>
              <a href="#" className="p-2 rounded-lg bg-aura-card hover:bg-aura-border text-gray-400 hover:text-white transition-colors" aria-label="Discord">
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-3 tracking-wide">SHOP</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/#drops" className="hover:text-aura-gold transition-colors">Repack Drops</a></li>
              <li><a href="/#reveals" className="hover:text-aura-gold transition-colors">Reveal Boards</a></li>
              <li><a href="/#hits" className="hover:text-aura-gold transition-colors">Big Hits</a></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-3 tracking-wide">ACCOUNT</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/account" className="hover:text-aura-gold transition-colors">My Account</Link></li>
              <li><Link to="/collection" className="hover:text-aura-gold transition-colors">My Collection</Link></li>
              <li><Link to="/account" className="hover:text-aura-gold transition-colors">Order History</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-bold text-white text-sm mb-3 tracking-wide">LEGAL</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#faq" className="hover:text-aura-gold transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-aura-gold transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-aura-gold transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-aura-gold transition-colors">Shipping Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-aura-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Aura Repacks. All rights reserved.</p>
          <p className="text-center">
            Every purchase results in ownership of a real physical sports card.
            This is a collectible e-commerce platform. All products are clearly described.
          </p>
        </div>
      </div>
    </footer>
  )
}
