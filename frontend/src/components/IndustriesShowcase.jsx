import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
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

export default function IndustriesShowcase({
  industries = [],
  onRequestQuote,
  showViewAll = true,
}) {
  const [selected, setSelected] = useState(null)
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!selected) return undefined
    document.body.style.overflow = 'hidden'
    pauseScroll()
    closeBtnRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      resumeScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [selected])

  const handleInquire = (ind) => {
    onRequestQuote?.({
      businessType: ind.businessPreset,
      service: ind.servicePreset || 'Website & Software Development',
      message: `Industry: ${ind.title}. Looking to build or upgrade our digital presence. Please share tailored solutions.`,
    })
    setSelected(null)
  }

  return (
    <div className="space-y-6 sm:space-y-10">
      {/* Two-Column Image-Led Editorial Grid on Desktop, Compact 200-235px Cards on Mobile */}
      <div className="grid grid-cols-1 gap-3.5 sm:gap-5 md:grid-cols-2 lg:gap-8">
        {industries.map((ind) => {
          const cardContent = (
            <>
              <img
                src={ind.image}
                alt={ind.imageAlt || ind.title}
                loading="lazy"
                decoding="async"
                width="1200"
                height="750"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* Restrained bottom scrim strictly for text legibility */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080F1C]/92 via-[#080F1C]/48 to-transparent transition-opacity duration-300 group-hover:from-[#080F1C]/96"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-4 sm:p-6 md:p-7">
                <span className="text-[11px] font-semibold tabular-nums tracking-[0.14em] text-[#22D3EE]">
                  {ind.code}
                </span>

                <h3 className="mt-0.5 font-display text-[19px] font-bold leading-[1.15] tracking-[-0.025em] text-[#FFFFFF] sm:mt-1 sm:text-[clamp(1.25rem,2.1vw,1.7rem)]">
                  {ind.title}
                </h3>

                <p className="mt-1 line-clamp-2 max-w-md text-[13.5px] leading-[1.48] text-[#D0D5DD] sm:mt-1.5 sm:text-[14.5px] sm:leading-[1.52]">
                  {ind.subtitle}
                </p>

                <span className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#FFFFFF] transition-colors duration-200 group-hover:text-[#22D3EE] sm:mt-3.5 sm:text-[13.5px]">
                  <span>{ind.hasDetailPage ? 'Explore Industry Guide' : 'Explore Solutions'}</span>
                  <DiagonalArrow className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </>
          )

          return (
            <article key={ind.id} className="group">
              {ind.hasDetailPage ? (
                <Link
                  to={`/industries/${ind.slug}`}
                  aria-label={`Explore ${ind.title} solutions`}
                  className="relative block h-[210px] w-full overflow-hidden rounded-[14px] bg-navy text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:h-[235px] sm:rounded-[16px] md:h-auto md:aspect-[16/10]"
                >
                  {cardContent}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setSelected(ind)}
                  aria-label={`Explore solutions for ${ind.title}`}
                  className="relative block h-[210px] w-full overflow-hidden rounded-[14px] bg-navy text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:h-[235px] sm:rounded-[16px] md:h-auto md:aspect-[16/10]"
                >
                  {cardContent}
                </button>
              )}
            </article>
          )
        })}
      </div>

      {/* Prominent View All Industries CTA */}
      {showViewAll && (
        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-[14.5px] text-secondary">
            Explore 24 industries we can serve across websites, custom software, design and AI automation.
          </p>
          <Link
            to="/industries"
            className="group inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-[10px] border border-line-strong px-5 py-2.5 text-[14px] font-semibold text-foreground transition-colors duration-200 hover:border-foreground hover:bg-surface"
          >
            <span>View All Industries</span>
            <DiagonalArrow className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      )}

      {/* Modal for Featured Industries Without Standalone Detail Page (e.g. Retail & E-Commerce) */}
      {selected &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="industry-modal-title"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/80 p-4 backdrop-blur-md sm:p-6 md:p-10"
            onClick={() => setSelected(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-[18px] border border-line bg-canvas shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-8 sm:py-5">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-accent-text">
                    Industry {selected.code}
                  </p>
                  <h3
                    id="industry-modal-title"
                    className="mt-0.5 truncate font-display text-xl font-extrabold tracking-[-0.025em] text-foreground sm:text-2xl"
                  >
                    {selected.title}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close industry solutions"
                  className="grid h-10 w-10 shrink-0 place-content-center rounded-[10px] border border-line text-secondary transition-colors hover:border-line-strong hover:bg-surface hover:text-foreground"
                >
                  <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                    <path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6 p-5 sm:p-8 lg:grid-cols-12 lg:items-start lg:gap-8">
                <div className="lg:col-span-6">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-navy">
                    <img
                      src={selected.image}
                      alt={selected.imageAlt || selected.title}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
                  <div className="space-y-4">
                    <p className="text-[15.5px] leading-[1.65] text-secondary">
                      {selected.subtitle}
                    </p>

                    <div className="border-t border-line pt-4">
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-secondary">
                        Tailored Solutions
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {selected.solutions.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-[14px] leading-snug text-foreground">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
                    <button
                      type="button"
                      onClick={() => handleInquire(selected)}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-[10px] bg-brand px-5 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2] sm:flex-none"
                    >
                      <span>Discuss Your {selected.shortLabel} Project</span>
                      <DiagonalArrow className="h-4 w-4 shrink-0" />
                    </button>
                    <Link
                      to="/services/ecommerce-development"
                      onClick={() => setSelected(null)}
                      className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] border border-line-strong px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground"
                    >
                      E-Commerce Service →
                    </Link>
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
