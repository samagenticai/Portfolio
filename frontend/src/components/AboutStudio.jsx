import { Link } from 'react-router-dom'
import { brand } from '../data.js'

const DIFFERENTIATORS = [
  {
    no: '01',
    title: 'Direct Communication',
    detail: 'Talk directly with the founder building your site — zero agency handoff layers.',
  },
  {
    no: '02',
    title: 'Transparent Planning',
    detail: 'Clear deliverables, honest scope and steady updates from discovery to launch.',
  },
  {
    no: '03',
    title: 'Ongoing Support',
    detail: 'Dependable maintenance, updates and technical help as your business grows.',
  },
]

function DiagonalArrow({ className = 'h-3.5 w-3.5' }) {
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
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
      {/* LEFT: Compact Unobstructed Founder Portrait */}
      <div className="lg:col-span-4">
        <figure className="mx-auto max-w-[340px] lg:max-w-none">
          <div className="overflow-hidden rounded-[14px] bg-surface">
            <img
              src={brand.photo || '/founder.webp'}
              alt={`Syed Ahmad Mohayyudin — Founder & Lead Developer at ${brand.name}`}
              loading="lazy"
              width="720"
              height="900"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>

          <figcaption className="mt-3.5 flex items-baseline justify-between gap-3 border-t border-line pt-3">
            <div>
              <p className="font-display text-[15.5px] font-bold tracking-[-0.02em] text-foreground">
                Syed Ahmad Mohayyudin
              </p>
              <p className="mt-0.5 text-[13px] text-secondary">
                Founder &amp; Lead Developer
              </p>
            </div>
            <span className="shrink-0 text-[11.5px] font-medium text-secondary">
              Multan, Pakistan
            </span>
          </figcaption>
        </figure>
      </div>

      {/* RIGHT: Compact Editorial Introduction & Differentiators */}
      <div className="min-w-0 space-y-6 lg:col-span-8">
        <div className="space-y-3">
          <p className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-accent-text">
            About Us
          </p>

          <h2
            id="about-heading"
            className="font-display text-[clamp(1.85rem,3.3vw,2.95rem)] font-extrabold leading-[1.08] tracking-[-0.032em] text-foreground"
          >
            Founder-led craft, built for real business outcomes.
          </h2>

          <p className="max-w-2xl text-[15.5px] leading-[1.68] text-secondary sm:text-[16px]">
            Syed Ahmad Digital is a founder-led digital agency based in Multan, Pakistan. We combine full-stack web engineering, clean design, SEO and practical AI automation to help businesses earn trust and work smarter.
          </p>
        </div>

        {/* Compact Three-Column Hairline Differentiators */}
        <div className="grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {DIFFERENTIATORS.map((item) => (
            <div key={item.no} className="py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0">
              <span className="text-[11.5px] font-semibold tabular-nums text-accent-text">
                {item.no}
              </span>
              <h3 className="mt-1.5 font-display text-[15.5px] font-bold tracking-[-0.015em] text-foreground">
                {item.title}
              </h3>
              <p className="mt-1 text-[13.5px] leading-[1.58] text-secondary">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Compact Primary & Secondary Actions */}
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <Link
            to="/about"
            className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-brand px-5 py-2.5 text-[14px] font-semibold text-navy transition-colors duration-200 hover:bg-[#47DEF2]"
          >
            <span>More About Us</span>
            <span
              className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              →
            </span>
          </Link>

          <Link
            to="/contact"
            className="group inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-[10px] border border-line-strong px-5 py-2.5 text-[14px] font-medium text-foreground transition-colors duration-200 hover:border-foreground hover:bg-surface"
          >
            <span>Let&apos;s Work Together</span>
            <DiagonalArrow className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <a
            href={linkedinHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 text-[14px] font-medium text-secondary transition-colors hover:text-accent-text"
          >
            <span>LinkedIn</span>
            <DiagonalArrow className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  )
}
