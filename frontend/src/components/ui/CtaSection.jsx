import { Link } from 'react-router-dom'
import { brand } from '../../data.js'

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

export default function CtaSection({
  eyebrow = 'Start a Project',
  heading = 'Ready to build something meaningful?',
  description = 'Tell us about your website, custom software, design or AI automation goals. Direct response from the founder.',
  primaryLabel = 'Start a Project',
  preset = null,
}) {
  return (
    <section className="relative overflow-x-clip border-t border-line bg-[#0C1526] px-5 py-20 sm:px-6 sm:py-24 lg:px-8 [html[data-theme='light']_&]:bg-offwhite">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-accent-text">
              {eyebrow}
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.4vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground">
              {heading}
            </h2>
            <p className="max-w-xl text-[clamp(1rem,1.2vw,1.125rem)] leading-[1.65] text-secondary">
              {description}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Link
              to="/contact"
              state={preset ? { inquiryPreset: preset } : undefined}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 py-3 text-[14.5px] font-semibold text-navy transition-colors duration-200 hover:bg-[#47DEF2]"
            >
              <span>{primaryLabel}</span>
              <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href={brand.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-line-strong px-5 py-3 text-[14.5px] font-medium text-foreground transition-colors duration-200 hover:border-foreground hover:bg-surface"
            >
              <span>Chat on WhatsApp</span>
              <DiagonalArrow className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
