import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  aboutContent,
  brand,
  faqs,
  heroContent,
  industries,
  projects,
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

export function Hero() {
  const root = useRef(null)
  const modes = heroContent.modes
  const [modeIdx, setModeIdx] = useState(0)
  const [previewIdx, setPreviewIdx] = useState(0)
  const mode = modes[modeIdx]
  const liveProjects = projects.filter((p) => p && p.live)
  const mobilePreview = liveProjects[previewIdx] || liveProjects[0]

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo('[data-hero="title"]', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.05)
      tl.fromTo('[data-hero="copy"]', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.2)
      tl.fromTo(
        '[data-hero="actions"] > *',
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.08 },
        0.3,
      )
      tl.fromTo('[data-hero="proof"]', { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0.4)
    }, el)

    return () => ctx.revert()
  }, [])

  // Gently cycle the 3D studio ambient monitor & lighting on desktop
  useEffect(() => {
    window.__sceneMood = mode.id
    window.dispatchEvent(new CustomEvent('scene:mood', { detail: mode.id }))
  }, [mode.id])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setTimeout(() => setModeIdx((i) => (i + 1) % modes.length), 6500)
    return () => clearTimeout(timer)
  }, [modeIdx, modes.length])

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="fade-left relative overflow-x-clip px-4 pb-10 pt-20 sm:px-8 sm:pt-24 md:px-14 md:pt-28 lg:px-16"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-center md:min-h-[76svh]">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div ref={root} className="pe w-full min-w-0 max-w-[560px]">
            <h1
              id="hero-heading"
              data-hero="title"
              className="text-[clamp(1.95rem,4.1vw,3.5rem)] font-semibold leading-[1.09] tracking-[-0.035em] text-white"
            >
              {heroContent.headlineLead}
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-cyan-100 bg-clip-text text-transparent">
                {heroContent.headlineAccent}
              </span>
            </h1>

            <p
              data-hero="copy"
              className="mt-3.5 max-w-[470px] text-[15px] leading-[1.65] text-white/70 sm:text-[16px]"
            >
              {heroContent.subheadline}
            </p>

            <div
              data-hero="actions"
              className="mt-5 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5"
            >
              <a
                href={brand.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300 px-6 py-3 text-sm font-semibold text-[#05060f] shadow-[0_10px_28px_rgba(52,211,153,0.24)] transition-[filter,box-shadow] duration-200 hover:brightness-110 hover:shadow-[0_12px_34px_rgba(52,211,153,0.34)] sm:w-auto"
              >
                <span>{heroContent.primaryCta}</span>
                <span>↗</span>
              </a>
              <button
                onClick={() => scrollToId('portfolio')}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/18 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white/90 transition-colors duration-200 hover:border-white/45 hover:bg-white/10 sm:w-auto"
              >
                {heroContent.secondaryCta}
              </button>
            </div>

            <div
              data-hero="proof"
              className="mt-5 flex flex-wrap items-center gap-2"
            >
              {liveProjects.map((project) => (
                <a
                  key={project._id}
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[11.5px] font-medium text-white/80 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Live: {project.clientName || project.spineTitle}</span>
                  <span className="text-cyan-300">↗</span>
                </a>
              ))}
            </div>

            {/* Compact Live Client Proof on Mobile First Screen */}
            {mobilePreview && (
              <a
                href={mobilePreview.live}
                target="_blank"
                rel="noreferrer"
                className="mt-5 flex items-center gap-3 rounded-2xl border border-white/12 bg-[#0a0f1f]/90 p-2.5 shadow-lg transition hover:border-cyan-300/35 lg:hidden"
              >
                <img
                  src={mobilePreview.coverImage}
                  alt={`${mobilePreview.clientName} live preview`}
                  width="120"
                  height="76"
                  className="h-16 w-24 shrink-0 rounded-xl object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live Client Work
                  </p>
                  <p className="truncate text-sm font-semibold text-white">
                    {mobilePreview.clientName}
                  </p>
                  <p className="truncate text-[11px] text-white/60">
                    {mobilePreview.industry}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-cyan-300/35 bg-cyan-300/10 px-3 py-1 text-[11px] font-semibold text-cyan-200">
                  Open ↗
                </span>
              </a>
            )}
          </div>

          {/* Right Side Live Client Screenshot Preview */}
          <HeroShowcaseRail activeIdx={previewIdx} onSelectIdx={setPreviewIdx} />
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
     