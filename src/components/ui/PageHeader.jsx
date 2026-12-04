import { Badge } from './Badge';

/**
 * Consistent section/feature page header with category tag, title, description, and optional actions.
 */
export function PageHeader({
  section,
  title,
  description,
  statusBadge,
  actions,
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-border-subtle">
      <div className="flex flex-col gap-1.5 max-w-2xl">
        <div className="flex items-center gap-2 flex-wrap">
          {section ? (
            <span className="text-xs font-semibold uppercase tracking-wider text-accent-text">
              {section}
            </span>
          ) : null}
          {statusBadge ? <Badge tone="accent">{statusBadge}</Badge> : null}
        </div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-text-primary">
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
