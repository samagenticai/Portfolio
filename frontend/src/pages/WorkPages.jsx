import { Link, useParams } from 'react-router-dom'
import PortfolioShowcase from '../components/PortfolioShowcase.jsx'
import CtaSection from '../components/ui/CtaSection.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SEO from '../components/ui/SEO.jsx'
import { projects as fallbackProjects } from '../data.js'
import { NotFoundPage } from './LegalAndNotFoundPages.jsx'

export function WorkPage({ projects = fallbackProjects, onRequestQuote }) {
  return (
    <>
      <SEO
        title="Selected Work"
        path="/work"
        description="Explore live client websites, MERN e-commerce platforms, web applications and studio concepts built by Syed Ahmad Digital."
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Work' },
        ]}
        eyebrow="Selected Work"
        title="Projects we're proud of."
        description="Real client builds live in production, alongside clearly separated internal design and growth concepts."
      />

      <section className="bg-[#0C1526] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto w-full max-w-7xl">
          <PortfolioShowcase projects={projects} onRequestQuote={onRequestQuote} />
        </div>
      </section>

      <CtaSection
        heading="Want results like these for your business?"
        preset={{ service: 'Website Development' }}
      />
    </>
  )
}

export function ProjectDetailPage({ projects = fallbackProjects }) {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug || p._id === slug)

  if (!project) return <NotFoundPage />

  const otherProjects = projects.filter((p) => (p.slug || p._id) !== (project.slug || project._id))

  return (
    <>
      <SEO
        title={project.title}
        path={`/work/${project.slug || project._id}`}
        description={project.workSummary || project.goal}
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Work', to: '/work' },
          { label: project.title },
        ]}
        eyebrow={`${project.industry} · ${project.country || project.year}`}
        title={project.title}
        description={project.goal}
        actions={
          <>
            {project.live && project.live !== '#' && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
              >
                <span>Visit Live Site ↗</span>
              </a>
            )}
            <Link
              to="/contact"
              state={{
                inquiryPreset: {
                  service: project.servicePreset || 'Website Development',
                  message: `Interested in a project similar to ${project.title}.`,
                },
              }}
              className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
            >
              Build Something Similar
            </Link>
          </>
        }
      />

      <section className="bg-[#0C1526] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto w-full max-w-7xl space-y-14">
          {/* Main Project Preview */}
          {project.coverImage && (
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className={project.mobileImage ? 'lg:col-span-9' : 'lg:col-span-12'}>
                <div className="overflow-hidden rounded-[16px] border border-line bg-navy">
                  <img
                    src={project.coverImage}
                    alt={`${project.title} desktop showcase`}
                    width="1280"
                    height="800"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
              </div>

              {project.mobileImage && (
                <div className="mx-auto w-full max-w-[260px] lg:col-span-3 lg:max-w-none">
                  <div className="overflow-hidden rounded-[20px] border border-line bg-navy p-1.5">
                    <img
                      src={project.mobileImage}
                      alt={`${project.title} mobile showcase`}
                      loading="lazy"
                      width="390"
                      height="780"
                      className="aspect-[9/18] w-full rounded-[15px] object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Case Study Breakdown */}
          <div className="grid grid-cols-1 gap-10 border-t border-line pt-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                Project Overview
              </p>
              <p className="text-[16px] leading-[1.7] text-secondary">
                {project.workSummary || project.goal}
              </p>

              {project.ourWork?.length > 0 && (
                <div className="divide-y divide-line border-y border-line pt-2">
                  {project.ourWork.map((part) => (
                    <div key={part.area} className="py-4">
                      <h3 className="font-display text-base font-bold text-foreground">
                        {part.area}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-secondary">{part.detail}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                Deliverables
              </p>
              <ul className="space-y-3">
                {(project.deliverables || []).map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] text-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {otherProjects.length > 0 && (
        <section className="border-t border-line bg-canvas px-5 py-16 sm:px-6 lg:px-8 [html[data-theme='light']_&]:bg-white">
          <div className="mx-auto w-full max-w-7xl">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
                More Selected Work
              </h2>
              <Link to="/work" className="text-sm font-medium text-accent-text hover:underline">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {otherProjects.map((item) => (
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
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground transition-colors group-hover:text-accent-text">
                    {item.title}
                  </h3>
                  <p className="text-sm text-secondary">{item.industry}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaSection
        preset={{
          service: project.servicePreset || 'Website Development',
          message: `Interested in a build similar to ${project.title}.`,
        }}
      />
    </>
  )
}
