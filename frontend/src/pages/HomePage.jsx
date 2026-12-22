import {
  About,
  Contact,
  FAQ,
  Hero,
  Industries,
  Portfolio,
  Process,
  Services,
} from '../components/Sections.jsx'
import SEO from '../components/ui/SEO.jsx'

export default function HomePage({ projects, onRequestQuote }) {
  return (
    <>
      <SEO
        path="/"
        description="Syed Ahmad Digital is a founder-led development, design, digital marketing and AI automation agency based in Multan, Pakistan serving businesses worldwide."
      />
      <Hero onRequestQuote={onRequestQuote} />
      <Portfolio projects={projects} onRequestQuote={onRequestQuote} />
      <Services onRequestQuote={onRequestQuote} />
      <Industries onRequestQuote={onRequestQuote} />
      <Process onRequestQuote={onRequestQuote} />
      <About />
      <FAQ />
      <Contact embedded />
    </>
  )
}
