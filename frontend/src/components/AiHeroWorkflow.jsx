import { useEffect, useRef, useState } from 'react'

const WORKFLOW_NODES = [
  {
    id: 'inquiry',
    step: '01',
    title: 'Customer Inquiry',
    meta: 'Website form · WhatsApp',
  },
  {
    id: 'assistant',
    step: '02',
    title: 'AI Assistant',
    meta: 'Grounded FAQ & intake',
  },
  {
    id: 'qualification',
    step: '03',
    title: 'Qualification',
    meta: 'Intent & service tagging',
  },
  {
    id: 'crm',
    step: '04',
    title: 'CRM Update',
    meta: 'Structured lead record',
  },
  {
    id: 'booking',
    step: '05',
    title: 'Appointment Booking',
    meta: 'Calendar slot & confirmation',
  },
  {
    id: 'handoff',
    step: '06',
    title: 'Human Notification',
    meta: 'Team alert & handoff',
  },
]

export default function AiHeroWorkflow() {
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting))
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!inView || typeof window === 'undefined') return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WORKFLOW_NODES.length)
    }, 1800)
    return () => window.clearInterval(timer)
  }, [inView])

  return (
    <div
      ref={containerRef}
      aria-label="Automated customer inquiry workflow diagram"
      className="w-full min-w-0 rounded-[16px] border border-line bg-[#0B1424] p-5 shadow-[0_24px_64px_rgba(0,0,0,0.28)] sm:p-6 [html[data-theme='light']_&]:bg-white [html[data-theme='light']_&]:shadow-[0_20px_54px_rgba(16,24,40,0.08)]"
    >
      {/* Diagram Header */}
      <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-text">
            Workflow Architecture
          </p>
          <p className="mt-0.5 text-[13px] text-secondary">
            Inquiry to human handoff pipeline
          </p>
        </div>
        <span className="text-[11.5px] font-medium tabular-nums text-secondary">
          Step {WORKFLOW_NODES[activeIndex].step} / 06
        </span>
      </div>

      {/* Lightweight Animated SVG Flow Connector (Row 1 -> Row 2) */}
      <div className="relative mt-5">
        {/* Desktop 2x3 Architecture with SVG directional connectors */}
        <svg
          viewBox="0 0 600 18"
          className="mb-3 hidden h-4 w-full sm:block"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="40"
            y1="9"
            x2="560"
            y2="9"
            stroke="currentColor"
            className="text-line-strong"
            strokeWidth="1.25"
          />
          <line
            x1="40"
            y1="9"
            x2="560"
            y2="9"
            stroke="#22D3EE"
            strokeWidth="1.75"
            className="workflow-flow-line"
          />
          <circle cx="40" cy="9" r="3" fill="#22D3EE" />
          <circle cx="300" cy="9" r="3" fill="#22D3EE" />
          <circle cx="560" cy="9" r="3" fill="#22D3EE" />
        </svg>

        <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WORKFLOW_NODES.map((node, idx) => {
            const isActive = idx === activeIndex
            const isPassed = idx < activeIndex
            return (
              <li
                key={node.id}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`relative rounded-[12px] border p-3.5 transition-[border-color,background-color] duration-300 ${isActive
                  ? 'border-brand bg-brand/10 [html[data-theme="light"]_&]:bg-brand/10'
                  : isPassed
                    ? 'border-line-strong bg-surface/65 [html[data-theme="light"]_&]:bg-offwhite'
                    : 'border-line bg-surface/35 [html[data-theme="light"]_&]:bg-offwhite/60'
                  }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-semibold tabular-nums tracking-[0.1em] ${isActive ? 'text-accent-text' : 'text-secondary'
                      }`}
                  >
                    {node.step}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full transition-colors duration-300 ${isActive
                      ? 'bg-brand'
                      : isPassed
                        ? 'bg-brand/45'
                        : 'bg-line-strong'
                      }`}
                  />
                </div>
                <p className="mt-2 font-display text-[14.5px] font-bold leading-snug tracking-[-0.015em] text-foreground">
                  {node.title}
                </p>
                <p className="mt-1 text-[12px] leading-snug text-secondary">{node.meta}</p>
              </li>
            )
          })}
        </ol>

        {/* Bottom Return / Human Loop Indicator */}
        <svg
          viewBox="0 0 600 22"
          className="mt-3 hidden h-5 w-full sm:block"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 4 V14 H560 V4"
            stroke="currentColor"
            className="text-line-strong"
            strokeWidth="1.2"
          />
          <path
            d="M40 14 H560"
            stroke="#22D3EE"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            className="workflow-flow-line"
          />
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5 text-[12px] text-secondary">
        <span>Deterministic routing · Guardrailed AI · Human override</span>
        <a
          href="#ai-use-cases"
          className="font-semibold text-accent-text transition-colors hover:text-foreground"
        >
          See industry use cases ↓
        </a>
      </div>
    </div>
  )
}
