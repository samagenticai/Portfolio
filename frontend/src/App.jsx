import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { fetchProjects } from './api.js'
import { brand, projects as fallbackProjects } from './data.js'
import BackToTop from './components/BackToTop.jsx'
import Footer from './components/Footer.jsx'
import ScrollSkeletonGuard from './components/ScrollSkeletonGuard.jsx'
import { About, Contact, FAQ, Hero, Industries, Portfolio, Process, Services } from './components/Sections.jsx'
import { initScroll, pauseScroll, resumeScroll, scrollToId } from './lib/scroll.js'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
  ['hero', 'Home'],
  ['services', 'Services'],
  ['industries', 'Industries'],
  ['portfolio', 'Portfolio'],
  ['about', 'About'],
  ['contact', 'Contact'],
]

const ALL_SECTIONS = ['hero', 'services', 'industries', 'portfolio', 'process', 'about', 'faq', 'contact']

export default function App() {
  const [projects, setProjects] = useState(fallbackProjects)
  const [active, setActive] = useState('hero')
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [inquiryPreset, setInquiryPreset] = useState(null)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return window.localStorage.getItem('sa-theme') || 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('sa-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  useEffect(() => initScroll(), [])

  useEffect(() => {
    let alive = true
    fetchProjects(fallbackProjects).then((list) => {
      if (!alive || !Array.isArray(list) || !list.length) return
      // Only adopt API items when they match the live portfolio schema (goal, deliverables & live URL)
      const compatible = list.every(
        (item) =>
          item &&
          typeof item.goal === 'string' &&
          Array.isArray(item.deliverables) &&
          typeof item.live === 'string' &&
          item.live.startsWith('http'),
      )
      if (compatible) setProjects(list)
    })
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    if (menu) {
      document.body.style.overflow = 'hidden'
      pauseScroll()
    } else {
      document.body.style.overflow = ''
      resumeScroll()
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setMenu(false)
    }
    if (menu) window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      resumeScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [menu])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true })
    const ctx = gsap.context(() => {
      ALL_SECTIONS.forEach((id) => {
        if (!document.getElementById(id)) return
        ScrollTrigger.create({
          trigger: `#${id}`,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => {
            if (!self.isActive) return
            // Map sub-sections cleanly to their closest top-level nav tab
            const navTarget = id === 'process' ? 'portfolio' : id === 'faq' ? 'about' : id
            setActive(navTarget)
          },
        })
      })

      let last = false
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const next = self.scroll() > 16
          if (next !== last) {
            last = next
            setScrolled(next)
          }
        },
      })

      if (!reduced) {
        gsap.utils.toArray('[data-reveal]').forEach((el, i) =>
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.65,
            delay: Math.min(i * 0.02, 0.1),
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
              fastScrollEnd: true,
            },
          }),
        )
      }
    })
    return () => ctx.revert()
  }, [])

  const go = (id) => {
    setMenu(false)
    resumeScroll()
    scrollToId(id)
  }

  const handleRequestQuote = (preset = {}) => {
    setInquiryPreset({ ...preset, _ts: Date.now() })
    go('contact')
  }

  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 -z-20 transition-colors duration-300 ${
          theme === 'light' ? 'bg-[#f2f7fb]' : 'bg-[#050B18]'
        }`}
        style={{
          backgroundImage:
            theme === 'light'
              ? 'radial-gradient(circle at 82% 16%, rgba(83, 234, 253, 0.16), transparent 46%), radial-gradient(circle at 16% 78%, rgba(129, 245, 219, 0.14), transparent 48%)'
              : 'linear-gradient(135deg, #050B18 0%, #0B192F 100%)',
        }}
      />

      <header>
        <nav
          aria-label="Primary navigation"
          className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-3 border-none px-4 py-3.5 transition-[background-color,backdrop-filter] duration-300 sm:px-5 md:px-12 lg:px-16 ${
            scrolled || menu ? 'nav-glass' : theme === 'light' ? 'bg-transparent' : 'bg-[#080F1F]/80 backdrop-blur-md'
          }`}
          style={{ paddingTop: 'max(0.85rem, env(safe-area-inset-top))' }}
        >
        <button
          onClick={() => go('hero')}
          className="group flex items-center gap-2.5 text-left text-sm font-semibold tracking-tight"
          aria-label="Back to home"
        >
          <img
            src={brand.logo}
            alt={brand.name}
            width="44"
            height="44"
            className="h-9 w-9 shrink-0 object-contain drop-shadow-[0_0_14px_rgba(103,232,249,0.35)] transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11"
          />
          <span className="block leading-tight">
            <span className="block text-[13px] font-semibold text-white sm:text-sm">{brand.shortName}</span>
            <span className="block text-[8.5px] font-semibold uppercase tracking-[0.14em] text-cyan-300/85 sm:text-[9.5px]">
              Digital Solutions
            </span>
          </span>
        </button>

        <ul className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-black/35 p-1 backdrop-blur-md lg:flex">
          {NAV_LINKS.map(([id, label]) => (
            <li key={id}>
              <button
                onClick={() => go(id)}
                className={`rounded-full px-3.5 py-1.5 text-sm transition duration-200 ${active === id ? 'bg-white font-medium text-black' : 'text-white/70 hover:text-white'
                  }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="grid h-10 w-10 place-content-center rounded-full border border-white/15 bg-black/30 text-white transition hover:border-cyan-300/60 hover:text-cyan-300"
          >
            {theme === 'dark' ? (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
          <button
            onClick={() => go('contact')}
            className="hidden rounded-full border border-white/25 px-4 py-2 text-xs font-semibold transition duration-200 hover:bg-white hover:text-black sm:inline-flex md:text-sm"
          >
            Free Consultation
          </button>
          <button
            onClick={() => setMenu((v) => !v)}
            className="grid h-10 w-10 place-content-center rounded-full border border-white/15 bg-black/30 lg:hidden"
            aria-expanded={menu}
            aria-label={menu ? 'Close menu' : 'Open menu'}
          >
            <span className="flex w-4 flex-col gap-1.5">
              <span className={`h-px w-full bg-white transition duration-200 ${menu ? 'translate-y-[4px] rotate-45' : ''}`} />
              <span className={`h-px w-full bg-white transition duration-200 ${menu ? '-translate-y-[4px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </nav>
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
      <div
        className={`fixed inset-0 z-30 bg-[#05060f]/94 backdrop-blur-md transition duration-300 lg:hidden ${menu ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        style={{ paddingTop: 'max(4.75rem, calc(env(safe-area-inset-top) + 3.5rem))' }}
        onClick={() => setMenu(false)}
        aria-hidden={!menu}
      >
        <ul className="flex flex-col gap-1 px-6 pt-6" onClick={(e) => e.stopPropagation()}>
          {NAV_LINKS.map(([id, label], i) => (
            <li
              key={id}
              style={{ transitionDelay: menu ? `${70 + i * 35}ms` : '0ms' }}
              className={`transition duration-300 ${menu ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
            >
              <button
                onClick={() => go(id)}
                className={`w-full rounded-2xl px-4 py-3.5 text-left text-2xl font-semibold tracking-tight ${active === id ? 'bg-white/10 text-cyan-300' : 'text-white'
                  }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
        <div
          className={`px-6 pt-8 transition duration-300 ${menu ? 'opacity-100' : 'opacity-0'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => go('contact')}
            className="w-full rounded-full bg-cyan-300 py-3.5 text-sm font-bold text-black"
          >
            Get a Free Consultation
          </button>
        </div>
      </div>

      <main className="pointer-events-none relative z-10 w-full overflow-x-clip">
        <Hero onRequestQuote={handleRequestQuote} />
        <Services onRequestQuote={handleRequestQuote} />
        <Industries onRequestQuote={handleRequestQuote} />
        <Portfolio projects={projects} onRequestQuote={handleRequestQuote} />
        <Process onRequestQuote={handleRequestQuote} />
        <About />
        <FAQ />
        <ScrollSkeletonGuard variant="form">
          <Contact inquiryPreset={inquiryPreset} />
        </ScrollSkeletonGuard>
        <Footer />
      </main>

      <BackToTop hidden={menu} />
    </>
  )
}
