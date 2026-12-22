import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  faqs,
  industries,
  services,
} from '../data.js'
import { scrollToId } from '../lib/scroll.js'
import AboutStudio from './AboutStudio.jsx'
import HeroShowcaseRail from './HeroShowcaseRail.jsx'
import IndustriesShowcase from './IndustriesShowcase.jsx'
import PortfolioShowcase from './PortfolioShowcase.jsx'
import ProcessAndPackages from './ProcessAndPackages.jsx'
import ServiceCards from './ServiceCards.jsx'
export { default as Contact } from './Contact.jsx'

gsap.registerPlugin(ScrollTrigger)

export function Hero({ onRequestQuote }) {
  const root = useRef(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Disable unnecessary hero entrance motion on mobile
    if (window.innerWidth < 768) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo('[data-hero="eyebrow"]', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0.04)
      tl.fromTo(
        '[data-hero="line"]',
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.09 },
        0.1,
      )
      tl.fromTo('[data-hero="copy"]', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, 0.34)
      tl.fromTo(
        '[data-hero="actions"] > *',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 },
        0.44,
      )
      tl.fromTo('[data-hero="visual"]', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.22)
    }, el)

    return () => ctx.revert()
  }, [])

  const handleStartProject = () => {
    if (onRequestQuote) onRequestQuote({ service: 'Website Development' })
    else scrollToId('contact')
  }

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      ref={root}
      className="pe relative overflow-x-clip bg-canvas px-5 pt-[92px] pb-14 sm:px-6 sm:pt-[108px] sm:pb-16 md:pt-[120px] md:pb-20 lg:px-8 lg:pt-[124px] lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] lg:gap-12 xl:gap-16">
          {/* LEFT COLUMN (~52%): Editorial Statement & Actions */}
          <div className="min-w-0">
            <p
              data-hero="eyebrow"
              className="text-[12.5px] font-medium tracking-[0.06em] text-secondary sm:text-[13px]"
            >
              Digital Agency · Based in Pakistan
            </p>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.85rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-foreground"
            >
              <span data-hero="line" className="block">
                We build digital
              </span>
              <span data-hero="line" className="block">
                experiences that
              </span>
              <span data-hero="line" className="block">
                <span className="text-accent-text">grow businesses</span>.
              </span>
            </h1>

            <p
              data-hero="copy"
              className="mt-6 max-w-[500px] text-[clamp(1.0625rem,1.2vw,1.1875rem)] font-normal leading-[1.65] text-secondary"
            >
              From high-performing websites to custom software and digital marketing, we help businesses attract customers and work smarter.
            </p>

            <div
              data-hero="actions"
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5"
            >
              <button
                type="button"
                onClick={handleStartProject}
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-brand px-6 py-3 text-[14.5px] font-semibold tracking-[-0.005em] text-navy transition-colors duration-200 hover:bg-[#47DEF2] sm:w-auto"
              >
                <span>Start a Project</span>
                <span
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollToId('portfolio')}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[10px] border border-line-strong bg-transparent px-6 py-3 text-[14.5px] font-medium text-foreground transition-colors duration-200 hover:border-foreground hover:bg-surface sm:w-auto"
              >
                Explore Our Work
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN (~48%): Real Project Showcase Composition */}
          <HeroShowcaseRail />
        </div>
      </div>
    </section>
  )
}

export function Services({ onRequestQuote }) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="pe relative overflow-x-clip border-t border-line bg-canvas px-5 py-20 sm:px-6 sm:py-24 md:py-28 lg:px-8 lg:py-32 [html[data-theme='light']_&]:bg-white"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12 max-w-2xl space-y-3 md:mb-16">
          <p className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-accent-text">
            Services
          </p>
          <h2
            id="services-heading"
            className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.032em] text-foreground"
          >
            What we do best.
          </h2>
          <p className="max-w-xl text-[clamp(1rem,1.2vw,1.125rem)] leading-[1.65] text-secondary">
            Everything your business needs to build, launch and grow its digital presence.
          </p>
        </div>

        <ServiceCards services={services} onRequestQuote={onRequestQuote} />
      </div>
    </section>
  )
}

export function Industries({ onRequestQuote }) {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="pe relative overflow-x-clip border-t border-line bg-[#0C1526] px-5 py-20 sm:px-6 sm:py-24 md:py-28 lg:px-8 lg:py-32 [html[data-theme='light']_&]:bg-offwhite"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12 max-w-2xl space-y-3 md:mb-16">
          <p className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-accent-text">
            Industries
          </p>
          <h2
            id="industries-heading"
            className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.032em] text-foreground"
          >
            Built around your industry.
          </h2>
          <p className="max-w-xl text-[clamp(1rem,1.2vw,1.125rem)] leading-[1.65] text-secondary">
            We understand how different businesses attract customers, manage operations and grow.
          </p>
        </div>

        <IndustriesShowcase industries={industries} onRequestQuote={onRequestQuote} />
      </div>
    </section>
  )
}

export function Portfolio({ projects, onRequestQuote }) {
  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="pe relative overflow-x-clip border-t border-line bg-[#0C1526] px-5 py-20 sm:px-6 sm:py-24 md:py-28 lg:px-8 lg:py-32 [html[data-theme='light']_&]:bg-offwhite"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12 max-w-2xl space-y-3 md:mb-16">
          <p className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-accent-text">
            Selected Work
          </p>
          <h2
            id="portfolio-heading"
            className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.032em] text-foreground"
          >
            Projects we&apos;re proud of.
          </h2>
          <p className="max-w-xl text-[clamp(1rem,1.2vw,1.125rem)] leading-[1.65] text-secondary">
            Explore the websites and digital products we&apos;ve designed and developed.
          </p>
        </div>

        <PortfolioShowcase projects={projects} onRequestQuote={onRequestQuote} />
      </div>
    </section>
  )
}

export function Process({ onRequestQuote }) {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="pe relative overflow-x-clip border-t border-line bg-canvas px-5 py-20 sm:px-6 sm:py-24 md:py-28 lg:px-8 lg:py-32 [html[data-theme='light']_&]:bg-white"
    >
      <div className="mx-auto w-full max-w-7xl">
        <ProcessAndPackages onRequestQuote={onRequestQuote} />
      </div>
    </section>
  )
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="pe relative overflow-x-clip border-t border-line bg-[#0C1526] px-5 py-20 sm:px-6 sm:py-24 md:py-28 lg:px-8 lg:py-32 [html[data-theme='light']_&]:bg-offwhite"
    >
      <div className="mx-auto w-full max-w-7xl">
        <AboutStudio />
      </div>
    </section>
  )
}

export function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="pe relative overflow-x-clip border-t border-line bg-canvas px-5 py-20 sm:px-6 sm:py-24 md:py-28 lg:px-8 lg:py-32 [html[data-theme='light']_&]:bg-white"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Heading & Short Intro */}
          <div className="space-y-4 lg:sticky lg:top-28 lg:col-span-5">
            <p className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-accent-text">
              FAQ
            </p>
            <h2
              id="faq-heading"
              className="font-display text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.08] tracking-[-0.032em] text-foreground"
            >
              Common questions.
            </h2>
            <p className="max-w-sm text-[clamp(1rem,1.2vw,1.1rem)] leading-[1.65] text-secondary">
              Straightforward answers about how we scope, build, launch and support every project.
            </p>
          </div>

          {/* Right Column: Minimal Hairline Accordion (No enclosing card) */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-line border-y border-line">
              {faqs.map((item, idx) => {
                const isOpen = openIdx === idx
                const panelId = `faq-panel-${idx}`
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group flex w-full items-center justify-between gap-6 py-5 text-left sm:py-6"
                    >
                      <span
                        className={`font-display text-[17px] font-bold leading-snug tracking-[-0.015em] transition-colors duration-200 sm:text-[19px] ${
                          isOpen
                            ? 'text-foreground'
                            : 'text-foreground/90 group-hover:text-accent-text'
                        }`}
                      >
                        {item.q}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`shrink-0 transition-colors duration-200 ${
                          isOpen ? 'text-accent-text' : 'text-secondary group-hover:text-foreground'
                        }`}
                      >
                        {isOpen ? (
                          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                            <path d="M3 8h10" />
                          </svg>
                        ) : (
                          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                            <path d="M8 3v10M3 8h10" />
                          </svg>
                        )}
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-6 pr-8 text-[15px] leading-[1.68] text-secondary">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
     