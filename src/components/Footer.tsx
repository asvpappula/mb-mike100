import { Link } from 'react-router-dom'
import { navLinks } from '@/data/nav'
import { socials } from '@/data/social'
import { site } from '@/data/site'
import Logo from './Logo'
import { iconMap, MapPin, Phone } from './Icons'

export default function Footer() {
  return (
    <footer className="border-t border-line/10 bg-surface/30">
      <div className="container py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-xs">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-ink-muted">
              Where the neighbourhood comes for a proper cut.{' '}
              <span className="text-ink">{site.tagline}</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => {
                const Icon = iconMap[s.icon]
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${s.name}`}
                    className="grid h-10 w-10 place-items-center rounded-md border border-line/12 text-ink-muted transition-colors hover:border-brass/50 hover:text-brass"
                  >
                    <Icon width={18} height={18} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-ink-faint">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-ink-muted transition-colors hover:text-brass">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit */}
          <div>
            <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-ink-faint">
              Visit
            </h2>
            <ul className="mt-4 space-y-4">
              {site.locations.map((loc) => (
                <li key={loc.id}>
                  <a
                    href={loc.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex gap-2.5 text-sm text-ink-muted transition-colors hover:text-brass"
                  >
                    <MapPin width={16} height={16} className="mt-0.5 shrink-0 text-brass/70" />
                    <span>
                      <span className="block font-medium text-ink group-hover:text-brass">{loc.name}</span>
                      <span className="text-xs">{loc.area}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-ink-faint">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-2.5 text-ink-muted transition-colors hover:text-brass">
                  <Phone width={16} height={16} className="text-brass/70" />
                  {site.phoneDisplay}
                </a>
              </li>
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className="text-ink-muted transition-colors hover:text-brass">
                    {site.email}
                  </a>
                </li>
              )}
              <li className="pt-1">
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-sm font-semibold uppercase tracking-wide text-brass underline-offset-4 hover:underline"
                >
                  {site.bookingLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 border-t border-line/10 pt-6">
          <p className="max-w-3xl text-xs leading-relaxed text-ink-faint">{site.conceptDisclaimer}</p>
          <div className="mt-4 flex flex-col gap-2 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name}. Concept demo.
            </p>
            <p>
              {site.locale} ·{' '}
              <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="text-ink-muted hover:text-brass">
                Book online
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
