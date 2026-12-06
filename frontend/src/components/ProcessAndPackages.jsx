import { useEffect, useState } from 'react'
import MobileCardDeck from './MobileCardDeck.jsx'

const STEP_META = [
  { no: '01', pace: 'Day 1', icon: 'discovery', accent: '#67e8f9' },
  { no: '02', pace: 'Day 2', icon: 'plan', accent: '#38bdf8' },
  { no: '03', pace: 'Days 3 to 10', icon: 'create', accent: '#34d399' },
  { no: '04', pace: 'Days 11 to 12', icon: 'review', accent: '#fbbf24' },
  { no: '05', pace: 'Launch & Care', icon: 'launch', accent: '#a78bfa' },
]

const PACKAGE_META = {
  'Business Starter': {
    accent: '#67e8f9',
    pace: '7 to 10 days',
    icon: 'business',
    highlights: ['Clean Website', 'Contact Flow', 'On-Page SEO'],
  },
  'Clinic Online Presence': {
    accent: '#34d399',
    pace: '7 to 14 days',
    icon: 'clinic',
    highlights: ['Doctor Profiles', 'Booking Form', 'Social Graphics'],
  },
  'Restaurant Digital Presence': {
    accent: '#fbbf24',
    pace: '7 to 12 days',
    icon: 'restaurant',
    highlights: ['Digital Menu', 'Map & Hours', 'Promo Visuals'],
  },
  'Monthly Creative & Marketing': {
    accent: '#a78bfa',
    pace: 'Monthly Plan',
    icon: 'monthly',
    highlights: ['Post Designs', 'Social Growth', 'Site & SEO Care'],
  },
}

function StepIcon({ name, className = 'h-4 w-4' }) {
  const p = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  switch (name) {
    case 'discovery':
      return (
        <svg {...p}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      )
    case 'plan':
      return (
        <svg {...p}>
          <rect x="4" y="3" width="16" height="18" rx="2.5" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
      )
    case 'create':
      return (
        <svg {...p}>
          <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
        </svg>
      )
    case 'review':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      )
    default:
      return (
        <svg {...p}>
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
        </svg>
      )
  }
}

function PackageIcon({ name, className = 'h-[18px] w-[18px]' }) {
  const p = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  switch (name) {
    case 'clinic':
      return (
        <svg {...p}>
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M12 8.5v7M8.5 12h7" />
        </svg>
      )
    case 'restaurant':
      return (
        <svg {...p}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z" />
          <path d="M9 8h6M9 12h6M9 16h4" />
        </svg>
      )
    case 'monthly':
      return (
        <svg {...p}>
          <path d="M3 20h18M6 16v-4M11 16V9M16 16v-6M6 9l5-4 4 3 5-5" />
        </svg>
      )
    default:
      return (
        <svg {...p}>
          <rect x="3" y="4" width="18" height="15" rx="2.5" />
          <path d="M3 9h18M8 14h5" />
        </svg>
      )
  }
}

function PackageCardBody({ pkg, meta, onRequestQuote, compact = false }) {
  return (
    <div className={`relative z-10 flex h-full flex-col justify-between ${compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'}`}>
      <div>
        {/* Top Row: Glowing Icon Emblem + Category Pill + Turnaround Pill */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="grid h-10 w-10 shrink-0 place-content-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
              style={{
                borderColor: `${meta.accent}40`,
                backgroundColor: `${meta.accent}16`,
                color: meta.accent,
                boxShadow: `0 6px 20px ${meta.accent}1c`,
              }}
            >
              <PackageIcon name={meta.icon} />
            </span>

            <span
              className="truncate rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
              style={{
                borderColor: `${meta.accent}35`,
                backgroundColor: `${meta.accent}12`,
                color: meta.accent,
              }}
            >
              {pkg.tag}
            </span>
          </div>

          <span className="shrink-0 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[10.5px] font-medium text-white/60">
            {meta.pace}
          </span>
        </div>

        {/* Title & Description */}
        <h4 className="text-[17px] font-semibold leading-snug tracking-[-0.02em] text-white">
          {pkg.name}
        </h4>
        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-white/65">
          {pkg.description}
        </p>

        {/* Scannable Deliverable Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-3.5">
          {meta.highlights.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 text-[11.5px] font-medium text-white/80"
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: meta.accent }} />
              <span>{chip}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Full-Width Interactive Action Strip */}
      <div className="mt-5 pt-1">
        <button
          type="button"
          onClick={() =>
            onRequestQuote?.({
              service: pkg.servicePreset,
              businessType: pkg.businessPreset,
            })
          }
          className="group/btn flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl border border-white/[0.09] bg-white/[0.03] px-3.5 py-2 text-left text-[12.5px] font-semibold text-white/90 transition-[border-color,background-color,color] duration-200 active:scale-[0.99] hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
        >
          <span>Request a Custom Quote</span>
          <span
            className="grid h-6 w-6 shrink-0 place-content-center rounded-full text-xs transition-transform duration-200 group-hover/btn:translate-x-0.5"
            style={{ backgroundColor: `${meta.accent}24`, color: meta.accent }}
            aria-hidden="true"
          >
            →
          </span>
        </button>
      </div>
    </div>
  )
}

function DesktopPackageCard({ pkg, meta, onRequestQuote }) {
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <div data-reveal className="h-full min-w-0">
      <article
        onMouseMove={handleMove}
        className="group relative h-full overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#070b18]/86 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_24px_65px_rgba(0,0,0,0.62)]"
        style={{ '--mx': '50%', '--my': '0%' }}
      >
        {/* Top luminous hairline beam */}
        <span
          className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] opacity-65 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: `linear-gradient(90deg, transparent, ${meta.accent}, transparent)` }}
          aria-hidden="true"
        />
        {/* Subtle corner accent aura */}
        <span
          className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: `radial-gradient(220px circle at 12% 0%, ${meta.accent}15, transparent 65%)` }}
          aria-hidden="true"
        />
        {/* Cursor-tracked radial spotlight glow */}
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: `radial-gradient(280px circle at var(--mx) var(--my), ${meta.accent}1c, transparent 62%)` }}
          aria-hidden="true"
        />

        <PackageCardBody pkg={pkg} meta={meta} onRequestQuote={onRequestQuote} />
      </article>
    </div>
  )
}

export default function ProcessAndPackages({ processSteps, packages, onRequestQuote }) {
  const [activeStep, setActiveStep] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || processSteps.length <= 1) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => {
      setActiveStep((i) => (i + 1) % processSteps.length)
    }, 3600)
    return () => clearInterval(timer)
  }, [paused, processSteps.length])

  const activeMeta = STEP_META[activeStep] || STEP_META[0]
  const progressPct = Math.round(((activeStep + 1) / Math.max(1, processSteps.length)) * 100)

  const enrichedPackages = packages.map((pkg) => ({
    ...pkg,
    meta: PACKAGE_META[pkg.name] || {
      accent: '#67e8f9',
      pace: 'Custom',
      icon: 'business',
      highlights: ['Tailored Scope', 'Modern Design', 'Direct Support'],
    },
  }))

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      {/* LEFT COLUMN: Interactive Frosted Studio Workflow Stepper */}
      <div
        className="min-w-0 lg:col-span-5"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="mb-5">
          <h2 className="text-[clamp(1.65rem,3vw,2.35rem)] font-semibold leading-[1.15] tracking-[-0.028em] text-white">
            How we work.
          </h2>
          <p className="mt-2 text-[14.5px] leading-relaxed text-white/60">
            Clear milestones from first brief to launch, with zero guesswork.
          </p>
        </div>

        <div
          data-reveal
          className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#070b18]/86 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-5"
        >
          {/* Top reactive hairline */}
          <span
            className="pointer-events-none absolute inset-x-8 top-0 h-px transition-all duration-500"
            style={{ background: `linear-gradient(90deg, transparent, ${activeMeta.accent}99, transparent)` }}
            aria-hidden="true"
          />

          {/* Compact Stepper Header + Animated Progress Track */}
          <div className="mb-4">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-white/85">5-Step Delivery Flow</span>
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums transition-colors duration-300"
                style={{ backgroundColor: `${activeMeta.accent}1c`, color: activeMeta.accent }}
              >
                0{activeStep + 1} / 0{processSteps.length}
              </span>
            </div>
            <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
              <div
                className="h-full rounded-full transition-[width,background-color] duration-500 ease-out"
                style={{ width: `${progressPct}%`, backgroundColor: activeMeta.accent }}
              />
            </div>
          </div>

          {/* Interactive Step Cards */}
          <ol className="relative space-y-2">
            {processSteps.map((step, i) => {
              const meta = STEP_META[i] || STEP_META[0]
              const isActive = i === activeStep
              const isDone = i < activeStep

              return (
                <li key={step.no}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveStep(i)}
                    onFocus={() => setActiveStep(i)}
                    onClick={() => setActiveStep(i)}
                    className="group relative flex w-full items-start gap-3.5 rounded-2xl border p-3 text-left transition-[background-color,border-color] duration-300"
                    style={
                      isActive
                        ? {
                            borderColor: `${meta.accent}52`,
                            background: `radial-gradient(220px circle at 8% 50%, ${meta.accent}18, rgba(255,255,255,0.03) 72%)`,
                          }
                        : {
                            borderColor: 'rgba(255,255,255,0.05)',
                            backgroundColor: 'rgba(255,255,255,0.015)',
                          }
                    }
                  >
                    {/* Step Icon Circle */}
                    <span
                      className="grid h-9 w-9 shrink-0 place-content-center rounded-xl border transition-all duration-300"
                      style={
                        isActive
                          ? {
                              borderColor: `${meta.accent}66`,
                              backgroundColor: `${meta.accent}20`,
                              color: meta.accent,
                              boxShadow: `0 6px 20px ${meta.accent}28`,
                            }
                          : isDone
                          ? {
                              borderColor: `${meta.accent}35`,
                              backgroundColor: `${meta.accent}10`,
                              color: meta.accent,
                            }
                          : {
                              borderColor: 'rgba(255,255,255,0.1)',
                              backgroundColor: 'rgba(255,255,255,0.03)',
                              color: 'rgba(255,255,255,0.55)',
                            }
                      }
                    >
                      <StepIcon name={meta.icon} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[14px] font-semibold tracking-[-0.01em] text-white">
                          <span
                            className="mr-2 text-xs font-semibold tabular-nums transition-colors duration-300"
                            style={{ color: isActive || isDone ? meta.accent : 'rgba(255,255,255,0.4)' }}
                          >
                            {step.no}
                          </span>
                          {step.title}
                        </span>

                        <span
                          className="rounded-md px-2 py-0.5 text-[10.5px] font-medium transition-colors duration-300"
                          style={
                            isActive
                              ? { backgroundColor: `${meta.accent}1a`, color: meta.accent }
                              : { backgroundColor: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.45)' }
                          }
                        >
                          {meta.pace}
                        </span>
                      </div>

                      <p
                        className={`mt-1 text-[13px] leading-relaxed transition-colors duration-300 ${
                          isActive ? 'text-white/78' : 'text-white/55'
                        }`}
                      >
                        {step.text}
                      </p>
                    </div>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </div>

      {/* RIGHT COLUMN: Executive Packages Grid (Desktop) + Accent-Synced 3D Swipe Deck (Mobile) */}
      <div className="min-w-0 lg:col-span-7">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="text-[clamp(1.45rem,2.4vw,2rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-white">
              Packages
            </h3>
            <p className="mt-1.5 text-[14.5px] text-white/60">
              Flexible scopes tailored to your goals and budget.
            </p>
          </div>

          <span className="hidden items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-[11.5px] font-medium text-white/75 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Custom quotes within 24h
          </span>
        </div>

        {/* Desktop & Tablet 2x2 Spotlight Grid */}
        <div className="hidden grid-cols-2 gap-4 md:grid">
          {enrichedPackages.map((pkg) => (
            <DesktopPackageCard
              key={pkg.name}
              pkg={pkg}
              meta={pkg.meta}
              onRequestQuote={onRequestQuote}
            />
          ))}
        </div>

        {/* Mobile Accent-Synced 3D Swipe Deck */}
        <MobileCardDeck
          items={enrichedPackages}
          getLabel={(pkg) => pkg.shortLabel}
          getAccent={(pkg) => pkg.meta.accent}
          renderCard={(pkg) => (
            <div className="group relative overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(220px circle at 10% 0%, ${pkg.meta.accent}18, transparent 65%)`,
                }}
                aria-hidden="true"
              />
              <PackageCardBody pkg={pkg} meta={pkg.meta} onRequestQuote={onRequestQuote} compact />
            </div>
          )}
        />
      </div>
    </div>
  )
}
