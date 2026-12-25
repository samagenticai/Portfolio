import { useState } from 'react'

export default function FaqAccordion({
  items = [],
  eyebrow = 'FAQ',
  heading = 'Common questions.',
  description = 'Straightforward answers about how we scope, build, launch and support every project.',
  id = 'faq',
  tone = 'default',
}) {
  const [openIdx, setOpenIdx] = useState(0)

  const surfaceClass =
    tone === 'alt'
      ? "bg-[#0C1526] [html[data-theme='light']_&]:bg-offwhite"
      : "bg-canvas [html[data-theme='light']_&]:bg-white"

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`cv-auto relative border-t border-line px-4 py-12 sm:px-6 sm:py-20 md:py-24 lg:px-8 lg:py-28 ${surfaceClass}`}
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-2 sm:space-y-3.5 lg:sticky lg:top-28 lg:col-span-5">
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-text sm:text-[12.5px]">
              {eyebrow}
            </p>
            <h2
              id={`${id}-heading`}
              className="font-display text-[clamp(1.625rem,3.6vw,3.15rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground"
            >
              {heading}
            </h2>
            <p className="max-w-sm text-[15px] leading-[1.6] text-secondary sm:text-[clamp(1rem,1.2vw,1.1rem)] sm:leading-[1.65]">
              {description}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-line border-y border-line">
              {items.map((item, idx) => {
                const isOpen = openIdx === idx
                const panelId = `${id}-panel-${idx}`
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group flex min-h-[54px] w-full items-center justify-between gap-4 py-3.5 text-left sm:gap-6 sm:py-5"
                    >
                      <span
                        className={`font-display text-[15.5px] font-bold leading-snug tracking-[-0.015em] transition-colors duration-200 sm:text-[19px] ${
                          isOpen
                            ? 'text-foreground'
                            : 'text-foreground/90 group-hover:text-accent-text'
                        }`}
                      >
                        {item.q}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`shrink-0 transition-colors duration-200 ${
                          isOpen ? 'text-accent-text' : 'text-secondary group-hover:text-foreground'
                        }`}
                      >
                        {isOpen ? (
                          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                            <path d="M3 8h10" />
                          </svg>
                        ) : (
                          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                            <path d="M8 3v10M3 8h10" />
                          </svg>
                        )}
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-6 pr-8 text-[15px] leading-[1.68] text-secondary">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
