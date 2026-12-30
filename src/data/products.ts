export type StepId = 'cameras' | 'plan' | 'sensors' | 'extra'
export type Category = 'cameras' | 'sensors' | 'accessories' | 'plan'

export interface Product {
  id: string
  step: StepId
  category: Category
  name: string
  description: string
  price: number
  compareAt?: number
  badge?: string
  variants?: string[]
  art: 'cam' | 'pan' | 'floodlight' | 'doorbell' | 'battery-cam' | 'plan' | 'motion' | 'hub' | 'microsd'
  suffix?: string
  defaultQuantity: number
  maxQuantity?: number
  minQuantity?: number
}

export interface Step {
  id: StepId
  title: string
  nextLabel?: string
}

export const STEPS: Step[] = [
  { id: 'cameras', title: 'Choose your cameras', nextLabel: 'Next: Choose your plan' },
  { id: 'plan', title: 'Choose your plan', nextLabel: 'Next: Choose your sensors' },
  { id: 'sensors', title: 'Choose your sensors', nextLabel: 'Next: Add extra protection' },
  { id: 'extra', title: 'Add extra protection' },
]

// Prices and defaults come from the Figma file. Steps 2-4 only exist as
// collapsed headers there, so those cards use the review panel items.
export const PRODUCTS: Product[] = [
  // Step 1 — Cameras
  {
    id: 'wyze-cam-v4', step: 'cameras', category: 'cameras',
    name: 'Wyze Cam v4', description: 'The clearest Wyze Cam ever made.',
    price: 27.98, compareAt: 35.98, badge: 'Save 22%',
    variants: ['White', 'Grey', 'Black'], art: 'cam', defaultQuantity: 1,
  },
  {
    id: 'wyze-cam-pan-v3', step: 'cameras', category: 'cameras',
    name: 'Wyze Cam Pan v3', description: '360° pan and 180° tilt security camera.',
    price: 34.98, compareAt: 39.98, badge: 'Save 12%',
    variants: ['White', 'Black'], art: 'pan', defaultQuantity: 2,
  },
  {
    id: 'wyze-cam-floodlight-v2', step: 'cameras', category: 'cameras',
    name: 'Wyze Cam Floodlight v2',
    description: '2K floodlight camera with a 160° wide-angle view for your garage.',
    price: 69.98, compareAt: 89.98, badge: 'Save 22%',
    variants: ['White', 'Black'], art: 'floodlight', defaultQuantity: 0,
  },
  {
    id: 'wyze-duo-cam-doorbell', step: 'cameras', category: 'cameras',
    name: 'Wyze Duo Cam Doorbell',
    description: 'Two cameras. Two views. Double the porch protection.',
    price: 69.98, art: 'doorbell', defaultQuantity: 0,
  },
  {
    id: 'wyze-battery-cam-pro', step: 'cameras', category: 'cameras',
    name: 'Wyze Battery Cam Pro',
    description: 'Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.',
    price: 89.98, variants: ['White', 'Black'], art: 'battery-cam', defaultQuantity: 0,
  },

  // Step 2 — Plan
  {
    id: 'cam-unlimited', step: 'plan', category: 'plan',
    name: 'Cam Unlimited',
    description: 'Unlimited cloud recording and AI detection for every camera in your home.',
    price: 9.99, compareAt: 12.99, suffix: '/mo',
    art: 'plan', defaultQuantity: 1, maxQuantity: 1,
  },

  // Step 3 — Sensors
  {
    id: 'wyze-sense-motion', step: 'sensors', category: 'sensors',
    name: 'Wyze Sense Motion Sensor',
    description: 'Get alerted the moment motion is detected, up to 25 ft away.',
    price: 29.99, art: 'motion', defaultQuantity: 2,
  },
  {
    id: 'wyze-sense-hub', step: 'sensors', category: 'sensors',
    name: 'Wyze Sense Hub (Required)',
    description: 'The hub that connects your Wyze Sense sensors to your system.',
    price: 0, compareAt: 29.92, art: 'hub', defaultQuantity: 1, maxQuantity: 1, minQuantity: 1,
  },

  // Step 4 — Extra protection
  {
    id: 'wyze-microsd-256', step: 'extra', category: 'accessories',
    name: 'Wyze MicroSD Card (256GB)',
    description: 'Continuous local recording for your cameras, no subscription required.',
    price: 20.98, art: 'microsd', defaultQuantity: 2,
  },
]

// Sits under Plan in the review panel, same as the design.
export const FAST_SHIPPING = { name: 'Fast Shipping', price: 0, compareAt: 5.99 }

export const REVIEW_GROUPS: { category: Category; label: string }[] = [
  { category: 'cameras', label: 'Cameras' },
  { category: 'sensors', label: 'Sensors' },
  { category: 'accessories', label: 'Accessories' },
  { category: 'plan', label: 'Plan' },
]

export const money = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
