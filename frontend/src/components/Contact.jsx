import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { brand } from '../data.js'
import { hasRemoteContactApi, sendMessage } from '../api.js'

const SERVICES_REQUIRED = [
  'Website & Software Development',
  'E-Commerce Development',
  'AI & Business Automation',
  'UI/UX & Graphic Design',
  'SEO & Digital Marketing',
  'Maintenance & Technical Support',
]

const LEGACY_SERVICE_MAP = {
  'Website Development': 'Website & Software Development',
  'Custom Software Development': 'Website & Software Development',
  'Graphic Design & Branding': 'UI/UX & Graphic Design',
  'Digital Marketing & SEO': 'SEO & Digital Marketing',
  'Social Media Management': 'SEO & Digital Marketing',
  'Website Care & Support': 'Maintenance & Technical Support',
  'Business Digital Support': 'AI & Business Automation',
}

const inputClass =
  'h-[46px] w-full rounded-[10px] border border-line-strong bg-canvas px-3.5 text-[16px] text-foreground outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-secondary/70 hover:border-foreground/35 focus:border-brand focus:shadow-[0_0_0_3px_rgba(34,211,238,0.16)] sm:h-[48px] sm:px-4 lg:text-[15px]'

function DiagonalArrow({ className = 'h-4 w-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  )
}

function ChevronIcon({ open = false, className = 'h-4 w-4' }) {
  return (
    <svg
      className={`${className} transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 6l4 4 4-4" />
    </svg>
  )
}

function buildDirectLinks({ name, email, phone, company, budget, service, message }) {
  const lines = [
    `Hello ${brand.name},`,
    name.trim() ? `Name: ${name.trim()}` : null,
    email.trim() ? `Email: ${email.trim()}` : null,
    `Service Required: ${service || 'General Inquiry'}`,
    phone.trim() ? `Phone / WhatsApp: ${phone.trim()}` : null,
    company.trim() ? `Company: ${company.trim()}` : null,
    budget.trim() ? `Estimated Budget: ${budget.trim()}` : null,
    message.trim() ? `Project Details: ${message.trim()}` : null,
  ].filter(Boolean)

  const body = lines.join('\n')
  const subject = `Project Inquiry: ${service || 'New Project'}`

  return {
    whatsappUrl: `${brand.whatsappHref}?text=${encodeURIComponent(body)}`,
    mailtoUrl: `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  }
}

export default function Contact({
  inquiryPreset: propPreset = null,
  embedded = true,
  sectionId = 'contact',
  eyebrow = 'Contact',
  heading = "Let's build something meaningful.",
  description = 'Share your project goals below or reach out directly for a clear scope and next step.',
}) {
  const location = useLocation()
  const inquiryPreset = propPreset || location.state?.inquiryPreset || null
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    budget: '',
    message: '',
    website: '',
  })
  const [service, setService] = useState('')
  const [showAdditional, setShowAdditional] = useState(false)
  const [lastPresetKey, setLastPresetKey] = useState(null)
  const [status, setStatus] = useState({ s: 'idle', msg: '', links: null })

  const presetKey = inquiryPreset
    ? `${inquiryPreset._ts || ''}|${inquiryPreset.service || ''}|${inquiryPreset.businessType || ''}|${inquiryPreset.message || ''}`
    : null

  // Carry over selected service, industry or project seamlessly into the form
  if (presetKey && presetKey !== lastPresetKey) {
    setLastPresetKey(presetKey)
    if (inquiryPreset.service) {
      const normalized = LEGACY_SERVICE_MAP[inquiryPreset.service] || inquiryPreset.service
      if (SERVICES_REQUIRED.includes(normalized)) {
        setService(normalized)
      }
    }
    const presetParts = [
      inquiryPreset.businessType && !inquiryPreset.message?.includes(inquiryPreset.businessType)
        ? `Industry: ${inquiryPreset.businessType}`
        : null,
      inquiryPreset.message || null,
    ].filter(Boolean)
    if (presetParts.length > 0) {
      setForm((f) => ({ ...f, message: presetParts.join('. ') }))
    }
    if (status.s === 'ok') {
      setStatus({ s: 'idle', msg: '', links: null })
    }
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    const links = buildDirectLinks({ ...form, service })

    if (!hasRemoteContactApi) {
      window.open(links.whatsappUrl, '_blank', 'noopener,noreferrer')
      setStatus({
        s: 'ok',
        msg: 'Your project brief is ready. Send it directly on WhatsApp or Email below.',
        links,
      })
      setForm({ name: '', email: '', phone: '', company: '', budget: '', message: '', website: '' })
      setService('')
      setShowAdditional(false)
      return
    }

    setStatus({ s: 'busy', msg: '', links: null })

    const metaParts = [
      `Service: ${service}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      form.budget.trim() ? `Budget: ${form.budget.trim()}` : null,
    ].filter(Boolean)

    const composedMessage = `[${metaParts.join(' | ')}]\n${form.message.trim()}`.slice(0, 2000)

    try {
      await sendMessage({
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        budget: form.budget,
        service,
        message: composedMessage,
        website: form.website,
      })
      setStatus({
        s: 'ok',
        msg: 'Thank you. Your inquiry has been received and we will respond shortly.',
        links,
      })
      setForm({ name: '', email: '', phone: '', company: '', budget: '', message: '', website: '' })
      setService('')
      setShowAdditional(false)
    } catch {
      window.open(links.whatsappUrl, '_blank', 'noopener,noreferrer')
      setStatus({
        s: 'ok',
        msg: 'Your project brief is ready. Send it directly on WhatsApp or Email below.',
        links,
      })
      setForm({ name: '', email: '', phone: '', company: '', budget: '', message: '', website: '' })
      setService('')
      setShowAdditional(false)
    }
  }

  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className={`relative ${
        embedded
          ? "cv-auto border-t border-line bg-[#0C1526] px-4 py-12 sm:px-6 sm:py-20 md:py-24 lg:px-8 lg:py-28 [html[data-theme='light']_&]:bg-offwhite"
          : 'bg-canvas px-4 py-10 sm:px-6 sm:py-16 lg:px-8'
      }`}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Compact Intro & Direct Contact Channels */}
          <div className="flex flex-col justify-between space-y-5 lg:col-span-5 lg:space-y-10">
            <div className="space-y-2 sm:space-y-3.5">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-text sm:text-[12.5px]">
                {eyebrow}
              </p>

              <h2
                id={`${sectionId}-heading`}
                className="font-display text-[clamp(1.625rem,3.6vw,3.15rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground"
              >
                {heading}
              </h2>

              <p className="max-w-md text-[15px] leading-[1.6] text-secondary sm:text-[clamp(1rem,1.2vw,1.125rem)] sm:leading-[1.65]">
                {description}
              </p>
            </div>

            {/* Compact Side-by-Side Direct Actions on Mobile (< lg) */}
            <div className="grid grid-cols-2 gap-2.5 lg:hidden">
              <a
                href={brand.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] border border-line-strong bg-surface px-3.5 text-[14px] font-semibold text-foreground transition-colors hover:border-brand hover:text-accent-text"
              >
                <span>WhatsApp</span>
                <DiagonalArrow className="h-3.5 w-3.5 shrink-0" />
              </a>

              <a
                href={`mailto:${brand.email}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] border border-line-strong bg-surface px-3.5 text-[14px] font-semibold text-foreground transition-colors hover:border-brand hover:text-accent-text"
              >
                <span>Email Us</span>
                <DiagonalArrow className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>

            {/* Desktop Direct Contact Editorial Rows */}
            <div className="hidden divide-y divide-line border-y border-line lg:block">
              <a
                href={brand.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 py-4.5 transition-colors"
              >
                <div>
                  <span className="block font-display text-[17px] font-bold text-foreground transition-colors group-hover:text-accent-text">
                    WhatsApp
                  </span>
                  <span className="mt-0.5 block text-[13.5px] text-secondary">
                    Fastest direct conversation
                  </span>
                </div>
                <DiagonalArrow className="h-4 w-4 shrink-0 text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text" />
              </a>

              <a
                href={`mailto:${brand.email}`}
                className="group flex items-center justify-between gap-4 py-4.5 transition-colors"
              >
                <div className="min-w-0">
                  <span className="block font-display text-[17px] font-bold text-foreground transition-colors group-hover:text-accent-text">
                    Email
                  </span>
                  <span className="mt-0.5 block truncate text-[13.5px] text-secondary">
                    {brand.email}
                  </span>
                </div>
                <DiagonalArrow className="h-4 w-4 shrink-0 text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text" />
              </a>
            </div>

            <div className="hidden space-y-1 text-[13.5px] text-secondary lg:block">
              <p className="font-medium text-foreground">{brand.workingHours}</p>
              <p>{brand.location}</p>
            </div>
          </div>

          {/* RIGHT: Compact Single-Column Mobile / Clean Split Desktop Brief Form */}
          <div className="rounded-[14px] border border-line bg-surface p-4 sm:rounded-[16px] sm:p-7 lg:col-span-7 lg:p-9">
            {status.s === 'ok' ? (
              <div role="status" aria-live="polite" className="py-8 text-center sm:py-10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  Received
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-foreground sm:text-2xl">
                  Inquiry Ready
                </h3>
                <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-secondary">
                  {status.msg}
                </p>

                {status.links && (
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                    <a
                      href={status.links.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[10px] bg-brand px-4 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2] sm:flex-none sm:px-5"
                    >
                      <span>Send on WhatsApp</span>
                      <DiagonalArrow className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={status.links.mailtoUrl}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[10px] border border-line-strong px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground sm:flex-none sm:px-5"
                    >
                      <span>Send via Email</span>
                      <DiagonalArrow className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setStatus({ s: 'idle', msg: '', links: null })}
                  className="mt-5 min-h-[44px] px-3 text-sm font-medium text-secondary underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  Start another brief
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-3.5 sm:space-y-4">
                {/* Honeypot anti-spam */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={set('website')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-[13.5px] font-medium text-foreground"
                    >
                      Full Name <span className="text-accent-text">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={set('name')}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-[13.5px] font-medium text-foreground"
                    >
                      Email <span className="text-accent-text">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={set('email')}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-1.5 block text-[13.5px] font-medium text-foreground"
                    >
                      Service Required <span className="text-accent-text">*</span>
                    </label>
                    <select
                      id="contact-service"
                      required
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select a service...
                      </option>
                      {SERVICES_REQUIRED.map((label) => (
                        <option key={label} value={label}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-[13.5px] font-medium text-foreground"
                    >
                      Phone / WhatsApp <span className="font-normal text-secondary">(Optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="Your phone or WhatsApp"
                      value={form.phone}
                      onChange={set('phone')}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-message"
                      className="text-[13.5px] font-medium text-foreground"
                    >
                      Project Details <span className="text-accent-text">*</span>
                    </label>
                    <span className="text-xs tabular-nums text-secondary">
                      {form.message.length}/1600
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    maxLength={1600}
                    placeholder="Briefly describe your goals, timeline or what you need built..."
                    value={form.message}
                    onChange={set('message')}
                    className="h-[108px] w-full resize-y rounded-[10px] border border-line-strong bg-canvas px-3.5 py-2.5 text-[16px] leading-[1.5] text-foreground outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-secondary/70 hover:border-foreground/35 focus:border-brand focus:shadow-[0_0_0_3px_rgba(34,211,238,0.16)] sm:h-[118px] sm:px-4 sm:py-3 lg:text-[15px]"
                  />
                </div>

                {/* Accessible Expandable Optional Details (Company Name & Estimated Budget) */}
                <div className="border-t border-line pt-2.5">
                  <button
                    type="button"
                    aria-expanded={showAdditional}
                    aria-controls="contact-additional-details"
                    onClick={() => setShowAdditional((prev) => !prev)}
                    className="inline-flex min-h-[44px] items-center gap-2 text-[13.5px] font-medium text-secondary transition-colors hover:text-foreground"
                  >
                    <span>Additional Details (Company &amp; Budget)</span>
                    <ChevronIcon open={showAdditional} className="h-3.5 w-3.5" />
                  </button>

                  {showAdditional && (
                    <div
                      id="contact-additional-details"
                      className="hero-fade mt-2 grid grid-cols-1 gap-3.5 pb-1 sm:grid-cols-2 sm:gap-4"
                    >
                      <div>
                        <label
                          htmlFor="contact-company"
                          className="mb-1.5 block text-[13.5px] font-medium text-foreground"
                        >
                          Company Name <span className="font-normal text-secondary">(Optional)</span>
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          placeholder="Your business or brand"
                          value={form.company}
                          onChange={set('company')}
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-budget"
                          className="mb-1.5 block text-[13.5px] font-medium text-foreground"
                        >
                          Estimated Budget <span className="font-normal text-secondary">(Optional)</span>
                        </label>
                        <input
                          id="contact-budget"
                          type="text"
                          placeholder="Flexible or target range"
                          value={form.budget}
                          onChange={set('budget')}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status.s === 'busy'}
                    className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-brand px-6 py-2.5 text-[14.5px] font-semibold text-navy transition-colors duration-200 hover:bg-[#47DEF2] disabled:opacity-55 sm:w-auto"
                  >
                    <span>{status.s === 'busy' ? 'Sending…' : 'Send Inquiry'}</span>
                    <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <p className="text-[12.5px] text-secondary lg:hidden">
                    {brand.workingHours}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
