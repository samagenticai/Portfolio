import { useState } from 'react'
import { brand } from '../data.js'
import { hasRemoteContactApi, sendMessage } from '../api.js'

const BUSINESS_TYPES = [
  { value: 'Clinic / Healthcare', short: 'Clinic' },
  { value: 'Restaurant / Café', short: 'Restaurant' },
  { value: 'Small / Medium Business', short: 'Business' },
  { value: 'Other', short: 'Other' },
]

const SERVICES_REQUIRED = [
  { value: 'Website Development', short: 'Website Dev' },
  { value: 'Graphic Design & Branding', short: 'Design & Brand' },
  { value: 'Digital Marketing & SEO', short: 'SEO & Marketing' },
  { value: 'Social Media Management', short: 'Social Media' },
  { value: 'Website Care & Support', short: 'Site Care' },
  { value: 'Business Digital Support', short: 'Digital Support' },
]

const SERVICE_BLUEPRINTS = {
  'Website Development': {
    timeline: '7 to 14 days',
    points: ['Fast, mobile-ready modern design', 'Lead forms, WhatsApp & SEO setup'],
  },
  'Graphic Design & Branding': {
    timeline: '3 to 6 days',
    points: ['Cohesive brand visuals, menus & flyers', 'Ready-to-post social & print files'],
  },
  'Digital Marketing & SEO': {
    timeline: 'Ongoing growth',
    points: ['On-page & local Google search visibility', 'Clear monthly performance updates'],
  },
  'Social Media Management': {
    timeline: 'Monthly plan',
    points: ['Consistent branded posts & captions', 'Planned calendar & active page support'],
  },
  'Website Care & Support': {
    timeline: '24 to 48 hrs',
    points: ['Speed tuning, backups & quick fixes', 'Regular content & layout updates'],
  },
  'Business Digital Support': {
    timeline: 'Flexible support',
    points: ['Web, design & marketing in one place', 'One direct contact for ongoing needs'],
  },
}

const NEXT_STEPS = [
  { num: '01', title: 'Quick Review', desc: 'We review your brief within a few hours.' },
  { num: '02', title: 'Clear Plan & Quote', desc: 'You get exact scope, timeline & pricing.' },
  { num: '03', title: 'Build & Launch', desc: 'Fast progress updates until launch day.' },
]

/* 16px on mobile prevents iOS Safari auto-zoom on input focus; 14px on sm+ */
const inputClass =
  'w-full rounded-xl border border-white/[0.09] bg-[#040712]/75 px-3.5 py-3 text-base text-white outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-white/30 hover:border-white/20 focus:border-cyan-300/70 focus:bg-[#060b1c] focus:shadow-[0_0_0_3px_rgba(103,232,249,0.12)] sm:py-2.5 sm:text-[14px]'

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

function ArrowUpRight({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
    </svg>
  )
}

function buildDirectLinks({ name, businessName, email, phone, businessType, service, message }) {
  const lines = [
    'Hello Syed Ahmad Digital Solutions,',
    name.trim() ? `Name: ${name.trim()}` : null,
    businessName.trim() ? `Business: ${businessName.trim()}` : null,
    `Business Type: ${businessType}`,
    `Service Needed: ${service}`,
    email.trim() ? `Email: ${email.trim()}` : null,
    phone.trim() ? `Phone: ${phone.trim()}` : null,
    message.trim() ? `Project Details: ${message.trim()}` : null,
  ].filter(Boolean)

  const body = lines.join('\n')
  const subject = `Project Inquiry: ${service}${businessName.trim() ? ` (${businessName.trim()})` : ''}`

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
  const [businessType, setBusinessType] = useState('Clinic / Healthcare')
  const [service, setService] = useState('Website Development')
  const [lastPresetTs, setLastPresetTs] = useState(null)
  const [status, setStatus] = useState({ s: 'idle', msg: '', links: null })

  if (inquiryPreset && inquiryPreset._ts && inquiryPreset._ts !== lastPresetTs) {
    setLastPresetTs(inquiryPreset._ts)
    if (inquiryPreset.service && SERVICES_REQUIRED.some((item) => item.value === inquiryPreset.service)) {
      setService(inquiryPreset.service)
    }
    if (inquiryPreset.businessType && BUSINESS_TYPES.some((item) => item.value === inquiryPreset.businessType)) {
      setBusinessType(inquiryPreset.businessType)
    }
    if (status.s === 'ok') {
      setStatus({ s: 'idle', msg: '', links: null })
    }
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const activeBusinessLabel = BUSINESS_TYPES.find((item) => item.value === businessType)?.short || businessType
  const activeServiceLabel = SERVICES_REQUIRED.find((item) => item.value === service)?.short || service
  const blueprint = SERVICE_BLUEPRINTS[service] || SERVICE_BLUEPRINTS['Website Development']

  const completedSteps =
    1 +
    (form.name.trim() ? 1 : 0) +
    (form.email.trim() ? 1 : 0) +
    (form.message.trim().length >= 5 ? 1 : 0)
  const progressPct = Math.round((completedSteps / 4) * 100)

  const hasDraftInput = Boolean(form.name.trim() || form.businessName.trim() || form.message.trim())
  const quickWhatsappHref = hasDraftInput
    ? buildDirectLinks({ ...form, businessType, service }).whatsappUrl
    : brand.whatsappHref

  const submit = async (e) => {
    e.preventDefault()
    const links = buildDirectLinks({ ...form, businessType, service })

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
        links,
      })
      setForm({ name: '', businessName: '', email: '', phone: '', message: '', website: '' })
    } catch (err) {
      setStatus({ s: 'err', msg: err.message, links })
    }
  }

  return (
    <section
      id="contact"
      className="fade-full relative flex items-center overflow-x-clip px-3 py-12 sm:px-8 sm:py-16 md:px-14 md:py-24 lg:px-20"
    >
      <div className="pe mx-auto w-full min-w-0 max-w-6xl pb-[env(safe-area-inset-bottom)]">
        {/* Unified Modern Studio Split Shell */}
        <div
          data-reveal
          className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#070b18]/88 shadow-[0_28px_90px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:rounded-[28px]"
        >
          {/* Top hairline light accent */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/65 to-transparent"
            aria-hidden="true"
          />
          {/* Subtle ambient radial studio glow (inset-0 so zero negative overflow bounds) */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(280px circle at 0% 0%, rgba(34,211,238,0.09), transparent 70%), radial-gradient(280px circle at 100% 100%, rgba(52,211,153,0.08), transparent 70%)',
            }}
            aria-hidden="true"
          />

          {/* Smart responsive grid:
              - Mobile: Intro + Channels -> Form -> Live Scope & Roadmap
              - Desktop (lg+): Left Column (Intro + Channels + Live Scope) | Right Column (Form) */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
            {/* BLOCK 1: Intro + Direct WhatsApp & Email Channels */}
            <div className="min-w-0 bg-gradient-to-b from-white/[0.025] to-transparent p-4 sm:p-7 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:p-9 lg:pb-5">
              <p className="mb-2.5 inline-flex items-center gap-2 text-xs font-medium text-white/55 sm:mb-3">
                <span className="font-semibold tabular-nums text-cyan-300/90">07</span>
                <span className="text-white/25">/</span>
                <span>Contact</span>
              </p>

              <h2 className="text-[1.6rem] font-semibold leading-[1.14] tracking-[-0.028em] text-white sm:text-[2rem] lg:text-[2.4rem]">
                Let&apos;s discuss your <span className="text-white/55">next project.</span>
              </h2>

              <p className="mt-2.5 max-w-sm text-[14px] leading-[1.6] text-white/65 sm:text-[14.5px]">
                Share what your business needs and we&apos;ll reply with a clear scope and next step.
              </p>

              {/* Direct Contact Buttons: Only WhatsApp & Email labels shown */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3">
                <a
                  href={brand.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Contact on WhatsApp"
                  className="group flex min-h-[48px] min-w-0 items-center justify-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/[0.07] px-3 py-2.5 transition-[border-color,background-color,transform] duration-200 active:scale-[0.98] hover:-translate-y-0.5 hover:border-emerald-300/60 hover:bg-emerald-500/[0.14] min-[400px]:justify-between sm:rounded-2xl sm:px-3.5 sm:py-3"
                >
                  <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                    <span className="grid h-8 w-8 shrink-0 place-content-center rounded-lg bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/25 sm:h-9 sm:w-9 sm:rounded-xl">
                      <WhatsAppIcon className="h-4 w-4 sm:h-[17px] sm:w-[17px]" />
                    </span>
                    <span className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-white sm:text-[14px]">
                      WhatsApp
                    </span>
                  </div>
                  <span className="hidden shrink-0 text-emerald-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 min-[400px]:inline-flex">
                    <ArrowUpRight />
                  </span>
                </a>

                <a
                  href={`mailto:${brand.email}`}
                  aria-label="Contact via Email"
                  className="group flex min-h-[48px] min-w-0 items-center justify-center gap-2 rounded-xl border border-cyan-300/20 bg-cyan-400/[0.06] px-3 py-2.5 transition-[border-color,background-color,transform] duration-200 active:scale-[0.98] hover:-translate-y-0.5 hover:border-cyan-300/55 hover:bg-cyan-400/[0.13] min-[400px]:justify-between sm:rounded-2xl sm:px-3.5 sm:py-3"
                >
                  <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                    <span className="grid h-8 w-8 shrink-0 place-content-center rounded-lg bg-cyan-300/12 text-cyan-300 ring-1 ring-cyan-300/20 sm:h-9 sm:w-9 sm:rounded-xl">
                      <MailIcon className="h-4 w-4 sm:h-[17px] sm:w-[17px]" />
                    </span>
                    <span className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-white sm:text-[14px]">
                      Email
                    </span>
                  </div>
                  <span className="hidden shrink-0 text-cyan-200 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 min-[400px]:inline-flex">
                    <ArrowUpRight />
                  </span>
                </a>
              </div>
            </div>

            {/* BLOCK 2: Modern Streamlined Project Inquiry Form */}
            <div className="min-w-0 border-t border-white/[0.08] p-4 sm:p-7 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:border-t-0 lg:border-l lg:border-white/[0.08] lg:p-9">
              {status.s === 'ok' ? (
                <div role="status" aria-live="polite" className="flex h-full flex-col items-center justify-center py-8 text-center sm:py-10">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-400/15 text-lg font-semibold text-emerald-300">
                    ✓
                  </div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-white">
                    Inquiry Ready
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-white/65">
                    {status.msg}
                  </p>

                  {status.links && (
                    <div className="mt-6 flex w-full flex-col items-center justify-center gap-2.5 sm:w-auto sm:flex-row sm:gap-3">
                      <a
                        href={status.links.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-[#05060f] transition-colors hover:bg-emerald-300 sm:w-auto sm:text-xs"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={status.links.mailtoUrl}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-cyan-300/35 bg-cyan-300/10 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-300/20 sm:w-auto sm:text-xs"
                      >
                        <MailIcon className="h-4 w-4" />
                        <span>Email</span>
                      </a>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setStatus({ s: 'idle', msg: '', links: null })}
                    className="mt-5 min-h-[40px] px-3 text-xs font-medium text-white/55 transition-colors hover:text-white"
                  >
                    Start another brief →
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4 sm:space-y-5">
                  {/* Compact Form Header */}
                  <div className="border-b border-white/[0.07] pb-3.5 sm:pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-white">
                          Project Brief
                        </h3>
                        <p className="text-xs text-white/50">Quick details to get started</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/25 bg-cyan-300/[0.08] px-3 py-1 text-[11px] font-medium text-cyan-200">
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                        {activeServiceLabel}
                      </span>
                    </div>

                    {/* Compact Mobile-Only Live Progress & Timeline Strip */}
                    <div className="mt-3.5 lg:hidden">
                      <div className="flex items-center justify-between gap-2 text-[11.5px]">
                        <span className="text-white/60">
                          Est. timeline: <span className="font-medium text-cyan-200">{blueprint.timeline}</span>
                        </span>
                        <span
                          className={`font-medium tabular-nums ${
                            completedSteps === 4 ? 'text-emerald-300' : 'text-white/55'
                          }`}
                        >
                          {completedSteps === 4 ? 'Ready to send' : `${progressPct}% filled`}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 transition-[width] duration-300 ease-out"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Business Type Segmented Control */}
                  <div>
                    <span className="mb-2 block text-[12px] font-medium text-white/65 sm:text-[11.5px]">
                      Business Type
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/[0.08] bg-[#040712]/70 p-1 sm:grid-cols-4 sm:gap-1">
                      {BUSINESS_TYPES.map((item) => {
                        const active = businessType === item.value
                        return (
                          <button
                            key={item.value}
                            type="button"
                            onClick={() => setBusinessType(item.value)}
                            className={`min-h-[40px] rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-200 sm:min-h-0 ${
                              active
                                ? 'bg-white font-semibold text-[#05060f] shadow-sm'
                                : 'text-white/60 hover:bg-white/[0.04] hover:text-white'
                            }`}
                          >
                            {item.short}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Service Needed Grid */}
                  <div>
                    <span className="mb-2 block text-[12px] font-medium text-white/65 sm:text-[11.5px]">
                      Service Needed
                    </span>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {SERVICES_REQUIRED.map((item) => {
                        const active = service === item.value
                        return (
                          <button
                            key={item.value}
                            type="button"
                            onClick={() => setService(item.value)}
                            className={`flex min-h-[42px] items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-[12px] font-medium leading-tight transition-colors duration-200 sm:min-h-0 sm:px-3 ${
                              active
                                ? 'border-cyan-300/60 bg-cyan-300/[0.12] text-cyan-100'
                                : 'border-white/[0.08] bg-white/[0.02] text-white/65 hover:border-white/20 hover:text-white'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                                active ? 'bg-cyan-300' : 'bg-white/25'
                              }`}
                            />
                            <span className="min-w-0 break-words">{item.short}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Contact Inputs */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="mb-1.5 block text-[12px] font-medium text-white/65 sm:text-[11.5px]">
                        Full Name <span className="text-cyan-300">*</span>
                      </label>
                      <input
                        id="c-name"
                        className={inputClass}
                        required
                        autoComplete="name"
                        maxLength={80}
                        placeholder="Your name"
                        value={form.name}
                        onChange={set('name')}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-business" className="mb-1.5 block text-[12px] font-medium text-white/65 sm:text-[11.5px]">
                        Business Name
                      </label>
                      <input
                        id="c-business"
                        className={inputClass}
                        autoComplete="organization"
                        maxLength={100}
                        placeholder="Clinic, restaurant or brand"
                        value={form.businessName}
                        onChange={set('businessName')}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block text-[12px] font-medium text-white/65 sm:text-[11.5px]">
                        Email <span className="text-cyan-300">*</span>
                      </label>
                      <input
                        id="c-email"
                        className={inputClass}
                        required
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="you@domain.com"
                        value={form.email}
                        onChange={set('email')}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="mb-1.5 block text-[12px] font-medium text-white/65 sm:text-[11.5px]">
                        WhatsApp / Phone <span className="text-white/35">(Optional)</span>
                      </label>
                      <input
                        id="c-phone"
                        className={inputClass}
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={40}
                        placeholder="Your WhatsApp or phone"
                        value={form.phone}
                        onChange={set('phone')}
                      />
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label htmlFor="c-message" className="text-[12px] font-medium text-white/65 sm:text-[11.5px]">
                        Project Details <span className="text-cyan-300">*</span>
                      </label>
                      <span className="text-[11px] tabular-nums text-white/35">
                        {form.message.length}/1600
                      </span>
                    </div>
                    <textarea
                      id="c-message"
                      className={`${inputClass} min-h-[96px] resize-y sm:min-h-[92px]`}
                      required
                      minLength={5}
                      maxLength={1600}
                      rows={3}
                      placeholder="Briefly describe your goals, pages or timeline..."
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
                      <a
                        href={status.links?.mailtoUrl || `mailto:${brand.email}`}
                        className="font-medium text-cyan-300 underline"
                      >
                        Send via Email →
                      </a>
                    </div>
                  )}

                  {/* Submit Action Bar */}
                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                      <button
                        type="submit"
                        disabled={status.s === 'busy'}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-300 to-teal-300 px-6 py-3 text-sm font-semibold text-[#05060f] shadow-[0_10px_28px_rgba(103,232,249,0.22)] transition-[filter,box-shadow] duration-200 active:scale-[0.99] hover:brightness-110 hover:shadow-[0_12px_34px_rgba(103,232,249,0.34)] disabled:opacity-55 sm:min-h-0 sm:w-auto"
                      >
                        <span>{status.s === 'busy' ? 'Sending…' : 'Send Project Inquiry'}</span>
                        <span>→</span>
                      </button>

                      <a
                        href={quickWhatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/[0.08] px-4 py-3 text-sm font-medium text-emerald-200 transition-colors active:scale-[0.99] hover:border-emerald-300/55 hover:bg-emerald-400/[0.16] sm:min-h-0 sm:w-auto"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    <p className="text-center text-[11.5px] text-white/40 sm:text-right">
                      Reply within 24 hours.
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* BLOCK 3: Unique Live-Reactive Scope Blueprint & 3-Step Roadmap
                - On Desktop (lg+): sits cleanly in lower-left filling the left column
                - On Mobile (<lg): sits cleanly below the form so visitors reach inputs first */}
            <div className="min-w-0 border-t border-white/[0.08] p-4 sm:p-7 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:flex lg:flex-col lg:justify-end lg:border-t-0 lg:px-9 lg:pt-2 lg:pb-9">
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#040712]/70 p-4 sm:p-5">
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/45 to-transparent"
                  aria-hidden="true"
                />

                {/* Blueprint Header & Live Readiness Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    <span className="text-xs font-semibold tracking-[-0.01em] text-white">
                      Live Scope Preview
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium tabular-nums transition-colors ${
                      completedSteps === 4
                        ? 'bg-emerald-400/15 text-emerald-300'
                        : 'bg-white/[0.06] text-white/60'
                    }`}
                  >
                    {completedSteps === 4 ? 'Ready to send' : `${progressPct}% filled`}
                  </span>
                </div>

                {/* Animated Fill Progress Track */}
                <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 transition-[width] duration-300 ease-out"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                {/* Live Dynamic Selection Summary */}
                <div
                  key={`${businessType}-${service}`}
                  className="hero-fade mt-3.5 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="min-w-0 text-[13px] font-semibold text-white">
                      {form.businessName.trim() || activeBusinessLabel}{' '}
                      <span className="text-white/35">·</span>{' '}
                      <span className="text-cyan-300">{activeServiceLabel}</span>
                    </span>
                    <span className="shrink-0 rounded-md bg-cyan-300/10 px-2 py-0.5 text-[11px] font-medium text-cyan-200">
                      {blueprint.timeline}
                    </span>
                  </div>

                  <ul className="mt-2.5 space-y-1.5">
                    {blueprint.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-[12.5px] leading-snug text-white/70">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Interactive Mini Roadmap: What happens next */}
                <div className="mt-4 border-t border-white/[0.07] pt-4">
                  <p className="mb-3 text-[11.5px] font-medium text-white/50">
                    What happens after you send
                  </p>
                  <ol className="relative space-y-3 pl-1">
                    <span
                      className="pointer-events-none absolute top-2 bottom-2 left-[13px] w-px bg-gradient-to-b from-cyan-300/45 via-white/15 to-emerald-300/35"
                      aria-hidden="true"
                    />
                    {NEXT_STEPS.map((step) => (
                      <li key={step.num} className="relative flex items-start gap-3">
                        <span className="relative z-10 grid h-5 w-5 shrink-0 place-content-center rounded-full border border-cyan-300/35 bg-[#070b18] text-[10px] font-semibold tabular-nums text-cyan-200">
                          {step.num}
                        </span>
                        <div className="min-w-0 leading-snug">
                          <span className="block text-[12.5px] font-semibold text-white/90">
                            {step.title}
                          </span>
                          <span className="block text-[12px] text-white/55">
                            {step.desc}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
