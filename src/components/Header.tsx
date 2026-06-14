import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '@/data/nav'
import Logo from './Logo'
import BookButton from './BookButton'
import { Close, Menu } from './Icons'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Solidify the bar once the user scrolls past the hero edge
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on route change
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Lock body scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 font-display text-sm font-medium uppercase tracking-wide transition-colors ${
      isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
    } after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-brass after:transition-all ${
      isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
    }`

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'border-b border-line/10 bg-bg/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link to="/" aria-label="{{BUSINESS_NAME}} — home" className="shrink-0 rounded-sm">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={navClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Full label on larger screens, compact on mobile — Book is always present */}
          <BookButton size="sm" className="hidden sm:inline-flex" source="header" />
          <BookButton size="sm" label="Book" className="sm:hidden" source="header-mobile" />

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="btn-ghost -mr-2 grid h-11 w-11 place-items-center rounded-md lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="lg:hidden"
      >
        <div className="container border-t border-line/10 pb-8 pt-4">
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `border-b border-line/8 py-4 font-display text-lg font-medium uppercase tracking-wide transition-colors ${
                    isActive ? 'text-brass' : 'text-ink hover:text-brass'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <BookButton className="mt-6 w-full" source="mobile-menu" />
        </div>
      </div>
    </header>
  )
}
