import Breadcrumbs from './Breadcrumbs.jsx'

export default function PageHeader({
  breadcrumbs = [],
  eyebrow,
  title,
  description,
  actions,
}) {
  return (
    <section className="relative border-b border-line bg-canvas px-4 pt-[84px] pb-9 sm:px-6 sm:pt-[116px] sm:pb-14 md:pt-[132px] md:pb-16 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <Breadcrumbs items={breadcrumbs} />

        <div className="max-w-3xl space-y-2.5 sm:space-y-4">
          {eyebrow && (
            <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-text sm:text-[12.5px]">
              {eyebrow}
            </p>
          )}

          <h1 className="font-display text-[clamp(2rem,4.4vw,4rem)] font-extrabold leading-[1.07] tracking-[-0.035em] text-foreground">
            {title}
          </h1>

          {description && (
            <p className="max-w-2xl text-[15px] leading-[1.6] text-secondary sm:text-[clamp(1.0625rem,1.25vw,1.2rem)] sm:leading-[1.65]">
              {description}
            </p>
          )}

          {actions && <div className="flex flex-wrap items-center gap-2.5 pt-2 sm:gap-3.5 sm:pt-3">{actions}</div>}
        </div>
      </div>
    </section>
  )
}
