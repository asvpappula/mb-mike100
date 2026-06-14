import type { Location } from '@/data/site'
import { ArrowUpRight, MapPin } from './Icons'

interface LocationCardProps {
  location: Location
}

export default function LocationCard({ location }: LocationCardProps) {
  return (
    <div className="card overflow-hidden">
      <div className="relative aspect-[16/10] w-full bg-surface-2">
        <iframe
          title={`Map showing ${location.name}, ${location.area}`}
          src={location.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full grayscale contrast-110 [color-scheme:light]"
          style={{ border: 0 }}
        />
      </div>
      <div className="flex items-start justify-between gap-4 p-5">
        <div>
          <p className="font-display text-xs font-medium uppercase tracking-widest text-brass">
            {location.label}
          </p>
          <h3 className="mt-1 text-lg">{location.name}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-muted">
            <MapPin width={15} height={15} className="text-brass/70" />
            {location.streetAddress || `${location.area} · see map for exact spot`}
          </p>
        </div>
        <a
          href={location.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline btn-sm shrink-0"
          aria-label={`Get directions to ${location.name} (opens Google Maps)`}
        >
          Directions
          <ArrowUpRight width={15} height={15} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
