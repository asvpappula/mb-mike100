import { Section, SectionHeading } from '@/components/Section'
import Reveal from '@/components/Reveal'
import { Check, MapPin, Phone, Scissors } from '@/components/Icons'

/**
 * The differentiator. Points are kept generic for the template — sharpen this
 * copy to the real shop's standout once known.
 */
const points = [
  {
    icon: MapPin,
    title: 'Two chairs, one standard',
    body: 'Two shops. You get the same cut at either one.',
  },
  {
    icon: Scissors,
    title: 'Fades are the focus',
    body: 'Skin fades, tapers, line-ups. We take the time to blend them properly.',
  },
  {
    icon: Phone,
    title: 'Easy to book',
    body: 'Book online in a minute, or just walk in. Whatever’s easier for you.',
  },
  {
    icon: Check,
    title: 'A neighbourhood shop',
    body: 'A local shop where the barber knows your name and your usual.',
  },
]

export default function Differentiator() {
  return (
    <Section id="why" tone="surface">
      <SectionHeading
        eyebrow="Why us"
        title="More than a quick trim"
        intro="Plenty of places will run clippers over your head and call it a day. Here the blend and the line-up get the time they actually need."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {points.map((p, i) => (
          <Reveal key={p.title} delay={i * 80}>
            <div className="card card-hover h-full p-6">
              <span className="grid h-11 w-11 place-items-center rounded-md border border-brass/30 bg-brass/5 text-brass">
                <p.icon width={20} height={20} />
              </span>
              <h3 className="mt-5 text-lg">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
