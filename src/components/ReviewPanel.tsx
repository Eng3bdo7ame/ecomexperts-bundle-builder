import { useEffect, useMemo, useState } from 'react'
import { CheckCircle2, Truck } from 'lucide-react'
import { FAST_SHIPPING, PRODUCTS, REVIEW_GROUPS, money, type Product } from '../data/products'
import ProductArt from './ProductArt'
import QuantityStepper from './QuantityStepper'

interface Props {
  quantities: Record<string, number>
  variants: Record<string, string>
  onQuantity: (id: string, qty: number) => void
}

function Price({ compare, price, suffix }: { compare?: number; price: number; suffix?: string }) {
  return (
    <div className="shrink-0 text-right leading-tight">
      {compare !== undefined && compare > price && (
        <div className="text-xs tabular-nums text-sale line-through">
          {money(compare)}
          {suffix}
        </div>
      )}
      <div className="text-sm font-bold tabular-nums text-brand">
        {price === 0 ? 'FREE' : `${money(price)}${suffix ?? ''}`}
      </div>
    </div>
  )
}

function GuaranteeSeal() {
  return (
    <div
      aria-hidden
      className="flex h-16 w-16 shrink-0 rotate-[-8deg] flex-col items-center justify-center rounded-full bg-brand text-center text-white ring-2 ring-brand-soft"
    >
      <span className="text-[13px] font-extrabold leading-none">100%</span>
      <span className="mt-0.5 px-1.5 text-[6.5px] font-semibold uppercase leading-tight tracking-wide">
        Wyze satisfaction guarantee
      </span>
    </div>
  )
}

export default function ReviewPanel({ quantities, variants, onQuantity }: Props) {
  const [checkedOut, setCheckedOut] = useState(false)
  const [saved, setSaved] = useState(false)

  const selected = useMemo(
    () => PRODUCTS.filter((p) => (quantities[p.id] ?? 0) > 0),
    [quantities],
  )

  // Totals come from unit prices. The mock's own review math doesn't
  // add up against its card prices (see README), so I didn't copy it.
  const { total, compareTotal } = useMemo(() => {
    let total = 0
    let compareTotal = 0
    for (const p of selected) {
      const q = quantities[p.id]
      total += p.price * q
      compareTotal += (p.compareAt ?? p.price) * q
    }
    if (selected.length > 0) {
      total += FAST_SHIPPING.price
      compareTotal += FAST_SHIPPING.compareAt
    }
    return { total, compareTotal }
  }, [selected, quantities])

  const savings = compareTotal - total

  // Any change after checkout/save makes those states stale.
  useEffect(() => {
    setCheckedOut(false)
    setSaved(false)
  }, [quantities, variants])

  const saveForLater = () => {
    localStorage.setItem('saved-security-system', JSON.stringify({ quantities, variants }))
    setSaved(true)
  }

  const renderLine = (p: Product) => {
    const q = quantities[p.id]
    return (
      <li key={p.id} className="flex items-center gap-3 py-2.5">
        <ProductArt art={p.art} size="sm" />
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-semibold leading-snug text-ink">{p.name}</div>
          {p.variants && (
            <div className="text-xs text-ink-faint">{variants[p.id] ?? p.variants[0]}</div>
          )}
          <div className="mt-1.5">
            <QuantityStepper
              small
              quantity={q}
              label={p.name}
              max={p.maxQuantity}
              min={p.minQuantity}
              onChange={(next) => onQuantity(p.id, next)}
            />
          </div>
        </div>
        <Price
          compare={p.compareAt !== undefined ? p.compareAt * q : undefined}
          price={p.price * q}
          suffix={p.suffix}
        />
      </li>
    )
  }

  return (
    <aside
      className="rounded-xl bg-panel p-5 sm:p-6 lg:sticky lg:top-6"
      aria-label="Your security system summary"
    >
      <h2 className="text-xl font-bold tracking-tight text-ink">Your security system</h2>
      <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
        Review your personalized protection system designed to keep what matters most safe.
      </p>

      {selected.length === 0 ? (
        <p className="mt-6 rounded-lg bg-white px-4 py-6 text-center text-sm text-ink-soft ring-1 ring-line">
          Your system is empty. Add a camera to get started.
        </p>
      ) : (
        <>
          {REVIEW_GROUPS.map(({ category, label }) => {
            const items = selected.filter((p) => p.category === category)
            if (items.length === 0 && category !== 'plan') return null
            return (
              <div key={category} className="mt-5 border-t border-line pt-4 first:mt-4">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                  {label}
                </h3>
                <ul className="divide-y divide-line/70">
                  {items.map(renderLine)}
                  {category === 'plan' && (
                    <li className="flex items-center gap-3 py-2.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white ring-1 ring-line">
                        <Truck className="h-6 w-6 text-ink-soft" strokeWidth={1.6} />
                      </div>
                      <div className="min-w-0 flex-1 text-[13px] font-semibold text-ink">
                        {FAST_SHIPPING.name}
                      </div>
                      <Price compare={FAST_SHIPPING.compareAt} price={FAST_SHIPPING.price} />
                    </li>
                  )}
                </ul>
              </div>
            )
          })}

          <div className="mt-5 flex items-center gap-4 border-t border-line pt-5">
            <GuaranteeSeal />
            <p className="text-[13px] leading-relaxed text-ink-soft">
              <span className="font-semibold text-ink">30-day hassle-free returns</span> — If
              you&rsquo;re not totally in love with the product, we will refund you 100%.
            </p>
          </div>

          <div className="mt-5 flex items-end justify-between gap-3">
            <span className="rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-white">
              as low as {money(total / 12)}/mo
            </span>
            <div className="flex items-baseline gap-2">
              {savings > 0 && (
                <span className="text-[15px] tabular-nums text-ink-faint line-through">
                  {money(compareTotal)}
                </span>
              )}
              <span className="text-2xl font-extrabold tabular-nums tracking-tight text-ink">
                {money(total)}
              </span>
            </div>
          </div>

          {savings > 0 && (
            <p className="mt-2 text-center text-[13px] font-semibold text-save">
              Congrats! You&rsquo;re saving {money(savings)} on your security bundle!
            </p>
          )}

          {checkedOut ? (
            <p
              className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-save px-6 py-3.5 text-[15px] font-semibold text-white"
              role="status"
            >
              <CheckCircle2 className="h-5 w-5" /> Order placed — thank you!
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setCheckedOut(true)}
              className="mt-4 w-full rounded-lg bg-brand px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
            >
              Checkout
            </button>
          )}

          <button
            type="button"
            onClick={saveForLater}
            className="mt-3 block w-full text-center text-[13px] font-medium text-brand underline-offset-2 hover:underline"
          >
            {saved ? 'Saved! We’ll keep it here for you.' : 'Save my system for later'}
          </button>
        </>
      )}
    </aside>
  )
}
