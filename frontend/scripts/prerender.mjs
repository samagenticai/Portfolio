// Build-time prerender for SEO.
//
// The site is a React SPA, so without this step every URL serves the
// homepage <head> (same title, canonical pointing at "/") and Google
// treats inner pages as copies of the homepage. This script runs after
// `vite build` and writes a static index.html for every real route with:
//   - unique <title>, meta description, canonical (its own URL), OG/Twitter
//   - Organization + WebPage + BreadcrumbList JSON-LD
//   - crawlable static content (nav links, H1, intro) inside #root,
//     which React replaces as soon as the app loads
// It also regenerates dist/sitemap.xml from the same route list so the
// sitemap can never drift from the pages that actually exist.

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { brand, projects } from '../src/data.js'
import { serviceDetailPages } from '../src/data/serviceDetails.js'
import { industryDetailPages } from '../src/data/industriesCatalog.js'
import { blogPosts } from '../src/data/blogPosts.js'
import { legalPages } from '../src/data/legalPages.js'

const SITE = brand.website // https://syedahmad.site
const distDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist')

const esc = (s = '') =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

// Main navigation shown in the static fallback so crawlers (and sitelink
// generation) see the site hierarchy without running JavaScript.
const NAV_LINKS = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/work', 'Our Work & Portfolio'],
  ['/industries', 'Industries We Serve'],
  ['/ai-automation', 'AI & Automation'],
  ['/about', 'About Syed Ahmad'],
  ['/team', 'Our Team'],
  ['/blog', 'Blog & Insights'],
  ['/contact', 'Contact Syed Ahmad Digital'],
]

// Route definitions. Titles/descriptions mirror the client-side <SEO>
// component so the static HTML and the hydrated page agree.
const routes = [
  {
    path: '/services',
    title: 'Services — Web Development, Design, SEO & AI Automation | Syed Ahmad Digital',
    description:
      'Explore Syed Ahmad Digital services: website development, custom software, e-commerce, UI/UX design, local & technical SEO, digital marketing and AI automation by the Syed Ahmad agency in Multan, Pakistan.',
    h1: 'Our Services',
    intro:
      'From custom development and creative design to intelligent automation and digital marketing, explore the services that support your business at Syed Ahmad Digital.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/ai-automation',
    title: 'AI & Business Automation Services | Syed Ahmad Digital',
    description:
      'Automate repetitive work and give your team time to grow. Grounded AI assistants, WhatsApp automation, n8n workflows and CRM integrations by Syed Ahmad Digital.',
    h1: 'AI & Business Automation',
    intro:
      'AI assistants, WhatsApp automation, n8n workflows and CRM integrations that remove repetitive work from your business.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/work',
    title: 'Our Work & Portfolio — Websites by Syed Ahmad | Syed Ahmad Digital',
    description:
      'See websites and digital products built by Syed Ahmad Digital, including UMI’Z WORLD (Laila Shamsi), Grit Digital and Pulse Social — real projects with live results.',
    h1: 'Explore Our Work',
    intro:
      'Real websites and products designed and built by Syed Ahmad Digital for clinics, restaurants, fashion, agencies and growing businesses.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/industries',
    title: 'Industries We Serve — Clinics, Restaurants, Real Estate & More | Syed Ahmad Digital',
    description:
      'Digital solutions for every industry. Explore 24 business sectors Syed Ahmad Digital can support across websites, custom software, design, SEO and AI automation.',
    h1: 'Industries We Serve',
    intro:
      'Websites, software, design, SEO and AI automation tailored to your industry — from dental clinics and restaurants to real estate and retail.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/about',
    title: 'About Syed Ahmad — Founder-Led Digital Agency in Multan | Syed Ahmad Digital',
    description:
      'Meet Syed Ahmad Digital — a founder-led digital agency based in Multan, Pakistan delivering websites, custom software, design, SEO and AI automation. Founded by Syed Ahmad Mohayyudin.',
    h1: 'About Syed Ahmad Digital',
    intro:
      'Syed Ahmad Digital is a founder-led agency in Multan, Pakistan. Founder Syed Ahmad Mohayyudin builds websites, custom software, design, SEO and AI automation for businesses locally and worldwide.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/team',
    title: 'Our Team — The People Behind Syed Ahmad Digital | Syed Ahmad Digital',
    description:
      'The people behind Syed Ahmad Digital. Founder-led development by Syed Ahmad Mohayyudin with transparent project-based specialist collaboration.',
    h1: 'Our Team',
    intro:
      'Founder-led development by Syed Ahmad Mohayyudin, with transparent project-based specialist collaboration when a project needs it.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/blog',
    title: 'Blog & Insights — Web, SEO and AI Guides | Syed Ahmad Digital',
    description:
      'Practical guides on fast web development, AI workflow automation and local SEO from Syed Ahmad Digital.',
    h1: 'Insights & Blog',
    intro:
      'Practical guides on fast websites, local SEO and AI automation for clinics, restaurants and growing businesses.',
    priority: '0.7',
    changefreq: 'weekly',
  },
  {
    path: '/contact',
    title: 'Contact Syed Ahmad Digital — Start Your Project | Syed Ahmad Digital',
    description:
      'Start a web development, custom software, design, SEO or AI automation project with Syed Ahmad Digital. Message Syed Ahmad on WhatsApp or email for a free quote.',
    h1: 'Contact Us',
    intro:
      'Tell Syed Ahmad Digital about your project — website, custom software, design, SEO or AI automation — and get a clear next step.',
    priority: '0.9',
    changefreq: 'monthly',
  },
]

for (const page of serviceDetailPages) {
  routes.push({
    path: `/services/${page.slug}`,
    title: `${page.seoTitle} | Syed Ahmad Digital`,
    description: page.seoDescription,
    h1: page.h1 || page.seoTitle,
    intro: page.heroDescription || page.seoDescription,
    parent: ['/services', 'Services'],
    priority: '0.8',
    changefreq: 'monthly',
    schemaType: 'Service',
    serviceType: page.serviceType,
  })
}

for (const project of projects) {
  const slug = project.slug || project._id
  routes.push({
    path: `/work/${slug}`,
    title: `${project.title} — Portfolio | Syed Ahmad Digital`,
    description: project.shortDescription || project.workSummary || project.goal,
    h1: project.title,
    intro: project.workSummary || project.shortDescription || project.goal,
    parent: ['/work', 'Our Work'],
    priority: '0.7',
    changefreq: 'monthly',
  })
}

for (const ind of industryDetailPages) {
  routes.push({
    path: `/industries/${ind.slug}`,
    title: `${ind.seoTitle} | Syed Ahmad Digital`,
    description: ind.seoDescription,
    h1: ind.h1 || ind.seoTitle,
    intro: ind.heroDescription || ind.seoDescription,
    parent: ['/industries', 'Industries'],
    priority: '0.7',
    changefreq: 'monthly',
  })
}

for (const post of blogPosts) {
  routes.push({
    path: `/blog/${post.slug}`,
    title: `${post.title} | Syed Ahmad Digital Blog`,
    description: post.excerpt,
    h1: post.title,
    intro: post.excerpt,
    parent: ['/blog', 'Blog'],
    priority: '0.6',
    changefreq: 'monthly',
    schemaType: 'Article',
    publishedAt: post.publishedAt,
  })
}

for (const doc of Object.values(legalPages)) {
  routes.push({
    path: `/${doc.slug}`,
    title: `${doc.title} | Syed Ahmad Digital`,
    description: doc.summary,
    h1: doc.title,
    intro: doc.summary,
    priority: '0.3',
    changefreq: 'yearly',
  })
}

// Alias/legacy slugs the app resolves client-side. Prerender them too so a
// direct visit or refresh works without the old SPA catch-all rewrite, but
// point their canonical at the main slug so Google indexes one URL only.
// They are excluded from the sitemap.
const aliasRoutes = []
for (const page of serviceDetailPages) {
  for (const alias of page.aliases || []) {
    aliasRoutes.push({
      path: `/services/${alias}`,
      canonicalPath: `/services/${page.slug}`,
      title: `${page.seoTitle} | Syed Ahmad Digital`,
      description: page.seoDescription,
      h1: page.h1 || page.seoTitle,
      intro: page.heroDescription || page.seoDescription,
      parent: ['/services', 'Services'],
    })
  }
}
for (const ind of industryDetailPages) {
  for (const alias of ind.aliases || []) {
    aliasRoutes.push({
      path: `/industries/${alias}`,
      canonicalPath: `/industries/${ind.slug}`,
      title: `${ind.seoTitle} | Syed Ahmad Digital`,
      description: ind.seoDescription,
      h1: ind.h1 || ind.seoTitle,
      intro: ind.heroDescription || ind.seoDescription,
      parent: ['/industries', 'Industries'],
    })
  }
}
for (const project of projects) {
  const slug = project.slug || project._id
  for (const legacy of project.legacySlugs || []) {
    if (legacy === slug) continue
    aliasRoutes.push({
      path: `/work/${legacy}`,
      canonicalPath: `/work/${slug}`,
      title: `${project.title} — Portfolio | Syed Ahmad Digital`,
      description: project.shortDescription || project.workSummary || project.goal,
      h1: project.title,
      intro: project.workSummary || project.shortDescription || project.goal,
      parent: ['/work', 'Our Work'],
    })
  }
}

function jsonLdFor(route) {
  const url = `${SITE}${route.path}`
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
  ]
  if (route.parent) {
    crumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: route.parent[1],
      item: `${SITE}${route.parent[0]}`,
    })
  }
  crumbs.push({
    '@type': 'ListItem',
    position: crumbs.length + 1,
    name: route.h1,
    item: url,
  })

  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Syed Ahmad Digital',
      alternateName: ['Syed Ahmad Agency', 'Syed Ahmad', 'syedahmad.site'],
      url: `${SITE}/`,
      logo: `${SITE}/logo-512.png`,
      email: brand.email,
      telephone: '+92-323-6177455',
      founder: { '@id': `${SITE}/#person` },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Multan',
        addressRegion: 'Punjab',
        addressCountry: 'PK',
      },
      sameAs: [
        'https://www.linkedin.com/in/syed-ahmad-mohayyudin',
        'https://github.com/syedahmaddigital',
        'https://github.com/samagenticai',
        'https://www.instagram.com/syedahmadmohayyudin/',
        'https://www.fiverr.com/syedahmadmoh937',
      ],
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: route.title,
      description: route.description,
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#organization` },
      inLanguage: 'en',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs,
    },
  ]

  if (route.schemaType === 'Service') {
    graph.push({
      '@type': 'Service',
      name: route.h1,
      serviceType: route.serviceType || route.h1,
      description: route.description,
      url,
      provider: { '@id': `${SITE}/#organization` },
      areaServed: ['Multan', 'Pakistan', 'Worldwide'],
    })
  }

  if (route.schemaType === 'Article') {
    graph.push({
      '@type': 'Article',
      headline: route.h1,
      description: route.description,
      url,
      ...(route.publishedAt ? { datePublished: route.publishedAt } : {}),
      author: { '@id': `${SITE}/#person` },
      publisher: { '@id': `${SITE}/#organization` },
    })
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
}

function staticContent(route) {
  const nav = NAV_LINKS.map(
    ([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`,
  ).join('')
  const crumb = route.parent
    ? `<p><a href="/">Home</a> / <a href="${route.parent[0]}">${esc(route.parent[1])}</a> / ${esc(route.h1)}</p>`
    : `<p><a href="/">Home</a> / ${esc(route.h1)}</p>`
  return `<div style="background:#080F1C;color:#E8EDF5;min-height:100vh;font-family:Inter,system-ui,sans-serif;padding:24px">
<header><a href="/" style="color:#fff;font-weight:800;text-decoration:none">Syed Ahmad Digital</a>
<nav aria-label="Primary navigation"><ul style="display:flex;flex-wrap:wrap;gap:16px;list-style:none;padding:0">${nav}</ul></nav></header>
<main>${crumb}<h1>${esc(route.h1)}</h1><p>${esc(route.intro)}</p>
<p>Syed Ahmad Digital is a founder-led web development, design, SEO and AI automation agency in Multan, Pakistan, founded by Syed Ahmad Mohayyudin. <a href="/contact">Contact Syed Ahmad Digital</a> to start your project.</p></main>
<footer><nav aria-label="Footer navigation"><ul style="display:flex;flex-wrap:wrap;gap:16px;list-style:none;padding:0">${nav}</ul></nav>
<p>© Syed Ahmad Digital — syedahmad.site</p></footer></div>`
}

function renderRoute(template, route) {
  const url = `${SITE}${route.canonicalPath || route.path}`
  let html = template

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`)
  html = html.replace(
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${esc(route.description)}" />`,
  )
  html = html.replace(
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${url}" />`,
  )
  html = html.replace(
    /<meta property="og:url"[^>]*>/,
    `<meta property="og:url" content="${url}" />`,
  )
  html = html.replace(
    /<meta property="og:title"[^>]*>/,
    `<meta property="og:title" content="${esc(route.title)}" />`,
  )
  html = html.replace(
    /<meta property="og:description"[^>]*>/,
    `<meta property="og:description" content="${esc(route.description)}" />`,
  )
  html = html.replace(
    /<meta name="twitter:url"[^>]*>/,
    `<meta name="twitter:url" content="${url}" />`,
  )
  html = html.replace(
    /<meta name="twitter:title"[^>]*>/,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
  )
  html = html.replace(
    /<meta name="twitter:description"[^>]*>/,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
  )

  // Route-specific structured data (Organization, WebPage, BreadcrumbList…)
  html = html.replace(
    '</head>',
    `  <script type="application/ld+json">${jsonLdFor(route)}</script>\n</head>`,
  )

  // Crawlable static content; React replaces #root on load.
  html = html.replace('<div id="root"></div>', `<div id="root">${staticContent(route)}</div>`)

  return html
}

const template = await readFile(path.join(distDir, 'index.html'), 'utf8')

for (const route of [...routes, ...aliasRoutes]) {
  const dir = path.join(distDir, route.path)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), renderRoute(template, route))
}

// Regenerate sitemap.xml from the same route list (homepage + every page).
const today = new Date().toISOString().slice(0, 10)
const sitemapEntries = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  ...routes,
]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (r) =>
      `  <url><loc>${SITE}${r.path === '/' ? '/' : r.path}</loc><lastmod>${today}</lastmod><changefreq>${r.changefreq}</changefreq><priority>${r.priority}</priority></url>`,
  )
  .join('\n')}
</urlset>
`
await writeFile(path.join(distDir, 'sitemap.xml'), sitemap)

console.log(
  `Prerendered ${routes.length} routes + ${aliasRoutes.length} alias routes + sitemap.xml (${sitemapEntries.length} URLs)`,
)
