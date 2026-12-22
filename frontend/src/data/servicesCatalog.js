// Centralized 9-category Services Directory for Syed Ahmad Digital.
// Every service includes a `published` boolean so unconfirmed offerings remain
// hidden from public pages until reviewed and approved by the agency founder.

function toSlug(title) {
  return title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function makeItem(
  category,
  title,
  description,
  {
    slug,
    published = true,
    reviewNote = '',
    deliverables = null,
  } = {},
) {
  return {
    slug: slug || toSlug(title),
    title,
    description,
    categoryId: category.id,
    categoryTitle: category.title,
    categoryCode: category.code,
    contactService: category.contactService,
    previewImage: category.previewImage,
    previewType: category.previewType,
    published,
    reviewStatus: published ? 'verified' : 'needs_review',
    reviewNote,
    deliverables: deliverables || category.defaultDeliverables,
  }
}

const RAW_CATEGORIES = [
  {
    id: 'web-development',
    code: '01',
    title: 'Web Development',
    shortTitle: 'Web Dev',
    summary:
      'Fast, responsive websites and full-stack web platforms built with clean code, modern frameworks and reliable APIs.',
    contactService: 'Website & Software Development',
    previewImage: '/portfolio/grit-digital.webp',
    previewType: 'image',
    defaultDeliverables: [
      'Responsive, mobile-first layout engineered for speed',
      'Clean semantic markup and technical SEO setup',
      'Lead forms, WhatsApp and third-party integrations',
      'Production deployment and handover documentation',
    ],
    items: [
      ['Business Website Development', 'Credible, conversion-focused websites built for growing companies and service brands.'],
      ['Full Stack Web Development', 'End-to-end web applications uniting responsive interfaces with secure server backends.'],
      ['MERN Stack Development', 'Modern web apps engineered with MongoDB, Express, React and Node.js.'],
      ['React.js Development', 'Interactive single-page and multi-page React applications with clean component architecture.'],
      ['Next.js Development', 'SEO-focused React applications built for fast rendering and scalable routing.'],
      [
        'WordPress Development',
        'Custom WordPress business websites and content-managed themes.',
        { published: false, reviewNote: 'Unconfirmed CMS stack — confirm WordPress delivery workflow before publishing.' },
      ],
      ['Landing Page Development', 'Focused campaign and service landing pages structured to turn visitors into inquiries.'],
      ['Website Redesign', 'Modernizing outdated websites for stronger typography, speed, mobile usability and trust.'],
      ['Frontend Development', 'Accessible, responsive UI engineering with Tailwind CSS and modern JavaScript.'],
      ['Backend Development', 'Structured Node.js and Express servers, authentication and data persistence.'],
      ['REST API Development', 'Clean, well-documented JSON APIs designed for web apps and external clients.'],
      ['Third-Party API Integration', 'Reliable connections to CRMs, payment processors, messaging tools and web services.'],
    ],
  },
  {
    id: 'custom-software-development',
    code: '02',
    title: 'Custom Software Development',
    shortTitle: 'Custom Software',
    summary:
      'Tailored internal tools, SaaS products, portals and operational dashboards built around how your team actually works.',
    contactService: 'Website & Software Development',
    previewImage: '/portfolio/pulse-social.webp',
    previewType: 'image',
    defaultDeliverables: [
      'Workflow discovery and clean database schema design',
      'Role-based dashboards, portals and access controls',
      'Tested full-stack APIs and responsive interface',
      'Cloud deployment and post-launch technical support',
    ],
    items: [
      ['Custom Business Software', 'Purpose-built web software tailored to your company operations and daily workflows.'],
      ['SaaS Development', 'Multi-user web software products with onboarding, user roles and scalable architecture.'],
      ['CRM Development', 'Custom lead tracking, client pipelines and follow-up tools shaped around your sales process.'],
      [
        'ERP Solutions',
        'Multi-department enterprise resource planning platforms across finance, HR and operations.',
        { published: false, reviewNote: 'Enterprise ERP scope unconfirmed — confirm capacity before publishing.' },
      ],
      ['POS Systems', 'Browser-based point-of-sale tools for billing, receipts and daily counter sales.'],
      ['Inventory Management Systems', 'Real-time stock tracking, low-stock alerts and product movement records.'],
      ['Learning Management Systems', 'Structured portals for courses, student progress, assignments and resources.'],
      ['Admin Dashboards', 'Clean operational control panels for managing users, content, orders and metrics.'],
      ['Booking and Appointment Systems', 'Online scheduling and inquiry flows built for clinics, salons and service teams.'],
      ['Employee Management Systems', 'Internal records for staff schedules, attendance tracking and team directories.'],
      ['Business Reporting Dashboards', 'Clear visual summaries of sales, inquiries and operational data in one view.'],
      ['Customer Portals', 'Authenticated self-service spaces where clients track projects, orders or requests.'],
    ],
  },
  {
    id: 'ecommerce',
    code: '03',
    title: 'E-Commerce',
    shortTitle: 'E-Commerce',
    summary:
      'Mobile-first online storefronts, structured product catalogs and smooth order flows designed for everyday retail.',
    contactService: 'E-Commerce Development',
    previewImage: '/portfolio/laila-shamsi-desktop.webp',
    previewType: 'image',
    defaultDeliverables: [
      'Mobile-first storefront and structured collection pages',
      'Catalog, variant and inventory administration',
      'Streamlined cart, checkout and order notifications',
      'Speed optimization and post-launch store support',
    ],
    items: [
      ['Custom E-Commerce Development', 'Bespoke MERN and React online stores crafted for brand presentation and mobile speed.'],
      [
        'Shopify Development',
        'Custom Shopify storefronts, theme refinement and store configuration.',
        { published: false, reviewNote: 'Confirm active Shopify theme/Liquid capability before publishing.' },
      ],
      [
        'WooCommerce Development',
        'WordPress WooCommerce online stores and plugin configuration.',
        { published: false, reviewNote: 'Confirm active WordPress/WooCommerce delivery before publishing.' },
      ],
      ['Product Catalog Systems', 'Organized collections, filtering, search and clean product detail architecture.'],
      ['Payment Gateway Integration', 'Secure checkout integrations with supported local and international payment providers.'],
      ['Order Management Systems', 'Clear admin workflows for reviewing orders, statuses and customer fulfillment.'],
      [
        'Multi-Vendor Marketplaces',
        'Complex multi-seller marketplace platforms with split payouts and vendor portals.',
        { published: false, reviewNote: 'Large multi-vendor marketplace scope unconfirmed — review before publishing.' },
      ],
      ['E-Commerce Maintenance', 'Ongoing catalog updates, seasonal banners, bug fixes and store performance checks.'],
      ['E-Commerce Conversion Optimization', 'Refining product pages, mobile navigation and checkout flows to reduce drop-offs.'],
    ],
  },
  {
    id: 'ai-automation',
    code: '04',
    title: 'AI & Automation',
    shortTitle: 'AI & Automation',
    summary:
      'Practical AI assistants and connected business workflows that capture leads, answer inquiries and cut repetitive manual work.',
    contactService: 'AI & Business Automation',
    previewImage: null,
    previewType: 'automation',
    defaultDeliverables: [
      'Audit of repetitive tasks and automation architecture',
      'Configured AI prompts, guardrails and workflow logic',
      'Direct integration with website, WhatsApp, email or CRM',
      'Testing, monitoring setup and team walkthrough',
    ],
    items: [
      ['AI Chatbot Development', 'Custom website chat assistants trained on your approved services and FAQs.'],
      ['AI Agents', 'Task-focused AI agents that classify inquiries, prepare drafts and trigger approved actions.'],
      ['Customer Support Automation', 'Instant first-line responses and ticket routing with seamless handoff to your team.'],
      ['WhatsApp Business Automation', 'Structured WhatsApp inquiry capture, instant replies and appointment routing.'],
      ['AI Website Integration', 'Embedding practical AI search, assistants and smart forms directly into your website.'],
      ['n8n Workflow Automation', 'Visual, reliable multi-step automations connecting your web apps and internal tools.'],
      ['CRM Automation', 'Automatic lead logging, tagging and follow-up reminders from website and chat forms.'],
      ['Email Automation', 'Automated inquiry confirmations, internal alerts and structured follow-up sequences.'],
      ['Lead Management Automation', 'Capturing, qualifying and routing incoming leads to the right person instantly.'],
      ['Appointment Automation', 'Automated booking confirmations, reminders and schedule syncing for clinics and services.'],
      ['Business Process Automation', 'Replacing repetitive copy-paste tasks across forms, sheets and operational apps.'],
      ['AI Document Processing', 'Extracting structured details from forms, briefs and business documents automatically.'],
      ['AI Knowledge Assistants', 'Internal Q&A assistants grounded in your company guides, SOPs and product specs.'],
      ['Reporting Automation', 'Scheduled operational summaries delivered automatically to email or team channels.'],
    ],
  },
  {
    id: 'ui-ux-design',
    code: '05',
    title: 'UI/UX Design',
    shortTitle: 'UI/UX Design',
    summary:
      'Clear, editorial digital interfaces, wireframes and reusable design systems engineered for effortless usability.',
    contactService: 'UI/UX & Graphic Design',
    previewImage: null,
    previewType: 'design',
    defaultDeliverables: [
      'User flow mapping and clean wireframe architecture',
      'High-contrast desktop and mobile UI screens',
      'Reusable typography, color and component guidelines',
      'Developer-ready assets and interaction specifications',
    ],
    items: [
      ['Website UI/UX Design', 'Editorial, conversion-focused website layouts designed for clarity across every viewport.'],
      ['Mobile Application UI Design', 'Thumb-friendly, modern mobile interface screens with clean visual hierarchy.'],
      ['Figma Design', 'Organized Figma design files ready for collaborative review and frontend implementation.'],
      ['Wireframing', 'Low-fidelity structural blueprints that align page hierarchy before visual styling begins.'],
      ['Interactive Prototyping', 'Clickable flow previews to test navigation and user journeys prior to development.'],
      ['Dashboard Design', 'Clear, low-clutter layouts for admin panels, analytics views and operational software.'],
      ['Design Systems', 'Cohesive palettes, typography scales and reusable UI components that keep products consistent.'],
      ['UI/UX Audits', 'Practical usability, accessibility and responsive layout reviews with prioritized fixes.'],
    ],
  },
  {
    id: 'graphic-design-branding',
    code: '06',
    title: 'Graphic Design & Branding',
    shortTitle: 'Design & Brand',
    summary:
      'Cohesive visual identities, brand collateral, restaurant menus and social creatives built for instant credibility.',
    contactService: 'UI/UX & Graphic Design',
    previewImage: null,
    previewType: 'design',
    defaultDeliverables: [
      'Print-ready and web-optimized design files',
      'Consistent brand typography and palette alignment',
      'Editable source assets upon project completion',
      'Clean layouts tailored for digital and print formats',
    ],
    items: [
      ['Logo Design', 'Clean, memorable wordmarks and monograms built to scale from favicons to signage.'],
      ['Brand Identity', 'Unified visual direction covering logo usage, colors, typography and brand tone.'],
      ['Social Media Post Design', 'Consistent branded posts, carousels and announcements for active social channels.'],
      ['Business Cards', 'Minimal, print-ready business card layouts aligned with your brand identity.'],
      ['Flyers and Brochures', 'Structured promotional flyers and multi-fold brochures designed for clear reading.'],
      ['Restaurant Menu Design', 'Scannable digital and print menu layouts tailored for cafés and restaurants.'],
      ['Company Profiles', 'Polished PDF and presentation profiles showcasing your services and capabilities.'],
      [
        'Packaging Design',
        'Print die-line and physical product packaging design for retail goods.',
        { published: false, reviewNote: 'Confirm physical print die-line packaging capability before publishing.' },
      ],
      ['Banner Design', 'Web hero banners, storefront graphics and promotional display layouts.'],
      ['Advertising Creatives', 'Clean, legible static visuals formatted for digital ad placements and promotions.'],
    ],
  },
  {
    id: 'seo',
    code: '07',
    title: 'Search Engine Optimization',
    shortTitle: 'SEO',
    summary:
      'Technical and on-page SEO foundations, local Google visibility and structured content optimization for lasting organic discovery.',
    contactService: 'SEO & Digital Marketing',
    previewImage: null,
    previewType: 'marketing',
    defaultDeliverables: [
      'Semantic metadata, canonicals, sitemaps and schema markup',
      'Keyword and competitor opportunity mapping',
      'Google Search Console and analytics verification',
      'Clear action report of fixes and content priorities',
    ],
    items: [
      ['On-Page SEO', 'Optimizing headings, metadata, internal linking and page structure for clear search intent.'],
      ['Technical SEO', 'Crawlability, Core Web Vitals speed, sitemaps, canonicals and JSON-LD structured data.'],
      ['Local SEO', 'Location-focused landing pages and citations helping nearby customers find your business.'],
      ['Keyword Research', 'Practical search term mapping focused on high-intent service and industry queries.'],
      ['Competitor Research', 'Reviewing how top local and industry competitors structure pages and capture search traffic.'],
      ['SEO Audits', 'Detailed site health reviews covering indexing issues, broken links and metadata gaps.'],
      ['Google Business Profile Optimization', 'Complete profile setup, service listings and local consistency for Google Maps visibility.'],
      ['E-Commerce SEO', 'Clean category hierarchies, product metadata and indexable collection pages for online stores.'],
      ['Content Optimization', 'Refining existing service pages and articles for clarity, structure and relevance.'],
      ['Search Console Setup', 'Property verification, sitemap submission and indexing diagnostics in Google Search Console.'],
      ['Analytics Setup', 'Clean privacy-conscious traffic and conversion event tracking setup.'],
    ],
  },
  {
    id: 'digital-marketing',
    code: '08',
    title: 'Digital Marketing',
    shortTitle: 'Marketing',
    summary:
      'Consistent social media management, content planning and practical conversion improvements that build customer trust.',
    contactService: 'SEO & Digital Marketing',
    previewImage: null,
    previewType: 'marketing',
    defaultDeliverables: [
      'Channel strategy aligned with your business goals',
      'Structured monthly content calendar and creative direction',
      'Consistent posting, messaging and profile optimization',
      'Clear monthly activity review and next-step priorities',
    ],
    items: [
      ['Social Media Marketing', 'Planned social campaigns that keep your brand visible and credible with your audience.'],
      ['Social Media Management', 'Ongoing page upkeep, scheduling, captions and cohesive visual presentation.'],
      [
        'Meta Ads Management',
        'Paid Facebook and Instagram advertising campaigns and budget management.',
        { published: false, reviewNote: 'Confirm dedicated paid media buying capacity before publishing.' },
      ],
      [
        'Google Ads Management',
        'Paid search and display campaign management on Google Ads.',
        { published: false, reviewNote: 'Confirm dedicated Google Ads PPC management capacity before publishing.' },
      ],
      ['Content Marketing', 'Useful service guides, articles and visual posts that answer real customer questions.'],
      ['Email Marketing', 'Clean announcement campaigns and structured follow-up sequences for existing leads.'],
      ['Marketing Strategy', 'Practical channel selection and messaging roadmaps tailored to your stage of growth.'],
      ['Content Planning', 'Organized monthly topic calendars uniting website updates and social posts.'],
      ['Conversion Optimization', 'Improving page clarity, CTAs and inquiry flows so more visitors take action.'],
    ],
  },
  {
    id: 'maintenance-support',
    code: '09',
    title: 'Maintenance & Support',
    shortTitle: 'Maintenance',
    summary:
      'Dependable ongoing updates, performance tuning, hosting configuration and technical care that keep your site running smoothly.',
    contactService: 'Maintenance & Technical Support',
    previewImage: '/portfolio/grit-digital.webp',
    previewType: 'image',
    defaultDeliverables: [
      'Direct founder-level technical responsiveness',
      'Speed, uptime and security hygiene checks',
      'Clean backups prior to updates or migrations',
      'Flexible monthly support or one-off technical fixes',
    ],
    items: [
      ['Website Maintenance', 'Routine content updates, layout tweaks and dependency care without hassle.'],
      ['Performance Optimization', 'Image compression, asset cleanup and code improvements for faster mobile loading.'],
      ['Bug Fixing', 'Diagnosing and resolving frontend layout glitches, broken forms and API issues.'],
      ['Hosting Setup', 'Clean production deployment on Vercel, Render, Railway or VPS environments you own.'],
      ['Domain Configuration', 'DNS records, SSL certificates, www redirects and custom email DNS alignment.'],
      ['Website Migration', 'Safe transfer of websites and domains between hosts with minimal downtime.'],
      ['Database Management', 'MongoDB schema hygiene, indexing basics and structured collection maintenance.'],
      ['Website Backups', 'Scheduled code and data backup routines so recovery stays straightforward.'],
      ['Security Updates', 'HTTP security headers, dependency patching and form spam protection.'],
      ['Monthly Technical Support', 'Ongoing technical partnership for updates, monitoring and rapid troubleshooting.'],
    ],
  },
]

export const serviceCategories = RAW_CATEGORIES.map((category) => {
  const services = category.items.map(([title, description, opts]) =>
    makeItem(category, title, description, opts),
  )
  return {
    id: category.id,
    code: category.code,
    title: category.title,
    shortTitle: category.shortTitle,
    summary: category.summary,
    contactService: category.contactService,
    previewImage: category.previewImage,
    previewType: category.previewType,
    services,
    publishedServices: services.filter((s) => s.published),
    unconfirmedServices: services.filter((s) => !s.published),
  }
})

export const allCatalogServices = serviceCategories.flatMap((c) => c.services)
export const publishedCatalogServices = allCatalogServices.filter((s) => s.published)
export const unconfirmedCatalogServices = allCatalogServices.filter((s) => !s.published)
