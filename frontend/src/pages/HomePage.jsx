import { Suspense, lazy } from 'react'
import { Hero, Portfolio } from '../components/HeroAndPortfolio.jsx'
import SEO from '../components/ui/SEO.jsx'

const HomeBelowFold = lazy(() => import('../components/HomeBelowFold.jsx'))

export default function HomePage({ projects, onRequestQuote }) {
  return (
    <>
      <SEO
        path="/"
        description="Syed Ahmad Digital is a founder-led development, design, digital marketing and AI automation agency based in Multan, Pakistan serving businesses worldwide."
      />
      <Hero />
      <Portfolio projects={projects} onRequestQuote={onRequestQuote} />
      <Suspense fallback={<div className="min-h-[600px]" aria-hidden="true" />}>
        <HomeBelowFold onRequestQuote={onRequestQuote} />
      </Suspense>
    </>
  )
}
