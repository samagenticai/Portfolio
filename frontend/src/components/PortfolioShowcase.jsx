import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { studioShowcaseItems } from '../data.js'
import { pauseScroll, resumeScroll } from '../lib/scroll.js'

function DiagonalArrow({ className = 'h-4 w-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  )
}

function RevealFrame({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    return (
      window.innerWidth < 768 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  })

  useEffect(() => {
    if (visible) return undefined
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.08 },
    )
    observer.observe(el)

    // Safety fallback so content is never stuck hidden
    const fallback = window.setTimeout(() => setVisible(true), 1200)
    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
    }
  }, [visible])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,transform] duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default function PortfolioShowcase({ projects = [], onRequestQuote }) {
  const [activeCase, setActiveCase] = useState(null)
  const closeBtnRef = useRef(null)

  const clientProjects = projects.filter((p) => p && p.isClientWork !== false)
  const primaryPair = clientProjects.slice(0, 2)
  const featuredThird = clientProjects[2] || null
  const extraProjects = clientProjects.slice(3)

  // Lock background scroll & close case-study modal on Escape
  useEffect(() => {
    if (!activeCase) return undefined
    document.body.style.overflow = 'hidden'
    pauseScroll()
    closeBtnRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveCase(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      resumeScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [activeCase])

  const renderGalleryItem = (item, idx, { offsetClass = '' } = {}) => {
    const hasLive = Boolean(item.live && item.live.trim() && item.live.trim() !== '#')

    return (
      <RevealFrame key={item._id || item.title} delay={idx * 90} className={offsetClass}>
        <article className="group">
          {/* 16:10 Image-First Preview (16px radius, subtle hover zoom) */}
          <button
            type="button"
            onClick={() => setActiveCase(item)}
            aria-label={`Inspect project details for ${item.title}`}
            className="block w-full overflow-hidden rounded-[16px] bg-navy text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              {item.coverImage ? (
                <img
                  src={item.coverImage}
                  alt={`${item.title} — ${item.industry}`}
                  loading="lazy"
                  width="1280"
                  height="800"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
              ) : (
                <div className="grid h-full w-full place-content-center bg-surface text-sm text-secondary">
                  Preview unavailable
                </div>
              )}
            </div>
          </button>

          {/* Clean Editorial Meta Row */}
          <div className="mt-5 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-display text-[clamp(1.25rem,1.8vw,1.6rem)] font-bold leading-snug tracking-[-0.02em] text-foreground">
                {item.slug ? (
                  <Link
                    to={`/work/${item.slug}`}
                    className="transition-colors hover:text-accent-text"
                  >
                    {item.title}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveCase(item)}
                    className="text-left transition-colors hover:text-accent-text"
                  >
                    {item.title}
                  </button>
                )}
              </h3>
              <p className="mt-1 text-[14.5px] text-secondary">{item.industry}</p>
            </div>

            {hasLive ? (
              <a
                href={item.live}
                target="_blank"
                rel="noreferrer"
                className="group/link mt-1 inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-foreground transition-colors hover:text-accent-text"
              >
                <span>View Project</span>
                <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setActiveCase(item)}
                className="group/link mt-1 inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-foreground transition-colors hover:text-accent-text"
              >
                <span>View Project</span>
                <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </button>
            )}
          </div>
        </article>
      </RevealFrame>
    )
  }

  return (
    <div className="space-y-20 md:space-y-28">
      {/* 1) Curated Editorial Two-Column Gallery */}
      <div className="space-y-14 md:space-y-20">
        {/* Primary Asymmetrical Pair (Laila Shamsi + Grit Digital) */}
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-10 lg:gap-x-14">
          {primaryPair.map((item, idx) =>
            renderGalleryItem(item, idx, {
              offsetClass: idx === 1 ? 'md:mt-16' : '',
            }),
          )}
        </div>

        {/* Asymmetrical Wide Editorial Feature (Pulse Social) */}
        {featuredThird && (
          <RevealFrame delay={120}>
            <article className="group grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-10 lg:gap-14">
              <button
                type="button"
                onClick={() => setActiveCase(featuredThird)}
                aria-label={`Inspect project details for ${featuredThird.title}`}
                className="block w-full overflow-hidden rounded-[16px] bg-navy text-left md:col-span-7 lg:col-span-8"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={featuredThird.coverImage}
                    alt={`${featuredThird.title} — ${featuredThird.industry}`}
                    loading="lazy"
                    width="1280"
                    height="800"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </div>
              </button>

              <div className="min-w-0 space-y-4 md:col-span-5 lg:col-span-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-secondary">
                    {featuredThird.industry}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.45rem,2.2vw,2rem)] font-bold leading-[1.15] tracking-[-0.025em] text-foreground">
                    {featuredThird.slug ? (
                      <Link
                        to={`/work/${featuredThird.slug}`}
                        className="transition-colors hover:text-accent-text"
                      >
                        {featuredThird.title}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveCase(featuredThird)}
                        className="text-left transition-colors hover:text-accent-text"
                      >
                        {featuredThird.title}
                      </button>
                    )}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-secondary">
                    {featuredThird.workSummary || featuredThird.goal}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  {featuredThird.live && featuredThird.live !== '#' && (
                    <a
                      href={featuredThird.live}
                      target="_blank"
                      rel="noreferrer"
                      className="group/link inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-foreground transition-colors hover:text-accent-text"
                    >
                      <span>View Project</span>
                      <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  )}
                  {featuredThird.slug ? (
                    <Link
                      to={`/work/${featuredThird.slug}`}
                      className="text-[14px] font-medium text-secondary underline-offset-4 transition-colors hover:text-foreground hover:underline"
                    >
                      Case Study
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveCase(featuredThird)}
                      className="text-[14px] font-medium text-secondary underline-offset-4 transition-colors hover:text-foreground hover:underline"
                    >
                      Project Details
                    </button>
                  )}
                </div>
              </div>
            </article>
          </RevealFrame>
        )}

        {/* Any additional verified client projects */}
        {extraProjects.length > 0 && (
          <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-10 lg:gap-x-14">
            {extraProjects.map((item, idx) => renderGalleryItem(item, idx))}
          </div>
        )}
      </div>

      {/* 2) Clearly Separated Studio Concepts (Editorial Index — Not Client Work) */}
      {studioShowcaseItems.length > 0 && (
        <div className="border-t border-line pt-14 md:pt-16">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-secondary">
                Studio Concepts
              </p>
              <h3 className="mt-2 font-display text-[clamp(1.35rem,2.2vw,1.85rem)] font-bold tracking-[-0.025em] text-foreground">
                Internal explorations &amp; brand systems.
              </h3>
            </div>
            <p className="text-[13.5px] text-secondary">
              Concept directions — distinct from live client work
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {studioShowcaseItems.map((concept, idx) => (
              <div
                key={concept._id}
                className="flex flex-col justify-between gap-5 py-6 md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <div>
                  <span className="text-xs font-medium tabular-nums text-accent-text">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-2.5 font-display text-lg font-bold tracking-[-0.015em] text-foreground">
                    {concept.title}
                  </h4>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-secondary">
                    {concept.industry}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCase(concept)}
                  className="group/c inline-flex w-fit items-center gap-1.5 text-[13.5px] font-medium text-foreground transition-colors hover:text-accent-text"
                >
                  <span>Inspect concept</span>
                  <DiagonalArrow className="h-3.5 w-3.5 transition-transform duration-200 group-hover/c:translate-x-0.5 group-hover/c:-translate-y-0.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3) Portal-Rendered Editorial Case Study Modal (Always above Navbar, no clipping) */}
      {activeCase &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-modal-title"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/80 p-4 backdrop-blur-md sm:p-6 md:p-10"
            onClick={() => setActiveCase(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-5xl overflow-y-auto rounded-[18px] border border-line bg-canvas shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
            >
              {/* Clean Top Header Bar */}
              <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-8 sm:py-5">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-accent-text">
                    {activeCase.isClientWork === false ? 'Studio Concept' : activeCase.industry}
                  </p>
                  <h3
                    id="case-modal-title"
                    className="mt-0.5 truncate font-display text-xl font-extrabold tracking-[-0.025em] text-foreground sm:text-2xl"
                  >
                    {activeCase.title}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setActiveCase(null)}
                  aria-label="Close project details"
                  className="grid h-10 w-10 shrink-0 place-content-center rounded-[10px] border border-line text-secondary transition-colors hover:border-line-strong hover:bg-surface hover:text-foreground"
                >
                  <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                    <path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" />
                  </svg>
                </button>
              </div>

              {/* Editorial Two-Column Body on Desktop (No awkward vertical scroll) */}
              <div
                className={`grid grid-cols-1 gap-6 p-5 sm:p-8 ${
                  activeCase.coverImage ? 'lg:grid-cols-12 lg:items-start lg:gap-9' : ''
                }`}
              >
                {activeCase.coverImage && (
                  <div className="lg:col-span-7">
                    <div className="overflow-hidden rounded-[12px] border border-line bg-navy">
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={activeCase.coverImage}
                          alt={activeCase.title}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div
                  className={`flex flex-col justify-between space-y-6 ${
                    activeCase.coverImage ? 'lg:col-span-5' : 'max-w-2xl'
                  }`}
                >
                  <div className="space-y-5">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-secondary">
                        Overview
                      </p>
                      <p className="mt-2 text-[14.5px] leading-[1.68] text-secondary">
                        {activeCase.workSummary || activeCase.goal}
                      </p>
                    </div>

                    {activeCase.deliverables?.length > 0 && (
                      <div className="border-t border-line pt-4">
                        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-secondary">
                          What Was Delivered
                        </p>
                        <ul className="mt-2.5 space-y-2">
                          {activeCase.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-foreground">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2.5 border-t border-line pt-5 sm:flex-row">
                    {activeCase.live && activeCase.live !== '#' && (
                      <a
                        href={activeCase.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-brand px-4 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
                      >
                        <span>Visit Live Site</span>
                        <DiagonalArrow className="h-4 w-4 shrink-0" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        onRequestQuote?.({
                          service: activeCase.servicePreset || 'Website Development',
                          message: `Interested in a project similar to ${activeCase.title}.`,
                        })
                        setActiveCase(null)
                      }}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center whitespace-nowrap rounded-[10px] border border-line-strong px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
                    >
                      Similar Project
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}
