import iconDelivery from '../assets/icons/icon-delivery.svg'
import iconPlanShield from '../assets/icons/icon-plan-shield.svg'
import { getProductImage, type Product } from '../data/products'
import { getEffectiveComparePrice, getEffectiveUnitPrice } from '../utils/pricing'
import ProductArt from './ProductArt'
import QuantityStepper from './QuantityStepper'
import PriceDisplay from './ui/PriceDisplay'

interface ProductRowProps {
  product: Product
  quantity: number
  variant?: string
  min: number
  max: number
  onQuantity: (id: string, qty: number) => void
}

export function ReviewProductRow({
  product,
  quantity,
  variant,
  min,
  max,
  onQuantity,
}: ProductRowProps) {
  const showVariant =
    variant && product.variants && variant !== product.variants[0].label
  const unitPrice = getEffectiveUnitPrice(product)
  const compareUnitPrice = getEffectiveComparePrice(product)
  const linePrice = unitPrice * quantity
  const lineCompare = compareUnitPrice > unitPrice ? compareUnitPrice * quantity : undefined

  if (product.category === 'plan') {
    const [prefix, ...rest] = product.name.split(' ')
    const highlight = rest.join(' ')
    return (
      <li className="flex items-start justify-between gap-[12px] 2xl:items-center">
        <div className="flex items-center gap-[5px]">
          <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center justify-center dark:rounded-[5px] dark:bg-thumb dark:p-[3px]"
          >
            <img
              src={iconPlanShield}
              alt=""
              width={20}
              height={24}
              className="block h-[17px] w-[14px] shrink-0 md:h-[23.7px] md:w-[20px] 2xl:h-[31px] 2xl:w-[26px]"
            />
          </span>
          <div className="whitespace-nowrap text-[14px] font-bold leading-none tracking-[-0.002em] text-ink md:text-[16px] 2xl:text-[20px]">
            <span>{prefix} </span>
            {highlight && <span className="text-brand">{highlight}</span>}
          </div>
        </div>
        <PriceDisplay
          compare={lineCompare}
          price={linePrice}
          suffix={product.suffix}
          variant="review"
        />
      </li>
    )
  }

  return (
    <li className="flex items-center gap-[16px]">
      <div className="flex min-w-0 flex-1 items-center gap-[12px]">
        <ProductArt
          src={getProductImage(product, variant)}
          size="sm"
          fit={product.imageFit}
        />
        <div className="min-w-0 flex-1 text-start">
          <div className="text-[12px] font-medium leading-[16px] tracking-[0.005em] text-ink md:text-[14px] 2xl:text-[18px] 2xl:leading-[20px]">
            {product.name}
          </div>
          {showVariant && (
            <div className="mt-0.5 text-[11px] leading-none text-ink-faint">{variant}</div>
          )}
        </div>
        <QuantityStepper
          variant="review"
          quantity={quantity}
          label={product.name}
          max={max}
          min={min}
          onChange={(next) => onQuantity(product.id, next)}
        />
      </div>
      <PriceDisplay
        compare={lineCompare}
        price={linePrice}
        suffix={product.suffix}
        variant="review"
      />
    </li>
  )
}

interface ShippingRowProps {
  name: string
  compareAt: number
  price: number
}

export function ReviewShippingRow({ name, compareAt, price }: ShippingRowProps) {
  return (
    <li className="flex items-center gap-[16px]">
      <div className="flex min-w-0 flex-1 items-center gap-[12px]">
        <div className="flex h-[41px] w-[41px] shrink-0 items-center justify-center rounded-[5px] bg-thumb">
          <img
            src={iconDelivery}
            alt=""
            width={29}
            height={29}
            aria-hidden="true"
            className="block h-[29px] w-[29px] rtl:-scale-x-100"
          />
        </div>
        <div className="min-w-0 flex-1 text-start text-[12px] font-medium leading-[16px] tracking-[0.005em] text-ink md:text-[14px] 2xl:text-[18px] 2xl:leading-[20px]">
          {name}
        </div>
      </div>
      <PriceDisplay compare={compareAt} price={price} variant="review" />
    </li>
  )
}
