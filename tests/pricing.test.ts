import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  REQUIRED_HUB_ID,
  calculateBundleTotals,
  getQuantityBounds,
  parseSavedBundle,
  syncRequiredHub,
  type PriceableItem,
} from '../src/utils/pricing.ts'

const SHIPPING = { price: 0, compareAt: 5.99 }

const CATALOG: PriceableItem[] = [
  {
    id: 'wyze-cam-v4',
    category: 'cameras',
    price: 27.98,
    compareAt: 35.98,
    defaultQuantity: 1,
    variants: [{ label: 'White' }, { label: 'Grey' }, { label: 'Black' }],
  },
  {
    id: 'wyze-cam-pan-v3',
    category: 'cameras',
    price: 34.98,
    compareAt: 39.98,
    defaultQuantity: 2,
  },
  {
    id: 'cam-unlimited',
    category: 'plan',
    price: 9.99,
    compareAt: 12.99,
    defaultQuantity: 1,
    minQuantity: 0,
    maxQuantity: 1,
  },
  {
    id: 'wyze-sense-motion',
    category: 'sensors',
    price: 29.99,
    defaultQuantity: 2,
  },
  {
    id: REQUIRED_HUB_ID,
    category: 'sensors',
    price: 0,
    compareAt: 29.92,
    defaultQuantity: 1,
    minQuantity: 1,
    maxQuantity: 1,
  },
  {
    id: 'wyze-microsd-256',
    category: 'accessories',
    price: 20.98,
    defaultQuantity: 2,
  },
]

const DEFAULTS = Object.fromEntries(CATALOG.map((p) => [p.id, p.defaultQuantity]))

describe('calculateBundleTotals', () => {
  it('separates one-time hardware total from monthly plan in integer cents', () => {
    const totals = calculateBundleTotals(CATALOG, DEFAULTS, SHIPPING)
    assert.equal(totals.hasItems, true)
    assert.equal(totals.hasHardware, true)
    assert.equal(totals.hasPlan, true)
    // 27.98 + 2*34.98 + 2*29.99 + 0 + 2*20.98 + 0 = 199.88
    assert.equal(totals.hardwareTotalCents, 19988)
    // 35.98 + 2*39.98 + 2*29.99 + 29.92 + 2*20.98 + 5.99 = 253.79
    assert.equal(totals.hardwareCompareCents, 25379)
    assert.equal(totals.hardwareSavingsCents, 5391)
    assert.equal(totals.planMonthlyCents, 999)
    assert.equal(totals.planCompareMonthlyCents, 1299)
    assert.equal(totals.planSavingsMonthlyCents, 300)
    assert.equal(totals.financingMonthlyCents, Math.round(19988 / 12))
  })

  it('does not add shipping when only a monthly plan is selected', () => {
    const totals = calculateBundleTotals(
      CATALOG,
      { 'cam-unlimited': 1 },
      SHIPPING,
    )
    assert.equal(totals.hasItems, true)
    assert.equal(totals.hasHardware, false)
    assert.equal(totals.hasPlan, true)
    assert.equal(totals.hardwareTotalCents, 0)
    assert.equal(totals.hardwareCompareCents, 0)
    assert.equal(totals.financingMonthlyCents, 0)
    assert.equal(totals.planMonthlyCents, 999)
  })

  it('returns zero totals when the bundle is empty', () => {
    const totals = calculateBundleTotals(CATALOG, {}, SHIPPING)
    assert.equal(totals.hasItems, false)
    assert.equal(totals.hardwareTotalCents, 0)
    assert.equal(totals.hardwareSavingsCents, 0)
    assert.equal(totals.planMonthlyCents, 0)
  })
})

describe('required Sense Hub synchronization', () => {
  it('removes the free hub when all motion sensors are removed', () => {
    const synced = syncRequiredHub(CATALOG, {
      ...DEFAULTS,
      'wyze-sense-motion': 0,
    })
    assert.equal(synced[REQUIRED_HUB_ID], 0)
    assert.deepEqual(
      getQuantityBounds(CATALOG[4], CATALOG, synced),
      { min: 0, max: 0 },
    )
  })

  it('re-adds the free hub when a sensor is selected', () => {
    const synced = syncRequiredHub(CATALOG, {
      'wyze-sense-motion': 1,
      [REQUIRED_HUB_ID]: 0,
    })
    assert.equal(synced[REQUIRED_HUB_ID], 1)
    assert.deepEqual(
      getQuantityBounds(CATALOG[4], CATALOG, synced),
      { min: 1, max: 1 },
    )
  })
})

describe('parseSavedBundle', () => {
  it('clamps out-of-range quantities, strips invalid variants, and syncs the hub', () => {
    const raw = JSON.stringify({
      quantities: {
        'wyze-cam-v4': 250,
        'cam-unlimited': 5,
        'wyze-sense-motion': 0,
      },
      variants: {
        'wyze-cam-v4': 'Black',
        'wyze-cam-pan-v3': 'Purple',
      },
    })

    const result = parseSavedBundle(raw, CATALOG, DEFAULTS)
    assert.equal(result.quantities['wyze-cam-v4'], 99)
    assert.equal(result.quantities['cam-unlimited'], 1)
    assert.equal(result.quantities[REQUIRED_HUB_ID], 0)
    assert.deepEqual(result.variants, { 'wyze-cam-v4': 'Black' })
  })

  it('falls back to defaults when JSON is invalid', () => {
    const result = parseSavedBundle('{bad json', CATALOG, DEFAULTS)
    assert.deepEqual(result.quantities, DEFAULTS)
    assert.deepEqual(result.variants, {})
  })
})
