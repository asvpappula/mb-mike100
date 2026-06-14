import { useMemo, useState } from 'react'
import Seo from '@/components/Seo'
import PageHeader from '@/components/PageHeader'
import { Section } from '@/components/Section'
import Reveal from '@/components/Reveal'
import GalleryCard from '@/components/GalleryCard'
import CTABand from '@/components/CTABand'
import { gallery, type GalleryCategory } from '@/data/gallery'

type Filter = 'All' | GalleryCategory

export default function Gallery() {
  const filters = useMemo<Filter[]>(
    () => ['All', ...Array.from(new Set(gallery.map((g) => g.category)))],
    [],
  )
  const [active, setActive] = useState<Filter>('All')
  const items = active === 'All' ? gallery : gallery.filter((g) => g.category === active)

  return (
    <>
      <Seo
        title="Gallery"
        description="A look at the cuts, fades, beards and line-ups from {{BUSINESS_NAME}}. Portfolio placeholders shown until the shop's own photos are added."
        path="/gallery"
      />
      <PageHeader
        eyebrow="The Work"
        title="The gallery"
        intro="A bit of everything: fades, tapers, beards, the odd design. These photos are placeholders until the shop adds its own."
      />

      <Section>
        {/* Filters */}
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by type">
          {filters.map((f) => {
            const isActive = f === active
            return (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 font-display text-xs font-medium uppercase tracking-wide transition-colors ${
                  isActive
                    ? 'border-brass bg-brass text-bg'
                    : 'border-line/15 text-ink-muted hover:border-brass/50 hover:text-ink'
                }`}
              >
                {f}
              </button>
            )
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 60}>
              <GalleryCard item={item} />
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-xs text-ink-faint">
          No photos are scraped from Instagram, Google or anywhere else — every tile above is a
          placeholder until approved photography is provided.
        </p>
      </Section>

      <CTABand title="Want this on your head?" />
    </>
  )
}
