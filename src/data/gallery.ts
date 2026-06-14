/**
 * Gallery / portfolio entries.
 *
 * IMAGES ARE PLACEHOLDERS. We do NOT scrape photos from Instagram/Google/Yelp —
 * those belong to Mike and his clients. Each entry renders a styled placeholder
 * tile until a real, approved photo is dropped into /public/gallery/ and its
 * filename set on `image`.
 *
 * To add a real photo: place it in public/gallery/, then set `image: '/gallery/your-file.jpg'`.
 */

export type GalleryCategory =
  | 'Fade'
  | 'Beard'
  | 'Shave'
  | 'Design'
  | 'Kids'
  | 'Classic'

export interface GalleryItem {
  id: string
  /** Short label shown on the card, e.g. "Skin Fade". */
  label: string
  category: GalleryCategory
  /** Optional one-line caption. */
  caption?: string
  /** Real image path once provided. null => placeholder tile. */
  image: string | null
  /** Feature on the home page strip. */
  featured?: boolean
}

export const gallery: GalleryItem[] = [
  { id: 'g1', label: 'Skin Fade', category: 'Fade', caption: 'High skin fade, textured top', image: null, featured: true },
  { id: 'g2', label: 'Taper Fade', category: 'Fade', caption: 'Low taper, natural finish', image: null, featured: true },
  { id: 'g3', label: 'Beard Sculpt', category: 'Beard', caption: 'Razor-detailed beard line', image: null, featured: true },
  { id: 'g4', label: 'Line-up', category: 'Design', caption: 'Sharp hairline & edges', image: null, featured: true },
  { id: 'g5', label: 'Hot Towel Shave', category: 'Shave', caption: 'Traditional straight razor', image: null },
  { id: 'g6', label: 'Scissor Crop', category: 'Classic', caption: 'Textured scissor cut', image: null, featured: true },
  { id: 'g7', label: "Kids' Cut", category: 'Kids', caption: 'Fresh for the young ones', image: null },
  { id: 'g8', label: 'Hair Design', category: 'Design', caption: 'Freehand razor parting', image: null },
  { id: 'g9', label: 'Classic Side Part', category: 'Classic', caption: 'Clean, timeless finish', image: null, featured: true },
]
