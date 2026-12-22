import { Link } from 'react-router-dom'
import { brand } from '../data.js'

const DIFFERENTIATORS = [
  {
    no: '01',
    title: 'Direct Communication',
    detail: 'You work directly with the founder building your project, never handed off through layers.',
  },
  {
    no: '02',
    title: 'Transparent Project Planning',
    detail: 'Clear deliverables, honest scope and straightforward progress updates at every step.',
  },
  {
    no: '03',
    title: 'Ongoing Support',
    detail: 'Reliable post-launch maintenance, updates and technical help whenever your business grows.',
  },
]

function DiagonalArrow({ className = 'h-4 w-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  )
}

export default function AboutStudio() {
  const linkedinHref =
    brand.socials.find((s) => s.id === 'linkedin')?.href ||
    'https://www.linkedin.com/in/syed-ahmad-mohayyudin/'

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-20">
      {/* LEFT: Clean Unobstructed Founder Portrait */}
      <div className="lg:col-span-5">
        <figure className="mx-auto max-w-[420px] lg:max-w-none">
          <div className="overflow-hidden rounded-[16px] bg-surface">
            <img
              src={brand.photo || '/founder.webp'}
              alt={`Syed Ahmad Mohayyudin — Founder & Lead Developer at ${brand.name}`}
              loading="lazy"
              width="720"
              height="900"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>

          <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-3.5">
            <div>
              <p className="font-display text-[17px] font-bold tracking-[-0.02em] text-foreground">
                Syed Ahmad Mohayyudin
              </p>
              <p className="mt-0.5 text-[13.5px] text-secondary">
                Founder &amp; Lead Developer
              </p>
            </div>
            <span className="text-xs font-medium text-secondary">
              Multan, Pakistan
            </span>
          </figcaption>
        </figure>
      </div>

      {/* RIGHT: Editorial Founder Introduction & Differentiators */}
      <div className="min-w-0 space-y-8 lg:col-span-7">
        <div className="space-y-4">
          <p className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-accent-text">
            About
          </p>

          <h2
            id="about-heading"
            className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.032em] text-foreground"
          >
            Meet the founder behind the work.
          </h2>

          <p className="max-w-xl text-[clamp(1.0625rem,1.2vw,1.15rem)] leading-[1.68] text-secondary">
            Syed Ahmad Digital is a founder-led development, design, digital marketing and AI automation agency based in Multan, Pakistan. We help businesses build a stronger online presence and work smarter through thoughtful engineering and practical digital solutions.
          </p>
        </div>

        {/* Three Concise Differentiators */}
        <div className="divide-y divide-line border-y border-line">
          {DIFFERENTIATORS.map((item) => (
            <div key={item.no} className="flex items-baseline gap-5 py-4.5">
              <span className="text-xs font-semibold tabular-nums text-accent-text">
                {item.no}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[17px] font-bold tracking-[-0.015em] text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-secondary">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Actions */}
        <div className="flex flex-wrap items-center gap-5 pt-1">
          <Link
            to="/contact"
            className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 py-3 text-[14.5px] font-semibold text-navy transition-colors duration-200 hover:bg-[#47DEF2]"
          >
            <span>Let&apos;s Work Together</span>
            <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            to="/team"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-medium text-foreground transition-colors hover:text-accent-text"
          >
            <span>How We Team Up →</span>
          </Link>

          <a
            href={linkedinHref}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-medium text-secondary transition-colors hover:text-accent-text"
          >
            <span>LinkedIn</span>
            <DiagonalArrow className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </div>
  )
}
