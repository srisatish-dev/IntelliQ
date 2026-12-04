import { Loader2, Inbox, Layers } from 'lucide-react';
import { Card } from './Card';
import { Badge } from './Badge';

/**
 * Clean inline loading state for async AI/processing transitions.
 */
export function LoadingState({ message = 'Loading workspace data...' }) {
  return (
    <Card variant="tint" className="flex items-center justify-center py-12">
      <div className="flex items-center gap-3 text-sm font-medium text-text-primary">
        <div className="w-8 h-8 rounded-full bg-accent-primary text-white flex items-center justify-center shrink-0">
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
        </div>
        <span>{message}</span>
      </div>
    </Card>
  );
}

/**
 * Consistent empty state when a workspace awaits student input.
 */
export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}) {
  return (
    <Card
      variant="tint"
      className="flex flex-col items-center justify-center text-center py-12 px-6 gap-4"
    >
      <div className="w-12 h-12 rounded-2xl bg-accent-primary text-white flex items-center justify-center shadow-card">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1.5 max-w-md">
        <h3 className="font-display text-base font-bold text-text-primary">{title}</h3>
        {description ? (
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{description}</p>
        ) : null}
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </Card>
  );
}

/**
 * Foundation notice kept for scaffold compatibility if referenced.
 */
export function FeaturePlaceholderNotice({ featureNumber, moduleName, plannedScope }) {
  return (
    <Card variant="accent" padding="p-4" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-xl bg-accent-tint text-accent-tint-text flex items-center justify-center shrink-0 mt-0.5">
          <Layers className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-text-primary">
              Feature {featureNumber}: {moduleName}
            </span>
            <Badge tone="neutral">Ready</Badge>
          </div>
          <p className="text-xs text-text-secondary leading-relaxed">
            {plannedScope}
          </p>
        </div>
      </div>
    </Card>
  );
}
