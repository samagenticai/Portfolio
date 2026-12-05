import { useEffect, useState } from 'react'
import { brand } from '../data.js'
import { sendMessage } from '../api.js'

const BUSINESS_TYPES = [
  'Clinic / Healthcare',
  'Restaurant / Café',
  'Small / Medium Business',
  'Other',
]

const SERVICES_REQUIRED = [
  'Website Development',
  'Graphic Design & Branding',
  'Digital Marketing & SEO',
  'Social Media Management',
  'Website Care & Support',
  'Business Digital Support',
]

const inputClass =
  'w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-white/35 hover:border-white/25 focus:border-cyan-300/75 focus:bg-white/[0.06] focus:ring-4 focus:ring-cyan-300/10'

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

export default function Contact({ inquiryPreset = null }) {
  const [form, setForm] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    message: '',
    website: '',
  })
  const [businessType, setBusinessType] = useState('Clinic / Healthcare')
  const [service, setService] = useState('Website Development')
  const [lastPresetTs, setLastPresetTs] = useState(null)
  const [status, setStatus] = useState({ s: 'idle', msg: '' })
  const [copied, setCopied] = useState(false)
  const [pktTime, setPktTime] = useState('')

  if (inquiryPreset && inquiryPreset._ts && inquiryPreset._ts !== lastPresetTs) {
    setLastPresetTs(inquiryPreset._ts)
    if (inquiryPreset.service && SERVICES_REQUIRED.includes(inquiryPreset.service)) {
      setService(inquiryPreset.service)
    }
    if (inquiryPreset.businessType && BUSINESS_TYPES.includes(inquiryPreset.businessType)) {
      setBusinessType(inquiryPreset.businessType)
    }
    if (status.s === 'ok') {
      setStatus({ s: 'idle', msg: '' })
    }
  }

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
        setPktTime(`${formatted} PKT`)
      } catch {
        setPktTime('PKT')
      }
    }
    updateClock()
    const id = setInterval(updateClock, 30_000)
    return () => clearInterval(id)
  }, [])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(brand.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // ignore
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    setStatus({ s: 'busy', msg: '' })

    const metaParts = [
      form.businessName.trim() ? `Business: ${form.businessName.trim()}` : null,
      `Type: ${businessType}`,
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
        businessType,
        service,
        message: composedMessage,
        website: form.website,
      })
      setStatus({
        s: 'ok',
        msg: 'Inquiry sent. We will review your details and reply shortly.',
      })
      setForm({ name: '', businessName: '', email: '', phone: '', message: '', website: '' })
    } catch (err) {
      setStatus({ s: 'err', msg: err.message })
    }
  }

  return (
    <section
      id="contact"
      className="fade-full relative flex items-center px-5 py-20 sm:px-8 md:px-16 md:py-24 lg:px-20"
    >
      <div className="pe mx-auto w-full max-w-6xl pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Clean Direct Channels */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p
                data-reveal
                className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300"
              >
                <span className="font-mono">07</span>
                <span className="h-px w-8 bg-cyan-300/45" />
                <span className="text-white/65">Contact</span>
              </p>

              <h2 className="text-[clamp(2rem,5.2vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                Let&apos;s discuss your <em className="serif text-cyan-300">next project.</em>
              </h2>

              <p data-reveal className="mt-3 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
                Tell us what your business needs and we&apos;ll reply with a clear next step.
              </p>
            </div>

            <div data-reveal className="space-y-3">
              {/* Email Card */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#080d1d]/80 p-4 backdrop-blur-xl">
                <div className="min-w-0">
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-white/45">
                    Email
                  </span>
                  <a
                    href={`mailto:${brand.email}`}
                    className="block truncate text-sm font-medium text-white hover:text-cyan-300"
                  >
                    {brand.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="shrink-0 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85 transition hover:border-cyan-300/50 hover:text-cyan-200"
                >
                  {copied ? '✓ Copied' : 'Copy'}
                </button>
              </div>

              {/* WhatsApp Card */}
              <a
                href={brand.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.08] p-4 backdrop-blur-xl transition hover:border-emerald-300/60 hover:bg-emerald-500/[0.14]"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-content-center rounded-xl bg-emerald-400/15 text-emerald-300">
                    <WhatsAppIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-medium uppercase tracking-wider text-emerald-300/80">
                      WhatsApp
                    </span>
                    <span className="text-sm font-semibold text-white">Chat With Us on WhatsApp</span>
                  </div>
                </div>
                <span className="text-sm text-emerald-300 transition-transform group-hover:translate-x-1">↗</span>
              </a>

              {/* Website & Hours */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-[#080d1d]/80 p-4 backdrop-blur-xl">
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-white/45">
                    Website
                  </span>
                  <a href={brand.website} target="_blank" rel="noreferrer" className="mt-1 block truncate text-sm font-medium text-cyan-300 hover:underline">
                    {brand.domain}
                  </a>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#080d1d]/80 p-4 backdrop-blur-xl">
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-white/45">
                    Local Time
                  </span>
                  <p className="mt-1 truncate text-sm font-medium text-white">{pktTime || 'PKT'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Clean Simple Inquiry Card */}
          <div data-reveal className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#070b18]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.6)] backdrop-blur-2xl sm:p-8">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
                aria-hidden="true"
              />

              {status.s === 'ok' ? (
                <div role="status" aria-live="polite" className="py-10 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-400/15 text-emerald-300">
                    ✓
                  </div>
                  <h3 className="text-xl font-bold text-white">Inquiry Received</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-white/70">{status.msg}</p>
                  <button
                    type="button"
                    onClick={() => setStatus({ s: 'idle', msg: '' })}
                    className="mt-5 rounded-full border border-white/20 bg-white/5 px-6 py-2.5 text-xs font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-200"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="mb-1.5 block text-xs font-medium text-white/75">
                        Full Name *
                      </label>
                      <input
                        id="c-name"
                        className={inputClass}
                        required
                        maxLength={80}
                        placeholder="Your name"
                        value={form.name}
                        onChange={set('name')}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-business" className="mb-1.5 block text-xs font-medium text-white/75">
                        Business Name
                      </label>
                      <input
                        id="c-business"
                        className={inputClass}
                        maxLength={100}
                        placeholder="Clinic, restaurant or company"
                        value={form.businessName}
                        onChange={set('businessName')}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block text-xs font-medium text-white/75">
                        Email *
                      </label>
                      <input
                        id="c-email"
                        className={inputClass}
                        required
                        type="email"
                        placeholder="you@business.com"
                        value={form.email}
                        onChange={set('email')}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="mb-1.5 block text-xs font-medium text-white/75">
                        WhatsApp / Phone <span className="text-white/40">(Optional)</span>
                      </label>
                      <input
                        id="c-phone"
                        className={inputClass}
                        maxLength={40}
                        placeholder="+92 300 0000000"
                        value={form.phone}
                        onChange={set('phone')}
                      />
                    </div>
                  </div>

                  {/* Business Type */}
                  <div>
                    <span className="mb-2 block text-xs font-medium text-white/75">Business Type</span>
                    <div className="flex flex-wrap gap-2">
                      {BUSINESS_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setBusinessType(type)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            businessType === type
                              ? 'border-cyan-300/70 bg-cyan-300/15 text-cyan-200'
                              : 'border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Service Required */}
                  <div>
                    <span className="mb-2 block text-xs font-medium text-white/75">Service Needed</span>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES_REQUIRED.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setService(item)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                            service === item
                              ? 'border-cyan-300/70 bg-cyan-300/15 text-cyan-200'
                              : 'border-white/10 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label htmlFor="c-message" className="mb-1.5 block text-xs font-medium text-white/75">
                      Project Details *
                    </label>
                    <textarea
                      id="c-message"
                      className={`${inputClass} min-h-[105px] resize-y`}
                      required
                      minLength={5}
                      maxLength={1600}
                      rows={3}
                      placeholder="Briefly tell us what you need..."
                      value={form.message}
                      onChange={set('message')}
                    />
                  </div>

                  <input
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    name="website"
                    value={form.website}
                    onChange={set('website')}
                    aria-hidden="true"
                  />

                  {status.s === 'err' && status.msg && (
                    <div role="alert" className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                      {status.msg}{' '}
                      <a href={`mailto:${brand.email}`} className="text-cyan-300 underline">
                        Email directly →
                      </a>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      disabled={status.s === 'busy'}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-6 py-3.5 text-sm font-bold text-[#05060f] shadow-[0_10px_30px_rgba(103,232,249,0.22)] transition-colors hover:bg-white disabled:opacity-55 sm:w-auto"
                    >
                      <span>{status.s === 'busy' ? 'Sending…' : 'Send Project Inquiry'}</span>
                      <span>→</span>
                    </button>

                    <a
                      href={brand.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-3.5 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-400/20 sm:w-auto"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>

                  <p className="text-[11px] text-white/45">
                    Your details are only used to respond to your inquiry.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
