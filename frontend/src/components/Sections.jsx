import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  aboutContent,
  faqs,
  heroContent,
  industries,
  packages,
  processSteps,
  services,
  teamMembers,
} from '../data.js'
import { scrollToId } from '../lib/scroll.js'
import BookShowcase from './Book3D.jsx'
import HeroShowcaseRail from './HeroShowcaseRail.jsx'
import HeroStudioDock from './HeroStudioDock.jsx'
import MobileCardDeck from './MobileCardDeck.jsx'
import ServiceCards from './ServiceCards.jsx'
export { default as Contact } from './Contact.jsx'

gsap.registerPlugin(ScrollTrigger)

function Label({ no, children }) {
  return (
    <p
      data-reveal
      className="mb-3.5 inline-flex items-center gap-2 text-xs font-medium text-white/55"
    >
      <span className="font-mono text-[11px] text-cyan-300/90">{no}</span>
      <span className="text-white/25">/</span>
      <span>{children}</span>
    </p>
  )
}

const sectionBase = 'relative flex items-center overflow-x-clip px-4 py-14 sm:px-8 sm:py-16 md:px-16 md:py-24 lg:px-20'

const AUTO_MS = 6500

export function Hero({ onRequestQuote }) {
  const root = useRef(null)
  const modes = heroContent.modes
  const [modeIdx, setModeIdx] = useState(0)
  const mode = modes[modeIdx]

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo('[data-hero="eyebrow"]', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0.02)
      tl.fromTo('[data-hero="title"]', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.08)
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

  // Gently cycle the 3D studio ambient monitor & lighting in the background
  useEffect(() => {
    window.__sceneMood = mode.id
    window.dispatchEvent(new CustomEvent('scene:mood', { detail: mode.id }))
  }, [mode.id])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setModeIdx((i) => (i + 1) % modes.length), AUTO_MS)
    return () => clearTimeout(timer)
  }, [modeIdx, modes.length])

  const startProject = () => {
    if (onRequestQuote) onRequestQuote({ service: 'Website Development' })
    else scrollToId('contact')
  }

  const selectMoodById = (moodId) => {
    const found = modes.findIndex((m) => m.id === moodId)
    if (found >= 0) setModeIdx(found)
  }

  return (
    <section
      id="hero"
      className="fade-left relative overflow-x-clip px-4 pb-12 pt-24 sm:px-8 sm:pt-28 md:px-14 md:pt-32 lg:px-16"
    >
      <div className="mx-auto flex min-h-[80svh] w-full max-w-7xl flex-col justify-center">
        <div className="flex items-end justify-between gap-8">
          <div ref={root} className="pe w-full min-w-0 max-w-[560px]">
            <p
              data-hero="eyebrow"
              className="mb-4 inline-flex items-center gap-2.5 text-[12px] font-medium tracking-[0.04em] text-white/65"
            >
              <span className="h-px w-6 bg-cyan-300/80" aria-hidden="true" />
              <span>Digital Agency</span>
              <span className="text-white/25">·</span>
              <span className="text-cyan-300/90">Pakistan &amp; Worldwide</span>
            </p>

            <h1
              data-hero="title"
              className="text-[clamp(2.15rem,4.1vw,3.55rem)] font-semibold leading-[1.09] tracking-[-0.035em] text-white"
            >
              Websites, Design &amp;
              <br />
              Marketing Built for{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-cyan-100 bg-clip-text text-transparent">
                Real Growth.
              </span>
            </h1>

            <p
              data-hero="copy"
              className="mt-4 max-w-[470px] text-[15px] leading-[1.68] text-white/68 sm:text-[16px]"
            >
              We help clinics, restaurants and growing businesses stand out with fast websites, sharp branding and results-driven digital marketing.
            </p>

            <div
              data-hero="actions"
              className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5"
            >
              <button
                onClick={startProject}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-teal-300 px-6 py-3 text-sm font-semibold text-[#05060f] shadow-[0_10px_28px_rgba(103,232,249,0.24)] transition-[filter,box-shadow] duration-200 hover:brightness-110 hover:shadow-[0_12px_34px_rgba(103,232,249,0.34)] sm:w-auto"
              >
                <span>{heroContent.primaryCta}</span>
                <span>→</span>
              </button>
              <button
                onClick={() => scrollToId('portfolio')}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/18 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white/90 transition-colors duration-200 hover:border-white/45 hover:bg-white/10 sm:w-auto"
              >
                {heroContent.secondaryCta}
              </button>
            </div>

            <div
              data-hero="proof"
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px] text-white/50"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="text-cyan-300">✓</span> Founder-led delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-cyan-300">✓</span> Mobile-first builds
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="text-cyan-300">✓</span> Direct support
              </span>
            </div>
          </div>

          {/* Right Side Working 3D Interactive Studio Smartphone (keeps 3D robot 100% clear) */}
          <HeroShowcaseRail
            activeMoodId={mode.id}
            onSelectMood={selectMoodById}
            onRequestQuote={onRequestQuote}
          />
        </div>

        {/* Slim Executive 4-Pillar Capabilities Strip */}
        <HeroStudioDock />
      </div>
    </section>
  )
}

export function Services({ onRequestQuote }) {
  return (
    <section id="services" className={`fade-full ${sectionBase}`}>
      <div className="pe mx-auto w-full min-w-0 max-w-6xl">
        <Label no="01">Services</Label>
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <div>
            <h2 className="text-[clamp(1.65rem,3vw,2.45rem)] font-semibold leading-[1.15] tracking-[-0.028em] text-white">
              What we build and manage.
            </h2>
            <p className="mt-2.5 max-w-lg text-[15px] text-white/65">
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
      </div>
    </section>
  )
}

export function Industries({ onRequestQuote }) {
  const renderIndustryInner = (ind) => (
    <div className="flex h-full flex-col justify-between p-6 sm:p-7">
      <div>
        <span
          className="inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider"
          style={{
            borderColor: `${ind.accent}55`,
            backgroundColor: `${ind.accent}15`,
            color: ind.accent,
          }}
        >
          {ind.badge}
        </span>

        <h3 className="mt-4 text-lg font-semibold tracking-[-0.015em] text-white">{ind.title}</h3>
        <p className="mt-1.5 text-[14px] leading-relaxed text-white/65">{ind.subtitle}</p>

        <ul className="mt-5 space-y-2.5">
          {ind.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: ind.accent }}
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs leading-relaxed text-white/70">
          {ind.extra}
        </p>
      </div>

      <div className="mt-6">
        <button
          onClick={() =>
            onRequestQuote?.({
              businessType: ind.businessPreset,
              service: 'Website Development',
            })
          }
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-cyan-300 hover:bg-cyan-300/15 hover:text-cyan-200"
        >
          <span>Discuss {ind.shortLabel} Project</span>
          <span>→</span>
        </button>
      </div>
    </div>
  )

  return (
    <section id="industries" className={`fade-full ${sectionBase}`}>
      <div className="pe mx-auto w-full min-w-0 max-w-6xl">
        <Label no="02">Industries</Label>
        <div className="mb-8 max-w-2xl md:mb-10">
          <h2 className="text-[clamp(1.65rem,3vw,2.45rem)] font-semibold leading-[1.15] tracking-[-0.028em] text-white">
            Built for clinics, restaurants <span className="text-white/55">and local brands.</span>
          </h2>
          <p className="mt-2.5 text-[15px] text-white/65">
            Practical websites and visuals tailored to how your customers find and contact you.
          </p>
        </div>

        {/* Desktop 3-Column Grid */}
        <div className="hidden grid-cols-3 gap-5 md:grid">
          {industries.map((ind) => (
            <div
              key={ind.id}
              data-reveal
              className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#070b18]/85 backdrop-blur-2xl"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${ind.accent}, transparent)` }}
              />
              {renderIndustryInner(ind)}
            </div>
          ))}
        </div>

        {/* Unique Mobile 3D Stacked Swipe Deck */}
        <MobileCardDeck
          items={industries}
          getLabel={(ind) => ind.shortLabel}
          accentColor="#fbbf24"
          renderCard={(ind) => renderIndustryInner(ind)}
        />
      </div>
    </section>
  )
}

export function Portfolio({ projects, onRequestQuote }) {
  return (
    <section id="portfolio" className={`fade-full ${sectionBase}`}>
      <div className="pe mx-auto w-full min-w-0 max-w-6xl">
        <Label no="03">Portfolio</Label>
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-[clamp(1.65rem,3vw,2.55rem)] font-semibold leading-[1.15] tracking-[-0.028em] text-white">
              Real work. <span className="text-white/55">Live projects.</span>
            </h2>
            <p className="mt-2.5 max-w-lg text-[15px] text-white/65">
              Pick any book from the shelf to inspect the build details or launch the live demo directly.
            </p>
          </div>
          <span className="inline-flex self-start items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300 md:self-auto">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Live Production Projects
          </span>
        </div>

        {/* Signature 3D Glass Shelf Portfolio */}
        <BookShowcase projects={projects} onRequestQuote={onRequestQuote} />
      </div>
    </section>
  )
}

export function Process({ onRequestQuote }) {
  const line = useRef(null)

  useLayoutEffect(() => {
    if (!line.current) return
    const tween = gsap.fromTo(
      line.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: line.current.parentElement, start: 'top 72%', end: 'bottom 62%', scrub: true },
      },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  const renderPackageInner = (pkg) => (
    <div className="flex h-full flex-col justify-between p-6">
      <div>
        <span className="inline-block rounded-full border border-white/12 bg-white/5 px-3 py-0.5 text-[11px] font-semibold text-cyan-300">
          {pkg.tag}
        </span>
        <h4 className="mt-3 text-lg font-bold text-white">{pkg.name}</h4>
        <p className="mt-2 text-sm leading-relaxed text-white/75">{pkg.description}</p>
      </div>

      <div className="mt-5 border-t border-white/10 pt-4">
        <button
          onClick={() =>
            onRequestQuote?.({
              service: pkg.servicePreset,
              businessType: pkg.businessPreset,
            })
          }
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-white"
        >
          <span>Request a Custom Quote</span>
          <span>→</span>
        </button>
      </div>
    </div>
  )

  return (
    <section id="process" className={`fade-full ${sectionBase}`}>
      <div className="pe mx-auto w-full min-w-0 max-w-6xl">
        <Label no="04">Process &amp; Packages</Label>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: 5 Simple Process Steps */}
          <div className="min-w-0 lg:col-span-5">
            <h2 className="mb-7 text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.028em] text-white">
              How we work.
            </h2>

            <ol className="relative pl-7">
              <span className="absolute left-[5px] top-1.5 h-[calc(100%-0.75rem)] w-px bg-white/10" />
              <span
                ref={line}
                className="absolute left-[5px] top-1.5 h-[calc(100%-0.75rem)] w-px origin-top bg-cyan-300"
              />
              {processSteps.map((step) => (
                <li key={step.no} data-reveal className="relative pb-6 last:pb-0">
                  <span className="absolute -left-[28px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-cyan-300 bg-[#05060f]" />
                  <p className="text-sm font-bold text-white">
                    <span className="mr-2 font-mono text-xs text-cyan-300">{step.no}</span>
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-sm text-white/65">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: 4 Packages */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-white">Packages</h3>
                <p className="mt-1 text-sm text-white/65">
                  Custom quotes shared after reviewing your needs.
                </p>
              </div>
              <button
                onClick={() => onRequestQuote?.({ service: 'Website Development' })}
                className="hidden rounded-full bg-cyan-300 px-5 py-2.5 text-xs font-bold text-black transition-colors hover:bg-white sm:inline-flex"
              >
                Request a Custom Quote
              </button>
            </div>

            {/* Desktop Grid */}
            <div className="hidden grid-cols-2 gap-4 md:grid">
              {packages.map((pkg) => (
                <div
                  key={pkg.name}
                  data-reveal
                  className="rounded-2xl border border-white/12 bg-[#070b18]/85 backdrop-blur-xl transition-colors duration-200 hover:border-cyan-300/45"
                >
                  {renderPackageInner(pkg)}
                </div>
              ))}
            </div>

            {/* Unique Mobile 3D Stacked Swipe Deck */}
            <MobileCardDeck
              items={packages}
              getLabel={(pkg) => pkg.shortLabel}
              renderCard={(pkg) => renderPackageInner(pkg)}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export function About() {
  const renderTeamInner = (member) => (
    <div className="p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="grid h-10 w-10 place-content-center rounded-xl border border-cyan-300/30 bg-cyan-300/10 font-mono text-xs font-bold text-cyan-300">
          {member.name
            .split(' ')
            .slice(0, 2)
            .map((w) => w[0])
            .join('')}
        </span>
        <span className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-white/70">
          {member.type}
        </span>
      </div>

      <h4 className="mt-4 text-lg font-bold text-white">{member.name}</h4>
      <p className="text-xs font-medium text-cyan-300">{member.role}</p>
      <p className="mt-2.5 text-sm leading-relaxed text-white/75">{member.bio}</p>
    </div>
  )

  return (
    <section id="about" className={`fade-full ${sectionBase}`}>
      <div className="pe mx-auto w-full min-w-0 max-w-6xl space-y-10">
        {/* Clean About + Mission */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <Label no="05">About Us</Label>
            <h2 className="text-[clamp(1.65rem,3vw,2.45rem)] font-semibold leading-[1.15] tracking-[-0.028em] text-white">
              {aboutContent.headingLead}{' '}
              <span className="text-white/60">{aboutContent.headingAccent}</span>
            </h2>
            <p data-reveal className="mt-4 text-[15px] leading-[1.7] text-white/70">
              {aboutContent.summary}              
            </p>
          </div>

          <div data-reveal className="min-w-0 lg:col-span-5">
            <div className="rounded-2xl border border-cyan-300/25 bg-[#070b18]/85 p-6 backdrop-blur-xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Our Mission
              </span>
              <p className="mt-2 text-base font-medium leading-relaxed text-white">
                {aboutContent.mission}
              </p>
              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                {aboutContent.whyPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-sm text-white/75">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="border-t border-white/10 pt-8">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white sm:text-2xl">People behind the work</h3>
            <p className="mt-1 text-sm text-white/65">
              Founder-led execution supported by project-based creative partners.
            </p>
          </div>

          {/* Desktop 3-Column Grid */}
          <div className="hidden grid-cols-3 gap-5 md:grid">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                data-reveal
                className="rounded-2xl border border-white/12 bg-[#070b18]/85 backdrop-blur-xl"
              >
                {renderTeamInner(member)}
              </div>
            ))}
          </div>

          {/* Unique Mobile 3D Stacked Swipe Deck */}
          <MobileCardDeck
            items={teamMembers}
            getLabel={(m) => m.shortLabel}
            renderCard={(m) => renderTeamInner(m)}
          />
        </div>
      </div>
    </section>
  )
}

export function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq" className={`fade-full ${sectionBase}`}>
      <div className="pe mx-auto w-full min-w-0 max-w-4xl">
        <Label no="06">FAQ</Label>
        <h2 className="mb-7 text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.028em] text-white">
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
                    className={`grid h-7 w-7 shrink-0 place-content-center rounded-full border border-white/15 font-mono text-sm text-cyan-300 transition-transform duration-200 ${isOpen ? 'rotate-45 border-cyan-300/60 bg-cyan-300/15' : ''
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
      </div>
    </section>
  )
}
