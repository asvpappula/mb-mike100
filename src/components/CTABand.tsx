import { site } from '@/data/site'
import BookButton from './BookButton'
import { Phone } from './Icons'
import { Section } from './Section'
import Reveal from './Reveal'

interface CTABandProps {
  title?: string
  subtitle?: string
}

export default function CTABand({
  title = 'Ready for a fresh cut?',
  subtitle = site.bookingNote,
}: CTABandProps) {
  return (
    <Section ariaLabel="Book an appointment">
      <Reveal className="relative overflow-hidden rounded-2xl border border-brass/25 bg-surface px-6 py-14 text-center sm:px-12 lg:py-16">
        {/* brass corner accents */}
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brass/[0.06] to-transparent" />
        <p className="eyebrow justify-center">
          <span className="rule" aria-hidden="true" /> {site.locale}
        </p>
        <h2 className="mx-auto mt-5 max-w-2xl text-3xl leading-[1.05] sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-ink-muted">{subtitle}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <BookButton source="cta-band" />
          <a href={site.phoneHref} className="btn-outline">
            <Phone width={18} height={18} aria-hidden="true" />
            {site.phoneDisplay}
          </a>
        </div>
      </Reveal>
    </Section>
  )
}
