function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/* Native zero-overhead smooth scrolling (no continuous rAF loop or heavy GSAP ticker). */
export function initScroll() {
  if (!prefersReducedMotion()) {
    document.documentElement.style.scrollBehavior = 'smooth'
  }
  return () => {
    document.documentElement.style.scrollBehavior = ''
  }
}

export function scrollToId(id) {
  const behavior = prefersReducedMotion() ? 'auto' : 'smooth'
  if (id === 'hero') {
    window.scrollTo({ top: 0, behavior })
    return
  }
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior, block: 'start' })
}

export function pauseScroll() {
  document.documentElement.style.overflow = 'hidden'
}

export function resumeScroll() {
  document.documentElement.style.overflow = ''
}
