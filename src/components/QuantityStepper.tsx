import { Minus, Plus } from 'lucide-react'

interface Props {
  quantity: number
  onChange: (next: number) => void
  label: string
  small?: boolean
  max?: number
  min?: number
}

export default function QuantityStepper({ quantity, onChange, label, small, max = 99, min = 0 }: Props) {
  const btn = `flex items-center justify-center text-ink-soft transition hover:text-ink disabled:cursor-not-allowed disabled:opacity-30 ${
    small ? 'h-6 w-6' : 'h-8 w-8'
  }`
  const icon = small ? 'h-3.5 w-3.5' : 'h-4 w-4'
  return (
    <div
      className={`inline-flex items-center rounded-full bg-panel ring-1 ring-line ${small ? 'px-0.5' : 'px-1'}`}
      role="group"
      aria-label={`Quantity for ${label}`}
    >
      <button
        type="button" className={btn} disabled={quantity <= min}
        aria-label={`Decrease quantity of ${label}`}
        onClick={() => onChange(Math.max(min, quantity - 1))}
      >
        <Minus className={icon} />
      </button>
      <span
        className={`min-w-5 text-center font-semibold tabular-nums text-ink ${small ? 'text-[13px]' : 'text-sm'}`}
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        type="button" className={btn} disabled={quantity >= max}
        aria-label={`Increase quantity of ${label}`}
        onClick={() => onChange(Math.min(max, quantity + 1))}
      >
        <Plus className={icon} />
      </button>
    </div>
  )
}
