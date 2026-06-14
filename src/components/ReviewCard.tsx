import type { Review } from '@/data/reviews'
import { Star } from './Icons'

function formatDate(iso: string | null): string | null {
  if (!iso) return null
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return null
  return d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
}

export default function ReviewCard({ review }: { review: Review }) {
  const date = formatDate(review.date)
  return (
    <figure className="card card-hover flex h-full flex-col p-6">
      {review.rating !== null && (
        <div className="flex gap-0.5" aria-label={`Rated ${review.rating} out of 5`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              width={15}
              height={15}
              className={i < (review.rating ?? 0) ? 'text-brass' : 'text-line/20'}
            />
          ))}
        </div>
      )}
      <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink">
        “{review.quote}”
      </blockquote>
      <figcaption className="mt-6 border-t border-line/8 pt-4 text-sm">
        <span className="font-medium text-ink">{review.name}</span>
        <span className="text-ink-faint">
          {' · '}
          {review.source}
          {date ? ` · ${date}` : ''}
        </span>
      </figcaption>
    </figure>
  )
}
