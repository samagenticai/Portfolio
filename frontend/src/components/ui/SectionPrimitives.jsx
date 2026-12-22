/**
 * Reusable Tailwind CSS Editorial Primitives
 * Uses native Tailwind v4 @theme tokens from index.css.
 */

export function Container({ children, className = '' }) {
  return <div className={`mx-auto w-full max-w-7xl ${className}`}>{children}</div>
}

export function Eyebrow({ index, label, className = '' }) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.14em] text-secondary ${className}`}
    >
      {index && <span className="font-semibold tabular-nums text-accent-text">{index}</span>}
      {index && <span aria-hidden="true">/</span>}
      <span>{label}</span>
    </p>
  )
}

export function SectionHeader({
  index,
  label,
  heading,
  headingId,
  lead,
  action,
  className = '',
}) {
  return (
    <div className={`flex flex-col justify-between gap-6 md:flex-row md:items-end ${className}`}>
      <div className="max-w-2xl space-y-3">
        <Eyebrow index={index} label={label} />
        <h2
          id={headingId}
          className="font-display text-[clamp(1.7rem,3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.028em] text-foreground"
        >
          {heading}
        </h2>
        {lead && (
          <p className="max-w-xl text-[clamp(1rem,1.2vw,1.125rem)] leading-relaxed text-secondary">
            {lead}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
