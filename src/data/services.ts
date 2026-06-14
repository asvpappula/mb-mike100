/**
 * Service menu.
 *
 * This is a TYPICAL barber menu, structured so Mike can confirm/trim it.
 * PRICES ARE NOT INVENTED — every item is `null` and renders as "Enquire".
 * When Mike shares real prices, set `priceFrom` (a number in RM) per item.
 */

export interface ServiceItem {
  name: string
  description: string
  /** Price in RM. null => UI shows "Enquire". DO NOT invent values. */
  priceFrom: number | null
  /** Optional short duration label, e.g. "30 min". */
  duration?: string
  popular?: boolean
}

export interface ServiceCategory {
  id: string
  title: string
  blurb: string
  items: ServiceItem[]
}

export const servicesNote =
  'Prices are confirmed in the shop. Treat this menu as a starting point and message us for the full list.'

export const services: ServiceCategory[] = [
  {
    id: 'haircuts',
    title: 'Haircuts',
    blurb: 'Fades, tapers, scissor cuts, buzzes. Whatever the shape, it leaves clean.',
    items: [
      {
        name: 'Skin Fade',
        description: 'A bald fade taken high, mid or low, blended close so there’s no hard line.',
        priceFrom: null,
        duration: '45 min',
        popular: true,
      },
      {
        name: 'Taper Fade',
        description: 'Clean taper around the ears and neckline, length kept on top.',
        priceFrom: null,
        duration: '40 min',
        popular: true,
      },
      {
        name: 'Scissor Cut',
        description: 'Full scissor cut and restyle for longer or textured hair.',
        priceFrom: null,
        duration: '45 min',
      },
      {
        name: 'Buzz / Crew Cut',
        description: 'Simple, even all-over clipper cut. In and out.',
        priceFrom: null,
        duration: '25 min',
      },
      {
        name: "Kids' Cut",
        description: 'Patient cuts for the young ones (12 and under).',
        priceFrom: null,
        duration: '30 min',
      },
    ],
  },
  {
    id: 'beard',
    title: 'Beard & Line-up',
    blurb: 'Sharp edges and a clean shape. The detail that makes a cut land.',
    items: [
      {
        name: 'Beard Trim & Shape',
        description: 'Clippered and razor-detailed beard, shaped to your face.',
        priceFrom: null,
        duration: '20 min',
        popular: true,
      },
      {
        name: 'Line-up / Edge-up',
        description: 'A crisp razor line on your hairline and edges. On its own, or added to a cut.',
        priceFrom: null,
        duration: '15 min',
      },
    ],
  },
  {
    id: 'shaves',
    title: 'Shaves',
    blurb: 'Hot towels first, then a close shave with the straight razor.',
    items: [
      {
        name: 'Hot Towel Shave',
        description: 'Traditional hot-towel straight-razor shave, smooth and close.',
        priceFrom: null,
        duration: '30 min',
      },
      {
        name: 'Head Shave',
        description: 'Full clean-shaven head with hot towel and aftercare.',
        priceFrom: null,
        duration: '30 min',
      },
    ],
  },
  {
    id: 'designs',
    title: 'Add-ons & Designs',
    blurb: 'The finishing touches: razor partings, patterns, and a proper wash.',
    items: [
      {
        name: 'Hair Design / Parting',
        description: 'Razor parting or freehand design worked into your cut.',
        priceFrom: null,
        duration: '10 min',
      },
      {
        name: 'Wash & Style',
        description: 'Shampoo, condition and a finished style with product.',
        priceFrom: null,
        duration: '15 min',
      },
    ],
  },
  {
    id: 'color',
    title: 'Color & Gray Blending',
    blurb: 'Soften the gray, or go for a full color. We keep it looking natural.',
    items: [
      {
        name: 'Gray Blending',
        description: 'Soften the gray for a natural, younger finish.',
        priceFrom: null,
        duration: '30 min',
      },
      {
        name: 'Hair Color',
        description: 'Full color service. We’ll talk it through first, so message us.',
        priceFrom: null,
      },
    ],
  },
  {
    id: 'consultation',
    title: 'Consultation',
    blurb: 'Not sure what you want? Sit down and we’ll figure it out.',
    items: [
      {
        name: 'Style Consultation',
        description: 'A quick chat about your hair, face shape and the look you’re after.',
        priceFrom: 0,
        duration: '5 min',
      },
    ],
  },
]
