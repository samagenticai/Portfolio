import { useState } from 'react'
import { brand } from '../data.js'
import { scrollToId } from '../lib/scroll.js'

const PRINCIPLES = [
  {
    id: 'contact',
    title: 'One Direct Contact',
    text: 'Talk directly with the founder from first idea to launch, never passed around.',
    accent: '#67e8f9',
  },
  {
    id: 'timeline',
    title: 'Clear Scope & Timelines',
    text: 'Exact deliverables, honest schedules and regular visual previews.',
    accent: '#34d399',
  },
  {
    id: 'remote',
    title: 'Pakistan & Worldwide',
    text: 'Smooth remote collaboration across timezones with fast WhatsApp & email replies.',
    accent: '#a78bfa',
  },
]

const SQUAD_META = [
  {
    initials: 'SA',
    accent: '#67e8f9',
    skills: ['React & MERN', 'WordPress', 'Lead Strategy'],
  },
  {
    initials: 'GD',
    accent: '#fbbf24',
    skills: ['Brand Identity', 'Menus & Flyers', 'Social Visuals'],
  },
  {
    initials: 'DM',
    accent: '#34d399',
    skills: ['Local SEO', 'Google Profile', 'Social Growth'],
  },
]

const FOUNDER_STACK = ['React', 'MERN Stack', 'UI Design', 'WordPress', 'SEO']

function PrincipleIcon({ id, className = 'h-4 w-4' }) {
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
  if (id === 'contact') {
    return (
      <svg {...p}>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </svg>
    )
  }
  if (id === 'timeline') {
    return (
      <svg {...p}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    )
  }
  return (
    <svg {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
    </svg>
  )
}

function FounderPassCard() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 30, gy: 20 })

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    setTilt({
      rx: -ny * 10,
      ry: nx * 12,
      gx: Math.round((nx + 0.5) * 100),
      gy: Math.round((ny + 0.5) * 100),
    })
  }

  const handleLeave = () => setTilt({ rx: 0, ry: 0, gx: 30, gy: 20 })

  return (
    <div
      data-reveal
      className="min-w-0"
      style={{ perspective: '1000px' }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div
        className="relative overflow-hidden rounded-2xl border border-white/[0.13] bg-[#070b18]/90 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.65)] backdrop-blur-2xl transition-transform duration-300 ease-out sm:rounded-[26px] sm:p-6"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Top metallic sheen hairline */}
        <span
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent"
          aria-hidden="true"
        />

        {/* Cursor-tracked holographic foil glare */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(260px circle at ${tilt.gx}% ${tilt.gy}%, rgba(103,232,249,0.14), rgba(167,139,250,0.06) 42%, transparent 70%)`,
          }}
          aria-hidden="true"
        />

        {/* Subtle Studio Pass Lanyard Slot Detail */}
        <div className="relative z-10 mb-3.5 flex items-center justify-between gap-2 sm:mb-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.08] px-2.5 py-1 text-[11px] font-medium text-emerald-200">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Studio Pass
          </span>

          <span
            className="h-1.5 w-10 rounded-full border border-white/15 bg-black/60"
            aria-hidden="true"
          />

          <span className="text-[11px] font-semibold tracking-[0.06em] text-cyan-300/85">
            FOUNDER
          </span>
        </div>

        {/* Founder Identity Header */}
        <div className="relative z-10 flex items-center gap-3.5 sm:gap-4">
          <div className="relative grid h-13 w-13 shrink-0 place-content-center rounded-2xl border border-cyan-300/35 bg-gradient-to-br from-cyan-300/18 via-teal-300/8 to-[#040712] shadow-[0_10px_28px_rgba(103,232,249,0.2)] sm:h-16 sm:w-16">
            <img
              src={brand.logo}
              alt={brand.name}
              className="h-9 w-9 object-contain drop-shadow-[0_0_12px_rgba(103,232,249,0.45)] sm:h-12 sm:w-12"
            />
            <span
              className="absolute -right-1 -bottom-1 grid h-5 w-5 place-content-center rounded-full border border-[#070b18] bg-cyan-300 text-[10px] font-bold text-[#05060f]"
              aria-hidden="true"
            >
              ✓
            </span>
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl">
              Syed Ahmad Mohayyudin
            </h3>
            <p className="text-[12.5px] font-medium text-cyan-300/90 sm:text-[13px]">
              Founder &amp; MERN Stack Developer
            </p>
            <p className="mt-0.5 text-[11.5px] text-white/50 sm:text-[12px]">
              Syed Ahmad Digital Solutions
            </p>
          </div>
        </div>

        {/* Founder Bio */}
        <p className="relative z-10 mt-3 text-[13px] leading-[1.6] text-white/68 sm:mt-4 sm:text-[13.5px]">
          Builds clean, fast websites and leads strategy, communication and delivery personally from first call to launch.
        </p>

        {/* 3 Crisp Studio Proof Stats */}
        <div className="relative z-10 mt-4 grid grid-cols-3 divide-x divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#040712]/70 py-2.5 text-center sm:mt-5 sm:rounded-2xl sm:py-3">
          <div className="px-2">
            <span className="block text-base font-semibold tabular-nums text-white">100%</span>
            <span className="text-[10.5px] text-white/48">Founder-led</span>
          </div>
          <div className="px-2">
            <span className="block text-base font-semibold tabular-nums text-cyan-300">24h</span>
            <span className="text-[10.5px] text-white/48">Fast reply</span>
          </div>
          <div className="px-2">
            <span className="block text-base font-semibold tabular-nums text-emerald-300">Global</span>
            <span className="text-[10.5px] text-white/48">Remote work</span>
          </div>
        </div>

        {/* Core Craft Stack Pills */}
        <div className="relative z-10 mt-4 flex flex-wrap gap-1.5">
          {FOUNDER_STACK.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11.5px] font-medium text-white/75"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Direct CTA inside Pass */}
        <div className="relative z-10 mt-4 border-t border-white/[0.08] pt-3.5 sm:mt-5 sm:pt-4">
          <button
            type="button"
            onClick={() => scrollToId('contact')}
            className="flex min-h-[42px] w-full items-center justify-between rounded-xl bg-gradient-to-r from-cyan-300 to-teal-300 px-4 py-2 text-[13px] font-semibold text-[#05060f] shadow-[0_10px_28px_rgba(103,232,249,0.22)] transition-[filter,transform] duration-200 active:scale-[0.99] hover:brightness-110 sm:min-h-[44px] sm:py-2.5"
          >
            <span>Start a conversation</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AboutStudio({ aboutContent, teamMembers }) {
  const [lens, setLens] = useState('edge') // 'edge' | 'squad'
  const [activeMember, setActiveMember] = useState(0)

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      {/* LEFT: Interactive 3D Tiltable Founder Studio Pass */}
      <div className="min-w-0 lg:col-span-5">
        <FounderPassCard />
      </div>

      {/* RIGHT: Editorial Philosophy + Interactive Studio Lens Card */}
      <div className="min-w-0 space-y-6 lg:col-span-7">
        <div>
          <h2
            id="about-heading"
            className="text-[clamp(1.6rem,3vw,2.45rem)] font-semibold leading-[1.14] tracking-[-0.028em] text-white"
          >
            {aboutContent.headingLead}{' '}
            <span className="text-white/55">{aboutContent.headingAccent}</span>
          </h2>
          <p className="mt-3 text-[15px] leading-[1.68] text-white/66">
            {aboutContent.summary}
          </p>
        </div>

        {/* Unified Interactive Studio Lens Panel */}
        <div
          data-reveal
          className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#070b18]/85 p-4 shadow-[0_22px_65px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:rounded-[24px] sm:p-6"
        >
          <span
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/55 to-transparent"
            aria-hidden="true"
          />

          {/* Interactive Lens Switcher Bar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <div className="grid w-full grid-cols-2 gap-1 rounded-xl border border-white/[0.08] bg-[#040712]/75 p-1 sm:w-auto sm:min-w-[260px]">
              <button
                type="button"
                onClick={() => setLens('edge')}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  lens === 'edge'
                    ? 'bg-white font-semibold text-[#05060f] shadow-sm'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Mission &amp; Edge
              </button>
              <button
                type="button"
                onClick={() => setLens('squad')}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  lens === 'squad'
                    ? 'bg-white font-semibold text-[#05060f] shadow-sm'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                Studio Squad
              </button>
            </div>

            <span className="hidden text-[11.5px] font-medium text-white/45 sm:inline">
              {lens === 'edge' ? 'How we deliver' : '3 core disciplines'}
            </span>
          </div>

          {lens === 'edge' ? (
            <div key="edge" className="hero-fade space-y-4">
              {/* Highlighted Mission Statement */}
              <div className="relative overflow-hidden rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.05] p-4 pl-5">
                <span
                  className="pointer-events-none absolute top-3 bottom-3 left-0 w-[3px] rounded-r-full bg-cyan-300"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-300">
                  Our Mission
                </span>
                <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-white">
                  {aboutContent.mission}
                </p>
              </div>

              {/* 3 Principle Cards */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {PRINCIPLES.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-white/[0.08] bg-[#040712]/65 p-4 transition-colors duration-200 hover:border-white/20"
                  >
                    <span
                      className="mb-3 grid h-9 w-9 place-content-center rounded-xl border"
                      style={{
                        borderColor: `${item.accent}40`,
                        backgroundColor: `${item.accent}15`,
                        color: item.accent,
                      }}
                    >
                      <PrincipleIcon id={item.id} />
                    </span>
                    <h4 className="text-[14px] font-semibold tracking-[-0.01em] text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-white/60">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div key="squad" className="hero-fade space-y-2.5">
              {teamMembers.map((member, i) => {
                const meta = SQUAD_META[i] || SQUAD_META[0]
                const isSelected = i === activeMember

                return (
                  <button
                    key={member.name}
                    type="button"
                    onMouseEnter={() => setActiveMember(i)}
                    onClick={() => setActiveMember(i)}
                    className="flex w-full items-start gap-3.5 rounded-2xl border p-3.5 text-left transition-[border-color,background-color] duration-200 sm:p-4"
                    style={
                      isSelected
                        ? {
                            borderColor: `${meta.accent}52`,
                            background: `radial-gradient(240px circle at 6% 50%, ${meta.accent}18, rgba(255,255,255,0.03) 72%)`,
                          }
                        : {
                            borderColor: 'rgba(255,255,255,0.07)',
                            backgroundColor: 'rgba(255,255,255,0.02)',
                          }
                    }
                  >
                    <span
                      className="grid h-10 w-10 shrink-0 place-content-center rounded-xl border text-xs font-bold tracking-tight"
                      style={{
                        borderColor: `${meta.accent}45`,
                        backgroundColor: `${meta.accent}18`,
                        color: meta.accent,
                      }}
                    >
                      {meta.initials}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-[14.5px] font-semibold text-white">{member.name}</h4>
                          <p className="text-[12px] font-medium" style={{ color: meta.accent }}>
                            {member.role}
                          </p>
                        </div>
                        <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 text-[10.5px] font-medium text-white/70">
                          {member.type}
                        </span>
                      </div>

                      <p className="mt-1.5 text-[13px] leading-relaxed text-white/68">
                        {member.bio}
                      </p>

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {meta.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-white/[0.07] bg-[#040712]/70 px-2 py-0.5 text-[11px] text-white/70"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
