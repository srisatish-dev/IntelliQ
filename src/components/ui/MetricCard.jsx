import { Card } from './Card';
import { Badge } from './Badge';
import { ProgressBar } from './ProgressBar';

/**
 * Compact KPI metric card with tabular numeric alignment.
 */
export function MetricCard({
  label,
  value,
  badge,
  badgeTone = 'neutral',
  caption,
  progress,
  icon: Icon,
}) {
  return (
    <Card className="flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-text-secondary tracking-wide">
          {label}
        </span>
        {Icon ? (
          <Icon className="w-4 h-4 text-text-muted shrink-0" aria-hidden="true" />
        ) : null}
      </div>

      <div className="flex items-baseline gap-2.5 flex-wrap">
        <span className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-text-primary tabular-nums leading-none">
          {value}
        </span>
        {badge ? <Badge tone={badgeTone}>{badge}</Badge> : null}
      </div>

      {typeof progress === 'number' ? (
        <ProgressBar value={progress} height="h-1.5" />
      ) : null}

      {caption ? (
        <p className="text-xs text-text-secondary leading-snug">{caption}</p>
      ) : null}
    </Card>
  );
}
