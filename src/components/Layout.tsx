import type { ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'

/** App shell: skip link, concept strip, sticky header, main, footer. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Accessibility: skip to content */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-brass focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-semibold focus:uppercase focus:tracking-wide focus:text-bg"
      >
        Skip to content
      </a>

      {/* Concept strip — honest labelling, scrolls away */}
      <div className="border-b border-line/8 bg-bg">
        <p className="container py-2 text-center text-[0.68rem] uppercase tracking-widest text-ink-faint">
          Concept site · built from public info · not officially affiliated
        </p>
      </div>

      <Header />

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <Footer />
    </div>
  )
}
