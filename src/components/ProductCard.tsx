import { getProductImage, type Product } from '../data/products'
import { REQUIRED_HUB_ID } from '../utils/pricing'
import ProductArt from './ProductArt'
import QuantityStepper from './QuantityStepper'
import PriceDisplay from './ui/PriceDisplay'

interface Props {
  product: Product
  quantity: number
  variant?: string
  min: number
  max: number
  onQuantity: (id: string, qty: number) => void
  onVariant: (id: string, variant: string) => void
  onLearnMore: (product: Product) => void
  className?: string
}

export default function ProductCard({
  product,
  quantity,
  variant,
  min,
  max,
  onQuantity,
  onVariant,
  onLearnMore,
  className = '',
}: Props) {
  const selected = quantity > 0
  const isHub = product.id === REQUIRED_HUB_ID
  const canToggle = !isHub && min === 0
  const activeVariant = variant ?? product.variants?.[0]?.label
  const imageSrc = getProductImage(product, activeVariant)

  const handleToggle = () => {
    if (!canToggle) return
    onQuantity(product.id, selected ? 0 : 1)
  }

  return (
    <article
      className={`relative flex h-full items-center gap-[13px] overflow-hidden rounded-[10px] border-2 bg-surface p-[11px] text-start transition-colors sm:gap-[16px] 2xl:flex-col 2xl:gap-[15px] 2xl:py-[15px] ${
        selected ? 'border-brand/70' : 'border-transparent hover:border-line dark:border-line'
      } ${className}`.trim()}
    >
      {canToggle && (
        <button
          type="button"
          aria-pressed={selected}
          aria-label={selected ? `Remove ${product.name}` : `Select ${product.name}`}
          onClick={handleToggle}
          className="absolute inset-0 z-0 cursor-pointer rounded-[8px] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/50"
        />
      )}

      <div className="pointer-events-none relative shrink-0 2xl:w-full">
        {product.badge && (
          <span className="absolute start-0 top-0 z-10 rounded-[10px] bg-brand-solid px-[6px] py-[2px] text-[12px] font-semibold leading-normal text-on-brand whitespace-nowrap">
            {product.badge}
          </span>
        )}
        <ProductArt src={imageSrc} size="card" fit={product.imageFit} />
      </div>

      <div className="pointer-events-none flex min-w-0 flex-1 flex-col items-start gap-[10px] self-stretch 2xl:w-full">
        <div className="flex w-full flex-col items-start gap-[8px]">
          <h3 className="w-full text-[16px] font-semibold leading-none tracking-[0.6px] text-ink 2xl:text-[18px]">
            {product.name}
          </h3>
          <p className="w-full text-[12px] font-medium leading-[1.3] tracking-[0.6px] text-ink/75 2xl:text-[14px]">
            {product.description}{' '}
            <button
              type="button"
              onClick={() => onLearnMore(product)}
              className="pointer-events-auto relative z-10 cursor-pointer whitespace-nowrap text-learn-link underline decoration-solid underline-offset-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              Learn More
            </button>
          </p>
          {isHub && quantity === 0 && (
            <p className="text-[11px] font-medium leading-tight text-ink-faint">
              Auto-added free with any sensor.
            </p>
          )}
        </div>

        {product.variants && (
          <div
            className="pointer-events-auto relative z-10 flex flex-wrap items-end gap-[6px]"
            role="radiogroup"
            aria-label={`${product.name} color`}
          >
            {product.variants.map((option) => {
              const active = activeVariant === option.label
              return (
                <button
                  key={option.label}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onVariant(product.id, option.label)}
                  className={`inline-flex h-[26px] min-w-[63px] cursor-pointer items-center justify-center gap-[3px] rounded-[2px] border-[0.5px] px-[4px] py-px text-[10px] font-medium leading-none tracking-[0.6px] text-ink transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 2xl:min-w-0 2xl:px-[3px] ${
                    active
                      ? 'border-save bg-chip-active-bg'
                      : 'border-chip-border bg-surface hover:border-ink-faint'
                  }`}
                >
                  <img
                    src={option.swatch}
                    alt=""
                    width={22}
                    height={22}
                    aria-hidden="true"
                    className="h-[22px] w-[22px] shrink-0 rounded-[3px] object-contain"
                  />
                  <span>{option.label}</span>
                </button>
              )
            })}
          </div>
        )}

        <div className="mt-auto flex w-full items-end justify-between gap-[10px] 2xl:items-center 2xl:gap-[6px]">
          <div className="pointer-events-auto relative z-10">
            <QuantityStepper
              variant="card"
              quantity={quantity}
              label={product.name}
              max={max}
              min={min}
              onChange={(q) => onQuantity(product.id, q)}
            />
          </div>
          <PriceDisplay
            compare={product.compareAt}
            price={product.price}
            suffix={product.suffix}
            variant="card"
          />
        </div>
      </div>
    </article>
  )
}
