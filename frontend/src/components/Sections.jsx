import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  faqs,
  industries,
  services,
} from '../data.js'
import AboutStudio from './AboutStudio.jsx'
import HeroShowcaseRail from './HeroShowcaseRail.jsx'
import IndustriesShowcase from './IndustriesShowcase.jsx'
import PortfolioShowcase from './PortfolioShowcase.jsx'
import ProcessAndPackages from './ProcessAndPackages.jsx'
import ServiceCards from './ServiceCards.jsx'
import FaqAccordion from './ui/FaqAccordion.jsx'
export { default as Contact } from './Contact.jsx'

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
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

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      ref={root}
      className="pe relative overflow-x-clip bg-canvas px-5 pt-[96px] pb-14 sm:px-6 sm:pt-[112px] sm:pb-16 md:pt-[124px] md:pb-20 lg:px-8 lg:pt-[132px] lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] lg:gap-12 xl:gap-16">
          {/* LEFT COLUMN (~52%): Editorial Statement & Actions */}
          <div className="min-w-0">
            <p
              data-hero="eyebrow"
              className="text-[12.5px] font-medium tracking-[0.06em] text-secondary sm:text-[13px]"
            >
              <span>Web Development</span>
              <span className="mx-1.5 opacity-45" aria-hidden="true">·</span>
              <span>Design</span>
              <span className="mx-1.5 opacity-45" aria-hidden="true">·</span>
              <span className="text-accent-text">AI Automation</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-[clamp(2.1rem,3.9vw,3.6rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-foreground"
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
              className="mt-6 max-w-[510px] text-[clamp(1.0625rem,1.2vw,1.1875rem)] font-normal leading-[1.65] text-secondary"
            >
              We build websites, custom software and AI-powered workflows that help businesses attract customers, reduce manual work and grow.
            </p>

            <div
              data-hero="actions"
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5"
            >
              <Link
                to="/contact"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] bg-brand px-6 py-3 text-[14.5px] font-semibold tracking-[-0.005em] text-navy transition-colors duration-200 hover:bg-[#47DEF2] sm:w-auto"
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
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[10px] border border-line-strong bg-transparent px-6 py-3 text-[14.5px] font-medium text-foreground transition-colors duration-200 hover:border-foreground hover:bg-surface sm:w-auto"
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

export function Portfolio({ projects }) {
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

        <PortfolioShowcase projects={projects} />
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
  return <FaqAccordion items={faqs} />
}
     