/**
 * The team — PLACEHOLDER TEMPLATE.
 * Replace {{OWNER_NAME}} and add real barbers + photos before launch.
 */

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  /** Real photo path once provided. null => placeholder monogram. */
  image: string | null
}

export const team: TeamMember[] = [
  {
    id: 'owner',
    name: '{{OWNER_NAME}}',
    role: 'Founder & Barber',
    bio: 'The name behind the chair. {{OWNER_NAME}} opened {{BUSINESS_NAME}} with one rule: give everyone a cut worth coming back for.',
    image: null,
  },
]

/** Year the shop was established. */
export const establishedYear = '{{YEAR}}'
