import type { GalleryItem } from '@/data/gallery'
import PlaceholderImage from './PlaceholderImage'

interface GalleryCardProps {
  item: GalleryItem
}

/** Uses a real photo when one is supplied; otherwise a labelled placeholder. */
export default function GalleryCard({ item }: GalleryCardProps) {
  if (!item.image) {
    return (
      <PlaceholderImage
        label={item.label}
        caption={item.caption}
        category={item.category}
        ratio="portrait"
      />
    )
  }

  return (
    <figure className="group overflow-hidden rounded-lg border border-line/12 bg-surface">
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={item.image}
          alt={item.caption ? `${item.label} — ${item.caption}` : item.label}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <figcaption className="flex items-center justify-between gap-3 p-4">
        <span className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
          {item.label}
        </span>
        <span className="font-display text-[0.6rem] uppercase tracking-widest text-brass/80">
          {item.category}
        </span>
      </figcaption>
    </figure>
  )
}
