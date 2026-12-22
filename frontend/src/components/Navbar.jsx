import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  aboutMenuLinks,
  brand,
  navigationLinks,
  serviceMenuCategories,
} from '../data.js'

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

function ChevronIcon({ open = false, className = 'h-3.5 w-3.5' }) {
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

export default function Navbar({ scrolled, menu, setMenu, theme, toggleTheme }) {
  const headerRef = useRef(null)
  const triggerRef = useRef(null)
  const overlayRef = useRef(null)
  const closeTimerRef = useRef(null)
  const hoverOpenedAtRef = useRef(0)
  const wasOpenRef = useRef(false)
  const { pathname } = useLocation()

  // Desktop dropdown state: null | 'services' | 'about'
  const [openDropdown, setOpenDropdown] = useState(null)
  // Mobile expandable sections
  const [mobileGroup, setMobileGroup] = useState(null) // null | 'services' | 'about'
  const [mobileCategory, setMobileCategory] = useState('development')

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  const openMenu = (name, viaHover = false) => {
    clearCloseTimer()
    setOpenDropdown((curr) => {
      if (viaHover && curr !== name) {
        hoverOpenedAtRef.current = Date.now()
      }
      return name
    })
  }

  const toggleMenuOnClick = (name) => {
    clearCloseTimer()
    setOpenDropdown((curr) => {
      if (curr === name && Date.now() - hoverOpenedAtRef.current < 450) {
        return name
      }
      return curr === name ? null : name
    })
  }

  const scheduleClose = () => {
    clearCloseTimer()
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null)
    }, 140)
  }

  // Close all menus automatically on route change
  useEffect(() => {
    setMenu(false)
    const id = setTimeout(() => {
      setOpenDropdown(null)
      setMobileGroup(null)
    }, 0)
    return () => clearTimeout(id)
  }, [pathname, setMenu])

  // Close desktop dropdown on outside click or Escape key
  useEffect(() => {
    if (!openDropdown) return undefined

    const handlePointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenDropdown(null)
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [openDropdown])

  // Clean up hover timer on unmount
  useEffect(() => () => clearCloseTimer(), [])

  // Keyboard focus management & focus trap for mobile full-screen menu
  useEffect(() => {
    if (menu) {
      wasOpenRef.current = true
      const overlay = overlayRef.current
      const focusables = overlay?.querySelectorAll('a[href], button:not([disabled])')
      const first = focusables?.[0]
      first?.focus()

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          setMenu(false)
          return
        }
        if (e.key === 'Tab') {
          const currentFocusables = overlay?.querySelectorAll('a[href], button:not([disabled])')
          if (!currentFocusables || currentFocusables.length === 0) return
          const firstEl = currentFocusables[0]
          const lastEl = currentFocusables[currentFocusables.length - 1]
          if (e.shiftKey && document.activeElement === firstEl) {
            e.preventDefault()
            lastEl?.focus()
          } else if (!e.shiftKey && document.activeElement === lastEl) {
            e.preventDefault()
            firstEl?.focus()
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

  const isServicesActive = pathname.startsWith('/services')
  const isAboutActive =
    pathname === '/about' ||
    pathname === '/team' ||
    pathname.startsWith('/blog') ||
    pathname === '/contact'

  const isElevated = scrolled || menu || Boolean(openDropdown) || pathname !== '/'

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={scheduleClose}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          isElevated
            ? 'border-b border-line bg-canvas/95 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-[68px] w-full max-w-7xl items-center justify-between px-5 sm:px-6 md:h-[80px] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8"
        >
          {/* Left: Brand Identity — Existing SA Logo + Syed Ahmad DIGITAL */}
          <div className="flex items-center justify-start">
            <Link
              to="/"
              onClick={() => setOpenDropdown(null)}
              className="group inline-flex items-center gap-2.5 text-left focus-visible:rounded-md sm:gap-3"
              aria-label={`${brand.name} — Home`}
            >
              <img
                src={brand.logo}
                alt={brand.name}
                width="36"
                height="36"
                className="h-8 w-8 shrink-0 object-contain transition-transform duration-200 group-hover:scale-[1.03] sm:h-9 sm:w-9"
              />
              <span className="leading-tight">
                <span className="block font-display text-[14.5px] font-bold tracking-[-0.02em] text-foreground sm:text-[15.5px]">
                  {brand.shortName}
                </span>
                <span className="block text-[9.5px] font-semibold uppercase tracking-[0.2em] text-accent-text sm:text-[10px]">
                  {brand.subtitle}
                </span>
              </span>
            </Link>
          </div>

          {/* Center: Clean Desktop Navigation Links with Services & About Dropdowns */}
          <ul className="hidden items-center justify-center gap-6 lg:flex xl:gap-7">
            {navigationLinks.map((item) => {
              if (item.dropdown === 'services') {
                const active = isServicesActive || openDropdown === 'services'
                return (
                  <li
                    key={item.to}
                    onMouseEnter={() => openMenu('services', true)}
                    className="relative"
                  >
                    <button
                      type="button"
                      aria-expanded={openDropdown === 'services'}
                      aria-controls="desktop-services-menu"
                      onClick={() => toggleMenuOnClick('services')}
                      className={`relative inline-flex items-center gap-1 whitespace-nowrap py-1.5 text-[13.5px] tracking-[-0.005em] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:transition-transform after:duration-200 after:content-[''] xl:text-[14px] ${
                        active
                          ? 'font-medium text-foreground after:scale-x-100 after:bg-brand'
                          : 'font-normal text-secondary hover:text-foreground after:scale-x-0 after:bg-foreground/50 hover:after:scale-x-100'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronIcon open={openDropdown === 'services'} className="h-3.5 w-3.5 opacity-75" />
                    </button>
                  </li>
                )
              }

              if (item.dropdown === 'about') {
                const active = isAboutActive || openDropdown === 'about'
                return (
                  <li
                    key={item.to}
                    onMouseEnter={() => openMenu('about', true)}
                    className="relative"
                  >
                    <button
                      type="button"
                      aria-expanded={openDropdown === 'about'}
                      aria-controls="desktop-about-menu"
                      onClick={() => toggleMenuOnClick('about')}
                      className={`relative inline-flex items-center gap-1 whitespace-nowrap py-1.5 text-[13.5px] tracking-[-0.005em] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:transition-transform after:duration-200 after:content-[''] xl:text-[14px] ${
                        active
                          ? 'font-medium text-foreground after:scale-x-100 after:bg-brand'
                          : 'font-normal text-secondary hover:text-foreground after:scale-x-0 after:bg-foreground/50 hover:after:scale-x-100'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronIcon open={openDropdown === 'about'} className="h-3.5 w-3.5 opacity-75" />
                    </button>

                    {/* About Dropdown Panel (pt-4 acts as seamless hover bridge) */}
                    <div
                      id="desktop-about-menu"
                      role="region"
                      aria-label="About menu"
                      onMouseEnter={() => openMenu('about')}
                      className={`absolute left-1/2 top-full z-50 w-[280px] -translate-x-1/2 pt-4 transition-[opacity,transform] duration-200 ${
                        openDropdown === 'about'
                          ? 'pointer-events-auto visible translate-y-0 opacity-100'
                          : 'pointer-events-none invisible -translate-y-1.5 opacity-0'
                      }`}
                    >
                      <div className="rounded-[12px] border border-line bg-canvas p-2 shadow-[0_24px_56px_rgba(0,0,0,0.34)] [html[data-theme='light']_&]:bg-white [html[data-theme='light']_&]:shadow-[0_18px_44px_rgba(16,24,40,0.10)]">
                        <ul className="space-y-0.5">
                          {aboutMenuLinks.map((sub) => (
                            <li key={sub.to}>
                              <Link
                                to={sub.to}
                                tabIndex={openDropdown === 'about' ? 0 : -1}
                                onClick={() => setOpenDropdown(null)}
                                className="group block rounded-[8px] px-3.5 py-2.5 transition-colors duration-150 hover:bg-surface [html[data-theme='light']_&]:hover:bg-offwhite"
                              >
                                <span className="block text-[13.5px] font-semibold text-foreground transition-colors group-hover:text-accent-text">
                                  {sub.label}
                                </span>
                                <span className="mt-0.5 block text-[12px] leading-snug text-secondary">
                                  {sub.description}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                )
              }

              return (
                <li key={item.to} onMouseEnter={() => setOpenDropdown(null)}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setOpenDropdown(null)}
                    className={({ isActive }) =>
                      `relative whitespace-nowrap py-1.5 text-[13.5px] tracking-[-0.005em] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left after:transition-transform after:duration-200 after:content-[''] xl:text-[14px] ${
                        isActive
                          ? 'font-medium text-foreground after:scale-x-100 after:bg-brand'
                          : 'font-normal text-secondary hover:text-foreground after:scale-x-0 after:bg-foreground/50 hover:after:scale-x-100'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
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

            <Link
              to="/contact"
              onClick={() => setOpenDropdown(null)}
              className="group hidden h-10 items-center gap-1.5 whitespace-nowrap rounded-[9px] bg-brand px-4 text-[13.5px] font-semibold tracking-[-0.005em] text-navy transition-colors duration-200 hover:bg-[#47DEF2] sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <DiagonalArrow className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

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

        {/* Desktop Services Mega-Dropdown (Aligned to max-w-7xl Grid) */}
        <div
          id="desktop-services-menu"
          role="region"
          aria-label="Services directory"
          onMouseEnter={() => openMenu('services')}
          className={`absolute inset-x-0 top-full hidden border-b border-t border-line bg-canvas shadow-[0_28px_64px_rgba(0,0,0,0.42)] transition-[opacity,transform] duration-200 lg:block [html[data-theme='light']_&]:bg-white [html[data-theme='light']_&]:shadow-[0_22px_52px_rgba(16,24,40,0.12)] ${
            openDropdown === 'services'
              ? 'pointer-events-auto visible translate-y-0 opacity-100'
              : 'pointer-events-none invisible -translate-y-1.5 opacity-0'
          }`}
        >
          <div className="mx-auto w-full max-w-7xl px-8">
            <div className="grid grid-cols-4 gap-8 py-8">
              {serviceMenuCategories.map((cat) => (
                <div key={cat.id} className="min-w-0">
                  <p
                    className={`text-[11.5px] font-semibold uppercase tracking-[0.14em] ${
                      cat.accent ? 'text-accent-text' : 'text-secondary'
                    }`}
                  >
                    {cat.title}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {cat.links.map((link) => (
                      <li key={`${cat.id}-${link.label}`}>
                        <Link
                          to={link.to}
                          tabIndex={openDropdown === 'services' ? 0 : -1}
                          onClick={() => setOpenDropdown(null)}
                          className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-foreground/90 transition-colors duration-150 hover:text-accent-text"
                        >
                          <span>{link.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-line py-4">
              <p className="text-[13px] text-secondary">
                Web engineering, design systems, growth marketing &amp; practical AI workflows under one roof.
              </p>
              <Link
                to="/services"
                tabIndex={openDropdown === 'services' ? 0 : -1}
                onClick={() => setOpenDropdown(null)}
                className="group inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-accent-text transition-colors hover:text-foreground"
              >
                <span>View All Services</span>
                <span
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Experience with Expandable Service Categories */}
      <div
        id="mobile-nav-overlay"
        ref={overlayRef}
        role={menu ? 'dialog' : undefined}
        aria-modal={menu ? 'true' : undefined}
        aria-label="Mobile navigation"
        aria-hidden={!menu}
        className={`fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-canvas transition-opacity duration-300 lg:hidden ${
          menu ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        style={{
          paddingTop: 'max(5rem, calc(env(safe-area-inset-top) + 4.25rem))',
          paddingBottom: 'max(1.75rem, env(safe-area-inset-bottom))',
        }}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 sm:px-6">
          <nav aria-label="Mobile navigation links" className="pt-2">
            <ul className="divide-y divide-line border-y border-line">
              {navigationLinks.map((item, idx) => {
                if (item.dropdown === 'services') {
                  const expanded = mobileGroup === 'services'
                  return (
                    <li
                      key={item.to}
                      style={{ transitionDelay: menu ? `${45 + idx * 25}ms` : '0ms' }}
                      className={`transition-[opacity,transform] duration-300 ${
                        menu ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                      }`}
                    >
                      <button
                        type="button"
                        tabIndex={menu ? 0 : -1}
                        aria-expanded={expanded}
                        aria-controls="mobile-services-accordion"
                        onClick={() =>
                          setMobileGroup((curr) => (curr === 'services' ? null : 'services'))
                        }
                        className={`flex w-full items-center justify-between py-3.5 text-left ${
                          isServicesActive || expanded ? 'text-accent-text' : 'text-foreground'
                        }`}
                      >
                        <span className="font-display text-[clamp(1.35rem,5vw,1.85rem)] font-bold tracking-[-0.03em]">
                          {item.label}
                        </span>
                        <ChevronIcon open={expanded} className="h-5 w-5 text-secondary" />
                      </button>

                      <div
                        id="mobile-services-accordion"
                        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                          expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="space-y-1 pb-4 pt-1">
                            {serviceMenuCategories.map((cat) => {
                              const catOpen = mobileCategory === cat.id
                              return (
                                <div
                                  key={cat.id}
                                  className="rounded-[10px] border border-line bg-surface/60"
                                >
                                  <button
                                    type="button"
                                    tabIndex={menu && expanded ? 0 : -1}
                                    aria-expanded={catOpen}
                                    onClick={() =>
                                      setMobileCategory((curr) => (curr === cat.id ? null : cat.id))
                                    }
                                    className="flex w-full items-center justify-between px-3.5 py-2.5 text-left"
                                  >
                                    <span
                                      className={`text-[12.5px] font-semibold uppercase tracking-[0.12em] ${
                                        cat.accent ? 'text-accent-text' : 'text-foreground'
                                      }`}
                                    >
                                      {cat.title}
                                    </span>
                                    <ChevronIcon open={catOpen} className="h-4 w-4 text-secondary" />
                                  </button>

                                  <div
                                    className={`grid transition-[grid-template-rows,opacity] duration-200 ${
                                      catOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                    }`}
                                  >
                                    <div className="overflow-hidden">
                                      <ul className="space-y-1 border-t border-line px-3.5 py-2.5">
                                        {cat.links.map((link) => (
                                          <li key={`m-${cat.id}-${link.label}`}>
                                            <Link
                                              to={link.to}
                                              tabIndex={menu && expanded && catOpen ? 0 : -1}
                                              onClick={() => setMenu(false)}
                                              className="block py-1.5 text-[14px] font-medium text-secondary transition-colors hover:text-foreground"
                                            >
                                              {link.label}
                                            </Link>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              )
                            })}

                            <Link
                              to="/services"
                              tabIndex={menu && expanded ? 0 : -1}
                              onClick={() => setMenu(false)}
                              className="inline-flex items-center gap-1.5 pt-2 text-[13.5px] font-semibold text-accent-text"
                            >
                              <span>View All Services →</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </li>
                  )
                }

                if (item.dropdown === 'about') {
                  const expanded = mobileGroup === 'about'
                  return (
                    <li
                      key={item.to}
                      style={{ transitionDelay: menu ? `${45 + idx * 25}ms` : '0ms' }}
                      className={`transition-[opacity,transform] duration-300 ${
                        menu ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                      }`}
                    >
                      <button
                        type="button"
                        tabIndex={menu ? 0 : -1}
                        aria-expanded={expanded}
                        aria-controls="mobile-about-accordion"
                        onClick={() =>
                          setMobileGroup((curr) => (curr === 'about' ? null : 'about'))
                        }
                        className={`flex w-full items-center justify-between py-3.5 text-left ${
                          isAboutActive || expanded ? 'text-accent-text' : 'text-foreground'
                        }`}
                      >
                        <span className="font-display text-[clamp(1.35rem,5vw,1.85rem)] font-bold tracking-[-0.03em]">
                          {item.label}
                        </span>
                        <ChevronIcon open={expanded} className="h-5 w-5 text-secondary" />
                      </button>

                      <div
                        id="mobile-about-accordion"
                        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                          expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <ul className="space-y-1 pb-4 pt-1">
                            {aboutMenuLinks.map((sub) => (
                              <li key={`m-${sub.to}`}>
                                <Link
                                  to={sub.to}
                                  tabIndex={menu && expanded ? 0 : -1}
                                  onClick={() => setMenu(false)}
                                  className="block rounded-[8px] px-3 py-2 text-[14.5px] font-medium text-secondary transition-colors hover:bg-surface hover:text-foreground"
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </li>
                  )
                }

                return (
                  <li
                    key={item.to}
                    style={{ transitionDelay: menu ? `${45 + idx * 25}ms` : '0ms' }}
                    className={`transition-[opacity,transform] duration-300 ${
                      menu ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                    }`}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      tabIndex={menu ? 0 : -1}
                      onClick={() => setMenu(false)}
                      className={({ isActive }) =>
                        `group flex w-full items-baseline justify-between py-3.5 text-left ${
                          isActive ? 'text-accent-text' : 'text-foreground hover:text-accent-text'
                        }`
                      }
                    >
                      <span className="font-display text-[clamp(1.35rem,5vw,1.85rem)] font-bold tracking-[-0.03em] transition-colors">
                        {item.label}
                      </span>
                      <span className="text-xs font-medium tabular-nums text-secondary">
                        0{idx + 1}
                      </span>
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Prominent Mobile Contact Actions */}
          <div
            className={`space-y-4 pt-6 transition-opacity duration-300 ${
              menu ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <Link
                to="/contact"
                tabIndex={menu ? 0 : -1}
                onClick={() => setMenu(false)}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[10px] bg-brand px-5 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
              >
                <span>Let&apos;s Talk</span>
                <DiagonalArrow className="h-4 w-4" />
              </Link>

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
