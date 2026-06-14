import type { ReactNode } from 'react'
import Reveal from './Reveal'

interface SectionProps {
  id?: string
  children: ReactNode
  className?: string
  /** Tone of the section background. */
  tone?: 'base' | 'surface'
  /** Disable default vertical rhythm. */
  flush?: boolean
  ariaLabel?: string
}

export function Section({ id, children, className = '', tone = 'base', flush = false, ariaLabel }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`${tone === 'surface' ? 'bg-surface/40' : ''} ${flush ? '' : 'section'} ${className}`}
    >
      <div className="container">{children}</div>
    </section>
  )
}

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  /** Optional element rendered to the right (desktop) — e.g. a "view all" link. */
  action?: ReactNode
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  action,
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center'
  return (
    <div
      className={`mb-12 flex flex-col gap-6 sm:mb-14 ${
        action && !centered ? 'md:flex-row md:items-end md:justify-between' : ''
      } ${className}`}
    >
      <Reveal className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
        {eyebrow && (
          <p className="eyebrow mb-4">
            <span className="rule" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h2 className="text-3xl leading-[1.05] sm:text-4xl lg:text-[2.9rem]">{title}</h2>
        {intro && <p className="mt-5 text-base leading-relaxed text-ink-muted">{intro}</p>}
      </Reveal>
      {action && <div className={centered ? 'mt-2 text-center' : 'shrink-0'}>{action}</div>}
    </div>
  )
}
