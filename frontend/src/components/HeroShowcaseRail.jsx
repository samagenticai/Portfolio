import { useCallback, useEffect, useState } from 'react'
import { projects } from '../data.js'

const AUTO_CYCLE_MS = 5500

export default function HeroShowcaseRail({ activeIdx: controlledIdx, onSelectIdx }) {
  const liveProjects = projects.filter((p) => p && p.live)
  const [internalIdx, setInternalIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  const activeIdx = typeof controlledIdx === 'number' ? controlledIdx : internalIdx
  const setIdx = useCallback(
    (next) => {
      setInternalIdx(next)
      if (onSelectIdx) onSelectIdx(next)
    },
    [onSelectIdx],
  )

  useEffect(() => {
    if (paused || liveProjects.length <= 1) return undefined
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }
    const timer = window.setTimeout(() => {
      setIdx((activeIdx + 1) % liveProjects.length)
    }, AUTO_CYCLE_MS)
    return () => window.clearTimeout(timer)
  }, [activeIdx, paused, liveProjects.length, setIdx])

  const active = liveProjects[activeIdx] || liveProjects[0]
  if (!active) return null

  const cleanDomain = active.live.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

  return (
    <div
      className="pe hidden w-full max-w-[430px] shrink-0 lg:block xl:max-w-[470px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="overflow-hidden rounded-[22px] border border-white/15 bg-[#080c18]/90 shadow-[0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <a
            href={active.live}
            target="_blank"
            rel="noreferrer"
            className="truncate rounded-full border border-white/10 bg-black/40 px-3 py-0.5 text-[11px] font-medium text-white/75 transition hover:border-cyan-300/40 hover:text-white"
          >
            {cleanDomain}
          </a>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Live
          </span>
        </div>

        {/* Clickable Live Screenshot */}
        <a
          href={active.live}
          target="_blank"
          rel="noreferrer"
          className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#060914]"
          aria-label={`Open live project: ${active.clientName || active.title}`}
        >
          <img
            src={active.coverImage}
            alt={`${active.clientName || active.title} live website preview`}
            width="960"
            height="600"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080c18] via-transparent to-transparent opacity-70" />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md transition group-hover:border-cyan-300/50 group-hover:bg-cyan-300 group-hover:text-[#05060f]">
            Open live site ↗
          </span>
        </a>

        {/* Project Summary + Switcher */}
        <div className="space-y-3 px-4 py-3.5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-cyan-300/85">
                {active.industry}
              </p>
              <h2 className="mt-0.5 truncate text-base font-semibold text-white">
                {active.clientName || active.title}
              </h2>
              <p className="mt-0.5 line-clamp-1 text-xs text-white/65">{active.result}</p>
            </div>
            <a
              href={active.live}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 rounded-full border border-cyan-300/35 bg-cyan-300/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-300 hover:text-[#05060f]"
            >
              Visit ↗
            </a>
          </div>

          <div className="flex items-center gap-1.5 border-t border-white/10 pt-2.5">
            {liveProjects.map((item, idx) => {
              const isCurrent = idx === activeIdx
              return (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => setIdx(idx)}
                  className={`flex-1 truncate rounded-full px-2.5 py-1.5 text-[11px] font-medium transition ${
                    isCurrent
                      ? 'bg-white text-[#05060f] shadow-sm'
                      : 'border border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {item.clientName || item.spineTitle}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
