import { useState } from 'react'
import { studioShowcaseItems } from '../data.js'

const FILTER_TABS = [
  'All Work',
  'Websites',
  'Graphic Design',
  'SEO & Social',
  'Branding',
]

function ExternalIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
    </svg>
  )
}

function CardVisualCover({ item }) {
  const accent = `hsl(${item.hue ?? 195}, 86%, 64%)`

  if (item.coverImage) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#040712]">
        <img
          src={item.coverImage}
          alt={`${item.title} website preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b18] via-transparent to-transparent opacity-60"
          aria-hidden="true"
        />
      </div>
    )
  }

  if (item._id === 'grit-digital-agency') {
    return (
      <div
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden px-4 pt-11 pb-4"
        style={{
          background: `radial-gradient(220px circle at 85% 15%, ${accent}30, #070b18 75%)`,
        }}
      >
        <div className="flex items-center justify-end">
          <span className="rounded-full border border-white/12 bg-white/[0.05] px-2 py-0.5 text-[10px] font-medium text-white/70">
            gritdigitalagancy.com
          </span>
        </div>

        <div>
          <span
            className="inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold"
            style={{ borderColor: `${accent}45`, backgroundColor: `${accent}18`, color: accent }}
          >
            AI &amp; Digital Agency
          </span>
          <p className="mt-2 text-base font-semibold leading-tight tracking-[-0.02em] text-white">
            Build Smarter. Work Faster with AI.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-1.5 w-16 rounded-full" style={{ backgroundColor: accent }} />
          <span className="h-1.5 w-10 rounded-full bg-white/20" />
          <span className="h-1.5 w-6 rounded-full bg-white/12" />
        </div>
      </div>
    )
  }

  if (item.category === 'Graphic Design') {
    return (
      <div
        className="relative flex aspect-[16/10] w-full flex-col justify-end overflow-hidden px-4 pt-11 pb-4"
        style={{
          background: 'linear-gradient(135deg, #1b1736 0%, #0d1124 65%, #070b18 100%)',
        }}
      >
        <div className="grid grid-cols-2 gap-2">
          {['MENU', 'FLYER', 'SOCIAL POST', 'LOGO'].map((tag, i) => (
            <div
              key={tag}
              className="flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2.5"
            >
              <span className="text-[11px] font-bold tracking-[0.06em] text-white/90">{tag}</span>
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: i % 2 === 0 ? '#fbbf24' : '#67e8f9' }}
              />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (item.category === 'SEO & Social') {
    return (
      <div
        className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden px-4 pt-11 pb-4"
        style={{
          background: `radial-gradient(200px circle at 80% 20%, ${accent}28, #070b18 75%)`,
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-emerald-300">Local Search &amp; Reach</span>
          <span className="rounded-md bg-emerald-400/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
            Growth System
          </span>
        </div>
        <svg viewBox="0 0 220 68" className="h-16 w-full" fill="none" aria-hidden="true">
          <path
            d="M4 58 C34 52, 56 44, 86 46 C116 48, 136 28, 168 22 C188 18, 202 10, 216 6"
            stroke="#34d399"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="214" cy="7" r="4" fill="#34d399" />
        </svg>
        <div className="flex items-center gap-2 text-[10.5px] text-white/60">
          <span>Google Profile</span>
          <span>·</span>
          <span>On-Page SEO</span>
          <span>·</span>
          <span>Social Posts</span>
        </div>
      </div>
    )
  }

  // Branding visual cover
  return (
    <div
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden px-4 pt-11 pb-4"
      style={{
        background: `radial-gradient(220px circle at 20% 20%, ${accent}30, #070b18 75%)`,
      }}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-violet-300">Brand Identity Kit</span>
        <div className="flex items-center gap-1.5">
          {['#67e8f9', '#a78bfa', '#fbbf24', '#34d399'].map((sw) => (
            <span key={sw} className="h-3 w-3 rounded-full" style={{ backgroundColor: sw }} />
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
        <span className="block text-sm font-semibold text-white">Logo · Typography · Profile</span>
        <span className="mt-0.5 block text-[11px] text-white/55">Consistent print &amp; web system</span>
      </div>
    </div>
  )
}

export default function PortfolioShowcase({ projects = [], onRequestQuote }) {
  const [activeTab, setActiveTab] = useState('All Work')
  const [activeCaseModal, setActiveCaseModal] = useState(null)

  const allItems = [...projects, ...studioShowcaseItems]

  const visibleItems =
    activeTab === 'All Work'
      ? allItems
      : allItems.filter((item) => (item.category || 'Websites') === activeTab)

  const liveClientItems = visibleItems.filter((item) => item.isClientWork !== false)
  const studioKitItems = visibleItems.filter((item) => item.isClientWork === false)

  const handleViewCase = (item) => {
    setActiveCaseModal(item)
  }

  const renderProjectCard = (item) => {
    const accent = `hsl(${item.hue ?? 195}, 86%, 64%)`
    const hasLive = Boolean(item.live && item.live.trim() && item.live.trim() !== '#')

    return (
      <article
        key={item._id || item.title}
        className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.1] bg-[#070b18]/88 shadow-[0_18px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-white/25"
      >
        <div className="relative overflow-hidden border-b border-white/[0.08]">
          <CardVisualCover item={item} />

          <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-white/15 bg-[#05060f]/80 px-2.5 py-0.5 text-[10.5px] font-semibold text-white backdrop-blur-md">
              {item.category || 'Websites'}
            </span>
            {item.country && (
              <span className="rounded-full border border-white/10 bg-[#05060f]/75 px-2 py-0.5 text-[10px] font-medium text-white/75 backdrop-blur-md">
                {item.country}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="flex items-center justify-between gap-2 text-[11px] font-medium">
              <span style={{ color: accent }}>
                {item.clientName || item.title}
              </span>
              <span className={item.isClientWork === false ? 'text-amber-300/80' : 'text-emerald-300/85'}>
                {item.isClientWork === false ? 'Concept Kit' : 'Live Client Work'}
              </span>
            </div>

            <h3 className="mt-1 text-[17px] font-semibold leading-snug tracking-[-0.015em] text-white">
              {item.title}
            </h3>
            <p className="mt-0.5 text-[13px] text-white/60">
              {item.industry}
            </p>

            {item.result && (
              <p className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-2 text-[12px] leading-snug text-emerald-200/95">
                <span className="mt-0.5 font-bold text-emerald-300" aria-hidden="true">✓</span>
                <span>{item.result}</span>
              </p>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2 pt-1">
            {hasLive ? (
              <>
                <a
                  href={item.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-400 px-3.5 py-2 text-xs font-semibold text-[#05060f] transition-[filter,transform] active:scale-[0.98] hover:brightness-110"
                >
                  <span>View live site</span>
                  <ExternalIcon />
                </a>
                <button
                  type="button"
                  onClick={() => handleViewCase(item)}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/90 transition-colors hover:border-cyan-300/60 hover:text-cyan-200"
                >
                  <span>Details</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => handleViewCase(item)}
                className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-cyan-300/50 hover:text-cyan-200"
              >
                <span>Preview Kit</span>
                <span>→</span>
              </button>
            )}
          </div>
        </div>
      </article>
    )
  }

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* 1) Filter Tabs: All Work | Websites | Graphic Design | SEO & Social | Branding */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FILTER_TABS.map((tab) => {
          const active = activeTab === tab
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`min-h-[38px] shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                active
                  ? 'border-cyan-300 bg-cyan-300 text-[#05060f] shadow-[0_8px_22px_rgba(103,232,249,0.22)]'
                  : 'border-white/[0.12] bg-white/[0.03] text-white/70 hover:border-white/30 hover:text-white'
              }`}
            >
              {tab}
            </button>
          )
        })}
      </div>

      {/* 2) Live Client Work Section */}
      {liveClientItems.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Client work — live right now
            </h3>
            <span className="hidden text-xs text-white/45 sm:inline">
              Click any card to open the live production site
            </span>
          </div>

          {/* Mobile (< sm): Compact Horizontal Agency Showcase Rows */}
          <div className="space-y-3 sm:hidden">
            {liveClientItems.map((item) => {
              const hasLive = Boolean(item.live && item.live.trim() && item.live.trim() !== '#')
              return (
                <article
                  key={item._id || item.title}
                  className="flex items-center gap-3 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111C30]/92 p-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.35)]"
                >
                  <button
                    type="button"
                    onClick={() => handleViewCase(item)}
                    className="relative h-[70px] w-[96px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#080F1F]"
                    aria-label={`View details for ${item.title}`}
                  >
                    {item.coverImage ? (
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="grid h-full w-full place-content-center text-[10px] font-bold text-cyan-300">
                        {item.clientName}
                      </div>
                    )}
                    <span className="absolute top-1.5 left-1.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-[#080F1F]" />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-cyan-300">
                      <span className="truncate">{item.country || 'Live'}</span>
                      <span className="text-white/25">·</span>
                      <span className="text-emerald-300">Live</span>
                    </div>
                    <h4 className="mt-0.5 truncate text-[14.5px] font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="truncate text-[11.5px] text-white/60">
                      {item.industry}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      {hasLive && (
                        <a
                          href={item.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-[#53EAFD] px-2.5 py-1 text-[11px] font-semibold text-[#050B18]"
                        >
                          <span>Live Site</span>
                          <ExternalIcon className="h-3 w-3" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => handleViewCase(item)}
                        className="rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-white/85"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Desktop & Tablet (sm+): Unchanged Full Card Grid */}
          <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {liveClientItems.map(renderProjectCard)}
          </div>
        </div>
      )}

      {/* 3) Studio Showcase Concept Kits (Clearly Separated) */}
      {studioKitItems.length > 0 && (
        <div className="space-y-4 border-t border-white/[0.08] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-amber-300/90">
              <span className="h-2 w-2 rounded-full bg-amber-300" />
              Studio showcase — concept kits, not client work
            </h3>
            <span className="hidden text-xs text-white/45 sm:inline">
              Sample templates &amp; growth systems available for new projects
            </span>
          </div>

          {/* Mobile (< sm): Compact Horizontal Swipe Strip */}
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:hidden">
            {studioKitItems.map((item) => (
              <article
                key={item._id || item.title}
                onClick={() => handleViewCase(item)}
                className="flex w-[240px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-white/[0.1] bg-[#111C30]/90 p-3.5 shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full border border-white/12 bg-[#080F1F] px-2.5 py-0.5 text-[10px] font-semibold text-cyan-300">
                    {item.category}
                  </span>
                  <h4 className="mt-2 text-[14.5px] font-semibold text-white">{item.title}</h4>
                  <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-white/60">
                    {item.industry}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold text-cyan-300">
                  Preview Kit →
                </span>
              </article>
            ))}
          </div>

          {/* Desktop & Tablet (sm+): Unchanged Full Card Grid */}
          <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {studioKitItems.map(renderProjectCard)}
          </div>
        </div>
      )}

      {/* Case Study Quick-View Panel */}
      {activeCaseModal && (
        <div className="hero-fade relative overflow-hidden rounded-2xl border border-cyan-300/30 bg-[#070b18]/95 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cyan-300">
                {activeCaseModal.category || 'Websites'} · {activeCaseModal.country || 'Remote'}
              </span>
              <h3 className="mt-1 text-xl font-semibold text-white">{activeCaseModal.title}</h3>
              <p className="mt-1 text-sm text-white/65">{activeCaseModal.goal}</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveCaseModal(null)}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/75 hover:text-white"
            >
              Close ✕
            </button>
          </div>

          {activeCaseModal.deliverables?.length > 0 && (
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {activeCaseModal.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2 text-xs text-white/80">
                  <span className="mt-0.5 font-bold text-emerald-300" aria-hidden="true">✓</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(activeCaseModal.tags || activeCaseModal.gallery || [])
                .filter((t) => !String(t).startsWith('/'))
                .map((g) => (
                  <span
                    key={g}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/85"
                  >
                    {g}
                  </span>
                ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeCaseModal.live && activeCaseModal.live !== '#' && (
                <a
                  href={activeCaseModal.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-cyan-300 hover:text-cyan-200"
                >
                  <span>Live Demo</span>
                  <ExternalIcon />
                </a>
              )}
              <button
                type="button"
                onClick={() => {
                  onRequestQuote?.({ service: activeCaseModal.servicePreset || 'Website Development' })
                  setActiveCaseModal(null)
                }}
                className="rounded-xl bg-cyan-300 px-4 py-2 text-xs font-semibold text-[#05060f] hover:bg-white"
              >
                Request Similar Work →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
