// Centralized verified team directory for Syed Ahmad Digital.
// Only real team members with `active: true` and `published: true` are displayed publicly.
// Never add fictional employees or AI-generated portraits.

export const teamMembers = [
  {
    id: 'syed-ahmad-mohayyudin',
    fullName: 'Syed Ahmad Mohayyudin',
    designation: 'Founder & Lead Developer',
    location: 'Multan, Pakistan',
    photo: '/founder.webp',
    photoAlt: 'Syed Ahmad Mohayyudin — Founder & Lead Developer at Syed Ahmad Digital',
    bio: 'Full-stack MERN developer and founder of Syed Ahmad Digital. Leads technical architecture, website and software engineering, AI workflow automation and direct client communication across every project.',
    expertise: [
      'Full-Stack MERN Development',
      'React & Next.js',
      'Custom Software & APIs',
      'AI & n8n Automation',
      'UI/UX & Technical SEO',
    ],
    linkedin: 'https://www.linkedin.com/in/syed-ahmad-mohayyudin/',
    github: 'https://github.com/samagenticai',
    isFounder: true,
    active: true,
    published: true,
  },
]

export const publishedTeamMembers = teamMembers.filter(
  (member) => member.active && member.published,
)

export const collaborationSteps = [
  {
    no: '01',
    title: 'Founder-Led Architecture & Delivery',
    detail:
      'Every project starts and finishes with Syed Ahmad Mohayyudin overseeing requirements, technical architecture, code quality and direct communication — never handed off to an account manager.',
  },
  {
    no: '02',
    title: 'Project-Based Specialist Support When Needed',
    detail:
      'When a scope requires dedicated graphic collateral, brand assets or specialized marketing execution, vetted collaborators join strictly for that deliverable — and their involvement is communicated clearly upfront.',
  },
  {
    no: '03',
    title: 'Single Point of Accountability',
    detail:
      'From initial discovery through launch and post-launch maintenance, you always have one clear point of contact on WhatsApp or email who knows every detail of your build.',
  },
]
