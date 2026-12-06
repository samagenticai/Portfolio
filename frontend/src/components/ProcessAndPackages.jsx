import { useState } from 'react'
import { brand } from '../data.js'

const GOALS = [
  {
    id: 'website',
    title: 'New Website',
    sub: 'Fast responsive site or web app',
    accent: '#67e8f9',
    baseDays: [7, 10],
    servicePreset: 'Website Development',
    baseItems: ['Custom responsive UI', 'Mobile-first speed tuning'],
  },
  {
    id: 'brand',
    title: 'Brand & Visuals',
    sub: 'Identity, menus, flyers & posts',
    accent: '#fbbf24',
    baseDays: [3, 6],
    servicePreset: 'Graphic Design & Branding',
    baseItems: ['Cohesive brand look', 'Web & print ready files'],
  },
  {
    id: 'growth',
    title: 'SEO & Social',
    sub: 'Local visibility & active pages',
    accent: '#34d399',
    baseDays: [5, 8],
    servicePreset: 'Digital Marketing & SEO',
    baseItems: ['Local Google SEO setup', 'Content & growth roadmap'],
  },
  {
    id: 'launch',
    title: 'Full Launch',
    sub: 'Website + Branding + SEO',
    accent: '#a78bfa',
    baseDays: [10, 15],
    servicePreset: 'Website Development',
    baseItems: ['Complete custom website', 'Brand visuals & SEO setup'],
  },
]

const ADDONS = [
  { id: 'booking', label: 'WhatsApp & Booking Flow', days: 2, chip: 'Direct lead capture' },
  { id: 'catalog', label: 'Digital Menu / Store Catalog', days: 3, chip: 'Easy updates' },
  { id: 'social', label: 'Social Media Starter Pack', days: 2, chip: 'Branded posts' },
  { id: 'seo', label: 'On-Page & Local SEO', days: 2, chip: 'Google visibility' },
  { id: 'brand', label: 'Brand Identity & Logo', days: 2, chip: 'Visual consistency' },
  { id: 'care', label: 'Ongoing Care & Updates', days: 0, chip: 'Monthly option' },
]

const PACES = [
  { id: 'standard', label: 'Standard', mult: 1, note: 'Balanced schedule' },
  { id: 'fast', label: 'Priority Sprint', mult: 0.72, note: 'Faster delivery' },
  { id: 'monthly', label: 'Monthly Partner', mult: 1, note: 'Ongoing support' },
]

function GoalIcon({ id, className = 'h-[18px] w-[18px]' }) {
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
  if (id === 'website') {
    return (
      <svg {...p}>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 9h18M10 13l-2 2 2 2M14 13l2 2-2 2" />
      </svg>
    )
  }
  if (id === 'brand') {
    return (
      <svg {...p}>
        <path d="m12 19 7-7 3 3-7 7-3-3Z" />
        <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" />
      </svg>
    )
  }
  if (id === 'growth') {
    return (
      <svg {...p}>
        <path d="M3 20h18M6 16v-4M11 16V9M16 16v-6M6 9l5-4 4 3 5-5" />
      </svg>
    )
  }
  return (
    <svg {...p}>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
    </svg>
  )
}

function WhatsAppIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
    </svg>
  )
}

export default function ProcessAndPackages({ onRequestQuote }) {
  const [goalId, setGoalId] = useState('website')
  const [selectedAddons, setSelectedAddons] = useState(['booking', 'seo'])
  const [paceId, setPaceId] = useState('standard')

  const goal = GOALS.find((g) => g.id === goalId) || GOALS[0]
  const pace = PACES.find((p) => p.id === paceId) || PACES[0]
  const activeAddonObjs = ADDONS.filter((a) => selectedAddons.includes(a.id))

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  // Live dynamic delivery timeline calculation
  const extraDays = activeAddonObjs.reduce((sum, a) => sum + a.days, 0)
  const minDays = Math.max(2, Math.round((goal.baseDays[0] + extraDays * 0.7) * pace.mult))
  const maxDays = Math.max(minDays + 2, Math.round((goal.baseDays[1] + extraDays) * pace.mult))
  const timelineLabel = paceId === 'monthly' ? 'Monthly Retainer' : `${minDays} to ${maxDays} Days`

  const deliverables = [
    ...goal.baseItems,
    ...activeAddonObjs.map((a) => a.label),
  ]

  const scopeBrief = `Custom Scope: ${goal.title} (${pace.label}, Est. ${timelineLabel}). Included: ${deliverables.join(', ')}.`

  const whatsappUrl = `${brand.whatsappHref}?text=${encodeURIComponent(
    `Hello Syed Ahmad Digital Solutions,\nI built this custom scope on your website:\n${scopeBrief}\nPlease share a custom quote.`,
  )}`

  const handleLockScope = () => {
    onRequestQuote?.({
      service: goal.servicePreset,
      message: scopeBrief,
    })
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <h2 className="text-[clamp(1.65rem,3vw,2.45rem)] font-semibold leading-[1.14] tracking-[-0.028em] text-white">
            Build your custom scope{' '}
            <span className="text-white/55">in seconds.</span>
          </h2>
          <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-white/62 sm:text-[15px]">
            Pick your goal, toggle the features you need and preview your tailored launch blueprint live.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-[11.5px] font-medium text-white/75">
          <span
            className="h-2 w-2 rounded-full transition-colors duration-300"
            style={{ backgroundColor: goal.accent, boxShadow: `0 0 10px ${goal.accent}` }}
          />
          Interactive Scope Studio
        </span>
      </div>

      {/* Unified Split Workbench */}
      <div
        data-reveal
        className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#070b18]/88 shadow-[0_28px_90px_rgba(0,0,0,0.62)] backdrop-blur-2xl sm:rounded-[28px]"
      >
        {/* Top Reactive Accent Beam */}
        <span
          className="pointer-events-none absolute inset-x-10 top-0 h-px transition-all duration-500"
          style={{ background: `linear-gradient(90deg, transparent, ${goal.accent}bb, transparent)` }}
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 lg:divide-x lg:divide-white/[0.08]">
          {/* LEFT WORKBENCH: Interactive Controls */}
          <div className="min-w-0 space-y-6 p-5 sm:p-7 lg:col-span-7 lg:p-8">
            {/* Step 1: Goal Selector */}
            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-white/80">
                  <span className="mr-1.5 tabular-nums" style={{ color: goal.accent }}>01</span>
                  Choose your main goal
                </span>
                <span className="text-[11px] text-white/40">Select one</span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {GOALS.map((g) => {
                  const active = g.id === goalId
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGoalId(g.id)}
                      className="group flex min-w-0 items-center gap-3 rounded-2xl border p-3.5 text-left transition-[border-color,background-color] duration-200 active:scale-[0.99]"
                      style={
                        active
                          ? {
                              borderColor: `${g.accent}66`,
                              background: `radial-gradient(200px circle at 10% 50%, ${g.accent}1a, rgba(255,255,255,0.03) 72%)`,
                            }
                          : {
                              borderColor: 'rgba(255,255,255,0.08)',
                              backgroundColor: 'rgba(255,255,255,0.02)',
                            }
                      }
                    >
                      <span
                        className="grid h-10 w-10 shrink-0 place-content-center rounded-xl border transition-colors duration-200"
                        style={
                          active
                            ? {
                                borderColor: `${g.accent}55`,
                                backgroundColor: `${g.accent}1f`,
                                color: g.accent,
                              }
                            : {
                                borderColor: 'rgba(255,255,255,0.1)',
                                backgroundColor: 'rgba(255,255,255,0.03)',
                                color: 'rgba(255,255,255,0.6)',
                              }
                        }
                      >
                        <GoalIcon id={g.id} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block truncate text-[14px] font-semibold text-white">
                          {g.title}
                        </span>
                        <span className="block truncate text-[12px] text-white/55">
                          {g.sub}
                        </span>
                      </div>
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full border transition-all duration-200"
                        style={
                          active
                            ? { borderColor: g.accent, backgroundColor: g.accent, boxShadow: `0 0 10px ${g.accent}` }
                            : { borderColor: 'rgba(255,255,255,0.25)', backgroundColor: 'transparent' }
                        }
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 2: Interactive Feature Toggles */}
            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-white/80">
                  <span className="mr-1.5 tabular-nums" style={{ color: goal.accent }}>02</span>
                  Toggle features to include
                </span>
                <span className="text-[11px] tabular-nums text-white/45">
                  {selectedAddons.length} selected
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ADDONS.map((addon) => {
                  const on = selectedAddons.includes(addon.id)
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={on}
                      className="flex min-h-[48px] min-w-0 items-center justify-between gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-[border-color,background-color] duration-200 active:scale-[0.99]"
                      style={
                        on
                          ? {
                              borderColor: `${goal.accent}52`,
                              backgroundColor: `${goal.accent}12`,
                            }
                          : {
                              borderColor: 'rgba(255,255,255,0.08)',
                              backgroundColor: 'rgba(255,255,255,0.02)',
                            }
                      }
                    >
                      <div className="min-w-0">
                        <span className="block truncate text-[13px] font-medium text-white">
                          {addon.label}
                        </span>
                        <span className="block text-[11px] text-white/45">{addon.chip}</span>
                      </div>

                      {/* Real Tactile Switch Pill */}
                      <span
                        className="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200"
                        style={{ backgroundColor: on ? goal.accent : 'rgba(255,255,255,0.14)' }}
                        aria-hidden="true"
                      >
                        <span
                          className={`h-4 w-4 rounded-full bg-[#05060f] shadow transition-transform duration-200 ${
                            on ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 3: Delivery Pace Selector */}
            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-white/80">
                  <span className="mr-1.5 tabular-nums" style={{ color: goal.accent }}>03</span>
                  Preferred timeline pace
                </span>
                <span className="text-[11px] text-white/45">{pace.note}</span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.08] bg-[#040712]/75 p-1">
                {PACES.map((p) => {
                  const active = p.id === paceId
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPaceId(p.id)}
                      className={`min-h-[40px] rounded-lg px-2 py-2 text-[12px] font-medium transition-colors duration-200 ${
                        active
                          ? 'bg-white font-semibold text-[#05060f] shadow-sm'
                          : 'text-white/60 hover:bg-white/[0.04] hover:text-white'
                      }`}
                    >
                      {p.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* RIGHT BLUEPRINT TICKET: Live Reactive Output */}
          <div className="relative flex min-w-0 flex-col justify-between border-t border-white/[0.08] bg-gradient-to-b from-white/[0.025] to-transparent p-5 sm:p-7 lg:col-span-5 lg:border-t-0 lg:p-8">
            {/* Subtle Blueprint Dot Grid */}
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(240px circle at 90% 0%, ${goal.accent}1c, transparent 68%)`,
              }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              {/* Ticket Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: goal.accent }}>
                    Live Blueprint
                  </span>
                  <h3 className="mt-0.5 text-xl font-semibold tracking-[-0.02em] text-white">
                    {goal.title}
                  </h3>
                </div>

                <div className="rounded-xl border border-white/[0.1] bg-[#040712]/80 px-3 py-1.5 text-right">
                  <span className="block text-[10px] text-white/45">Est. Timeline</span>
                  <span
                    key={timelineLabel}
                    className="hero-fade block text-sm font-semibold tabular-nums"
                    style={{ color: goal.accent }}
                  >
                    {timelineLabel}
                  </span>
                </div>
              </div>

              {/* Live 4-Stage Visual Delivery Bar */}
              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-[11px] text-white/50">
                  <span>Delivery Flow</span>
                  <span>{pace.label}</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {['Brief', 'Design', 'Build', 'Launch'].map((stage, i) => (
                    <div key={stage} className="rounded-lg border border-white/[0.07] bg-[#040712]/70 px-2 py-1.5 text-center">
                      <span
                        className="mx-auto mb-1 block h-1 w-full rounded-full transition-colors duration-300"
                        style={{
                          backgroundColor: goal.accent,
                          opacity: 0.35 + i * 0.21,
                        }}
                      />
                      <span className="text-[10.5px] font-medium text-white/75">{stage}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Included Deliverables Checklist */}
              <div className="mt-5">
                <div className="mb-2.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-white/80">Included in your build</span>
                  <span className="tabular-nums text-white/45">{deliverables.length} items</span>
                </div>

                <ul className="space-y-2">
                  {deliverables.map((item) => (
                    <li
                      key={item}
                      className="hero-fade flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-[#040712]/65 px-3 py-2 text-[13px] text-white/88"
                    >
                      <span
                        className="grid h-4 w-4 shrink-0 place-content-center rounded-full text-[10px] font-bold"
                        style={{ backgroundColor: `${goal.accent}22`, color: goal.accent }}
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      <span className="min-w-0 truncate">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Live Action Buttons */}
            <div className="relative z-10 mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={handleLockScope}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[#05060f] shadow-lg transition-[filter,transform] duration-200 active:scale-[0.99] hover:brightness-110"
                style={{
                  backgroundColor: goal.accent,
                  boxShadow: `0 10px 28px ${goal.accent}33`,
                }}
              >
                <span>Lock Scope &amp; Get Quote</span>
                <span>→</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/[0.09] px-4 py-2.5 text-sm font-medium text-emerald-200 transition-colors hover:border-emerald-300/60 hover:bg-emerald-500/[0.18]"
              >
                <WhatsAppIcon />
                <span>Send Scope on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
