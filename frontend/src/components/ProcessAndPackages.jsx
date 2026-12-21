import { useState } from 'react'
import { brand } from '../data.js'

const STAGES = [
  {
    no: '01',
    title: 'Discovery',
    window: 'Day 1',
    headline: 'Align on goals, audience & scope',
    summary: 'We review your business, competitors and target customers so every page has a clear purpose.',
    outputs: ['Clear Project Scope', 'Timeline & Milestone Plan'],
    service: 'Website Development',
  },
  {
    no: '02',
    title: 'Design',
    window: 'Days 2–4',
    headline: 'Craft a modern visual direction',
    summary: 'We design clean, mobile-first layouts and brand visuals that build instant trust with visitors.',
    outputs: ['Interactive UI Preview', 'Brand & Color System'],
    service: 'Graphic Design & Branding',
  },
  {
    no: '03',
    title: 'Build',
    window: 'Days 5–10',
    headline: 'Engineer fast, responsive code',
    summary: 'Production MERN or modern React build with WhatsApp lead capture, speed tuning and local SEO.',
    outputs: ['Responsive Web Build', 'On-Page SEO & Speed'],
    service: 'Website Development',
  },
  {
    no: '04',
    title: 'Launch',
    window: 'Launch & Care',
    headline: 'Go live smoothly with full support',
    summary: 'Final device testing, live domain deployment, handover and optional ongoing updates.',
    outputs: ['Live Domain Launch', 'Direct WhatsApp Support'],
    service: 'Website Care & Support',
  },
]

export default function ProcessAndPackages({ onRequestQuote }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const stage = STAGES[activeIdx] || STAGES[0]
  const progressPct = ((activeIdx + 1) / STAGES.length) * 100

  const handleStart = () => {
    onRequestQuote?.({
      service: stage.service,
      message: `Interested in starting a project (Stage ${stage.no}: ${stage.title}). Please share next steps.`,
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <h2 className="text-[clamp(1.65rem,3vw,2.45rem)] font-semibold leading-[1.14] tracking-[-0.028em] text-white">
            How we deliver,{' '}
            <span className="text-white/55">from brief to launch.</span>
          </h2>
        </div>
        <span className="text-xs font-medium text-white/55">
          Click any stage to inspect our workflow
        </span>
      </div>

      {/* DESKTOP (md+): Connected Interactive Studio Pipeline */}
      <div className="hidden space-y-6 md:block">
        {/* Connected Milestone Rail */}
        <div className="relative px-4 pt-2">
          {/* Background track */}
          <div
            className="absolute top-[26px] right-12 left-12 h-[2px] rounded-full bg-white/10"
            aria-hidden="true"
          />
          {/* Active glowing progress fill */}
          <div
            className="absolute top-[26px] left-12 h-[2px] rounded-full bg-cyan-300 shadow-[0_0_12px_#53EAFD] transition-all duration-300"
            style={{ width: `calc(${((activeIdx) / (STAGES.length - 1)) * 100}% - ${activeIdx === 0 ? 0 : 6}rem)` }}
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-4 gap-4">
            {STAGES.map((item, idx) => {
              const isCurrent = idx === activeIdx
              const isDone = idx <= activeIdx

              return (
                <button
                  key={item.no}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="group flex flex-col items-start text-left focus:outline-none"
                >
                  <span
                    className={`grid h-10 w-10 place-content-center rounded-full border text-xs font-bold tabular-nums transition-all duration-300 ${
                      isCurrent
                        ? 'scale-110 border-cyan-300 bg-cyan-300 text-[#050B18] shadow-[0_0_20px_rgba(83,234,253,0.45)]'
                        : isDone
                          ? 'border-cyan-300/60 bg-[#111C30] text-cyan-300'
                          : 'border-white/15 bg-[#111C30] text-white/50 group-hover:border-white/35 group-hover:text-white'
                    }`}
                  >
                    {item.no}
                  </span>

                  <span
                    className={`mt-3 text-base font-semibold transition-colors ${
                      isCurrent ? 'text-white' : 'text-white/65 group-hover:text-white'
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className="text-[11.5px] font-medium text-white/45">{item.window}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Single Sleek Editorial Stage Spotlight */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111C30]/92 p-7 shadow-[0_22px_60px_rgba(0,0,0,0.45)]">
          <div
            className="pointer-events-none absolute top-0 left-0 h-[2px] bg-cyan-300 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
            aria-hidden="true"
          />

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-2">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-300">
                <span>Stage {stage.no}</span>
                <span className="text-white/25">·</span>
                <span className="text-white/60">{stage.window}</span>
              </div>
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">
                {stage.headline}
              </h3>
              <p className="text-sm leading-relaxed text-white/70">{stage.summary}</p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 lg:items-end">
              <div className="flex flex-wrap gap-2">
                {stage.outputs.map((out) => (
                  <span
                    key={out}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#080F1F]/80 px-3.5 py-1.5 text-xs font-medium text-white/85"
                  >
                    <span className="text-cyan-300">✓</span>
                    <span>{out}</span>
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleStart}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-2.5 text-xs font-semibold text-[#050B18] transition hover:brightness-110"
                >
                  <span>Start Project</span>
                  <span>→</span>
                </button>
                <a
                  href={brand.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-cyan-300/50 hover:text-cyan-200"
                >
                  WhatsApp ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE (< md): Clean Vertical Connected Timeline */}
      <div className="relative space-y-4 pl-6 md:hidden">
        <div
          className="absolute top-3 bottom-3 left-[13px] w-[2px] rounded-full bg-white/12"
          aria-hidden="true"
        />

        {STAGES.map((item, idx) => {
          const isOpen = idx === activeIdx
          return (
            <div key={item.no} className="relative">
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`absolute top-3 -left-6 grid h-7 w-7 place-content-center rounded-full border text-[10px] font-bold tabular-nums transition ${
                  isOpen
                    ? 'border-cyan-300 bg-cyan-300 text-[#050B18]'
                    : 'border-white/20 bg-[#111C30] text-white/70'
                }`}
                aria-label={`Stage ${item.no}: ${item.title}`}
              >
                {item.no}
              </button>

              <div
                onClick={() => setActiveIdx(idx)}
                className={`rounded-2xl border p-4 transition ${
                  isOpen
                    ? 'border-cyan-300/45 bg-[#111C30]'
                    : 'border-white/10 bg-[#111C30]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[15px] font-semibold text-white">{item.title}</h3>
                  <span className="text-[11px] font-medium text-cyan-300">{item.window}</span>
                </div>

                {isOpen ? (
                  <div className="mt-2 space-y-3">
                    <p className="text-[13px] leading-relaxed text-white/70">{item.summary}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.outputs.map((out) => (
                        <span
                          key={out}
                          className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#080F1F] px-2.5 py-1 text-[11px] text-white/80"
                        >
                          <span className="text-cyan-300">✓</span>
                          <span>{out}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="mt-1 text-xs text-white/55">{item.headline}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
