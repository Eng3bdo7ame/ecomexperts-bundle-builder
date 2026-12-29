import type { Category } from '../data/products'

export const STORAGE_KEY = 'saved-security-system'
export const REQUIRED_HUB_ID = 'wyze-sense-hub'

// Ratio derived from the design's financing pill ($19.19/mo on $187.89).
const FINANCING_NUMERATOR = 1919
const FINANCING_DENOMINATOR = 18789

export interface PriceableItem {
  id: string
  category: Category
  price: number
  compareAt?: number
  bundlePrice?: number
  bundleCompareAt?: number
  minQuantity?: number
  maxQuantity?: number
  defaultQuantity: number
  variants?: { label: string }[]
}

export interface BundleTotals {
  hasItems: boolean
  hasHardware: boolean
  totalCents: number
  compareTotalCents: number
  savingsCents: number
  financingMonthlyCents: number
}

export const toCents = (amount: number): number => Math.round(amount * 100)

export const moneyFromCents = (cents: number): string =>
  (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })

export const getEffectiveUnitPrice = (product: PriceableItem): number =>
  product.bundlePrice ?? product.price

export const getEffectiveComparePrice = (product: PriceableItem): number =>
  product.bundleCompareAt ?? product.compareAt ?? getEffectiveUnitPrice(product)

export function hasSelectedSensors(
  products: readonly PriceableItem[],
  quantities: Record<string, number>,
): boolean {
  return products.some(
    (p) => p.category === 'sensors' && p.id !== REQUIRED_HUB_ID && (quantities[p.id] ?? 0) > 0,
  )
}

export function syncRequiredHub(
  products: readonly PriceableItem[],
  quantities: Record<string, number>,
): Record<string, number> {
  const hasHub = products.some((p) => p.id === REQUIRED_HUB_ID)
  if (!hasHub) return quantities

  const needed = hasSelectedSensors(products, quantities) ? 1 : 0
  if (quantities[REQUIRED_HUB_ID] === needed) return quantities
  return { ...quantities, [REQUIRED_HUB_ID]: needed }
}

export function getQuantityBounds(
  product: PriceableItem,
  products: readonly PriceableItem[],
  quantities: Record<string, number>,
): { min: number; max: number } {
  if (product.id === REQUIRED_HUB_ID) {
    const needed = hasSelectedSensors(products, quantities) ? 1 : 0
    return { min: needed, max: needed }
  }
  return {
    min: product.minQuantity ?? 0,
    max: product.maxQuantity ?? 99,
  }
}

export function calculateBundleTotals(
  products: readonly PriceableItem[],
  quantities: Record<string, number>,
  shipping: { price: number },
): BundleTotals {
  let totalCents = 0
  let compareTotalCents = 0
  let hasHardware = false
  let hasItems = false

  for (const product of products) {
    const qty = quantities[product.id] ?? 0
    if (qty <= 0) continue

    hasItems = true
    if (product.category !== 'plan') hasHardware = true

    totalCents += toCents(getEffectiveUnitPrice(product)) * qty
    compareTotalCents += toCents(getEffectiveComparePrice(product)) * qty
  }

  // Shipping is free by default; its $5.99 compare value is shown on its row
  // only and excluded from the headline compare-at total to match the design.
  if (hasHardware) {
    totalCents += toCents(shipping.price)
  }

  return {
    hasItems,
    hasHardware,
    totalCents,
    compareTotalCents,
    savingsCents: Math.max(0, compareTotalCents - totalCents),
    financingMonthlyCents:
      totalCents > 0
        ? Math.round((totalCents * FINANCING_NUMERATOR) / FINANCING_DENOMINATOR)
        : 0,
  }
}

export function saveBundle(
  quantities: Record<string, number>,
  variants: Record<string, string>,
): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ quantities, variants }))
    return true
  } catch {
    return false
  }
}
