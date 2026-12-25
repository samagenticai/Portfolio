function DiagonalArrow({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </svg>
  )
}

export default function TeamMemberCard({ member }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-line bg-surface transition-colors duration-200 hover:border-line-strong [html[data-theme='light']_&]:bg-white">
      {/* Unobstructed Editorial Portrait */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-canvas-subtle">
        <img
          src={member.photo}
          alt={member.photoAlt || `${member.fullName} — ${member.designation}`}
          loading="lazy"
          width="720"
          height="900"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-accent-text">
              {member.designation}
            </p>
            {member.location && (
              <span className="text-[12px] text-secondary">{member.location}</span>
            )}
          </div>

          <h3 className="font-display text-[22px] font-extrabold leading-tight tracking-[-0.025em] text-foreground">
            {member.fullName}
          </h3>

          <p className="text-[14.5px] leading-[1.65] text-secondary">{member.bio}</p>

          {member.expertise?.length > 0 && (
            <div className="border-t border-line pt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary">
                Expertise
              </p>
              <p className="mt-1.5 text-[13.5px] font-medium leading-relaxed text-foreground">
                {member.expertise.join(' · ')}
              </p>
            </div>
          )}
        </div>

        {(member.linkedin || member.github) && (
          <div className="flex flex-wrap items-center gap-5 border-t border-line pt-4 text-[13.5px] font-semibold">
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent-text"
              >
                <span>LinkedIn</span>
                <DiagonalArrow className="h-3.5 w-3.5" />
              </a>
            )}
            {member.github && (
              <a
                href={member.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-secondary transition-colors hover:text-accent-text"
              >
                <span>GitHub</span>
                <DiagonalArrow className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
