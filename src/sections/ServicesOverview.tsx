import { Link } from 'react-router-dom'
import { services, servicesNote } from '@/data/services'
import { Section, SectionHeading } from '@/components/Section'
import Reveal from '@/components/Reveal'
import { ArrowRight } from '@/components/Icons'

export default function ServicesOverview() {
  return (
    <Section id="services-overview">
      <SectionHeading
        eyebrow="The Menu"
        title="Cuts, beards & the works"
        intro="A starting guide to what we do. We’ll confirm the price in the shop before anything starts."
        action={
          <Link to="/services" className="btn-outline btn-sm">
            Full menu
            <ArrowRight width={16} height={16} aria-hidden="true" />
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((cat, i) => (
          <Reveal key={cat.id} delay={i * 60}>
            <Link
              to="/services"
              className="card card-hover group flex h-full flex-col p-6"
              aria-label={`${cat.title} — see the full menu`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl">{cat.title}</h3>
                <span className="font-display text-xs uppercase tracking-widest text-ink-faint">
                  {cat.items.length} {cat.items.length === 1 ? 'service' : 'services'}
                </span>
              </div>
              <p className="mt-2 text-sm text-ink-muted">{cat.blurb}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {cat.items.slice(0, 3).map((item) => (
                  <li
                    key={item.name}
                    className="rounded-full border border-line/12 px-2.5 py-1 text-xs text-ink-muted"
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-wide text-brass">
                See pricing
                <ArrowRight
                  width={14}
                  height={14}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>

      <p className="mt-6 text-xs text-ink-faint">{servicesNote}</p>
    </Section>
  )
}
