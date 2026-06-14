import type { ReactNode } from 'react'

interface PageHeaderProps {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  children?: ReactNode
}

/** Top band for inner pages. Holds the single <h1> for that page. */
export default function PageHeader({ eyebrow, title, intro, children }: PageHeaderProps) {
  return (
    <section className="relative border-b border-line/10">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brass/[0.05] to-transparent"
      />
      <div className="container relative py-14 sm:py-20">
        <div className="max-w-3xl animate-fade-up">
          {eyebrow && (
            <p className="eyebrow">
              <span className="rule" aria-hidden="true" /> {eyebrow}
            </p>
          )}
          <h1 className="mt-5 text-4xl leading-[0.95] tracking-tightest sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  )
}
