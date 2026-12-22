import { useEffect, useRef, useState } from 'react'

const STAGES = [
  {
    no: '01',
    title: 'Discover',
    description: 'We understand your business, goals and customers.',
  },
  {
    no: '02',
    title: 'Design',
    description: 'We create the visual direction and user experience.',
  },
  {
    no: '03',
    title: 'Develop',
    description: 'We build, integrate and test your solution.',
  },
  {
    no: '04',
    title: 'Launch & Support',
    description: 'We launch your project and provide ongoing support.',
  },
]

function DiagonalArrow({ className = 'h-4 w-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  )
}

export default function ProcessAndPackages({ onRequestQuote }) {
  const sectionRef = useRef(null)
  const [progress, setProgress] = useState(() => {
    if (typeof window === 'undefined') return 1
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.25
  })

  // Subtle scroll-based timeline progress fill (respects prefers-reduced-motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let rafId = 0
    const computeProgress = () => {
      rafId = 0
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      // Start filling as section enters lower 82% of viewport; complete around upper 32%
      const start = vh * 0.82
      const end = vh * 0.22
      const raw = (start - rect.top) / Math.max(1, start - end)
      const clamped = Math.max(0.18, Math.min(1, raw))
      setProgress(clamped)
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(computeProgress)
    }

    computeProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const handleStartProject = () => {
    onRequestQuote?.({
      service: 'Website Development',
      message: 'Ready to start a new project. Please share how we can kick off discovery.',
    })
  }

  return (
    <div ref={sectionRef} className="space-y-14 md:space-y-20">
      {/* Header */}
      <div className="max-w-2xl space-y-3">
        <p className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-accent-text">
          Process
        </p>
        <h2
          id="process-heading"
          className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.032em] text-foreground"
        >
          From idea to launch.
        </h2>
      </div>

      {/* DESKTOP (md+): Minimal Horizontal Editorial Timeline */}
      <div className="hidden md:block">
        <div className="relative">
          {/* Connecting Horizontal Line + Subtle Scroll Progress */}
          <div
            className="relative mb-10 h-px w-full bg-line"
            aria-hidden="true"
          >
            <div
              className="absolute inset-y-0 left-0 h-[1.5px] bg-brand transition-[width] duration-150 ease-out"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>

          <ol className="grid grid-cols-4 gap-8 lg:gap-12">
            {STAGES.map((stage, idx) => {
              const stageThreshold = idx / (STAGES.length - 1)
              const reached = progress >= stageThreshold - 0.08
              return (
                <li key={stage.no} className="relative min-w-0">
                  {/* Minimal Milestone Node aligned directly onto the horizontal line above */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-[45px] left-0 h-2.5 w-2.5 rounded-full border transition-colors duration-300 ${
                      reached
                        ? 'border-brand bg-brand'
                        : 'border-line-strong bg-canvas'
                    }`}
                  />

                  <span
                    className={`block font-display text-[clamp(2.5rem,3.8vw,3.5rem)] font-extrabold leading-none tracking-[-0.04em] tabular-nums transition-colors duration-300 ${
                      reached ? 'text-accent-text' : 'text-foreground/20'
                    }`}
                  >
                    {stage.no}
                  </span>

                  <h3 className="mt-5 font-display text-[clamp(1.25rem,1.6vw,1.5rem)] font-bold tracking-[-0.02em] text-foreground">
                    {stage.title}
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-[1.65] text-secondary">
                    {stage.description}
                  </p>
                </li>
              )
            })}
          </ol>
        </div>
      </div>

      {/* MOBILE (< md): Clean Vertical Editorial Timeline */}
      <div className="relative pl-8 md:hidden">
        {/* Vertical Connecting Line + Scroll Progress */}
        <div
          className="absolute top-2 bottom-2 left-[5px] w-px bg-line"
          aria-hidden="true"
        >
          <div
            className="w-[1.5px] bg-brand transition-[height] duration-150 ease-out"
            style={{ height: `${Math.round(progress * 100)}%` }}
          />
        </div>

        <ol className="space-y-10">
          {STAGES.map((stage, idx) => {
            const stageThreshold = idx / (STAGES.length - 1)
            const reached = progress >= stageThreshold - 0.08
            return (
              <li key={stage.no} className="relative min-w-0">
                <span
                  aria-hidden="true"
                  className={`absolute top-2 -left-[31px] h-2.5 w-2.5 rounded-full border transition-colors duration-300 ${
                    reached
                      ? 'border-brand bg-brand'
                      : 'border-line-strong bg-canvas'
                  }`}
                />

                <span
                  className={`block font-display text-[2.25rem] font-extrabold leading-none tracking-[-0.04em] tabular-nums ${
                    reached ? 'text-accent-text' : 'text-foreground/25'
                  }`}
                >
                  {stage.no}
                </span>

                <h3 className="mt-3 font-display text-[1.25rem] font-bold tracking-[-0.02em] text-foreground">
                  {stage.title}
                </h3>

                <p className="mt-1.5 text-[15px] leading-[1.65] text-secondary">
                  {stage.description}
                </p>
              </li>
            )
          })}
        </ol>
      </div>

      {/* Single Clear CTA Footer Strip */}
      <div className="flex flex-col items-start justify-between gap-5 border-t border-line pt-10 sm:flex-row sm:items-center">
        <p className="max-w-lg text-[15.5px] leading-relaxed text-secondary">
          Have a project in mind? Let&apos;s map out the right approach together.
        </p>

        <button
          type="button"
          onClick={handleStartProject}
          className="group inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-[10px] bg-brand px-6 py-3 text-[14.5px] font-semibold text-navy transition-colors duration-200 hover:bg-[#47DEF2] sm:w-auto"
        >
          <span>Start a Project</span>
          <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </div>
  )
}
