import { useState } from 'react'
import { brand } from '../data.js'
import { hasRemoteContactApi, sendMessage } from '../api.js'

const SERVICES_REQUIRED = [
  { value: 'Website Development', short: 'Website Dev' },
  { value: 'Custom Software Development', short: 'Custom Software' },
  { value: 'E-Commerce Development', short: 'E-Commerce' },
  { value: 'UI/UX & Graphic Design', short: 'UI/UX & Design' },
  { value: 'SEO & Digital Marketing', short: 'SEO & Marketing' },
  { value: 'AI & Business Automation', short: 'AI & Automation' },
  { value: 'Graphic Design & Branding', short: 'Branding' },
  { value: 'Digital Marketing & SEO', short: 'SEO & Social' },
  { value: 'Website Care & Support', short: 'Site Care' },
]

const inputClass =
  'w-full rounded-xl border border-slate-700/70 bg-[#081121] px-4 py-3 text-base text-white outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-slate-500 hover:border-slate-500/80 focus:border-[#53EAFD] focus:bg-[#060E1C] focus:shadow-[0_0_0_3px_rgba(83,234,253,0.16)] sm:py-2.5 sm:text-[14px]'

function WhatsAppIcon({ className = 'h-4 w-4' }) {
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
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  )
}

function ClockIcon({ className = 'h-4 w-4' }) {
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
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

function PinIcon({ className = 'h-4 w-4' }) {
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
      <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  )
}

function ArrowUpRight({ className = 'h-4 w-4' }) {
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
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
    </svg>
  )
}

function buildDirectLinks({ name, businessName, email, phone, service, message }) {
  const lines = [
    'Hello Syed Ahmad Digital Solutions,',
    name.trim() ? `Name: ${name.trim()}` : null,
    businessName.trim() ? `Business: ${businessName.trim()}` : null,
    `Service Needed: ${service || 'General Inquiry'}`,
    email.trim() ? `Email: ${email.trim()}` : null,
    phone.trim() ? `Phone: ${phone.trim()}` : null,
    message.trim() ? `Project Details: ${message.trim()}` : null,
  ].filter(Boolean)

  const body = lines.join('\n')
  const subject = `Project Inquiry: ${service || 'General Inquiry'}${businessName.trim() ? ` (${businessName.trim()})` : ''}`

  return {
    whatsappUrl: `${brand.whatsappHref}?text=${encodeURIComponent(body)}`,
    mailtoUrl: `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  }
}

export default function Contact({ inquiryPreset = null }) {
  const [form, setForm] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    message: '',
    website: '',
  })
  const [service, setService] = useState('')
  const [lastPresetTs, setLastPresetTs] = useState(null)
  const [status, setStatus] = useState({ s: 'idle', msg: '', links: null })

  if (inquiryPreset && inquiryPreset._ts && inquiryPreset._ts !== lastPresetTs) {
    setLastPresetTs(inquiryPreset._ts)
    if (inquiryPreset.service && SERVICES_REQUIRED.some((item) => item.value === inquiryPreset.service)) {
      setService(inquiryPreset.service)
    }
    if (inquiryPreset.message) {
      setForm((f) => ({ ...f, message: inquiryPreset.message }))
    }
    if (status.s === 'ok') {
      setStatus({ s: 'idle', msg: '', links: null })
    }
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const hasDraftInput = Boolean(form.name.trim() || form.businessName.trim() || form.message.trim())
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
        msg: 'Your project brief is prepared. Send it directly on WhatsApp or Email below.',
        links,
      })
      setForm({ name: '', businessName: '', email: '', phone: '', message: '', website: '' })
      return
    }

    setStatus({ s: 'busy', msg: '', links: null })

    const metaParts = [
      form.businessName.trim() ? `Business: ${form.businessName.trim()}` : null,
      `Service: ${service}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
    ].filter(Boolean)

    const composedMessage = `[${metaParts.join(' | ')}]\n${form.message.trim()}`.slice(0, 2000)

    try {
      await sendMessage({
        name: form.name,
        email: form.email,
        businessName: form.businessName,
        phone: form.phone,
        service,
        message: composedMessage,
        website: form.website,
      })
      setStatus({
        s: 'ok',
        msg: 'Inquiry sent. We will review your details and reply shortly.',
        links,
      })
      setForm({ name: '', businessName: '', email: '', phone: '', message: '', website: '' })
    } catch {
      window.open(links.whatsappUrl, '_blank', 'noopener,noreferrer')
      setStatus({
        s: 'ok',
        msg: 'Your project brief is prepared. Send it directly on WhatsApp or Email below.',
        links,
      })
      setForm({ name: '', businessName: '', email: '', phone: '', message: '', website: '' })
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="fade-full relative flex items-center overflow-x-clip px-4 py-14 sm:px-8 sm:py-18 md:px-14 md:py-24 lg:px-20"
    >
      <div className="pe mx-auto w-full min-w-0 max-w-6xl pb-[env(safe-area-inset-bottom)]">
        <div className="relative overflow-hidden rounded-[24px] border border-white/[0.1] bg-[#111C30] shadow-[0_28px_80px_rgba(0,0,0,0.5)] sm:rounded-[30px]">
          {/* Subtle top cyan highlight hairline */}
          <span
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#53EAFD]/70 to-transparent"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT: Rich Signature Agency Brand Panel */}
            <div
              className="contact-brand-panel relative flex flex-col justify-between gap-6 overflow-hidden p-5 sm:p-7 lg:col-span-5 lg:p-8"
              style={{
                background:
                  'radial-gradient(circle at 12% 10%, rgba(83, 234, 253, 0.16), transparent 52%), radial-gradient(circle at 90% 92%, rgba(129, 245, 219, 0.12), transparent 50%), linear-gradient(155deg, #0D1E36 0%, #091528 55%, #071020 100%)',
              }}
            >
              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-300">
                    <span className="tabular-nums text-[#53EAFD]">07</span>
                    <span className="text-slate-600">/</span>
                    <span>Contact</span>
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#81F5DB]/30 bg-[#81F5DB]/10 px-2.5 py-1 text-[11px] font-medium text-[#81F5DB]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#81F5DB]" />
                    Available Now
                  </span>
                </div>

                <div>
                  <h2
                    id="contact-heading"
                    className="text-[clamp(1.8rem,3.1vw,2.55rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white"
                  >
                    Let&apos;s build your{' '}
                    <span className="bg-gradient-to-r from-[#53EAFD] to-[#81F5DB] bg-clip-text text-transparent">
                      next project.
                    </span>
                  </h2>
                  <p className="mt-3 max-w-sm text-[14.5px] leading-[1.65] text-slate-300">
                    Share your goals or reach out directly on WhatsApp. Clear scope, timeline and quote within 24 hours.
                  </p>
                </div>

                {/* Tactile Direct Contact Cards */}
                <div className="space-y-3 pt-1">
                  <a
                    href={brand.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Chat on WhatsApp (fastest reply)"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#53EAFD]/40 bg-[#53EAFD]/[0.1] px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#81F5DB] hover:bg-[#53EAFD]/[0.16]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="grid h-10 w-10 shrink-0 place-content-center rounded-xl bg-[#53EAFD] text-[#050B18] shadow-[0_6px_18px_rgba(83,234,253,0.3)] transition-colors group-hover:bg-[#81F5DB]">
                        <WhatsAppIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="block text-[14.5px] font-semibold text-white">WhatsApp</span>
                        <span className="block text-[11.5px] font-medium text-[#81F5DB]">
                          Fastest direct reply
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#53EAFD] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#81F5DB]" />
                  </a>

                  <a
                    href={`mailto:${brand.email}`}
                    aria-label="Contact via Email"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-700/70 bg-slate-900/45 px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-500 hover:bg-slate-800/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="grid h-10 w-10 shrink-0 place-content-center rounded-xl border border-slate-700 bg-slate-800/80 text-[#53EAFD]">
                        <MailIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="block text-[14.5px] font-semibold text-white">Email</span>
                        <span className="block text-[11.5px] text-slate-300">
                          Direct studio inbox
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </a>
                </div>
              </div>

              {/* Clean Studio Info Footer */}
              <div className="relative z-10 space-y-2.5 border-t border-slate-700/50 pt-5">
                <div className="flex items-center gap-2.5 text-xs text-slate-200">
                  <span className="grid h-7 w-7 shrink-0 place-content-center rounded-lg bg-slate-800/80 text-[#53EAFD]">
                    <ClockIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{brand.workingHours}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <span className="grid h-7 w-7 shrink-0 place-content-center rounded-lg bg-slate-800/80 text-[#81F5DB]">
                    <PinIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{brand.location}</span>
                </div>
              </div>
            </div>

            {/* RIGHT: Elevated Clean Project Brief Form */}
            <div className="p-5 sm:p-7 lg:col-span-7 lg:border-l lg:border-white/[0.08] lg:p-8">
              {status.s === 'ok' ? (
                <div role="status" aria-live="polite" className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#53EAFD] text-lg font-bold text-[#050B18]">
                    ✓
                  </div>
                  <h3 className="text-xl font-semibold text-white">Inquiry Ready</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
                    {status.msg}
                  </p>

                  {status.links && (
                    <div className="mt-6 flex w-full flex-col items-center justify-center gap-2.5 sm:w-auto sm:flex-row">
                      <a
                        href={status.links.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#53EAFD] px-5 py-2.5 text-xs font-semibold text-[#050B18] transition hover:bg-[#81F5DB] sm:w-auto"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>Send on WhatsApp</span>
                      </a>
                      <a
                        href={status.links.mailtoUrl}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-2.5 text-xs font-semibold text-white transition hover:border-[#53EAFD] sm:w-auto"
                      >
                        <MailIcon className="h-4 w-4" />
                        <span>Send via Email</span>
                      </a>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setStatus({ s: 'idle', msg: '', links: null })}
                    className="mt-5 text-xs font-medium text-slate-400 transition hover:text-white"
                  >
                    Start another brief →
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5">
                    <div>
                      <h3 className="text-base font-semibold text-white">Start a Project Brief</h3>
                      <p className="text-xs text-slate-400">Tell us what you want to build or grow</p>
                    </div>
                    <span className="rounded-full border border-[#53EAFD]/25 bg-[#53EAFD]/10 px-3 py-1 text-[11px] font-medium text-[#53EAFD]">
                      Reply &lt; 24h
                    </span>
                  </div>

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

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Full Name <span className="text-[#53EAFD]">*</span>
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
                      <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Email <span className="text-[#53EAFD]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="you@domain.com"
                        value={form.email}
                        onChange={set('email')}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-service" className="mb-1.5 block text-xs font-medium text-slate-300">
                        Service Needed <span className="text-[#53EAFD]">*</span>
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
                        {SERVICES_REQUIRED.map((item) => (
                          <option key={item.value} value={item.value}>
                            {item.value}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-medium text-slate-300">
                        WhatsApp / Phone <span className="text-slate-500">(Optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        placeholder="Your WhatsApp or phone"
                        value={form.phone}
                        onChange={set('phone')}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-business" className="mb-1.5 block text-xs font-medium text-slate-300">
                      Business / Brand Name <span className="text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="contact-business"
                      type="text"
                      placeholder="Clinic, restaurant or brand"
                      value={form.businessName}
                      onChange={set('businessName')}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label htmlFor="contact-message" className="text-xs font-medium text-slate-300">
                        Project Details <span className="text-[#53EAFD]">*</span>
                      </label>
                      <span className="text-[11px] text-slate-500 tabular-nums">
                        {form.message.length}/1600
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      maxLength={1600}
                      placeholder="Briefly describe your goals, pages or timeline..."
                      value={form.message}
                      onChange={set('message')}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                      <button
                        type="submit"
                        disabled={status.s === 'busy'}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#53EAFD] px-6 py-2.5 text-sm font-semibold text-[#050B18] shadow-[0_10px_24px_rgba(83,234,253,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#81F5DB] disabled:opacity-55"
                      >
                        <span>{status.s === 'busy' ? 'Sending…' : 'Send Inquiry'}</span>
                        <span>→</span>
                      </button>

                      <a
                        href={quickWhatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#53EAFD] hover:text-[#53EAFD]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    <p className="text-center text-xs text-slate-400 sm:text-right">
                      Direct founder response.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
