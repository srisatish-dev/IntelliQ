const BADGE_TONES = {
  neutral: 'bg-surface-hover text-text-secondary border-border-subtle',
  accent: 'bg-accent-tint text-accent-tint-text border-accent-primary/25',
  success: 'bg-status-success-bg text-status-success-text border-status-success/25',
  warning: 'bg-status-warning-bg text-status-warning-text border-status-warning/25',
  danger: 'bg-status-danger-bg text-status-danger-text border-status-danger/25',
};

/**
 * Compact pill badge for workflow categories, status, and numeric tags.
 */
export function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-xs font-semibold tracking-wide tabular-nums ${
        BADGE_TONES[tone] || BADGE_TONES.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
