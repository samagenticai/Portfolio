import { Link } from 'react-router-dom'
import PageHeader from '../components/ui/PageHeader.jsx'
import SEO from '../components/ui/SEO.jsx'
import { brand } from '../data.js'
import { legalPages } from '../data/legalPages.js'

export function LegalPage({ pageKey }) {
  const doc = legalPages[pageKey]
  if (!doc) return <NotFoundPage />

  return (
    <>
      <SEO
        title={doc.title}
        path={`/${doc.slug}`}
        description={doc.summary}
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: doc.title },
        ]}
        eyebrow={`${doc.eyebrow} · Updated ${doc.updatedAt}`}
        title={doc.title}
        description={doc.summary}
      />

      <section className="bg-[#0C1526] px-4 py-12 sm:px-6 sm:py-20 lg:px-8 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto w-full max-w-3xl space-y-8">
          {doc.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2.5 border-b border-line pb-7 last:border-b-0">
              <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-foreground">
                {sec.heading}
              </h2>
              <p className="text-[15.5px] leading-[1.72] text-secondary">{sec.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found (404)"
        path="/404"
        description={`The page you requested could not be found on ${brand.name}.`}
        noIndex
      />

      <section className="flex min-h-[75vh] items-center bg-canvas px-5 pt-[110px] pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-2xl space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
            Error 404
          </p>
          <h1 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-foreground">
            This page could not be found.
          </h1>
          <p className="text-[16px] leading-[1.68] text-secondary">
            The URL may have moved or does not exist. Explore our work, browse services or return to the homepage.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] bg-brand px-6 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
            >
              Back to Home
            </Link>
            <Link
              to="/work"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
            >
              View Selected Work
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center justify-center px-3 text-sm font-medium text-secondary hover:text-foreground"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
