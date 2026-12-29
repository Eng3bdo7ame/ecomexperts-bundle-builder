import { money } from '../../data/products'

interface Props {
  compare?: number
  price: number
  suffix?: string
  variant: 'card' | 'review'
  className?: string
}

export default function PriceDisplay({
  compare,
  price,
  suffix,
  variant,
  className = '',
}: Props) {
  const showCompare = compare !== undefined && compare > price
  const currentText = price === 0 ? 'FREE' : `${money(price)}${suffix ?? ''}`

  if (variant === 'card') {
    return (
      <div
        className={`flex shrink-0 flex-col items-end gap-[3px] text-end tracking-[0.6px] 2xl:flex-row 2xl:items-center 2xl:gap-[4px] ${className}`.trim()}
        dir="ltr"
      >
        {showCompare && (
          <div className="text-[16px] font-normal leading-none tabular-nums text-sale line-through md:text-[13px] lg:text-[16px] 2xl:text-[14px]">
            {money(compare)}
            {suffix}
          </div>
        )}
        <div className="text-[16px] font-normal leading-none tabular-nums text-price-card md:text-[13px] lg:text-[16px] 2xl:text-[14px]">
          {currentText}
        </div>
      </div>
    )
  }

  return (
    <div
      className={`flex shrink-0 flex-col items-end justify-center text-end tracking-[0.005em] 2xl:flex-row 2xl:items-center 2xl:gap-[10px] ${className}`.trim()}
      dir="ltr"
    >
      {showCompare && (
        <div className="text-[12px] font-medium leading-[16px] tabular-nums text-compare line-through md:text-[14px] 2xl:text-[16px]">
          {money(compare)}
          {suffix}
        </div>
      )}
      <div className="text-[12px] font-semibold leading-[16px] tabular-nums text-brand md:text-[14px] 2xl:text-[16px]">
        {currentText}
      </div>
    </div>
  )
}
