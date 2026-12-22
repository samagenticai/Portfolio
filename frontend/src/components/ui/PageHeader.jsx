import Breadcrumbs from './Breadcrumbs.jsx'

export default function PageHeader({
  breadcrumbs = [],
  eyebrow,
  title,
  description,
  actions,
}) {
  return (
    <section className="relative overflow-x-clip border-b border-line bg-canvas px-5 pt-[108px] pb-14 sm:px-6 sm:pt-[124px] sm:pb-16 md:pt-[136px] md:pb-20 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <Breadcrumbs items={breadcrumbs} />

        <div className="max-w-3xl space-y-4">
          {eyebrow && (
            <p className="text-[12.5px] font-medium uppercase tracking-[0.14em] text-accent-text">
              {eyebrow}
            </p>
          )}

          <h1 className="font-display text-[clamp(2.25rem,4.6vw,4.15rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-foreground">
            {title}
          </h1>

          {description && (
            <p className="max-w-2xl text-[clamp(1.0625rem,1.25vw,1.2rem)] leading-[1.65] text-secondary">
              {description}
            </p>
          )}

          {actions && <div className="flex flex-wrap items-center gap-3.5 pt-3">{actions}</div>}
        </div>
      </div>
    </section>
  )
}
