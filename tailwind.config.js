/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'aura-black':  '#080808',
        'aura-dark':   '#111111',
        'aura-card':   '#181818',
        'aura-border': '#2a2a2a',
        'aura-muted':  '#3a3a3a',
        'aura-gold':   '#D4AF37',
        'aura-gold-l': '#F5D060',
        'aura-silver': '#C0C0C0',
        'aura-neon':   '#FFD700',
        'aura-red':    '#EF4444',
        'aura-green':  '#22C55E',
      },
      fontFamily: {
        display: ['Montserrat', 'system-ui', 'sans-serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold:     '0 0 20px rgba(212,175,55,0.4)',
        'gold-lg':'0 0 40px rgba(212,175,55,0.6)',
        neon:     '0 0 20px rgba(255,215,0,0.5)',
        card:     '0 4px 24px rgba(0,0,0,0.6)',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseGold: {
          '0%,100%': { boxShadow: '0 0 8px rgba(212,175,55,0.3)' },
          '50%':     { boxShadow: '0 0 28px rgba(212,175,55,0.8)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        shimmer:    'shimmer 2.5s linear infinite',
        pulseGold:  'pulseGold 2s ease-in-out infinite',
        slideUp:    'slideUp 0.5s ease-out',
        fadeIn:     'fadeIn 0.4s ease-out',
        ticker:     'ticker 30s linear infinite',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #F5D060 50%, #D4AF37 100%)',
        'card-gradient': 'linear-gradient(145deg, #1a1a1a 0%, #111111 100%)',
        'hero-gradient': 'radial-gradient(ellipse at top, #1a1400 0%, #080808 70%)',
      },
    },
  },
  plugins: [],
}
