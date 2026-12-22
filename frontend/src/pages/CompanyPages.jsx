import AboutStudio from '../components/AboutStudio.jsx'
import Contact from '../components/Contact.jsx'
import ProcessAndPackages from '../components/ProcessAndPackages.jsx'
import CtaSection from '../components/ui/CtaSection.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SEO from '../components/ui/SEO.jsx'
import { brand } from '../data.js'

export function AboutPage({ onRequestQuote }) {
  return (
    <>
      <SEO
        title="About"
        path="/about"
        description="Meet Syed Ahmad Mohayyudin, Founder & Lead Developer of Syed Ahmad Digital — a founder-led development, design, marketing and AI automation agency in Multan, Pakistan."
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About' },
        ]}
        eyebrow="About Syed Ahmad Digital"
        title="Founder-led engineering, honest collaboration."
        description="Based in Multan, Pakistan and collaborating remotely with businesses worldwide — focused on practical software, clean design and measurable digital growth."
      />

      <section className="bg-[#0C1526] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto w-full max-w-7xl">
          <AboutStudio />
        </div>
      </section>

      <section className="border-t border-line bg-canvas px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-white">
        <div className="mx-auto w-full max-w-7xl">
          <ProcessAndPackages onRequestQuote={onRequestQuote} />
        </div>
      </section>
    </>
  )
}

export function TeamPage() {
  const linkedinHref =
    brand.socials.find((s) => s.id === 'linkedin')?.href ||
    'https://www.linkedin.com/in/syed-ahmad-mohayyudin/'
  const githubHref =
    brand.socials.find((s) => s.id === 'github')?.href ||
    'https://github.com/samagenticai'

  return (
    <>
      <SEO
        title="Team & Collaboration Model"
        path="/team"
        description="How Syed Ahmad Digital works: founder-led development by Syed Ahmad Mohayyudin with transparent project-based specialists named before work begins."
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          { label: 'Team' },
        ]}
        eyebrow="Team & Model"
        title="Direct founder leadership, zero agency bloat."
        description="We stay transparent about who builds your project. You work directly with the founder on engineering and strategy, while vetted design and marketing specialists join per scope when needed."
      />

      <section className="bg-[#0C1526] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[380px] overflow-hidden rounded-[16px] bg-surface lg:max-w-none">
              <img
                src={brand.photo || '/founder.webp'}
                alt={`Syed Ahmad Mohayyudin — Founder & Lead Developer at ${brand.name}`}
                width="720"
                height="900"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                Founder &amp; Lead Developer
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-foreground">
                Syed Ahmad Mohayyudin
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.7] text-secondary">
                Leads architecture, full-stack MERN development, AI workflow integrations and direct client communication for every project at Syed Ahmad Digital.
              </p>
            </div>

            <div className="flex flex-wrap gap-5 border-y border-line py-4 text-sm font-medium">
              <a href={linkedinHref} target="_blank" rel="noreferrer" className="text-foreground hover:text-accent-text">
                LinkedIn ↗
              </a>
              <a href={githubHref} target="_blank" rel="noreferrer" className="text-foreground hover:text-accent-text">
                GitHub ↗
              </a>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-lg font-bold text-foreground">
                How specialist collaborators join projects
              </h3>
              <p className="text-[15px] leading-[1.7] text-secondary">
                Rather than listing fictional staff profiles, we collaborate with trusted graphic design and digital marketing specialists strictly on a per-project basis. Whenever a specialist joins your project, their role and deliverables are shared clearly in your proposal before work starts.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}

export function ContactPage({ inquiryPreset }) {
  return (
    <>
      <SEO
        title="Contact"
        path="/contact"
        description="Start a web development, custom software, design, SEO or AI automation project with Syed Ahmad Digital."
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact' },
        ]}
        eyebrow="Contact"
        title="Start a conversation."
        description="Share your project requirements or reach out directly on WhatsApp or email. Available Mon to Sat, 10:00 AM to 10:00 PM PKT."
      />

      <Contact inquiryPreset={inquiryPreset} embedded={false} />
    </>
  )
}
