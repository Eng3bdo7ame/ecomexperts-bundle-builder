import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { getProductImage, type Product } from '../data/products'
import { REQUIRED_HUB_ID } from '../utils/pricing'
import Button from './ui/Button'
import PriceDisplay from './ui/PriceDisplay'

interface Props {
  product: Product | null
  quantity: number
  variant?: string
  hasSensors: boolean
  onClose: () => void
  onQuantity: (id: string, qty: number) => void
  onVariant: (id: string, variant: string) => void
}

export default function ProductDetailModal({
  product,
  quantity,
  variant,
  hasSensors,
  onClose,
  onQuantity,
  onVariant,
}: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!product) return
    const previousFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus()
    }
  }, [product, onClose])

  if (!product) return null

  const activeVariant = variant ?? product.variants?.[0]?.label
  const isHub = product.id === REQUIRED_HUB_ID
  const selected = quantity > 0

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[440px] rounded-[12px] bg-surface p-6 text-start shadow-xl ring-1 ring-line"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute end-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink-soft transition hover:bg-panel hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="relative flex h-[200px] w-full items-center justify-center rounded-[10px] bg-thumb p-4 ring-1 ring-line/60">
          {product.badge && (
            <span className="absolute start-3 top-3 rounded-[10px] bg-brand-solid px-2 py-0.5 text-[12px] font-semibold text-on-brand">
              {product.badge}
            </span>
          )}
          <img
            src={getProductImage(product, activeVariant)}
            alt={product.name}
            width={168}
            height={168}
            className="h-[168px] w-[168px] object-contain"
          />
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <h2 id="product-modal-title" className="text-[20px] font-semibold leading-tight text-ink">
            {product.name}
          </h2>
          <PriceDisplay
            compare={product.compareAt}
            price={product.price}
            suffix={product.suffix}
            variant="review"
          />
        </div>

        <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{product.description}</p>

        {isHub && (
          <p className="mt-3 rounded-[6px] bg-panel px-3 py-2 text-[12.5px] font-medium text-ink-soft">
            {hasSensors
              ? 'Included free because at least one Wyze Sense sensor is in your bundle.'
              : 'Automatically added free when you select any Wyze Sense sensor.'}
          </p>
        )}

        {product.variants && (
          <div className="mt-4">
            <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.06em] text-ink-faint">
              Color: {activeVariant}
            </p>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={`${product.name} color`}>
              {product.variants.map((option) => {
                const active = activeVariant === option.label
                return (
                  <button
                    key={option.label}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onVariant(product.id, option.label)}
                    className={`inline-flex h-[32px] cursor-pointer items-center gap-1.5 rounded-[4px] border px-2.5 text-[12px] font-medium text-ink transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                      active
                        ? 'border-brand bg-chip-active-bg'
                        : 'border-chip-border bg-surface hover:border-ink-faint'
                    }`}
                  >
                    <img
                      src={option.swatch}
                      alt=""
                      width={20}
                      height={20}
                      aria-hidden="true"
                      className="h-5 w-5 rounded-[3px] object-contain"
                    />
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center gap-3">
          {!isHub && (
            <Button
              variant={selected ? 'outline' : 'primary'}
              fullWidth
              onClick={() => {
                onQuantity(product.id, selected ? 0 : 1)
                onClose()
              }}
            >
              {selected ? 'Remove from bundle' : 'Add to bundle'}
            </Button>
          )}
          <Button variant={isHub ? 'primary' : 'ghost'} fullWidth={isHub} onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </div>
  )
}
