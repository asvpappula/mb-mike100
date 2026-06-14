import Seo from '@/components/Seo'
import PageHeader from '@/components/PageHeader'
import { Section } from '@/components/Section'
import Reveal from '@/components/Reveal'
import ServiceCategoryCard from '@/components/ServiceCategoryCard'
import BookButton from '@/components/BookButton'
import CTABand from '@/components/CTABand'
import { services, servicesNote } from '@/data/services'
import { site } from '@/data/site'

export default function Services() {
  return (
    <>
      <Seo
        title="Services & Pricing"
        description="Skin fades, tapers, scissor cuts, beard line-ups, hot-towel shaves, kids' cuts and more at {{BUSINESS_NAME}}. Message us to confirm pricing."
        path="/services"
      />
      <PageHeader
        eyebrow="The Cut Menu"
        title="Services & pricing"
        intro="From a quick line-up to a full fade and beard. This is a starting guide, and we’ll confirm the exact price and time in the shop."
      >
        <BookButton source="services-header" />
      </PageHeader>

      <Section>
        <div className="grid items-start gap-4 lg:grid-cols-2">
          {services.map((cat, i) => (
            <Reveal key={cat.id} delay={(i % 2) * 80}>
              <ServiceCategoryCard category={cat} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-line/12 bg-surface/40 p-6">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-brass">
            How pricing works
          </h2>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-muted">
            {servicesNote} We&rsquo;d rather quote you straight than post a number that&rsquo;s
            wrong for your hair. Message us at{' '}
            <a href={site.phoneHref} className="link-quiet text-ink">
              {site.phoneDisplay}
            </a>{' '}
            and we&rsquo;ll sort you out.
          </p>
        </div>
      </Section>

      <CTABand title="Know what you want?" />
    </>
  )
}
