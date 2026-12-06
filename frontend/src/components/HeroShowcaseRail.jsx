import { useEffect, useState } from 'react'
import { brand, projects, services } from '../data.js'
import { scrollToId } from '../lib/scroll.js'

const NAV_APPS = [
  { id: 'services', label: 'Services', color: '#67e8f9' },
  { id: 'industries', label: 'Industries', color: '#fbbf24' },
  { id: 'portfolio', label: 'Portfolio', color: '#34d399' },
  { id: 'process', label: 'Process', color: '#a78bfa' },
  { id: 'about', label: 'About', color: '#38bdf8' },
  { id: 'contact', label: 'Contact', color: '#fb7185' },
]

const MOOD_DOTS = [
  { id: 'clinic', color: '#5eead4', label: 'Clinic 3D' },
  { id: 'restaurant', color: '#fbbf24', label: 'Warm 3D' },
  { id: 'business', color: '#a78bfa', label: 'Studio 3D' },
]

function Icon({ name, className = 'h-4 w-4' }) {
  const p = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.85',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  }

  switch (name) {
    case 'home':
      return (
        <svg {...p}>
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5Z" />
        </svg>
      )
    case 'work':
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
        </svg>
      )
    case 'services':
      return (
        <svg {...p}>
          <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
          <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
        </svg>
      )
    case 'industries':
      return (
        <svg {...p}>
          <path d="M3 21h18M5 21V7l7-4 7 4v14M9 11h1M14 11h1M9 15h1M14 15h1" />
        </svg>
      )
    case 'portfolio':
      return (
        <svg {...p}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z" />
          <path d="M8 7h8M8 11h6" />
        </svg>
      )
    case 'process':
      return (
        <svg {...p}>
          <path d="M4 18 9 13l4 4 7-9" />
          <path d="M15 8h5v5" />
        </svg>
      )
    case 'about':
      return (
        <svg {...p}>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      )
    case 'contact':
    case 'chat':
      return (
        <svg {...p}>
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
        </svg>
      )
    case 'mail':
      return (
        <svg {...p}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m3.5 7 8.5 6 8.5-6" />
        </svg>
      )
    case 'lamp':
      return (
        <svg {...p}>
          <path d="M9 18h6M10 22h4" />
          <path d="M12 2a7 7 0 0 0-4 12.7V16a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-1.3A7 7 0 0 0 12 2Z" />
        </svg>
      )
    case 'robot':
      return (
        <svg {...p}>
          <path d="M12 3v3" />
          <rect x="5" y="7" width="14" height="11" rx="3" />
          <path d="M9.5 12h.01M14.5 12h.01M9.5 15c1 .8 4 .8 5 0" />
        </svg>
      )
    case 'external':
      return (
        <svg {...p}>
          <path d="M7 17 17 7M9 7h8v8" />
        </svg>
      )
    default:
      return null
  }
}

function ProjectVisual({ index, accent }) {
  if (index === 0) {
    return (
      <div
        className="flex h-[106px] w-full flex-col items-center justify-center rounded-2xl border border-white/12"
        style={{ background: `radial-gradient(110px circle at 50% 25%, ${accent}42, rgba(7,11,24,0.9) 76%)` }}
      >
        <span
          className="grid h-12 w-12 place-content-center rounded-xl border border-white/20 bg-white/[0.08]"
          style={{ boxShadow: `0 8px 24px ${accent}32` }}
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 7h12l1.5 13h-15L6 7Z" />
            <path d="M9 7a3 3 0 0 1 6 0" />
          </svg>
        </span>
        <div className="mt-2.5 flex items-center gap-1.5">
          <span className="h-1.5 w-12 rounded-full bg-white/70" />
          <span className="h-1.5 w-4 rounded-full" style={{ backgroundColor: accent }} />
        </div>
      </div>
    )
  }

  if (index === 1) {
    return (
      <div
        className="flex h-[106px] w-full flex-col items-center justify-center rounded-2xl border border-white/12"
        style={{ background: `radial-gradient(110px circle at 50% 25%, ${accent}38, rgba(7,11,24,0.9) 76%)` }}
      >
        <div className="relative h-14 w-14">
          <svg viewBox="0 0 64 64" className="h-14 w-14 -rotate-90" aria-hidden="true">
            <circle cx="32" cy="32" r="25" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="4" />
            <circle cx="32" cy="32" r="25" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeDasharray="157" strokeDashoffset="14" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-bold tabular-nums text-white">
            99
          </span>
        </div>
        <div className="mt-2 flex h-3 items-end gap-1">
          {[0, 0.2, 0.35, 0.15, 0.3].map((d, i) => (
            <span
              key={i}
              className="phone-eq-bar w-1 rounded-full"
              style={{ height: `${7 + (i % 3) * 2}px`, backgroundColor: accent, animationDelay: `${d}s` }}
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      className="flex h-[106px] w-full flex-col justify-between rounded-2xl border border-white/12 p-2.5"
      style={{ background: `linear-gradient(145deg, ${accent}45 0%, rgba(56,189,248,0.22) 50%, rgba(7,11,24,0.92) 100%)` }}
    >
      <div className="flex items-center justify-between px-0.5">
        {[accent, '#f472b6', '#38bdf8', '#fbbf24'].map((c, i) => (
          <span key={i} className="h-6 w-6 rounded-full border-2 p-[2px]" style={{ borderColor: c }}>
            <span className="block h-full w-full rounded-full opacity-75" style={{ backgroundColor: c }} />
          </span>
        ))}
      </div>
      <div className="h-11 rounded-lg bg-white/[0.09] backdrop-blur-sm" />
    </div>
  )
}

function getFormattedClock() {
  try {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '09:41'
  }
}

export default function HeroShowcaseRail({ activeMoodId = 'clinic', onSelectMood, onRequestQuote }) {
  const [tab, setTab] = useState('home') // 'home' | 'work' | 'services' | 'contact'
  const [workIdx, setWorkIdx] = useState(0)
  const [locked, setLocked] = useState(false)
  const [lampOn, setLampOn] = useState(true)
  const [islandText, setIslandText] = useState('')
  const [clock, setClock] = useState(getFormattedClock)
  const [tilt, setTilt] = useState({ rx: 4, ry: -10, gx: 30, gy: 18 })

  const totalWork = projects.length
  const safeWorkIdx = totalWork ? workIdx % totalWork : 0
  const currentProject = projects[safeWorkIdx]

  useEffect(() => {
    const id = setInterval(() => setClock(getFormattedClock()), 30_000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (!islandText) return
    const id = setTimeout(() => setIslandText(''), 1600)
    return () => clearTimeout(id)
  }, [islandText])

  // Gentle auto-cycle only when on the Work tab and unlocked
  useEffect(() => {
    if (tab !== 'work' || locked || totalWork <= 1) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setWorkIdx((i) => (i + 1) % totalWork), 5000)
    return () => clearInterval(id)
  }, [tab, locked, totalWork])

  const notify = (msg) => setIslandText(msg)

  const handleNav = (id, label) => {
    notify(label)
    scrollToId(id)
  }

  const handleToggleLamp = () => {
    setLampOn((v) => {
      const next = !v
      notify(next ? 'Lamp On' : 'Lamp Off')
      return next
    })
    window.dispatchEvent(new CustomEvent('scene:lamp'))
  }

  const handleWaveRobot = () => {
    notify('Robot Hi!')
    window.dispatchEvent(new CustomEvent('scene:wave'))
  }

  const handleMoodPick = (m) => {
    notify(m.label)
    if (onSelectMood) onSelectMood(m.id)
    else window.dispatchEvent(new CustomEvent('scene:mood', { detail: m.id }))
  }

  const handleServicePick = (svc) => {
    notify(svc.shortLabel)
    if (onRequestQuote) onRequestQuote({ service: svc.title })
    else scrollToId('contact')
  }

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    setTilt({
      rx: 3 - ny * 10,
      ry: -8 + nx * 14,
      gx: Math.round((nx + 0.5) * 100),
      gy: Math.round((ny + 0.5) * 100),
    })
  }

  const handleLeave = () => {
    setTilt({ rx: 4, ry: -10, gx: 30, gy: 18 })
  }

  const accent =
    tab === 'work' && currentProject
      ? `hsl(${currentProject.hue ?? 195}, 88%, 66%)`
      : MOOD_DOTS.find((m) => m.id === activeMoodId)?.color || '#67e8f9'

  return (
    <aside
      className="pe hidden shrink-0 self-end xl:flex xl:flex-col xl:items-center"
      style={{ width: '234px', perspective: '1050px' }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      aria-label="Interactive 3D studio phone"
    >
      <div className="orbit-float relative flex flex-col items-center">
        {/* Soft Reactive Glow Behind Phone */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-colors duration-700"
          style={{ backgroundColor: `${accent}26` }}
          aria-hidden="true"
        />

        {/* 3D Tilted Titanium Smartphone */}
        <div
          className="relative transition-transform duration-300 ease-out"
          style={{
            width: '214px',
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotateZ(0.8deg)`,
          }}
        >
          {/* 3D Titanium Side Edge */}
          <span
            className="pointer-events-none absolute top-5 bottom-5 -right-[3.5px] w-[4px] rounded-r-full bg-gradient-to-b from-white/45 via-white/15 to-white/35"
            aria-hidden="true"
          />
          {/* Working Side Power Button (Lock / Wake screen) */}
          <button
            type="button"
            onClick={() => setLocked((v) => !v)}
            title={locked ? 'Wake phone screen' : 'Lock phone screen'}
            aria-label={locked ? 'Wake phone screen' : 'Lock phone screen'}
            className="absolute top-24 -right-[6px] z-30 h-10 w-[5px] cursor-pointer rounded-r-full bg-white/55 transition-colors hover:bg-cyan-300"
          />
          {/* Subtle Left Volume Keys */}
          <span className="pointer-events-none absolute top-20 -left-[1.5px] h-6 w-[1.5px] rounded-l-full bg-white/30" aria-hidden="true" />
          <span className="pointer-events-none absolute top-28 -left-[1.5px] h-6 w-[1.5px] rounded-l-full bg-white/30" aria-hidden="true" />

          {/* Outer Luminous Metallic Frame */}
          <div
            className="relative rounded-[36px] p-[5px] shadow-[0_30px_65px_rgba(0,0,0,0.82),0_0_0_1px_rgba(255,255,255,0.22)]"
            style={{
              background: `linear-gradient(145deg, rgba(255,255,255,0.42) 0%, ${accent}48 36%, rgba(148,163,184,0.18) 65%, rgba(255,255,255,0.28) 100%)`,
            }}
          >
            {/* Edge-to-Edge Interactive OLED Screen */}
            <div className="relative flex h-[368px] flex-col justify-between overflow-hidden rounded-[31px] bg-[#040712] px-3 pt-2.5 pb-2.5">
              {/* Top Aurora Tint */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-44 opacity-60 transition-all duration-700"
                style={{ background: `radial-gradient(ellipse 85% 70% at 50% 0%, ${accent}2e, transparent 72%)` }}
                aria-hidden="true"
              />
              {/* Subtle Auto Glass Sheen */}
              <div
                className="phone-sheen pointer-events-none absolute inset-y-0 left-0 z-20 w-14 bg-gradient-to-r from-transparent via-white/14 to-transparent"
                aria-hidden="true"
              />
              {/* Cursor Glare */}
              <div
                className="pointer-events-none absolute inset-0 z-20"
                style={{ background: `radial-gradient(190px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.1), transparent 58%)` }}
                aria-hidden="true"
              />

              {/* Top Status Bar + Expanding Interactive Dynamic Island */}
              <div className="relative z-30 flex items-center justify-between gap-1 px-0.5">
                <span className="text-[9.5px] font-semibold tabular-nums text-white/75">{clock}</span>

                <div
                  className={`flex h-[20px] items-center justify-center rounded-full bg-black px-2 ring-1 ring-white/15 transition-all duration-300 ${
                    islandText ? 'min-w-[84px]' : 'w-[58px]'
                  }`}
                >
                  {islandText ? (
                    <span className="truncate text-[9px] font-semibold" style={{ color: accent }}>
                      {islandText}
                    </span>
                  ) : (
                    <div className="flex w-full items-center justify-between">
                      <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                      <span
                        className="h-1.5 w-1.5 rounded-full transition-colors duration-500"
                        style={{ backgroundColor: accent, boxShadow: `0 0 8px ${accent}` }}
                      />
                    </div>
                  )}
                </div>

                <span className="h-2 w-3.5 rounded-[3px] border border-white/50 p-[1px]">
                  <span className="block h-full w-3/4 rounded-[1px] bg-white/80" />
                </span>
              </div>

              {/* MAIN SCREEN BODY */}
              {locked ? (
                <button
                  type="button"
                  onClick={() => setLocked(false)}
                  className="hero-fade relative z-10 my-auto flex flex-1 flex-col items-center justify-center text-center"
                >
                  <span className="text-4xl font-semibold tracking-tight tabular-nums text-white">
                    {clock}
                  </span>
                  <span className="mt-1.5 text-[10px] font-medium text-white/50">
                    Syed Ahmad Studio
                  </span>
                  <span
                    className="mt-6 rounded-full border px-3 py-1 text-[10px] font-medium"
                    style={{ borderColor: `${accent}45`, color: accent }}
                  >
                    Tap to unlock
                  </span>
                </button>
              ) : (
                <div key={tab} className="hero-fade relative z-10 my-2 flex flex-1 flex-col justify-between overflow-hidden">
                  {/* TAB 1: HOME APP GRID (Full Website Navigation + 3D Studio Controls) */}
                  {tab === 'home' && (
                    <div className="flex h-full flex-col justify-between gap-2.5 pt-1">
                      {/* 2x3 Website Quick Access App Icons */}
                      <div className="grid grid-cols-3 gap-2">
                        {NAV_APPS.map((app) => (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => handleNav(app.id, app.label)}
                            className="group flex flex-col items-center gap-1 rounded-xl py-1 transition-transform active:scale-95"
                            title={`Go to ${app.label}`}
                          >
                            <span
                              className="grid h-10 w-10 place-content-center rounded-2xl border transition-transform duration-200 group-hover:scale-105"
                              style={{
                                borderColor: `${app.color}40`,
                                backgroundColor: `${app.color}16`,
                                color: app.color,
                                boxShadow: `0 6px 16px ${app.color}18`,
                              }}
                            >
                              <Icon name={app.id} className="h-[17px] w-[17px]" />
                            </span>
                            <span className="text-[9.5px] font-medium text-white/75 group-hover:text-white">
                              {app.label}
                            </span>
                          </button>
                        ))}
                      </div>

                      {/* Live 3D Studio Control Widget Inside Phone */}
                      <div className="rounded-2xl border border-white/[0.09] bg-white/[0.035] p-2">
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            type="button"
                            onClick={handleToggleLamp}
                            className="flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.04] py-1.5 text-[10px] font-medium text-white/85 transition-colors hover:border-white/25"
                          >
                            <Icon name="lamp" className="h-3.5 w-3.5" />
                            <span>Lamp</span>
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: lampOn ? accent : 'rgba(255,255,255,0.25)' }}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={handleWaveRobot}
                            className="flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.04] py-1.5 text-[10px] font-medium text-white/85 transition-colors active:scale-95 hover:border-white/25"
                          >
                            <Icon name="robot" className="h-3.5 w-3.5" />
                            <span>Wave</span>
                          </button>
                        </div>

                        {/* 3D Room Mood Color Switcher */}
                        <div className="mt-2 flex items-center justify-between px-1">
                          <span className="text-[9px] font-medium text-white/45">3D Mood</span>
                          <div className="flex items-center gap-1.5">
                            {MOOD_DOTS.map((m) => (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() => handleMoodPick(m)}
                                aria-label={m.label}
                                title={m.label}
                                className="h-3.5 w-3.5 rounded-full transition-transform hover:scale-115"
                                style={{
                                  backgroundColor: m.color,
                                  boxShadow: activeMoodId === m.id ? `0 0 0 2px #040712, 0 0 0 3.5px ${m.color}` : 'none',
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: LIVE PORTFOLIO PROJECTS BROWSER */}
                  {tab === 'work' && currentProject && (
                    <div className="flex h-full flex-col justify-between pt-1">
                      <div className="flex items-center justify-between px-0.5">
                        <span className="truncate text-[11px] font-semibold text-white">
                          {currentProject.spineTitle || currentProject.title}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setWorkIdx((i) => (i - 1 + totalWork) % totalWork)}
                            aria-label="Previous project"
                            className="grid h-5 w-5 place-content-center rounded-md border border-white/12 bg-white/[0.04] text-[11px] text-white/75 hover:text-white"
                          >
                            ‹
                          </button>
                          <button
                            type="button"
                            onClick={() => setWorkIdx((i) => (i + 1) % totalWork)}
                            aria-label="Next project"
                            className="grid h-5 w-5 place-content-center rounded-md border border-white/12 bg-white/[0.04] text-[11px] text-white/75 hover:text-white"
                          >
                            ›
                          </button>
                        </div>
                      </div>

                      <div
                        key={currentProject._id || safeWorkIdx}
                        onClick={() => setWorkIdx((i) => (i + 1) % totalWork)}
                        className="hero-fade cursor-pointer"
                        title="Tap for next project"
                      >
                        <ProjectVisual index={safeWorkIdx} accent={accent} />
                      </div>

                      <div className="flex items-center gap-1.5">
                        {currentProject.live && (
                          <a
                            href={currentProject.live}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => notify('Live Demo')}
                            className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl py-2 text-[10.5px] font-semibold text-[#05060f] transition-[filter] hover:brightness-110"
                            style={{ backgroundColor: accent }}
                          >
                            <span>Live</span>
                            <Icon name="external" className="h-3 w-3" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => handleNav('portfolio', 'Portfolio')}
                          className="rounded-xl border border-white/12 bg-white/[0.05] px-3 py-2 text-[10.5px] font-medium text-white/85 hover:border-white/30 hover:text-white"
                        >
                          Open
                        </button>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: QUICK SERVICES LAUNCHER */}
                  {tab === 'services' && (
                    <div
                      className="flex h-full flex-col gap-1.5 overflow-y-auto pt-1 pr-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                      onWheel={(e) => e.stopPropagation()}
                    >
                      {services.map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => handleServicePick(svc)}
                          className="flex w-full items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-2 text-left transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: svc.accent, boxShadow: `0 0 8px ${svc.accent}` }}
                            />
                            <span className="truncate text-[11px] font-medium text-white/90">
                              {svc.shortLabel}
                            </span>
                          </div>
                          <span className="text-[10px] text-white/45">→</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* TAB 4: DIRECT CONTACT LAUNCHER (Private Labels Only) */}
                  {tab === 'contact' && (
                    <div className="flex h-full flex-col justify-center gap-2.5">
                      <a
                        href={brand.whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => notify('WhatsApp')}
                        className="flex items-center justify-between rounded-2xl border border-emerald-400/35 bg-emerald-500/[0.14] px-3.5 py-3 text-white transition-colors hover:bg-emerald-500/[0.24]"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="grid h-8 w-8 place-content-center rounded-xl bg-emerald-400/20 text-emerald-300">
                            <Icon name="chat" className="h-4 w-4" />
                          </span>
                          <span className="text-xs font-semibold">WhatsApp</span>
                        </div>
                        <Icon name="external" className="h-3.5 w-3.5 text-emerald-300" />
                      </a>

                      <a
                        href={`mailto:${brand.email}`}
                        onClick={() => notify('Email')}
                        className="flex items-center justify-between rounded-2xl border border-cyan-300/30 bg-cyan-400/[0.1] px-3.5 py-3 text-white transition-colors hover:bg-cyan-400/[0.2]"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="grid h-8 w-8 place-content-center rounded-xl bg-cyan-300/18 text-cyan-300">
                            <Icon name="mail" className="h-4 w-4" />
                          </span>
                          <span className="text-xs font-semibold">Email</span>
                        </div>
                        <Icon name="external" className="h-3.5 w-3.5 text-cyan-200" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleNav('contact', 'Contact Form')}
                        className="mt-1 w-full rounded-xl bg-white py-2 text-[11px] font-semibold text-[#05060f] transition-colors hover:bg-cyan-200"
                      >
                        Open Form →
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Bottom iOS-Style Frosted Icon Dock (4 Working Tabs) */}
              <div className="relative z-30 space-y-2">
                <div className="grid grid-cols-4 gap-1 rounded-2xl border border-white/[0.1] bg-white/[0.06] p-1 backdrop-blur-xl">
                  {[
                    { id: 'home', label: 'Apps' },
                    { id: 'work', label: 'Live Work' },
                    { id: 'services', label: 'Services' },
                    { id: 'contact', label: 'Contact' },
                  ].map((item) => {
                    const active = !locked && tab === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setLocked(false)
                          setTab(item.id)
                        }}
                        aria-label={item.label}
                        title={item.label}
                        className="relative flex h-8 items-center justify-center rounded-xl transition-colors duration-200"
                        style={
                          active
                            ? { backgroundColor: `${accent}24`, color: accent }
                            : { color: 'rgba(255,255,255,0.55)' }
                        }
                      >
                        <Icon name={item.id === 'contact' ? 'chat' : item.id} className="h-4 w-4" />
                      </button>
                    )
                  })}
                </div>
                <span className="mx-auto block h-1 w-14 rounded-full bg-white/25" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        {/* Soft Floating Ground Shadow */}
        <div className="pointer-events-none mt-3 h-3 w-32 rounded-full bg-black/85 blur-md" aria-hidden="true" />
      </div>
    </aside>
  )
}
