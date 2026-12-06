import { useEffect, useRef, useState } from 'react'
import { scrollToId } from '../lib/scroll.js'

const SIZE = 46
const STROKE = 2
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function BackToTop({ hidden = false }) {
  const [visible, setVisible] = useState(false)
  const ringRef = useRef(null)

  useEffect(() => {
    let rafId = 0
    let lastVisible = false

    const update = () => {
      rafId = 0
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0

      if (ringRef.current) {
        ringRef.current.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress))
      }

      const nextVisible = scrollTop > 300
      if (nextVisible !== lastVisible) {
        lastVisible = nextVisible
        setVisible(nextVisible)
      }
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const show = visible && !hidden

  return (
    <button
      type="button"
      onClick={() => scrollToId('hero')}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
      className={`group fixed right-4 z-40 grid h-[46px] w-[46px] place-content-center rounded-full bg-[#070b18]/85 text-white shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-[opacity,transform,background-color,box-shadow] duration-300 ease-out active:scale-95 hover:bg-[#0b1226] hover:shadow-[0_14px_36px_rgba(103,232,249,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 sm:right-7 ${
        show
          ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
          : 'pointer-events-none translate-y-3 scale-90 opacity-0'
      }`}
    >
      {/* Circular Live Scroll Progress Ring */}
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="pointer-events-none absolute inset-0 -rotate-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="btt-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#5eead4" />
          </linearGradient>
        </defs>
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth={STROKE}
        />
        <circle
          ref={ringRef}
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="url(#btt-ring-grad)"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
        />
      </svg>

      {/* Crisp Up Arrow */}
      <svg
        className="relative h-[18px] w-[18px] text-white/90 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10 15.5V4.5" />
        <path d="M5.5 9 10 4.5 14.5 9" />
      </svg>
    </button>
  )
}
