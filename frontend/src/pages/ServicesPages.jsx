import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ServiceVisual } from '../components/ServiceCards.jsx'
import CtaSection from '../components/ui/CtaSection.jsx'
import FaqAccordion from '../components/ui/FaqAccordion.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SEO from '../components/ui/SEO.jsx'
import {
  faqs,
  publishedCatalogServices,
  serviceCategories,
  services as primaryServices,
} from '../data.js'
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
        title="Services"
        path={activeCategory !== 'all' ? `/services?category=${activeCategory}` : '/services'}
        description="From custom development and creative design to intelligent automation and digital marketing, explore the services that support your business at Syed Ahmad Digital."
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
            <nav
              aria-label="Service categories"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                aria-pressed={activeCategory === 'all'}
                onClick={() => selectCategory('all')}
                className={`min-h-[38px] rounded-[8px] px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                  activeCategory === 'all'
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
                    className={`min-h-[38px] rounded-[8px] px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                      isSelected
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
                Try a broader keyword like Web, MERN, E-Commerce, AI, Figma, SEO or Maintenance — or send us your custom requirement directly.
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

                  {/* Right Expandable Service Directory List (Zero Identical Cards) */}
                  <div className="lg:col-span-8">
                    <ul className="divide-y divide-line border-y border-line">
                      {visibleItems.map((svc) => (
                        <li
                          key={svc.slug}
                          className="group flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                        >
                          <div className="min-w-0 flex-1">
                            <h3 className="font-display text-[16.5px] font-bold tracking-[-0.015em] text-foreground">
                              <Link
                                to={`/services/${svc.slug}`}
                                className="transition-colors hover:text-accent-text"
                              >
                                {svc.title}
                              </Link>
                            </h3>
                            <p className="mt-1 text-[14px] leading-[1.55] text-secondary">
                              {svc.description}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-4 pt-0.5 text-[13px] font-medium">
                            <Link
                              to={`/services/${svc.slug}`}
                              className="text-secondary transition-colors hover:text-foreground"
                            >
                              Details →
                            </Link>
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
                      ))}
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

export function ServiceDetailPage() {
  const { slug } = useParams()

  // 1. Check primary homepage pillar slugs (including legacy slugs)
  const primaryMatch = primaryServices.find(
    (item) =>
      item.slug === slug ||
      item.id === slug ||
      (Array.isArray(item.legacySlugs) && item.legacySlugs.includes(slug)),
  )

  // 2. Check published individual directory service slugs (unpublished items return 404)
  const catalogMatch = publishedCatalogServices.find((item) => item.slug === slug)

  if (!primaryMatch && !catalogMatch) return <NotFoundPage />

  const isCatalogItem = Boolean(catalogMatch)
  const svc = isCatalogItem
    ? {
        slug: catalogMatch.slug,
        code: catalogMatch.categoryCode,
        shortLabel: catalogMatch.title,
        title: catalogMatch.title,
        categoryTitle: catalogMatch.categoryTitle,
        categoryId: catalogMatch.categoryId,
        description: catalogMatch.description,
        overview: `${catalogMatch.description} At Syed Ahmad Digital, every ${catalogMatch.title.toLowerCase()} engagement is planned directly with you — combining clean architecture, clear milestones and responsive delivery across Pakistan and international time zones.`,
        previewImage: catalogMatch.previewImage,
        previewType: catalogMatch.previewType,
        items: catalogMatch.deliverables,
        contactService: catalogMatch.contactService,
      }
    : {
        ...primaryMatch,
        categoryTitle: 'Core Capability',
        categoryId: primaryMatch.categoryAnchor,
        contactService: primaryMatch.title,
      }

  const siblingServices = isCatalogItem
    ? publishedCatalogServices
        .filter((s) => s.categoryId === catalogMatch.categoryId && s.slug !== catalogMatch.slug)
        .slice(0, 6)
    : publishedCatalogServices
        .filter((s) => s.categoryId === primaryMatch.categoryAnchor)
        .slice(0, 6)

  return (
    <>
      <SEO
        title={svc.title}
        path={`/services/${svc.slug}`}
        description={svc.description}
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          ...(isCatalogItem
            ? [{ label: svc.categoryTitle, to: `/services?category=${svc.categoryId}` }]
            : []),
          { label: svc.title },
        ]}
        eyebrow={`${svc.categoryTitle} · ${svc.code}`}
        title={svc.title}
        description={svc.description}
        actions={
          <>
            <Link
              to="/contact"
              state={{
                inquiryPreset: {
                  service: svc.contactService,
                  message: `Requesting a quote for ${svc.title}. Please share approach and timeline.`,
                },
              }}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
            >
              <span>Request a Quote ↗</span>
            </Link>
            <Link
              to={svc.categoryId ? `/services?category=${svc.categoryId}` : '/services'}
              className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
            >
              All {isCatalogItem ? svc.categoryTitle : 'Services'}
            </Link>
          </>
        }
      />

      <section className="bg-[#0C1526] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-7">
            <ServiceVisual svc={svc} />

            <div className="space-y-3 pt-2">
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
                How we deliver {svc.title.toLowerCase()}
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-secondary">{svc.overview}</p>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="border-t border-line pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                What&apos;s Included
              </p>
              <ul className="mt-4 divide-y divide-line border-b border-line">
                {(svc.items || []).map((point, idx) => (
                  <li
                    key={point}
                    className="flex items-baseline gap-4 py-3.5 text-[15px] text-foreground"
                  >
                    <span className="text-xs font-semibold tabular-nums text-accent-text">
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {svc.idealFor?.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                  Ideal For
                </p>
                <ul className="mt-3 space-y-2">
                  {svc.idealFor.map((audience) => (
                    <li
                      key={audience}
                      className="flex items-center gap-2.5 text-[14.5px] text-secondary"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                      <span>{audience}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {siblingServices.length > 0 && (
        <section className="border-t border-line bg-canvas px-5 py-16 sm:px-6 lg:px-8 [html[data-theme='light']_&]:bg-white">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
                Related services
              </h2>
              <Link to="/services" className="text-sm font-medium text-accent-text hover:underline">
                Full directory →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-x-10 divide-y divide-line border-y border-line md:grid-cols-2">
              {siblingServices.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/services/${rel.slug}`}
                  className="group flex items-baseline justify-between gap-4 py-5"
                >
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-foreground transition-colors group-hover:text-accent-text">
                      {rel.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-secondary">{rel.description}</p>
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

      <CtaSection
        heading={`Ready to plan your ${svc.title.toLowerCase()} project?`}
        ctaLabel="Request a Quote"
        preset={{
          service: svc.contactService,
          message: `Interested in ${svc.title}. Please share scope and quote.`,
        }}
      />
    </>
  )
}
