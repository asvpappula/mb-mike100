/** Primary navigation — shared by the header and footer. */
export interface NavLink {
  to: string
  label: string
  /** Exact match (used for the home route). */
  end?: boolean
}

export const navLinks: NavLink[] = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
]
