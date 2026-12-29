import type { Category, Product } from '../data/products'

export const STORAGE_KEY = 'saved-security-system'
export const REQUIRED_HUB_ID = 'wyze-sense-hub'

export interface PriceableItem {
  id: string
  category: Category
  price: number
  compareAt?: number
  minQuantity?: number
  maxQuantity?: number
  defaultQuantity: number
  variants?: { label: string }[]
}

export interface BundleTotals {
  hasItems: boolean
  hasHardware: boolean
  hasPlan: boolean
  hardwareTotalCents: number
  hardwareCompareCents: number
  hardwareSavingsCents: number
  planMonthlyCents: number
  planCompareMonthlyCents: number
  planSavingsMonthlyCents: number
  financingMonthlyCents: number
}

export interface SavedBundleState {
  quantities: Record<string, number>
  variants: Record<string, string>
}

export const toCents = (amount: number): number => Math.round(amount * 100)

export const moneyFromCents = (cents: number): string =>
  (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })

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
  shipping: { price: number; compareAt: number },
): BundleTotals {
  let hardwareTotalCents = 0
  let hardwareCompareCents = 0
  let planMonthlyCents = 0
  let planCompareMonthlyCents = 0
  let hasHardware = false
  let hasPlan = false

  for (const product of products) {
    const qty = quantities[product.id] ?? 0
    if (qty <= 0) continue

    const unitCents = toCents(product.price)
    const compareCents = toCents(product.compareAt ?? product.price)

    if (product.category === 'plan') {
      hasPlan = true
      planMonthlyCents += unitCents * qty
      planCompareMonthlyCents += compareCents * qty
    } else {
      hasHardware = true
      hardwareTotalCents += unitCents * qty
      hardwareCompareCents += compareCents * qty
    }
  }

  if (hasHardware) {
    hardwareTotalCents += toCents(shipping.price)
    hardwareCompareCents += toCents(shipping.compareAt)
  }

  return {
    hasItems: hasHardware || hasPlan,
    hasHardware,
    hasPlan,
    hardwareTotalCents,
    hardwareCompareCents,
    hardwareSavingsCents: Math.max(0, hardwareCompareCents - hardwareTotalCents),
    planMonthlyCents,
    planCompareMonthlyCents,
    planSavingsMonthlyCents: Math.max(0, planCompareMonthlyCents - planMonthlyCents),
    financingMonthlyCents: hasHardware ? Math.round(hardwareTotalCents / 12) : 0,
  }
}

export function parseSavedBundle(
  raw: string | null,
  products: readonly PriceableItem[],
  defaults: Record<string, number>,
): SavedBundleState {
  const fallback: SavedBundleState = {
    quantities: syncRequiredHub(products, { ...defaults }),
    variants: {},
  }
  if (!raw) return fallback

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return fallback

    const data = parsed as { quantities?: unknown; variants?: unknown }
    const nextQuantities: Record<string, number> = { ...defaults }
    const nextVariants: Record<string, string> = {}

    if (data.quantities && typeof data.quantities === 'object') {
      const savedQty = data.quantities as Record<string, unknown>
      for (const product of products) {
        if (product.id === REQUIRED_HUB_ID) continue
        const value = savedQty[product.id]
        if (typeof value === 'number' && Number.isFinite(value)) {
          const min = product.minQuantity ?? 0
          const max = product.maxQuantity ?? 99
          nextQuantities[product.id] = Math.min(max, Math.max(min, Math.trunc(value)))
        }
      }
    }

    if (data.variants && typeof data.variants === 'object') {
      const savedVariants = data.variants as Record<string, unknown>
      for (const product of products) {
        const value = savedVariants[product.id]
        if (
          typeof value === 'string' &&
          product.variants?.some((option) => option.label === value)
        ) {
          nextVariants[product.id] = value
        }
      }
    }

    return {
      quantities: syncRequiredHub(products, nextQuantities),
      variants: nextVariants,
    }
  } catch {
    return fallback
  }
}

export function loadSavedBundle(
  products: readonly Product[],
  defaults: Record<string, number>,
): SavedBundleState {
  try {
    return parseSavedBundle(localStorage.getItem(STORAGE_KEY), products, defaults)
  } catch {
    return {
      quantities: syncRequiredHub(products, { ...defaults }),
      variants: {},
    }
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
