import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { RevealFrame } from '../components/PortfolioShowcase.jsx'
import CtaSection from '../components/ui/CtaSection.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SEO from '../components/ui/SEO.jsx'
import {
  portfolioFilterCategories,
  projects as fallbackProjects,
  studioShowcaseItems,
} from '../data.js'
import { NotFoundPage } from './LegalAndNotFoundPages.jsx'

const PAGE_SIZE = 6

function DiagonalArrow({ className = 'h-4 w-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  )
}

function matchesCategory(item, categorySlug) {
  if (!categorySlug || categorySlug === 'all') return true
  if (Array.isArray(item.categories)) {
    return item.categories.includes(categorySlug)
  }
  return false
}

export function WorkPage({ projects = fallbackProjects }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawCategory = searchParams.get('category') || 'all'
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  // Combine verified builds and clearly distinguished concepts for category availability checks
  const allItems = useMemo(() => [...projects, ...studioShowcaseItems], [projects])

  // Only show filter tabs for categories with available projects (plus All Work)
  const availableCategories = useMemo(
    () =>
      portfolioFilterCategories.filter(
        (cat) => cat.slug === 'all' || allItems.some((item) => matchesCategory(item, cat.slug)),
      ),
    [allItems],
  )

  const activeCategoryMeta =
    portfolioFilterCategories.find((cat) => cat.slug === rawCategory) ||
    portfolioFilterCategories[0]

  const filteredVerified = useMemo(
    () => projects.filter((item) => matchesCategory(item, rawCategory)),
    [projects, rawCategory],
  )

  const filteredConcepts = useMemo(
    () => studioShowcaseItems.filter((item) => matchesCategory(item, rawCategory)),
    [rawCategory],
  )

  const visibleVerified = filteredVerified.slice(0, visibleCount)
  const hasMoreVerified = filteredVerified.length > visibleCount
  const totalMatches = filteredVerified.length + filteredConcepts.length

  const selectCategory = (slug) => {
    setVisibleCount(PAGE_SIZE)
    if (slug === 'all') {
      setSearchParams({}, { replace: false })
    } else {
      setSearchParams({ category: slug }, { replace: false })
    }
  }

  return (
    <>
      <SEO
        title={
          rawCategory !== 'all'
            ? `${activeCategoryMeta.label} | Work`
            : 'Our Work & Portfolio | Websites by Syed Ahmad'
        }
        path={rawCategory !== 'all' ? `/work?category=${rawCategory}` : '/work'}
        description="See websites and digital products built by Syed Ahmad Digital, including UMI’Z WORLD (Laila Shamsi), Grit Digital and Pulse Social: real projects with live results."
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Work' },
        ]}
        eyebrow="Portfolio"
        title="Explore our work."
        description="A collection of websites, digital products, creative designs and automation projects."
      />

      <section className="bg-[#0C1526] px-5 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-22 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto w-full max-w-7xl space-y-12 md:space-y-16">
          {/* Accessible Shareable Category Filter Bar */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2 border-b border-line pb-6"
          >
            {availableCategories.map((cat) => {
              const isActive = rawCategory === cat.slug
              return (
                <button
                  key={cat.slug}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectCategory(cat.slug)}
                  className={`min-h-[40px] rounded-[9px] px-4 py-2 text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    isActive
                      ? 'bg-brand font-semibold text-navy'
                      : 'border border-line text-secondary hover:border-line-strong hover:bg-surface hover:text-foreground'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>

          {/* Empty State for Direct Shareable Category URLs Without Public Case Studies Yet */}
          {totalMatches === 0 && (
            <div className="rounded-[16px] border border-line bg-canvas p-8 sm:p-12 [html[data-theme='light']_&]:bg-white">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                {activeCategoryMeta.label}
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
                No public case studies published in {activeCategoryMeta.label} yet.
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-[1.65] text-secondary">
                We only publish projects that are verified and authorized for public display. Browse all available work or explore our capabilities directly.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => selectCategory('all')}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] bg-brand px-5 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
                >
                  View All Work
                </button>
                {rawCategory === 'ai-automation' ? (
                  <Link
                    to="/ai-automation"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
                  >
                    Explore AI &amp; Automation →
                  </Link>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
                  >
                    Discuss a Project
                  </Link>
                )}
              </div>
            </div>
          )}

          {/* 1) Verified Client Work & Internal Products (Two-Column Editorial Grid) */}
          {visibleVerified.length > 0 && (
            <div className="space-y-12">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                    Client Work &amp; Internal Products
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
                    Verified builds
                  </h2>
                </div>
                <p className="text-[13.5px] text-secondary">
                  Showing {visibleVerified.length} of {filteredVerified.length}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:gap-x-14">
                {visibleVerified.map((item, idx) => {
                  const detailPath = `/work/${item.slug || item._id}`
                  return (
                    <RevealFrame
                      key={item._id || item.slug}
                      delay={(idx % 2) * 80}
                      className={idx % 2 === 1 ? 'md:mt-10' : ''}
                    >
                      <article className="group">
                        <Link
                          to={detailPath}
                          aria-label={`View ${item.title} project`}
                          className="block w-full overflow-hidden rounded-[16px] bg-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden">
                            <img
                              src={item.coverImage}
                              alt={`${item.title} (${item.category})`}
                              loading={idx < 2 ? 'eager' : 'lazy'}
                              width="1280"
                              height="800"
                              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                            />
                          </div>
                        </Link>

                        <div className="mt-5 flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-secondary">
                              {item.category} · <span className="text-accent-text">{item.projectType}</span>
                            </p>
                            <h3 className="mt-1.5 font-display text-[clamp(1.25rem,1.8vw,1.55rem)] font-bold leading-snug tracking-[-0.02em] text-foreground">
                              <Link
                                to={detailPath}
                                className="transition-colors hover:text-accent-text"
                              >
                                {item.title}
                              </Link>
                            </h3>
                            <p className="mt-2 text-[14.5px] leading-[1.6] text-secondary">
                              {item.shortDescription || item.workSummary || item.goal}
                            </p>
                          </div>

                          <Link
                            to={detailPath}
                            className="group/link mt-1 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[14px] font-medium text-foreground transition-colors hover:text-accent-text"
                          >
                            <span>View Project</span>
                            <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                          </Link>
                        </div>
                      </article>
                    </RevealFrame>
                  )
                })}
              </div>

              {hasMoreVerified && (
                <div className="flex justify-center pt-4">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-line-strong px-6 text-sm font-semibold text-foreground transition-colors hover:border-foreground hover:bg-surface"
                  >
                    Load More Projects ({filteredVerified.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 2) Clearly Separated Concept Projects */}
          {filteredConcepts.length > 0 && (
            <div className={visibleVerified.length > 0 ? 'border-t border-line pt-14 md:pt-16' : ''}>
              <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                    Concept Projects
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
                    Studio explorations &amp; frameworks
                  </h2>
                </div>
                <p className="text-[13.5px] text-secondary">
                  Internal concept work, distinct from client builds
                </p>
              </div>

              <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:gap-x-14">
                {filteredConcepts.map((concept, idx) => (
                  <RevealFrame key={concept._id} delay={(idx % 2) * 80}>
                    <article className="group">
                      <Link
                        to={`/work/${concept.slug}`}
                        aria-label={`View ${concept.title} concept`}
                        className="block w-full overflow-hidden rounded-[16px] bg-navy"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={concept.coverImage}
                            alt={`${concept.title} (Concept direction)`}
                            loading="lazy"
                            width="1280"
                            height="800"
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                          />
                        </div>
                      </Link>

                      <div className="mt-5 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-secondary">
                            {concept.category} · {concept.projectType}
                          </p>
                          <h3 className="mt-1.5 font-display text-xl font-bold tracking-[-0.02em] text-foreground">
                            <Link
                              to={`/work/${concept.slug}`}
                              className="transition-colors hover:text-accent-text"
                            >
                              {concept.title}
                            </Link>
                          </h3>
                          <p className="mt-2 text-[14.5px] leading-[1.6] text-secondary">
                            {concept.shortDescription}
                          </p>
                        </div>

                        <Link
                          to={`/work/${concept.slug}`}
                          className="group/link mt-1 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[14px] font-medium text-foreground transition-colors hover:text-accent-text"
                        >
                          <span>View Project</span>
                          <DiagonalArrow className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </Link>
                      </div>
                    </article>
                  </RevealFrame>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaSection
        heading="Have a project in mind?"
        preset={{ service: 'Website Development' }}
      />
    </>
  )
}

export function ProjectDetailPage({ projects = fallbackProjects }) {
  const { slug } = useParams()
  const allItems = [...projects, ...studioShowcaseItems]
  const project = allItems.find(
    (p) =>
      p.slug === slug ||
      p._id === slug ||
      (Array.isArray(p.legacySlugs) && p.legacySlugs.includes(slug)),
  )

  if (!project) return <NotFoundPage />

  const hasLiveUrl = Boolean(project.live && project.live.startsWith('http'))
  const relatedProjects = projects
    .filter((p) => (p.slug || p._id) !== (project.slug || project._id))
    .slice(0, 2)

  return (
    <>
      <SEO
        title={project.title}
        path={`/work/${project.slug || project._id}`}
        description={project.shortDescription || project.workSummary || project.goal}
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Work', to: '/work' },
          { label: project.title },
        ]}
        eyebrow={`${project.projectType || 'Project'} · ${project.category}`}
        title={project.title}
        description={project.shortDescription || project.goal}
        actions={
          <>
            {hasLiveUrl && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
              >
                <span>Visit Live Project ↗</span>
              </a>
            )}
            <Link
              to="/contact"
              state={{
                inquiryPreset: {
                  service: project.servicePreset || 'Website Development',
                  businessType: project.businessPreset || '',
                  message: `Interested in a project similar to ${project.title}.`,
                },
              }}
              className={`inline-flex min-h-[48px] items-center justify-center rounded-[10px] px-5 text-sm font-semibold transition-colors ${
                hasLiveUrl
                  ? 'border border-line-strong text-foreground hover:border-foreground hover:bg-surface'
                  : 'bg-brand text-navy hover:bg-[#47DEF2]'
              }`}
            >
              Start a Similar Project ↗
            </Link>
          </>
        }
      />

      <section className="bg-[#0C1526] px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto w-full max-w-7xl space-y-14">
          {/* Structured Metadata Strip: Industry, Project Type, Category, Year */}
          <dl className="grid grid-cols-2 gap-6 border-b border-line pb-8 sm:grid-cols-4">
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-secondary">
                Industry
              </dt>
              <dd className="mt-1.5 text-[14.5px] font-medium text-foreground">
                {project.industry}
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-secondary">
                Project Type
              </dt>
              <dd className="mt-1.5 text-[14.5px] font-medium text-accent-text">
                {project.projectType || 'Client Work'}
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-secondary">
                Category
              </dt>
              <dd className="mt-1.5 text-[14.5px] font-medium text-foreground">
                {project.category}
              </dd>
            </div>
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-secondary">
                Year
              </dt>
              <dd className="mt-1.5 text-[14.5px] font-medium tabular-nums text-foreground">
                {project.year || '2026'}
              </dd>
            </div>
          </dl>

          {/* Transparent Note (e.g., Branding alignment or paused external link) */}
          {(project.brandingNote || project.liveStatusNote) && (
            <p className="border-l-2 border-brand pl-4 text-[14px] leading-relaxed text-secondary">
              {project.brandingNote || project.liveStatusNote}
            </p>
          )}

          {/* Desktop & Mobile Screenshots */}
          {project.coverImage && (
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className={project.mobileImage ? 'lg:col-span-9' : 'lg:col-span-12'}>
                <figure>
                  <div className="overflow-hidden rounded-[16px] border border-line bg-navy">
                    <img
                      src={project.coverImage}
                      alt={`${project.title} desktop interface`}
                      width="1280"
                      height="800"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-xs text-secondary">
                    Desktop interface
                  </figcaption>
                </figure>
              </div>

              {project.mobileImage && (
                <div className="mx-auto w-full max-w-[260px] lg:col-span-3 lg:max-w-none">
                  <figure>
                    <div className="overflow-hidden rounded-[20px] border border-line bg-navy p-1.5">
                      <img
                        src={project.mobileImage}
                        alt={`${project.title} mobile interface`}
                        loading="lazy"
                        width="390"
                        height="780"
                        className="aspect-[9/18] w-full rounded-[15px] object-cover object-top"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-xs text-secondary">
                      Mobile interface
                    </figcaption>
                  </figure>
                </div>
              )}
            </div>
          )}

          {/* Case Study Editorial Narrative: Overview, Challenge, Solution, Features, Stack & Verified Outcomes */}
          <div className="grid grid-cols-1 gap-12 border-t border-line pt-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-10 lg:col-span-7">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  Project Overview
                </h2>
                <p className="mt-3 text-[16px] leading-[1.72] text-secondary">
                  {project.goal}
                </p>
              </div>

              {project.challenge && (
                <div className="border-t border-line pt-8">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                    Client Challenge &amp; Objective
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-[1.7] text-secondary">
                    {project.challenge}
                  </p>
                </div>
              )}

              {project.solution && (
                <div className="border-t border-line pt-8">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                    Our Solution
                  </h2>
                  <p className="mt-3 text-[15.5px] leading-[1.7] text-secondary">
                    {project.solution}
                  </p>
                </div>
              )}

              {project.verifiedOutcomes?.length > 0 && (
                <div className="border-t border-line pt-8">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                    Verified Outcomes
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {project.verifiedOutcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-3 text-[15px] leading-[1.65] text-foreground"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="space-y-10 lg:col-span-5">
              {(project.features?.length > 0 || project.deliverables?.length > 0) && (
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                    Main Features
                  </h2>
                  <ul className="mt-4 divide-y divide-line border-y border-line">
                    {(project.features || project.deliverables).map((feat, idx) => (
                      <li
                        key={feat}
                        className="flex items-baseline gap-4 py-3.5 text-[14.5px] leading-snug text-foreground"
                      >
                        <span className="text-xs font-semibold tabular-nums text-accent-text">
                          0{idx + 1}
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.techStack?.length > 0 && (
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                    Technology Stack
                  </h2>
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-y border-line py-4 text-[14px] font-medium text-foreground">
                    {project.techStack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="border-t border-line bg-canvas px-4 py-12 sm:px-6 sm:py-20 lg:px-8 [html[data-theme='light']_&]:bg-white">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
                Related Projects
              </h2>
              <Link to="/work" className="text-sm font-medium text-accent-text hover:underline">
                View All Work →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedProjects.map((item) => (
                <Link key={item._id} to={`/work/${item.slug || item._id}`} className="group block">
                  <div className="aspect-[16/10] overflow-hidden rounded-[14px] bg-navy">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      loading="lazy"
                      width="1280"
                      height="800"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.12em] text-secondary">
                    {item.category} · {item.projectType}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-foreground transition-colors group-hover:text-accent-text">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection
        eyebrow="Start a Similar Project"
        heading={`Want to build something like ${project.title}?`}
        description="Tell us about your goals and we will map out the architecture, scope and clear next steps."
        ctaLabel="Start a Similar Project"
        preset={{
          service: project.servicePreset || 'Website Development',
          businessType: project.businessPreset || '',
          message: `Interested in a build similar to ${project.title}.`,
        }}
      />
    </>
  )
}
