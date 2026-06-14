/**
 * Social + contact links.
 *
 * Only Instagram is a real, in-use channel (@mb_mike100). Every other platform
 * is hidden until it's actually used — add an entry here to surface it in the
 * header/hero/footer and JSON-LD `sameAs`.
 */

export type SocialIcon =
  | 'instagram'
  | 'tiktok'
  | 'facebook'
  | 'whatsapp'
  | 'linktree'

export interface Social {
  name: string
  handle: string
  url: string
  icon: SocialIcon
  /** Show in compact places (header/hero) when true. */
  primary?: boolean
}

export const socials: Social[] = [
  {
    name: 'Instagram',
    handle: '@mb_mike100',
    url: 'https://www.instagram.com/mb_mike100/',
    icon: 'instagram',
    primary: true,
  },
]
