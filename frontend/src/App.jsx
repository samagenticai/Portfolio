import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { fetchProjects } from './api.js'
import { projects as fallbackProjects } from './data.js'
import BackToTop from './components/BackToTop.jsx'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import ScrollSkeletonGuard from './components/ScrollSkeletonGuard.jsx'
import { About, Contact, FAQ, Hero, Industries, Portfolio, Process, Services } from './components/Sections.jsx'
import { initScroll, pauseScroll, resumeScroll, scrollToId } from './lib/scroll.js'

gsap.registerPlugin(ScrollTrigger)

const ALL_SECTIONS = ['hero', 'portfolio', 'services', 'industries', 'process', 'about', 'faq', 'contact']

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
    ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true })

    const updateActiveFromScroll = () => {
      const y = window.scrollY
      setScrolled(y > 16)

      // Match active nav tab strictly to the current section below the fixed 80px navbar
      const threshold = 160
      let current = 'hero'
      for (const id of ALL_SECTIONS) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= threshold) {
          current = id
        }
      }

      // If near the very bottom of the page, highlight Contact
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 40) {
        current = 'contact'
      }

      // Map sub-sections cleanly to their preceding top-level nav tab (strict left-to-right order)
      const navTarget = current === 'process' ? 'industries' : current === 'faq' ? 'about' : current
      setActive(navTarget)
    }

    updateActiveFromScroll()
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true })
    window.addEventListener('resize', updateActiveFromScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll)
      window.removeEventListener('resize', updateActiveFromScroll)
    }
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

      <Navbar
        active={active}
        scrolled={scrolled}
        menu={menu}
        setMenu={setMenu}
        theme={theme}
        toggleTheme={toggleTheme}
        onNavigate={go}
      />

      <main className="pointer-events-none relative z-10 w-full overflow-x-clip">
        <Hero onRequestQuote={handleRequestQuote} />
        <Portfolio projects={projects} onRequestQuote={handleRequestQuote} />
        <Services onRequestQuote={handleRequestQuote} />
        <Industries onRequestQuote={handleRequestQuote} />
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
