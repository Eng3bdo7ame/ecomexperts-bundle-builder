import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  REQUIRED_HUB_ID,
  calculateBundleTotals,
  getEffectiveComparePrice,
  getEffectiveUnitPrice,
  getQuantityBounds,
  syncRequiredHub,
  type PriceableItem,
} from '../src/utils/pricing.ts'

const SHIPPING = { price: 0 }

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
    bundlePrice: 23.99,
    bundleCompareAt: 28.99,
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
  it('matches the design totals exactly at default quantities', () => {
    const totals = calculateBundleTotals(CATALOG, DEFAULTS, SHIPPING)
    assert.equal(totals.hasItems, true)
    assert.equal(totals.hasHardware, true)
    assert.equal(totals.totalCents, 18789)
    assert.equal(totals.compareTotalCents, 23881)
    assert.equal(totals.savingsCents, 5092)
    assert.equal(totals.financingMonthlyCents, 1919)
  })

  it('uses bundle pricing consistently when Pan v3 quantity changes', () => {
    assert.equal(getEffectiveUnitPrice(CATALOG[1]), 23.99)
    assert.equal(getEffectiveComparePrice(CATALOG[1]), 28.99)

    const onePan = calculateBundleTotals(
      CATALOG,
      { ...DEFAULTS, 'wyze-cam-pan-v3': 1 },
      SHIPPING,
    )
    assert.equal(onePan.totalCents, 18789 - 2399)
    assert.equal(onePan.compareTotalCents, 23881 - 2899)
    assert.equal(onePan.savingsCents, 5092 - 500)

    const threePan = calculateBundleTotals(
      CATALOG,
      { ...DEFAULTS, 'wyze-cam-pan-v3': 3 },
      SHIPPING,
    )
    assert.equal(threePan.totalCents, 18789 + 2399)
    assert.equal(threePan.compareTotalCents, 23881 + 2899)
    assert.equal(threePan.savingsCents, 5092 + 500)
  })

  it('flags plan-only bundles as having no hardware', () => {
    const totals = calculateBundleTotals(
      CATALOG,
      { 'cam-unlimited': 1 },
      SHIPPING,
    )
    assert.equal(totals.hasItems, true)
    assert.equal(totals.hasHardware, false)
    assert.equal(totals.totalCents, 999)
    assert.equal(totals.compareTotalCents, 1299)
    assert.equal(totals.savingsCents, 300)
  })

  it('returns zero totals when the bundle is empty', () => {
    const totals = calculateBundleTotals(CATALOG, {}, SHIPPING)
    assert.equal(totals.hasItems, false)
    assert.equal(totals.totalCents, 0)
    assert.equal(totals.compareTotalCents, 0)
    assert.equal(totals.savingsCents, 0)
    assert.equal(totals.financingMonthlyCents, 0)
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
