export type Sport = 'basketball' | 'football' | 'baseball'

export type CardTier = 'monster' | 'strong' | 'decent' | 'base'

export interface Card {
  id: string
  player: string
  year: string
  brand: string
  set: string
  grade?: string
  sport: Sport
  tier: CardTier
  estimatedValue: number
  trending?: boolean
  image?: string
}

export interface ChaseCard extends Card {
  label: string
}

export type DropTier = 'entry' | 'value' | 'mid' | 'premium' | 'elite' | 'ultra'

export interface OddsBreakdown {
  monster: { label: string; count: number; odds: string }
  strong:  { label: string; count: number; odds: string }
  decent:  { label: string; count: number; odds: string }
  base:    { label: string; count: number; odds: string }
}

export interface RepackDrop {
  id: string
  slug: string
  name: string
  tier: DropTier
  price: number
  totalSpots: number
  soldSpots: number
  chaseCards: ChaseCard[]
  odds: OddsBreakdown
  exampleCards: Card[]
  endsAt: Date
  isLive: boolean
  isFeatured?: boolean
  description: string
  badge?: string
}

export type BoardTier = 'rookie' | 'prime' | 'vault'

export interface RevealBoard {
  id: string
  slug: string
  name: string
  tier: BoardTier
  price: number
  totalReveals: number
  remainingReveals: number
  chaseCard: ChaseCard
  chaseValue: number
  inventory: Card[]
  isLive: boolean
  description: string
  badge?: string
}

export interface User {
  id: string
  email: string
  name: string
  address?: ShippingAddress
  collection: PurchasedCard[]
  orders: Order[]
}

export interface ShippingAddress {
  name: string
  line1: string
  line2?: string
  city: string
  state: string
  zip: string
  country: string
}

export interface PurchasedCard extends Card {
  purchaseId: string
  purchasedAt: Date
  boardId?: string
  dropId?: string
  shipmentStatus: 'pending' | 'requested' | 'shipped' | 'delivered'
  trackingNumber?: string
}

export interface Order {
  id: string
  type: 'repack' | 'reveal'
  productId: string
  productName: string
  price: number
  spots?: number
  createdAt: Date
  status: 'confirmed' | 'processing' | 'shipped' | 'delivered'
  cards?: PurchasedCard[]
}

export interface LiveFeedEvent {
  id: string
  type: 'hit' | 'purchase' | 'reveal' | 'soldout' | 'chase'
  userName: string
  message: string
  value?: number
  cardName?: string
  productName?: string
  timeAgo: string
  avatar: string
}

export interface CartItem {
  id: string
  type: 'repack' | 'reveal'
  productId: string
  name: string
  price: number
  quantity: number
  image?: string
}
