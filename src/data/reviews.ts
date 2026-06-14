/**
 * Testimonials — PLACEHOLDER TEMPLATE.
 *
 * No reviews are included (we never invent testimonials), so this list is EMPTY.
 * The Reviews page and home preview detect the empty state and show a tasteful
 * "coming soon" message. Add real, permissioned reviews here when available.
 */

export type ReviewSource = 'Google' | 'Facebook' | 'Instagram' | 'Walk-in'

export interface Review {
  id: string
  quote: string
  name: string
  source: ReviewSource
  /** 1-5. Use null if unknown — do not guess. */
  rating: number | null
  /** ISO date string, or null if unknown. */
  date: string | null
  featured?: boolean
}

/** Real reviews go here once sourced. Keep empty until then. */
export const reviews: Review[] = []

/**
 * Optional external links where visitors can read/leave reviews (e.g. a Google
 * listing). Empty until a real profile URL is added.
 */
export const reviewLinks: { label: string; url: string }[] = []
