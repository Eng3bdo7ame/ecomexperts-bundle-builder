import { money, type Product } from '../data/products'
import ProductArt from './ProductArt'
import QuantityStepper from './QuantityStepper'

const SWATCH: Record<string, string> = {
  White: '#ffffff',
  Grey: '#9aa0ae',
  Black: '#23252e',
}

interface Props {
  product: Product
  quantity: number
  variant?: string
  onQuantity: (id: string, qty: number) => void
  onVariant: (id: string, variant: string) => void
}

export default function ProductCard({ product, quantity, variant, onQuantity, onVariant }: Props) {
  const selected = quantity > 0
  return (
    <article
      className={`relative flex flex-col rounded-xl border bg-white p-4 transition-colors ${
        selected ? 'border-brand ring-1 ring-brand' : 'border-line hover:border-ink-faint/60'
      }`}
    >
      {product.badge && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-brand px-2 py-0.5 text-[11px] font-semibold text-white">
          {product.badge}
        </span>
      )}

      <ProductArt art={product.art} />

      <h3 className="mt-3.5 text-[15px] font-semibold leading-snug text-ink">{product.name}</h3>
      <p className="mt-1 flex-1 text-[13px] leading-relaxed text-ink-soft">
        {product.description}{' '}
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="whitespace-nowrap font-medium text-brand underline-offset-2 hover:underline"
        >
          Learn More
        </a>
      </p>

      {product.variants && (
        <div className="mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label={`${product.name} color`}>
          {product.variants.map((v) => {
            const active = (variant ?? product.variants![0]) === v
            return (
              <button
                key={v} type="button" role="radio" aria-checked={active}
                onClick={() => onVariant(product.id, v)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'border-brand bg-brand-soft text-brand'
                    : 'border-line text-ink-soft hover:border-ink-faint'
                }`}
              >
                <span
                  aria-hidden
                  className="h-3 w-3 rounded-full ring-1 ring-inset ring-black/15"
                  style={{ backgroundColor: SWATCH[v] ?? '#ccc' }}
                />
                {v}
              </button>
            )
          })}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between gap-3 pt-1">
        <QuantityStepper
          quantity={quantity}
          label={product.name}
          max={product.maxQuantity}
          min={product.minQuantity}
          onChange={(q) => onQuantity(product.id, q)}
        />
        <div className="flex items-baseline gap-1.5 text-right">
          {product.compareAt !== undefined && (
            <span className="text-[13px] tabular-nums text-sale line-through">
              {money(product.compareAt)}
              {product.suffix}
            </span>
          )}
          <span className="text-base font-bold tabular-nums text-brand">
            {product.price === 0 ? 'FREE' : `${money(product.price)}${product.suffix ?? ''}`}
          </span>
        </div>
      </div>
    </article>
  )
}
