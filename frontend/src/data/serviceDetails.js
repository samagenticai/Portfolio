// Original, business-focused service detail landing page content for Syed Ahmad Digital.
// Only published services with genuine, distinct editorial content have standalone /services/:slug pages.
// Services without unique detail pages remain cleanly inside their category on /services.

export const serviceDetailPages = [
  {
    slug: 'website-development',
    aliases: ['business-website-development', 'landing-page-development', 'website-redesign'],
    categoryId: 'web-development',
    categoryTitle: 'Web Development',
    serviceType: 'Website Development',
    contactService: 'Website & Software Development',
    seoTitle: 'Website Development Services',
    seoDescription:
      'Custom business website development by Syed Ahmad Digital. Fast, mobile-first websites engineered for clarity, search visibility and direct customer inquiries.',
    eyebrow: 'Web Development',
    h1: 'Websites built to earn trust and convert visitors.',
    heroDescription:
      'We design and develop fast, responsive business websites that present your services clearly on every screen and make it effortless for customers to get in touch.',
    overview:
      'Your website is often the first place a prospective customer judges whether your business is credible. Rather than forcing your brand into bloated templates, we engineer clean, lightweight websites structured around how real people read, compare services and reach out on mobile and desktop.',
    previewImage: '/portfolio/grit-digital.webp',
    previewAlt: 'Responsive digital agency website designed and developed by Syed Ahmad Digital',
    previewType: 'image',
    problemsSolved: [
      {
        title: 'Slow, outdated pages that lose mobile visitors',
        detail: 'Heavy templates and unoptimized assets push mobile users away before they ever read what you offer.',
      },
      {
        title: 'Unclear messaging and weak inquiry paths',
        detail: 'Visitors leave when they cannot immediately understand your services or find a simple way to contact you.',
      },
      {
        title: 'Broken layouts across phones and tablets',
        detail: 'Overflowing sections, tiny tap targets and cramped typography hurt brand credibility on small screens.',
      },
      {
        title: 'Weak search indexing foundations',
        detail: 'Missing metadata, poor heading structure and unindexed routes prevent local and global buyers from finding you.',
      },
    ],
    whatsIncluded: [
      'Information architecture and page hierarchy tailored to your services',
      'Custom responsive frontend crafted for 320px phones through large desktop displays',
      'Direct contact forms, WhatsApp inquiry handoffs and email routing',
      'On-page semantic HTML, metadata, sitemap and accessibility foundations',
      'Clean production deployment on hosting and domain accounts you own',
    ],
    featuresAndDeliverables: [
      'Custom multi-page or focused landing-page architecture',
      'Fast-loading WebP imagery and clean asset optimization',
      'Accessible keyboard navigation and readable light/dark contrast',
      'Lead capture validation with spam protection',
      'Clean source code handover and post-launch guidance',
    ],
    process: [
      { step: '01', title: 'Discovery & Structure', detail: 'We clarify your audience, core offerings and conversion paths before writing code.' },
      { step: '02', title: 'Visual Direction', detail: 'We establish typography, layout rhythm and responsive wireframes for review.' },
      { step: '03', title: 'Frontend Engineering', detail: 'We build clean, semantic pages with speed, responsiveness and SEO built in.' },
      { step: '04', title: 'QA & Launch', detail: 'Cross-device verification, domain/SSL setup and smooth production handover.' },
    ],
    tools: ['React', 'Next.js', 'Tailwind CSS', 'Vite', 'Semantic HTML5', 'Technical SEO', 'Vercel'],
    relatedProjectSlugs: ['grit-digital', 'laila-shamsi'],
    faqs: [
      {
        q: 'Can you redesign my existing website without losing my domain or content?',
        a: 'Yes. We audit your current pages, preserve useful URLs and content, and coordinate DNS switching carefully so the transition stays smooth.',
      },
      {
        q: 'Will my website work properly on both mobile phones and desktop screens?',
        a: 'Every layout is built responsive from the ground up and tested across narrow mobile screens, tablets and wide desktop monitors.',
      },
      {
        q: 'Do I own the website code, domain and hosting accounts?',
        a: 'Yes. Everything is deployed on accounts under your ownership and the completed codebase belongs to you.',
      },
      {
        q: 'Can you connect WhatsApp and contact forms directly to my inbox?',
        a: 'Yes. We configure clean inquiry forms alongside direct WhatsApp messaging so leads reach you without friction.',
      },
    ],
    relatedServiceSlugs: ['full-stack-development', 'ui-ux-design', 'local-seo', 'maintenance-technical-support'],
    consultationNote: 'Interested in Website Development. Please share scope options and next steps.',
  },
  {
    slug: 'full-stack-development',
    aliases: ['full-stack-web-development', 'mern-stack-development', 'react-js-development', 'next-js-development'],
    categoryId: 'web-development',
    categoryTitle: 'Web Development',
    serviceType: 'Full Stack Web Development',
    contactService: 'Website & Software Development',
    seoTitle: 'Full Stack & MERN Web Development',
    seoDescription:
      'End-to-end full stack web application development using React, Next.js, Node.js, Express and MongoDB. Clean APIs, authentication and scalable architecture.',
    eyebrow: 'Full Stack Engineering',
    h1: 'Full-stack web applications engineered for everyday reliability.',
    heroDescription:
      'We build complete frontend and backend web applications with React, Node.js and MongoDB, uniting fast interfaces, secure APIs and clean databases under one codebase.',
    overview:
      'When your business needs user accounts, dynamic feeds, structured databases or custom business logic, a static website is no longer enough. We architect full-stack MERN and modern JavaScript web applications where the user interface, REST APIs and data layer work together cleanly and predictably.',
    previewImage: '/portfolio/pulse-social.webp',
    previewAlt: 'Pulse Social full-stack web application desktop feed built with React and Node.js',
    previewType: 'image',
    problemsSolved: [
      {
        title: 'Disconnected frontend and backend codebases',
        detail: 'Working with separate freelancers for UI and server APIs often creates mismatched contracts and slow debugging.',
      },
      {
        title: 'Fragile prototypes that break under real users',
        detail: 'Unvalidated inputs, messy state handling and missing error boundaries cause crashes once real traffic arrives.',
      },
      {
        title: 'Off-the-shelf tools that cannot fit custom workflows',
        detail: 'Monthly SaaS tools force awkward workarounds when your business needs tailored roles, forms or records.',
      },
      {
        title: 'Hard-to-maintain code with no clear structure',
        detail: 'Clean modular architecture ensures future features can be added without rewriting the whole system.',
      },
    ],
    whatsIncluded: [
      'Component-driven React or Next.js frontend architecture',
      'Node.js and Express backend services with structured REST endpoints',
      'MongoDB schema modeling, indexing fundamentals and validation',
      'Role-based authentication, session security and protected routes',
      'Environment configuration and cloud deployment setup',
    ],
    featuresAndDeliverables: [
      'Responsive desktop and mobile application shell',
      'Documented REST API endpoints with request validation',
      'Secure user authentication and permission controls',
      'Admin or operational management views tailored to your workflow',
      'Clean Git repository and production deployment configuration',
    ],
    process: [
      { step: '01', title: 'Architecture & Data Model', detail: 'We map user roles, entities, API routes and edge cases before writing code.' },
      { step: '02', title: 'API & Database Build', detail: 'We engineer validated endpoints, authentication and persistence first.' },
      { step: '03', title: 'Interactive Frontend', detail: 'We connect clean React views with loading, error and empty states.' },
      { step: '04', title: 'Testing & Deployment', detail: 'End-to-end flow checks across devices followed by live cloud rollout.' },
    ],
    tools: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Tailwind CSS', 'Vercel'],
    relatedProjectSlugs: ['pulse-social', 'laila-shamsi'],
    faqs: [
      {
        q: 'Why do you use the MERN stack for full-stack projects?',
        a: 'MongoDB, Express, React and Node.js allow both frontend and backend to share modern JavaScript cleanly, speeding up development and making maintenance straightforward.',
      },
      {
        q: 'Can you integrate third-party APIs into our web application?',
        a: 'Yes. We connect payment gateways, messaging providers, CRMs, email services and webhook workflows cleanly on the server side.',
      },
      {
        q: 'Do you build both the user-facing app and the admin panel?',
        a: 'Yes. Most full-stack projects include both the customer or team interface and an internal dashboard for managing records and settings.',
      },
      {
        q: 'How is application scope planned before starting?',
        a: 'We break the build into clear functional milestones in a written scope so you know exactly what is being built at every stage.',
      },
    ],
    relatedServiceSlugs: ['custom-software-development', 'ecommerce-development', 'ai-business-automation', 'maintenance-technical-support'],
    consultationNote: 'Interested in Full Stack Web Development. Please share architecture and scope approach.',
  },
  {
    slug: 'custom-software-development',
    aliases: ['custom-business-software', 'saas-development', 'crm-development', 'admin-dashboards', 'customer-portals'],
    categoryId: 'custom-software-development',
    categoryTitle: 'Custom Software Development',
    serviceType: 'Custom Software Development',
    contactService: 'Website & Software Development',
    seoTitle: 'Custom Business Software & Portal Development',
    seoDescription:
      'Tailored business software, SaaS platforms, CRM tools, POS/inventory systems, booking apps and client portals built for your exact workflow.',
    eyebrow: 'Custom Software',
    h1: 'Software shaped around how your business actually operates.',
    heroDescription:
      'Replace tangled spreadsheets and rigid tools with custom web software, client portals, booking systems and operational dashboards built specifically for your team.',
    overview:
      'Growing teams reach a point where scattered spreadsheets, chat messages and disconnected apps slow down daily work. We design and engineer browser-based custom software, from internal CRMs and inventory trackers to booking platforms and client portals, so every team member works from one reliable source of truth.',
    previewImage: '/portfolio/pulse-social.webp',
    previewAlt: 'Custom full-stack web application interface engineered by Syed Ahmad Digital',
    previewType: 'image',
    problemsSolved: [
      {
        title: 'Critical records trapped in spreadsheets and chat threads',
        detail: 'Manual copy-pasting leads to duplicate entries, missed follow-ups and zero visibility across the team.',
      },
      {
        title: 'Paying for bulky software you barely use',
        detail: 'Generic platforms charge per seat for dozens of irrelevant tabs while still missing your core workflow.',
      },
      {
        title: 'Slow reporting and zero operational clarity',
        detail: 'Founders and managers waste hours compiling daily summaries that software can display instantly.',
      },
      {
        title: 'Friction in customer bookings or client onboarding',
        detail: 'A tailored portal lets clients submit details, check status and book without endless back-and-forth.',
      },
    ],
    whatsIncluded: [
      'Workflow discovery covering roles, permissions and real bottlenecks',
      'Clean UI/UX tailored for speed during everyday team operations',
      'Structured relational or document database design with auditability',
      'Secure authentication, role permissions and operational dashboards',
      'Ongoing iteration and technical support after rollout',
    ],
    featuresAndDeliverables: [
      'Custom CRM, booking, POS, LMS, inventory or client portal modules',
      'Role-based access controls for admins, staff and clients',
      'Filterable tables, search, forms and exportable views',
      'Automated email or WhatsApp status alerts where needed',
      'Clean browser-based deployment accessible on desktop and mobile',
    ],
    process: [
      { step: '01', title: 'Workflow Mapping', detail: 'We document how your team works today and pinpoint which steps software should simplify.' },
      { step: '02', title: 'System Blueprint', detail: 'We define screens, permissions and database entities for clear alignment.' },
      { step: '03', title: 'Iterative Engineering', detail: 'We build in structured milestones so you can test real screens early.' },
      { step: '04', title: 'Rollout & Support', detail: 'Team onboarding walkthrough, live deployment and ongoing technical care.' },
    ],
    tools: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'Tailwind CSS', 'Role-Based Auth'],
    relatedProjectSlugs: ['pulse-social', 'laila-shamsi'],
    faqs: [
      {
        q: 'Can we start with a focused first version and add modules later?',
        a: 'Yes. Starting with the highest-impact core workflow keeps scope clear and lets your team adopt the software smoothly before expanding.',
      },
      {
        q: 'Will our software work on laptops, tablets and mobile browsers?',
        a: 'Yes. We build responsive web applications so managers and staff can access records securely from any modern browser.',
      },
      {
        q: 'Can custom software connect with our existing website or WhatsApp inquiries?',
        a: 'Yes. Incoming website forms and WhatsApp leads can feed directly into your custom dashboard or CRM.',
      },
      {
        q: 'Who owns the source code and business data?',
        a: 'Your business owns the completed source code, database and cloud accounts.',
      },
    ],
    relatedServiceSlugs: ['full-stack-development', 'ai-business-automation', 'n8n-automation', 'ui-ux-design'],
    consultationNote: 'Interested in Custom Software Development. Please help us scope our internal workflow or portal.',
  },
  {
    slug: 'ecommerce-development',
    aliases: ['custom-e-commerce-development', 'product-catalog-systems', 'order-management-systems'],
    categoryId: 'ecommerce',
    categoryTitle: 'E-Commerce',
    serviceType: 'E-Commerce Development',
    contactService: 'E-Commerce Development',
    seoTitle: 'Custom E-Commerce Store Development',
    seoDescription:
      'Mobile-first custom e-commerce storefronts, structured product catalogs and smooth checkout experiences built for retail and fashion brands.',
    eyebrow: 'E-Commerce Engineering',
    h1: 'Online stores designed for effortless mobile shopping.',
    heroDescription:
      'We build fast, refined custom e-commerce storefronts with clear product discovery, clean collection architecture and frictionless ordering on phones and desktops.',
    overview:
      'Online shoppers make buying decisions in seconds, especially on mobile connections. We build custom MERN and React e-commerce storefronts that put your product photography front and center, keep browsing intuitive across categories and variants, and give your team clean control over catalogs and orders.',
    previewImage: '/portfolio/laila-shamsi-desktop.webp',
    previewAlt: "UMI'Z WORLD custom MERN e-commerce storefront developed by Syed Ahmad Digital",
    previewType: 'image',
    problemsSolved: [
      {
        title: 'Clunky mobile browsing that abandons carts',
        detail: 'Slow images, confusing category menus and cramped product pages cause shoppers to exit before checking out.',
      },
      {
        title: 'Generic storefronts that dilute brand value',
        detail: 'Fashion, luxury and retail brands need refined visual presentation that reflects product quality.',
      },
      {
        title: 'Messy catalog and order administration',
        detail: 'Updating seasonal collections, prices, variants and order statuses should take minutes, not developer intervention.',
      },
      {
        title: 'Missing local checkout expectations',
        detail: 'Supporting Cash-on-Delivery clarity, WhatsApp order help and regional payment flows removes buyer hesitation.',
      },
    ],
    whatsIncluded: [
      'Mobile-first storefront UX with editorial collection and product pages',
      'Structured categories, filters, search and product variant support',
      'Shopping bag, wishlist and clean checkout flow',
      'Admin catalog and order management dashboard',
      'WhatsApp customer assistance and payment gateway integration options',
    ],
    featuresAndDeliverables: [
      'Custom responsive e-commerce web application',
      'Optimized product imagery and fast category navigation',
      'Order capture, status tracking and customer notifications',
      'E-commerce technical SEO metadata for products and collections',
      'Live deployment and handover training for managing products',
    ],
    process: [
      { step: '01', title: 'Catalog & Buyer Flow', detail: 'We structure collections, product attributes, shipping rules and checkout steps.' },
      { step: '02', title: 'Storefront Design', detail: 'We craft clean desktop and mobile product layouts tailored to your brand.' },
      { step: '03', title: 'Full-Stack Store Build', detail: 'We implement storefront, cart, checkout, admin catalog and integrations.' },
      { step: '04', title: 'Device Testing & Launch', detail: 'End-to-end order testing on real mobile screens before going live.' },
    ],
    tools: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Payment APIs', 'WhatsApp Integration'],
    relatedProjectSlugs: ['laila-shamsi', 'grit-digital'],
    faqs: [
      {
        q: 'Can you support Cash on Delivery alongside online payment gateways?',
        a: 'Yes. We configure Cash on Delivery flows cleanly and integrate supported payment gateways based on your target regions.',
      },
      {
        q: 'Will we be able to add new products and seasonal sales ourselves?',
        a: 'Yes. We provide a structured admin view so your team can add products, update prices, manage inventory and review incoming orders.',
      },
      {
        q: 'How do you keep product-heavy pages fast on mobile networks?',
        a: 'We use modern WebP image compression, lazy loading below the fold and clean frontend code so collections open quickly even on cellular data.',
      },
      {
        q: 'Do you also help with store updates and maintenance after launch?',
        a: 'Yes. We offer ongoing e-commerce maintenance for seasonal banners, catalog features and performance checks.',
      },
    ],
    relatedServiceSlugs: ['website-development', 'technical-seo', 'graphic-design', 'maintenance-technical-support'],
    consultationNote: 'Interested in E-Commerce Development for our online store. Please share options.',
  },
  {
    slug: 'ai-chatbot-development',
    aliases: ['ai-agents', 'customer-support-automation', 'ai-website-integration', 'ai-knowledge-assistants'],
    categoryId: 'ai-automation',
    categoryTitle: 'AI & Automation',
    serviceType: 'AI Chatbot Development',
    contactService: 'AI & Business Automation',
    seoTitle: 'AI Chatbot & Assistant Development',
    seoDescription:
      'Grounded AI chatbots and customer inquiry assistants integrated into your website and WhatsApp, answering real questions accurately and capturing leads.',
    eyebrow: 'AI & Automation',
    h1: 'Grounded AI chatbots that answer accurately and capture leads.',
    heroDescription:
      'Give website visitors and WhatsApp inquiries helpful, accurate responses around the clock, trained strictly on your approved services, policies and FAQs with clean human handoff.',
    overview:
      'Visitors often ask straightforward questions about services, timings, locations or booking steps outside office hours. A well-engineered AI assistant answers those questions reliably using only your approved knowledge base, collects structured lead details and hands complex requests straight to your team.',
    previewImage: null,
    previewAlt: 'AI chatbot and lead qualification workflow diagram by Syed Ahmad Digital',
    previewType: 'automation',
    problemsSolved: [
      {
        title: 'Missed inquiries outside working hours',
        detail: 'Prospective customers message in the evening or from other time zones and move on if they wait too long.',
      },
      {
        title: 'Teams repeating the same FAQ answers all day',
        detail: 'Staff spend hours replying to identical questions about timings, services, locations or basic steps.',
      },
      {
        title: 'Generic bots that hallucinate or annoy users',
        detail: 'Poorly configured bots make up policies or trap users in rigid menus with no escape to a real person.',
      },
      {
        title: 'Unstructured lead chats that get lost',
        detail: 'Useful details buried inside long chats never make it into your CRM, email or follow-up sheet.',
      },
    ],
    whatsIncluded: [
      'Audit and structuring of your approved FAQs, service info and brand tone',
      'Prompt engineering and strict guardrails to keep replies accurate',
      'Structured lead capture (name, contact, service needed and brief)',
      'Clean escalation and human handoff to WhatsApp, email or support inbox',
      'Seamless embedding inside your website without slowing down page load',
    ],
    featuresAndDeliverables: [
      'Custom-styled website chat assistant matching your brand identity',
      'Knowledge base grounding using your approved business documents',
      'Automated lead capture synced to email, spreadsheet or CRM',
      'Clear fallback rules when a question requires human review',
      'Testing checklist covering edge cases and tone verification',
    ],
    process: [
      { step: '01', title: 'Knowledge Audit', detail: 'We gather approved FAQs, service details and boundaries the assistant must respect.' },
      { step: '02', title: 'Prompt & Guardrail Design', detail: 'We design structured responses, lead-capture steps and human handoff triggers.' },
      { step: '03', title: 'Integration & Styling', detail: 'We embed the assistant cleanly into your site or WhatsApp flow and connect CRM/email.' },
      { step: '04', title: 'Scenario Testing & Launch', detail: 'We test realistic customer queries and refine accuracy before going live.' },
    ],
    tools: ['LLM APIs', 'RAG / Knowledge Grounding', 'Node.js', 'Webhooks', 'WhatsApp Business', 'n8n'],
    relatedProjectSlugs: ['grit-digital', 'pulse-social'],
    faqs: [
      {
        q: 'How do you prevent the AI chatbot from making up pricing or policies?',
        a: 'We ground responses strictly in your approved business content and configure explicit fallback rules so unverified questions are routed directly to your team.',
      },
      {
        q: 'Can the chatbot pass conversations to our team on WhatsApp or email?',
        a: 'Yes. Whenever a visitor wants a human reply or submits a project brief, their details are forwarded straight to your chosen channel.',
      },
      {
        q: 'Will adding a chat assistant slow down our website?',
        a: 'No. We load chat widgets cleanly and asynchronously so initial page rendering and Core Web Vitals stay fast.',
      },
      {
        q: 'Can we update the assistant knowledge base when our services change?',
        a: 'Yes. We organize the knowledge source cleanly so updating services, hours or FAQs stays straightforward.',
      },
    ],
    relatedServiceSlugs: ['n8n-automation', 'ai-business-automation', 'website-development', 'custom-software-development'],
    consultationNote: 'Interested in AI Chatbot Development for our website or customer inquiries.',
  },
  {
    slug: 'n8n-automation',
    aliases: ['n8n-workflow-automation', 'crm-automation', 'email-automation', 'lead-management-automation', 'reporting-automation'],
    categoryId: 'ai-automation',
    categoryTitle: 'AI & Automation',
    serviceType: 'n8n Workflow Automation',
    contactService: 'AI & Business Automation',
    seoTitle: 'n8n Workflow & Business Process Automation',
    seoDescription:
      'Custom n8n workflow automation connecting website forms, WhatsApp, email, Google Sheets and CRMs to eliminate repetitive manual operations.',
    eyebrow: 'Workflow Automation',
    h1: 'Connect your tools and eliminate repetitive manual work with n8n.',
    heroDescription:
      'We design transparent, maintainable n8n workflows that move leads, alerts, bookings and reports cleanly between your website, inbox, spreadsheets and CRM.',
    overview:
      'Most teams lose hours every week copying form entries into spreadsheets, sending manual confirmation emails, tagging leads and chasing reminders. Using n8n and reliable API webhooks, we connect the tools you already rely on into dependable automated workflows that you own and control.',
    previewImage: null,
    previewAlt: 'n8n multi-step workflow automation pipeline architecture by Syed Ahmad Digital',
    previewType: 'automation',
    problemsSolved: [
      {
        title: 'Hours wasted on repetitive copy-paste admin work',
        detail: 'Manually transferring leads from web forms or WhatsApp into sheets and CRMs steals time from real client work.',
      },
      {
        title: 'Delayed responses to new inquiries',
        detail: 'Without instant routing and notifications, hot leads sit unnoticed in an inbox for hours.',
      },
      {
        title: 'Expensive per-task automation bills',
        detail: 'High-volume workflows on restrictive SaaS connectors grow costly fast; n8n gives you clean flexibility and control.',
      },
      {
        title: 'Silent automation failures with no visibility',
        detail: 'Fragile scripts fail without warning unless workflows include proper validation and error alerts.',
      },
    ],
    whatsIncluded: [
      'Audit of manual workflows and tool integration points',
      'Clean, modular n8n workflow design with clear node naming',
      'Webhook, REST API, email, CRM and spreadsheet integrations',
      'Error handling, retry rules and failure notifications',
      'Documentation and walkthrough so your team understands every step',
    ],
    featuresAndDeliverables: [
      'Automated website lead capture to CRM / Google Sheets / email',
      'Instant team notifications on WhatsApp, email or Slack',
      'Scheduled operational summaries and reporting workflows',
      'Optional AI classification, drafting or document extraction nodes',
      'Clean exported workflow blueprints and hosting guidance',
    ],
    process: [
      { step: '01', title: 'Process Audit', detail: 'We trace every manual step, trigger and destination tool in your current workflow.' },
      { step: '02', title: 'Workflow Architecture', detail: 'We map data fields, edge cases, conditions and failure alerts clearly.' },
      { step: '03', title: 'n8n Build & Testing', detail: 'We build and test workflows with realistic sample payloads before production.' },
      { step: '04', title: 'Deployment & Handoff', detail: 'Live activation, monitoring setup and a clear guide for your team.' },
    ],
    tools: ['n8n', 'Webhooks', 'REST APIs', 'Google Sheets', 'Email / SMTP', 'WhatsApp APIs', 'AI Nodes'],
    relatedProjectSlugs: ['grit-digital', 'pulse-social'],
    faqs: [
      {
        q: 'Do we need to replace our existing CRM or spreadsheets to use n8n?',
        a: 'No. The strength of n8n is connecting the tools your business already uses, including web forms, Gmail, Google Sheets, Notion, CRMs and custom APIs.',
      },
      {
        q: 'Can n8n workflows include AI steps like summarizing inquiries?',
        a: 'Yes. We can combine deterministic routing with focused AI steps such as categorizing leads, drafting follow-ups or extracting details from forms.',
      },
      {
        q: 'What happens if an external API is temporarily unavailable?',
        a: 'We configure retry logic and alert notifications so you are notified immediately instead of losing incoming leads silently.',
      },
      {
        q: 'Can we start with one high-impact workflow first?',
        a: 'Yes. Automating one repetitive daily task first lets your team see immediate value before expanding to other departments.',
      },
    ],
    relatedServiceSlugs: ['ai-business-automation', 'ai-chatbot-development', 'custom-software-development', 'website-development'],
    consultationNote: 'Interested in n8n Workflow Automation to connect our forms, WhatsApp and internal tools.',
  },
  {
    slug: 'ai-business-automation',
    aliases: ['business-process-automation', 'whatsapp-business-automation', 'appointment-automation', 'ai-document-processing'],
    categoryId: 'ai-automation',
    categoryTitle: 'AI & Automation',
    serviceType: 'AI & Business Automation',
    contactService: 'AI & Business Automation',
    seoTitle: 'AI & Business Automation Solutions',
    seoDescription:
      'Practical AI workflows, WhatsApp automation, appointment routing and operational process automation tailored for clinics, agencies and growing teams.',
    eyebrow: 'AI & Automation',
    h1: 'Practical AI automation built for everyday business operations.',
    heroDescription:
      'We combine full-stack engineering with targeted AI workflows, automating inquiry routing, appointment follow-ups, document intake and repetitive admin tasks without unnecessary complexity.',
    overview:
      'AI delivers real value when applied to concrete bottlenecks rather than hype. We identify where your team loses time on manual coordination (such as WhatsApp inquiries, clinic bookings, lead qualification or document summaries) and build clean, dependable systems around your real workflow.',
    previewImage: null,
    previewAlt: 'Business automation system architecture connecting inquiries, AI routing and CRM',
    previewType: 'automation',
    problemsSolved: [
      {
        title: 'Front-desk and sales teams overwhelmed by routine messages',
        detail: 'Manual WhatsApp and form follow-ups take focus away from serving active clients and closing deals.',
      },
      {
        title: 'Inconsistent lead follow-up and missed appointments',
        detail: 'Without automated confirmations and reminders, inquiries cool off and bookings slip through the cracks.',
      },
      {
        title: 'AI experiments that never integrate with real systems',
        detail: 'Standalone chat tools sit unused unless connected cleanly to your website, calendar and records.',
      },
      {
        title: 'Manual document and intake sorting',
        detail: 'Extracting fields from briefs, forms and requests by hand slows down onboarding and quoting.',
      },
    ],
    whatsIncluded: [
      'Operational bottleneck discovery focused on measurable time savings',
      'Custom workflow design uniting your website, WhatsApp, email and records',
      'AI-assisted classification, summarization or FAQ support where genuinely useful',
      'Human-in-the-loop checkpoints for sensitive customer actions',
      'Clear handover documentation and ongoing tuning support',
    ],
    featuresAndDeliverables: [
      'WhatsApp and website lead capture & routing pipelines',
      'Appointment inquiry confirmation and reminder flows',
      'AI-powered intake sorting and structured summaries',
      'Connected CRM, email and spreadsheet synchronization',
      'Testing logs and maintainability documentation',
    ],
    process: [
      { step: '01', title: 'Bottleneck Review', detail: 'We identify repetitive tasks where automation produces clear daily relief.' },
      { step: '02', title: 'System Design', detail: 'We choose the simplest reliable stack: deterministic rules first, AI where it adds clarity.' },
      { step: '03', title: 'Build & Connect', detail: 'We implement integrations, test edge cases and add safe human fallbacks.' },
      { step: '04', title: 'Launch & Refine', detail: 'Live rollout with monitoring and adjustments based on real team usage.' },
    ],
    tools: ['n8n', 'Node.js', 'LLM APIs', 'WhatsApp Business', 'Webhooks', 'REST APIs', 'CRM Integrations'],
    relatedProjectSlugs: ['grit-digital', 'pulse-social'],
    faqs: [
      {
        q: 'Do we need a large technical team to use these automations?',
        a: 'No. We design automations to run quietly behind the tools you already use, with simple notifications and zero daily maintenance burden.',
      },
      {
        q: 'Will AI send messages without any guardrails?',
        a: 'Never. We set strict boundaries and can include human approval steps whenever accuracy or tone is sensitive.',
      },
      {
        q: 'Which industries benefit most from practical business automation?',
        a: 'Clinics managing appointment inquiries, real estate teams routing buyer leads, restaurants handling bookings and e-commerce teams tracking orders see immediate practical gains.',
      },
      {
        q: 'Can automation be added to our existing website?',
        a: 'Yes. We can connect forms, chatbots and webhook routing to most existing websites without requiring a full rebuild.',
      },
    ],
    relatedServiceSlugs: ['ai-chatbot-development', 'n8n-automation', 'custom-software-development', 'website-development'],
    consultationNote: 'Interested in AI & Business Automation to reduce repetitive daily tasks.',
  },
  {
    slug: 'ui-ux-design',
    aliases: ['website-ui-ux-design', 'ui-ux-graphic-design', 'figma-design', 'dashboard-design', 'design-systems'],
    categoryId: 'ui-ux-design',
    categoryTitle: 'UI/UX Design',
    serviceType: 'UI/UX Design',
    contactService: 'UI/UX & Graphic Design',
    seoTitle: 'UI/UX Design & Figma Design Systems',
    seoDescription:
      'Editorial website UI/UX design, mobile app interfaces, dashboards, wireframes and reusable Figma design systems crafted for usability and conversion.',
    eyebrow: 'UI/UX Design',
    h1: 'Interfaces designed for clarity, speed and human readability.',
    heroDescription:
      'We craft clean website layouts, web application dashboards and mobile interfaces in Figma, prioritizing strong hierarchy, effortless navigation and developer-ready consistency.',
    overview:
      'Good design is not decoration; it is how clearly a visitor understands what you do and how confidently they move from first impression to action. We design responsive editorial interfaces and reusable component systems that look intentional in both light and dark modes and translate cleanly into production code.',
    previewImage: null,
    previewAlt: 'UI/UX design system typography, color tokens and wireframe showcase by Syed Ahmad Digital',
    previewType: 'design',
    problemsSolved: [
      {
        title: 'Cluttered screens that confuse users',
        detail: 'Competing buttons, cramped cards and weak contrast make visitors hesitate instead of taking action.',
      },
      {
        title: 'Inconsistent styles across pages and features',
        detail: 'Without shared typography, spacing and component rules, products start looking pieced together as they grow.',
      },
      {
        title: 'Designs that break when developers build them',
        detail: 'Because we also engineer frontend code, every Figma screen is built with real responsive breakpoints and accessibility in mind.',
      },
      {
        title: 'Poor mobile usability on key conversion flows',
        detail: 'Forms, navigation drawers and product pages need deliberate mobile ergonomics, not shrunk-down desktop screens.',
      },
    ],
    whatsIncluded: [
      'User flow mapping and structural wireframes for core screens',
      'High-fidelity desktop and mobile interface design in Figma',
      'Typography scales, color contrast checks and spacing rules',
      'Reusable component specs for buttons, forms, navigation and cards',
      'Interactive clickable prototypes for stakeholder review',
    ],
    featuresAndDeliverables: [
      'Organized Figma design file with clearly named frames and states',
      'Responsive desktop and mobile layouts for every key page',
      'Accessible light/dark color contrast and focus state guidance',
      'Clickable user journey prototype prior to engineering',
      'Developer-ready assets and spacing specifications',
    ],
    process: [
      { step: '01', title: 'UX Audit & Flows', detail: 'We map user goals, key tasks and conversion friction points.' },
      { step: '02', title: 'Wireframing', detail: 'We lock in content hierarchy and section structure before styling.' },
      { step: '03', title: 'Visual UI & System', detail: 'We craft typography, color tokens and high-fidelity responsive screens in Figma.' },
      { step: '04', title: 'Prototype & Handover', detail: 'Interactive review, refinements and clean handoff for development.' },
    ],
    tools: ['Figma', 'Wireframing', 'Interactive Prototyping', 'Design Tokens', 'WCAG Contrast', 'Responsive Grids'],
    relatedProjectSlugs: ['laila-shamsi', 'pulse-social', 'grit-digital'],
    faqs: [
      {
        q: 'Can you design our screens in Figma and also develop them into a live site?',
        a: 'Yes. We handle both UI/UX design and full frontend/full-stack implementation so nothing gets lost in handoff.',
      },
      {
        q: 'Can you audit and improve our existing website or app UI?',
        a: 'Yes. We offer focused UI/UX audits identifying layout, readability, mobile and conversion issues with clear redesign recommendations.',
      },
      {
        q: 'Do you design mobile layouts as well as desktop?',
        a: 'Yes. Mobile responsiveness is designed intentionally from the start rather than treated as an afterthought.',
      },
      {
        q: 'Will we receive access to the Figma source files?',
        a: 'Yes. Once completed, all organized Figma design files and exported assets are shared directly with you.',
      },
    ],
    relatedServiceSlugs: ['website-development', 'graphic-design', 'ecommerce-development', 'full-stack-development'],
    consultationNote: 'Interested in UI/UX Design for our website or web application.',
  },
  {
    slug: 'graphic-design',
    aliases: ['brand-identity', 'logo-design', 'social-media-post-design', 'restaurant-menu-design', 'company-profiles'],
    categoryId: 'graphic-design-branding',
    categoryTitle: 'Graphic Design & Branding',
    serviceType: 'Graphic Design & Branding',
    contactService: 'UI/UX & Graphic Design',
    seoTitle: 'Graphic Design, Brand Identity & Collateral',
    seoDescription:
      'Clean logo design, brand identity systems, restaurant menus, company profiles, flyers and social media creatives crafted for growing businesses.',
    eyebrow: 'Graphic Design & Branding',
    h1: 'Cohesive brand visuals that make your business recognizable.',
    heroDescription:
      'From clean logo systems and brand guidelines to restaurant menus, company profiles and social media creatives, we design visual assets that keep your brand sharp across print and digital.',
    overview:
      'Customers notice immediately when a business presents mismatched flyers, blurry logos and inconsistent social posts. We create unified, readable visual identities and everyday marketing collateral that align cleanly with your website and help your brand look established from day one.',
    previewImage: null,
    previewAlt: 'Brand identity, typography and graphic design system showcase by Syed Ahmad Digital',
    previewType: 'design',
    problemsSolved: [
      {
        title: 'Inconsistent visuals across print, web and social media',
        detail: 'Using different fonts, colors and styles on every post weakens brand recognition and trust.',
      },
      {
        title: 'Crowded menus, brochures or profiles that are hard to read',
        detail: 'Clean typographic hierarchy makes prices, services and calls to action effortless to scan.',
      },
      {
        title: 'Logos that break on small screens or dark backgrounds',
        detail: 'We design scalable marks with clean dark, light and monochrome variations for web and print.',
      },
      {
        title: 'Slow turnaround on recurring promotional creatives',
        detail: 'Structured brand templates keep seasonal offers and social updates consistent and quick to produce.',
      },
    ],
    whatsIncluded: [
      'Visual direction aligned with your audience and industry positioning',
      'Logo marks, color palettes and typography pairings built for web & print',
      'Print-ready PDF exports and web-optimized PNG/SVG/WebP files',
      'Consistent layouts for social posts, menus, profiles, cards and flyers',
      'Editable source files delivered cleanly on completion',
    ],
    featuresAndDeliverables: [
      'Logo design with dark, light and icon/favicon variations',
      'Brand identity mini-guide (colors, fonts, usage rules)',
      'Restaurant menus, flyers, brochures, business cards and company profiles',
      'Cohesive social media post and web banner templates',
      'Print-ready CMYK and crisp digital RGB exports',
    ],
    process: [
      { step: '01', title: 'Brand Brief', detail: 'We clarify your audience, tone, competitors and where your visuals will appear.' },
      { step: '02', title: 'Concept Direction', detail: 'We present focused, intentional visual directions for clear feedback.' },
      { step: '03', title: 'Refinement & Collateral', detail: 'We polish the chosen direction and extend it across menus, profiles or social assets.' },
      { step: '04', title: 'Final Exports', detail: 'Organized delivery of print-ready, web-ready and editable source files.' },
    ],
    tools: ['Figma', 'Vector Graphics', 'Print-Ready PDF', 'Brand Guidelines', 'Social Creative Systems'],
    relatedProjectSlugs: ['laila-shamsi', 'grit-digital'],
    faqs: [
      {
        q: 'Can you match our graphic design and social posts to our website style?',
        a: 'Yes. Keeping your website, brand identity, menus and social feeds visually aligned is one of the biggest advantages of working with one team.',
      },
      {
        q: 'Do you provide print-ready files for menus, business cards and flyers?',
        a: 'Yes. We deliver high-resolution print-ready files with proper margins alongside web-optimized versions for online sharing.',
      },
      {
        q: 'Can you design a company profile PDF for client proposals?',
        a: 'Yes. We structure clean, scannable company profiles that present your services, workflow and contact details professionally.',
      },
      {
        q: 'What file formats are delivered for logo design?',
        a: 'You receive scalable vector formats (SVG/PDF) plus high-resolution PNG/WebP versions for light and dark backgrounds.',
      },
    ],
    relatedServiceSlugs: ['ui-ux-design', 'website-development', 'digital-marketing', 'ecommerce-development'],
    consultationNote: 'Interested in Graphic Design & Branding (logo, menus, profiles or social creatives).',
  },
  {
    slug: 'local-seo',
    aliases: ['google-business-profile-optimization'],
    categoryId: 'seo',
    categoryTitle: 'Search Engine Optimization',
    serviceType: 'Local SEO',
    contactService: 'SEO & Digital Marketing',
    seoTitle: 'Local SEO & Google Business Optimization',
    seoDescription:
      'Practical Local SEO and Google Business Profile optimization helping clinics, restaurants and local service businesses get discovered in nearby searches.',
    eyebrow: 'Search Engine Optimization',
    h1: 'Help nearby customers find your business first on Google.',
    heroDescription:
      'We align your website pages, local structured data and Google Business Profile so people searching for your services in your city find accurate, trustworthy information right away.',
    overview:
      'When someone searches for a dental clinic, restaurant, real estate agency or local service provider nearby, Google looks for clear consistency between your website, your Google Business Profile and your service pages. We set up clean, white-hat local SEO foundations that build durable regional visibility.',
    previewImage: null,
    previewAlt: 'Local SEO search visibility and Google Business Profile optimization blueprint',
    previewType: 'marketing',
    problemsSolved: [
      {
        title: 'Invisible in local Google Maps and city searches',
        detail: 'Incomplete profiles, wrong categories or missing local signals keep legitimate businesses buried below competitors.',
      },
      {
        title: 'Outdated hours, phone numbers or broken links',
        detail: 'Inconsistent business details confuse both search engines and ready-to-visit local customers.',
      },
      {
        title: 'Generic website pages with no local service clarity',
        detail: 'Search engines need clear service-and-location signals in titles, headings and schema markup to match local intent.',
      },
      {
        title: 'Zero visibility into how local visitors find you',
        detail: 'Without Search Console and analytics setup, you cannot see which local searches bring real inquiries.',
      },
    ],
    whatsIncluded: [
      'Local keyword and competitor search-intent mapping',
      'Google Business Profile category, service and info optimization',
      'LocalBusiness JSON-LD structured data and NAP consistency check',
      'On-page optimization of core service and location headings/metadata',
      'Google Search Console and analytics verification',
    ],
    featuresAndDeliverables: [
      'Complete Local SEO audit with prioritized fixes',
      'Optimized Google Business Profile structure and service descriptions',
      'Clean location-relevant page titles, meta descriptions and schema',
      'Sitemap verification and Search Console indexing checks',
      'Practical guidance for ongoing reviews and local updates',
    ],
    process: [
      { step: '01', title: 'Local Audit', detail: 'We review your current website indexing, local keywords and Google Business Profile.' },
      { step: '02', title: 'Profile & Entity Alignment', detail: 'We align categories, services, contact info and LocalBusiness schema.' },
      { step: '03', title: 'On-Page Optimization', detail: 'We refine headings, metadata and internal links for local search intent.' },
      { step: '04', title: 'Indexing & Tracking', detail: 'Search Console verification and clear tracking so progress stays visible.' },
    ],
    tools: ['Google Business Profile', 'Google Search Console', 'JSON-LD Schema', 'On-Page SEO', 'Analytics'],
    relatedProjectSlugs: ['grit-digital', 'laila-shamsi'],
    faqs: [
      {
        q: 'Do you guarantee a #1 Google ranking?',
        a: 'No ethical SEO partner can guarantee a fixed ranking because Google controls its algorithm. We implement clean, white-hat technical and local SEO practices that strengthen your eligibility and visibility over time.',
      },
      {
        q: 'Which local businesses benefit most from Local SEO?',
        a: 'Dental and medical clinics, restaurants, cafés, retail stores, real estate offices and regional service providers benefit directly from strong local search alignment.',
      },
      {
        q: 'Can you optimize our Google Business Profile even if our website is small?',
        a: 'Yes. Pairing a well-structured Google Business Profile with a clean, fast website creates a strong local foundation.',
      },
      {
        q: 'Will you set up Google Search Console so we can monitor impressions?',
        a: 'Yes. We verify Search Console under your own Google account and submit a clean XML sitemap.',
      },
    ],
    relatedServiceSlugs: ['technical-seo', 'digital-marketing', 'website-development', 'maintenance-technical-support'],
    consultationNote: 'Interested in Local SEO & Google Business Profile Optimization for our business.',
  },
  {
    slug: 'technical-seo',
    aliases: ['on-page-seo', 'seo-audits', 'e-commerce-seo', 'keyword-research', 'search-console-setup'],
    categoryId: 'seo',
    categoryTitle: 'Search Engine Optimization',
    serviceType: 'Technical & On-Page SEO',
    contactService: 'SEO & Digital Marketing',
    seoTitle: 'Technical & On-Page SEO Services',
    seoDescription:
      'Clean technical SEO, crawlability fixes, semantic headings, structured data, canonicals and Core Web Vitals optimization for websites and online stores.',
    eyebrow: 'Search Engine Optimization',
    h1: 'Clean technical SEO foundations that search engines can crawl cleanly.',
    heroDescription:
      'We fix indexing barriers, refine page metadata, implement structured data and optimize loading speed so your website and service pages are clearly understood by search engines.',
    overview:
      'Even well-written websites struggle to appear in search results when broken canonicals, duplicate routes, unoptimized images or missing schema get in the way. Because we are engineers as well as SEO practitioners, we fix technical issues directly in your codebase instead of handing you a generic PDF checklist.',
    previewImage: null,
    previewAlt: 'Technical SEO crawlability, structured data and speed optimization blueprint',
    previewType: 'marketing',
    problemsSolved: [
      {
        title: 'Pages missing from Google or showing wrong titles',
        detail: 'Misconfigured robots tags, missing canonicals and duplicate metadata confuse search crawlers.',
      },
      {
        title: 'Heavy images and scripts hurting mobile speed',
        detail: 'Slow Largest Contentful Paint and layout shifts degrade both user experience and search performance.',
      },
      {
        title: 'Weak internal linking and messy heading hierarchy',
        detail: 'Multiple H1 tags, skipped heading levels and orphaned pages hide your most important commercial services.',
      },
      {
        title: 'Single-page apps that fail direct URL indexing',
        detail: 'Proper routing, sitemaps, per-route metadata and clean rewrites ensure every key page can be crawled.',
      },
    ],
    whatsIncluded: [
      'Full technical crawl and indexing diagnostic',
      'Per-route unique titles, meta descriptions and self-referencing canonicals',
      'Clean XML sitemap, robots.txt and JSON-LD structured data',
      'Semantic heading cleanup, internal linking and image alt text audit',
      'Performance optimization for faster mobile and desktop loading',
    ],
    featuresAndDeliverables: [
      'Actionable technical SEO audit with direct code implementation',
      'Accurate Organization, Service, Product or BreadcrumbList schema',
      'Optimized image formats, lazy loading and layout-shift fixes',
      'Google Search Console verification and sitemap submission',
      'Clean keyword-to-page mapping avoiding cannibalization',
    ],
    process: [
      { step: '01', title: 'Technical Audit', detail: 'We inspect crawlability, speed, canonicals, schema and heading structure.' },
      { step: '02', title: 'On-Page Architecture', detail: 'We align each key page with clear search intent and unique metadata.' },
      { step: '03', title: 'Code Implementation', detail: 'We apply structured data, speed fixes and clean internal links directly.' },
      { step: '04', title: 'Verification', detail: 'Sitemap submission and Search Console inspection to confirm clean indexing.' },
    ],
    tools: ['Google Search Console', 'Lighthouse', 'JSON-LD Schema', 'XML Sitemaps', 'Semantic HTML', 'Core Web Vitals'],
    relatedProjectSlugs: ['grit-digital', 'laila-shamsi'],
    faqs: [
      {
        q: 'Do you actually implement the technical fixes or only send an audit?',
        a: 'For React, Next.js and custom web stacks we can implement the fixes directly in the codebase, covering metadata, canonicals, schema, sitemaps and image optimization.',
      },
      {
        q: 'Can technical SEO help an e-commerce store with many products?',
        a: 'Yes. Clean collection hierarchies, descriptive alt text, fast product images and proper canonical URLs prevent duplicate indexing issues.',
      },
      {
        q: 'Do you use safe, white-hat SEO practices?',
        a: 'Yes. We focus strictly on sustainable technical architecture, clear content structure and authentic user experience, never spammy links or keyword stuffing.',
      },
      {
        q: 'How is technical SEO different from Local SEO?',
        a: 'Technical SEO ensures your entire website is fast, crawlable and cleanly structured; Local SEO builds on top of that to connect your business with city-level and Google Maps searches.',
      },
    ],
    relatedServiceSlugs: ['local-seo', 'website-development', 'ecommerce-development', 'maintenance-technical-support'],
    consultationNote: 'Interested in Technical & On-Page SEO to improve our site indexing and speed.',
  },
  {
    slug: 'digital-marketing',
    aliases: ['seo-digital-marketing', 'social-media-marketing', 'social-media-management', 'marketing-strategy', 'content-marketing'],
    categoryId: 'digital-marketing',
    categoryTitle: 'Digital Marketing',
    serviceType: 'Digital Marketing',
    contactService: 'SEO & Digital Marketing',
    seoTitle: 'Digital Marketing & Social Media Management',
    seoDescription:
      'Structured social media management, content planning, email campaigns and conversion optimization that keep your brand active and trustworthy.',
    eyebrow: 'Digital Marketing',
    h1: 'Consistent digital presence that builds audience trust.',
    heroDescription:
      'We help businesses stay active, credible and clear across social channels, content and email, pairing cohesive visuals with structured monthly planning and conversion-minded website flows.',
    overview:
      'Customers routinely check a company’s social pages and recent updates before sending an inquiry. Sporadic posting and off-brand graphics create doubt. We bring structure to your digital marketing through planned content calendars, cohesive creative direction, email follow-ups and landing-page conversion improvements.',
    previewImage: null,
    previewAlt: 'Digital marketing, content planning and social reach strategy visual',
    previewType: 'marketing',
    problemsSolved: [
      {
        title: 'Dormant or inconsistent social media pages',
        detail: 'Months without updates make active businesses look closed or unreliable to prospective buyers.',
      },
      {
        title: 'Posting without a clear strategy or CTA',
        detail: 'Random graphics rarely connect back to your actual services, website or WhatsApp inquiry flow.',
      },
      {
        title: 'Traffic arriving on pages that do not convert',
        detail: 'Even interested visitors bounce if landing pages lack clear offers and simple next steps.',
      },
      {
        title: 'No time for founders to plan content every week',
        detail: 'A structured monthly content calendar removes guesswork and keeps publishing reliable.',
      },
    ],
    whatsIncluded: [
      'Channel strategy aligned with your services and target customers',
      'Structured monthly content planning and topic calendars',
      'Cohesive branded social creatives and clear caption writing',
      'Email announcement and lead follow-up structure',
      'Website CTA and inquiry flow conversion review',
    ],
    featuresAndDeliverables: [
      'Monthly social content calendar aligned with business priorities',
      'Branded visual posts, carousels and service highlights',
      'Profile bio, link and highlight optimization across active channels',
      'Conversion recommendations connecting social traffic to your site',
      'Clear monthly activity recap and next-month plan',
    ],
    process: [
      { step: '01', title: 'Channel Review', detail: 'We audit your current profiles, website messaging and target audience.' },
      { step: '02', title: 'Content Calendar', detail: 'We plan clear weekly themes covering services, proof and helpful tips.' },
      { step: '03', title: 'Creative Production', detail: 'We design cohesive visuals and concise copy ready for approval.' },
      { step: '04', title: 'Publish & Optimize', detail: 'Consistent scheduling paired with ongoing conversion and content refinements.' },
    ],
    tools: ['Content Calendars', 'Figma Creatives', 'Social Scheduling', 'Email Workflows', 'Google Analytics'],
    relatedProjectSlugs: ['laila-shamsi', 'grit-digital'],
    faqs: [
      {
        q: 'Will we approve content and designs before anything is published?',
        a: 'Yes. Every content calendar, visual set and caption batch is shared for your approval before scheduling.',
      },
      {
        q: 'Can you align our social media creatives with our website and brand identity?',
        a: 'Yes. We use the same typography, colors and messaging voice so customers get one seamless brand experience.',
      },
      {
        q: 'Do you also help improve the website pages our campaigns link to?',
        a: 'Yes. Combining conversion optimization on your landing pages with consistent social and SEO efforts makes every click more effective.',
      },
      {
        q: 'Can digital marketing be combined with Local or Technical SEO?',
        a: 'Yes. Many businesses pair ongoing social media management with SEO foundations for balanced long-term discovery.',
      },
    ],
    relatedServiceSlugs: ['local-seo', 'technical-seo', 'graphic-design', 'website-development'],
    consultationNote: 'Interested in Digital Marketing & Social Media Management for our brand.',
  },
  {
    slug: 'maintenance-technical-support',
    aliases: ['website-maintenance', 'performance-optimization', 'bug-fixing', 'hosting-setup', 'website-migration', 'monthly-technical-support'],
    categoryId: 'maintenance-support',
    categoryTitle: 'Maintenance & Support',
    serviceType: 'Maintenance & Technical Support',
    contactService: 'Maintenance & Technical Support',
    seoTitle: 'Website Maintenance & Technical Support',
    seoDescription:
      'Dependable website maintenance, speed optimization, bug fixing, hosting/domain configuration, migrations and monthly technical support by Syed Ahmad Digital.',
    eyebrow: 'Maintenance & Support',
    h1: 'Keep your website fast, secure and trouble-free after launch.',
    heroDescription:
      'Reliable technical care for live websites and web applications, covering routine updates, bug fixes, performance tuning, backups, hosting/DNS setup and safe migrations.',
    overview:
      'Launching a website is only step one. Content changes, browser updates, broken forms, slow media and DNS configuration issues inevitably come up over time. We act as your dependable technical partner so updates happen cleanly without breaking live pages.',
    previewImage: null,
    previewAlt: 'Website reliability, hosting DNS, backups and performance care diagram',
    previewType: 'maintenance',
    problemsSolved: [
      {
        title: 'Small layout bugs or broken forms staying unfixed for weeks',
        detail: 'Having no reliable developer on call turns minor issues into lost customer inquiries.',
      },
      {
        title: 'Gradual performance slowdown as new content is added',
        detail: 'Uncompressed uploads and aging dependencies make live sites sluggish on mobile devices.',
      },
      {
        title: 'Stressful domain, SSL or hosting migrations',
        detail: 'Incorrect DNS records can knock a website or business email offline when handled carelessly.',
      },
      {
        title: 'No backup routine before making updates',
        detail: 'Clean versioned backups ensure you can always roll back safely if something changes unexpectedly.',
      },
    ],
    whatsIncluded: [
      'Direct technical support for content edits, layout fixes and bugs',
      'Performance audits, image optimization and Core Web Vitals cleanup',
      'Hosting setup, custom domain DNS, SSL certificates and clean redirects',
      'Safe website migrations and scheduled code/database backups',
      'Security header checks and dependency updates',
    ],
    featuresAndDeliverables: [
      'Priority bug diagnosis and clean, tested code fixes',
      'Mobile and desktop speed optimization pass',
      'Verified HTTPS, DNS and hosting configuration',
      'Backup verification prior to updates or host transfers',
      'Clear summary of every change completed',
    ],
    process: [
      { step: '01', title: 'Site Health Check', detail: 'We inspect hosting, code structure, console errors, speed and backup state.' },
      { step: '02', title: 'Safe Backup', detail: 'We create clean restore points before modifying code, DNS or databases.' },
      { step: '03', title: 'Fix & Optimize', detail: 'We resolve bugs, update assets and verify across desktop and mobile.' },
      { step: '04', title: 'Ongoing Care', detail: 'Flexible one-off support or structured monthly technical maintenance.' },
    ],
    tools: ['Vercel', 'Render / VPS', 'DNS & SSL', 'Git Backups', 'Lighthouse', 'MongoDB Hygiene', 'Security Headers'],
    relatedProjectSlugs: ['laila-shamsi', 'grit-digital', 'pulse-social'],
    faqs: [
      {
        q: 'Can you maintain a website that was originally built by another developer?',
        a: 'Yes, after a quick codebase and hosting review to confirm the stack so we can give you an honest assessment.',
      },
      {
        q: 'Do you offer both one-off fixes and monthly support?',
        a: 'Yes. You can book a single optimization, migration or bug-fix engagement, or arrange ongoing monthly technical care.',
      },
      {
        q: 'Will my site go offline during a hosting or domain migration?',
        a: 'We prepare the destination environment and DNS records carefully beforehand to keep transitions as seamless as possible.',
      },
      {
        q: 'How quickly can we request updates once on support?',
        a: 'You communicate directly via WhatsApp or email with clear confirmation of what is scheduled and completed.',
      },
    ],
    relatedServiceSlugs: ['website-development', 'technical-seo', 'full-stack-development', 'ecommerce-development'],
    consultationNote: 'Interested in Website Maintenance & Technical Support for our live site.',
  },
]

export const serviceDetailBySlug = Object.fromEntries(
  serviceDetailPages.map((page) => [page.slug, page]),
)

export function findServiceDetail(slug) {
  if (!slug) return null
  if (serviceDetailBySlug[slug]) {
    return { page: serviceDetailBySlug[slug], isAlias: false }
  }
  const aliasMatch = serviceDetailPages.find((p) => p.aliases?.includes(slug))
  if (aliasMatch) {
    return { page: aliasMatch, isAlias: true }
  }
  return null
}
