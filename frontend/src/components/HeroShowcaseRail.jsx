import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const SHOWCASE_PROJECTS = [
  {
    id: 'laila-shamsi',
    slug: 'laila-shamsi',
    name: "UMI'Z WORLD (Laila Shamsi)",
    category: 'MERN E-Commerce · lailashamsi.com',
    desktopImage: '/portfolio/laila-shamsi-desktop.webp',
    desktopSrcSet: '/portfolio/laila-shamsi-desktop-768.webp 768w, /portfolio/laila-shamsi-desktop.webp 1280w',
    mobileImage: '/portfolio/laila-shamsi-mobile.webp',
    mobileSrcSet: '/portfolio/laila-shamsi-mobile-260.webp 260w, /portfolio/laila-shamsi-mobile.webp 390w',
    live: 'https://www.lailashamsi.com/',
  },
  {
    id: 'pulse-social',
    slug: 'pulse-social',
    name: 'Pulse Social',
    category: 'Full-Stack Web Application',
    desktopImage: '/portfolio/pulse-social.webp',
    desktopSrcSet: '/portfolio/pulse-social-768.webp 768w, /portfolio/pulse-social.webp 1280w',
    mobileImage: '/portfolio/pulse-social-mobile.webp',
    live: 'https://code-alpha-social-media-app-psi.vercel.app/',
  },
  {
    id: 'grit-digital',
    slug: 'grit-digital',
    name: 'Grit Digital',
    category: 'Digital & AI Agency Website',
    desktopImage: '/portfolio/grit-digital.webp',
    desktopSrcSet: '/portfolio/grit-digital-768.webp 768w, /portfolio/grit-digital.webp 1200w',
    mobileImage: null,
    live: null,
  },
]

function ArrowIcon({ direction = 'right', className = 'h-4 w-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === 'left' ? (
        <path d="M10.5 3.5 6 8l4.5 4.5" />
      ) : direction === 'diag' ? (
        <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
      ) : (
        <path d="M5.5 3.5 10 8l-4.5 4.5" />
      )}
    </svg>
  )
}

function ProjectSurfaceLink({ project, className, style, ariaLabel, children }) {
  if (project.live) {
    return (
      <a
        href={project.live}
        target="_blank"
        rel="noreferrer"
        aria-label={ariaLabel}
        className={className}
        style={style}
      >
        {children}
      </a>
    )
  }

  return (
    <Link to={`/work/${project.slug}`} aria-label={ariaLabel} className={className} style={style}>
      {children}
    </Link>
  )
}

export default function HeroShowcaseRail() {
  const [index, setIndex] = useState(0)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const stageRef = useRef(null)

  const active = SHOWCASE_PROJECTS[index]
  const total = SHOWCASE_PROJECTS.length

  const prev = () => setIndex((i) => (i - 1 + total) % total)
  const next = () => setIndex((i) => (i + 1) % total)

  const handleMouseMove = (e) => {
    if (typeof window === 'undefined') return
    if (window.innerWidth < 1024) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setOffset({ x: nx * 10, y: ny * 8 })
  }

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  const counterLabel = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`

  return (
    <div
      ref={stageRef}
      data-hero="visual"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full min-w-0"
    >
      {/* Composition Stage: Desktop Browser Mockup + Overlapping Real Mobile Preview */}
      <div className="relative pb-6 pr-3 sm:pb-8 sm:pr-5">
        <ProjectSurfaceLink
          key={active.id}
          project={active}
          ariaLabel={
            active.live
              ? `Open ${active.name} live website`
              : `View ${active.name} case study`
          }
          className="group block overflow-hidden rounded-[12px] border border-line bg-surface shadow-[0_24px_64px_rgba(0,0,0,0.22)] transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${offset.x * 0.45}px, ${offset.y * 0.45}px, 0)`,
          }}
        >
          <div className="flex h-8 items-center gap-1.5 border-b border-line bg-canvas-subtle px-3.5">
            <span className="h-2 w-2 rounded-full bg-secondary/35" />
            <span className="h-2 w-2 rounded-full bg-secondary/35" />
            <span className="h-2 w-2 rounded-full bg-secondary/35" />
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
            <img
              src={active.desktopImage}
              srcSet={active.desktopSrcSet}
              sizes="(max-width: 1024px) 92vw, 46vw"
              alt={`${active.name} desktop interface`}
              width="1280"
              height="800"
              fetchPriority="high"
              decoding="async"
              className="hero-fade h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </ProjectSurfaceLink>

        {/* Overlapping Real Mobile Preview (Rendered only when real mobile capture exists) */}
        {active.mobileImage && (
          <ProjectSurfaceLink
            project={active}
            ariaLabel={`Open ${active.name} mobile experience`}
            className="absolute right-0 bottom-0 z-10 block w-[28%] min-w-[96px] max-w-[162px] overflow-hidden rounded-[18px] border border-line-strong bg-navy p-[4px] shadow-[0_20px_48px_rgba(0,0,0,0.42)] transition-transform duration-300 ease-out sm:rounded-[22px] sm:p-[5px]"
            style={{
              transform: `translate3d(${offset.x * -0.8}px, ${offset.y * -0.7}px, 0)`,
            }}
          >
            <div className="relative aspect-[9/18] w-full overflow-hidden rounded-[14px] bg-navy sm:rounded-[17px]">
              <img
                src={active.mobileImage}
                srcSet={active.mobileSrcSet}
                sizes="(max-width: 640px) 110px, 162px"
                alt={`${active.name} mobile interface`}
                width="390"
                height="780"
                decoding="async"
                className="hero-fade h-full w-full object-cover object-top"
              />
            </div>
          </ProjectSurfaceLink>
        )}
      </div>

      {/* Minimal Editorial Caption + Project Counter & Controls */}
      <div className="mt-2 flex items-center justify-between gap-4 border-t border-line pt-4">
        <Link to={`/work/${active.slug}`} className="group min-w-0">
          <p className="flex items-center gap-1.5 font-display text-[15px] font-bold tracking-[-0.015em] text-foreground transition-colors group-hover:text-accent-text">
            <span className="truncate">{active.name}</span>
            <ArrowIcon
              direction="diag"
              className="h-3.5 w-3.5 shrink-0 text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
            />
          </p>
          <p className="truncate text-[13px] text-secondary">{active.category}</p>
        </Link>

        <div className="flex shrink-0 items-center gap-3">
          <span className="text-xs font-medium tabular-nums tracking-[0.08em] text-secondary">
            {counterLabel}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous project"
              className="grid h-9 w-9 place-content-center rounded-[8px] border border-line text-secondary transition-colors duration-200 hover:border-line-strong hover:bg-surface hover:text-foreground"
            >
              <ArrowIcon direction="left" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next project"
              className="grid h-9 w-9 place-content-center rounded-[8px] border border-line text-secondary transition-colors duration-200 hover:border-line-strong hover:bg-surface hover:text-foreground"
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
