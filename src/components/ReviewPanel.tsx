import { useMemo } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { FAST_SHIPPING, PRODUCTS, REVIEW_GROUPS } from '../data/products'
import {
  calculateBundleTotals,
  getQuantityBounds,
  moneyFromCents,
} from '../utils/pricing'
import { ReviewProductRow, ReviewShippingRow } from './ReviewItemRow'
import Button from './ui/Button'
import GuaranteeSeal from './ui/GuaranteeSeal'

export type SaveState = 'idle' | 'saved' | 'error'

interface Props {
  quantities: Record<string, number>
  variants: Record<string, string>
  checkedOut: boolean
  saveState: SaveState
  onQuantity: (id: string, qty: number) => void
  onCheckout: () => void
  onSave: () => void
}

function formatSavingsMessage(
  hardwareSavingsCents: number,
  planSavingsMonthlyCents: number,
): string | null {
  const parts: string[] = []
  if (hardwareSavingsCents > 0) parts.push(moneyFromCents(hardwareSavingsCents))
  if (planSavingsMonthlyCents > 0) parts.push(`${moneyFromCents(planSavingsMonthlyCents)}/mo`)
  if (parts.length === 0) return null
  return `Congrats! You’re saving ${parts.join(' + ')} on your security bundle!`
}

export default function ReviewPanel({
  quantities,
  variants,
  checkedOut,
  saveState,
  onQuantity,
  onCheckout,
  onSave,
}: Props) {
  const selected = useMemo(
    () => PRODUCTS.filter((p) => (quantities[p.id] ?? 0) > 0),
    [quantities],
  )

  const totals = useMemo(
    () => calculateBundleTotals(PRODUCTS, quantities, FAST_SHIPPING),
    [quantities],
  )

  const savingsMessage = formatSavingsMessage(
    totals.hardwareSavingsCents,
    totals.planSavingsMonthlyCents,
  )

  const saveLabel =
    saveState === 'saved'
      ? 'Saved! We’ll keep it here for you.'
      : saveState === 'error'
        ? 'Could not save right now. Try again.'
        : 'Save my system for later'

  return (
    <aside
      className="flex w-full flex-col gap-[5px] bg-panel pt-[15px] text-start md:rounded-[10px] 2xl:pt-[35px]"
      aria-label="Your security system summary"
    >
      <div className="px-[15px] 2xl:hidden">
        <p className="text-[10px] font-medium uppercase leading-none tracking-[1.6px] text-ink-soft md:text-[12px]">
          Review
        </p>
      </div>

      <div
        className={`flex flex-col gap-[10px] px-[20px] pb-[31px] pt-[20px] 2xl:px-[60px] 2xl:pb-[31px] 2xl:pt-0 ${
          totals.hasItems
            ? '2xl:grid 2xl:grid-cols-[552px_486px] 2xl:items-start 2xl:justify-center 2xl:gap-[52px]'
            : '2xl:mx-auto 2xl:max-w-[600px]'
        }`}
      >
        <div className="flex flex-col gap-[10px]">
          <div className="flex flex-col gap-[5px] tracking-[0.6px]">
            <h2 className="text-[22px] font-semibold leading-none text-ink 2xl:text-[28px]">
              Your security system
            </h2>
            <p className="text-[12px] font-medium leading-[1.3] text-ink/75 md:text-[14px] 2xl:text-[16px]">
              Review your personalized protection system designed to keep what matters most safe.
            </p>
          </div>

          {!totals.hasItems ? (
            <p className="mt-2 rounded-[8px] bg-surface px-4 py-6 text-center text-sm text-ink-soft ring-1 ring-line">
              Your system is empty. Add a camera to get started.
            </p>
          ) : (
            <div className="flex flex-col gap-[10px]">
              {REVIEW_GROUPS.map(({ category, label, mobileLabel }) => {
                const items = selected.filter((p) => p.category === category)
                if (items.length === 0) return null
                return (
                  <div
                    key={category}
                    className="flex flex-col gap-[8px] border-t border-line pt-[15px]"
                  >
                    <h3 className="text-[12px] font-normal uppercase leading-[16px] tracking-[0.03em] text-ink-faint">
                      {mobileLabel ? (
                        <>
                          <span className="md:hidden">{mobileLabel}</span>
                          <span className="hidden md:inline">{label}</span>
                        </>
                      ) : (
                        label
                      )}
                    </h3>
                    <ul className="flex flex-col gap-[12px]">
                      {items.map((p) => {
                        const bounds = getQuantityBounds(p, PRODUCTS, quantities)
                        return (
                          <ReviewProductRow
                            key={p.id}
                            product={p}
                            quantity={quantities[p.id]}
                            variant={variants[p.id]}
                            min={bounds.min}
                            max={bounds.max}
                            onQuantity={onQuantity}
                          />
                        )
                      })}
                    </ul>
                  </div>
                )
              })}

              {totals.hasHardware && (
                <div className="border-t border-line pt-[15px]">
                  <ul>
                    <ReviewShippingRow
                      name={FAST_SHIPPING.name}
                      compareAt={FAST_SHIPPING.compareAt}
                      price={FAST_SHIPPING.price}
                    />
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {totals.hasItems && (
          <div className="flex flex-col gap-[8px] pt-[4px] 2xl:pt-0">
            <div className="flex items-center justify-between gap-3 2xl:flex-col 2xl:items-start 2xl:gap-[16px]">
              <div className="flex items-center gap-[25px] 2xl:w-full">
                <GuaranteeSeal className="h-[78px] w-[78px] 2xl:h-[131px] 2xl:w-[131px]" />
                <div className="hidden flex-1 text-start tracking-[0.6px] text-ink 2xl:block">
                  <h3 className="text-[18px] font-semibold leading-[1.1]">
                    30-day hassle-free returns
                  </h3>
                  <p className="mt-5 text-[18px] font-normal leading-[1.1]">
                    If you&rsquo;re not totally in love with the product, we will refund you 100%.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end justify-center gap-[8px] 2xl:w-full 2xl:flex-row 2xl:items-center 2xl:justify-between">
                {totals.hasHardware && (
                  <span
                    className="rounded-[3px] bg-brand-solid px-[8px] py-[5px] text-[12px] font-medium leading-none tracking-[-0.05em] text-on-brand 2xl:p-[8px] 2xl:text-[16px]"
                    dir="ltr"
                  >
                    as low as {moneyFromCents(totals.financingMonthlyCents)}/mo
                  </span>
                )}
                <div className="flex flex-col items-end gap-0.5" dir="ltr">
                  <div className="flex items-baseline gap-[8px]">
                    {totals.hasHardware ? (
                      <>
                        {totals.hardwareSavingsCents > 0 && (
                          <span className="text-[18px] font-medium leading-[20px] tracking-[0.0025em] tabular-nums text-compare line-through 2xl:text-[22px]">
                            {moneyFromCents(totals.hardwareCompareCents)}
                          </span>
                        )}
                        <span className="text-[24px] font-bold leading-[32px] tracking-[-0.00125em] tabular-nums text-brand 2xl:text-[28px]">
                          {moneyFromCents(totals.hardwareTotalCents)}
                        </span>
                      </>
                    ) : (
                      <>
                        {totals.planSavingsMonthlyCents > 0 && (
                          <span className="text-[18px] font-medium leading-[20px] tracking-[0.0025em] tabular-nums text-compare line-through 2xl:text-[22px]">
                            {moneyFromCents(totals.planCompareMonthlyCents)}/mo
                          </span>
                        )}
                        <span className="text-[24px] font-bold leading-[32px] tracking-[-0.00125em] tabular-nums text-brand 2xl:text-[28px]">
                          {moneyFromCents(totals.planMonthlyCents)}/mo
                        </span>
                      </>
                    )}
                  </div>
                  {totals.hasHardware && totals.hasPlan && (
                    <span className="text-[12px] font-medium leading-none tabular-nums text-ink-soft">
                      + {moneyFromCents(totals.planMonthlyCents)}/mo plan
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-[4px] pt-[10px]">
              {savingsMessage && (
                <p className="text-center text-[12px] font-semibold leading-none tracking-[-0.056px] text-save 2xl:text-[14px]">
                  {savingsMessage}
                </p>
              )}

              {checkedOut ? (
                <p
                  className="flex items-center justify-center gap-2 rounded-[4px] bg-save px-4 py-[13px] text-[17px] font-bold text-on-brand"
                  role="status"
                >
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" /> Order placed — thank you!
                </p>
              ) : (
                <Button variant="primary" size="lg" fullWidth onClick={onCheckout}>
                  Checkout
                </Button>
              )}
            </div>

            <div className="flex justify-center">
              <Button
                variant="link"
                onClick={onSave}
                className={`text-[12px] italic md:text-[14px] ${
                  saveState === 'error' ? 'text-sale' : ''
                }`.trim()}
              >
                {saveLabel}
              </Button>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
