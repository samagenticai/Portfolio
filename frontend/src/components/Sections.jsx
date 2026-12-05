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
import HeroOrbit from './HeroOrbit.jsx'
import MobileCardDeck from './MobileCardDeck.jsx'
export { default as Contact } from './Contact.jsx'

gsap.registerPlugin(ScrollTrigger)

function Label({ no, children }) {
  return (
    <p
      data-reveal
      className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300"
    >
      <span className="font-mono">{no}</span>
      <span className="h-px w-8 bg-cyan-300/45" />
      <span className="text-white/65">{children}</span>
    </p>
  )
}

const sectionBase = 'relative flex items-center px-5 py-16 sm:px-8 md:px-16 md:py-24 lg:px-20'

const AUTO_MS = 6500

function ModeIcon({ id }) {
  if (id === 'clinic') {
    return (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
    )
  }
  if (id === 'restaurant') {
    return (
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
      </svg>
    )
  }
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  )
}

export function Hero({ onRequestQuote }) {
  const root = useRef(null)
  const modes = heroContent.modes
  const [modeIdx, setModeIdx] = useState(0)
  const [auto, setAuto] = useState(true)
  const mode = modes[modeIdx]

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo('[data-hero="picker"]', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0)
      tl.fromTo('[data-hero="title"]', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.08)
      tl.fromTo('[data-hero="copy"]', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.2)
      tl.fromTo(
        '[data-hero="actions"] > *',
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.08 },
        0.3,
      )
    }, el)

    return () => ctx.revert()
  }, [])

  // Sync active mode with the 3D background studio (monitor preview, sky, lighting, particles, cubes)
  useEffect(() => {
    window.__sceneMood = mode.id
    window.dispatchEvent(new CustomEvent('scene:mood', { detail: mode.id }))
  }, [mode.id])

  // Auto-cycle until visitor interacts
  useEffect(() => {
    if (!auto) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setModeIdx((i) => (i + 1) % modes.length), AUTO_MS)
    return () => clearTimeout(timer)
  }, [auto, modeIdx, modes.length])

  const pickMode = (i) => {
    setAuto(false)
    setModeIdx(i)
  }

  const startProject = () => {
    if (onRequestQuote) onRequestQuote({ businessType: mode.businessPreset, service: 'Website Development' })
    else scrollToId('contact')
  }

  const cycleMode = () => {
    setAuto(false)
    setModeIdx((i) => (i + 1) % modes.length)
  }

  return (
    <section
      id="hero"
      className="fade-left relative px-5 pb-14 pt-24 sm:px-8 sm:pt-28 md:px-14 md:pt-32 lg:px-16"
    >
      <div className="mx-auto flex min-h-[78svh] w-full max-w-7xl flex-col justify-center">
        <div className="flex items-end justify-between gap-8">
          <div ref={root} className="pe w-full max-w-2xl">
          {/* Interactive Business Mode Switcher */}
          <div data-hero="picker" className="mb-5">
            <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
              Choose your business
            </span>
            <div
              role="tablist"
              aria-label="Choose your business type"
              className="inline-flex flex-wrap gap-1 rounded-full border border-white/12 bg-[#070b18]/80 p-1 backdrop-blur-md"
            >
              {modes.map((m, i) => {
                const active = i === modeIdx
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => pickMode(i)}
                    className={`relative inline-flex items-center gap-1.5 overflow-hidden rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-300 sm:text-sm ${
                      active ? 'text-[#05060f]' : 'text-white/70 hover:text-white'
                    }`}
                    style={active ? { backgroundColor: m.color } : undefined}
                  >
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <ModeIcon id={m.id} />
                      <span>{m.label}</span>
                    </span>
                    {active && auto && (
                      <span
                        key={`prog-${modeIdx}`}
                        className="chip-progress absolute inset-x-0 bottom-0 h-[3px] bg-black/25"
                        style={{ animationDuration: `${AUTO_MS}ms` }}
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <h1
            data-hero="title"
            className="text-[clamp(2.25rem,6.8vw,4.7rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white"
          >
            {heroContent.headlineLead}{' '}
            <em className="serif transition-colors duration-500" style={{ color: mode.color }}>
              for Your{' '}
              <span key={mode.id} className="hero-swap inline-block">
                {mode.word}
              </span>
            </em>
          </h1>

          <div data-hero="copy" className="mt-5 min-h-[3.2em] max-w-xl">
            <p key={mode.id} className="hero-fade text-base leading-relaxed text-white/75 sm:text-lg">
              {mode.sub}
            </p>
          </div>

          <div
            data-hero="actions"
            className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
          >
            <button
              onClick={startProject}
              className="w-full rounded-full px-7 py-3.5 text-sm font-bold text-[#05060f] transition-[background-color,box-shadow] duration-500 hover:brightness-110 sm:w-auto"
              style={{ backgroundColor: mode.color, boxShadow: `0 10px 30px ${mode.color}38` }}
            >
              {heroContent.primaryCta}
            </button>
            <button
              onClick={() => scrollToId('portfolio')}
              className="w-full rounded-full border border-white/25 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white/10 sm:w-auto"
            >
              {heroContent.secondaryCta}
            </button>
          </div>
          </div>

          {/* Frameless Floating 3D Animated Service Orbit (no boring card box, keeps 3D robot completely clear) */}
          <HeroOrbit mode={mode} onCycleMode={cycleMode} />
        </div>

        {/* Dynamic Perks Row (updates live with selected business mode) */}
        <div className="pe mt-12 w-full">
          <p
            className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-500"
            style={{ color: mode.color }}
          >
            What your {mode.label.toLowerCase()} gets
          </p>

          {/* Desktop 3-Column Grid */}
          <div key={mode.id} className="hidden grid-cols-3 gap-4 md:grid">
            {mode.perks.map((item, i) => (
              <div
                key={item.title}
                className="hero-card relative overflow-hidden rounded-2xl border border-white/10 bg-[#070b18]/80 p-5 backdrop-blur-xl transition-colors duration-200 hover:border-white/25"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, ${mode.color}, transparent)` }}
                />
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-xs font-bold" style={{ color: mode.color }}>
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/70">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Unique Mobile 3D Stacked Swipe Deck */}
          <MobileCardDeck
            key={`hero-deck-${mode.id}`}
            items={mode.perks}
            accentColor={mode.color}
            getLabel={(item) => item.title}
            renderCard={(item, i) => (
              <div className="p-5">
                <span className="font-mono text-xs font-bold" style={{ color: mode.color }}>
                  0{i + 1} · {mode.label}
                </span>
                <h3 className="mt-1 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{item.text}</p>
              </div>
            )}
          />
        </div>
      </div>
    </section>
  )
}

export function Services({ onRequestQuote }) {
  const renderServiceInner = (svc) => (
    <div className="flex h-full flex-col justify-between p-6">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-xs font-bold tracking-widest" style={{ color: svc.accent }}>
            {svc.code}
          </span>
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: svc.accent }} />
        </div>

        <h3 className="text-xl font-bold tracking-tight text-white">{svc.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/70">{svc.description}</p>

        <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
          {svc.items.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm text-white/85">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: svc.accent }}
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 border-t border-white/10 pt-4">
        <button
          onClick={() => onRequestQuote?.({ service: svc.title })}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-white"
        >
          <span>Get a quote</span>
          <span>→</span>
        </button>
      </div>
    </div>
  )

  return (
    <section id="services" className={`fade-full ${sectionBase}`}>
      <div className="pe mx-auto w-full max-w-6xl">
        <Label no="01">Services</Label>
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <div>
            <h2 className="text-[clamp(1.9rem,5.5vw,3.4rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
              What we <em className="serif text-cyan-300">do.</em>
            </h2>
            <p className="mt-2 max-w-lg text-sm text-white/70 sm:text-base">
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

        {/* Desktop Grid */}
        <div className="hidden grid-cols-2 gap-5 md:grid lg:grid-cols-3">
          {services.map((svc) => (
            <article
              key={svc.id}
              data-reveal
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#070b18]/82 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-60 transition-opacity group-hover:opacity-100"
                style={{ background: `linear-gradient(90deg, transparent, ${svc.accent}, transparent)` }}
              />
              {renderServiceInner(svc)}
            </article>
          ))}
        </div>

        {/* Unique Mobile 3D Stacked Swipe Deck */}
        <MobileCardDeck
          items={services}
          getLabel={(svc) => svc.shortLabel}
          renderCard={(svc) => renderServiceInner(svc)}
        />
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

        <h3 className="mt-4 text-2xl font-bold tracking-tight text-white">{ind.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/75">{ind.subtitle}</p>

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
      <div className="pe mx-auto w-full max-w-6xl">
        <Label no="02">Industries</Label>
        <div className="mb-8 max-w-2xl md:mb-10">
          <h2 className="text-[clamp(1.9rem,5.5vw,3.4rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
            Built for <em className="serif text-cyan-300">clinics, restaurants &amp; local brands.</em>
          </h2>
          <p className="mt-2 text-sm text-white/70 sm:text-base">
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
      <div className="pe mx-auto w-full max-w-6xl">
        <Label no="03">Portfolio</Label>
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="text-[clamp(1.9rem,6vw,3.8rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              Real work. <em className="serif text-cyan-300">Live projects.</em>
            </h2>
            <p className="mt-2 max-w-lg text-sm text-white/70 sm:text-base">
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
      <div className="pe mx-auto w-full max-w-6xl">
        <Label no="04">Process &amp; Packages</Label>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: 5 Simple Process Steps */}
          <div className="lg:col-span-5">
            <h2 className="mb-7 text-[clamp(1.85rem,5vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
              How we <em className="serif text-cyan-300">work.</em>
            </h2>

            <ol className="relative pl-7">
              <span className="absolute left-0 top-1.5 h-[calc(100%-0.75rem)] w-px bg-white/10" />
              <span
                ref={line}
                className="absolute left-0 top-1.5 h-[calc(100%-0.75rem)] w-px origin-top bg-cyan-300"
              />
              {processSteps.map((step) => (
                <li key={step.no} data-reveal className="relative pb-6 last:pb-0">
                  <span className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-cyan-300 bg-[#05060f]" />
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
          <div className="lg:col-span-7">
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
      <div className="pe mx-auto w-full max-w-6xl space-y-10">
        {/* Clean About + Mission */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Label no="05">About Us</Label>
            <h2 className="text-[clamp(1.85rem,5vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
              {aboutContent.headingLead}{' '}
              <em className="serif text-cyan-300">{aboutContent.headingAccent}</em>
            </h2>
            <p data-reveal className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
              {aboutContent.summary}
            </p>
          </div>

          <div data-reveal className="lg:col-span-5">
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
      <div className="pe mx-auto w-full max-w-4xl">
        <Label no="06">FAQ</Label>
        <h2 className="mb-7 text-[clamp(1.85rem,5vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
          Common <em className="serif text-cyan-300">questions.</em>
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
