import Seo from '@/components/Seo'
import PageHeader from '@/components/PageHeader'
import { Section } from '@/components/Section'
import Reveal from '@/components/Reveal'
import ReviewCard from '@/components/ReviewCard'
import CTABand from '@/components/CTABand'
import { ArrowUpRight, Star } from '@/components/Icons'
import { reviewLinks, reviews } from '@/data/reviews'

export default function Reviews() {
  const hasReviews = reviews.length > 0

  return (
    <>
      <Seo
        title="Reviews"
        description="What clients say about {{BUSINESS_NAME}}. Real, verified reviews — once gathered."
        path="/reviews"
      />
      <PageHeader
        eyebrow="Word of Mouth"
        title="Reviews"
        intro="A barbershop is only as good as its last cut. Here's what people have said."
      />

      <Section>
        {hasReviews ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={r.id} delay={(i % 3) * 80}>
                <ReviewCard review={r} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="mx-auto flex max-w-xl flex-col items-center gap-6 rounded-2xl border border-line/12 bg-surface/40 px-6 py-16 text-center">
              <span className="flex gap-1 text-brass" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} width={20} height={20} />
                ))}
              </span>
              <h2 className="text-2xl sm:text-3xl">No fake reviews here</h2>
              <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                We don&rsquo;t make up testimonials. Once we&rsquo;ve collected a few real ones,
                they&rsquo;ll go here.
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
              <p className="text-xs text-ink-faint">
                Been in for a cut? Leaving an honest review genuinely helps the shop.
              </p>
            </div>
          </Reveal>
        )}
      </Section>

      <CTABand />
    </>
  )
}
