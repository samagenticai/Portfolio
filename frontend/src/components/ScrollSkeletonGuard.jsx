import { useEffect, useRef, useState } from 'react'

/**
 * Velocity-aware fast-scroll skeleton shimmer overlay.
 * - Keeps real semantic HTML in the DOM for SEO & zero layout shift.
 * - When the user scrolls rapidly into an unseen section, briefly shows a crisp
 *   shimmer skeleton while the browser paints, then settles smoothly into content.
 */
export default function ScrollSkeletonGuard({ children, variant = 'cards' }) {
  const hostRef = useRef(null)
  const [skeleton, setSkeleton] = useState(false)
  const revealedRef = useRef(false)

  useEffect(() => {
    const el = hostRef.current
    if (!el || revealedRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealedRef.current = true
      return
    }

    let lastY = window.scrollY
    let lastT = performance.now()
    let fastScrolling = false
    let settleTimer = 0
    let releaseTimer = 0

    const onScroll = () => {
      const now = performance.now()
      const dy = Math.abs(window.scrollY - lastY)
      const dt = Math.max(16, now - lastT)
      const velocity = (dy / dt) * 16 // px per frame
      lastY = window.scrollY
      lastT = now

      if (velocity > 36) {
        fastScrolling = true
      }

      clearTimeout(settleTimer)
      settleTimer = setTimeout(() => {
        fastScrolling = false
        if (revealedRef.current) {
          setSkeleton(false)
        }
      }, 150)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || revealedRef.current) continue
          revealedRef.current = true
          observer.disconnect()

          if (fastScrolling) {
            setSkeleton(true)
            releaseTimer = setTimeout(() => {
              setSkeleton(false)
            }, 220)
          }
        }
      },
      { rootMargin: '120px 0px' },
    )

    window.addEventListener('scroll', onScroll, { passive: true })
    observer.observe(el)

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
      clearTimeout(settleTimer)
      clearTimeout(releaseTimer)
    }
  }, [])

  return (
    <div ref={hostRef} className="relative">
      <div className={skeleton ? 'opacity-20 transition-opacity duration-200' : 'opacity-100 transition-opacity duration-300'}>
        {children}
      </div>

      {skeleton && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-center rounded-3xl bg-[#05060f]/75 p-4 backdrop-blur-md sm:p-6"
        >
          <div className="mb-4 space-y-2.5">
            <div className="skeleton-shimmer h-3 w-24 rounded-full" />
            <div className="skeleton-shimmer h-7 w-56 max-w-full rounded-xl" />
            <div className="skeleton-shimmer h-4 w-72 max-w-full rounded-lg" />
          </div>

          {variant === 'form' ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="skeleton-shimmer h-11 rounded-xl" />
              <div className="skeleton-shimmer h-11 rounded-xl" />
              <div className="skeleton-shimmer h-24 rounded-xl sm:col-span-2" />
              <div className="skeleton-shimmer h-11 w-44 rounded-xl" />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="skeleton-shimmer h-44 rounded-2xl border border-white/[0.06]" />
              <div className="skeleton-shimmer hidden h-44 rounded-2xl border border-white/[0.06] md:block" />
              <div className="skeleton-shimmer hidden h-44 rounded-2xl border border-white/[0.06] md:block" />
            </div>
          )}
        </div>
      )}
    </div>
  )
}
