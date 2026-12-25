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
    <section className="cv-auto relative border-t border-line bg-[#0C1526] px-4 py-12 sm:px-6 sm:py-20 lg:px-8 [html[data-theme='light']_&]:bg-offwhite">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-2xl space-y-2 sm:space-y-3">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-text sm:text-[12.5px]">
              {eyebrow}
            </p>
            <h2 className="font-display text-[clamp(1.625rem,3.4vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground">
              {heading}
            </h2>
            <p className="max-w-xl text-[15px] leading-[1.6] text-secondary sm:text-[clamp(1rem,1.2vw,1.125rem)] sm:leading-[1.65]">
              {description}
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto sm:gap-3">
            <Link
              to="/contact"
              state={preset ? { inquiryPreset: preset } : undefined}
              className="group inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] bg-brand px-4 py-2.5 text-[14px] font-semibold text-navy transition-colors duration-200 hover:bg-[#47DEF2] sm:min-h-[48px] sm:flex-none sm:gap-2 sm:px-6 sm:py-3 sm:text-[14.5px]"
            >
              <span>{primaryLabel}</span>
              <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href={brand.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-line-strong px-4 py-2.5 text-[14px] font-medium text-foreground transition-colors duration-200 hover:border-foreground hover:bg-surface sm:min-h-[48px] sm:flex-none sm:gap-2 sm:px-5 sm:py-3 sm:text-[14.5px]"
            >
              <span>WhatsApp</span>
              <DiagonalArrow className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
