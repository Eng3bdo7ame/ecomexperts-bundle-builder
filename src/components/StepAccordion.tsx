import { Camera, ChevronDown, ChevronUp, CloudUpload, Radar, ShieldPlus, type LucideIcon } from 'lucide-react'
import { PRODUCTS, STEPS, type StepId } from '../data/products'
import ProductCard from './ProductCard'

const STEP_ICONS: Record<StepId, LucideIcon> = {
  cameras: Camera,
  plan: CloudUpload,
  sensors: Radar,
  extra: ShieldPlus,
}

interface Props {
  openStep: number
  quantities: Record<string, number>
  variants: Record<string, string>
  onToggle: (index: number) => void
  onQuantity: (id: string, qty: number) => void
  onVariant: (id: string, variant: string) => void
}

export default function StepAccordion({
  openStep, quantities, variants, onToggle, onQuantity, onVariant,
}: Props) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      {STEPS.map((step, i) => {
        const open = openStep === i
        const items = PRODUCTS.filter((p) => p.step === step.id)
        const selectedCount = items.filter((p) => (quantities[p.id] ?? 0) > 0).length
        const Icon = STEP_ICONS[step.id]
        return (
          <section key={step.id} className={i > 0 ? 'border-t border-line' : undefined}>
            <button
              type="button"
              onClick={() => onToggle(open ? -1 : i)}
              aria-expanded={open}
              aria-controls={`step-panel-${step.id}`}
              className="flex w-full items-center gap-3.5 px-4 py-4 text-left transition hover:bg-panel/60 sm:px-5"
            >
              <Icon className={`h-6 w-6 shrink-0 ${open ? 'text-brand' : 'text-ink-faint'}`} strokeWidth={1.7} />
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
                  Step {i + 1} of 4
                </span>
                <span className="block truncate text-base font-semibold text-ink sm:text-lg">
                  {step.title}
                </span>
              </span>
              {selectedCount > 0 && (
                <span className={`shrink-0 text-[13px] font-medium ${open ? 'text-brand' : 'text-ink-faint'}`}>
                  {selectedCount} selected
                </span>
              )}
              {open ? (
                <ChevronUp className="h-5 w-5 shrink-0 text-brand" />
              ) : (
                <ChevronDown className="h-5 w-5 shrink-0 text-ink-faint" />
              )}
            </button>

            {open && (
              <div id={`step-panel-${step.id}`} className="bg-panel/50 px-4 pb-5 pt-4 sm:px-5">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {items.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      quantity={quantities[p.id] ?? 0}
                      variant={variants[p.id]}
                      onQuantity={onQuantity}
                      onVariant={onVariant}
                    />
                  ))}
                </div>
                {step.nextLabel && (
                  <button
                    type="button"
                    onClick={() => onToggle(i + 1)}
                    className="mt-5 w-full rounded-lg border border-brand bg-white px-6 py-3 text-[15px] font-semibold text-brand transition hover:bg-brand-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 sm:w-auto sm:min-w-64"
                  >
                    {step.nextLabel}
                  </button>
                )}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}
