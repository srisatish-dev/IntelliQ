const RING_COLORS = {
  accent: 'var(--iq-accent-primary)',
  success: 'var(--iq-status-success)',
  warning: 'var(--iq-status-warning)',
  danger: 'var(--iq-status-danger)',
};

/**
 * Clean circular progress ring for KPIs, mastery cards, and roadmap completion.
 */
export function ProgressRing({
  value = 0,
  size = 52,
  strokeWidth = 5,
  tone = 'accent',
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--iq-border-subtle)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={RING_COLORS[tone] || RING_COLORS.accent}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 220ms ease-out' }}
        />
      </svg>
      <span className="absolute font-mono text-[11px] font-bold text-text-primary tabular-nums">
        {clamped}%
      </span>
    </div>
  );
}
