import Seo from '@/components/Seo'
import PageHeader from '@/components/PageHeader'
import { Section, SectionHeading } from '@/components/Section'
import Reveal from '@/components/Reveal'
import PlaceholderImage from '@/components/PlaceholderImage'
import BookButton from '@/components/BookButton'
import CTABand from '@/components/CTABand'
import { Check, Scissors, Star } from '@/components/Icons'
import { site } from '@/data/site'
import { establishedYear, team } from '@/data/team'

const approach = [
  {
    icon: Scissors,
    title: 'The blend is everything',
    body: 'A fade lives or dies on the transition, so we take the time to get that right.',
  },
  {
    icon: Check,
    title: 'Honest advice',
    body: 'If a simpler cut suits you better, we’ll say so. And we won’t push product you don’t need.',
  },
  {
    icon: Star,
    title: 'Look like yourself',
    body: 'We’re not here to talk you into a trend you can’t keep up. Just a cut that works on a normal morning.',
  },
]

export default function About() {
  return (
    <>
      <Seo
        title="About"
        description="The story behind {{BUSINESS_NAME}} — a barbershop built on sharp fades, honest cuts and two neighbourhood chairs."
        path="/about"
      />
      <PageHeader
        eyebrow="About"
        title="The shop behind the fade"
        intro={`${site.name} has been cutting hair in the neighbourhood since ${establishedYear}. Here's the short version.`}
      />

      {/* Story */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <div className="relative max-w-md">
              <PlaceholderImage label="The shop" category="The Space" ratio="portrait" />
              <span className="absolute -bottom-4 left-4 rounded-md border border-brass/30 bg-bg px-4 py-2 font-display text-sm font-semibold uppercase tracking-wide text-brass shadow-soft">
                Est. {establishedYear}
              </span>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">
              <span className="rule" aria-hidden="true" /> Our Story
            </p>
            <h2 className="mt-5 text-3xl leading-[1.05] sm:text-4xl">Built on the cut, grown by word of mouth</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
              <p>
                {site.name} started with one chair and one rule: send everyone out sharper than
                they walked in. Word got around, and one chair became two.
              </p>
              <p>
                We&rsquo;re a neighbourhood shop at heart, the kind of place where the barber
                remembers your last cut, and your kid&rsquo;s first one. Most days it&rsquo;s fades,
                tapers and beard work, and we&rsquo;d rather take an extra five minutes than rush you.
              </p>
              <p className="text-sm text-ink-faint">
                <span className="text-ink-muted">A note:</span> this is a concept site built from
                public information. The finer details of {'{{OWNER_NAME}}'}&rsquo;s story will be
                confirmed before anything goes live.
              </p>
            </div>
            <BookButton className="mt-8" source="about-story" />
          </Reveal>
        </div>
      </Section>

      {/* Approach */}
      <Section tone="surface">
        <SectionHeading eyebrow="The Craft" title="How we cut" align="center" />
        <div className="grid gap-4 sm:grid-cols-3">
          {approach.map((a, i) => (
            <Reveal key={a.title} delay={i * 80}>
              <div className="card h-full p-6 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-md border border-brass/30 bg-brass/5 text-brass">
                  <a.icon width={22} height={22} />
                </span>
                <h3 className="mt-5 text-lg">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{a.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section>
        <SectionHeading
          eyebrow="The Team"
          title="Behind the chair"
          intro="The people who’ll be cutting your hair. Full line-up to be confirmed with the shop."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <Reveal key={member.id} delay={i * 80}>
              <div className="card overflow-hidden">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover"
                  />
                ) : (
                  <PlaceholderImage label={member.name} category={member.role} ratio="portrait" showTag={false} />
                )}
                <div className="p-5">
                  <h3 className="text-lg">{member.name}</h3>
                  <p className="font-display text-xs uppercase tracking-widest text-brass">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{member.bio}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand />
    </>
  )
}
