import 'dotenv/config'
import mongoose from 'mongoose'
import Project from './models/Project.js'

const projects = [
  {
    volume: 'VOL. 01',
    badge: 'Live Project',
    spineTitle: 'Laila Shamsi',
    title: 'Laila Shamsi',
    industry: 'MERN Stack E-Commerce',
    year: '2026',
    hue: 192,
    goal: 'Build a refined, fast MERN stack e-commerce store for Pakistani Eastern wear, showcasing unstitched suits, luxury pret and formal collections.',
    workSummary: 'Developed full-stack with MongoDB, Express, React and Node.js, combining luxury storefront presentation and seamless customer checkout.',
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
    volume: 'VOL. 02',
    badge: 'Live Project',
    spineTitle: 'Grit Digital',
    title: 'Grit Digital Agency',
    industry: 'Digital & AI Agency Website',
    year: '2026',
    hue: 34,
    goal: 'Create a bold, high-converting agency website for Grit Digital showcasing AI automation, voice agents, chatbots and web development.',
    workSummary: 'Built a modern agency experience with clear service positioning, responsive layouts and streamlined lead capture.',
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
    volume: 'VOL. 03',
    badge: 'Live Project',
    spineTitle: 'Pulse Social',
    title: 'Pulse Social Media App',
    industry: 'Full-Stack Social Web App',
    year: '2026',
    hue: 270,
    goal: 'Build an interactive full-stack social media web application where users can connect, share posts and engage with feeds smoothly.',
    workSummary: 'Engineered a sleek social web platform with user feeds, interactive post actions and mobile-ready UI deployed on Vercel.',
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
].map((p, i) => ({ ...p, order: i }))

await mongoose.connect(process.env.MONGO_URI)
await Project.deleteMany({})
await Project.insertMany(projects)
console.log(`Seeded ${projects.length} live projects`)
await mongoose.disconnect()
