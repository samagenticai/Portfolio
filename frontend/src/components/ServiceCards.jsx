import { useState } from 'react'
import { Link } from 'react-router-dom'

function ArrowIcon({ type = 'right', className = 'h-4 w-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === 'diag' ? (
        <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
      ) : type === 'down' ? (
        <path d="M3.5 6 8 10.5 12.5 6" />
      ) : (
        <path d="M3 8h10M9 4l4 4-4 4" />
      )}
    </svg>
  )
}

/**
 * Clean editorial visual previews for service disciplines (real screenshots
 * for web/software/e-commerce, architectural diagrams for design, SEO, AI & support).
 */
export function ServiceVisual({ svc, compact = false }) {
  const aspectClass = compact ? 'aspect-[16/9]' : 'aspect-[16/10]'

  if (svc.previewImage) {
    return (
      <div className={`relative ${aspectClass} w-full overflow-hidden rounded-[12px] border border-line bg-navy`}>
        <img
          src={svc.previewImage}
          alt={`${svc.title} showcase`}
          loading="lazy"
          width="1280"
          height="800"
          className="h-full w-full object-cover object-top"
        />
      </div>
    )
  }

  if (svc.previewType === 'design') {
    return (
      <div className={`relative ${aspectClass} w-full overflow-hidden rounded-[12px] border border-line bg-[#0B1424] p-5`}>
        <svg viewBox="0 0 480 280" className="h-full w-full" fill="none" aria-hidden="true">
          <rect x="16" y="16" width="210" height="248" rx="10" fill="#101C32" stroke="rgba(255,255,255,0.10)" />
          <text x="36" y="54" fill="#22D3EE" fontSize="11" fontWeight="600" letterSpacing="2">DESIGN SYSTEM</text>
          <text x="36" y="114" fill="#FFFFFF" fontSize="48" fontWeight="800" fontFamily="Manrope, sans-serif">Aa</text>
          <text x="36" y="142" fill="#98A2B3" fontSize="12" fontFamily="Inter, sans-serif">Manrope · Inter</text>
          <line x1="36" y1="166" x2="206" y2="166" stroke="rgba(255,255,255,0.10)" />
          <rect x="36" y="186" width="36" height="36" rx="6" fill="#080F1C" stroke="rgba(255,255,255,0.18)" />
          <rect x="82" y="186" width="36" height="36" rx="6" fill="#22D3EE" />
          <rect x="128" y="186" width="36" height="36" rx="6" fill="#F7F8FA" />
          <rect x="174" y="186" width="32" height="36" rx="6" fill="#667085" />
          <text x="36" y="242" fill="#667085" fontSize="10" fontFamily="Inter, sans-serif">IDENTITY · UI · PRINT</text>

          <rect x="244" y="16" width="220" height="148" rx="10" fill="#101C32" stroke="rgba(255,255,255,0.10)" />
          <rect x="262" y="34" width="76" height="10" rx="5" fill="rgba(255,255,255,0.85)" />
          <rect x="262" y="54" width="144" height="7" rx="3.5" fill="rgba(152,162,179,0.45)" />
          <rect x="262" y="68" width="112" height="7" rx="3.5" fill="rgba(152,162,179,0.35)" />
          <rect x="262" y="92" width="84" height="54" rx="6" fill="rgba(34,211,238,0.16)" stroke="#22D3EE" strokeOpacity="0.45" />
          <rect x="358" y="92" width="88" height="54" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.10)" />

          <rect x="244" y="180" width="220" height="84" rx="10" fill="#101C32" stroke="rgba(255,255,255,0.10)" />
          <rect x="262" y="198" width="94" height="8" rx="4" fill="#22D3EE" fillOpacity="0.85" />
          <rect x="262" y="216" width="174" height="6" rx="3" fill="rgba(152,162,179,0.4)" />
          <rect x="262" y="230" width="140" height="6" rx="3" fill="rgba(152,162,179,0.3)" />
        </svg>
      </div>
    )
  }

  if (svc.previewType === 'marketing') {
    return (
      <div className={`relative ${aspectClass} w-full overflow-hidden rounded-[12px] border border-line bg-[#0B1424] p-5`}>
        <svg viewBox="0 0 480 280" className="h-full w-full" fill="none" aria-hidden="true">
          <rect x="20" y="20" width="440" height="44" rx="8" fill="#101C32" stroke="rgba(255,255,255,0.12)" />
          <circle cx="44" cy="42" r="7" stroke="#22D3EE" strokeWidth="2" />
          <line x1="49" y1="47" x2="54" y2="52" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" />
          <rect x="68" y="38" width="170" height="8" rx="4" fill="rgba(255,255,255,0.75)" />
          <rect x="368" y="32" width="74" height="20" rx="5" fill="rgba(34,211,238,0.18)" />
          <text x="383" y="46" fill="#22D3EE" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">LOCAL SEO</text>

          <rect x="20" y="82" width="440" height="178" rx="10" fill="#101C32" stroke="rgba(255,255,255,0.10)" />
          <line x1="48" y1="224" x2="432" y2="224" stroke="rgba(255,255,255,0.08)" />
          <line x1="48" y1="184" x2="432" y2="184" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
          <line x1="48" y1="144" x2="432" y2="144" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />

          <path
            d="M54 214 C118 206, 152 186, 214 172 C276 158, 326 130, 424 106"
            stroke="#22D3EE"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="214" cy="172" r="4.5" fill="#0B1424" stroke="#22D3EE" strokeWidth="2.2" />
          <circle cx="424" cy="106" r="5.5" fill="#22D3EE" />

          <text x="48" y="246" fill="#98A2B3" fontSize="10.5" fontFamily="Inter, sans-serif">ON-PAGE SEO</text>
          <text x="190" y="246" fill="#98A2B3" fontSize="10.5" fontFamily="Inter, sans-serif">GOOGLE PROFILE</text>
          <text x="342" y="246" fill="#98A2B3" fontSize="10.5" fontFamily="Inter, sans-serif">SOCIAL REACH</text>
        </svg>
      </div>
    )
  }

  if (svc.previewType === 'maintenance') {
    return (
      <div className={`relative ${aspectClass} w-full overflow-hidden rounded-[12px] border border-line bg-[#0B1424] p-5`}>
        <svg viewBox="0 0 480 280" className="h-full w-full" fill="none" aria-hidden="true">
          <text x="24" y="34" fill="#22D3EE" fontSize="10.5" fontWeight="600" letterSpacing="2" fontFamily="Inter, sans-serif">
            RELIABILITY &amp; CARE
          </text>
          <rect x="24" y="54" width="432" height="54" rx="10" fill="#101C32" stroke="rgba(255,255,255,0.12)" />
          <circle cx="48" cy="81" r="5" fill="#22D3EE" />
          <text x="66" y="77" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Manrope, sans-serif">Performance &amp; Core Updates</text>
          <text x="66" y="95" fill="#98A2B3" fontSize="10.5" fontFamily="Inter, sans-serif">Speed checks, bug fixes &amp; clean deployments</text>

          <rect x="24" y="122" width="208" height="96" rx="10" fill="#101C32" stroke="rgba(255,255,255,0.10)" />
          <text x="40" y="150" fill="#22D3EE" fontSize="10" fontWeight="600" letterSpacing="1.4">INFRASTRUCTURE</text>
          <text x="40" y="176" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="Manrope, sans-serif">Hosting &amp; DNS</text>
          <text x="40" y="198" fill="#98A2B3" fontSize="10.5" fontFamily="Inter, sans-serif">SSL, domains &amp; migrations</text>

          <rect x="248" y="122" width="208" height="96" rx="10" fill="#101C32" stroke="rgba(255,255,255,0.10)" />
          <text x="264" y="150" fill="#22D3EE" fontSize="10" fontWeight="600" letterSpacing="1.4">PROTECTION</text>
          <text x="264" y="176" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="Manrope, sans-serif">Backups &amp; Security</text>
          <text x="264" y="198" fill="#98A2B3" fontSize="10.5" fontFamily="Inter, sans-serif">Scheduled backups &amp; patches</text>

          <line x1="24" y1="240" x2="456" y2="240" stroke="rgba(255,255,255,0.08)" />
          <text x="24" y="260" fill="#98A2B3" fontSize="10.5" fontFamily="Inter, sans-serif">
            DIRECT TECHNICAL SUPPORT · ZERO AGENCY HANDOFFS
          </text>
        </svg>
      </div>
    )
  }

  // AI & Business Automation workflow architecture
  return (
    <div className={`relative ${aspectClass} w-full overflow-hidden rounded-[12px] border border-line bg-[#0B1424] p-5`}>
      <svg viewBox="0 0 480 280" className="h-full w-full" fill="none" aria-hidden="true">
        <text x="24" y="34" fill="#22D3EE" fontSize="10.5" fontWeight="600" letterSpacing="2" fontFamily="Inter, sans-serif">
          WORKFLOW AUTOMATION
        </text>
        <path d="M148 140 H188" stroke="#22D3EE" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M292 140 H332" stroke="#22D3EE" strokeWidth="2" strokeDasharray="4 4" />

        <rect x="24" y="94" width="124" height="92" rx="10" fill="#101C32" stroke="rgba(255,255,255,0.14)" />
        <text x="40" y="122" fill="#98A2B3" fontSize="10" fontWeight="600" letterSpacing="1.2">01 · TRIGGER</text>
        <text x="40" y="148" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="Manrope, sans-serif">Lead Inquiry</text>
        <text x="40" y="168" fill="#667085" fontSize="10.5" fontFamily="Inter, sans-serif">Web · WhatsApp</text>

        <rect x="188" y="84" width="104" height="112" rx="10" fill="rgba(34,211,238,0.10)" stroke="#22D3EE" strokeOpacity="0.65" />
        <text x="204" y="114" fill="#22D3EE" fontSize="10" fontWeight="600" letterSpacing="1.2">02 · ROUTE</text>
        <text x="204" y="142" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Manrope, sans-serif">AI Assist</text>
        <text x="204" y="164" fill="#98A2B3" fontSize="10.5" fontFamily="Inter, sans-serif">Qualify &amp; tag</text>

        <rect x="332" y="94" width="124" height="92" rx="10" fill="#101C32" stroke="rgba(255,255,255,0.14)" />
        <text x="348" y="122" fill="#98A2B3" fontSize="10" fontWeight="600" letterSpacing="1.2">03 · ACTION</text>
        <text x="348" y="148" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="Manrope, sans-serif">Instant Sync</text>
        <text x="348" y="168" fill="#667085" fontSize="10.5" fontFamily="Inter, sans-serif">CRM · Reply</text>

        <line x1="24" y1="234" x2="456" y2="234" stroke="rgba(255,255,255,0.08)" />
        <text x="24" y="256" fill="#98A2B3" fontSize="10.5" fontFamily="Inter, sans-serif">
          CONNECTED FORMS · WHATSAPP · CRM · OPERATIONS
        </text>
      </svg>
    </div>
  )
}

export default function ServiceCards({ services = [], onRequestQuote, showViewAll = true }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = services[activeIdx] || services[0]

  const handleDiscuss = (svc) => {
    onRequestQuote?.({
      service: svc.title,
      message: `Interested in ${svc.title}. Please share approach, timeline and estimate.`,
    })
  }

  return (
    <div className="space-y-6 sm:space-y-10">
      {/* DESKTOP (lg+): Compact Editorial Split (Interactive List Left, Dynamic Preview Right) */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
        <div className="lg:col-span-7">
          <div className="divide-y divide-line border-y border-line">
            {services.map((svc, idx) => {
              const isSelected = idx === activeIdx
              return (
                <button
                  key={svc.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  aria-current={isSelected ? 'true' : undefined}
                  className="group relative flex w-full items-center justify-between gap-5 py-4.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <div className="flex min-w-0 items-baseline gap-4">
                    <span
                      className={`text-xs font-semibold tabular-nums tracking-[0.1em] transition-colors duration-200 ${isSelected
                        ? 'text-accent-text'
                        : 'text-secondary group-hover:text-foreground'
                        }`}
                    >
                      {svc.code}
                    </span>

                    <span
                      className={`font-display text-[clamp(1.375rem,1.9vw,1.8rem)] font-bold leading-[1.2] tracking-[-0.025em] transition-colors duration-200 ${isSelected
                        ? 'text-foreground'
                        : 'text-secondary group-hover:text-foreground'
                        }`}
                    >
                      {svc.title}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 transition-all duration-200 ${isSelected
                      ? 'translate-x-1 text-accent-text opacity-100'
                      : 'translate-x-0 text-secondary opacity-40 group-hover:translate-x-1 group-hover:text-foreground group-hover:opacity-100'
                      }`}
                  >
                    <ArrowIcon type="right" className="h-4.5 w-4.5" />
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right: Compact Dynamic Visual Preview Panel */}
        {active && (
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div key={active.id} className="hero-fade space-y-5">
              <ServiceVisual svc={active} compact />

              <div className="space-y-3.5">
                <p className="text-[14.5px] leading-[1.62] text-secondary">
                  {active.description}
                </p>

                <ul className="space-y-2 border-t border-line pt-3.5">
                  {active.items.slice(0, 4).map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-2.5 text-[13.5px] leading-snug text-foreground"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                        aria-hidden="true"
                      />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-4 pt-1.5">
                  <button
                    type="button"
                    onClick={() => handleDiscuss(active)}
                    className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-brand px-5 py-2.5 text-[13.5px] font-semibold text-navy transition-colors duration-200 hover:bg-[#47DEF2]"
                  >
                    <span>Discuss Your Project</span>
                    <ArrowIcon
                      type="diag"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>

                  {active.slug && (
                    <Link
                      to={`/services/${active.slug}`}
                      className="inline-flex min-h-[42px] items-center gap-1.5 text-[13.5px] font-medium text-foreground transition-colors hover:text-accent-text"
                    >
                      <span>Service details</span>
                      <ArrowIcon type="right" className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MOBILE & TABLET (< lg): Compact Accordion */}
      <div className="divide-y divide-line border-y border-line lg:hidden">
        {services.map((svc, idx) => {
          const isOpen = idx === activeIdx
          return (
            <div key={svc.id}>
              <button
                type="button"
                onClick={() => setActiveIdx(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="flex min-h-[60px] w-full items-center justify-between gap-3 py-3 text-left"
              >
                <div className="flex min-w-0 items-baseline gap-2.5">
                  <span
                    className={`text-xs font-semibold tabular-nums ${isOpen ? 'text-accent-text' : 'text-secondary'
                      }`}
                  >
                    {svc.code}
                  </span>
                  <h3
                    className={`font-display text-[17.5px] font-bold leading-snug tracking-[-0.02em] sm:text-[20px] ${isOpen ? 'text-foreground' : 'text-secondary'
                      }`}
                  >
                    {svc.title}
                  </h3>
                </div>

                <span
                  className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-accent-text' : 'text-secondary'
                    }`}
                >
                  <ArrowIcon type="down" className="h-4 w-4" />
                </span>
              </button>

              {isOpen && (
                <div className="hero-fade space-y-3 pb-4 pt-1">
                  <ServiceVisual svc={svc} compact />

                  <p className="text-[14.5px] leading-[1.58] text-secondary">
                    {svc.description}
                  </p>

                  <ul className="space-y-1.5">
                    {svc.items.slice(0, 4).map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-2 text-[13.5px] leading-snug text-foreground"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                          aria-hidden="true"
                        />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => handleDiscuss(svc)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] bg-brand px-4 text-[13.5px] font-semibold text-navy transition-colors hover:bg-[#47DEF2] sm:flex-none sm:px-5 sm:text-sm"
                    >
                      <span>Discuss Your Project</span>
                      <ArrowIcon type="diag" className="h-3.5 w-3.5" />
                    </button>
                    {svc.slug && (
                      <Link
                        to={`/services/${svc.slug}`}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-line-strong px-4 text-[13.5px] font-medium text-foreground transition-colors hover:border-foreground sm:text-sm"
                      >
                        <span>Details</span>
                        <ArrowIcon type="right" className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Clear View All Services CTA */}
      {showViewAll && (
        <div className="flex flex-col items-start justify-between gap-3.5 border-t border-line pt-6 sm:flex-row sm:items-center sm:gap-4 sm:pt-8">
          <p className="text-[14px] leading-[1.55] text-secondary sm:text-[14.5px]">
            Explore our complete 9-category directory across web, software, AI automation, design and support.
          </p>
          <Link
            to="/services"
            className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[10px] border border-line-strong px-5 py-2.5 text-[14px] font-semibold text-foreground transition-colors duration-200 hover:border-foreground hover:bg-surface sm:min-h-[46px]"
          >
            <span>View All Services</span>
            <ArrowIcon
              type="diag"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      )}
    </div>
  )
}
