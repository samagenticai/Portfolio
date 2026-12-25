import { Link } from 'react-router-dom'
import HeroShowcaseRail from './HeroShowcaseRail.jsx'
import PortfolioShowcase from './PortfolioShowcase.jsx'

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="pe relative bg-canvas px-4 pt-[76px] pb-11 sm:px-6 sm:pt-[104px] sm:pb-16 md:pt-[120px] md:pb-20 lg:px-8 lg:pt-[132px] lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] lg:gap-12 xl:gap-16">
          {/* LEFT COLUMN (~52%): Editorial Statement & Actions */}
          <div className="min-w-0">
            <p
              data-hero="eyebrow"
              className="text-[12px] font-medium tracking-[0.05em] text-secondary sm:text-[13px]"
            >
              <span>Web Development</span>
              <span className="mx-1.5 opacity-45" aria-hidden="true">·</span>
              <span>Design</span>
              <span className="mx-1.5 opacity-45" aria-hidden="true">·</span>
              <span className="text-accent-text">AI Automation</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-3 font-display text-[clamp(2.25rem,8vw,2.85rem)] font-extrabold leading-[1.07] tracking-[-0.035em] text-foreground sm:mt-5 sm:text-[clamp(2.5rem,4vw,3.6rem)]"
            >
              <span data-hero="line" className="block lg:whitespace-nowrap">
                Digital experiences.
              </span>
              <span data-hero="line" className="block text-accent-text lg:whitespace-nowrap">
                Smarter automation.
              </span>
              <span data-hero="line" className="block lg:whitespace-nowrap">
                Real business growth.
              </span>
            </h1>

            <p
              data-hero="copy"
              className="mt-3.5 max-w-[510px] text-[15px] font-normal leading-[1.6] text-secondary sm:mt-6 sm:text-[clamp(1.0625rem,1.2vw,1.1875rem)] sm:leading-[1.65]"
            >
              We build websites, custom software and AI-powered workflows that help businesses attract customers, reduce manual work and grow.
            </p>

            <div
              data-hero="actions"
              className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3.5"
            >
              <Link
                to="/contact"
                className="group inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] bg-brand px-4 py-2.5 text-[14px] font-semibold tracking-[-0.005em] text-navy transition-colors duration-200 hover:bg-[#47DEF2] sm:min-h-[48px] sm:flex-none sm:gap-2 sm:px-6 sm:py-3 sm:text-[14.5px]"
              >
                <span>Start a Project</span>
                <span
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </Link>

              <Link
                to="/work"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-[10px] border border-line-strong bg-transparent px-4 py-2.5 text-[14px] font-medium text-foreground transition-colors duration-200 hover:border-foreground hover:bg-surface sm:min-h-[48px] sm:flex-none sm:px-6 sm:py-3 sm:text-[14.5px]"
              >
                Explore Our Work
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN (~48%): Real Project Showcase Composition */}
          <HeroShowcaseRail />
        </div>
      </div>
    </section>
  )
}

export function Portfolio({ projects }) {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="cv-auto pe relative border-t border-line bg-[#0C1526] px-4 py-12 sm:px-6 sm:py-20 md:py-24 lg:px-8 lg:py-28 [html[data-theme='light']_&]:bg-offwhite"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-7 max-w-2xl space-y-2 sm:mb-12 sm:space-y-3 md:mb-14">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-text sm:text-[12.5px]">
            Selected Work
          </p>
          <h2
            id="portfolio-heading"
            className="font-display text-[clamp(1.625rem,3.6vw,3.15rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground"
          >
            Projects we&apos;re proud of.
          </h2>
          <p className="max-w-xl text-[15px] leading-[1.6] text-secondary sm:text-[clamp(1rem,1.2vw,1.125rem)] sm:leading-[1.65]">
            Explore the websites and digital products we&apos;ve designed and developed.
          </p>
        </div>

        <PortfolioShowcase projects={projects} />
      </div>
    </section>
  )
}
