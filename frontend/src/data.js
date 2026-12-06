// ✏️ Update your verified business contact details here before launching on syedahmad.site

export const brand = {
  name: 'Syed Ahmad Digital Solutions',
  shortName: 'Syed Ahmad',
  monogram: 'SA',
  logo: '/sa-logo.png',
  tagline: 'Websites, design and digital marketing for growing businesses.',
  website: 'https://syedahmad.site',
  domain: 'syedahmad.site',
  email: 'syedahmadmohayyudin@gmail.com',
  whatsappNumber: '+92 323 6177455',
  whatsappHref: 'https://wa.me/923236177455',
  location: 'Multan, Punjab, Pakistan · Remote Worldwide',
  workingHours: 'Mon to Sat, 9 AM to 7 PM PKT',
  photo: '',
  socials: [
    { id: 'github', label: 'GitHub', href: 'https://github.com/samagenticai' },
    { id: 'facebook', label: 'Facebook', href: 'https://facebook.com/' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/syed-ahmad-mohayyudin/' },
    { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/' },
  ],
}

export const heroContent = {
  headlineLead: 'Build a Stronger Digital Presence',
  headlineAccent: 'for Your Business',
  subheadline:
    'We help clinics, restaurants and growing businesses stand out online with clean websites, graphic design and practical digital marketing.',
  primaryCta: 'Get a Free Consultation',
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
    description: 'Fast, mobile-friendly websites built to turn visitors into inquiries.',
    accent: '#67e8f9',
    items: [
      'Business & company websites',
      'Clinic & restaurant websites',
      'WordPress & landing pages',
      'Redesign & speed updates',
    ],
  },
  {
    id: 'graphic-design',
    code: '02',
    shortLabel: 'Design',
    title: 'Graphic Design & Branding',
    description: 'Consistent, clean visuals across your brand and social channels.',
    accent: '#fbbf24',
    items: [
      'Social media posts & ad creatives',
      'Restaurant menus, flyers & banners',
      'Logo & basic brand identity',
      'Business profiles & presentations',
    ],
  },
  {
    id: 'digital-marketing',
    code: '03',
    shortLabel: 'SEO & Marketing',
    title: 'Digital Marketing & SEO',
    description: 'Practical search optimization so local customers find you first.',
    accent: '#34d399',
    items: [
      'On-page SEO & keyword research',
      'Local SEO & Google Business Profile',
      'Campaign planning',
      'Website content recommendations',
    ],
  },
  {
    id: 'social-media',
    code: '04',
    shortLabel: 'Social Media',
    title: 'Social Media Management',
    description: 'Planned posts and visuals to keep your pages active and professional.',
    accent: '#a78bfa',
    items: [
      'Monthly content calendars',
      'Post designs & captions',
      'Facebook & Instagram support',
      'Basic performance reporting',
    ],
  },
  {
    id: 'website-care',
    code: '05',
    shortLabel: 'Web Care',
    title: 'Website Care & Support',
    description: 'Ongoing updates and checks so your site stays fast and reliable.',
    accent: '#38bdf8',
    items: [
      'Content & image updates',
      'WordPress & broken-link checks',
      'Speed & usability fixes',
      'Backups & troubleshooting',
    ],
  },
  {
    id: 'business-support',
    code: '06',
    shortLabel: 'Digital Support',
    title: 'Business Digital Support',
    description: 'Everyday content, brochures and digital admin handled cleanly.',
    accent: '#fb7185',
    items: [
      'Website & service copywriting',
      'Brochures & company profiles',
      'Research & spreadsheet support',
      'Document formatting & admin help',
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
    accent: '#fbbf24',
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
    role: 'Founder & MERN Stack Developer',
    type: 'Founder',
    bio: 'MERN Stack Developer — builds clear, responsive websites and leads client communication, planning and delivery.',
  },
  {
    shortLabel: 'Design',
    name: 'Graphic Design Specialist',
    role: 'Project-Based Partner',
    type: 'Creative Partner',
    bio: 'Crafts social media creatives, menus, promotional flyers and cohesive brand visuals.',
  },
  {
    shortLabel: 'Marketing',
    name: 'Digital Marketing Specialist',
    role: 'Project-Based Partner',
    type: 'Creative Partner',
    bio: 'Supports local SEO, campaign planning and monthly social media growth.',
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
