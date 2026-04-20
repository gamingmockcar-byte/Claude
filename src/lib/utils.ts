export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`
}

export function formatDollars(n: number): string {
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export function formatCompact(n: number): string {
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}k`
  return `$${n}`
}

export function pctSold(sold: number, total: number): number {
  return Math.round((sold / total) * 100)
}

export function spotsLeft(sold: number, total: number): number {
  return total - sold
}

export function getShipping(subtotal: number): number {
  return subtotal >= 99.99 ? 0 : 5.99
}

export function getTotal(subtotal: number): number {
  return subtotal + getShipping(subtotal)
}

export function sportEmoji(sport: string): string {
  const map: Record<string, string> = {
    basketball: '🏀',
    football: '🏈',
    baseball: '⚾',
  }
  return map[sport] ?? '🃏'
}

export function tierColor(tier: string): string {
  const map: Record<string, string> = {
    monster: 'text-yellow-400',
    strong:  'text-orange-400',
    decent:  'text-blue-400',
    base:    'text-gray-400',
  }
  return map[tier] ?? 'text-gray-400'
}

export function tierBg(tier: string): string {
  const map: Record<string, string> = {
    monster: 'bg-yellow-400/10 border-yellow-400/30',
    strong:  'bg-orange-400/10 border-orange-400/30',
    decent:  'bg-blue-400/10  border-blue-400/30',
    base:    'bg-gray-400/10  border-gray-400/30',
  }
  return map[tier] ?? 'bg-gray-400/10 border-gray-400/30'
}

export function dropTierColor(tier: string): string {
  const map: Record<string, string> = {
    entry:   'text-gray-300',
    value:   'text-blue-400',
    mid:     'text-green-400',
    premium: 'text-purple-400',
    elite:   'text-orange-400',
    ultra:   'text-aura-gold',
  }
  return map[tier] ?? 'text-gray-300'
}

export function randomAvatarColor(name: string): string {
  const colors = ['bg-blue-600','bg-purple-600','bg-green-600','bg-red-600','bg-orange-500','bg-pink-600']
  let hash = 0
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) & 0xffff
  return colors[hash % colors.length]
}
