import { site } from '@/data/site'
import { Scissors } from './Icons'

/**
 * PRIMARY conversion action for the whole site. Wired to the booking link
 * (site.bookingUrl). Present in header, hero, CTA bands, contact page and footer.
 */

interface BookButtonProps {
  variant?: 'primary' | 'outline'
  size?: 'md' | 'sm'
  className?: string
  label?: string
  showIcon?: boolean
  /** For analytics / context only — not required. */
  source?: string
}

export default function BookButton({
  variant = 'primary',
  size = 'md',
  className = '',
  label = site.bookingLabel,
  showIcon = true,
}: BookButtonProps) {
  const variantClass = variant === 'primary' ? 'btn-primary' : 'btn-outline'
  const sizeClass = size === 'sm' ? 'btn-sm' : ''
  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variantClass} ${sizeClass} ${className}`}
      aria-label={`${label} — opens booking in a new tab`}
    >
      {showIcon && <Scissors width={18} height={18} aria-hidden="true" />}
      {label}
    </a>
  )
}
