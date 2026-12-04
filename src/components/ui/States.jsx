import { Loader2, Inbox, Layers } from 'lucide-react';
import { Card } from './Card';
import { Badge } from './Badge';

/**
 * Clean inline loading state for future async requests.
 */
export function LoadingState({ message = 'Loading workspace data...' }) {
  return (
    <Card variant="subtle" className="flex items-center justify-center py-10">
      <div className="flex items-center gap-2.5 text-sm text-text-secondary">
        <Loader2 className="w-4 h-4 animate-spin text-accent-text" aria-hidden="true" />
        <span>{message}</span>
      </div>
    </Card>
  );
}

/**
 * Consistent empty state when a panel has no active selection or items.
 */
export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}) {
  return (
    <Card
      variant="subtle"
      className="flex flex-col items-center justify-center text-center py-10 px-6 gap-3"
    >
      <div className="w-10 h-10 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-muted">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1 max-w-md">
        <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
        {description ? (
          <p className="text-xs text-text-secondary leading-relaxed">{description}</p>
        ) : null}
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </Card>
  );
}

/**
 * Foundation milestone notice shown on scaffolded feature routes before full implementation.
 */
export function FeaturePlaceholderNotice({ featureNumber, moduleName, plannedScope }) {
  return (
    <Card variant="accent" padding="p-4" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-accent-tint text-accent-tint-text flex items-center justify-center shrink-0 mt-0.5">
          <Layers className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-text-primary">
              Feature {featureNumber}: {moduleName} — Foundation Scaffold
            </span>
            <Badge tone="neutral">Implementation Pending</Badge>
          </div>
          <p className="text-xs text-text-secondary leading-relaxed">
            {plannedScope}
          </p>
        </div>
      </div>
    </Card>
  );
}
