import { useState } from 'react'
import { Lock } from 'lucide-react'
import StepAccordion from './components/StepAccordion'
import ReviewPanel from './components/ReviewPanel'
import { PRODUCTS } from './data/products'

const defaultQuantities = Object.fromEntries(
  PRODUCTS.map((p) => [p.id, p.defaultQuantity]),
)

export default function App() {
  const [openStep, setOpenStep] = useState(0)
  const [quantities, setQuantities] = useState<Record<string, number>>(defaultQuantities)
  const [variants, setVariants] = useState<Record<string, string>>({})

  const setQuantity = (id: string, qty: number) =>
    setQuantities((prev) => ({ ...prev, [id]: qty }))
  const setVariant = (id: string, variant: string) =>
    setVariants((prev) => ({ ...prev, [id]: variant }))

  return (
    <div className="min-h-screen font-sans">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <span className="text-[22px] font-extrabold lowercase tracking-tight text-ink">
            wyze
          </span>
          <span className="flex items-center gap-1.5 text-[13px] text-ink-soft">
            <Lock className="h-3.5 w-3.5" /> Secure checkout
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-7 sm:px-6 sm:pt-9">
        <h1 className="text-[28px] font-bold tracking-tight text-ink sm:text-[32px]">
          Let&rsquo;s get started!
        </h1>

        <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
          <StepAccordion
            openStep={openStep}
            quantities={quantities}
            variants={variants}
            onToggle={setOpenStep}
            onQuantity={setQuantity}
            onVariant={setVariant}
          />
          <ReviewPanel quantities={quantities} variants={variants} onQuantity={setQuantity} />
        </div>
      </main>
    </div>
  )
}
