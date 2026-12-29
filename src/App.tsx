import { useEffect, useState } from 'react'
import ProductDetailModal from './components/ProductDetailModal'
import ReviewPanel, { type SaveState } from './components/ReviewPanel'
import StepAccordion from './components/StepAccordion'
import UtilityControls, {
  type Direction,
  type ThemeMode,
} from './components/UtilityControls'
import { PRODUCTS, type Product } from './data/products'
import {
  hasSelectedSensors,
  loadSavedBundle,
  saveBundle,
  syncRequiredHub,
} from './utils/pricing'

const defaultQuantities = Object.fromEntries(
  PRODUCTS.map((p) => [p.id, p.defaultQuantity]),
)

function getInitialOpenStep(): number {
  if (typeof window === 'undefined') return -1
  return window.innerWidth >= 768 ? 0 : -1
}

function getInitialTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function getInitialDir(): Direction {
  if (typeof document === 'undefined') return 'ltr'
  return document.documentElement.dir === 'rtl' ? 'rtl' : 'ltr'
}

export default function App() {
  const [initialState] = useState(() => loadSavedBundle(PRODUCTS, defaultQuantities))
  const [openStep, setOpenStep] = useState<number>(getInitialOpenStep)
  const [quantities, setQuantities] = useState<Record<string, number>>(initialState.quantities)
  const [variants, setVariants] = useState<Record<string, string>>(initialState.variants)
  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const [checkedOut, setCheckedOut] = useState(false)
  const [saveState, setSaveState] = useState<SaveState>('idle')
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme)
  const [dir, setDir] = useState<Direction>(getInitialDir)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.dir = dir
  }, [dir])

  const resetReviewStatus = () => {
    setCheckedOut(false)
    setSaveState('idle')
  }

  const setQuantity = (id: string, qty: number) => {
    setQuantities((prev) => syncRequiredHub(PRODUCTS, { ...prev, [id]: qty }))
    resetReviewStatus()
  }

  const setVariant = (id: string, variant: string) => {
    setVariants((prev) => ({ ...prev, [id]: variant }))
    resetReviewStatus()
  }

  const handleSave = () => {
    setSaveState(saveBundle(quantities, variants) ? 'saved' : 'error')
  }

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  const toggleDir = () => setDir((prev) => (prev === 'rtl' ? 'ltr' : 'rtl'))

  return (
    <div className="min-h-screen bg-surface font-sans">
      <main className="mx-auto grid w-full max-w-[1244px] grid-cols-1 items-start gap-0 pt-section-top md:grid-cols-[minmax(0,1fr)_340px] md:gap-5 md:px-4 md:pb-12 md:pt-[49px] lg:grid-cols-[minmax(0,1fr)_399px] lg:gap-[29px] lg:px-6 xl:grid-cols-[768px_399px] 2xl:max-w-[1261px] 2xl:grid-cols-1">
        <h1 className="mb-section-gap px-[21px] text-center text-[31.875px] font-bold leading-[1.1] tracking-[-0.064px] text-ink md:sr-only md:mb-0">
          Let&rsquo;s get started!
        </h1>
        <StepAccordion
          openStep={openStep}
          quantities={quantities}
          variants={variants}
          onToggle={setOpenStep}
          onQuantity={setQuantity}
          onVariant={setVariant}
          onLearnMore={setActiveProduct}
        />

        <ReviewPanel
          quantities={quantities}
          variants={variants}
          checkedOut={checkedOut}
          saveState={saveState}
          onQuantity={setQuantity}
          onCheckout={() => setCheckedOut(true)}
          onSave={handleSave}
        />
      </main>

      <ProductDetailModal
        product={activeProduct}
        quantity={activeProduct ? (quantities[activeProduct.id] ?? 0) : 0}
        variant={activeProduct ? variants[activeProduct.id] : undefined}
        hasSensors={hasSelectedSensors(PRODUCTS, quantities)}
        onClose={() => setActiveProduct(null)}
        onQuantity={setQuantity}
        onVariant={setVariant}
      />

      <footer className="flex items-center justify-center border-t border-line bg-surface px-4 py-4">
        <UtilityControls
          theme={theme}
          dir={dir}
          onToggleTheme={toggleTheme}
          onToggleDir={toggleDir}
        />
      </footer>
    </div>
  )
}
