import { Link } from 'react-router-dom'
import CtaSection from '../components/ui/CtaSection.jsx'
import FaqAccordion from '../components/ui/FaqAccordion.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SEO from '../components/ui/SEO.jsx'

const AUTOMATION_CAPABILITIES = [
  {
    no: '01',
    title: 'WhatsApp & Inquiry Routing',
    description:
      'Capture website briefs, qualify customer questions automatically and route urgent inquiries straight to your WhatsApp or team inbox.',
  },
  {
    no: '02',
    title: 'AI Chat & FAQ Assistants',
    description:
      'Deploy practical AI assistants trained on your real services, timings and menus so visitors receive accurate answers outside business hours.',
  },
  {
    no: '03',
    title: 'CRM, Forms & Sheet Sync',
    description:
      'Eliminate manual copy-pasting by connecting website forms, booking requests, spreadsheets and CRM pipelines into one reliable workflow.',
  },
  {
    no: '04',
    title: 'Internal Operations Automation',
    description:
      'Streamline quote preparation, follow-up reminders, reporting summaries and routine administrative tasks with clean custom scripts.',
  },
]

const AI_FAQS = [
  {
    q: 'Does AI automation replace our team or WhatsApp communication?',
    a: 'No. We build practical automations that handle repetitive capture, routing and common questions so your team can focus on real client conversations.',
  },
  {
    q: 'Can you integrate automation with our existing website?',
    a: 'Yes. We can connect forms, WhatsApp workflows, AI assistants and CRM sheets directly into a new website or an existing setup.',
  },
  {
    q: 'How do we know which workflow to automate first?',
    a: 'During discovery, we look at where your team repeats the same manual tasks daily and recommend starting with one focused, high-impact workflow.',
  },
]

export default function AiAutomationPage() {
  return (
    <>
      <SEO
        title="AI & Business Automation"
        path="/ai-automation"
        description="Practical AI assistants, WhatsApp lead routing and business workflow automation built by Syed Ahmad Digital."
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: 'AI & Automation' },
        ]}
        eyebrow="AI & Business Automation"
        title="Practical AI workflows that save daily hours."
        description="We combine full-stack web engineering with targeted AI automation — connecting your website, WhatsApp inquiries, CRM and internal operations cleanly."
        actions={
          <Link
            to="/contact"
            state={{
              inquiryPreset: {
                service: 'AI & Business Automation',
                message: 'Interested in AI & Business Automation for our workflows. Please share options.',
              },
            }}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-navy transition-colors hover:bg-[#47DEF2]"
          >
            <span>Discuss an Automation Workflow ↗</span>
          </Link>
        }
      />

      <section className="bg-[#0C1526] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-12 max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              Core Systems
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground">
              Where AI &amp; automation deliver immediate value.
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-line border-y border-line md:grid-cols-2 md:divide-y-0">
            {AUTOMATION_CAPABILITIES.map((cap, idx) => (
              <div
                key={cap.no}
                className={`py-8 md:p-8 ${
                  idx % 2 === 0 ? 'md:border-r md:border-line md:pl-0' : 'md:pr-0'
                } ${idx >= 2 ? 'md:border-t md:border-line' : ''}`}
              >
                <span className="font-display text-2xl font-extrabold tabular-nums text-accent-text">
                  {cap.no}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-foreground">
                  {cap.title}
                </h3>
                <p className="mt-2.5 max-w-lg text-[15px] leading-[1.68] text-secondary">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion
        items={AI_FAQS}
        id="ai-faq"
        heading="Questions about AI & automation."
        description="Honest answers about how we scope and integrate practical automation."
      />

      <CtaSection
        heading="Ready to streamline your business workflows?"
        preset={{
          service: 'AI & Business Automation',
          message: 'Interested in AI & Business Automation for our business.',
        }}
      />
    </>
  )
}
