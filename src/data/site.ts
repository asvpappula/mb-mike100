/**
 * Central business data — PLACEHOLDER TEMPLATE.
 *
 * Every business-identifying value below is a placeholder ({{LIKE_THIS}}) to be
 * filled in before launch. The ONLY real value anywhere on the site is the
 * Instagram handle — see social.ts (@mb_mike100).
 *
 * Find-and-replace each {{TOKEN}} with the real value when the business is known.
 */

export interface Location {
  id: string
  name: string
  label: string
  area: string
  streetAddress: string
  lat: number
  lng: number
  /** Directions link (Google Maps search on the address). */
  directionsUrl: string
  /** Keyless embeddable map (no API key required). */
  mapEmbedUrl: string
}

export interface DayHours {
  day: string
  hours: string | null
}

export const site = {
  name: '{{BUSINESS_NAME}}',
  shortName: '{{BUSINESS_NAME}}',
  tagline: '{{TAGLINE}}',
  conceptDisclaimer:
    'A concept site built from public information. It isn’t officially affiliated with {{BUSINESS_NAME}}, and every photo is a placeholder until real assets are added.',

  // ---- Contact ----------------------------------------------------------
  phoneDisplay: '{{PHONE}}',
  phoneHref: 'tel:{{PHONE}}',
  /** PRIMARY booking action across the whole site. */
  bookingUrl: '{{BOOKING_URL}}',
  bookingLabel: 'Book',
  bookingNote: 'Book online, or just walk in. Both work.',
  email: '{{EMAIL}}',

  // ---- Place ------------------------------------------------------------
  area: '{{ADDRESS}}',
  region: '{{ADDRESS}}',
  country: '{{ADDRESS}}',
  locale: '{{ADDRESS}}',
  currency: '$',
  priceRange: '$$',

  locations: [
    {
      id: 'outlet-1',
      name: '{{BUSINESS_NAME}}',
      label: 'Outlet 1',
      area: '{{ADDRESS}}',
      streetAddress: '{{ADDRESS}}',
      lat: 0,
      lng: 0,
      directionsUrl: 'https://www.google.com/maps/search/?api=1&query={{ADDRESS}}',
      mapEmbedUrl: 'https://maps.google.com/maps?q={{ADDRESS}}&z=15&hl=en&output=embed',
    },
    {
      id: 'outlet-2',
      name: '{{BUSINESS_NAME}}',
      label: 'Outlet 2',
      area: '{{ADDRESS}}',
      streetAddress: '{{ADDRESS}}',
      lat: 0,
      lng: 0,
      directionsUrl: 'https://www.google.com/maps/search/?api=1&query={{ADDRESS}}',
      mapEmbedUrl: 'https://maps.google.com/maps?q={{ADDRESS}}&z=15&hl=en&output=embed',
    },
  ] as Location[],

  // ---- Hours ------------------------------------------------------------
  hoursConfirmed: false,
  hoursFallback: '{{HOURS}}',
  hours: [
    { day: 'Monday', hours: '{{HOURS}}' },
    { day: 'Tuesday', hours: '{{HOURS}}' },
    { day: 'Wednesday', hours: '{{HOURS}}' },
    { day: 'Thursday', hours: '{{HOURS}}' },
    { day: 'Friday', hours: '{{HOURS}}' },
    { day: 'Saturday', hours: '{{HOURS}}' },
    { day: 'Sunday', hours: '{{HOURS}}' },
  ] as DayHours[],
} as const

export type Site = typeof site
