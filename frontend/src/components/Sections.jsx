import {
  faqs,
  industries,
  services,
} from '../data.js'
import AboutStudio from './AboutStudio.jsx'
import IndustriesShowcase from './IndustriesShowcase.jsx'
import ProcessAndPackages from './ProcessAndPackages.jsx'
import ServiceCards from './ServiceCards.jsx'
import FaqAccordion from './ui/FaqAccordion.jsx'
export { Hero, Portfolio } from './HeroAndPortfolio.jsx'
export { default as Contact } from './Contact.jsx'

export function Services({ onRequestQuote }) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="cv-auto pe relative overflow-x-clip border-t border-line bg-canvas px-5 py-20 sm:px-6 sm:py-24 md:py-28 lg:px-8 lg:py-32 [html[data-theme='light']_&]:bg-white"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12 max-w-2xl space-y-3 md:mb-16">
          <p className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-accent-text">
            Services
          </p>
          <h2
            id="services-heading"
            className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.032em] text-foreground"
          >
            What we do best.
          </h2>
          <p className="max-w-xl text-[clamp(1rem,1.2vw,1.125rem)] leading-[1.65] text-secondary">
            Everything your business needs to build, launch and grow its digital presence.
          </p>
        </div>

        <ServiceCards services={services} onRequestQuote={onRequestQuote} />
      </div>
    </section>
  )
}

export function Industries({ onRequestQuote }) {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="cv-auto pe relative overflow-x-clip border-t border-line bg-[#0C1526] px-5 py-20 sm:px-6 sm:py-24 md:py-28 lg:px-8 lg:py-32 [html[data-theme='light']_&]:bg-offwhite"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12 max-w-2xl space-y-3 md:mb-16">
          <p className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-accent-text">
            Industries
          </p>
          <h2
            id="industries-heading"
            className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.032em] text-foreground"
          >
            Built around your industry.
          </h2>
          <p className="max-w-xl text-[clamp(1rem,1.2vw,1.125rem)] leading-[1.65] text-secondary">
            We understand how different businesses attract customers, manage operations and grow.
          </p>
        </div>

        <IndustriesShowcase industries={industries} onRequestQuote={onRequestQuote} />
      </div>
    </section>
  )
}

export function Process({ onRequestQuote }) {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="cv-auto pe relative overflow-x-clip border-t border-line bg-canvas px-5 py-20 sm:px-6 sm:py-24 md:py-28 lg:px-8 lg:py-32 [html[data-theme='light']_&]:bg-white"
    >
      <div className="mx-auto w-full max-w-7xl">
        <ProcessAndPackages onRequestQuote={onRequestQuote} />
      </div>
    </section>
  )
}

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="cv-auto pe relative overflow-x-clip border-t border-line bg-[#0C1526] px-5 py-20 sm:px-6 sm:py-24 md:py-28 lg:px-8 lg:py-32 [html[data-theme='light']_&]:bg-offwhite"
    >
      <div className="mx-auto w-full max-w-7xl">
        <AboutStudio />
      </div>
    </section>
  )
}

export function FAQ() {
  return <FaqAccordion items={faqs} />
}
