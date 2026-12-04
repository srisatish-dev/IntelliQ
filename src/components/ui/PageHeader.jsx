import { Badge } from './Badge';

/**
 * Modern page header banner with soft atmospheric wash, category pill, and actions.
 */
export function PageHeader({
  section,
  title,
  description,
  statusBadge,
  actions,
}) {
  return (
    <div className="rounded-3xl iq-hero-surface border border-border-subtle shadow-card px-5 py-5 sm:px-7 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex flex-col gap-1.5 max-w-2xl">
        <div className="flex items-center gap-2 flex-wrap">
          {section ? (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-accent-tint text-accent-tint-text text-[11px] font-bold uppercase tracking-wider">
              {section}
            </span>
          ) : null}
          {statusBadge ? <Badge tone="neutral">{statusBadge}</Badge> : null}
        </div>
        <h1 className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-text-primary">
          {title}
        </h1>
        {description ? (
          <p className="text-sm text-text-secondary leading-relaxed">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex items-center gap-2.5 shrink-0">{actions}</div> : null}
    </div>
  );
}
