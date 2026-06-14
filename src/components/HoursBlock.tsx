import { site } from '@/data/site'
import BookButton from './BookButton'
import { Clock } from './Icons'

/**
 * Renders verified hours when available. While site.hoursConfirmed is false it
 * shows an honest fallback instead of inventing opening times.
 */
export default function HoursBlock() {
  return (
    <div className="card p-6">
      <h3 className="flex items-center gap-2 text-lg">
        <Clock width={18} height={18} className="text-brass" />
        Opening Hours
      </h3>

      {site.hoursConfirmed ? (
        <dl className="mt-5 divide-y divide-line/8">
          {site.hours.map((d) => (
            <div key={d.day} className="flex items-center justify-between py-2.5 text-sm">
              <dt className="text-ink-muted">{d.day}</dt>
              <dd className={d.hours ? 'text-ink' : 'text-ink-faint'}>{d.hours ?? 'Closed'}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="mt-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-surface-2/60 px-3 py-1 text-xs uppercase tracking-widest text-ink-faint">
            Hours to be confirmed
          </span>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">{site.hoursFallback}</p>
          <BookButton size="sm" className="mt-5" label="Book online" source="hours" />
        </div>
      )}
    </div>
  )
}
