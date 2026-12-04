const BAR_COLORS = {
  accent: 'bg-accent-primary',
  success: 'bg-status-success',
  warning: 'bg-status-warning',
  danger: 'bg-status-danger',
};

/**
 * Horizontal progress indicator with optional target benchmark marker.
 */
export function ProgressBar({
  value = 0,
  target,
  tone = 'accent',
  height = 'h-2',
  label,
  valueLabel,
  className = '',
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const clampedTarget =
    typeof target === 'number' ? Math.max(0, Math.min(100, target)) : null;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label || valueLabel ? (
        <div className="flex items-center justify-between gap-3 text-xs">
          {label ? <span className="font-medium text-text-primary">{label}</span> : <span />}
          {valueLabel ? (
            <span className="font-mono text-text-secondary tabular-nums">{valueLabel}</span>
          ) : null}
        </div>
      ) : null}

      <div
        className={`relative w-full ${height} rounded-full bg-surface-subtle border border-border-subtle/70 overflow-hidden`}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full transition-all duration-200 ${
            BAR_COLORS[tone] || BAR_COLORS.accent
          }`}
          style={{ width: `${clamped}%` }}
        />
        {clampedTarget !== null ? (
          <div
            title={`Target benchmark: ${clampedTarget}%`}
            className="absolute top-0 bottom-0 w-0.5 bg-text-primary/80"
            style={{ left: `${clampedTarget}%` }}
          />
        ) : null}
      </div>
    </div>
  );
}
