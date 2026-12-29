import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'link'
type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  children: ReactNode
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'rounded-[4px] bg-brand-solid text-on-brand transition hover:bg-brand-solid-hover focus-visible:ring-2 focus-visible:ring-brand/50',
  outline:
    'rounded-[7px] border border-brand bg-transparent text-brand transition hover:bg-brand-soft focus-visible:ring-2 focus-visible:ring-brand/40',
  ghost:
    'rounded-lg border border-line bg-surface-elevated text-ink-soft transition hover:border-ink-faint hover:text-ink focus-visible:ring-2 focus-visible:ring-brand/40',
  link:
    'text-ink-soft underline decoration-ink-faint/70 underline-offset-2 transition hover:text-brand hover:decoration-brand focus-visible:ring-2 focus-visible:ring-brand/40',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-2.5 py-1.5 text-xs font-medium',
  md: 'h-[39px] px-6 py-[5px] text-[18px] font-semibold leading-[24px]',
  lg: 'px-4 py-[13px] text-[17px] font-bold leading-normal',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  children,
  ...props
}: ButtonProps) {
  const layoutClass = fullWidth ? 'w-full' : ''
  const sizeClass = variant === 'link' ? 'font-normal leading-[1.2]' : SIZE_CLASSES[size]

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${sizeClass} ${layoutClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}
