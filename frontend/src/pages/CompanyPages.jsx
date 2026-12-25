import { Link } from 'react-router-dom'
import Contact from '../components/Contact.jsx'
import ProcessAndPackages from '../components/ProcessAndPackages.jsx'
import TeamMemberCard from '../components/TeamMemberCard.jsx'
import CtaSection from '../components/ui/CtaSection.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SEO from '../components/ui/SEO.jsx'
import { brand } from '../data.js'
import { collaborationSteps, publishedTeamMembers } from '../data/team.js'

const CORE_VALUES = [
  {
    no: '01',
    title: 'Direct Accountability',
    detail:
      'You speak directly with the person writing your code and shaping your strategy, with no hidden handoffs or bloated middle layers.',
  },
  {
    no: '02',
    title: 'Clarity Over Hype',
    detail:
      'We recommend the simplest reliable architecture for your stage of business instead of over-engineering or chasing buzzwords.',
  },
  {
    no: '03',
    title: 'Honest Scope & Communication',
    detail:
      'Clear written deliverables, realistic milestone planning and straightforward updates when decisions need your input.',
  },
  {
    no: '04',
    title: 'Built to Maintain & Grow',
    detail:
      'Clean semantic code, documented workflows and accounts you own so your digital foundation remains dependable long after launch.',
  },
]

const CAPABILITY_PILLARS = [
  {
    code: '01',
    title: 'Development Expertise',
    summary:
      'Full-stack web and custom software engineering focused on mobile performance, clean APIs and everyday reliability.',
    points: [
      'Responsive business websites, landing pages and full redesigns',
      'Full-stack MERN applications (MongoDB, Express, React, Node.js) and Next.js',
      'Custom e-commerce storefronts with structured catalogs and mobile checkout',
      'Internal portals, dashboards, booking tools, REST APIs and ongoing maintenance',
    ],
    links: [
      { label: 'Website Development →', to: '/services/website-development' },
      { label: 'Full Stack Development →', to: '/services/full-stack-development' },
    ],
  },
  {
    code: '02',
    title: 'Design & Marketing Capabilities',
    summary:
      'Cohesive visual systems and white-hat search foundations that help customers recognize, trust and find your business.',
    points: [
      'Website, mobile app and dashboard UI/UX design in Figma',
      'Brand identity, logos, restaurant menus, company profiles and social visuals',
      'Technical SEO, on-page structure, Local SEO and Google Business Profile setup',
      'Planned social media management, content calendars and conversion tuning',
    ],
    links: [
      { label: 'UI/UX Design →', to: '/services/ui-ux-design' },
      { label: 'Local SEO →', to: '/services/local-seo' },
    ],
  },
  {
    code: '03',
    title: 'AI & Automation Capabilities',
    summary:
      'Practical AI assistants and connected workflows that remove repetitive admin while preserving clear human oversight.',
    points: [
      'Grounded website AI chatbots and WhatsApp Business inquiry workflows',
      'n8n multi-step workflow automation connecting forms, email, sheets and CRMs',
      'Structured lead qualification, appointment routing and team handoff alerts',
      'Document intake processing and scheduled operational reporting',
    ],
    links: [
      { label: 'AI & Automation Hub →', to: '/ai-automation' },
      { label: 'n8n Automation →', to: '/services/n8n-automation' },
    ],
  },
]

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

export function AboutPage({ onRequestQuote }) {
  const linkedinHref =
    brand.socials.find((s) => s.id === 'linkedin')?.href ||
    'https://www.linkedin.com/in/syed-ahmad-mohayyudin/'
  const githubHref =
    brand.socials.find((s) => s.id === 'github')?.href ||
    'https://github.com/samagenticai'

  const canonicalUrl = `${brand.website}/about`
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: brand.name,
      url: brand.website,
      founder: {
        '@type': 'Person',
        name: 'Syed Ahmad Mohayyudin',
        jobTitle: 'Founder & Lead Developer',
        sameAs: [linkedinHref, githubHref],
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Multan',
        addressCountry: 'PK',
      },
      areaServed: ['Pakistan', 'Worldwide'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${brand.website}/` },
        { '@type': 'ListItem', position: 2, name: 'About', item: canonicalUrl },
      ],
    },
  ]

  return (
    <>
      <SEO
        title="About Syed Ahmad | Founder-Led Digital Agency in Multan"
        path="/about"
        description="Meet Syed Ahmad Digital, a founder-led digital agency based in Multan, Pakistan delivering websites, custom software, design, SEO and AI automation. Founded by Syed Ahmad Mohayyudin."
        jsonLd={schemas}
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About' },
        ]}
        eyebrow="About Syed Ahmad Digital"
        title="Meet Syed Ahmad Digital."
        description="A founder-led digital agency based in Multan, Pakistan, helping businesses build credible websites, custom software, cohesive brand visuals and practical AI workflows."
        actions={
          <>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
            >
              <span>Start a Project ↗</span>
            </Link>
            <Link
              to="/team"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
            >
              Meet the Team →
            </Link>
          </>
        }
      />

      {/* Agency Introduction & Founder Story */}
      <section
        aria-labelledby="founder-story-heading"
        className="bg-[#0C1526] px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <figure className="mx-auto max-w-[260px] sm:max-w-[360px] lg:max-w-none">
              <div className="overflow-hidden rounded-[16px] bg-surface">
                <img
                  src={brand.photo || '/founder.webp'}
                  alt="Syed Ahmad Mohayyudin, Founder & Lead Developer at Syed Ahmad Digital"
                  width="720"
                  height="900"
                  decoding="async"
                  fetchPriority="high"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>

              <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-line pt-4">
                <div>
                  <p className="font-display text-[17px] font-bold tracking-[-0.02em] text-foreground">
                    Syed Ahmad Mohayyudin
                  </p>
                  <p className="mt-0.5 text-[13.5px] text-secondary">
                    Founder &amp; Lead Developer
                  </p>
                </div>
                <span className="text-xs font-medium text-secondary">
                  Multan, Pakistan
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                Founder Story
              </p>
              <h2
                id="founder-story-heading"
                className="font-display text-[clamp(1.75rem,3vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground"
              >
                Built on direct engineering and practical business thinking.
              </h2>
              <p className="text-[15.5px] leading-[1.72] text-secondary">
                Syed Ahmad Digital was founded in Multan, Pakistan with a straightforward conviction: growing businesses deserve the same clean engineering, thoughtful design and technical reliability as international brands, without agency bloat, confusing jargon or disconnected freelancers.
              </p>
              <p className="text-[15.5px] leading-[1.72] text-secondary">
                As Founder &amp; Lead Developer, Syed Ahmad Mohayyudin works directly with founders, clinic owners, hospitality teams and startups across Pakistan and internationally, uniting full-stack MERN development, editorial UI/UX design, search foundations and practical AI workflow automation under one accountable roof.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 border-y border-line py-4 text-sm font-medium">
              <a
                href={linkedinHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-accent-text"
              >
                <span>LinkedIn</span>
                <DiagonalArrow />
              </a>
              <a
                href={githubHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-accent-text"
              >
                <span>GitHub</span>
                <DiagonalArrow />
              </a>
              <Link
                to="/work"
                className="text-accent-text transition-colors hover:text-foreground"
              >
                Explore Verified Work →
              </Link>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 gap-8 pt-2 sm:grid-cols-2">
              <div className="space-y-2.5 border-t border-line pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  Our Mission
                </p>
                <p className="text-[15px] leading-[1.68] text-foreground">
                  Make clean web engineering, thoughtful design and practical AI automation accessible to ambitious businesses, delivered with direct communication and transparent scope.
                </p>
              </div>
              <div className="space-y-2.5 border-t border-line pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                  Our Vision
                </p>
                <p className="text-[15px] leading-[1.68] text-foreground">
                  Become a long-term digital partner for businesses in Pakistan and worldwide, known for dependable software, honest guidance and work that continues performing after launch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach & Core Values */}
      <section
        aria-labelledby="values-heading"
        className="border-t border-line bg-canvas px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-white"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-4 lg:sticky lg:top-28 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Our Approach &amp; Values
            </p>
            <h2
              id="values-heading"
              className="font-display text-[clamp(1.75rem,3vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground"
            >
              Thoughtful systems over rushed templates.
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-secondary">
              Before writing code or designing layouts, we focus on how your customers find you, what questions they ask and where your team loses time. Every visual decision and technical choice exists to serve those real business goals.
            </p>
          </div>

          <ol className="divide-y divide-line border-y border-line lg:col-span-7">
            {CORE_VALUES.map((val) => (
              <li key={val.no} className="flex items-baseline gap-5 py-6">
                <span className="text-xs font-semibold tabular-nums text-accent-text">
                  {val.no}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[18px] font-bold tracking-[-0.015em] text-foreground">
                    {val.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.65] text-secondary">
                    {val.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Three Capability Pillars: Development, Design & Marketing, AI & Automation */}
      <section
        aria-labelledby="capabilities-heading"
        className="border-t border-line bg-[#0C1526] px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite"
      >
        <div className="mx-auto w-full max-w-7xl space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              What We Bring Together
            </p>
            <h2
              id="capabilities-heading"
              className="font-display text-[clamp(1.75rem,3vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground"
            >
              Development, design, marketing and AI under one roof.
            </h2>
          </div>

          <div className="divide-y divide-line">
            {CAPABILITY_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="grid grid-cols-1 gap-8 py-10 first:pt-2 last:pb-2 lg:grid-cols-12 lg:gap-12"
              >
                <div className="space-y-3 lg:col-span-5">
                  <span className="text-xs font-semibold tabular-nums text-accent-text">
                    {pillar.code}
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] leading-[1.68] text-secondary">{pillar.summary}</p>
                  <div className="flex flex-wrap gap-5 pt-2 text-sm font-semibold">
                    {pillar.links.map((l) => (
                      <Link
                        key={l.to}
                        to={l.to}
                        className="text-accent-text transition-colors hover:text-foreground"
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <ul className="divide-y divide-line border-y border-line lg:col-span-7">
                  {pillar.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-3 py-4 text-[15px] leading-[1.6] text-foreground"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Process */}
      <section
        aria-labelledby="process-heading"
        className="border-t border-line bg-canvas px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-white"
      >
        <div className="mx-auto w-full max-w-7xl">
          <ProcessAndPackages onRequestQuote={onRequestQuote} />
        </div>
      </section>

      {/* Contact CTA */}
      <CtaSection
        eyebrow="Work With Us"
        heading="Ready to discuss your website, software or automation project?"
        description="Share your requirements and we will reply directly with a clear scope and recommended next step."
      />
    </>
  )
}

export function TeamPage() {
  const canonicalUrl = `${brand.website}/team`
  const founder = publishedTeamMembers.find((m) => m.isFounder) || publishedTeamMembers[0]
  const isFounderOnly = publishedTeamMembers.length <= 1

  const schemas = [
    ...(founder
      ? [
        {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: founder.fullName,
          jobTitle: founder.designation,
          worksFor: {
            '@type': 'ProfessionalService',
            name: brand.name,
            url: brand.website,
          },
          sameAs: [founder.linkedin, founder.github].filter(Boolean),
        },
      ]
      : []),
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${brand.website}/` },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${brand.website}/about` },
        { '@type': 'ListItem', position: 3, name: 'Team', item: canonicalUrl },
      ],
    },
  ]

  return (
    <>
      <SEO
        title="Our Team — The People Behind Syed Ahmad Digital"
        path="/team"
        description="The people behind Syed Ahmad Digital. Founder-led development by Syed Ahmad Mohayyudin with transparent project-based specialist collaboration."
        jsonLd={schemas}
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About', to: '/about' },
          { label: 'Our Team' },
        ]}
        eyebrow="Our Team"
        title="The people behind our work."
        description="We believe in complete transparency about who builds your project: founder-led technical ownership paired with vetted project-based specialists whenever a scope requires them."
      />

      {/* Verified Published Team Cards */}
      <section
        aria-labelledby="team-profiles-heading"
        className="bg-[#0C1526] px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite"
      >
        <div className="mx-auto w-full max-w-7xl">
          <h2 id="team-profiles-heading" className="sr-only">
            Team leadership and members
          </h2>

          {isFounderOnly && founder ? (
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left: Editorial Founder Portrait & Profile (Zero Box/Overlay Chrome) */}
              <div className="mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none">
                <TeamMemberCard member={founder} />
              </div>

              {/* Right: Open Editorial Explanation of Project-Based Collaboration */}
              <div className="min-w-0 space-y-8 lg:col-span-7 lg:pt-2">
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                    Founder-Led Studio Model
                  </p>
                  <h3 className="font-display text-[clamp(1.65rem,2.7vw,2.35rem)] font-extrabold leading-[1.12] tracking-[-0.028em] text-foreground">
                    Direct technical ownership, backed by vetted project specialists.
                  </h3>
                  <p className="max-w-2xl text-[15.5px] leading-[1.72] text-secondary">
                    We only publish real, verified team members here. Every web, software and AI automation build is led directly by Syed Ahmad Mohayyudin from Multan, Pakistan. When a project needs dedicated graphic design or marketing execution, trusted specialists join per scope with clear transparency upfront.
                  </p>
                </div>

                <ol className="divide-y divide-line border-y border-line">
                  {collaborationSteps.map((step) => (
                    <li key={step.no} className="flex items-baseline gap-5 py-5">
                      <span className="text-xs font-semibold tabular-nums text-accent-text">
                        {step.no}
                      </span>
                      <div className="min-w-0">
                        <h4 className="font-display text-[17px] font-bold tracking-[-0.015em] text-foreground">
                          {step.title}
                        </h4>
                        <p className="mt-1.5 text-[14.5px] leading-[1.65] text-secondary">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
                  >
                    <span>Start a Conversation</span>
                    <DiagonalArrow className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/about"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-line-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-surface"
                  >
                    More About the Agency →
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {publishedTeamMembers.map((member) => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          )}
        </div>
      </section>

      {!isFounderOnly && (
        <section
          aria-labelledby="collaboration-heading"
          className="border-t border-line bg-canvas px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-white"
        >
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
                Collaboration Model
              </p>
              <h2
                id="collaboration-heading"
                className="font-display text-[clamp(1.75rem,3vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground"
              >
                How project-based collaboration works.
              </h2>
              <p className="text-[15.5px] leading-[1.7] text-secondary">
                We operate transparently as a founder-led agency based in Multan, Pakistan, pairing core engineering with project specialists when deliverables benefit from them.
              </p>
            </div>

            <ol className="divide-y divide-line border-y border-line lg:col-span-7">
              {collaborationSteps.map((step) => (
                <li key={step.no} className="flex items-baseline gap-5 py-6">
                  <span className="text-xs font-semibold tabular-nums text-accent-text">
                    {step.no}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[18px] font-bold tracking-[-0.015em] text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.65] text-secondary">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <CtaSection
        eyebrow="Work Directly With Us"
        heading="Have a project you want to plan directly with the founder?"
        description="Send your brief or message us on WhatsApp, and we will respond clearly with scope and next steps."
      />
    </>
  )
}

export function ContactPage({ inquiryPreset }) {
  return (
    <>
      <SEO
        title="Contact Syed Ahmad Digital — Start Your Project"
        path="/contact"
        description="Start a web development, custom software, design, SEO or AI automation project with Syed Ahmad Digital. Message Syed Ahmad on WhatsApp or email for a free quote."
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
