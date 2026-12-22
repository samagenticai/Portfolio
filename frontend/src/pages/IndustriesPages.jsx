import { Link, useParams } from 'react-router-dom'
import IndustriesShowcase from '../components/IndustriesShowcase.jsx'
import CtaSection from '../components/ui/CtaSection.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SEO from '../components/ui/SEO.jsx'
import { industries } from '../data.js'
import { NotFoundPage } from './LegalAndNotFoundPages.jsx'

export function IndustriesPage({ onRequestQuote }) {
  return (
    <>
      <SEO
        title="Industries"
        path="/industries"
        description="Tailored web development, design, SEO and automation solutions for healthcare clinics, restaurants, real estate and retail e-commerce brands."
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Industries' },
        ]}
        eyebrow="Industries"
        title="Built around your industry."
        description="We understand how different businesses attract customers, manage operations and grow online."
      />

      <section className="bg-[#0C1526] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto w-full max-w-7xl">
          <IndustriesShowcase industries={industries} onRequestQuote={onRequestQuote} />
        </div>
      </section>

      <CtaSection />
    </>
  )
}

export function IndustryDetailPage() {
  const { slug } = useParams()
  const ind = industries.find((item) => item.slug === slug || item.id === slug)

  if (!ind) return <NotFoundPage />

  const others = industries.filter((item) => item.slug !== ind.slug)

  return (
    <>
      <SEO
        title={ind.title}
        path={`/industries/${ind.slug}`}
        description={ind.overview || ind.subtitle}
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Industries', to: '/industries' },
          { label: ind.title },
        ]}
        eyebrow={`Industry ${ind.code}`}
        title={ind.title}
        description={ind.subtitle}
        actions={
          <Link
            to="/contact"
            state={{
              inquiryPreset: {
                businessType: ind.businessPreset,
                service: ind.servicePreset,
                message: `Industry: ${ind.title} — Looking to build or upgrade our digital presence.`,
              },
            }}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
          >
            <span>Discuss Your {ind.shortLabel} Project ↗</span>
          </Link>
        }
      />

      <section className="bg-[#0C1526] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-[16px] bg-navy">
              <img
                src={ind.image}
                alt={ind.title}
                width="1200"
                height="750"
                className="aspect-[16/10] w-full object-cover object-center"
              />
            </div>
            <p className="text-[16px] leading-[1.7] text-secondary">{ind.overview}</p>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Tailored Solutions
            </p>
            <ul className="divide-y divide-line border-y border-line">
              {ind.solutions.map((item, idx) => (
                <li key={item} className="flex items-baseline gap-4 py-4 text-[15px] text-foreground">
                  <span className="text-xs font-semibold tabular-nums text-accent-text">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-canvas px-5 py-16 sm:px-6 lg:px-8 [html[data-theme='light']_&]:bg-white">
        <div className="mx-auto w-full max-w-7xl">
          <h2 className="mb-8 font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
            Other Industries
          </h2>
          <div className="grid grid-cols-1 divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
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
                <p className="mt-1 text-sm text-secondary">{item.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        preset={{
          businessType: ind.businessPreset,
          service: ind.servicePreset,
          message: `Industry: ${ind.title} — Interested in tailored digital solutions.`,
        }}
      />
    </>
  )
}
