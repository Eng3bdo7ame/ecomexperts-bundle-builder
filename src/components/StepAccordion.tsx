import iconCaretDown from '../assets/icons/icon-caret-down.svg'
import { PRODUCTS, STEPS, type Product } from '../data/products'
import { getQuantityBounds } from '../utils/pricing'
import ProductCard from './ProductCard'
import Button from './ui/Button'
import StepIcon from './ui/StepIcon'

function CaretTriangle({ open }: { open: boolean }) {
  return (
    <img
      src={iconCaretDown}
      alt=""
      width={12}
      height={12}
      aria-hidden="true"
      className={`block h-[12px] w-[12px] shrink-0 transition-transform duration-300 ease-accordion motion-reduce:transition-none ${
        open ? 'rotate-180' : 'rotate-0'
      }`}
    />
  )
}

function getGridClass(count: number): string {
  if (count === 2) {
    return 'grid w-full grid-cols-1 gap-[15px] xl:grid-cols-2 2xl:mx-auto 2xl:max-w-[540px] 2xl:grid-cols-2'
  }
  return 'grid w-full grid-cols-1 gap-[15px] xl:grid-cols-2 2xl:grid-cols-5'
}

interface Props {
  openStep: number
  quantities: Record<string, number>
  variants: Record<string, string>
  onToggle: (index: number) => void
  onQuantity: (id: string, qty: number) => void
  onVariant: (id: string, variant: string) => void
  onLearnMore: (product: Product) => void
}

export default function StepAccordion({
  openStep,
  quantities,
  variants,
  onToggle,
  onQuantity,
  onVariant,
  onLearnMore,
}: Props) {
  return (
    <div className="flex w-full flex-col gap-[5px] md:gap-[13px]">
      {STEPS.map((step, i) => {
        const open = openStep === i
        const items = PRODUCTS.filter((p) => p.step === step.id)
        const selectedCount = items.filter((p) => (quantities[p.id] ?? 0) > 0).length
        const hasOddTrailing = items.length > 1 && items.length % 2 === 1

        return (
          <section
            key={step.id}
            className={`flex flex-col gap-[5px] transition-[background-color,padding,border-radius] duration-300 ease-accordion motion-reduce:transition-none ${
              open ? 'bg-panel pt-[15px] md:rounded-[10px]' : 'bg-transparent pt-0'
            }`}
          >
            <div
              className={`px-[15px] text-start font-medium uppercase leading-none tracking-[1.6px] text-ink-soft ${
                open ? 'text-[10px] md:text-[12px]' : 'text-[10px]'
              }`}
            >
              Step {i + 1} of {STEPS.length}
            </div>

            <div
              className={`border-y-[0.5px] border-t-step-border transition-colors duration-300 ease-accordion motion-reduce:transition-none ${
                open ? 'border-b-transparent' : 'border-b-step-border hover:bg-panel/40'
              }`}
            >
              <h2 className="m-0">
                <button
                  type="button"
                  onClick={() => onToggle(open ? -1 : i)}
                  aria-expanded={open}
                  aria-controls={`step-panel-${step.id}`}
                  className={`flex w-full items-center justify-between gap-[8px] px-[15px] pt-[20px] text-start transition-[padding,background-color] duration-300 ease-accordion focus:outline-none focus-visible:bg-panel/60 motion-reduce:transition-none ${
                    open ? 'pb-[15px]' : 'pb-[20px]'
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-[8px]">
                    <StepIcon step={step.id} />
                    <span className="min-w-0 flex-1 truncate text-[18px] font-semibold leading-none text-ink md:text-[22px] 2xl:text-[28px]">
                      {step.title}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-[4px]">
                    {selectedCount > 0 && (
                      <span
                        className={`whitespace-nowrap text-[14px] font-medium leading-[16px] text-brand transition-opacity duration-200 motion-reduce:transition-none ${
                          open ? 'opacity-100' : 'opacity-100 md:hidden'
                        }`}
                      >
                        {selectedCount} selected
                      </span>
                    )}
                    <CaretTriangle open={open} />
                  </div>
                </button>
              </h2>

              <div
                id={`step-panel-${step.id}`}
                aria-hidden={!open}
                inert={!open}
                className={`grid transition-[grid-template-rows,opacity] duration-350 ease-accordion motion-reduce:transition-none ${
                  open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="flex w-full flex-col items-center gap-[15px] px-[15px] pb-[20px]">
                    {items.length === 1 ? (
                      <div className="mx-auto w-full max-w-[360px] 2xl:max-w-[260px]">
                        {(() => {
                          const bounds = getQuantityBounds(items[0], PRODUCTS, quantities)
                          return (
                            <ProductCard
                              product={items[0]}
                              quantity={quantities[items[0].id] ?? 0}
                              variant={variants[items[0].id]}
                              min={bounds.min}
                              max={bounds.max}
                              onQuantity={onQuantity}
                              onVariant={onVariant}
                              onLearnMore={onLearnMore}
                            />
                          )
                        })()}
                      </div>
                    ) : (
                      <div className={getGridClass(items.length)}>
                        {items.map((p, idx) => {
                          const isCenteredLast = hasOddTrailing && idx === items.length - 1
                          const bounds = getQuantityBounds(p, PRODUCTS, quantities)
                          return (
                            <ProductCard
                              key={p.id}
                              product={p}
                              quantity={quantities[p.id] ?? 0}
                              variant={variants[p.id]}
                              min={bounds.min}
                              max={bounds.max}
                              onQuantity={onQuantity}
                              onVariant={onVariant}
                              onLearnMore={onLearnMore}
                              className={
                                isCenteredLast
                                  ? 'xl:col-span-2 xl:mx-auto xl:w-full xl:max-w-[360px] 2xl:col-span-1 2xl:mx-0 2xl:max-w-none'
                                  : undefined
                              }
                            />
                          )
                        })}
                      </div>
                    )}

                    {step.nextLabel && (
                      <Button
                        variant="outline"
                        onClick={() => onToggle(i + 1)}
                        className="w-full md:w-auto"
                      >
                        {step.nextLabel}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}
