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
      className="cv-auto pe relative border-t border-line bg-canvas px-4 py-12 sm:px-6 sm:py-20 md:py-24 lg:px-8 lg:py-28 [html[data-theme='light']_&]:bg-white"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-7 max-w-2xl space-y-2 sm:mb-12 sm:space-y-3 md:mb-14">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-text sm:text-[12.5px]">
            Services
          </p>
          <h2
            id="services-heading"
            className="font-display text-[clamp(1.625rem,3.6vw,3.15rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground"
          >
            What we do best.
          </h2>
          <p className="max-w-xl text-[15px] leading-[1.6] text-secondary sm:text-[clamp(1rem,1.2vw,1.125rem)] sm:leading-[1.65]">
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
      className="cv-auto pe relative border-t border-line bg-[#0C1526] px-4 py-12 sm:px-6 sm:py-20 md:py-24 lg:px-8 lg:py-28 [html[data-theme='light']_&]:bg-offwhite"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-7 max-w-2xl space-y-2 sm:mb-12 sm:space-y-3 md:mb-14">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-text sm:text-[12.5px]">
            Industries
          </p>
          <h2
            id="industries-heading"
            className="font-display text-[clamp(1.625rem,3.6vw,3.15rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground"
          >
            Built around your industry.
          </h2>
          <p className="max-w-xl text-[15px] leading-[1.6] text-secondary sm:text-[clamp(1rem,1.2vw,1.125rem)] sm:leading-[1.65]">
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
      className="cv-auto pe relative border-t border-line bg-canvas px-4 py-12 sm:px-6 sm:py-20 md:py-24 lg:px-8 lg:py-28 [html[data-theme='light']_&]:bg-white"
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
      className="cv-auto pe relative border-t border-line bg-[#0C1526] px-4 py-12 sm:px-6 sm:py-20 md:py-24 lg:px-8 lg:py-28 [html[data-theme='light']_&]:bg-offwhite"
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
