import { useEffect, useState } from 'react'
import { brand, footerData } from '../data.js'
import { scrollToId } from '../lib/scroll.js'

export default function Footer() {
  const [localTime, setLocalTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
        setLocalTime(`${formatted} PKT`)
      } catch {
        setLocalTime('PKT')
      }
    }
    updateTime()
    const timer = setInterval(updateTime, 30_000)
    return () => clearInterval(timer)
  }, [])

  return (
    <footer
      id="footer"
      className="pe relative z-20 overflow-x-clip border-t border-white/10 bg-[#04060e]/95 px-4 pt-14 pb-12 text-white backdrop-blur-2xl sm:px-8 sm:pt-16 md:px-16 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Multi-column footer matching PDF Page 11 */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand Identity */}
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="grid h-8 w-8 shrink-0 place-content-center rounded-full bg-cyan-300 text-xs font-bold text-black">
                {brand.monogram}
              </span>
              <span className="text-base font-bold tracking-tight text-white">
                {brand.name}
              </span>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-white/60">
              {brand.tagline}
            </p>
            {localTime && (
              <div className="flex items-center gap-2 text-xs font-medium text-white/55">
                <span>Local Time:</span>
                <span className="tabular-nums text-cyan-300">{localTime}</span>
              </div>
            )}
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.1em] text-cyan-300">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerData.quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToId(link.id)}
                    className="text-white/75 transition duration-150 hover:translate-x-1 hover:text-cyan-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.1em] text-cyan-300">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-white/75">
              {footerData.serviceLinks.map((svc) => (
                <li key={svc}>
                  <button
                    onClick={() => scrollToId('services')}
                    className="text-left transition hover:text-cyan-300"
                  >
                    {svc}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.1em] text-cyan-300">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={brand.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-cyan-300 hover:underline"
                >
                  {brand.domain} ↗
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="text-sm font-medium text-white/85 transition hover:text-cyan-300"
                >
                  Email ↗
                </a>
              </li>
              <li>
                <a
                  href={brand.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-emerald-300 transition hover:text-emerald-200"
                >
                  WhatsApp ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs font-medium text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <button
            onClick={() => scrollToId('hero')}
            className="flex items-center gap-1.5 text-cyan-300 transition hover:text-white"
            aria-label="Scroll back to top"
          >
            <span>Back to Top</span>
            <span>↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
