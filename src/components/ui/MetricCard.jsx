import { Card } from './Card';
import { Badge } from './Badge';
import { ProgressBar } from './ProgressBar';
import { ProgressRing } from './ProgressRing';

/**
 * Modern SaaS KPI metric card supporting optional progress bar or circular progress ring.
 */
export function MetricCard({
  label,
  value,
  badge,
  badgeTone = 'neutral',
  caption,
  progress,
  ringValue,
  ringTone = 'accent',
  icon: Icon,
}) {
  return (
    <Card className="flex flex-col justify-between gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-2 min-w-0">
          <div className="flex items-center gap-2">
            {Icon ? (
              <div className="w-7 h-7 rounded-lg bg-accent-tint text-accent-text flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            ) : null}
            <span className="text-xs font-semibold text-text-secondary tracking-wide leading-tight">
              {label}
            </span>
          </div>

          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-text-primary tabular-nums leading-none">
              {value}
            </span>
            {badge ? <Badge tone={badgeTone}>{badge}</Badge> : null}
          </div>
        </div>

        {typeof ringValue === 'number' ? (
          <ProgressRing value={ringValue} tone={ringTone} size={48} strokeWidth={5} />
        ) : null}
      </div>

      {typeof progress === 'number' ? (
        <ProgressBar value={progress} height="h-1.5" />
      ) : null}

      {caption ? (
        <p className="text-xs text-text-muted leading-snug">{caption}</p>
      ) : null}
    </Card>
  );
}
