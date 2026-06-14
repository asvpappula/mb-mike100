import { Scissors } from './Icons'

/**
 * Styled placeholder for image slots. We never scrape Mike's or clients' photos,
 * so until approved photography is supplied this renders a tasteful, clearly
 * labelled placeholder (no stock imagery either).
 */

type Ratio = 'portrait' | 'square' | 'landscape' | 'wide'

const ratioClass: Record<Ratio, string> = {
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
  landscape: 'aspect-[4/3]',
  wide: 'aspect-[16/10]',
}

interface PlaceholderImageProps {
  label?: string
  caption?: string
  category?: string
  ratio?: Ratio
  className?: string
  showTag?: boolean
}

export default function PlaceholderImage({
  label,
  caption,
  category,
  ratio = 'portrait',
  className = '',
  showTag = true,
}: PlaceholderImageProps) {
  return (
    <div
      className={`hatch relative flex flex-col justify-end overflow-hidden rounded-lg border border-line/15 bg-surface-2 ${ratioClass[ratio]} ${className}`}
      role="img"
      aria-label={label ? `${label} — placeholder image` : 'Placeholder image'}
    >
      {/* Soft brass glow so the tile reads as a crafted card, not a void */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_38%,hsl(var(--brass)/0.12),transparent_70%)]"
      />
      {/* Center motif */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Scissors width={46} height={46} className="text-brass/25" aria-hidden="true" />
      </div>

      {showTag && (
        <span className="absolute right-3 top-3 rounded-full border border-line/15 bg-bg/60 px-2.5 py-1 font-display text-[0.6rem] font-medium uppercase tracking-widest text-ink-faint backdrop-blur-sm">
          Placeholder
        </span>
      )}

      {category && (
        <span className="absolute left-3 top-3 font-display text-[0.6rem] font-medium uppercase tracking-widest text-brass/80">
          {category}
        </span>
      )}

      {(label || caption) && (
        <div className="relative bg-gradient-to-t from-bg/90 to-transparent p-4 pt-10">
          {label && (
            <p className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
              {label}
            </p>
          )}
          {caption && <p className="mt-0.5 text-xs text-ink-muted">{caption}</p>}
        </div>
      )}
    </div>
  )
}
