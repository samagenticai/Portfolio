import { useMemo, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import Contact from '../components/Contact.jsx'
import { ServiceVisual } from '../components/ServiceCards.jsx'
import CtaSection from '../components/ui/CtaSection.jsx'
import FaqAccordion from '../components/ui/FaqAccordion.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SEO from '../components/ui/SEO.jsx'
import {
  brand,
  faqs,
  projects as fallbackProjects,
} from '../data.js'
import { findServiceDetail, serviceDetailBySlug } from '../data/serviceDetails.js'
import { serviceCategories } from '../data/servicesCatalog.js'
import { NotFoundPage } from './LegalAndNotFoundPages.jsx'

const INITIAL_VISIBLE_PER_CATEGORY = 5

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

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'all'
  const [query, setQuery] = useState('')
  const [expandedCats, setExpandedCats] = useState({})

  const normalizedQuery = query.trim().toLowerCase()

  // Filter strictly over published services (unconfirmed offerings stay hidden)
  const filteredCategories = useMemo(() => {
    return serviceCategories
      .filter((cat) => activeCategory === 'all' || cat.id === activeCategory)
      .map((cat) => {
        const matching = normalizedQuery
          ? cat.publishedServices.filter(
            (svc) =>
              svc.title.toLowerCase().includes(normalizedQuery) ||
              svc.description.toLowerCase().includes(normalizedQuery) ||
              cat.title.toLowerCase().includes(normalizedQuery),
          )
          : cat.publishedServices
        return { ...cat, matching }
      })
      .filter((cat) => cat.matching.length > 0)
  }, [activeCategory, normalizedQuery])

  const totalMatchingServices = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.matching.length, 0),
    [filteredCategories],
  )

  const selectCategory = (catId) => {
    if (catId === 'all') {
      setSearchParams({}, { replace: false })
    } else {
      setSearchParams({ category: catId }, { replace: false })
    }
  }

  const toggleExpandCategory = (catId) => {
    setExpandedCats((prev) => ({ ...prev, [catId]: !prev[catId] }))
  }

  return (
    <>
      <SEO
        title="Services — Web Development, Design, SEO & AI Automation"
        path={activeCategory !== 'all' ? `/services?category=${activeCategory}` : '/services'}
        description="Explore Syed Ahmad Digital services: website development, custom software, e-commerce, UI/UX design, local & technical SEO, digital marketing and AI automation by the Syed Ahmad agency in Multan, Pakistan."
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
        ]}
        eyebrow="Services Directory"
        title="Digital services for modern businesses."
        description="From custom development and creative design to intelligent automation and digital marketing, explore the services that support your business."
        actions={
          <>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
            >
              <span>Request a Quote</span>
              <DiagonalArrow className="h-4 w-4" />
            </Link>
            <Link
              to="/ai-automation"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
            >
              <span>AI &amp; Automation Hub →</span>
            </Link>
          </>
        }
      />

      {/* Interactive Search & Category Navigation Directory */}
      <section
        aria-label="Services directory"
        className="bg-[#0C1526] px-5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 [html[data-theme='light']_&]:bg-offwhite"
      >
        <div className="mx-auto w-full max-w-7xl space-y-12">
          {/* Controls Bar: Search Input + Category Filters */}
          <div className="space-y-5 border-b border-line pb-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="relative w-full md:max-w-md">
                <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search services (e.g. MERN, AI chatbot, SEO, menu)..."
                  aria-label="Search services"
                  className="w-full rounded-[10px] border border-line-strong bg-canvas py-2.5 pr-10 pl-10 text-base text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-secondary/70 focus:border-brand focus:shadow-[0_0_0_3px_rgba(34,211,238,0.16)] sm:text-[14.5px] [html[data-theme='light']_&]:bg-white"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear service search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-medium text-secondary hover:text-foreground"
                  >
                    Clear
                  </button>
                )}
              </div>

              <p className="text-[13.5px] text-secondary" aria-live="polite">
                Showing <span className="font-semibold text-foreground">{totalMatchingServices}</span>{' '}
                {totalMatchingServices === 1 ? 'service' : 'services'} across{' '}
                <span className="font-semibold text-foreground">{filteredCategories.length}</span>{' '}
                {filteredCategories.length === 1 ? 'category' : 'categories'}
              </p>
            </div>

            {/* Category Navigation */}
            <nav aria-label="Service categories" className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={activeCategory === 'all'}
                onClick={() => selectCategory('all')}
                className={`min-h-[38px] rounded-[8px] px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${activeCategory === 'all'
                  ? 'bg-brand font-semibold text-navy'
                  : 'border border-line text-secondary hover:border-line-strong hover:bg-surface hover:text-foreground'
                  }`}
              >
                All Categories ({serviceCategories.length})
              </button>

              {serviceCategories.map((cat) => {
                const isSelected = activeCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectCategory(cat.id)}
                    className={`min-h-[38px] rounded-[8px] px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${isSelected
                      ? 'bg-brand font-semibold text-navy'
                      : 'border border-line text-secondary hover:border-line-strong hover:bg-surface hover:text-foreground'
                      }`}
                  >
                    {cat.shortTitle}
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Empty Search State */}
          {filteredCategories.length === 0 && (
            <div className="rounded-[16px] border border-line bg-canvas p-8 sm:p-10 [html[data-theme='light']_&]:bg-white">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                No Exact Match
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
                No published services matched &ldquo;{query}&rdquo;.
              </h2>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-secondary">
                Try a broader keyword like Web, MERN, E-Commerce, AI, Figma, SEO or Maintenance, or send us your custom requirement directly.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    selectCategory('all')
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-brand px-5 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
                >
                  Reset Directory
                </button>
                <Link
                  to="/contact"
                  state={{
                    inquiryPreset: {
                      service: 'Website & Software Development',
                      message: `Custom inquiry regarding: ${query}`,
                    },
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
                >
                  Request a Custom Quote ↗
                </Link>
              </div>
            </div>
          )}

          {/* Editorial Category Chapters (Visual Left + Expandable Service Directory Right) */}
          <div className="divide-y divide-line">
            {filteredCategories.map((cat) => {
              const autoExpand = Boolean(normalizedQuery) || activeCategory !== 'all'
              const isExpanded = autoExpand || Boolean(expandedCats[cat.id])
              const visibleItems = isExpanded
                ? cat.matching
                : cat.matching.slice(0, INITIAL_VISIBLE_PER_CATEGORY)
              const hiddenCount = cat.matching.length - visibleItems.length

              return (
                <section
                  key={cat.id}
                  id={cat.id}
                  aria-labelledby={`cat-heading-${cat.id}`}
                  className="grid grid-cols-1 gap-8 py-12 first:pt-2 last:pb-2 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Left Chapter Header + Visual */}
                  <div className="space-y-5 lg:col-span-4">
                    <div>
                      <p className="text-xs font-semibold tabular-nums uppercase tracking-[0.14em] text-accent-text">
                        Category {cat.code} · {cat.matching.length} Services
                      </p>
                      <h2
                        id={`cat-heading-${cat.id}`}
                        className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-[1.12] tracking-[-0.028em] text-foreground"
                      >
                        {cat.title}
                      </h2>
                      <p className="mt-2.5 text-[14.5px] leading-[1.65] text-secondary">
                        {cat.summary}
                      </p>
                    </div>

                    <div className="max-w-sm lg:max-w-none">
                      <ServiceVisual svc={cat} compact />
                    </div>

                    <div className="pt-1">
                      <Link
                        to="/contact"
                        state={{
                          inquiryPreset: {
                            service: cat.contactService,
                            message: `Requesting a quote for ${cat.title}.`,
                          },
                        }}
                        className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent-text transition-colors hover:text-foreground"
                      >
                        <span>Request a Quote for {cat.shortTitle}</span>
                        <DiagonalArrow className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Expandable Service Directory List */}
                  <div className="lg:col-span-8">
                    <ul className="divide-y divide-line border-y border-line">
                      {visibleItems.map((svc) => {
                        // Link to standalone detail page ONLY when original non-duplicate detail content exists
                        const detailMatch = findServiceDetail(svc.slug)
                        const detailUrl = detailMatch ? `/services/${detailMatch.page.slug}` : null

                        return (
                          <li
                            key={svc.slug}
                            className="group flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                          >
                            <div className="min-w-0 flex-1">
                              <h3 className="font-display text-[16.5px] font-bold tracking-[-0.015em] text-foreground">
                                {detailUrl ? (
                                  <Link
                                    to={detailUrl}
                                    className="transition-colors hover:text-accent-text"
                                  >
                                    {svc.title}
                                  </Link>
                                ) : (
                                  svc.title
                                )}
                              </h3>
                              <p className="mt-1 text-[14px] leading-[1.55] text-secondary">
                                {svc.description}
                              </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-4 pt-0.5 text-[13px] font-medium">
                              {detailUrl && (
                                <Link
                                  to={detailUrl}
                                  className="text-secondary transition-colors hover:text-foreground"
                                >
                                  Overview →
                                </Link>
                              )}
                              <Link
                                to="/contact"
                                state={{
                                  inquiryPreset: {
                                    service: svc.contactService,
                                    message: `Interested in ${svc.title}. Please share scope and estimate.`,
                                  },
                                }}
                                className="inline-flex items-center gap-1 text-accent-text transition-colors hover:text-foreground"
                              >
                                <span>Quote</span>
                                <DiagonalArrow className="h-3 w-3" />
                              </Link>
                            </div>
                          </li>
                        )
                      })}
                    </ul>

                    {!autoExpand && cat.matching.length > INITIAL_VISIBLE_PER_CATEGORY && (
                      <div className="pt-4">
                        <button
                          type="button"
                          onClick={() => toggleExpandCategory(cat.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex min-h-[40px] items-center gap-2 text-[13.5px] font-semibold text-foreground transition-colors hover:text-accent-text"
                        >
                          <span>
                            {isExpanded
                              ? `Show fewer ${cat.shortTitle} services`
                              : `Show all ${cat.matching.length} ${cat.shortTitle} services (+${hiddenCount} more)`}
                          </span>
                          <span aria-hidden="true">{isExpanded ? '−' : '+'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </section>
              )
            })}
          </div>
        </div>
      </section>

      <FaqAccordion items={faqs.slice(0, 6)} id="services-faq" />
      <CtaSection
        heading="Not sure which service fits best?"
        description="Share what you are trying to build or automate and we will recommend the cleanest scope."
        ctaLabel="Request a Quote"
      />
    </>
  )
}

export function ServiceDetailPage({ projects = fallbackProjects }) {
  const { slug } = useParams()
  const match = findServiceDetail(slug)

  if (!match) return <NotFoundPage />

  // Redirect alias URLs cleanly to the single canonical URL to prevent duplicate pages
  if (match.isAlias) {
    return <Navigate to={`/services/${match.page.slug}`} replace />
  }

  const page = match.page
  const canonicalUrl = `${brand.website}/services/${page.slug}`

  // Structured data: accurate Service + BreadcrumbList JSON-LD
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.serviceType,
    serviceType: page.serviceType,
    description: page.seoDescription,
    url: canonicalUrl,
    provider: {
      '@type': 'ProfessionalService',
      name: brand.name,
      url: brand.website,
      areaServed: ['Pakistan', 'Worldwide'],
    },
    areaServed: ['Pakistan', 'Worldwide'],
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${brand.website}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${brand.website}/services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: page.categoryTitle,
        item: `${brand.website}/services?category=${page.categoryId}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: page.serviceType,
        item: canonicalUrl,
      },
    ],
  }

  const relatedProjects = (page.relatedProjectSlugs || [])
    .map((pSlug) => projects.find((p) => p.slug === pSlug || p._id === pSlug))
    .filter(Boolean)

  const relatedServices = (page.relatedServiceSlugs || [])
    .map((rSlug) => serviceDetailBySlug[rSlug])
    .filter(Boolean)

  const scrollToConsultation = () => {
    const target = document.getElementById('service-consultation')
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <SEO
        title={page.seoTitle}
        path={`/services/${page.slug}`}
        description={page.seoDescription}
        jsonLd={[serviceSchema, breadcrumbSchema]}
      />

      {/* 1 & 2. Breadcrumb Navigation + Service-Specific Hero */}
      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: page.categoryTitle, to: `/services?category=${page.categoryId}` },
          { label: page.serviceType },
        ]}
        eyebrow={page.eyebrow}
        title={page.h1}
        description={page.heroDescription}
        actions={
          <>
            <button
              type="button"
              onClick={scrollToConsultation}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
            >
              <span>Get a Free Consultation</span>
              <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <Link
              to={`/services?category=${page.categoryId}`}
              className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
            >
              Browse {page.categoryTitle}
            </Link>
          </>
        }
      />

      {/* 3 & 4. Business Overview + Problems Solved */}
      <section
        aria-labelledby="service-overview-heading"
        className="bg-[#0C1526] px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                Overview
              </p>
              <h2
                id="service-overview-heading"
                className="mt-2 font-display text-[clamp(1.6rem,2.6vw,2.25rem)] font-extrabold leading-[1.12] tracking-[-0.028em] text-foreground"
              >
                Why {page.serviceType.toLowerCase()} matters for your business.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.72] text-secondary">{page.overview}</p>
            </div>

            {page.previewImage ? (
              <div className="overflow-hidden rounded-[14px] border border-line bg-navy">
                <img
                  src={page.previewImage}
                  alt={page.previewAlt}
                  width="1280"
                  height="800"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            ) : (
              <ServiceVisual
                svc={{
                  title: page.serviceType,
                  previewImage: null,
                  previewType: page.previewType,
                }}
              />
            )}
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Problems We Solve
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold leading-[1.15] tracking-[-0.025em] text-foreground">
              Common bottlenecks this service fixes.
            </h2>

            <ol className="mt-6 divide-y divide-line border-y border-line">
              {page.problemsSolved.map((problem, idx) => (
                <li key={problem.title} className="flex items-baseline gap-4 py-5">
                  <span className="text-xs font-semibold tabular-nums text-accent-text">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[17px] font-bold tracking-[-0.015em] text-foreground">
                      {problem.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-secondary">
                      {problem.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5 & 6. What's Included + Key Features & Deliverables */}
      <section
        aria-labelledby="service-scope-heading"
        className="border-t border-line bg-canvas px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-white"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Scope
            </p>
            <h2
              id="service-scope-heading"
              className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold tracking-[-0.025em] text-foreground"
            >
              What&apos;s included
            </h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {page.whatsIncluded.map((item) => (
                <li key={item} className="flex items-start gap-3 py-4 text-[15px] leading-[1.6] text-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Deliverables
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-bold tracking-[-0.025em] text-foreground">
              Key features &amp; deliverables
            </h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {page.featuresAndDeliverables.map((feat, idx) => (
                <li key={feat} className="flex items-baseline gap-4 py-4 text-[15px] leading-[1.6] text-foreground">
                  <span className="text-xs font-semibold tabular-nums text-accent-text">
                    0{idx + 1}
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7 & 8. Tailored Working Process + Relevant Tools & Technologies */}
      <section
        aria-labelledby="service-process-heading"
        className="border-t border-line bg-[#0C1526] px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite"
      >
        <div className="mx-auto w-full max-w-7xl space-y-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Working Process
            </p>
            <h2
              id="service-process-heading"
              className="mt-2 font-display text-[clamp(1.6rem,2.6vw,2.25rem)] font-extrabold tracking-[-0.028em] text-foreground"
            >
              How we deliver {page.serviceType.toLowerCase()}.
            </h2>
          </div>

          <ol className="grid grid-cols-1 gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {page.process.map((stage) => (
              <li key={stage.step} className="space-y-3">
                <span className="block font-display text-3xl font-extrabold tabular-nums tracking-[-0.03em] text-accent-text">
                  {stage.step}
                </span>
                <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-foreground">
                  {stage.title}
                </h3>
                <p className="text-[14.5px] leading-[1.65] text-secondary">{stage.detail}</p>
              </li>
            ))}
          </ol>

          {page.tools?.length > 0 && (
            <div className="border-t border-line pt-10">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-baseline lg:justify-between">
                <h2 className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  Tools &amp; Technologies
                </h2>
                <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14.5px] font-medium text-foreground">
                  {page.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 9. Related Verified Portfolio Projects */}
      {relatedProjects.length > 0 && (
        <section
          aria-labelledby="service-work-heading"
          className="border-t border-line bg-canvas px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-white"
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  Verified Work
                </p>
                <h2
                  id="service-work-heading"
                  className="mt-2 font-display text-[clamp(1.6rem,2.6vw,2.25rem)] font-extrabold tracking-[-0.028em] text-foreground"
                >
                  Related portfolio projects.
                </h2>
              </div>
              <Link
                to="/work"
                className="text-sm font-semibold text-accent-text transition-colors hover:text-foreground"
              >
                Explore all work →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
              {relatedProjects.slice(0, 2).map((item) => (
                <article key={item._id} className="group">
                  <Link
                    to={`/work/${item.slug || item._id}`}
                    className="block overflow-hidden rounded-[16px] bg-navy"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={item.coverImage}
                        alt={`${item.title} (${item.industry})`}
                        loading="lazy"
                        width="1280"
                        height="800"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    </div>
                  </Link>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-secondary">
                        {item.category} · {item.projectType}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold tracking-[-0.02em] text-foreground">
                        <Link
                          to={`/work/${item.slug || item._id}`}
                          className="transition-colors hover:text-accent-text"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-secondary">
                        {item.shortDescription}
                      </p>
                    </div>
                    <Link
                      to={`/work/${item.slug || item._id}`}
                      className="mt-1 inline-flex shrink-0 items-center gap-1 text-[13.5px] font-medium text-foreground transition-colors hover:text-accent-text"
                    >
                      <span>View</span>
                      <DiagonalArrow className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. Service-Specific FAQs */}
      <FaqAccordion
        items={page.faqs}
        id="service-faq"
        tone="alt"
        eyebrow="Service FAQ"
        heading={`Common questions about ${page.serviceType.toLowerCase()}.`}
        description="Straight answers about scope, collaboration and how we approach this service."
      />

      {/* 11. Related Services (Natural Internal Linking) */}
      {relatedServices.length > 0 && (
        <section
          aria-labelledby="related-services-heading"
          className="border-t border-line bg-canvas px-4 py-12 sm:px-6 sm:py-20 lg:px-8 [html[data-theme='light']_&]:bg-white"
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  Related Capabilities
                </p>
                <h2
                  id="related-services-heading"
                  className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-foreground"
                >
                  Services often paired with {page.serviceType}.
                </h2>
              </div>
              <Link to="/services" className="text-sm font-medium text-accent-text hover:underline">
                Full directory →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-x-10 divide-y divide-line border-y border-line md:grid-cols-2">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="group flex items-baseline justify-between gap-4 py-5"
                >
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-medium uppercase tracking-[0.12em] text-secondary">
                      {rel.categoryTitle}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-foreground transition-colors group-hover:text-accent-text">
                      {rel.serviceType}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-secondary">
                      {rel.heroDescription}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm text-secondary transition-transform group-hover:translate-x-0.5 group-hover:text-accent-text">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 12 & 13. Clear "Get a Free Consultation" Section with Embedded Prefilled Contact Form */}
      <Contact
        embedded
        sectionId="service-consultation"
        eyebrow="Get a Free Consultation"
        heading={`Plan your ${page.serviceType.toLowerCase()} project.`}
        description="Share what you want to build or improve. Your selected service is already prefilled, and we will review your brief and reply directly."
        inquiryPreset={{
          service: page.contactService,
          message: page.consultationNote,
        }}
      />
    </>
  )
}
