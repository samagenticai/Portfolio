import { Link, useParams } from 'react-router-dom'
import CtaSection from '../components/ui/CtaSection.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SEO from '../components/ui/SEO.jsx'
import { blogPosts } from '../data/blogPosts.js'
import { NotFoundPage } from './LegalAndNotFoundPages.jsx'

export function BlogPage() {
  return (
    <>
      <SEO
        title="Blog & Insights — Web, SEO and AI Guides"
        path="/blog"
        description="Practical guides on fast web development, AI workflow automation and local SEO from Syed Ahmad Digital."
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Blog' },
        ]}
        eyebrow="Insights"
        title="Practical notes on web, AI & growth."
        description="Straightforward articles written from real client work — covering web performance, workflow automation and local search."
      />

      <section className="bg-[#0C1526] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {blogPosts.map((post) => (
              <article key={post.slug} className="group flex flex-col">
                <Link
                  to={`/blog/${post.slug}`}
                  className="block aspect-[16/10] overflow-hidden rounded-[14px] bg-navy"
                >
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    loading="lazy"
                    width="1200"
                    height="750"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="mt-5 flex items-center gap-3 text-xs font-medium text-secondary">
                  <span className="text-accent-text">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>

                <h2 className="mt-2 font-display text-xl font-bold leading-snug tracking-[-0.02em] text-foreground">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="transition-colors group-hover:text-accent-text"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.65] text-secondary">
                  {post.excerpt}
                </p>

                <Link
                  to={`/blog/${post.slug}`}
                  className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent-text"
                >
                  <span>Read article →</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}

export function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) return <NotFoundPage />

  return (
    <>
      <SEO
        title={post.title}
        path={`/blog/${post.slug}`}
        description={post.excerpt}
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Blog', to: '/blog' },
          { label: post.title },
        ]}
        eyebrow={`${post.category} · ${post.readTime} · ${post.publishedAt}`}
        title={post.title}
        description={post.excerpt}
      />

      <article className="bg-[#0C1526] px-5 py-16 sm:px-6 sm:py-20 lg:px-8 [html[data-theme='light']_&]:bg-offwhite">
        <div className="mx-auto w-full max-w-3xl space-y-10">
          {post.coverImage && (
            <div className="overflow-hidden rounded-[16px] bg-navy">
              <img
                src={post.coverImage}
                alt={post.title}
                width="1200"
                height="750"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          )}

          <div className="space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-foreground">
                  {sec.heading}
                </h2>
                <p className="text-[16px] leading-[1.75] text-secondary">{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="border-t border-line pt-8">
            <Link
              to="/blog"
              className="text-sm font-medium text-accent-text hover:underline"
            >
              ← Back to all articles
            </Link>
          </div>
        </div>
      </article>

      <CtaSection />
    </>
  )
}
