import { useEffect, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { fetchProjects } from './api.js'
import BackToTop from './components/BackToTop.jsx'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import { projects as fallbackProjects } from './data.js'
import { initScroll, pauseScroll, resumeScroll } from './lib/scroll.js'
import AiAutomationPage from './pages/AiAutomationPage.jsx'
import { BlogPage, BlogPostPage } from './pages/BlogPages.jsx'
import { AboutPage, ContactPage, TeamPage } from './pages/CompanyPages.jsx'
import HomePage from './pages/HomePage.jsx'
import { IndustriesPage, IndustryDetailPage } from './pages/IndustriesPages.jsx'
import { LegalPage, NotFoundPage } from './pages/LegalAndNotFoundPages.jsx'
import { ServiceDetailPage, ServicesPage } from './pages/ServicesPages.jsx'
import { ProjectDetailPage, WorkPage } from './pages/WorkPages.jsx'

export default function App() {
  const [projects, setProjects] = useState(fallbackProjects)
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [inquiryPreset, setInquiryPreset] = useState(null)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return window.localStorage.getItem('sa-theme') || 'dark'
  })

  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('sa-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  useEffect(() => initScroll(), [])

  // Reset scroll position to top cleanly on every route navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  useEffect(() => {
    let alive = true
    fetchProjects(fallbackProjects).then((list) => {
      if (!alive || !Array.isArray(list) || !list.length) return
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
    return () => {
      document.body.style.overflow = ''
      resumeScroll()
    }
  }, [menu])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleRequestQuote = (preset = {}) => {
    const nextPreset = { ...preset, _ts: Date.now() }
    setInquiryPreset(nextPreset)
    setMenu(false)
    resumeScroll()
    navigate('/contact', { state: { inquiryPreset: nextPreset } })
  }

  return (
    <>
      <Navbar
        scrolled={scrolled}
        menu={menu}
        setMenu={setMenu}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="relative z-10 w-full overflow-x-clip">
        <Routes>
          <Route
            path="/"
            element={<HomePage projects={projects} onRequestQuote={handleRequestQuote} />}
          />
          <Route
            path="/services"
            element={<ServicesPage onRequestQuote={handleRequestQuote} />}
          />
          <Route path="/services/:slug" element={<ServiceDetailPage projects={projects} />} />
          <Route
            path="/work"
            element={<WorkPage projects={projects} onRequestQuote={handleRequestQuote} />}
          />
          <Route path="/work/:slug" element={<ProjectDetailPage projects={projects} />} />
          <Route path="/ai-automation" element={<AiAutomationPage />} />
          <Route
            path="/industries"
            element={<IndustriesPage onRequestQuote={handleRequestQuote} />}
          />
          <Route path="/industries/:slug" element={<IndustryDetailPage />} />
          <Route path="/about" element={<AboutPage onRequestQuote={handleRequestQuote} />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/contact" element={<ContactPage inquiryPreset={inquiryPreset} />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/privacy-policy" element={<LegalPage pageKey="privacy-policy" />} />
          <Route
            path="/terms-and-conditions"
            element={<LegalPage pageKey="terms-and-conditions" />}
          />
          <Route path="/cookie-policy" element={<LegalPage pageKey="cookie-policy" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </main>

      <BackToTop hidden={menu} />
    </>
  )
}
