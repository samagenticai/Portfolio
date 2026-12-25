import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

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

export function RevealFrame({ children, className = '', delay = 0 }) {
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

export default function PortfolioShowcase({ projects = [] }) {
  // Concise Homepage Featured Work: display only the 3–4 strongest verified builds
  const featured = projects.filter((p) => p && p.featured !== false).slice(0, 4)
  const primaryPair = featured.slice(0, 2)
  const featuredThird = featured[2] || null
  const featuredFourth = featured[3] || null

  const renderProjectCard = (item, idx, { offsetClass = '' } = {}) => {
    const detailPath = `/work/${item.slug || item._id}`

    return (
      <RevealFrame key={item._id || item.slug} delay={idx * 90} className={offsetClass}>
        <article className="group">
          <Link
            to={detailPath}
            aria-label={`View ${item.title} project`}
            className="block w-full overflow-hidden rounded-[14px] bg-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:rounded-[16px]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[16/10]">
              {item.coverImage ? (
                <img
                  src={item.coverImage}
                  srcSet={item.coverSrcSet}
                  sizes="(max-width: 768px) 92vw, 48vw"
                  alt={`${item.title} (${item.category})`}
                  loading="lazy"
                  decoding="async"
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
          </Link>

          <div className="mt-3 flex items-start justify-between gap-3 sm:mt-5 sm:gap-4">
            <div className="min-w-0">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-secondary sm:text-[12px]">
                {item.category}
              </p>
              <h3 className="mt-1 font-display text-[19px] font-bold leading-snug tracking-[-0.02em] text-foreground sm:mt-1.5 sm:text-[clamp(1.25rem,1.8vw,1.6rem)]">
                <Link to={detailPath} className="transition-colors hover:text-accent-text">
                  {item.title}
                </Link>
              </h3>
              <p className="mt-1 hidden max-w-lg text-[14.5px] leading-[1.6] text-secondary sm:mt-2 sm:block">
                {item.shortDescription || item.workSummary || item.goal}
              </p>
            </div>

            <Link
              to={detailPath}
              className="group/link inline-flex min-h-[44px] shrink-0 items-center gap-1 whitespace-nowrap text-[13.5px] font-medium text-foreground transition-colors hover:text-accent-text sm:mt-1 sm:min-h-0 sm:gap-1.5 sm:text-[14px]"
            >
              <span>View Project</span>
              <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </Link>
          </div>
        </article>
      </RevealFrame>
    )
  }

  return (
    <div className="space-y-8 sm:space-y-14 md:space-y-20">
      {/* Primary Asymmetrical Pair */}
      <div className="grid grid-cols-1 gap-y-7 sm:gap-y-10 md:grid-cols-2 md:gap-x-10 lg:gap-x-14">
        {primaryPair.map((item, idx) =>
          renderProjectCard(item, idx, {
            offsetClass: idx === 1 ? 'md:mt-14' : '',
          }),
        )}
      </div>

      {/* Third Project: Wide Editorial Feature (or Paired with Fourth when 4 exist) */}
      {featuredThird && !featuredFourth && (
        <RevealFrame delay={120}>
          <article className="group grid grid-cols-1 items-center gap-3 sm:gap-6 md:grid-cols-12 md:gap-10 lg:gap-14">
            <Link
              to={`/work/${featuredThird.slug || featuredThird._id}`}
              aria-label={`View ${featuredThird.title} project`}
              className="block w-full overflow-hidden rounded-[14px] bg-navy sm:rounded-[16px] md:col-span-7 lg:col-span-8"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[16/10]">
                <img
                  src={featuredThird.coverImage}
                  srcSet={featuredThird.coverSrcSet}
                  sizes="(max-width: 768px) 92vw, 60vw"
                  alt={`${featuredThird.title} (${featuredThird.category})`}
                  loading="lazy"
                  decoding="async"
                  width="1280"
                  height="800"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
              </div>
            </Link>

            <div className="flex min-w-0 items-start justify-between gap-3 md:col-span-5 md:block md:space-y-4 lg:col-span-4">
              <div className="min-w-0">
                <p className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-secondary sm:text-[12px]">
                  {featuredThird.category}
                </p>
                <h3 className="mt-1 font-display text-[19px] font-bold leading-snug tracking-[-0.02em] text-foreground sm:mt-2 sm:text-[clamp(1.45rem,2.2vw,2rem)] sm:leading-[1.15]">
                  <Link
                    to={`/work/${featuredThird.slug || featuredThird._id}`}
                    className="transition-colors hover:text-accent-text"
                  >
                    {featuredThird.title}
                  </Link>
                </h3>
                <p className="mt-2 hidden text-[15px] leading-[1.65] text-secondary md:mt-3 md:block">
                  {featuredThird.shortDescription || featuredThird.workSummary || featuredThird.goal}
                </p>
              </div>

              <div className="shrink-0 md:pt-1">
                <Link
                  to={`/work/${featuredThird.slug || featuredThird._id}`}
                  className="group/link inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap text-[13.5px] font-medium text-foreground transition-colors hover:text-accent-text md:min-h-0 md:gap-1.5 md:text-[14.5px] md:font-semibold"
                >
                  <span>View Project</span>
                  <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </article>
        </RevealFrame>
      )}

      {featuredThird && featuredFourth && (
        <div className="grid grid-cols-1 gap-y-7 sm:gap-y-10 md:grid-cols-2 md:gap-x-10 lg:gap-x-14">
          {renderProjectCard(featuredThird, 2)}
          {renderProjectCard(featuredFourth, 3, { offsetClass: 'md:mt-14' })}
        </div>
      )}

      {/* Prominent CTA to Dedicated All Work Gallery */}
      <div className="flex flex-col items-start justify-between gap-3.5 border-t border-line pt-6 sm:flex-row sm:items-center sm:gap-4 sm:pt-10">
        <p className="text-[14.5px] leading-[1.55] text-secondary sm:text-[15px]">
          Want to browse by category, full-stack products and studio explorations?
        </p>
        <Link
          to="/work"
          className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[10px] bg-brand px-5 py-2.5 text-[14px] font-semibold text-navy transition-colors duration-200 hover:bg-[#47DEF2] sm:min-h-[48px] sm:px-6 sm:py-3 sm:text-[14.5px]"
        >
          <span>View All Work</span>
          <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  )
}
