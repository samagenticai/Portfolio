import { Link } from 'react-router-dom'
import { brand, footerData } from '../data.js'

function SocialIcon({ id, className = 'h-[17px] w-[17px]' }) {
  switch (id) {
    case 'github':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.592 2 12.253c0 4.53 2.865 8.373 6.839 9.729.5.094.682-.222.682-.494 0-.244-.009-.889-.014-1.745-2.782.619-3.369-1.372-3.369-1.372-.455-1.181-1.11-1.495-1.11-1.495-.908-.636.069-.623.069-.623 1.003.072 1.531 1.054 1.531 1.054.892 1.565 2.341 1.113 2.91.851.091-.661.349-1.113.635-1.369-2.22-.259-4.555-1.137-4.555-5.061 0-1.118.39-2.032 1.029-2.749-.103-.259-.446-1.302.098-2.713 0 0 .84-.275 2.75 1.05A9.38 9.38 0 0 1 12 6.844c.85.004 1.705.118 2.504.345 1.909-1.325 2.748-1.05 2.748-1.05.546 1.411.202 2.454.1 2.713.64.717 1.028 1.631 1.028 2.749 0 3.934-2.339 4.799-4.566 5.053.359.317.679.942.679 1.899 0 1.37-.012 2.475-.012 2.811 0 .274.18.593.688.492C19.138 20.622 22 16.781 22 12.253 22 6.592 17.523 2 12 2Z" />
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
          strokeWidth="1.8"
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

export default function Footer() {
  return (
    <footer
      id="footer"
      className="cv-auto relative z-20 overflow-x-clip border-t border-[rgba(255,255,255,0.08)] bg-[#080F1C] px-5 pt-16 pb-10 text-[#FFFFFF] sm:px-6 sm:pt-20 md:pt-24 lg:px-8"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Agency Identity & Short Introduction */}
          <div className="space-y-5 sm:col-span-2 lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3 text-left"
              aria-label={`${brand.name} — Home`}
            >
              <img
                src={brand.logo}
                alt={brand.name}
                loading="lazy"
                width="38"
                height="38"
                className="footer-logo h-9 w-9 shrink-0 object-contain"
              />
              <span className="leading-tight">
                <span className="block font-display text-[15.5px] font-bold tracking-[-0.02em] text-[#FFFFFF]">
                  {brand.shortName}
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#22D3EE]">
                  {brand.subtitle}
                </span>
              </span>
            </Link>

            <p className="max-w-xs text-[14.5px] leading-[1.68] text-[#98A2B3]">
              Founder-led development, design, digital marketing and AI automation agency in Multan, Pakistan — serving ambitious businesses worldwide.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#22D3EE]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerData.quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[14px] text-[#98A2B3] transition-colors duration-200 hover:text-[#FFFFFF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#22D3EE]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerData.serviceLinks.map((svc) => (
                <li key={svc.to}>
                  <Link
                    to={svc.to}
                    className="text-[14px] text-[#98A2B3] transition-colors duration-200 hover:text-[#FFFFFF]"
                  >
                    {svc.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#22D3EE]">
              Contact
            </h3>
            <div className="mt-4 space-y-3 text-[14px] text-[#98A2B3]">
              <p>
                <a
                  href={brand.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#FFFFFF] transition-colors duration-200 hover:text-[#22D3EE]"
                >
                  WhatsApp ↗
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${brand.email}`}
                  className="break-all text-[#FFFFFF] transition-colors duration-200 hover:text-[#22D3EE]"
                >
                  {brand.email}
                </a>
              </p>
              <p className="pt-1 text-[13px] leading-relaxed text-[#98A2B3]">
                {brand.workingHours}
                <br />
                {brand.location}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Verified Legal Links & Social Profiles */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-[rgba(255,255,255,0.10)] pt-7 md:flex-row md:items-center">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
            <p className="text-[13px] text-[#98A2B3]">
              © {new Date().getFullYear()} {brand.name}. All rights reserved.
            </p>
            <nav aria-label="Legal" className="flex flex-wrap items-center gap-4 text-[12.5px] text-[#98A2B3]">
              {footerData.legalLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="transition-colors duration-200 hover:text-[#FFFFFF]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-5">
            {brand.socials.map((soc) => (
              <a
                key={soc.id}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                aria-label={soc.label}
                title={soc.label}
                className="text-[#98A2B3] transition-colors duration-200 hover:text-[#22D3EE]"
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
