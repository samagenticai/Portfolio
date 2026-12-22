import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  aboutContent,
  faqs,
  industries,
  services,
  teamMembers,
} from '../data.js'
import { scrollToId } from '../lib/scroll.js'
import AboutStudio from './AboutStudio.jsx'
import HeroShowcaseRail from './HeroShowcaseRail.jsx'
import MobileCardDeck from './MobileCardDeck.jsx'
import PortfolioShowcase from './PortfolioShowcase.jsx'
import ProcessAndPackages from './ProcessAndPackages.jsx'
import ScrollSkeletonGuard from './ScrollSkeletonGuard.jsx'
import ServiceCards from './ServiceCards.jsx'
export { default as Contact } from './Contact.jsx'

gsap.registerPlugin(ScrollTrigger)

function Label({ no, children }) {
  return (
    <p
      data-reveal
      className="mb-3.5 inline-flex items-center gap-2 text-xs font-medium text-white/55"
    >
      <span className="font-semibold tabular-nums text-cyan-300/90">{no}</span>
      <span className="text-white/25">/</span>
      <span>{children}</span>
    </p>
  )
}

const sectionBase = 'relative flex items-center overflow-x-clip px-4 py-14 sm:px-8 sm:py-16 md:px-16 md:py-24 lg:px-20'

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
              className="mt-5 font-display text-[clamp(2.5rem,5.3vw,4.85rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-foreground"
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
    <section id="services" aria-labelledby="services-heading" className={`fade-full ${sectionBase}`}>
      <div className="pe mx-auto w-full min-w-0 max-w-6xl">
        <ScrollSkeletonGuard>
          <Label no="01">Services</Label>
          <div className="mb-6 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
            <div>
              <h2
                id="services-heading"
                className="text-[clamp(1.6rem,3vw,2.45rem)] font-semibold leading-[1.15] tracking-[-0.028em] text-white"
              >
                What we build and manage.
              </h2>
              <p className="mt-2 max-w-lg text-[14.5px] text-white/65 sm:text-[15px]">
                Websites, branding, SEO and social media, all handled in one place.
              </p>
            </div>
            <button
              onClick={() => onRequestQuote?.({ service: 'Website Development' })}
              className="hidden self-start rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-cyan-300 hover:bg-cyan-300/10 hover:text-cyan-200 md:inline-flex"
            >
              Request a Custom Quote →
            </button>
          </div>

          <ServiceCards services={services} onRequestQuote={onRequestQuote} />
        </ScrollSkeletonGuard>
      </div>
    </section>
  )
}

export function Industries({ onRequestQuote }) {
  const renderIndustryInner = (ind, compact = false) => (
    <div className={`flex h-full flex-col justify-between ${compact ? 'p-4' : 'p-6 sm:p-7'}`}>
      <div>
        <span
          className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider"
          style={{
            borderColor: `${ind.accent}55`,
            backgroundColor: `${ind.accent}15`,
            color: ind.accent,
          }}
        >
          {ind.badge}
        </span>

        <h3 className={`font-semibold tracking-[-0.015em] text-white ${compact ? 'mt-2.5 text-[16px]' : 'mt-4 text-lg'}`}>
          {ind.title}
        </h3>
        <p className={`mt-1 leading-relaxed text-white/65 ${compact ? 'text-[13px]' : 'text-[14px] mt-1.5'}`}>
          {ind.subtitle}
        </p>

        <ul className={compact ? 'mt-3 space-y-1.5' : 'mt-5 space-y-2.5'}>
          {ind.features.map((feat) => (
            <li key={feat} className={`flex items-start gap-2 leading-relaxed text-white/85 ${compact ? 'text-[13px]' : 'text-sm gap-2.5'}`}>
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: ind.accent }}
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <p className={`rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs leading-relaxed text-white/70 ${compact ? 'mt-3' : 'mt-5 px-3.5 py-2.5'}`}>
          {ind.extra}
        </p>
      </div>

      <div className={compact ? 'mt-3.5' : 'mt-6'}>
        <button
          onClick={() =>
            onRequestQuote?.({
              businessType: ind.businessPreset,
              service: 'Website Development',
            })
          }
          className={`inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 text-xs font-semibold text-white transition-colors hover:border-cyan-300 hover:bg-cyan-300/15 hover:text-cyan-200 ${
            compact ? 'min-h-[40px] w-full py-2' : 'rounded-full px-5 py-2.5'
          }`}
        >
          <span>Discuss {ind.shortLabel} Project</span>
          <span>→</span>
        </button>
      </div>
    </div>
  )

  return (
    <section id="industries" aria-labelledby="industries-heading" className={`fade-full ${sectionBase}`}>
      <div className="pe mx-auto w-full min-w-0 max-w-6xl">
        <ScrollSkeletonGuard>
          <Label no="02">Industries</Label>
          <div className="mb-6 max-w-2xl md:mb-10">
            <h2
              id="industries-heading"
              className="text-[clamp(1.6rem,3vw,2.45rem)] font-semibold leading-[1.15] tracking-[-0.028em] text-white"
            >
              Built for clinics, restaurants <span className="text-white/55">and local brands.</span>
            </h2>
            <p className="mt-2 text-[14.5px] text-white/65 sm:text-[15px]">
              Practical websites and visuals tailored to how your customers find and contact you.
            </p>
          </div>

          {/* Desktop 3-Column Grid */}
          <div className="hidden grid-cols-3 gap-5 md:grid">
            {industries.map((ind) => (
              <article
                key={ind.id}
                data-reveal
                className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#070b18]/85 backdrop-blur-2xl"
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${ind.accent}, transparent)` }}
                />
                {renderIndustryInner(ind, false)}
              </article>
            ))}
          </div>

          {/* Unique Mobile 3D Stacked Swipe Deck */}
          <MobileCardDeck
            items={industries}
            getLabel={(ind) => ind.shortLabel}
            getAccent={(ind) => ind.accent}
            renderCard={(ind) => renderIndustryInner(ind, true)}
          />
        </ScrollSkeletonGuard>
      </div>
    </section>
  )
}

export function Portfolio({ projects, onRequestQuote }) {
  return (
    <section id="portfolio" aria-labelledby="portfolio-heading" className={`fade-full ${sectionBase}`}>
      <div className="pe mx-auto w-full min-w-0 max-w-6xl">
        <ScrollSkeletonGuard>
          <Label no="03">Portfolio</Label>
          <div className="mb-6 flex flex-col justify-between gap-4 md:mb-8 md:flex-row md:items-end">
            <div>
              <h2
                id="portfolio-heading"
                className="text-[clamp(1.6rem,3vw,2.55rem)] font-semibold leading-[1.15] tracking-[-0.028em] text-white"
              >
                Real work. <span className="text-white/55">Live projects.</span>
              </h2>
              <p className="mt-2 max-w-lg text-[14.5px] text-white/65 sm:text-[15px]">
                Filter by category to inspect live builds, deliverables and measurable outcomes.
              </p>
            </div>
            <span className="inline-flex self-start items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300 md:self-auto">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Live Production Projects
            </span>
          </div>

          {/* Filterable Screenshot Cards FIRST -> Interactive 3D Book Shelf BELOW */}
          <PortfolioShowcase projects={projects} onRequestQuote={onRequestQuote} />
        </ScrollSkeletonGuard>
      </div>
    </section>
  )
}

export function Process({ onRequestQuote }) {
  return (
    <section id="process" className={`fade-full ${sectionBase}`}>
      <div className="pe mx-auto w-full min-w-0 max-w-6xl">
        <ScrollSkeletonGuard>
          <Label no="04">Project Builder</Label>
          <ProcessAndPackages onRequestQuote={onRequestQuote} />
        </ScrollSkeletonGuard>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className={`fade-full ${sectionBase}`}>
      <div className="pe mx-auto w-full min-w-0 max-w-6xl">
        <ScrollSkeletonGuard>
          <Label no="05">About Us</Label>
          <AboutStudio aboutContent={aboutContent} teamMembers={teamMembers} />
        </ScrollSkeletonGuard>
      </div>
    </section>
  )
}

export function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq" aria-labelledby="faq-heading" className={`fade-full ${sectionBase}`}>
      <div className="pe mx-auto w-full min-w-0 max-w-4xl">
        <ScrollSkeletonGuard>
          <Label no="06">FAQ</Label>
          <h2
            id="faq-heading"
            className="mb-6 text-[clamp(1.6rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.028em] text-white sm:mb-7"
          >
            Common questions.
          </h2>

        <div className="divide-y divide-white/10 rounded-3xl border border-white/12 bg-[#070b18]/85 px-5 py-1 backdrop-blur-2xl sm:px-8">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div key={item.q} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm font-semibold text-white sm:text-base">{item.q}</span>
                  <span
                    className={`grid h-7 w-7 shrink-0 place-content-center rounded-full border border-white/15 text-sm font-semibold text-cyan-300 transition-transform duration-200 ${isOpen ? 'rotate-45 border-cyan-300/60 bg-cyan-300/15' : ''
                      }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-2.5 pr-6 text-sm leading-relaxed text-white/75">{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        </ScrollSkeletonGuard>
      </div>
    </section>
  )
}
     