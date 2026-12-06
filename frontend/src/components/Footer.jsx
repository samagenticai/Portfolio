import { brand, footerData } from '../data.js'
import { scrollToId } from '../lib/scroll.js'

function SocialIcon({ id, className = 'h-[17px] w-[17px]' }) {
  switch (id) {
    case 'github':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.592 2 12.253c0 4.53 2.865 8.373 6.839 9.729.5.094.682-.222.682-.494 0-.244-.009-.889-.014-1.745-2.782.619-3.369-1.372-3.369-1.372-.455-1.181-1.11-1.495-1.11-1.495-.908-.636.069-.623.069-.623 1.003.072 1.531 1.054 1.531 1.054.892 1.565 2.341 1.113 2.91.851.091-.661.349-1.113.635-1.369-2.22-.259-4.555-1.137-4.555-5.061 0-1.118.39-2.032 1.029-2.749-.103-.259-.446-1.302.098-2.713 0 0 .84-.275 2.75 1.05A9.38 9.38 0 0 1 12 6.844c.85.004 1.705.118 2.504.345 1.909-1.325 2.748-1.05 2.748-1.05.546 1.411.202 2.454.1 2.713.64.717 1.028 1.631 1.028 2.749 0 3.934-2.339 4.799-4.566 5.053.359.317.679.942.679 1.899 0 1.37-.012 2.475-.012 2.811 0 .274.18.593.688.492C19.138 20.622 22 16.781 22 12.253 22 6.592 17.523 2 12 2Z" />
        </svg>
      )
    case 'facebook':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-7.875h2.643l.396-3.068H13.5V8.1c0-.888.247-1.493 1.52-1.493h1.623V3.863A21.74 21.74 0 0 0 14.277 3.74c-2.341 0-3.944 1.429-3.944 4.053v2.264H7.688v3.068h2.645V21H13.5Z" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.08c0-3.03-1.62-4.8-4.24-4.8-1.95 0-2.83 1.07-3.31 1.82V8.5H9.52c.04.96 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1.01 1.85 2.49V19.5h3.71v-6.42Z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    default:
      return null
  }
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

function MailIcon({ className = 'h-4 w-4' }) {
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
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  )
}

function GlobeIcon({ className = 'h-3.5 w-3.5' }) {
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
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer
      id="footer"
      className="pe relative z-20 overflow-x-clip border-t border-white/[0.08] bg-[#04060e]/96 px-4 pt-14 pb-10 text-white backdrop-blur-2xl sm:px-8 sm:pt-16 md:px-14 lg:px-20"
    >
      {/* Top subtle luminous studio hairline */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_55%_100%_at_50%_0%,rgba(103,232,249,0.06),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Main Executive Footer Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/[0.08] pb-11 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Col 1: Brand Identity & Executive Studio Overview */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => scrollToId('hero')}
              className="group mb-4 inline-flex items-center gap-3 text-left"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-11 w-11 shrink-0 object-contain drop-shadow-[0_0_14px_rgba(103,232,249,0.35)] transition-transform duration-200 group-hover:scale-105"
              />
              <span className="leading-tight">
                <span className="block text-[15px] font-semibold tracking-[-0.015em] text-white">
                  {brand.shortName}
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-cyan-300/85">
                  Digital Solutions
                </span>
              </span>
            </button>

            <p className="max-w-xs text-[14px] leading-[1.68] text-white/62">
              Founder-led digital studio building fast websites, modern brand visuals and growth-focused marketing.
            </p>

            {/* Studio Craft Highlights */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {['Web & MERN', 'Brand UI', 'SEO Growth'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-white/70"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-4 inline-flex items-center gap-2 text-xs text-white/50">
              <GlobeIcon className="h-3.5 w-3.5 text-cyan-300/85" />
              <span>Working with clients in Pakistan &amp; worldwide</span>
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.1em] text-white/45">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {footerData.quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(link.id)}
                    className="text-white/75 transition-colors duration-150 hover:text-cyan-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.1em] text-white/45">
              Services
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {footerData.serviceLinks.map((svc) => (
                <li key={svc}>
                  <button
                    type="button"
                    onClick={() => scrollToId('services')}
                    className="text-left text-white/75 transition-colors duration-150 hover:text-cyan-300"
                  >
                    {svc}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.1em] text-white/45">
              Direct Contact
            </h3>
            <div className="space-y-2.5">
              <a
                href={brand.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-emerald-400/25 bg-emerald-500/[0.08] px-3.5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:border-emerald-300/60 hover:bg-emerald-500/[0.15]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <WhatsAppIcon className="h-4 w-4 text-emerald-300" />
                  <span>WhatsApp</span>
                </span>
                <span className="text-xs text-emerald-300 transition-transform group-hover:translate-x-0.5">↗</span>
              </a>

              <a
                href={`mailto:${brand.email}`}
                className="group flex items-center justify-between rounded-xl border border-cyan-300/20 bg-cyan-400/[0.06] px-3.5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:border-cyan-300/55 hover:bg-cyan-400/[0.13]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MailIcon className="h-4 w-4 text-cyan-300" />
                  <span>Email</span>
                </span>
                <span className="text-xs text-cyan-300 transition-transform group-hover:translate-x-0.5">↗</span>
              </a>

              <button
                type="button"
                onClick={() => scrollToId('contact')}
                className="group flex w-full items-center justify-between rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 py-2.5 text-[13.5px] font-medium text-white/85 transition-colors hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
              >
                <span>Free Consultation</span>
                <span className="text-xs text-cyan-300 transition-transform group-hover:translate-x-0.5">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Social Icons Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 sm:flex-row sm:pr-14">
          <p className="text-center text-xs text-white/48 sm:text-left">
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>

          {/* GitHub, Facebook, LinkedIn, Instagram Icon Links */}
          <div className="flex items-center gap-2.5">
            {brand.socials.map((soc) => (
              <a
                key={soc.id || soc.label}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                aria-label={soc.label}
                title={soc.label}
                className="grid h-9 w-9 place-content-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-white/70 transition-[border-color,background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-cyan-300/12 hover:text-cyan-200"
              >
                <SocialIcon id={soc.id} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
