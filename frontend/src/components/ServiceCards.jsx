import MobileCardDeck from './MobileCardDeck.jsx'

const SERVICE_META = {
  'website-development': { tag: 'Fast Launch' },
  'graphic-design': { tag: 'Brand Ready' },
  'digital-marketing': { tag: 'Local Growth' },
  'social-media': { tag: 'Monthly Plan' },
  'website-care': { tag: '24/48h Care' },
  'business-support': { tag: 'All-in-One' },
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

function ServiceCardBody({ svc, onRequestQuote, compact = false }) {
  const meta = SERVICE_META[svc.id] || { tag: 'Studio Service' }

  return (
    <div className={`relative z-10 flex h-full flex-col justify-between ${compact ? 'p-4' : 'p-6'}`}>
      <div>
        {/* Top Row: Bespoke Icon Emblem + Pace Pill + Subtle Watermark Code */}
        <div className={`flex items-start justify-between gap-3 ${compact ? 'mb-3' : 'mb-4'}`}>
          <div className="flex items-center gap-2.5">
            <span
              className={`relative grid shrink-0 place-content-center border transition-transform duration-300 group-hover:scale-105 ${
                compact ? 'h-9 w-9 rounded-xl' : 'h-11 w-11 rounded-2xl'
              }`}
              style={{
                borderColor: `${svc.accent}38`,
                backgroundColor: `${svc.accent}14`,
                color: svc.accent,
                boxShadow: `0 8px 24px ${svc.accent}18`,
              }}
            >
              <ServiceIcon id={svc.id} className={compact ? 'h-4 w-4' : 'h-[19px] w-[19px]'} />
            </span>

            <div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                style={{
                  borderColor: `${svc.accent}30`,
                  backgroundColor: `${svc.accent}10`,
                  color: svc.accent,
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: svc.accent }} />
                {meta.tag}
              </span>
            </div>
          </div>

          <span
            className={`select-none font-bold leading-none tracking-[-0.04em] tabular-nums transition-colors duration-300 ${
              compact ? 'text-xl' : 'text-2xl'
            }`}
            style={{ color: `${svc.accent}30` }}
            aria-hidden="true"
          >
            {svc.code}
          </span>
        </div>

        {/* Title & Summary */}
        <h3 className={`font-semibold leading-snug tracking-[-0.02em] text-white ${compact ? 'text-[16px]' : 'text-[17px] sm:text-[18px]'}`}>
          {svc.title}
        </h3>
        <p className={`mt-1 leading-[1.55] text-white/62 ${compact ? 'text-[13px]' : 'text-[13.5px] sm:text-[14px]'}`}>
          {svc.description}
        </p>

        {/* Structured Micro-Deliverable List */}
        <ul className={`border-t border-white/[0.08] ${compact ? 'mt-3 space-y-1.5 pt-3' : 'mt-4 space-y-2 pt-4'}`}>
          {svc.items.map((point) => (
            <li
              key={point}
              className={`flex items-center gap-2 rounded-xl border border-white/[0.05] bg-white/[0.02] leading-snug text-white/82 transition-colors duration-200 group-hover:border-white/[0.09] group-hover:bg-white/[0.035] ${
                compact ? 'px-2.5 py-1.5 text-[12.5px]' : 'px-3 py-2 text-[13px]'
              }`}
            >
              <span
                className="grid h-4 w-4 shrink-0 place-content-center rounded-full text-[10px] font-bold"
                style={{
                  backgroundColor: `${svc.accent}1a`,
                  color: svc.accent,
                }}
                aria-hidden="true"
              >
                ✓
              </span>
              <span className="min-w-0 break-words">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Interactive Footer Action Strip */}
      <div className={compact ? 'mt-3.5' : 'mt-5 pt-1'}>
        <button
          type="button"
          onClick={() => onRequestQuote?.({ service: svc.title })}
          className={`group/btn flex w-full items-center justify-between gap-2 rounded-xl border border-white/[0.09] bg-white/[0.03] px-3.5 text-left font-semibold text-white/90 transition-[border-color,background-color,color] duration-200 active:scale-[0.99] hover:border-white/25 hover:bg-white/[0.07] hover:text-white ${
            compact ? 'min-h-[40px] py-2 text-[12.5px]' : 'min-h-[44px] py-2.5 text-[13px]'
          }`}
        >
          <span>Get a quote</span>
          <span
            className="grid h-6 w-6 shrink-0 place-content-center rounded-full text-xs transition-transform duration-200 group-hover/btn:translate-x-0.5"
            style={{
              backgroundColor: `${svc.accent}22`,
              color: svc.accent,
            }}
            aria-hidden="true"
          >
            →
          </span>
        </button>
      </div>
    </div>
  )
}

function DesktopServiceCard({ svc, onRequestQuote }) {
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <div data-reveal className="h-full min-w-0">
      <article
        onMouseMove={handleMove}
        className="group relative h-full overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#070b18]/85 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:border-white/20 hover:shadow-[0_24px_65px_rgba(0,0,0,0.6)]"
        style={{ '--mx': '50%', '--my': '0%' }}
      >
        {/* Top luminous hairline beam */}
        <div
          className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] opacity-65 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: `linear-gradient(90deg, transparent, ${svc.accent}, transparent)` }}
          aria-hidden="true"
        />

        {/* Subtle persistent corner accent aura */}
        <div
          className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(240px circle at 12% 0%, ${svc.accent}14, transparent 65%)`,
          }}
          aria-hidden="true"
        />

        {/* Cursor-tracked dynamic spotlight glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(320px circle at var(--mx) var(--my), ${svc.accent}1c, transparent 62%)`,
          }}
          aria-hidden="true"
        />

        <ServiceCardBody svc={svc} onRequestQuote={onRequestQuote} />
      </article>
    </div>
  )
}

export default function ServiceCards({ services, onRequestQuote }) {
  return (
    <>
      {/* Desktop & Tablet Grid */}
      <div className="hidden grid-cols-2 gap-5 md:grid lg:grid-cols-3">
        {services.map((svc) => (
          <DesktopServiceCard key={svc.id} svc={svc} onRequestQuote={onRequestQuote} />
        ))}
      </div>

      {/* Unique Mobile 3D Stacked Swipe Deck with Per-Service Accent Sync */}
      <MobileCardDeck
        items={services}
        getLabel={(svc) => svc.shortLabel}
        getAccent={(svc) => svc.accent}
        renderCard={(svc) => (
          <div className="group relative overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(220px circle at 10% 0%, ${svc.accent}18, transparent 65%)`,
              }}
              aria-hidden="true"
            />
            <ServiceCardBody svc={svc} onRequestQuote={onRequestQuote} compact />
          </div>
        )}
      />
    </>
  )
}
