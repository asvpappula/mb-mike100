import { Link } from 'react-router-dom'
import { reviewLinks, reviews } from '@/data/reviews'
import { Section, SectionHeading } from '@/components/Section'
import Reveal from '@/components/Reveal'
import ReviewCard from '@/components/ReviewCard'
import { ArrowRight, ArrowUpRight, Star } from '@/components/Icons'

export default function ReviewsPreview() {
  const featured = reviews.filter((r) => r.featured).slice(0, 3)
  const hasReviews = featured.length > 0

  return (
    <Section id="reviews-preview" tone="surface">
      <SectionHeading
        eyebrow="Word of Mouth"
        title="What people say"
        action={
          hasReviews ? (
            <Link to="/reviews" className="btn-outline btn-sm">
              All reviews
              <ArrowRight width={16} height={16} aria-hidden="true" />
            </Link>
          ) : undefined
        }
      />

      {hasReviews ? (
        <div className="grid gap-4 md:grid-cols-3">
          {featured.map((r, i) => (
            <Reveal key={r.id} delay={i * 80}>
              <ReviewCard review={r} />
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal>
          <div className="card flex flex-col items-center gap-5 px-6 py-12 text-center">
            <span className="flex gap-1 text-brass" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} width={18} height={18} />
              ))}
            </span>
            <h3 className="max-w-md text-2xl">Real reviews, coming soon</h3>
            <p className="max-w-md text-sm leading-relaxed text-ink-muted">
              We don&rsquo;t do fake testimonials. Real ones will show up here once we&rsquo;ve
              collected a few.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              {reviewLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline btn-sm"
                >
                  {link.label}
                  <ArrowUpRight width={15} height={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      )}
    </Section>
  )
}
