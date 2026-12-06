import { scrollToId } from '../lib/scroll.js'

const PILLARS = [
  {
    id: 'web',
    title: 'Web Development',
    detail: 'Fast websites & full-stack apps',
    accent: '#67e8f9',
    target: 'services',
  },
  {
    id: 'brand',
    title: 'Design & Branding',
    detail: 'Logos, menus & social visuals',
    accent: '#fbbf24',
    target: 'services',
  },
  {
    id: 'seo',
    title: 'SEO & Marketing',
    detail: 'Local visibility & lead growth',
    accent: '#34d399',
    target: 'services',
  },
  {
    id: 'care',
    title: 'Ongoing Support',
    detail: 'Updates, speed & direct care',
    accent: '#a78bfa',
    target: 'services',
  },
]

function PillarIcon({ id, className = 'h-4 w-4' }) {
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

  if (id === 'web') {
    return (
      <svg {...p}>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 9h18M9 14l-2 2 2 2M15 14l2 2-2 2" />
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
  if (id === 'seo') {
    return (
      <svg {...p}>
        <path d="M3 20h18M6 16v-4M11 16V9M16 16v-6M6 9l5-4 4 3 5-5" />
      </svg>
    )
  }
  return (
    <svg {...p}>
      <path d="M12 3 5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

export default function HeroStudioDock() {
  return (
    <div className="pe mt-10 w-full min-w-0 sm:mt-14">
      {/* DESKTOP: Slim Executive 4-Pillar Architectural Strip */}
      <div className="relative hidden overflow-hidden rounded-2xl border border-white/[0.09] bg-[#060a16]/72 shadow-[0_20px_55px_rgba(0,0,0,0.5)] backdrop-blur-2xl md:grid md:grid-cols-4 md:divide-x md:divide-white/[0.07]">
        <span
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent"
          aria-hidden="true"
        />

        {PILLARS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToId(item.target)}
            className="group flex min-w-0 items-center gap-3.5 px-5 py-4 text-left transition-colors duration-200 hover:bg-white/[0.035]"
          >
            <span
              className="grid h-9 w-9 shrink-0 place-content-center rounded-xl border transition-transform duration-200 group-hover:scale-105"
              style={{
                borderColor: `${item.accent}35`,
                backgroundColor: `${item.accent}12`,
                color: item.accent,
              }}
            >
              <PillarIcon id={item.id} />
            </span>

            <div className="min-w-0">
              <span className="block truncate text-[13.5px] font-semibold tracking-[-0.01em] text-white transition-colors group-hover:text-cyan-200">
                {item.title}
              </span>
              <span className="mt-0.5 block truncate text-[12px] text-white/55">
                {item.detail}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* MOBILE: Clean Compact 2x2 Capability Grid */}
      <div className="grid grid-cols-2 gap-2.5 md:hidden">
        {PILLARS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollToId(item.target)}
            className="flex min-w-0 flex-col items-start rounded-xl border border-white/[0.09] bg-[#060a16]/80 p-3.5 text-left backdrop-blur-xl transition-colors active:scale-[0.99] hover:border-white/20"
          >
            <span
              className="mb-2.5 grid h-8 w-8 place-content-center rounded-lg border"
              style={{
                borderColor: `${item.accent}35`,
                backgroundColor: `${item.accent}14`,
                color: item.accent,
              }}
            >
              <PillarIcon id={item.id} className="h-3.5 w-3.5" />
            </span>
            <span className="text-[13px] font-semibold leading-snug tracking-[-0.01em] text-white">
              {item.title}
            </span>
            <span className="mt-0.5 text-[11.5px] leading-snug text-white/55">
              {item.detail}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
