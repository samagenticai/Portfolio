// ✏️ Update your verified business contact details here before launching on syedahmad.site

export const brand = {
  name: 'Syed Ahmad Digital Solutions',
  shortName: 'Syed Ahmad',
  monogram: 'SA',
  logo: '/sa-logo.webp',
  tagline: 'Websites, design and digital marketing for growing businesses.',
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

export const heroContent = {
  headlineLead: 'Websites, Design & Marketing',
  headlineAccent: 'Built for Real Growth.',
  subheadline:
    'For clinics, restaurants and growing businesses in Multan and beyond.',
  primaryCta: 'Chat on WhatsApp',
  secondaryCta: 'View Our Work',
  // Interactive "Choose your business" switcher. Each mode personalizes the hero
  // copy and transforms the live 3D studio behind it.
  modes: [
    {
      id: 'clinic',
      label: 'Clinic',
      word: 'Clinic',
      color: '#5eead4',
      packageName: 'Clinic Online Presence',
      deliverable: 'Website + Booking + Local SEO',
      sub: 'Help patients trust your clinic, explore treatments and request appointments easily from any phone.',
      businessPreset: 'Clinic / Healthcare',
      perks: [
        { title: 'Clinic Website', text: 'Services, doctor profiles, timings and map in one clean site.' },
        { title: 'Appointment Inquiries', text: 'Simple booking form with direct WhatsApp and call buttons.' },
        { title: 'Local Visibility', text: 'Google Business Profile and local SEO for nearby patients.' },
      ],
    },
    {
      id: 'restaurant',
      label: 'Restaurant',
      word: 'Restaurant',
      color: '#fbbf24',
      packageName: 'Restaurant Digital Presence',
      deliverable: 'Website + Digital Menu + Social',
      sub: 'Showcase your digital menu, bring more diners to your tables and keep your social pages active.',
      businessPreset: 'Restaurant / Café',
      perks: [
        { title: 'Digital Menu', text: 'Clear food categories and verified prices that are easy to update.' },
        { title: 'Food Visuals', text: 'Menu designs, seasonal offer flyers and branded social posts.' },
        { title: 'Orders & Bookings', text: 'One-tap WhatsApp inquiry, directions and reservation links.' },
      ],
    },
    {
      id: 'business',
      label: 'Business',
      word: 'Business',
      color: '#a78bfa',
      packageName: 'Business Starter',
      deliverable: 'Website + Brand + On-Page SEO',
      sub: 'Get a fast website, consistent branding and practical marketing support from one reliable partner.',
      businessPreset: 'Small / Medium Business',
      perks: [
        { title: 'Business Website', text: 'Clean, mobile-friendly site built to turn visitors into leads.' },
        { title: 'Brand & Design', text: 'Cohesive social creatives, logo cleanup and company profile.' },
        { title: 'SEO & Growth', text: 'On-page SEO foundations and monthly digital support.' },
      ],
    },
  ],
}

export const services = [
  {
    id: 'website-development',
    code: '01',
    shortLabel: 'Websites',
    title: 'Website Development',
    description:
      'High-performing websites for businesses, clinics and restaurants — complete with speed optimization and ongoing maintenance.',
    previewImage: '/portfolio/grit-digital.webp',
    previewType: 'image',
    items: [
      'Responsive business, clinic & restaurant websites',
      'Clean architecture & performance tuning',
      'Direct WhatsApp, booking & inquiry flows',
      'Ongoing website care, updates & maintenance',
    ],
  },
  {
    id: 'custom-software',
    code: '02',
    shortLabel: 'Custom Software',
    title: 'Custom Software Development',
    description:
      'Full-stack MERN web applications, internal tools and client portals engineered for reliability and everyday business speed.',
    previewImage: '/portfolio/pulse-social.webp',
    previewType: 'image',
    items: [
      'Full-stack React, Node.js & MongoDB applications',
      'Custom client portals & admin dashboards',
      'Authentication, APIs & database architecture',
      'Production deployment & technical support',
    ],
  },
  {
    id: 'ecommerce-development',
    code: '03',
    shortLabel: 'E-Commerce',
    title: 'E-Commerce Development',
    description:
      'Conversion-focused online stores with structured collections, mobile-first checkout and clean product management.',
    previewImage: '/portfolio/laila-shamsi-desktop.webp',
    previewType: 'image',
    items: [
      'Custom MERN & modern e-commerce storefronts',
      'Structured catalogs, collections & product pages',
      'Mobile-first cart & seamless checkout flow',
      'Order workflows & ongoing store maintenance',
    ],
  },
  {
    id: 'ui-ux-graphic-design',
    code: '04',
    shortLabel: 'UI/UX & Design',
    title: 'UI/UX & Graphic Design',
    description:
      'Cohesive interfaces, brand identities, restaurant menus, brochures and social creatives designed for lasting credibility.',
    previewImage: null,
    previewType: 'design',
    items: [
      'Website & web application UI/UX design',
      'Brand identity, logos & visual guidelines',
      'Social media creatives, menus & promo flyers',
      'Company profiles, brochures & business collateral',
    ],
  },
  {
    id: 'seo-digital-marketing',
    code: '05',
    shortLabel: 'SEO & Marketing',
    title: 'SEO & Digital Marketing',
    description:
      'Practical on-page SEO, local Google visibility and planned social media management that bring qualified inquiries.',
    previewImage: null,
    previewType: 'marketing',
    items: [
      'Technical & on-page SEO optimization',
      'Local SEO & Google Business Profile setup',
      'Social media calendars, posts & page management',
      'Campaign planning & content recommendations',
    ],
  },
  {
    id: 'ai-business-automation',
    code: '06',
    shortLabel: 'AI & Automation',
    title: 'AI & Business Automation',
    description:
      'Smart lead routing, automated customer workflows and practical digital business support that save daily team hours.',
    previewImage: null,
    previewType: 'automation',
    items: [
      'Automated WhatsApp & inquiry routing workflows',
      'AI chat assistants & FAQ response systems',
      'Forms, CRM & spreadsheet process automation',
      'Digital business operations & content support',
    ],
  },
]

export const industries = [
  {
    id: 'clinics',
    shortLabel: 'Clinics',
    badge: 'Healthcare',
    title: 'Solutions for Clinics',
    subtitle: 'Make it easy for patients to trust your clinic and request an appointment.',
    features: [
      'Clinic overview, timings, map & WhatsApp links',
      'Approved doctor & practitioner profiles',
      'Clear, patient-friendly treatment pages',
      'Appointment inquiry form & mobile-ready layout',
    ],
    extra: 'Marketing: Educational posts, service announcements & Google Business Profile support.',
    accent: '#67e8f9',
    businessPreset: 'Clinic / Healthcare',
  },
  {
    id: 'restaurants',
    shortLabel: 'Restaurants',
    badge: 'Food & Hospitality',
    title: 'Solutions for Restaurants',
    subtitle: 'Help diners discover your restaurant, browse your menu and reach you fast.',
    features: [
      'Digital menu with clear categories & verified prices',
      'Story, real food gallery & opening hours',
      'Reservations & direct WhatsApp ordering link',
      'Promotional offer graphics & local SEO',
    ],
    extra: 'Marketing: Menu design, seasonal offers, social calendars & local search setup.',
    accent: '#5eead4',
    businessPreset: 'Restaurant / Café',
  },
  {
    id: 'other',
    shortLabel: 'Other Businesses',
    badge: 'Local & Global',
    title: 'Other Businesses',
    subtitle: 'Clean digital presence for service businesses without managing multiple freelancers.',
    features: [
      'Salons, gyms & fitness studios',
      'Real estate agencies & consultants',
      'Local retailers & growing startups',
      'Websites, design & marketing in one place',
    ],
    extra: 'Remote collaboration available for Pakistan and international clients.',
    accent: '#34d399',
    businessPreset: 'Small / Medium Business',
  },
]

export const processSteps = [
  { no: '01', title: 'Discovery', text: 'Tell us your goals and audience.' },
  { no: '02', title: 'Plan & Quote', text: 'We share a clear scope, timeline and quote.' },
  { no: '03', title: 'Create', text: 'We build your website, visuals or marketing assets.' },
  { no: '04', title: 'Review', text: 'You check the work and request revisions.' },
  { no: '05', title: 'Launch & Support', text: 'We hand over cleanly or continue ongoing care.' },
]

export const packages = [
  {
    shortLabel: 'Starter',
    name: 'Business Starter',
    tag: 'Small Business',
    description: 'Clean business website, essential pages, contact setup and basic on-page SEO.',
    servicePreset: 'Website Development',
    businessPreset: 'Small / Medium Business',
  },
  {
    shortLabel: 'Clinic',
    name: 'Clinic Online Presence',
    tag: 'Healthcare',
    description: 'Service pages, doctor profiles, appointment inquiries and branded social graphics.',
    servicePreset: 'Website Development',
    businessPreset: 'Clinic / Healthcare',
  },
  {
    shortLabel: 'Restaurant',
    name: 'Restaurant Digital Presence',
    tag: 'Food & Café',
    description: 'Website, digital menu, location details and promotional social media designs.',
    servicePreset: 'Website Development',
    businessPreset: 'Restaurant / Café',
  },
  {
    shortLabel: 'Monthly',
    name: 'Monthly Creative & Marketing',
    tag: 'Ongoing Support',
    description: 'Ongoing post design, social media management, website updates and SEO tasks.',
    servicePreset: 'Social Media Management',
    businessPreset: 'Small / Medium Business',
  },
]

// Real live production projects built by Syed Ahmad
export const projects = [
  {
    _id: 'laila-shamsi',
    volume: 'VOL. 01',
    badge: 'Live Project',
    category: 'Websites',
    clientName: 'Laila Shamsi',
    country: 'Pakistan',
    coverImage: '/portfolio/laila-shamsi-desktop.webp',
    gallery: ['/portfolio/laila-shamsi-desktop.webp', '/portfolio/laila-shamsi-mobile.webp'],
    result: 'Full-stack MERN store live with mobile-first checkout',
    testimonial: 'Refined storefront built for effortless mobile shopping across seasonal collections.',
    featured: true,
    isClientWork: true,
    spineTitle: 'Laila Shamsi',
    title: 'Laila Shamsi',
    industry: 'MERN Stack E-Commerce',
    year: '2026',
    hue: 192,
    goal: 'Build a refined, fast MERN stack e-commerce store for Pakistani Eastern wear, showcasing unstitched suits, luxury pret and formal collections with smooth shopping on desktop and mobile.',
    workSummary: 'Developed full-stack with MongoDB, Express, React and Node.js, combining luxury storefront presentation, structured product collections and seamless customer checkout.',
    ourWork: [
      { area: 'MERN Architecture', detail: 'Full-stack MongoDB, Express, React and Node.js storefront and API' },
      { area: 'Catalog & Collections', detail: 'Clean browsing across unstitched, luxury pret and formal wear' },
      { area: 'Responsive Storefront', detail: 'Fast mobile-first product pages crafted for effortless ordering' },
    ],
    deliverables: [
      'Full-stack MERN e-commerce web application',
      'Product catalog management for seasonal collections',
      'Mobile-responsive luxury shopping experience',
      'Live production deployment at lailashamsi.com',
    ],
    tags: ['MERN Stack', 'E-Commerce', 'React', 'Node.js', 'MongoDB'],
    servicePreset: 'Website Development',
    businessPreset: 'Small / Medium Business',
    live: 'https://www.lailashamsi.com/',
  },
  {
    _id: 'grit-digital-agency',
    volume: 'VOL. 02',
    badge: 'Live Project',
    category: 'Websites',
    clientName: 'Grit Digital',
    country: 'International',
    coverImage: '/portfolio/grit-digital.webp',
    gallery: ['/portfolio/grit-digital.webp'],
    result: 'Conversion-focused AI & agency site with direct lead flow',
    testimonial: 'Clear service positioning and responsive dark-light visual system built for booked calls.',
    featured: true,
    isClientWork: true,
    spineTitle: 'Grit Digital',
    title: 'Grit Digital Agency',
    industry: 'Digital & AI Agency Website',
    year: '2026',
    hue: 34,
    goal: 'Create a bold, high-converting agency website for Grit Digital showcasing AI automation, voice agents, chatbots, web development and growth services.',
    workSummary: 'Built a modern agency experience with clear service positioning, responsive layouts and streamlined lead capture designed to turn visitors into booked clients.',
    ourWork: [
      { area: 'Agency Web Design', detail: 'High-impact modern layout tailored for AI and digital services' },
      { area: 'Service Presentation', detail: 'Clear breakdown of AI agents, automation and web solutions' },
      { area: 'Performance & UX', detail: 'Fast-loading responsive pages built for desktop and mobile' },
    ],
    deliverables: [
      'Complete responsive agency website',
      'Structured AI automation and digital service sections',
      'Lead-focused consultation and contact flow',
      'Live production deployment at gritdigitalagancy.com',
    ],
    tags: ['Agency Website', 'Web Development', 'Modern UI', 'Responsive'],
    servicePreset: 'Website Development',
    businessPreset: 'Small / Medium Business',
    live: 'https://www.gritdigitalagancy.com',
  },
  {
    _id: 'pulse-social-app',
    volume: 'VOL. 03',
    badge: 'Live Project',
    category: 'Websites',
    clientName: 'Pulse Social',
    country: 'Global Web App',
    coverImage: '/portfolio/pulse-social.webp',
    gallery: ['/portfolio/pulse-social.webp'],
    result: 'Interactive full-stack social web app deployed live on Vercel',
    testimonial: 'Smooth feed interactions and responsive dark interface across desktop and mobile.',
    featured: true,
    isClientWork: true,
    spineTitle: 'Pulse Social',
    title: 'Pulse Social Media App',
    industry: 'Full-Stack Social Web App',
    year: '2026',
    hue: 270,
    goal: 'Build an interactive full-stack social media web application where users can connect, share posts, engage with feeds and experience smooth real-time style interactions.',
    workSummary: 'Engineered a sleek social web platform with user feeds, interactive post actions, profile views and responsive mobile-ready interface deployed live on Vercel.',
    ourWork: [
      { area: 'Social Feed & Posts', detail: 'Interactive post creation, feed browsing and user engagement' },
      { area: 'Modern App UI', detail: 'Clean dark-modern interface built for smooth daily interaction' },
      { area: 'Cloud Deployment', detail: 'Production web app live and accessible on any device' },
    ],
    deliverables: [
      'Interactive social media web application',
      'User profiles, posts and engagement features',
      'Responsive layout for desktop and mobile browsers',
      'Live cloud deployment on Vercel',
    ],
    tags: ['Social Media App', 'Web App', 'Full-Stack', 'Vercel'],
    servicePreset: 'Website Development',
    businessPreset: 'Other',
    live: 'https://code-alpha-social-media-app-psi.vercel.app/',
  },
]

// Studio Showcase Items for Design Gallery, SEO & Social Growth Proof, and Branding tabs
export const studioShowcaseItems = [
  {
    _id: 'design-gallery-showcase',
    category: 'Graphic Design',
    badge: 'Design Gallery',
    clientName: 'Hospitality & Retail Kit',
    country: 'Pakistan & Remote',
    title: 'Design Gallery',
    industry: 'Menu · Flyer · Social Posts · Logo',
    result: 'Print-ready menus, flyers & cohesive social post templates',
    coverImage: '',
    gallery: ['Restaurant Menus', 'Promo Flyers', 'Social Posts', 'Brand Logos'],
    hue: 42,
    isClientWork: false,
    servicePreset: 'Graphic Design & Branding',
    goal: 'Consistent visual assets crafted for restaurants, clinics and growing local brands across print and social channels.',
  },
  {
    _id: 'growth-proof-seo',
    category: 'SEO & Social',
    badge: 'Growth Proof',
    clientName: 'Local & Social Growth',
    country: 'Pakistan & Worldwide',
    title: 'SEO & Social Growth System',
    industry: 'Local SEO · Google Profile · Content',
    result: 'Structured on-page SEO, Google Business & monthly social reach',
    coverImage: '',
    gallery: ['On-Page SEO', 'Google Business Profile', 'Monthly Calendars'],
    hue: 158,
    isClientWork: false,
    servicePreset: 'Digital Marketing & SEO',
    goal: 'Help clinics, restaurants and service businesses rank locally on Google and maintain active, trustworthy social pages.',
  },
  {
    _id: 'brand-identity-kit',
    category: 'Branding',
    badge: 'Brand System',
    clientName: 'Modern Brand Identity',
    country: 'Pakistan & Remote',
    title: 'Visual Identity & Brand Kit',
    industry: 'Logo · Color System · Company Profile',
    result: 'Unified brand guidelines, digital brochures & visual assets',
    coverImage: '',
    gallery: ['Logo Lockup', 'Color & Type', 'Digital Brochure'],
    hue: 262,
    isClientWork: false,
    servicePreset: 'Graphic Design & Branding',
    goal: 'Give growing businesses one clean, memorable visual identity across their website, print materials and social feeds.',
  },
]

export const aboutContent = {
  headingLead: 'Digital support for businesses that want to',
  headingAccent: 'grow with confidence.',
  summary:
    'Syed Ahmad Digital Solutions brings website development, visual design and digital marketing together under one roof, focused on practical results, clear communication and realistic timelines.',
  mission: 'Making practical, professional digital services accessible to businesses in Pakistan and worldwide.',
  whyPoints: [
    'One point of contact for web, design & marketing',
    'Clear deliverables and realistic timelines',
    'Remote collaboration across Pakistan & worldwide',
  ],
}

export const teamMembers = [
  {
    shortLabel: 'Founder',
    name: 'Syed Ahmad Mohayyudin',
    role: 'Founder · MERN Stack Developer, Multan',
    type: 'Founder',
    bio: 'You talk directly with the developer building your site. Design and marketing specialists join per project, and their names are shared in your proposal before work starts.',
  },
]

export const faqs = [
  {
    q: 'Do you work with clients outside Pakistan?',
    a: 'Yes. We collaborate remotely with clients in Pakistan and internationally with agreed timelines and communication hours.',
  },
  {
    q: 'Can you build a website for my clinic?',
    a: 'Yes. We build clinic websites with service pages, approved doctor profiles, timings, maps and appointment inquiry options.',
  },
  {
    q: 'Can you design a website for my restaurant?',
    a: 'Yes. We design restaurant websites with a categorized digital menu, food gallery, opening hours, map directions and WhatsApp or reservation links.',
  },
  {
    q: 'Do you handle social media posts and management?',
    a: 'Yes. We provide both one-off branded post designs and monthly social media management covering calendars, captions and page support.',
  },
  {
    q: 'How much do your services cost?',
    a: 'Pricing depends on your scope, pages, designs and timeline. Send us your requirements for a tailored quote.',
  },
  {
    q: 'How do we get started?',
    a: 'Share your business type, current links (if any) and needed services via the form below or WhatsApp.',
  },
]

export const footerData = {
  quickLinks: [
    { id: 'hero', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'industries', label: 'Industries' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ],
  serviceLinks: [
    'Website Development',
    'Graphic Design',
    'Digital Marketing',
    'Social Media Management',
    'SEO',
    'Website Support',
  ],
}
