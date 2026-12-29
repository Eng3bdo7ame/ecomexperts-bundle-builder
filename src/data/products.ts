import iconPlanShield from '../assets/icons/icon-plan-shield.svg'
import swatchCamV4Black from '../assets/images/swatch-cam-v4-black.webp'
import swatchCamV4Grey from '../assets/images/swatch-cam-v4-grey.webp'
import swatchCamV4White from '../assets/images/swatch-cam-v4-white.webp'
import swatchFloodlightV2Black from '../assets/images/swatch-floodlight-v2-black.webp'
import swatchFloodlightV2White from '../assets/images/swatch-floodlight-v2-white.webp'
import swatchPanV3Black from '../assets/images/swatch-pan-v3-black.webp'
import swatchPanV3White from '../assets/images/swatch-pan-v3-white.webp'
import wyzeBatteryCamProBlack from '../assets/images/wyze-battery-cam-pro-black.webp'
import wyzeBatteryCamProWhite from '../assets/images/wyze-battery-cam-pro-white.webp'
import wyzeCamFloodlightV2White from '../assets/images/wyze-cam-floodlight-v2-white.webp'
import wyzeCamPanV3Black from '../assets/images/wyze-cam-pan-v3-black.webp'
import wyzeCamPanV3White from '../assets/images/wyze-cam-pan-v3-white.webp'
import wyzeCamV4Black from '../assets/images/wyze-cam-v4-black.webp'
import wyzeCamV4Grey from '../assets/images/wyze-cam-v4-grey.webp'
import wyzeCamV4White from '../assets/images/wyze-cam-v4-white.webp'
import wyzeDuoCamDoorbell from '../assets/images/wyze-duo-cam-doorbell.webp'
import wyzeMicrosd256gb from '../assets/images/wyze-microsd-256gb.webp'
import wyzeSenseHub from '../assets/images/wyze-sense-hub.webp'
import wyzeSenseMotionSensor from '../assets/images/wyze-sense-motion-sensor.webp'

export type StepId = 'cameras' | 'plan' | 'sensors' | 'extra'
export type Category = 'cameras' | 'sensors' | 'accessories' | 'plan'

export interface ProductVariantOption {
  label: string
  swatch: string
  image?: string
}

export interface Product {
  id: string
  step: StepId
  category: Category
  name: string
  description: string
  price: number
  compareAt?: number
  bundlePrice?: number
  bundleCompareAt?: number
  badge?: string
  variants?: ProductVariantOption[]
  image: string
  imageFit?: 'contain' | 'padded'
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

// Steps 2-4 share the same line items shown in the review summary.
export const PRODUCTS: Product[] = [
  {
    id: 'wyze-cam-v4',
    step: 'cameras',
    category: 'cameras',
    name: 'Wyze Cam v4',
    description: 'The clearest Wyze Cam ever made.',
    price: 27.98,
    compareAt: 35.98,
    badge: 'Save 22%',
    image: wyzeCamV4White,
    variants: [
      { label: 'White', swatch: swatchCamV4White, image: wyzeCamV4White },
      { label: 'Grey', swatch: swatchCamV4Grey, image: wyzeCamV4Grey },
      { label: 'Black', swatch: swatchCamV4Black, image: wyzeCamV4Black },
    ],
    defaultQuantity: 1,
  },
  {
    id: 'wyze-cam-pan-v3',
    step: 'cameras',
    category: 'cameras',
    name: 'Wyze Cam Pan v3',
    description: '360° pan and 180° tilt security camera.',
    price: 34.98,
    compareAt: 39.98,
    bundlePrice: 23.99,
    bundleCompareAt: 28.99,
    badge: 'Save 12%',
    image: wyzeCamPanV3White,
    variants: [
      { label: 'White', swatch: swatchPanV3White, image: wyzeCamPanV3White },
      { label: 'Black', swatch: swatchPanV3Black, image: wyzeCamPanV3Black },
    ],
    defaultQuantity: 2,
  },
  {
    id: 'wyze-cam-floodlight-v2',
    step: 'cameras',
    category: 'cameras',
    name: 'Wyze Cam Floodlight v2',
    description: '2K floodlight camera with a 160° wide-angle view for your garage.',
    price: 69.98,
    compareAt: 89.98,
    badge: 'Save 22%',
    image: wyzeCamFloodlightV2White,
    variants: [
      { label: 'White', swatch: swatchFloodlightV2White, image: wyzeCamFloodlightV2White },
      { label: 'Black', swatch: swatchFloodlightV2Black, image: swatchFloodlightV2Black },
    ],
    defaultQuantity: 0,
  },
  {
    id: 'wyze-duo-cam-doorbell',
    step: 'cameras',
    category: 'cameras',
    name: 'Wyze Duo Cam Doorbell',
    description: 'Two cameras. Two views. Double the porch protection.',
    price: 69.98,
    image: wyzeDuoCamDoorbell,
    defaultQuantity: 0,
  },
  {
    id: 'wyze-battery-cam-pro',
    step: 'cameras',
    category: 'cameras',
    name: 'Wyze Battery Cam Pro',
    description:
      'Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.',
    price: 89.98,
    image: wyzeBatteryCamProWhite,
    variants: [
      { label: 'White', swatch: wyzeBatteryCamProWhite, image: wyzeBatteryCamProWhite },
      { label: 'Black', swatch: wyzeBatteryCamProBlack, image: wyzeBatteryCamProBlack },
    ],
    defaultQuantity: 0,
  },
  {
    id: 'cam-unlimited',
    step: 'plan',
    category: 'plan',
    name: 'Cam Unlimited',
    description: 'Unlimited cloud recording and AI detection for every camera in your home.',
    price: 9.99,
    compareAt: 12.99,
    suffix: '/mo',
    image: iconPlanShield,
    imageFit: 'padded',
    defaultQuantity: 1,
    maxQuantity: 1,
    minQuantity: 0,
  },
  {
    id: 'wyze-sense-motion',
    step: 'sensors',
    category: 'sensors',
    name: 'Wyze Sense Motion Sensor',
    description: 'Get alerted the moment motion is detected, up to 25 ft away.',
    price: 29.99,
    image: wyzeSenseMotionSensor,
    imageFit: 'padded',
    defaultQuantity: 2,
  },
  {
    id: 'wyze-sense-hub',
    step: 'sensors',
    category: 'sensors',
    name: 'Wyze Sense Hub (Required)',
    description: 'The hub that connects your Wyze Sense sensors to your system.',
    price: 0,
    compareAt: 29.92,
    image: wyzeSenseHub,
    imageFit: 'padded',
    defaultQuantity: 1,
    maxQuantity: 1,
    minQuantity: 1, // Required hardware cannot be deselected.
  },
  {
    id: 'wyze-microsd-256',
    step: 'extra',
    category: 'accessories',
    name: 'Wyze MicroSD Card (256GB)',
    description: 'Continuous local recording for your cameras, no subscription required.',
    price: 20.98,
    image: wyzeMicrosd256gb,
    defaultQuantity: 2,
  },
]

export const FAST_SHIPPING = { name: 'Fast Shipping', price: 0, compareAt: 5.99 }

export const REVIEW_GROUPS: { category: Category; label: string; mobileLabel?: string }[] = [
  { category: 'cameras', label: 'Cameras' },
  { category: 'sensors', label: 'Sensors' },
  { category: 'accessories', label: 'Accessories' },
  { category: 'plan', label: 'Plan', mobileLabel: 'Home monitoring plan' },
]

export const money = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })

export function getProductImage(product: Product, variant?: string): string {
  if (!variant || !product.variants) return product.image
  return product.variants.find((option) => option.label === variant)?.image ?? product.image
}
