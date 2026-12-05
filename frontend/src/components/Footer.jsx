import { useEffect, useState } from 'react'
import { brand, footerData } from '../data.js'
import { scrollToId } from '../lib/scroll.js'

export default function Footer() {
  const [copied, setCopied] = useState(false)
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

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(brand.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <footer
      id="footer"
      className="pe relative z-20 border-t border-white/10 bg-[#04060e]/95 px-5 pt-16 pb-12 text-white backdrop-blur-2xl sm:px-8 md:px-16 lg:px-20"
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
              <div className="flex items-center gap-2 font-mono text-xs text-white/50">
                <span>Local Time:</span>
                <span className="text-cyan-300">{localTime}</span>
              </div>
            )}
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-cyan-300">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerData.quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToId(link.id)}
                    className="text-white/70 transition duration-150 hover:translate-x-1 hover:text-cyan-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-cyan-300">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-white/70">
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
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-cyan-300">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={brand.website}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-cyan-300 hover:underline"
                >
                  {brand.domain} ↗
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="break-all font-mono text-xs text-white/80 transition hover:text-cyan-300"
                >
                  {brand.email}
                </a>
              </li>
              <li>
                <a
                  href={brand.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs text-emerald-300 transition hover:text-emerald-200"
                >
                  WhatsApp: {brand.whatsappNumber} ↗
                </a>
              </li>
              <li className="pt-1">
                <button
                  onClick={copyEmail}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] text-white/80 transition hover:border-cyan-300/50 hover:text-cyan-200"
                >
                  {copied ? '✓ Email Copied' : 'Copy Email'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 font-mono text-xs text-white/45 sm:flex-row">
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
