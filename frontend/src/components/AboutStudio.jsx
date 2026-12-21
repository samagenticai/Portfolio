import { brand } from '../data.js'
import { scrollToId } from '../lib/scroll.js'

const PILLARS = [
  {
    no: '01',
    title: 'Direct Founder Contact',
    text: 'Talk directly with the developer building your site from kickoff to launch.',
  },
  {
    no: '02',
    title: 'Transparent Proposals',
    text: 'Design and marketing specialists join per project, named clearly before work starts.',
  },
  {
    no: '03',
    title: 'Multan · Remote Worldwide',
    text: 'Available Mon–Sat, 10 AM–10 PM PKT for local businesses and global clients.',
  },
]

export default function AboutStudio({ aboutContent }) {
  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
      {/* LEFT: Editorial Agency Founder Portrait */}
      <div className="lg:col-span-5">
        <div className="group relative mx-auto max-w-[380px] overflow-hidden rounded-[26px] border border-white/12 bg-[#111C30] shadow-[0_24px_60px_rgba(0,0,0,0.45)] lg:max-w-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#080F1F]">
            <img
              src={brand.photo || '/founder.webp'}
              alt="Syed Ahmad Mohayyudin — Founder & MERN Stack Developer"
              width="720"
              height="900"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B18] via-[#050B18]/25 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/35 bg-[#050B18]/80 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-cyan-300 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              Founder &amp; Lead Developer
            </span>
            <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
              Syed Ahmad Mohayyudin
            </h3>
            <p className="mt-0.5 text-xs text-white/75">
              MERN Stack Developer · Multan, Pakistan
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT: Clean Agency Editorial Story */}
      <div className="min-w-0 space-y-6 lg:col-span-7">
        <div>
          <h2
            id="about-heading"
            className="text-[clamp(1.65rem,3.1vw,2.55rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-white"
          >
            {aboutContent.headingLead}{' '}
            <span className="text-white/55">{aboutContent.headingAccent}</span>
          </h2>
          <p className="mt-3.5 max-w-xl text-[15px] leading-[1.68] text-white/70">
            Founder-led studio, clear from day one. You work directly with the developer engineering your website, while specialist designers and marketers join per project as needed.
          </p>
        </div>

        {/* Minimal Editorial Pillars (no heavy nested cards) */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {PILLARS.map((item) => (
            <div key={item.no} className="flex items-start gap-4 py-4">
              <span className="mt-0.5 text-xs font-bold tabular-nums text-cyan-300">
                {item.no}
              </span>
              <div className="min-w-0">
                <h4 className="text-[15px] font-semibold text-white">{item.title}</h4>
                <p className="mt-0.5 text-[13px] leading-relaxed text-white/65">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Clean Action & Proof Strip */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => scrollToId('contact')}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-2.5 text-xs font-semibold text-[#050B18] transition hover:brightness-110"
          >
            <span>Start a Conversation</span>
            <span>→</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToId('portfolio')}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-cyan-300/50 hover:text-cyan-200"
          >
            3 Live Projects
          </button>

          <a
            href="https://github.com/samagenticai"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/12 px-3.5 py-2.5 text-xs font-medium text-white/80 transition hover:border-white/30 hover:text-white"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/syed-ahmad-mohayyudin/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/12 px-3.5 py-2.5 text-xs font-medium text-white/80 transition hover:border-white/30 hover:text-white"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </div>
  )
}
