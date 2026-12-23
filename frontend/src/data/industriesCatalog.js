// Centralized Industries Directory (24 sectors we can serve based on confirmed capabilities)
// plus 3 deeply original dedicated industry detail pages (/industries/dental-clinics,
// /industries/restaurants, /industries/real-estate).
// Honest positioning: never implies prior client work in every listed sector.

export const industryDirectoryGroups = [
  {
    id: 'health-wellness',
    code: '01',
    title: 'Health & Wellness',
    items: [
      {
        name: 'Healthcare and Dental Clinics',
        focus: 'Patient-friendly clinic sites, appointment inquiries, local Google SEO and WhatsApp booking support.',
        recommendedService: 'Website & Software Development',
        detailSlug: 'dental-clinics',
      },
      {
        name: 'Hospitals and Medical Centers',
        focus: 'Multi-department websites, doctor directories, service pages and structured inquiry routing.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
      {
        name: 'Fitness and Gyms',
        focus: 'Membership showcases, class schedules, lead capture forms and social visual collateral.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
      {
        name: 'Salons and Beauty Businesses',
        focus: 'Service menus, appointment inquiry flows, local search visibility and cohesive brand visuals.',
        recommendedService: 'UI/UX & Graphic Design',
        detailSlug: null,
      },
    ],
  },
  {
    id: 'hospitality-retail',
    code: '02',
    title: 'Hospitality, Food & Retail',
    items: [
      {
        name: 'Restaurants and Cafés',
        focus: 'Mobile-first digital menus, table reservation requests, direct WhatsApp orders and menu design.',
        recommendedService: 'Website & Software Development',
        detailSlug: 'restaurants',
      },
      {
        name: 'Retail and E-Commerce',
        focus: 'Custom MERN online storefronts, structured product catalogs, order management and store SEO.',
        recommendedService: 'E-Commerce Development',
        detailSlug: null,
      },
      {
        name: 'Fashion and Clothing Brands',
        focus: 'Editorial lookbook storefronts, seasonal collection pages, mobile checkout and visual identity.',
        recommendedService: 'E-Commerce Development',
        detailSlug: null,
      },
      {
        name: 'Hotels and Hospitality',
        focus: 'Room showcase websites, direct booking inquiry flows, local SEO and hospitality collateral.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
      {
        name: 'Travel and Tourism',
        focus: 'Tour package showcases, itinerary inquiry forms, WhatsApp lead routing and search optimization.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
    ],
  },
  {
    id: 'property-industrial',
    code: '03',
    title: 'Property, Trade & Industrial',
    items: [
      {
        name: 'Real Estate Agencies',
        focus: 'Filterable property showcases, buyer lead qualification, viewing requests and project brochures.',
        recommendedService: 'Website & Software Development',
        detailSlug: 'real-estate',
      },
      {
        name: 'Construction and Architecture',
        focus: 'Project portfolio websites, company profiles, capability decks and structured client inquiries.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
      {
        name: 'Manufacturing',
        focus: 'Product specification catalogs, B2B quote forms, inventory dashboards and company profiles.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
      {
        name: 'Automotive Businesses',
        focus: 'Service booking forms, vehicle or parts catalogs, local Google visibility and WhatsApp alerts.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
      {
        name: 'Logistics and Transportation',
        focus: 'Shipment quote intake, internal dispatch dashboards, customer portals and automated notifications.',
        recommendedService: 'AI & Business Automation',
        detailSlug: null,
      },
      {
        name: 'Agriculture',
        focus: 'Supplier & produce websites, distributor inquiry workflows, inventory tracking and brand collateral.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
    ],
  },
  {
    id: 'education-tech-community',
    code: '04',
    title: 'Education, Tech & Community',
    items: [
      {
        name: 'Education and Academies',
        focus: 'Course catalogs, admission inquiry automation, custom LMS portals and student FAQ assistants.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
      {
        name: 'Schools and Training Institutes',
        focus: 'Clean institutional websites, admission forms, notice updates and parent communication flows.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
      {
        name: 'Startups and SaaS Companies',
        focus: 'Full-stack MERN web products, UI/UX design systems, landing pages and workflow integrations.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
      {
        name: 'Sports and Cricket Organizations',
        focus: 'Team websites, registration forms, fixture/record web portals and branded match graphics.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
      {
        name: 'Nonprofit Organizations',
        focus: 'Mission-focused websites, volunteer & inquiry forms, event updates and accessible reading layouts.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
    ],
  },
  {
    id: 'professional-local',
    code: '05',
    title: 'Professional & Local Services',
    items: [
      {
        name: 'Professional Services',
        focus: 'Credible service websites, case-study layouts, booking flows and ongoing technical maintenance.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
      {
        name: 'Law Firms',
        focus: 'Clear practice-area pages, attorney profiles, confidential consultation forms and local SEO.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
      {
        name: 'Consulting Businesses',
        focus: 'Authority-focused agency websites, discovery call flows, CRM lead routing and company profiles.',
        recommendedService: 'Website & Software Development',
        detailSlug: null,
      },
      {
        name: 'Local Service Businesses',
        focus: 'Fast local landing pages, Google Business Profile alignment, WhatsApp capture and simple updates.',
        recommendedService: 'SEO & Digital Marketing',
        detailSlug: null,
      },
    ],
  },
]

export const allDirectoryIndustries = industryDirectoryGroups.flatMap((g) => g.items)

export const industryDetailPages = [
  {
    slug: 'dental-clinics',
    aliases: ['healthcare-dental-clinics', 'healthcare'],
    code: '01',
    shortLabel: 'Dental & Clinic',
    title: 'Healthcare & Dental Clinics',
    seoTitle: 'Websites & Automation for Dental & Healthcare Clinics',
    seoDescription:
      'Patient-friendly clinic websites, appointment inquiry systems, Local SEO and WhatsApp automation engineered for dental and medical practices.',
    eyebrow: 'Industry Solutions · Healthcare',
    h1: 'Build patient confidence and simplify clinic bookings.',
    heroDescription:
      'Patients evaluate a clinic’s professionalism online before they ever call. We help dental and healthcare practices present treatments clearly, rank locally on Google and streamline appointment requests.',
    image: '/industries/healthcare.webp',
    imageAlt: 'Modern dental clinic treatment room with clean architectural lighting and examination chair',
    contactService: 'Website & Software Development',
    businessPreset: 'Healthcare & Dental Clinic',
    challenges: [
      {
        title: 'Patients struggle to find treatments, timings or clinic location on mobile',
        detail: 'Outdated clinic pages or social-only profiles force patients to message repeatedly just for basic details.',
      },
      {
        title: 'Front desk overwhelmed by repetitive appointment calls and messages',
        detail: 'Reception staff lose time answering identical questions about consultation hours, directions and booking availability.',
      },
      {
        title: 'Low visibility in nearby Google Maps and local treatment searches',
        detail: 'Missing local SEO structure and unoptimized Google Business Profiles hand local patients to nearby competitors.',
      },
      {
        title: 'Missed follow-ups and preventable appointment no-shows',
        detail: 'Without clear booking confirmation and reminder workflows, interested patients forget or drop off.',
      },
    ],
    websiteFeatures: [
      'Clean, reassuring treatment pages written in patient-friendly language',
      'Approved doctor and specialist profiles highlighting verified qualifications',
      'Mobile-first click-to-call, Google Maps directions and one-tap WhatsApp booking',
      'Fast-loading pages with accessible typography and clear clinic hours',
      'Structured contact and appointment request forms with spam protection',
    ],
    softwareSolutions: [
      'Custom online appointment request and patient intake portal',
      'Clinic reception dashboard for reviewing and confirming daily booking slots',
      'Structured patient inquiry log synced cleanly to internal records',
      'Role-based access so staff only view the administrative tools they need',
    ],
    aiOpportunities: [
      'Grounded website or WhatsApp FAQ assistant answering approved clinic hours, directions and preparation questions',
      'Automated appointment request capture capturing preferred treatment and time window',
      'Immediate human reception handoff for all clinical questions or urgent scheduling needs',
      'Automated pre-visit confirmation and appointment reminder alerts',
    ],
    marketingSolutions: [
      'Local SEO and Google Business Profile optimization for nearby treatment searches',
      'Technical SEO with LocalBusiness schema and clean service-page metadata',
      'Consistent, trustworthy clinic social media visuals and awareness posts',
      'Clear print/digital clinic brochures and patient information collateral',
    ],
    demoDirection: {
      label: 'Industry Concept Blueprint (Not a Past Client Build)',
      title: 'Dental Clinic Booking & Local Discovery System',
      summary:
        'A focused clinic architecture pairing a calm treatment-led website, verified doctor directory, local Google Business alignment and WhatsApp appointment routing with strict reception handoff.',
    },
    relatedWorkSlugs: ['grit-digital'],
    faqs: [
      {
        q: 'Will an AI assistant give medical or dental advice to patients?',
        a: 'No. Any healthcare assistant we configure is strictly restricted to administrative details — clinic timings, location, approved service descriptions and booking intake — with immediate escalation to human staff for clinical questions.',
      },
      {
        q: 'Can patients request appointments via WhatsApp as well as a website form?',
        a: 'Yes. We integrate both structured web booking forms and direct WhatsApp inquiry buttons so patients can reach reception whichever way they prefer.',
      },
      {
        q: 'Can you help our clinic appear cleanly on Google Maps?',
        a: 'Yes. We align your website’s Local SEO structure, metadata and Google Business Profile categories so nearby patients find accurate clinic information.',
      },
      {
        q: 'Can we update doctor timings or add new treatments later?',
        a: 'Yes. We can either configure clean content updates for your team or handle routine updates through ongoing website maintenance.',
      },
    ],
  },
  {
    slug: 'restaurants',
    aliases: ['restaurants-cafes'],
    code: '02',
    shortLabel: 'Restaurant & Café',
    title: 'Restaurants & Cafés',
    seoTitle: 'Websites, Digital Menus & Automation for Restaurants',
    seoDescription:
      'Mobile-first restaurant websites, scannable digital menus, reservation inquiry flows, menu graphic design and local SEO for cafés and dining brands.',
    eyebrow: 'Industry Solutions · Hospitality',
    h1: 'Turn menu views into direct reservations and orders.',
    heroDescription:
      'Hungry diners decide quickly on their phones. We build fast hospitality websites, scannable digital menus, print menu collateral and direct WhatsApp ordering or table reservation flows.',
    image: '/industries/restaurants.webp',
    imageAlt: 'Warm editorial restaurant and café interior setting',
    contactService: 'Website & Software Development',
    businessPreset: 'Restaurant & Café',
    challenges: [
      {
        title: 'Hard-to-read PDF or blurry photo menus on mobile phones',
        detail: 'Pinching and zooming through slow PDF menus frustrates diners and loses impulse orders.',
      },
      {
        title: 'Heavy reliance on third-party delivery apps with high commissions',
        detail: 'Without a clear direct website and WhatsApp order flow, repeat local customers default to aggregator apps.',
      },
      {
        title: 'Peak-hour calls going unanswered during dinner rush',
        detail: 'Staff managing the floor cannot answer every call asking for branch location, timings or table availability.',
      },
      {
        title: 'Inconsistent visuals between print menus, website and social posts',
        detail: 'Mismatched flyers and social creatives dilute the atmosphere your hospitality brand works hard to create.',
      },
    ],
    websiteFeatures: [
      'Fast, scannable mobile-first digital menu organized by category and dish',
      'Direct WhatsApp ordering and table reservation request flows',
      'Branch locations, dine-in hours, parking/delivery notes and one-tap map links',
      'High-impact food and interior photography optimized for fast mobile loading',
      'Clean seasonal offers and catering inquiry sections',
    ],
    softwareSolutions: [
      'Custom digital menu manager so prices and daily specials update easily',
      'Direct online order or takeaway request interface for local customers',
      'Browser-based POS or counter order management tools when required',
      'Customer feedback collection panel helping managers track dining experience',
    ],
    aiOpportunities: [
      'Instant WhatsApp or web assistant answering menu items, branch hours and location questions',
      'Structured table reservation intake capturing party size, date and phone number for host confirmation',
      'Automated post-visit feedback prompts routed cleanly to restaurant management',
      'Direct counter alert notifications for incoming group or catering requests',
    ],
    marketingSolutions: [
      'Local SEO and Google Business Profile setup for "near me" dining searches',
      'Print-ready restaurant menu design, table cards and promotional flyers',
      'Cohesive social media post templates for new dishes and seasonal offers',
      'Consistent brand identity across packaging, menus, web and Instagram',
    ],
    demoDirection: {
      label: 'Industry Concept Blueprint (Not a Past Client Build)',
      title: 'Hospitality Website, Digital Menu & Direct Reservation System',
      summary:
        'A cohesive dining experience uniting a fast category-based mobile menu, direct WhatsApp reservation/order handoff, local Google visibility and matching print menu design.',
    },
    relatedWorkSlugs: ['laila-shamsi'],
    faqs: [
      {
        q: 'Can our digital menu work with a QR code on restaurant tables?',
        a: 'Yes. Your mobile-first menu page loads cleanly from table QR codes without forcing guests to download bulky PDFs.',
      },
      {
        q: 'Can you also design our printed menu and promotional flyers?',
        a: 'Yes. We design matching print-ready menus, flyers and social posts so your in-house experience aligns with your website.',
      },
      {
        q: 'Do you support direct WhatsApp orders without paying aggregator commissions?',
        a: 'Yes. Customers can browse items cleanly and submit direct order or reservation requests straight to your restaurant’s WhatsApp.',
      },
      {
        q: 'How easy is it to update dish prices or seasonal specials?',
        a: 'We can structure an easy catalog view for your staff or handle periodic menu updates quickly through ongoing support.',
      },
    ],
  },
  {
    slug: 'real-estate',
    aliases: ['real-estate-agencies'],
    code: '03',
    shortLabel: 'Real Estate',
    title: 'Real Estate',
    seoTitle: 'Websites, Lead Qualification & CRM Systems for Real Estate',
    seoDescription:
      'Property showcase websites, filterable listing catalogs, automated buyer qualification and CRM lead routing for real estate agencies and developers.',
    eyebrow: 'Industry Solutions · Real Estate',
    h1: 'Showcase properties clearly and route serious buyer leads fast.',
    heroDescription:
      'High-value property buyers expect refined presentation and immediate follow-up. We build filterable property websites, structured inquiry capture and automated lead routing so serious buyers reach your agents first.',
    image: '/industries/real-estate.webp',
    imageAlt: 'Contemporary architectural villa exterior at twilight representing real estate showcase',
    contactService: 'Website & Software Development',
    businessPreset: 'Real Estate Agency / Developer',
    challenges: [
      {
        title: 'Property listings scattered across chat groups and unorganized posts',
        detail: 'Buyers and overseas investors struggle to compare available plots, homes or payment plans in one credible place.',
      },
      {
        title: 'Slow response times causing warm leads to contact another agency',
        detail: 'When website or WhatsApp inquiries sit unrouted for hours, buyers move on quickly.',
      },
      {
        title: 'Agents spending hours manually qualifying unverified inquiries',
        detail: 'Without structured intake (buy vs. rent, city, size, budget range), advisors waste calls before knowing buyer intent.',
      },
      {
        title: 'Outdated project brochures that hurt developer credibility',
        detail: 'Premium residential and commercial developments need sharp digital profiles alongside clean web showcases.',
      },
    ],
    websiteFeatures: [
      'Filterable property showcase pages by city, type, size and status',
      'Clean listing detail pages with photography, key specs and location context',
      'Direct WhatsApp and viewing-request capture attached to every property',
      'Dedicated developer project pages built for local and overseas buyers',
      'Fast responsive engineering designed for mobile sharing over WhatsApp',
    ],
    softwareSolutions: [
      'Custom property listing management dashboard for updating inventory cleanly',
      'Tailored real estate CRM tracking buyer leads, stages and agent assignments',
      'Viewing schedule tracker and internal reporting dashboard for sales leads',
      'Client portal options for sharing approved project updates or documents',
    ],
    aiOpportunities: [
      'Automated buyer lead qualification collecting property type, area, size and timeline',
      'Instant CRM logging and WhatsApp/email alert routing to the right property advisor',
      'Site-visit request intake synced cleanly with agent availability',
      'Grounded website FAQ assistant answering approved project specs and payment structure overviews',
    ],
    marketingSolutions: [
      'Technical and Local SEO targeting city-specific residential and commercial searches',
      'Polished digital project brochures, investor company profiles and social creatives',
      'Landing pages built cleanly for new housing phases or flagship projects',
      'Consistent agency visual identity across web, print collateral and social channels',
    ],
    demoDirection: {
      label: 'Industry Concept Blueprint (Not a Past Client Build)',
      title: 'Property Showcase & Automated Buyer Lead Pipeline',
      summary:
        'A clean real estate platform combining filterable listings, structured viewing-request forms, automated CRM lead tagging and instant agent alerts.',
    },
    relatedWorkSlugs: ['grit-digital', 'pulse-social'],
    faqs: [
      {
        q: 'Can our agents add or mark properties as sold without calling a developer?',
        a: 'Yes. We can include an admin listing panel so your team adds new listings, updates photos and changes availability in minutes.',
      },
      {
        q: 'Can incoming property inquiries automatically tell us which listing the buyer viewed?',
        a: 'Yes. Forms and WhatsApp inquiry links can carry the exact property title or reference automatically so agents have immediate context.',
      },
      {
        q: 'Do you also design project brochures and agency company profiles?',
        a: 'Yes. We design clean PDF brochures and company profiles that match your website and share crisply over WhatsApp.',
      },
      {
        q: 'Can you connect website inquiries to our spreadsheet or CRM?',
        a: 'Yes. Using n8n workflows or custom API routes, leads log cleanly into Google Sheets or your CRM with instant agent notifications.',
      },
    ],
  },
]

export const industryDetailBySlug = Object.fromEntries(
  industryDetailPages.map((p) => [p.slug, p]),
)

export function findIndustryDetail(slug) {
  if (!slug) return null
  if (industryDetailBySlug[slug]) {
    return { page: industryDetailBySlug[slug], isAlias: false }
  }
  const aliasMatch = industryDetailPages.find((p) => p.aliases?.includes(slug))
  if (aliasMatch) {
    return { page: aliasMatch, isAlias: true }
  }
  return null
}
