import { useState } from 'react'
import { brand } from '../data.js'

const SERVICE_META = {
  'website-development': { tag: 'Fast Launch', timeline: '7–14 days' },
  'graphic-design': { tag: 'Brand Ready', timeline: '3–7 days' },
  'digital-marketing': { tag: 'Local Growth', timeline: 'Ongoing / 14 days' },
  'social-media': { tag: 'Monthly Plan', timeline: 'Monthly cycle' },
  'website-care': { tag: '24/48h Care', timeline: 'Priority care' },
  'business-support': { tag: 'All-in-One', timeline: 'Flexible scope' },
}

function ServiceIcon({ id, className = 'h-5 w-5' }) {
  const props = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.75',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  switch (id) {
    case 'website-development':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M3 9h18" />
          <path d="m10 13-2 2 2 2" />
          <path d="m14 13 2 2-2 2" />
        </svg>
      )
    case 'graphic-design':
      return (
        <svg {...props}>
          <path d="m12 19 7-7 3 3-7 7-3-3Z" />
          <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z" />
          <path d="m2 2 7.586 7.586" />
          <circle cx="11" cy="11" r="2" />
        </svg>
      )
    case 'digital-marketing':
      return (
        <svg {...props}>
          <path d="M3 20h18" />
          <path d="M6 16v-4" />
          <path d="M11 16V9" />
          <path d="M16 16v-6" />
          <path d="m6 9 5-4 4 3 5-5" />
          <path d="M16 3h4v4" />
        </svg>
      )
    case 'social-media':
      return (
        <svg {...props}>
          <circle cx="18" cy="5" r="2.5" />
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="19" r="2.5" />
          <path d="m8.2 10.8 7.5-4.4" />
          <path d="m8.2 13.2 7.5 4.4" />
        </svg>
      )
    case 'website-care':
      return (
        <svg {...props}>
          <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      )
    default:
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="6" rx="2" />
          <rect x="3" y="14" width="18" height="6" rx="2" />
          <path d="M7 7h.01" />
          <path d="M7 17h.01" />
        </svg>
      )
  }
}

export default function ServiceCards({ services, onRequestQuote }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeSvc = services[activeIdx] || services[0]
  const activeMeta = SERVICE_META[activeSvc?.id] || { tag: 'Studio Service', timeline: 'Custom' }

  const handleQuote = (svc) => {
    onRequestQuote?.({
      service: svc.title,
      message: `Interested in ${svc.title}. Please share timeline and pricing options.`,
    })
  }

  return (
    <div className="space-y-6">
      {/* MOBILE & TABLET (< lg): Sleek Agency Accordion Rows */}
      <div className="divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#070b18]/85 backdrop-blur-xl lg:hidden">
        {services.map((svc, idx) => {
          const isOpen = idx === activeIdx
          const meta = SERVICE_META[svc.id] || { tag: 'Studio Service', timeline: 'Custom' }

          return (
            <div key={svc.id} className="transition-colors">
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors active:bg-white/[0.03]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="grid h-10 w-10 shrink-0 place-content-center rounded-xl border"
                    style={{
                      borderColor: `${svc.accent}40`,
                      backgroundColor: isOpen ? `${svc.accent}20` : `${svc.accent}10`,
                      color: svc.accent,
                    }}
                  >
                    <ServiceIcon id={svc.id} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold tabular-nums" style={{ color: svc.accent }}>
                        {svc.code}
                      </span>
                      <span className="text-[11px] font-medium text-white/50">{meta.tag}</span>
                    </div>
                    <h3 className="truncate text-[15px] font-semibold text-white">{svc.title}</h3>
                  </div>
                </div>

                <span
                  className={`grid h-7 w-7 shrink-0 place-content-center rounded-full border border-white/12 text-xs text-white/70 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 border-cyan-300/40 text-cyan-300' : ''
                  }`}
                  aria-hidden="true"
                >
                  ▾
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-white/[0.06] bg-white/[0.02] px-4 pt-3 pb-4">
                  <p className="text-[13px] leading-relaxed text-white/70">{svc.description}</p>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {svc.items.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-[12.5px] text-white/85">
                        <span className="mt-0.5 font-bold" style={{ color: svc.accent }} aria-hidden="true">
                          ✓
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleQuote(svc)}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 to-teal-300 px-4 py-2 text-xs font-semibold text-[#05060f]"
                    >
                      <span>Get a quote</span>
                      <span>→</span>
                    </button>
                    <a
                      href={brand.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white"
                    >
                      WhatsApp ↗
                    </a>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* DESKTOP (lg+): Agency Editorial Split — Numbered Index + Sticky Capability Spotlight */}
      <div className="hidden grid-cols-12 items-start gap-8 lg:grid">
        {/* Left: Clean Editorial Capability Index */}
        <div className="col-span-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {services.map((svc, idx) => {
            const isSelected = idx === activeIdx
            const meta = SERVICE_META[svc.id] || { tag: 'Studio Service' }

            return (
              <button
                key={svc.id}
                type="button"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className="group relative flex w-full items-center justify-between gap-4 py-4.5 pr-4 pl-3 text-left transition-colors duration-200 hover:bg-white/[0.025]"
              >
                <span
                  className="absolute top-3 bottom-3 left-0 w-[3px] rounded-full transition-opacity duration-200"
                  style={{
                    backgroundColor: svc.accent,
                    opacity: isSelected ? 1 : 0,
                  }}
                  aria-hidden="true"
                />

                <div className="flex min-w-0 items-center gap-4">
                  <span
                    className="text-sm font-bold tabular-nums transition-colors"
                    style={{ color: isSelected ? svc.accent : 'rgba(255,255,255,0.35)' }}
                  >
                    {svc.code}
                  </span>

                  <div className="min-w-0">
                    <h3
                      className={`text-[17px] font-semibold tracking-[-0.015em] transition-colors ${
                        isSelected ? 'text-white' : 'text-white/75 group-hover:text-white'
                      }`}
                    >
                      {svc.title}
                    </h3>
                    <p className="mt-0.5 truncate text-[12.5px] text-white/50">
                      {meta.tag} · {svc.items[0]}
                    </p>
                  </div>
                </div>

                <span
                  className={`grid h-8 w-8 shrink-0 place-content-center rounded-full border text-xs transition-all duration-200 ${
                    isSelected
                      ? 'translate-x-0.5 border-transparent text-[#05060f]'
                      : 'border-white/12 text-white/45 group-hover:border-white/30 group-hover:text-white'
                  }`}
                  style={isSelected ? { backgroundColor: svc.accent } : undefined}
                  aria-hidden="true"
                >
                  →
                </span>
              </button>
            )
          })}
        </div>

        {/* Right: Active Service Spotlight Panel */}
        {activeSvc && (
          <div className="col-span-6">
            <div className="relative overflow-hidden rounded-[24px] border border-white/[0.12] bg-[#070b18]/92 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
              <span
                className="pointer-events-none absolute inset-x-10 top-0 h-px"
                style={{
                  background: `linear-gradient(90deg, transparent, ${activeSvc.accent}, transparent)`,
                }}
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 place-content-center rounded-2xl border"
                    style={{
                      borderColor: `${activeSvc.accent}45`,
                      backgroundColor: `${activeSvc.accent}18`,
                      color: activeSvc.accent,
                    }}
                  >
                    <ServiceIcon id={activeSvc.id} className="h-5 w-5" />
                  </span>
                  <div>
                    <span
                      className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                      style={{ color: activeSvc.accent }}
                    >
                      {activeSvc.code} · {activeMeta.tag}
                    </span>
                    <p className="text-xs text-white/50">Typical delivery: {activeMeta.timeline}</p>
                  </div>
                </div>
              </div>

              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] text-white">
                {activeSvc.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-white/70">
                {activeSvc.description}
              </p>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
                  What&apos;s Included
                </p>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {activeSvc.items.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-[13px] text-white/85"
                    >
                      <span className="mt-0.5 font-bold" style={{ color: activeSvc.accent }} aria-hidden="true">
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => handleQuote(activeSvc)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 to-teal-300 px-5 py-3 text-sm font-semibold text-[#05060f] shadow-[0_10px_28px_rgba(103,232,249,0.22)] transition hover:brightness-110"
                >
                  <span>Request a Quote</span>
                  <span>→</span>
                </button>
                <a
                  href={brand.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-white transition hover:border-emerald-400/50 hover:text-emerald-300"
                >
                  WhatsApp ↗
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
