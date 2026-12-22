import { useEffect } from 'react'
import { brand } from '../../data.js'

function setMeta(selector, attrName, attrVal, content) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrVal)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export default function SEO({
  title,
  description = brand.tagline,
  path = '/',
  image = `${brand.website}/og-image.jpg`,
  noIndex = false,
  jsonLd = null,
}) {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${brand.name}`
      : `${brand.name} | Web Development, Design, Marketing & AI Automation`
    const normalizedPath = path.startsWith('/') ? path : `/${path}`
    const canonicalUrl = `${brand.website}${normalizedPath === '/' ? '/' : normalizedPath}`

    document.title = fullTitle

    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[name="robots"]', 'name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow')

    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', brand.name)
    setMeta('meta[property="og:image"]', 'property', 'og:image', image)

    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    setMeta('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl)
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', canonicalUrl)

    // Inject route-specific JSON-LD schemas cleanly (and remove stale route schemas)
    const existingScripts = document.head.querySelectorAll('script[data-seo-jsonld="true"]')
    existingScripts.forEach((node) => node.remove())

    const created = []
    if (serializedJsonLd) {
      const parsed = JSON.parse(serializedJsonLd)
      const list = Array.isArray(parsed) ? parsed : [parsed]
      list.forEach((entry) => {
        if (!entry) return
        const script = document.createElement('script')
        script.type = 'application/ld+json'
        script.dataset.seoJsonld = 'true'
        script.textContent = JSON.stringify(entry)
        document.head.appendChild(script)
        created.push(script)
      })
    }

    return () => {
      created.forEach((node) => node.remove())
    }
  }, [title, description, path, image, noIndex, serializedJsonLd])

  return null
}
