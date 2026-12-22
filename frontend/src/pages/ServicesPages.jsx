import { Link, useParams } from 'react-router-dom'
import ServiceCards from '../components/ServiceCards.jsx'
import CtaSection from '../components/ui/CtaSection.jsx'
import FaqAccordion from '../components/ui/FaqAccordion.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SEO from '../components/ui/SEO.jsx'
import { faqs, services } from '../data.js'
import { NotFoundPage } from './LegalAndNotFoundPages.jsx'

export function ServicesPage({ onRequestQuote }) {
  return (
    <>
      <SEO
        title="Services"
        path="/services"
        description="Website development, custom software, e-commerce, UI/UX design, SEO, digital marketing and AI automation services by Syed Ahmad Digital."
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
        ]}
        eyebrow="Services"
        title="Capabilities built for real business growth."
        description="From high-performing websites and custom full-stack software to UI/UX design, SEO and practical AI automation — handled directly by one focused team."
        actions={
          <Link
            to="/ai-automation"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
          >
            <span>Explore AI &amp; Automation →</span>
          </Link>
        }
      />

      <section className="bg-canvas px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-white">
        <div className="mx-auto w-full max-w-7xl">
          <ServiceCards services={services} onRequestQuote={onRequestQuote} />
        </div>
      </section>

      <FaqAccordion items={faqs.slice(0, 5)} id="services-faq" />
      <CtaSection />
    </>
  )
}

export function ServiceDetailPage() {
  const { slug } = useParams()
  const svc = services.find((item) => item.slug === slug)

  if (!svc) return <NotFoundPage />

  const otherServices = services.filter((item) => item.slug !== svc.slug).slice(0, 3)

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
          { label: svc.title },
        ]}
        eyebrow={`Service ${svc.code}`}
        title={svc.title}
        description={svc.description}
        actions={
          <Link
            to="/contact"
            state={{
              inquiryPreset: {
                service: svc.title,
                message: `Interested in ${svc.title}. Please share approach and quote.`,
              },
            }}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
          >
            <span>Discuss {svc.shortLabel} Project ↗</span>
          </Link>
        }
      />

      <section className="bg-[#0C1526] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-7">
            {svc.previewImage && (
              <div className="overflow-hidden rounded-[16px] border border-line bg-navy">
                <img
                  src={svc.previewImage}
                  alt={svc.title}
                  width="1280"
                  height="800"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            )}

            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
                How we approach {svc.title.toLowerCase()}
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-secondary">{svc.overview}</p>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="border-t border-line pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                Key Deliverables
              </p>
              <ul className="mt-4 divide-y divide-line border-b border-line">
                {svc.items.map((point, idx) => (
                  <li key={point} className="flex items-baseline gap-4 py-3.5 text-[15px] text-foreground">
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
                  Built For
                </p>
                <ul className="mt-3 space-y-2">
                  {svc.idealFor.map((audience) => (
                    <li key={audience} className="flex items-center gap-2.5 text-[14.5px] text-secondary">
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

      {/* Related Services */}
      <section className="border-t border-line bg-canvas px-5 py-16 sm:px-6 lg:px-8 [html[data-theme='light']_&]:bg-white">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
              Explore other services
            </h2>
            <Link to="/services" className="text-sm font-medium text-accent-text hover:underline">
              All services →
            </Link>
          </div>
          <div className="grid grid-cols-1 divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {otherServices.map((rel) => (
              <Link
                key={rel.slug}
                to={`/services/${rel.slug}`}
                className="group block py-6 md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <span className="text-xs font-semibold tabular-nums text-accent-text">
                  {rel.code}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-foreground transition-colors group-hover:text-accent-text">
                  {rel.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary">{rel.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        heading={`Ready to plan your ${svc.shortLabel.toLowerCase()} project?`}
        preset={{
          service: svc.title,
          message: `Interested in ${svc.title}. Please share scope options.`,
        }}
      />
    </>
  )
}
