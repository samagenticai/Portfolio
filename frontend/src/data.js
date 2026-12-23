// Centralized Brand, Navigation, Services, Projects, Industries & FAQ Data
// Re-exports blog & legal data for single-source imports across the multi-page app.

export { blogPosts } from './data/blogPosts.js'
export { legalPages } from './data/legalPages.js'
export {
  allDirectoryIndustries,
  findIndustryDetail,
  industryDetailBySlug,
  industryDetailPages,
  industryDirectoryGroups,
} from './data/industriesCatalog.js'
export {
  findServiceDetail,
  serviceDetailBySlug,
  serviceDetailPages,
} from './data/serviceDetails.js'
export {
  allCatalogServices,
  publishedCatalogServices,
  serviceCategories,
  unconfirmedCatalogServices,
} from './data/servicesCatalog.js'

export const brand = {
  name: 'Syed Ahmad Digital',
  shortName: 'Syed Ahmad',
  subtitle: 'DIGITAL',
  monogram: 'SA',
  logo: '/sa-logo.webp',
  tagline: 'Development, design, digital marketing and AI automation for ambitious businesses.',
  website: 'https://syedahmad.site',
  domain: 'syedahmad.site',
  email: 'syedahmadmohayyudin@gmail.com',
  whatsappNumber: '+92 323 6177455',
  whatsappHref: 'https://wa.me/923236177455',
  location: 'Multan, Pakistan · Remote Worldwide',
  workingHours: 'Mon to Sat, 10:00 AM to 10:00 PM PKT',
  photo: '/founder.webp',
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/samagenticai' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/syed-ahmad-mohayyudin/' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/syedahmadmohayyudin' },
  ],
}

export const navigationLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services', dropdown: 'services' },
  { to: '/work', label: 'Work' },
  { to: '/industries', label: 'Industries' },
  { to: '/ai-automation', label: 'AI & Automation' },
  { to: '/about', label: 'About', dropdown: 'about' },
]

export const serviceMenuCategories = [
  {
    id: 'development',
    title: 'Development',
    links: [
      { label: 'Website Development', to: '/services/website-development' },
      { label: 'Full Stack Development', to: '/services/full-stack-development' },
      { label: 'E-Commerce', to: '/services/ecommerce-development' },
      { label: 'Custom Software', to: '/services/custom-software-development' },
    ],
  },
  {
    id: 'creative',
    title: 'Creative',
    links: [
      { label: 'UI/UX Design', to: '/services/ui-ux-design' },
      { label: 'Graphic Design', to: '/services/graphic-design' },
      { label: 'Brand Identity', to: '/services/graphic-design' },
    ],
  },
  {
    id: 'marketing',
    title: 'Marketing',
    links: [
      { label: 'Local SEO', to: '/services/local-seo' },
      { label: 'Technical SEO', to: '/services/technical-seo' },
      { label: 'Digital Marketing', to: '/services/digital-marketing' },
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    accent: true,
    links: [
      { label: 'AI Chatbots', to: '/services/ai-chatbot-development' },
      { label: 'Business Automation', to: '/services/ai-business-automation' },
      { label: 'AI Agents', to: '/ai-automation' },
      { label: 'n8n Automation', to: '/services/n8n-automation' },
    ],
  },
]

export const aboutMenuLinks = [
  {
    label: 'About Agency',
    to: '/about',
    description: 'Founder-led engineering & approach',
  },
  {
    label: 'Our Team',
    to: '/team',
    description: 'Direct collaboration, zero agency bloat',
  },
  {
    label: 'Blog',
    to: '/blog',
    description: 'Practical notes on web, AI & growth',
  },
  {
    label: 'Contact',
    to: '/contact',
    description: 'Start a project or request a quote',
  },
]

export const services = [
  {
    id: 'website-software-development',
    slug: 'website-development',
    legacySlugs: ['custom-software-development', 'website-software-development'],
    categoryAnchor: 'web-development',
    code: '01',
    shortLabel: 'Web & Software',
    title: 'Website & Software Development',
    description:
      'High-performing websites, full-stack MERN applications, dashboards and tailored business software built for speed and scale.',
    overview:
      'We engineer fast, responsive websites and custom full-stack web applications using React, Next.js, Node.js, Express and MongoDB — tailored around how your customers inquire and how your team operates.',
    previewImage: '/portfolio/grit-digital.webp',
    previewType: 'image',
    items: [
      'Business websites, landing pages & full redesigns',
      'Full-stack MERN, React.js & Next.js web applications',
      'Custom CRM, POS, LMS, booking systems & dashboards',
      'REST API engineering & third-party integrations',
    ],
    idealFor: ['Clinics, agencies & growing companies', 'Startups launching SaaS or web apps', 'Teams replacing manual spreadsheets'],
  },
  {
    id: 'ecommerce-development',
    slug: 'ecommerce-development',
    categoryAnchor: 'ecommerce',
    code: '02',
    shortLabel: 'E-Commerce',
    title: 'E-Commerce Development',
    description:
      'Conversion-focused online storefronts with structured product catalogs, mobile-first checkout and clean order management.',
    overview:
      'We craft refined online stores engineered for effortless mobile shopping, clean product discovery, payment gateway integration and straightforward order administration.',
    previewImage: '/portfolio/laila-shamsi-desktop.webp',
    previewType: 'image',
    items: [
      'Custom MERN & React e-commerce storefronts',
      'Structured product catalogs, collections & variants',
      'Payment gateway & order management workflows',
      'Store conversion tuning & ongoing care',
    ],
    idealFor: ['Fashion & apparel brands', 'Retail stores expanding online', 'Direct-to-consumer businesses'],
  },
  {
    id: 'ai-business-automation',
    slug: 'ai-business-automation',
    categoryAnchor: 'ai-automation',
    code: '03',
    shortLabel: 'AI & Automation',
    title: 'AI & Business Automation',
    description:
      'Practical AI chatbots, WhatsApp automation, n8n workflows and smart lead routing that save hours of daily manual work.',
    overview:
      'We build grounded AI assistants and reliable automation workflows connecting your website, WhatsApp inquiries, email and CRM so repetitive tasks happen accurately in the background.',
    previewImage: null,
    previewType: 'automation',
    items: [
      'AI chatbots, agents & internal knowledge assistants',
      'WhatsApp Business & customer support automation',
      'n8n workflow, CRM, email & lead routing pipelines',
      'Appointment, document & reporting automation',
    ],
    idealFor: ['Clinics managing daily bookings', 'Real estate & service agencies', 'Operations & e-commerce teams'],
  },
  {
    id: 'ui-ux-graphic-design',
    slug: 'ui-ux-design',
    categoryAnchor: 'ui-ux-design',
    code: '04',
    shortLabel: 'UI/UX & Design',
    title: 'UI/UX & Graphic Design',
    description:
      'Cohesive web and mobile interfaces, Figma design systems, brand identities, menus and social creatives built for lasting trust.',
    overview:
      'Strong visual identity builds immediate credibility. We design clean website and mobile app UI in Figma alongside logo systems, brand guidelines, restaurant menus, profiles and social visuals.',
    previewImage: null,
    previewType: 'design',
    items: [
      'Website, mobile app & dashboard UI/UX in Figma',
      'Wireframing, prototyping, design systems & audits',
      'Logo design, brand identity & company profiles',
      'Social creatives, brochures, banners & menus',
    ],
    idealFor: ['New businesses launching a brand', 'Teams modernizing digital products', 'Hospitality & retail brands'],
  },
  {
    id: 'seo-digital-marketing',
    slug: 'digital-marketing',
    categoryAnchor: 'seo',
    code: '05',
    shortLabel: 'SEO & Marketing',
    title: 'SEO & Digital Marketing',
    description:
      'Technical and local SEO foundations, Google Business visibility and structured social media management that drive qualified leads.',
    overview:
      'We help local and international businesses show up cleanly in Google search and stay consistent across social channels through technical SEO, keyword research, content planning and conversion tuning.',
    previewImage: null,
    previewType: 'marketing',
    items: [
      'Technical, on-page, local & e-commerce SEO',
      'SEO audits, Search Console & analytics setup',
      'Google Business Profile & content optimization',
      'Social media management, email & conversion strategy',
    ],
    idealFor: ['Clinics & local practices', 'Restaurants & retail shops', 'Service companies targeting organic search'],
  },
  {
    id: 'maintenance-technical-support',
    slug: 'maintenance-technical-support',
    categoryAnchor: 'maintenance-support',
    code: '06',
    shortLabel: 'Maintenance & Support',
    title: 'Maintenance & Technical Support',
    description:
      'Reliable ongoing updates, speed optimization, bug fixing, hosting/domain setup and monthly technical care.',
    overview:
      'Keep your website and applications fast, secure and up to date without hiring a full-time developer. We handle routine maintenance, migrations, backups, security headers and rapid bug fixes.',
    previewImage: null,
    previewType: 'maintenance',
    items: [
      'Ongoing website updates, backups & bug fixing',
      'Performance optimization & security hardening',
      'Hosting setup, domain DNS & website migrations',
      'Database hygiene & monthly technical support',
    ],
    idealFor: ['Businesses with live sites needing care', 'Growing stores & web apps', 'Founders wanting dependable technical support'],
  },
]

export const industries = [
  {
    id: 'healthcare',
    slug: 'dental-clinics',
    hasDetailPage: true,
    code: '01',
    shortLabel: 'Healthcare',
    title: 'Healthcare & Dental Clinics',
    subtitle: 'Make appointments easier and build patient confidence.',
    overview:
      'Patients judge clinical professionalism online before they ever call. We build calm, trustworthy clinic websites with structured treatment guides, doctor profiles, local Google SEO and one-tap appointment inquiries.',
    image: '/industries/healthcare.webp',
    imageAlt: 'Modern dental clinic treatment room with clean architectural lighting',
    servicePreset: 'Website & Software Development',
    businessPreset: 'Healthcare & Dental Clinic',
    solutions: [
      'Patient-friendly clinic website with treatment pages & timings',
      'Approved doctor & practitioner profiles with credentials',
      'Direct WhatsApp & online appointment inquiry flows',
      'Local SEO & Google Business Profile optimization',
    ],
  },
  {
    id: 'restaurants',
    slug: 'restaurants',
    hasDetailPage: true,
    code: '02',
    shortLabel: 'Restaurants',
    title: 'Restaurants & Cafés',
    subtitle: 'Turn menu views into reservations and direct orders.',
    overview:
      'Diners want to browse your menu, see real food visuals and book or order in seconds from their phones. We combine clean hospitality websites, scannable digital menus and cohesive promotional design.',
    image: '/industries/restaurants.webp',
    imageAlt: 'Editorial restaurant and café interior atmosphere',
    servicePreset: 'Website & Software Development',
    businessPreset: 'Restaurant & Café',
    solutions: [
      'Mobile-first digital menu with categories & verified pricing',
      'Direct WhatsApp ordering, table reservations & map directions',
      'Menu layouts, seasonal offer flyers & social food visuals',
      'Local Google visibility so nearby diners find you first',
    ],
  },
  {
    id: 'real-estate',
    slug: 'real-estate',
    hasDetailPage: true,
    code: '03',
    shortLabel: 'Real Estate',
    title: 'Real Estate',
    subtitle: 'Showcase properties and capture qualified inquiries.',
    overview:
      'Property buyers expect refined visual presentation and fast response times. We build filterable property showcases, clean project brochures and automated lead routing so serious inquiries reach your agents immediately.',
    image: '/industries/real-estate.webp',
    imageAlt: 'Contemporary architectural villa exterior at twilight',
    servicePreset: 'Website & Software Development',
    businessPreset: 'Real Estate Agency / Developer',
    solutions: [
      'High-impact property showcases & filterable listing catalogs',
      'Direct WhatsApp & agent inquiry capture on every listing',
      'Project brochures, visual branding & investor decks',
      'Targeted search visibility & automated lead routing',
    ],
  },
  {
    id: 'retail-ecommerce',
    slug: 'retail-ecommerce',
    hasDetailPage: false,
    code: '04',
    shortLabel: 'Retail & E-Commerce',
    title: 'Retail & E-Commerce',
    subtitle: 'Create seamless shopping and inventory experiences.',
    overview:
      'From seasonal fashion collections to local retail catalogs, we build fast, mobile-first e-commerce storefronts with clean product hierarchies, smooth checkout flows and reliable store care.',
    image: '/industries/retail.webp',
    imageAlt: 'Contemporary retail and fashion boutique showroom display',
    servicePreset: 'E-Commerce Development',
    businessPreset: 'Retail & E-Commerce Brand',
    solutions: [
      'Custom MERN & modern e-commerce storefronts built for speed',
      'Structured seasonal collections, variants & mobile checkout',
      'Product catalog management & streamlined order workflows',
      'Social media creatives, SEO & ongoing store maintenance',
    ],
  },
]

export const portfolioFilterCategories = [
  { slug: 'all', label: 'All Work' },
  { slug: 'websites', label: 'Websites' },
  { slug: 'full-stack-applications', label: 'Full Stack Applications' },
  { slug: 'e-commerce', label: 'E-Commerce' },
  { slug: 'custom-software', label: 'Custom Software' },
  { slug: 'ai-automation', label: 'AI & Automation' },
  { slug: 'ui-ux-design', label: 'UI/UX Design' },
  { slug: 'graphic-design', label: 'Graphic Design' },
  { slug: 'branding', label: 'Branding' },
  { slug: 'seo-marketing', label: 'SEO & Marketing' },
]

// Verified projects authorized for public display (Client Work & Internal Products clearly distinguished)
export const projects = [
  {
    _id: 'laila-shamsi',
    slug: 'laila-shamsi',
    legacySlugs: ['laila-shamsi', 'umiz-world'],
    volume: 'VOL. 01',
    projectType: 'Client Work',
    category: 'E-Commerce',
    categories: ['websites', 'e-commerce', 'full-stack-applications'],
    clientName: "UMI'Z WORLD (Laila Shamsi)",
    country: 'Pakistan',
    coverImage: '/portfolio/laila-shamsi-desktop.webp',
    mobileImage: '/portfolio/laila-shamsi-mobile.webp',
    gallery: ['/portfolio/laila-shamsi-desktop.webp', '/portfolio/laila-shamsi-mobile.webp'],
    featured: true,
    isClientWork: true,
    title: "UMI'Z WORLD (Laila Shamsi)",
    industry: 'Pakistani Eastern Wear · E-Commerce',
    year: '2026',
    shortDescription:
      "Full-stack MERN storefront for the UMI'Z WORLD Eastern wear collection, live on lailashamsi.com.",
    brandingNote:
      "This production storefront operates under the UMI'Z WORLD brand identity on the lailashamsi.com domain.",
    goal:
      "Build a refined, fast MERN stack e-commerce storefront for Pakistani Eastern wear — showcasing unstitched suits, festive pret and couture collections with smooth browsing on desktop and mobile.",
    challenge:
      'Fashion shoppers in Pakistan browse primarily on mobile and expect clear fabric photography, straightforward category filtering and frictionless Cash-on-Delivery and WhatsApp support.',
    solution:
      "Engineered a custom MongoDB, Express, React and Node.js storefront for UMI'Z WORLD (hosted at lailashamsi.com) with editorial hero showcases, structured seasonal collections, wishlist/cart flows and direct WhatsApp customer support.",
    workSummary:
      "Developed full-stack with MongoDB, Express, React and Node.js, combining luxury storefront presentation, structured product collections and mobile-first checkout for UMI'Z WORLD on lailashamsi.com.",
    features: [
      'Responsive editorial storefront tailored for mobile and desktop shopping',
      'Structured collections for new arrivals, festive pret, unstitched suits and sales',
      'Product catalog management, search, wishlist and shopping bag flows',
      'Cash-on-Delivery storefront messaging and direct WhatsApp order assistance',
    ],
    ourWork: [
      { area: 'MERN Architecture', detail: 'Full-stack MongoDB, Express, React and Node.js storefront and API' },
      { area: 'Catalog & Collections', detail: 'Clean browsing across unstitched, luxury pret and couture wear' },
      { area: 'Mobile Shopping UX', detail: 'Fast mobile-first product discovery and cart experience' },
    ],
    deliverables: [
      'Full-stack MERN e-commerce web application',
      'Product catalog management for seasonal collections',
      'Mobile-responsive luxury shopping experience',
      'Live production deployment at lailashamsi.com',
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    verifiedOutcomes: [
      'Deployed live in production at lailashamsi.com with full desktop and mobile responsiveness.',
      'Unified product discovery across seasonal Eastern wear collections with direct WhatsApp support.',
    ],
    tags: ['MERN Stack', 'E-Commerce', 'React', 'Node.js', 'MongoDB'],
    servicePreset: 'E-Commerce Development',
    businessPreset: 'Retail & E-Commerce Brand',
    live: 'https://www.lailashamsi.com/',
  },
  {
    _id: 'grit-digital',
    slug: 'grit-digital',
    legacySlugs: ['grit-digital-agency'],
    volume: 'VOL. 02',
    projectType: 'Client Work',
    category: 'Websites',
    categories: ['websites', 'ui-ux-design'],
    clientName: 'Grit Digital',
    country: 'International',
    coverImage: '/portfolio/grit-digital.webp',
    mobileImage: null,
    gallery: ['/portfolio/grit-digital.webp'],
    featured: true,
    isClientWork: true,
    title: 'Grit Digital',
    industry: 'Digital & AI Agency',
    year: '2026',
    shortDescription:
      'Conversion-focused digital agency website presenting web systems, AI services and discovery call capture.',
    goal:
      'Create a crisp, high-converting agency website for Grit Digital showcasing full-stack web platforms, AI services, technical SEO and direct consultation booking.',
    challenge:
      'Service agencies often overwhelm visitors with cluttered pages and vague messaging. Grit Digital needed an authoritative, fast-loading layout that communicates technical capability and guides visitors to book a discovery call.',
    solution:
      'Designed and built a clean, responsive agency website with strong typographic hierarchy, structured service and pipeline sections, technical SEO foundations and a frictionless discovery-call CTA flow.',
    workSummary:
      'Built a modern agency website with clear service positioning, responsive layouts and streamlined lead capture designed to turn visitors into booked discovery calls.',
    features: [
      'High-contrast editorial layout tailored for digital and AI agency positioning',
      'Structured sections for custom agency websites, lead capture and SEO optimization',
      'Direct discovery call booking and portfolio navigation architecture',
      'Clean responsive engineering with fast load performance across viewports',
    ],
    ourWork: [
      { area: 'Agency Web Design', detail: 'Clean high-contrast layout tailored for digital growth and web systems' },
      { area: 'Service Architecture', detail: 'Clear presentation of web engineering, lead pipelines and SEO' },
      { area: 'Responsive Frontend', detail: 'Fast-loading responsive pages engineered for desktop and mobile' },
    ],
    deliverables: [
      'Complete responsive digital agency website',
      'Structured web systems and service presentation sections',
      'Discovery call and inquiry conversion flow',
      'Technical SEO and metadata foundation',
    ],
    techStack: ['React', 'Tailwind CSS', 'MERN Stack', 'Technical SEO'],
    verifiedOutcomes: [
      'Delivered a complete, responsive digital agency frontend with clear service positioning and consultation flow.',
      'External domain is currently offline; live preview link is paused until an updated URL is confirmed.',
    ],
    tags: ['Agency Website', 'Web Development', 'UI/UX Design', 'Technical SEO'],
    servicePreset: 'Website Development',
    businessPreset: 'Agency / Service Business',
    live: null,
    liveStatusNote: 'External URL currently unavailable — live link hidden until an active domain is confirmed.',
  },
  {
    _id: 'pulse-social',
    slug: 'pulse-social',
    legacySlugs: ['pulse-social-app'],
    volume: 'VOL. 03',
    projectType: 'Internal Product',
    category: 'Full Stack Applications',
    categories: ['full-stack-applications', 'custom-software', 'ui-ux-design'],
    clientName: 'Pulse Social',
    country: 'Internal Web Product',
    coverImage: '/portfolio/pulse-social.webp',
    mobileImage: '/portfolio/pulse-social-mobile.webp',
    gallery: ['/portfolio/pulse-social.webp', '/portfolio/pulse-social-mobile.webp'],
    featured: true,
    isClientWork: true,
    title: 'Pulse Social',
    industry: 'Social Networking Web App',
    year: '2026',
    shortDescription:
      'Full-stack social web application with live feeds, stories, reels navigation and mobile-first dark UI.',
    goal:
      'Engineer an interactive full-stack social web application supporting user feeds, stories, reels navigation, saved posts, messaging views and guest browsing across desktop and mobile.',
    challenge:
      'Modern social platforms require responsive multi-column desktop navigation that translates cleanly into a thumb-friendly mobile tab bar while handling authentication, guest exploration and dynamic feed updates.',
    solution:
      'Built Pulse Social as an internal full-stack product with a three-column desktop feed layout, quick-action creation controls, guest preview mode, and an app-like mobile navigation shell deployed live on Vercel.',
    workSummary:
      'Engineered a full-stack social web platform featuring live user feeds, stories, reels, saved collections, guest exploration and responsive desktop/mobile layouts deployed live on Vercel.',
    features: [
      'Dynamic Home Feed with For You, Following and Latest feed views',
      'Stories, Post Composer, Spatial Reels, Trending, Messages and Saved Posts navigation',
      'Guest browsing mode alongside full account authentication flows',
      'Responsive desktop three-column shell and dedicated mobile bottom tab navigation',
    ],
    ourWork: [
      { area: 'Full-Stack Social Feed', detail: 'Dynamic feed rendering, post creation controls and saved collections' },
      { area: 'Cross-Device App UI', detail: 'Three-column desktop dashboard paired with native-style mobile navigation' },
      { area: 'Cloud Deployment', detail: 'Live full-stack deployment on Vercel with guest access mode' },
    ],
    deliverables: [
      'Full-stack social networking web application',
      'Desktop & mobile responsive application interface',
      'Authentication and guest browsing workflows',
      'Live cloud deployment on Vercel',
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'Vercel'],
    verifiedOutcomes: [
      'Deployed live on Vercel with working guest browsing mode and populated live feed.',
      'Demonstrates full-stack product engineering across both desktop web and mobile viewports.',
    ],
    tags: ['Full-Stack', 'Web App', 'React', 'Node.js', 'Vercel'],
    servicePreset: 'Custom Software Development',
    businessPreset: 'Startup / Product Team',
    live: 'https://code-alpha-social-media-app-psi.vercel.app/',
  },
]

// Concept Explorations (Internal concept work — clearly separated from Client Work & Internal Products)
export const studioShowcaseItems = [
  {
    _id: 'concept-design-gallery',
    slug: 'concept-design-gallery',
    projectType: 'Concept Project',
    category: 'Graphic Design',
    categories: ['graphic-design', 'ui-ux-design'],
    title: 'Hospitality & Retail Creative Kit',
    industry: 'Graphic Design · Print & Social',
    year: '2026',
    shortDescription:
      'Internal concept system covering print-ready restaurant menus, promotional flyers and cohesive social post layouts.',
    goal:
      'Show how cohesive print and social design systems help restaurants, clinics and retail brands present consistent visuals across every customer touchpoint.',
    challenge:
      'Growing local businesses frequently suffer from mismatched menus, flyers and social graphics created piecemeal.',
    solution:
      'Created a unified creative direction covering grid-based menus, promotional layouts and repeatable social media templates.',
    features: [
      'Structured restaurant and café menu layout systems',
      'Print-ready promotional flyers and campaign banners',
      'Consistent social media post and story templates',
    ],
    techStack: ['UI/UX Design', 'Graphic Design', 'Print Layout'],
    verifiedOutcomes: [
      'Internal studio concept direction prepared to demonstrate visual system consistency.',
    ],
    coverImage: '/industries/restaurants.webp',
    mobileImage: null,
    isClientWork: false,
    servicePreset: 'UI/UX & Graphic Design',
    live: null,
  },
  {
    _id: 'concept-brand-identity',
    slug: 'concept-brand-identity',
    projectType: 'Concept Project',
    category: 'Branding',
    categories: ['branding', 'ui-ux-design'],
    title: 'Visual Identity & Brand System',
    industry: 'Brand Identity · Guidelines',
    year: '2026',
    shortDescription:
      'Internal concept framework for cohesive logo lockups, color tokens, typography hierarchies and digital company profiles.',
    goal:
      'Demonstrate how clear brand guidelines unify a company across its website, print brochures and social presence.',
    challenge:
      'Early-stage brands often launch with a standalone logo but lack typography, color contrast and layout rules.',
    solution:
      'Defined an editorial brand system framework covering monochrome/color logo lockups, accessible contrast palettes and digital profile layouts.',
    features: [
      'Logo lockups and clear-space specifications',
      'Accessible light and dark color token pairings',
      'Digital company profile and pitch deck templates',
    ],
    techStack: ['Brand Identity', 'Typography Systems', 'Design Guidelines'],
    verifiedOutcomes: [
      'Internal studio concept direction used as a reference framework for client branding engagements.',
    ],
    coverImage: '/industries/real-estate.webp',
    mobileImage: null,
    isClientWork: false,
    servicePreset: 'UI/UX & Graphic Design',
    live: null,
  },
  {
    _id: 'concept-seo-growth',
    slug: 'concept-seo-growth',
    projectType: 'Concept Project',
    category: 'SEO & Marketing',
    categories: ['seo-marketing'],
    title: 'Local SEO & Content Architecture',
    industry: 'SEO & Digital Marketing',
    year: '2026',
    shortDescription:
      'Internal growth blueprint combining technical on-page SEO, Google Business Profile structure and structured content calendars.',
    goal:
      'Outline a practical, measurable organic visibility blueprint for clinics, local service providers and multi-location brands.',
    challenge:
      'Local service websites frequently miss foundational metadata, schema markup and location-focused service pages.',
    solution:
      'Structured an actionable SEO architecture pairing semantic landing pages, JSON-LD local business markup and consistent social calendars.',
    features: [
      'On-page semantic heading and metadata architecture',
      'Google Business Profile and local search alignment',
      'Monthly editorial and social media content structure',
    ],
    techStack: ['Technical SEO', 'JSON-LD Schema', 'Local Search', 'Content Strategy'],
    verifiedOutcomes: [
      'Internal concept blueprint demonstrating our standard technical SEO and local visibility workflow.',
    ],
    coverImage: '/industries/healthcare.webp',
    mobileImage: null,
    isClientWork: false,
    servicePreset: 'SEO & Digital Marketing',
    live: null,
  },
]

export const faqs = [
  {
    q: 'How is project pricing calculated?',
    a: 'Pricing is based on your project scope, pages, features and design requirements. Share your goals and we will prepare a clear custom quote before any work starts.',
  },
  {
    q: 'How long does a project usually take?',
    a: 'Delivery timelines vary depending on project scope and complexity. After reviewing your brief, we outline a realistic milestone schedule tailored to your build.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes. We collaborate remotely with clients across Pakistan and worldwide, aligning updates and meetings with your time zone.',
  },
  {
    q: 'How do payments work?',
    a: 'Payment milestones and preferred payment methods are agreed clearly in your written proposal before kickoff so everything stays transparent.',
  },
  {
    q: 'Do you provide ongoing website maintenance?',
    a: 'Yes. We offer ongoing updates, content changes, speed checks and technical care whenever you need support after launch.',
  },
  {
    q: 'Do you help with domain and hosting setup?',
    a: 'Yes. We guide you in selecting reliable domain and hosting options and handle the full deployment setup on accounts you control.',
  },
  {
    q: 'Who owns the website and code after launch?',
    a: 'Once the project is completed and settled, your website, source code and agreed project assets belong to you.',
  },
  {
    q: 'How do we get started?',
    a: 'Send your project brief through the contact form or message us directly on WhatsApp, and we will follow up to plan the next step.',
  },
]

export const footerData = {
  quickLinks: [
    { to: '/', label: 'Home' },
    { to: '/work', label: 'Work' },
    { to: '/services', label: 'Services' },
    { to: '/ai-automation', label: 'AI & Automation' },
    { to: '/industries', label: 'Industries' },
    { to: '/about', label: 'About' },
    { to: '/team', label: 'Team' },
    { to: '/blog', label: 'Blog' },
    { to: '/contact', label: 'Contact' },
  ],
  serviceLinks: services.map((s) => ({ to: `/services/${s.slug}`, label: s.title })),
  legalLinks: [
    { to: '/privacy-policy', label: 'Privacy Policy' },
    { to: '/terms-and-conditions', label: 'Terms & Conditions' },
    { to: '/cookie-policy', label: 'Cookie Policy' },
  ],
}
