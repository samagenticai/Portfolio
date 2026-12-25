import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Contact from '../components/Contact.jsx'
import CtaSection from '../components/ui/CtaSection.jsx'
import FaqAccordion from '../components/ui/FaqAccordion.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SEO from '../components/ui/SEO.jsx'
import {
  brand,
  projects as fallbackProjects,
} from '../data.js'
import {
  findIndustryDetail,
  industryDetailPages,
  industryDirectoryGroups,
} from '../data/industriesCatalog.js'
import { NotFoundPage } from './LegalAndNotFoundPages.jsx'

function DiagonalArrow({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  )
}

function SearchIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

export function IndustriesPage() {
  const [activeGroup, setActiveGroup] = useState('all')
  const [query, setQuery] = useState('')

  const normalized = query.trim().toLowerCase()

  const filteredGroups = useMemo(() => {
    return industryDirectoryGroups
      .filter((g) => activeGroup === 'all' || g.id === activeGroup)
      .map((g) => ({
        ...g,
        matching: normalized
          ? g.items.filter(
              (item) =>
                item.name.toLowerCase().includes(normalized) ||
                item.focus.toLowerCase().includes(normalized) ||
                g.title.toLowerCase().includes(normalized),
            )
          : g.items,
      }))
      .filter((g) => g.matching.length > 0)
  }, [activeGroup, normalized])

  const totalMatches = useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.matching.length, 0),
    [filteredGroups],
  )

  return (
    <>
      <SEO
        title="Industries We Serve — Clinics, Restaurants, Real Estate & More"
        path="/industries"
        description="Digital solutions for every industry. Explore 24 business sectors Syed Ahmad Digital can support across websites, custom software, design, SEO and AI automation."
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Industries' },
        ]}
        eyebrow="Industries We Can Serve"
        title="Digital solutions for every industry."
        description="We apply our core web engineering, software development, design, SEO and AI automation capabilities to the workflows of businesses across 24 industries."
        actions={
          <Link
            to="/contact"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
          >
            <span>Discuss Your Industry ↗</span>
          </Link>
        }
      />

      {/* Dedicated Industry Guides Spotlight (3 Detailed Pages with Unique Imagery) */}
      <section
        aria-labelledby="featured-guides-heading"
        className="bg-[#0C1526] px-5 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20 [html[data-theme='light']_&]:bg-offwhite"
      >
        <div className="mx-auto w-full max-w-7xl space-y-8">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                In-Depth Industry Guides
              </p>
              <h2
                id="featured-guides-heading"
                className="mt-2 font-display text-[clamp(1.6rem,2.8vw,2.35rem)] font-extrabold leading-[1.1] tracking-[-0.028em] text-foreground"
              >
                Explore dedicated blueprints.
              </h2>
            </div>
            <p className="max-w-md text-[13.5px] leading-relaxed text-secondary">
              The directory below outlines sectors we can serve based on our confirmed technical capabilities — not a claim of past clients in every category.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
            {industryDetailPages.map((ind) => (
              <article key={ind.slug} className="group">
                <Link
                  to={`/industries/${ind.slug}`}
                  className="block overflow-hidden rounded-[14px] bg-navy"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={ind.image}
                      alt={ind.imageAlt}
                      loading="lazy"
                      width="1200"
                      height="750"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </Link>
                <div className="mt-4 space-y-1.5">
                  <p className="text-[11.5px] font-semibold tabular-nums uppercase tracking-[0.14em] text-accent-text">
                    Guide {ind.code}
                  </p>
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-foreground">
                    <Link
                      to={`/industries/${ind.slug}`}
                      className="transition-colors hover:text-accent-text"
                    >
                      {ind.title}
                    </Link>
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-secondary">{ind.heroDescription}</p>
                  <Link
                    to={`/industries/${ind.slug}`}
                    className="inline-flex items-center gap-1 pt-1 text-[13.5px] font-semibold text-accent-text transition-colors hover:text-foreground"
                  >
                    <span>Read industry guide</span>
                    <DiagonalArrow className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 24-Industry Searchable Directory */}
      <section
        aria-labelledby="industry-directory-heading"
        className="border-t border-line bg-canvas px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-white"
      >
        <div className="mx-auto w-full max-w-7xl space-y-10">
          <div className="space-y-5 border-b border-line pb-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  All Sectors
                </p>
                <h2
                  id="industry-directory-heading"
                  className="mt-2 font-display text-[clamp(1.65rem,2.8vw,2.45rem)] font-extrabold leading-[1.1] tracking-[-0.028em] text-foreground"
                >
                  24 industries we can support.
                </h2>
              </div>

              <div className="relative w-full md:max-w-sm">
                <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search industries (e.g. clinics, law, cricket)..."
                  aria-label="Search industries"
                  className="w-full rounded-[10px] border border-line-strong bg-surface py-2.5 pr-10 pl-10 text-base text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-secondary/70 focus:border-brand focus:shadow-[0_0_0_3px_rgba(34,211,238,0.16)] sm:text-[14.5px]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear industry search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-medium text-secondary hover:text-foreground"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div role="group" aria-label="Filter industries by sector" className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={activeGroup === 'all'}
                  onClick={() => setActiveGroup('all')}
                  className={`min-h-[38px] rounded-[8px] px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    activeGroup === 'all'
                      ? 'bg-brand font-semibold text-navy'
                      : 'border border-line text-secondary hover:border-line-strong hover:bg-surface hover:text-foreground'
                  }`}
                >
                  All Sectors (24)
                </button>
                {industryDirectoryGroups.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    aria-pressed={activeGroup === g.id}
                    onClick={() => setActiveGroup(g.id)}
                    className={`min-h-[38px] rounded-[8px] px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                      activeGroup === g.id
                        ? 'bg-brand font-semibold text-navy'
                        : 'border border-line text-secondary hover:border-line-strong hover:bg-surface hover:text-foreground'
                    }`}
                  >
                    {g.title}
                  </button>
                ))}
              </div>

              <p className="text-[13px] text-secondary" aria-live="polite">
                Showing <span className="font-semibold text-foreground">{totalMatches}</span>{' '}
                {totalMatches === 1 ? 'industry' : 'industries'}
              </p>
            </div>
          </div>

          {filteredGroups.length === 0 ? (
            <div className="rounded-[14px] border border-line bg-surface p-8">
              <p className="text-base font-semibold text-foreground">
                No industry matched &ldquo;{query}&rdquo;.
              </p>
              <p className="mt-1.5 text-sm text-secondary">
                We scope projects around your real workflow even if your niche is not listed above.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setActiveGroup('all')
                }}
                className="mt-4 inline-flex min-h-[42px] items-center rounded-[9px] bg-brand px-4 text-sm font-semibold text-navy"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="divide-y divide-line">
              {filteredGroups.map((group) => (
                <div
                  key={group.id}
                  className="grid grid-cols-1 gap-6 py-10 first:pt-2 last:pb-2 lg:grid-cols-12 lg:gap-12"
                >
                  <div className="lg:col-span-4">
                    <p className="text-xs font-semibold tabular-nums uppercase tracking-[0.14em] text-accent-text">
                      Sector {group.code}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] text-secondary">
                      {group.matching.length}{' '}
                      {group.matching.length === 1 ? 'industry category' : 'industry categories'}
                    </p>
                  </div>

                  <ul className="divide-y divide-line border-y border-line lg:col-span-8">
                    {group.matching.map((item) => (
                      <li
                        key={item.name}
                        className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                      >
                        <div className="min-w-0 flex-1">
                          <h4 className="font-display text-[16.5px] font-bold tracking-[-0.015em] text-foreground">
                            {item.detailSlug ? (
                              <Link
                                to={`/industries/${item.detailSlug}`}
                                className="transition-colors hover:text-accent-text"
                              >
                                {item.name}
                              </Link>
                            ) : (
                              item.name
                            )}
                          </h4>
                          <p className="mt-1 text-[14px] leading-[1.55] text-secondary">
                            {item.focus}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-4 text-[13px] font-medium">
                          {item.detailSlug && (
                            <Link
                              to={`/industries/${item.detailSlug}`}
                              className="text-secondary transition-colors hover:text-foreground"
                            >
                              Guide →
                            </Link>
                          )}
                          <Link
                            to="/contact"
                            state={{
                              inquiryPreset: {
                                businessType: item.name,
                                service: item.recommendedService,
                                message: `Industry: ${item.name} — Interested in tailored digital solutions.`,
                              },
                            }}
                            className="inline-flex items-center gap-1 text-accent-text transition-colors hover:text-foreground"
                          >
                            <span>Discuss</span>
                            <DiagonalArrow className="h-3 w-3" />
                          </Link>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          <p className="border-t border-line pt-6 text-[13px] leading-relaxed text-secondary">
            Honest note: Listing an industry indicates our confirmed technical ability to scope websites, custom software, design, SEO or AI automation for that sector — it does not imply prior client engagements in every listed industry.
          </p>
        </div>
      </section>

      <CtaSection
        heading="Want to discuss solutions tailored to your sector?"
        description="Tell us how your business serves customers and we will outline a practical digital plan."
      />
    </>
  )
}

export function IndustryDetailPage({ projects = fallbackProjects }) {
  const { slug } = useParams()
  const match = findIndustryDetail(slug)

  if (!match) return <NotFoundPage />
  if (match.isAlias) {
    return <Navigate to={`/industries/${match.page.slug}`} replace />
  }

  const ind = match.page
  const canonicalUrl = `${brand.website}/industries/${ind.slug}`
  const others = industryDetailPages.filter((item) => item.slug !== ind.slug)
  const relatedWork = (ind.relatedWorkSlugs || [])
    .map((pSlug) => projects.find((p) => p.slug === pSlug || p._id === pSlug))
    .filter(Boolean)

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Digital Solutions for ${ind.title}`,
      serviceType: `${ind.title} Web Development, Software & AI Automation`,
      description: ind.seoDescription,
      url: canonicalUrl,
      provider: {
        '@type': 'ProfessionalService',
        name: brand.name,
        url: brand.website,
      },
      areaServed: ['Pakistan', 'Worldwide'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${brand.website}/` },
        { '@type': 'ListItem', position: 2, name: 'Industries', item: `${brand.website}/industries` },
        { '@type': 'ListItem', position: 3, name: ind.title, item: canonicalUrl },
      ],
    },
  ]

  const scrollToConsult = () => {
    document.getElementById('industry-consultation')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <SEO
        title={ind.seoTitle}
        path={`/industries/${ind.slug}`}
        description={ind.seoDescription}
        jsonLd={schemas}
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Industries', to: '/industries' },
          { label: ind.title },
        ]}
        eyebrow={ind.eyebrow}
        title={ind.h1}
        description={ind.heroDescription}
        actions={
          <>
            <button
              type="button"
              onClick={scrollToConsult}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
            >
              <span>Get a Free Consultation ↗</span>
            </button>
            <Link
              to="/industries"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
            >
              All 24 Industries
            </Link>
          </>
        }
      />

      {/* Industry Visual + Common Business Challenges */}
      <section
        aria-labelledby="ind-challenges-heading"
        className="bg-[#0C1526] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-4 lg:col-span-5">
            <div className="overflow-hidden rounded-[16px] border border-line bg-navy">
              <img
                src={ind.image}
                alt={ind.imageAlt}
                width="1200"
                height="750"
                className="aspect-[16/10] w-full object-cover object-center"
              />
            </div>
            <p className="text-xs text-secondary">{ind.title} — tailored web, software &amp; automation blueprint</p>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Common Business Challenges
            </p>
            <h2
              id="ind-challenges-heading"
              className="mt-2 font-display text-[clamp(1.55rem,2.6vw,2.2rem)] font-extrabold leading-[1.12] tracking-[-0.028em] text-foreground"
            >
              Where {ind.title.toLowerCase()} lose leads and time.
            </h2>

            <ol className="mt-6 divide-y divide-line border-y border-line">
              {ind.challenges.map((ch, idx) => (
                <li key={ch.title} className="flex items-baseline gap-4 py-4.5">
                  <span className="text-xs font-semibold tabular-nums text-accent-text">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[17px] font-bold tracking-[-0.015em] text-foreground">
                      {ch.title}
                    </h3>
                    <p className="mt-1 text-[14.5px] leading-[1.6] text-secondary">{ch.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Website Features + Recommended Software Solutions */}
      <section
        aria-labelledby="ind-build-heading"
        className="border-t border-line bg-canvas px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-white"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Website Features
            </p>
            <h2
              id="ind-build-heading"
              className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold tracking-[-0.025em] text-foreground"
            >
              Relevant website capabilities
            </h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {ind.websiteFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-3 py-4 text-[15px] leading-[1.6] text-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Custom Software
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold tracking-[-0.025em] text-foreground">
              Recommended software solutions
            </h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {ind.softwareSolutions.map((sw, idx) => (
                <li key={sw} className="flex items-baseline gap-4 py-4 text-[15px] leading-[1.6] text-foreground">
                  <span className="text-xs font-semibold tabular-nums text-accent-text">
                    0{idx + 1}
                  </span>
                  <span>{sw}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* AI Automation Opportunities + Marketing Solutions */}
      <section
        aria-labelledby="ind-growth-heading"
        className="border-t border-line bg-[#0C1526] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                AI &amp; Workflow Automation
              </p>
              <h2
                id="ind-growth-heading"
                className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold tracking-[-0.025em] text-foreground"
              >
                AI automation opportunities
              </h2>
            </div>

            <ul className="divide-y divide-line border-y border-line">
              {ind.aiOpportunities.map((ai) => (
                <li key={ai} className="flex items-start gap-3 py-4 text-[15px] leading-[1.6] text-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{ai}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/ai-automation"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text transition-colors hover:text-foreground"
            >
              <span>Explore AI &amp; Automation Hub →</span>
            </Link>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                Visibility &amp; Brand
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold tracking-[-0.025em] text-foreground">
                Marketing &amp; SEO solutions
              </h2>
            </div>

            <ul className="divide-y divide-line border-y border-line">
              {ind.marketingSolutions.map((mkt) => (
                <li key={mkt} className="flex items-start gap-3 py-4 text-[15px] leading-[1.6] text-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{mkt}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-5 text-sm font-semibold">
              <Link to="/services/local-seo" className="text-accent-text hover:text-foreground">
                Local SEO →
              </Link>
              <Link to="/services/digital-marketing" className="text-accent-text hover:text-foreground">
                Digital Marketing →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Clearly Labeled Concept Blueprint + Related Verified Engineering Proof */}
      <section
        aria-labelledby="ind-proof-heading"
        className="border-t border-line bg-canvas px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-white"
      >
        <div className="mx-auto w-full max-w-7xl space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Blueprint &amp; Technical Proof
            </p>
            <h2
              id="ind-proof-heading"
              className="mt-2 font-display text-[clamp(1.55rem,2.6vw,2.2rem)] font-extrabold tracking-[-0.028em] text-foreground"
            >
              Concept direction &amp; verified agency work.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Clearly Labeled Concept Blueprint */}
            <div className="rounded-[16px] border border-line bg-surface p-6 sm:p-8 lg:col-span-6">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-accent-text">
                {ind.demoDirection.label}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                {ind.demoDirection.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.68] text-secondary">
                {ind.demoDirection.summary}
              </p>
              <button
                type="button"
                onClick={scrollToConsult}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text hover:text-foreground"
              >
                <span>Request a tailored proposal ↗</span>
              </button>
            </div>

            {/* Verified Engineering Proof */}
            {relatedWork.map((item) => (
              <Link
                key={item._id}
                to={`/work/${item.slug || item._id}`}
                className="group flex flex-col justify-between overflow-hidden rounded-[16px] border border-line bg-surface p-6 transition-colors hover:border-line-strong lg:col-span-6"
              >
                <div>
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-secondary">
                    Verified Agency Work · {item.projectType}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-foreground transition-colors group-hover:text-accent-text">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-secondary">
                    {item.shortDescription}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground group-hover:text-accent-text">
                  <span>Inspect verified case study</span>
                  <DiagonalArrow className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Industry-Specific FAQ */}
      <FaqAccordion
        items={ind.faqs}
        id="industry-faq"
        tone="alt"
        eyebrow={`${ind.shortLabel} FAQ`}
        heading={`Common questions from ${ind.title.toLowerCase()}.`}
        description="Straight answers about how we scope websites, software and automation for your sector."
      />

      {/* Other Dedicated Industry Guides */}
      <section className="border-t border-line bg-canvas px-5 py-14 sm:px-6 lg:px-8 [html[data-theme='light']_&]:bg-white">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
              Other Industry Guides
            </h2>
            <Link to="/industries" className="text-sm font-medium text-accent-text hover:underline">
              All 24 industries →
            </Link>
          </div>
          <div className="grid grid-cols-1 divide-y divide-line border-y border-line md:grid-cols-2 md:divide-x md:divide-y-0">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={`/industries/${item.slug}`}
                className="group block py-6 md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <span className="text-xs font-semibold tabular-nums text-accent-text">{item.code}</span>
                <h3 className="mt-2 font-display text-lg font-bold text-foreground transition-colors group-hover:text-accent-text">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-secondary">{item.heroDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Consultation Form */}
      <Contact
        embedded
        sectionId="industry-consultation"
        eyebrow="Industry Consultation"
        heading={`Plan your ${ind.shortLabel.toLowerCase()} digital project.`}
        description="Tell us about your business goals and we will outline the right mix of website, software, SEO and automation."
        inquiryPreset={{
          businessType: ind.businessPreset,
          service: ind.contactService,
          message: `Industry: ${ind.title} — Interested in tailored website, software or automation solutions.`,
        }}
      />
    </>
  )
}
