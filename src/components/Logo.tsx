import { site } from '@/data/site'

/**
 * Typographic brand lockup — a PLACEHOLDER mark (monogram + wordmark), not the
 * shop's real logo. No barber-pole clip-art. Swap for Mike's approved logo when
 * provided (drop an SVG/PNG in /public and replace the monogram block).
 */

interface LogoProps {
  variant?: 'full' | 'compact' | 'mark'
  className?: string
}

export default function Logo({ variant = 'full', className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Monogram */}
      <span
        aria-hidden="true"
        className="relative grid h-9 w-9 place-items-center rounded-md border border-brass/60 bg-surface-2/60 font-display text-lg font-bold leading-none text-brass"
      >
        M
        <span className="absolute bottom-1 right-1 h-1 w-1 rounded-full bg-accent" />
      </span>

      {variant !== 'mark' && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-base font-semibold uppercase tracking-tight text-ink">
            {site.shortName}
          </span>
          {variant === 'full' && (
            <span className="mt-0.5 font-display text-[0.6rem] font-medium uppercase tracking-widest text-ink-faint">
              Barbershop
            </span>
          )}
        </span>
      )}
    </span>
  )
}
