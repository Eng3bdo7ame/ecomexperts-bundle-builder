import satisfactionBadge from '../../assets/images/satisfaction-badge.webp'

export interface GuaranteeSealProps {
  className?: string
}

export default function GuaranteeSeal({ className = 'h-[78px] w-[78px]' }: GuaranteeSealProps) {
  return (
    <img
      src={satisfactionBadge}
      alt="100% Wyze satisfaction guarantee — Try worry-free for 30 days"
      width={78}
      height={78}
      className={`shrink-0 select-none object-contain ${className}`.trim()}
    />
  )
}
