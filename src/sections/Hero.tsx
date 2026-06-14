import { Link } from 'react-router-dom'
import { site } from '@/data/site'
import { socials } from '@/data/social'
import BookButton from '@/components/BookButton'
import PlaceholderImage from '@/components/PlaceholderImage'
import { ArrowRight, iconMap, MapPin } from '@/components/Icons'

export default function Hero() {
  const primarySocials = socials.filter((s) => s.primary)
  return (
    <section className="relative overflow-hidden" aria-label="Introduction">
      <div className="container grid items-center gap-14 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-20">
        {/* Copy */}
        <div className="animate-fade-up">
          <p className="eyebrow">
            <span className="rule" aria-hidden="true" /> {site.locale}
          </p>
          <h1 className="mt-6 text-[2.85rem] leading-[0.9] tracking-tightest sm:text-6xl lg:text-[5.2rem]">
            Sharp Fades,
            <br />
            <span className="text-brass">Steady Hands.</span>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-ink-muted">
            {site.name} is where you go for a clean fade, a sharp line-up, or a beard
            that actually suits your face. Two shops, walk-ins welcome. Booking takes a minute.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <BookButton source="hero" />
            <Link to="/services" className="btn-outline">
              View Services
              <ArrowRight width={18} height={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-ink-faint">
              <MapPin width={15} height={15} className="text-brass/70" /> Two outlets
            </span>
            <span aria-hidden className="hidden h-4 w-px bg-line/15 sm:block" />
            <div className="flex items-center gap-2">
              {primarySocials.map((s) => {
                const Icon = iconMap[s.icon]
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${s.name}`}
                    className="grid h-9 w-9 place-items-center rounded-md border border-line/12 text-ink-muted transition-colors hover:border-brass/50 hover:text-brass"
                  >
                    <Icon width={17} height={17} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Visual — layered placeholders (no scraped photos) */}
        <div className="animate-fade-up [animation-delay:120ms]">
          <div className="relative mx-auto max-w-sm pb-8 pl-8 lg:max-w-md">
            <PlaceholderImage
              label="Signature Skin Fade"
              category="The Chair"
              ratio="portrait"
              className="shadow-lift"
            />
            <div className="absolute bottom-0 left-0 hidden w-36 sm:block">
              <PlaceholderImage label="Line-up" ratio="square" showTag={false} />
            </div>
            <span className="absolute right-3 top-5 rotate-2 rounded-full border border-brass/40 bg-bg/80 px-3 py-1.5 font-display text-[0.65rem] uppercase tracking-widest text-brass backdrop-blur-sm">
              {site.tagline}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
