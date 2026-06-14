import { useEffect } from 'react'

/**
 * Dependency-free SEO: manages <title>, meta description, canonical, Open Graph
 * tags and an optional per-page JSON-LD block — all at runtime, no extra libs.
 * (For full crawler coverage the core LocalBusiness JSON-LD also lives statically
 * in index.html.)
 */

const SITE_URL = 'https://mikelbarbershop.example' // TODO: set the real domain when deployed
const BRAND = '{{BUSINESS_NAME}}'

interface SeoProps {
  title: string
  description: string
  /** Path beginning with "/". Used for canonical + og:url. */
  path?: string
  jsonLd?: object | object[]
}

function upsertMeta(key: string, attr: 'name' | 'property', content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function Seo({ title, description, path = '/', jsonLd }: SeoProps) {
  useEffect(() => {
    const fullTitle = title.includes(BRAND) ? title : `${title} — ${BRAND}`
    const url = `${SITE_URL}${path}`

    document.title = fullTitle
    upsertMeta('description', 'name', description)
    upsertLink('canonical', url)

    upsertMeta('og:title', 'property', fullTitle)
    upsertMeta('og:description', 'property', description)
    upsertMeta('og:url', 'property', url)
    upsertMeta('twitter:title', 'name', fullTitle)
    upsertMeta('twitter:description', 'name', description)

    // Per-route JSON-LD (kept separate from the static block in index.html)
    const SCRIPT_ID = 'route-jsonld'
    const existing = document.getElementById(SCRIPT_ID)
    if (jsonLd) {
      const script = existing ?? document.createElement('script')
      script.id = SCRIPT_ID
      script.setAttribute('type', 'application/ld+json')
      script.textContent = JSON.stringify(jsonLd)
      if (!existing) document.head.appendChild(script)
    } else if (existing) {
      existing.remove()
    }
  }, [title, description, path, jsonLd])

  return null
}
