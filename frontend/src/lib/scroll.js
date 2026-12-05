import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis = null

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/* Smooth scrolling wired into GSAP's ticker so ScrollTrigger stays in sync. */
export function initScroll() {
  if (prefersReducedMotion()) {
    document.documentElement.style.scrollBehavior = 'smooth'
    return () => {
      document.documentElement.style.scrollBehavior = ''
    }
  }

  lenis = new Lenis({
    lerp: 0.08,
    duration: 1.15,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.15,
    syncTouch: false,
  })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t) => lenis?.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToId(id) {
  const el = id === 'hero' ? 0 : document.getElementById(id)
  if (el === null) return
  if (lenis) lenis.scrollTo(el, { duration: 1.15, easing: (x) => 1 - Math.pow(1 - x, 3) })
  else if (el === 0) window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

export function pauseScroll() {
  lenis?.stop()
}

export function resumeScroll() {
  lenis?.start()
}
