import type { RevealBoard, Card } from '../types'
import { ALL_CARDS } from './cards'

function pickCards(minVal: number, maxVal: number, count: number): Card[] {
  const pool = ALL_CARDS.filter(c => c.estimatedValue >= minVal && c.estimatedValue <= maxVal)
  const padded = pool.length < count
    ? [...pool, ...ALL_CARDS.filter(c => c.tier === 'base').slice(0, count - pool.length)]
    : pool
  return padded.slice(0, count)
}

export const REVEAL_BOARDS: RevealBoard[] = [
  {
    id: 'board-rookie-001',
    slug: 'rookie-rush',
    name: 'ROOKIE RUSH',
    tier: 'rookie',
    price: 5,
    totalReveals: 1000,
    remainingReveals: 1000,
    isLive: true,
    badge: 'BEST VALUE',
    description: 'One guaranteed sports card reveal per purchase. Chase the Jayden Daniels Prizm Auto PSA 10 worth $750. Every reveal ships a real physical card directly to you.',
    chaseCard: {
      id: 'daniels-auto-psa10',
      player: 'Jayden Daniels',
      year: '2024',
      brand: 'Panini',
      set: 'Prizm Rookie Auto PSA 10',
      sport: 'football',
      tier: 'monster',
      estimatedValue: 750,
      trending: true,
      label: 'CHASE CARD',
    },
    chaseValue: 750,
    inventory: [
      // Tier 1: Monster hits (1% — 10 cards)
      ...pickCards(100, 750, 10),
      // Tier 2: Strong hits (5% — 50 cards)
      ...pickCards(30, 100, 50),
      // Tier 3: Decent (14% — 140 cards)
      ...pickCards(10, 30, 140),
      // Tier 4: Base (80% — 800 cards)
      ...pickCards(3, 10, 800),
    ],
  },
  {
    id: 'board-prime-001',
    slug: 'prime-heat',
    name: 'PRIME HEAT',
    tier: 'prime',
    price: 20,
    totalReveals: 500,
    remainingReveals: 500,
    isLive: true,
    badge: '🔥 HOT',
    description: 'Premium reveal board. Every $20 lands you a real sports card reveal. Victor Wembanyama Prizm Auto is the $1,000 chase. All cards ship to your door.',
    chaseCard: {
      id: 'wemby-prizm-psa10',
      player: 'Victor Wembanyama',
      year: '2023-24',
      brand: 'Panini',
      set: 'Prizm Rookie PSA 10',
      sport: 'basketball',
      tier: 'monster',
      estimatedValue: 1000,
      trending: true,
      label: 'CHASE CARD',
    },
    chaseValue: 1000,
    inventory: [
      ...pickCards(300, 1000, 5),
      ...pickCards(100, 300, 20),
      ...pickCards(30, 100, 75),
      ...pickCards(5, 30, 400),
    ],
  },
  {
    id: 'board-vault-001',
    slug: 'vault-chase',
    name: 'VAULT CHASE',
    tier: 'vault',
    price: 50,
    totalReveals: 200,
    remainingReveals: 200,
    isLive: true,
    badge: '👑 ELITE',
    description: 'Our most exclusive reveal board. Only 200 spots at $50 each. Patrick Mahomes National Treasures Auto is the $1,750 ultra chase. Guaranteed premium card every reveal.',
    chaseCard: {
      id: 'mahomes-auto-psa10',
      player: 'Patrick Mahomes',
      year: '2017',
      brand: 'Panini',
      set: 'National Treasures Rookie Auto',
      sport: 'football',
      tier: 'monster',
      estimatedValue: 1750,
      trending: true,
      label: 'ULTRA CHASE',
    },
    chaseValue: 1750,
    inventory: [
      ...pickCards(500, 1750, 2),
      ...pickCards(150, 500, 8),
      ...pickCards(50, 150, 30),
      ...pickCards(15, 50, 160),
    ],
  },
]

export function getBoardBySlug(slug: string): RevealBoard | undefined {
  return REVEAL_BOARDS.find(b => b.slug === slug)
}

export function drawCard(board: RevealBoard): Card {
  const roll = Math.random() * 100
  let tier: Card['tier']
  if (roll < 1)       tier = 'monster'
  else if (roll < 6)  tier = 'strong'
  else if (roll < 20) tier = 'decent'
  else                tier = 'base'

  const pool = board.inventory.filter(c => c.tier === tier)
  if (pool.length === 0) {
    return board.inventory[Math.floor(Math.random() * board.inventory.length)]
  }
  return pool[Math.floor(Math.random() * pool.length)]
}
