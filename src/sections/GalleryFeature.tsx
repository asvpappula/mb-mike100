import { Link } from 'react-router-dom'
import { gallery } from '@/data/gallery'
import { Section, SectionHeading } from '@/components/Section'
import Reveal from '@/components/Reveal'
import GalleryCard from '@/components/GalleryCard'
import { ArrowRight } from '@/components/Icons'

export default function GalleryFeature() {
  const featured = gallery.filter((g) => g.featured).slice(0, 6)
  return (
    <Section id="work" tone="surface">
      <SectionHeading
        eyebrow="The Work"
        title="Fresh from the chair"
        intro="A look at the kind of cuts we do day in, day out."
        action={
          <Link to="/gallery" className="btn-outline btn-sm">
            View gallery
            <ArrowRight width={16} height={16} aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {featured.map((item, i) => (
          <Reveal key={item.id} delay={i * 60}>
            <GalleryCard item={item} />
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-xs text-ink-faint">
        These are placeholders. Real photos go up once the shop adds its own.
      </p>
    </Section>
  )
}
