import { Suspense, lazy, useEffect, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { fetchProjects } from './api.js'
import BackToTop from './components/BackToTop.jsx'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import { projects as fallbackProjects } from './data.js'
import { initScroll, pauseScroll, resumeScroll } from './lib/scroll.js'
import HomePage from './pages/HomePage.jsx'

// Route-based code splitting so homepage downloads only what it renders
const ServicesPage = lazy(() =>
  import('./pages/ServicesPages.jsx').then((m) => ({ default: m.ServicesPage })),
)
const ServiceDetailPage = lazy(() =>
  import('./pages/ServicesPages.jsx').then((m) => ({ default: m.ServiceDetailPage })),
)
const WorkPage = lazy(() =>
  import('./pages/WorkPages.jsx').then((m) => ({ default: m.WorkPage })),
)
const ProjectDetailPage = lazy(() =>
  import('./pages/WorkPages.jsx').then((m) => ({ default: m.ProjectDetailPage })),
)
const AiAutomationPage = lazy(() => import('./pages/AiAutomationPage.jsx'))
const IndustriesPage = lazy(() =>
  import('./pages/IndustriesPages.jsx').then((m) => ({ default: m.IndustriesPage })),
)
const IndustryDetailPage = lazy(() =>
  import('./pages/IndustriesPages.jsx').then((m) => ({ default: m.IndustryDetailPage })),
)
const AboutPage = lazy(() =>
  import('./pages/CompanyPages.jsx').then((m) => ({ default: m.AboutPage })),
)
const TeamPage = lazy(() =>
  import('./pages/CompanyPages.jsx').then((m) => ({ default: m.TeamPage })),
)
const ContactPage = lazy(() =>
  import('./pages/CompanyPages.jsx').then((m) => ({ default: m.ContactPage })),
)
const BlogPage = lazy(() =>
  import('./pages/BlogPages.jsx').then((m) => ({ default: m.BlogPage })),
)
const BlogPostPage = lazy(() =>
  import('./pages/BlogPages.jsx').then((m) => ({ default: m.BlogPostPage })),
)
const LegalPage = lazy(() =>
  import('./pages/LegalAndNotFoundPages.jsx').then((m) => ({ default: m.LegalPage })),
)
const NotFoundPage = lazy(() =>
  import('./pages/LegalAndNotFoundPages.jsx').then((m) => ({ default: m.NotFoundPage })),
)

function RouteFallback() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="min-h-[65vh] bg-canvas px-5 pt-[124px] pb-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-7xl space-y-4">
        <div className="h-4 w-32 rounded bg-surface" />
        <div className="h-11 w-2/3 max-w-xl rounded bg-surface" />
        <div className="h-5 w-1/2 max-w-md rounded bg-surface" />
      </div>
    </div>
  )
}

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
          Array.isArray(item.deliverables),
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
        <Suspense fallback={<RouteFallback />}>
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
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/industries/:slug" element={<IndustryDetailPage projects={projects} />} />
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
        </Suspense>
        <Footer />
      </main>

      <BackToTop hidden={menu} />
    </>
  )
}
