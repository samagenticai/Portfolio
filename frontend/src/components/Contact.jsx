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
  'w-full rounded-[10px] border border-line-strong bg-canvas px-4 py-3 text-base text-foreground outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-secondary/70 hover:border-foreground/35 focus:border-brand focus:shadow-[0_0_0_3px_rgba(34,211,238,0.16)] sm:py-2.5 sm:text-[14.5px]'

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

function buildDirectLinks({ name, email, phone, budget, service, message }) {
  const lines = [
    `Hello ${brand.name},`,
    name.trim() ? `Name: ${name.trim()}` : null,
    email.trim() ? `Email: ${email.trim()}` : null,
    `Service Required: ${service || 'General Inquiry'}`,
    phone.trim() ? `WhatsApp: ${phone.trim()}` : null,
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
  description = 'Share your goals using the brief or reach out directly. We reply with a clear scope and next step.',
}) {
  const location = useLocation()
  const inquiryPreset = propPreset || location.state?.inquiryPreset || null
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '',
    message: '',
    website: '',
  })
  const [service, setService] = useState('')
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
      setForm((f) => ({ ...f, message: presetParts.join(' — ') }))
    }
    if (status.s === 'ok') {
      setStatus({ s: 'idle', msg: '', links: null })
    }
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const hasDraftInput = Boolean(form.name.trim() || form.message.trim() || service)
  const quickWhatsappHref = hasDraftInput
    ? buildDirectLinks({ ...form, service }).whatsappUrl
    : brand.whatsappHref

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
      setForm({ name: '', email: '', phone: '', budget: '', message: '', website: '' })
      setService('')
      return
    }

    setStatus({ s: 'busy', msg: '', links: null })

    const metaParts = [
      `Service: ${service}`,
      form.phone.trim() ? `WhatsApp: ${form.phone.trim()}` : null,
      form.budget.trim() ? `Estimated Budget: ${form.budget.trim()}` : null,
    ].filter(Boolean)

    const composedMessage = `[${metaParts.join(' | ')}]\n${form.message.trim()}`.slice(0, 2000)

    try {
      await sendMessage({
        name: form.name,
        email: form.email,
        phone: form.phone,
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
      setForm({ name: '', email: '', phone: '', budget: '', message: '', website: '' })
      setService('')
    } catch {
      window.open(links.whatsappUrl, '_blank', 'noopener,noreferrer')
      setStatus({
        s: 'ok',
        msg: 'Your project brief is ready. Send it directly on WhatsApp or Email below.',
        links,
      })
      setForm({ name: '', email: '', phone: '', budget: '', message: '', website: '' })
      setService('')
    }
  }

  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className={`relative overflow-x-clip ${
        embedded
          ? "border-t border-line bg-[#0C1526] px-5 py-20 sm:px-6 sm:py-24 md:py-28 lg:px-8 lg:py-32 [html[data-theme='light']_&]:bg-offwhite"
          : 'bg-canvas px-5 py-16 sm:px-6 sm:py-20 lg:px-8'
      }`}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Editorial Statement & Direct Channels */}
          <div className="flex flex-col justify-between space-y-10 lg:col-span-5">
            <div className="space-y-4">
              <p className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-accent-text">
                {eyebrow}
              </p>

              <h2
                id={`${sectionId}-heading`}
                className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-extrabold leading-[1.06] tracking-[-0.032em] text-foreground"
              >
                {heading}
              </h2>

              <p className="max-w-md text-[clamp(1rem,1.2vw,1.125rem)] leading-[1.65] text-secondary">
                {description}
              </p>
            </div>

            {/* Direct Contact Links (Clean Editorial Rows, Zero Glow) */}
            <div className="divide-y divide-line border-y border-line">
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

            <div className="space-y-1 text-[13.5px] text-secondary">
              <p className="font-medium text-foreground">{brand.workingHours}</p>
              <p>{brand.location}</p>
            </div>
          </div>

          {/* RIGHT: Clean High-Contrast Project Brief Form */}
          <div className="rounded-[16px] border border-line bg-surface p-6 sm:p-8 lg:col-span-7 lg:p-10">
            {status.s === 'ok' ? (
              <div role="status" aria-live="polite" className="py-10 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  Received
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-foreground">
                  Inquiry Ready
                </h3>
                <p className="mx-auto mt-2.5 max-w-md text-[15px] leading-relaxed text-secondary">
                  {status.msg}
                </p>

                {status.links && (
                  <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <a
                      href={status.links.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-brand px-5 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2] sm:w-auto"
                    >
                      <span>Send on WhatsApp</span>
                      <DiagonalArrow className="h-4 w-4" />
                    </a>
                    <a
                      href={status.links.mailtoUrl}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground sm:w-auto"
                    >
                      <span>Send via Email</span>
                      <DiagonalArrow className="h-4 w-4" />
                    </a>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setStatus({ s: 'idle', msg: '', links: null })}
                  className="mt-6 text-sm font-medium text-secondary underline-offset-4 transition-colors hover:text-foreground hover:underline"
                >
                  Start another brief
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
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

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-[13.5px] font-medium text-foreground"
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
                      className="mb-2 block text-[13.5px] font-medium text-foreground"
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
                      className="mb-2 block text-[13.5px] font-medium text-foreground"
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
                      className="mb-2 block text-[13.5px] font-medium text-foreground"
                    >
                      WhatsApp <span className="font-normal text-secondary">(Optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="Your WhatsApp number"
                      value={form.phone}
                      onChange={set('phone')}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="mb-2 block text-[13.5px] font-medium text-foreground"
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

                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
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
                    placeholder="Tell us about your business, goals and what you need built..."
                    value={form.message}
                    onChange={set('message')}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={status.s === 'busy'}
                    className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 py-3 text-[14.5px] font-semibold text-navy transition-colors duration-200 hover:bg-[#47DEF2] disabled:opacity-55"
                  >
                    <span>{status.s === 'busy' ? 'Sending…' : 'Send Inquiry'}</span>
                    <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <a
                    href={quickWhatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-line-strong px-5 py-3 text-[14.5px] font-medium text-foreground transition-colors duration-200 hover:border-foreground hover:bg-canvas-subtle"
                  >
                    <span>Message on WhatsApp</span>
                    <DiagonalArrow className="h-3.5 w-3.5" />
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
