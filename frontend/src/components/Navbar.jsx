import { useEffect, useRef } from 'react'
import { brand } from '../data.js'

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'portfolio', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'industries', label: 'Industries' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

function DiagonalArrow({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  )
}

function ThemeIcon({ theme }) {
  if (theme === 'dark') {
    return (
      <svg
        className="h-[18px] w-[18px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    )
  }

  return (
    <svg
      className="h-[18px] w-[18px]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

export default function Navbar({
  active,
  scrolled,
  menu,
  setMenu,
  theme,
  toggleTheme,
  onNavigate,
}) {
  const triggerRef = useRef(null)
  const overlayRef = useRef(null)
  const wasOpenRef = useRef(false)

  // Keyboard focus management & focus trap for mobile full-screen menu
  useEffect(() => {
    if (menu) {
      wasOpenRef.current = true
      const overlay = overlayRef.current
      const focusables = overlay?.querySelectorAll('a[href], button:not([disabled])')
      const first = focusables?.[0]
      const last = focusables?.[focusables.length - 1]
      first?.focus()

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          setMenu(false)
          return
        }
        if (e.key === 'Tab' && focusables && focusables.length > 0) {
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault()
            last?.focus()
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault()
            first?.focus()
          }
        }
      }

      window.addEventListener('keydown', handleKeyDown)
      return () => window.removeEventListener('keydown', handleKeyDown)
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false
      triggerRef.current?.focus()
    }
    return undefined
  }, [menu, setMenu])

  const isElevated = scrolled || menu

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          isElevated
            ? 'border-b border-line bg-canvas/90 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-[68px] w-full max-w-7xl items-center justify-between px-4 sm:px-6 md:h-[80px] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8"
        >
          {/* Left: Brand Identity */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => onNavigate('hero')}
              className="group inline-flex items-center gap-3 text-left focus-visible:rounded-md"
              aria-label={`${brand.name} — Back to top`}
            >
              <img
                src={brand.logo}
                alt={brand.name}
                width="36"
                height="36"
                className="h-9 w-9 shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              />
              <span className="leading-tight">
                <span className="block font-display text-[14.5px] font-bold tracking-[-0.02em] text-foreground sm:text-[15.5px]">
                  {brand.shortName}
                </span>
                <span className="block text-[9.5px] font-medium uppercase tracking-[0.14em] text-secondary sm:text-[10px]">
                  Digital Solutions
                </span>
              </span>
            </button>
          </div>

          {/* Center: Clean Editorial Navigation Links */}
          <ul className="hidden items-center justify-center gap-7 lg:flex xl:gap-9">
            {NAV_LINKS.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1.5 text-[14px] tracking-[-0.005em] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:transition-transform after:duration-200 after:content-[''] ${
                      isActive
                        ? 'font-medium text-foreground after:scale-x-100 after:bg-brand'
                        : 'font-normal text-secondary hover:text-foreground after:scale-x-0 after:bg-foreground/50 hover:after:scale-x-100'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Right: Theme Toggle, Primary CTA & Mobile Trigger */}
          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="grid h-10 w-10 place-content-center rounded-[9px] text-secondary transition-colors duration-200 hover:bg-surface hover:text-foreground"
            >
              <ThemeIcon theme={theme} />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group hidden h-10 items-center gap-1.5 rounded-[9px] bg-brand px-4 text-[13.5px] font-semibold tracking-[-0.005em] text-navy transition-colors duration-200 hover:bg-[#47DEF2] sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <DiagonalArrow className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenu((v) => !v)}
              aria-expanded={menu}
              aria-controls="mobile-nav-overlay"
              aria-label={menu ? 'Close navigation menu' : 'Open navigation menu'}
              className="grid h-10 w-10 place-content-center rounded-[9px] text-foreground transition-colors duration-200 hover:bg-surface lg:hidden"
            >
              <span className="flex w-[18px] flex-col gap-[5px]">
                <span
                  className={`h-[1.5px] w-full bg-current transition-transform duration-200 ${
                    menu ? 'translate-y-[3.25px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`h-[1.5px] w-full bg-current transition-transform duration-200 ${
                    menu ? '-translate-y-[3.25px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Mobile Navigation Experience */}
      <div
        id="mobile-nav-overlay"
        ref={overlayRef}
        role={menu ? 'dialog' : undefined}
        aria-modal={menu ? 'true' : undefined}
        aria-label="Mobile navigation"
        aria-hidden={!menu}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-canvas transition-opacity duration-300 lg:hidden ${
          menu ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        style={{
          paddingTop: 'max(5.5rem, calc(env(safe-area-inset-top) + 4.75rem))',
          paddingBottom: 'max(1.75rem, env(safe-area-inset-bottom))',
        }}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6 sm:px-8">
          <nav aria-label="Mobile navigation links" className="pt-4">
            <ul className="divide-y divide-line border-y border-line">
              {NAV_LINKS.map((item, idx) => {
                const isActive = active === item.id
                return (
                  <li
                    key={item.id}
                    style={{ transitionDelay: menu ? `${60 + idx * 35}ms` : '0ms' }}
                    className={`transition-[opacity,transform] duration-300 ${
                      menu ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                    }`}
                  >
                    <button
                      type="button"
                      tabIndex={menu ? 0 : -1}
                      onClick={() => onNavigate(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className="group flex w-full items-baseline justify-between py-4 text-left"
                    >
                      <span
                        className={`font-display text-[clamp(1.65rem,6vw,2.25rem)] font-bold tracking-[-0.03em] transition-colors ${
                          isActive
                            ? 'text-accent-text'
                            : 'text-foreground group-hover:text-accent-text'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="text-xs font-medium tabular-nums text-secondary">
                        0{idx + 1}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Prominent Mobile Contact Actions */}
          <div
            className={`space-y-4 pt-8 transition-opacity duration-300 ${
              menu ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                tabIndex={menu ? 0 : -1}
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[10px] bg-brand px-5 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
              >
                <span>Let&apos;s Talk</span>
                <DiagonalArrow className="h-4 w-4" />
              </button>

              <a
                href={brand.whatsappHref}
                target="_blank"
                rel="noreferrer"
                tabIndex={menu ? 0 : -1}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:bg-surface"
              >
                <span>WhatsApp</span>
                <DiagonalArrow className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-secondary">
              <span>{brand.workingHours}</span>
              <span>{brand.location}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
