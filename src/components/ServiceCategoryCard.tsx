import type { ServiceCategory } from '@/data/services'
import { formatPrice } from '@/lib/format'

export default function ServiceCategoryCard({ category }: { category: ServiceCategory }) {
  return (
    <div className="card p-6 sm:p-8">
      <div className="border-b border-line/10 pb-5">
        <h3 className="text-2xl">{category.title}</h3>
        <p className="mt-2 text-sm text-ink-muted">{category.blurb}</p>
      </div>

      <ul className="divide-y divide-line/8">
        {category.items.map((item) => (
          <li key={item.name} className="flex items-start justify-between gap-6 py-4">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2 font-display text-base font-semibold uppercase tracking-wide text-ink">
                {item.name}
                {item.popular && (
                  <span className="rounded-full border border-brass/40 px-2 py-0.5 font-display text-[0.6rem] font-medium uppercase tracking-widest text-brass">
                    Popular
                  </span>
                )}
              </p>
              <p className="mt-1 max-w-prose text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
              {item.duration && (
                <p className="mt-1.5 text-xs uppercase tracking-wider text-ink-faint">{item.duration}</p>
              )}
            </div>
            <span className="shrink-0 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-wide text-brass">
              {formatPrice(item.priceFrom)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
