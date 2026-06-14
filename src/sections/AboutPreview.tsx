import { Link } from 'react-router-dom'
import { site } from '@/data/site'
import { establishedYear } from '@/data/team'
import { Section } from '@/components/Section'
import Reveal from '@/components/Reveal'
import PlaceholderImage from '@/components/PlaceholderImage'
import { ArrowRight } from '@/components/Icons'

export default function AboutPreview() {
  return (
    <Section id="about-preview" tone="surface">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <Reveal>
          <div className="relative max-w-md">
            <PlaceholderImage label="Inside the shop" category="The Space" ratio="landscape" />
            <span className="absolute -bottom-4 right-4 rounded-md border border-brass/30 bg-bg px-4 py-2 font-display text-sm font-semibold uppercase tracking-wide text-brass shadow-soft">
              Est. {establishedYear}
            </span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="eyebrow">
            <span className="rule" aria-hidden="true" /> Our Story
          </p>
          <h2 className="mt-5 text-3xl leading-[1.05] sm:text-4xl">Built on the cut</h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
            <p>
              {site.name} started with one chair and a barber the neighbourhood could trust. The cuts
              were honest, the prices fair, and that was enough to get people talking.
            </p>
            <p>
              Two shops later, that hasn&rsquo;t changed. Regular or first-timer, you walk out looking
              like yourself on a good day.
            </p>
          </div>
          <p className="mt-6 border-l-2 border-brass/60 pl-4 font-display text-lg uppercase tracking-wide text-ink">
            &ldquo;{site.tagline}&rdquo;
          </p>
          <Link to="/about" className="btn-outline mt-8">
            More about us
            <ArrowRight width={18} height={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </Section>
  )
}
