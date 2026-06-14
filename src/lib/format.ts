import type { ServiceItem } from '@/data/services'

/** Price label — never invents a number. null => "Enquire", 0 => "Free". */
export function formatPrice(priceFrom: ServiceItem['priceFrom']): string {
  if (priceFrom === null) return 'Enquire'
  if (priceFrom === 0) return 'Free'
  return `from RM${priceFrom}`
}
