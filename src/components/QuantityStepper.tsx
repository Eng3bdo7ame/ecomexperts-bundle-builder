import iconAddCard from '../assets/icons/icon-add-card.svg'
import iconAddDisabled from '../assets/icons/icon-add-disabled.svg'
import iconAddReview from '../assets/icons/icon-add-review.svg'
import iconMinusCardDisabled from '../assets/icons/icon-minus-card-disabled.svg'
import iconMinusCard from '../assets/icons/icon-minus-card.svg'
import iconMinusDisabled from '../assets/icons/icon-minus-disabled.svg'
import iconMinusReview from '../assets/icons/icon-minus-review.svg'

interface Props {
  quantity: number
  onChange: (next: number) => void
  label: string
  variant?: 'card' | 'review'
  max?: number
  min?: number
}

function StepIconImg({
  src,
  kind,
  muted,
}: {
  src: string
  kind: 'minus' | 'plus'
  muted: boolean
}) {
  const dimensions = kind === 'minus' ? 'h-[1.6px] w-[8px]' : 'h-[8px] w-[8px]'
  return (
    <img
      src={src}
      alt=""
      width={8}
      height={kind === 'minus' ? 2 : 8}
      aria-hidden="true"
      className={`block max-w-none dark:invert ${dimensions} ${muted ? 'opacity-45' : ''}`}
    />
  )
}

export default function QuantityStepper({
  quantity,
  onChange,
  label,
  variant = 'card',
  max = 99,
  min = 0,
}: Props) {
  const locked = min >= max
  const atMin = quantity <= min
  const atMax = quantity >= max
  const isReview = variant === 'review'

  const getBtnClass = (disabled: boolean) => {
    const base =
      'flex h-[20px] w-[20px] items-center justify-center rounded-[4px] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40'

    if (isReview) {
      return `${base} ${
        locked || disabled
          ? 'cursor-not-allowed border border-line bg-stepper-locked'
          : 'bg-surface-elevated hover:bg-stepper-bg'
      }`
    }

    if (locked) return `${base} cursor-not-allowed border border-line bg-stepper-locked`
    if (disabled) {
      return `${base} cursor-not-allowed border-2 border-stepper-border bg-surface-elevated`
    }
    return `${base} bg-stepper-bg hover:brightness-95 dark:hover:brightness-110`
  }

  const minusIcon = isReview
    ? locked || atMin
      ? iconMinusDisabled
      : iconMinusReview
    : atMin
      ? iconMinusCardDisabled
      : iconMinusCard

  const plusIcon = isReview
    ? locked || atMax
      ? iconAddDisabled
      : iconAddReview
    : atMax
      ? iconAddDisabled
      : iconAddCard

  return (
    <div
      className={`flex shrink-0 items-center py-[4px] ${
        isReview
          ? 'w-[72px] justify-between'
          : 'gap-[10px] md:gap-[4px] lg:gap-[10px] 2xl:gap-[7px]'
      }`}
      role="group"
      aria-label={`Quantity for ${label}`}
    >
      <button
        type="button"
        className={getBtnClass(atMin)}
        disabled={atMin}
        aria-label={`Decrease quantity of ${label}`}
        onClick={() => onChange(Math.max(min, quantity - 1))}
      >
        <StepIconImg src={minusIcon} kind="minus" muted={isReview ? locked || atMin : atMin} />
      </button>
      <span
        className={`min-w-[10px] text-center tabular-nums text-ink ${
          isReview
            ? 'text-[14px] font-semibold leading-[16px]'
            : 'text-[16px] font-medium leading-[20px]'
        }`}
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        type="button"
        className={getBtnClass(atMax)}
        disabled={atMax}
        aria-label={`Increase quantity of ${label}`}
        onClick={() => onChange(Math.min(max, quantity + 1))}
      >
        <StepIconImg src={plusIcon} kind="plus" muted={isReview ? locked || atMax : atMax} />
      </button>
    </div>
  )
}
