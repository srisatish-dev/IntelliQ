import { Badge, Card } from '../ui';

const TREND_TONE = {
  Improving: 'success',
  Declining: 'danger',
  Stable: 'neutral',
};

/**
 * Responsive SVG line chart plotting chronological quiz assessment percentages.
 */
export function ScoreTrendChart({ series = [], trendStatus = 'Stable', trendDelta = 0 }) {
  const width = 560;
  const height = 210;
  const padLeft = 44;
  const padRight = 24;
  const padTop = 24;
  const padBottom = 36;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const minY = 20;
  const maxY = 100;

  const points = series.map((item, idx) => {
    const x =
      series.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (series.length - 1)) * plotW;
    const clamped = Math.max(minY, Math.min(maxY, item.percentage));
    const y = padTop + ((maxY - clamped) / (maxY - minY)) * plotH;
    return { ...item, x, y };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  const baselineY = padTop + plotH;
  const areaPoints =
    points.length > 1
      ? `${points[0].x},${baselineY} ${polylinePoints} ${points[points.length - 1].x},${baselineY}`
      : '';
  const gridTicks = [100, 80, 60, 40, 20];

  const deltaLabel =
    trendDelta > 0 ? `+${trendDelta}%` : trendDelta < 0 ? `${trendDelta}%` : '0%';

  return (
    <Card className="lg:col-span-7 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-base font-semibold text-text-primary">
            Quiz Performance Trend
          </h2>
          <p className="text-xs text-text-secondary mt-0.5">
            Chronological accuracy across {series.length} evaluated assessments
          </p>
        </div>
        <Badge tone={TREND_TONE[trendStatus] || 'neutral'}>
          {trendStatus} ({deltaLabel})
        </Badge>
      </div>

      {series.length === 0 ? (
        <p className="text-sm text-text-muted py-10 text-center">
          Complete a quiz to track performance changes over time.
        </p>
      ) : (
        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full min-w-[440px] h-auto"
            role="img"
            aria-label="Quiz score trend over chronological attempts"
          >
            {/* Horizontal gridlines */}
            {gridTicks.map((tick) => {
              const y = padTop + ((maxY - tick) / (maxY - minY)) * plotH;
              return (
                <g key={tick}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={width - padRight}
                    y2={y}
                    stroke="var(--iq-border-subtle)"
                    strokeWidth="1"
                  />
                  <text
                    x={padLeft - 8}
                    y={y + 4}
                    textAnchor="end"
                    fill="var(--iq-text-muted)"
                    fontSize="10.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {tick}%
                  </text>
                </g>
              );
            })}

            <defs>
              <linearGradient id="iq-chart-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--iq-accent-primary)" stopOpacity="0.24" />
                <stop offset="100%" stopColor="var(--iq-accent-primary)" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Area fill & connecting line */}
            {points.length > 1 ? (
              <>
                <polygon fill="url(#iq-chart-fill)" points={areaPoints} />
                <polyline
                  fill="none"
                  stroke="var(--iq-accent-primary)"
                  strokeWidth="2.75"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  points={polylinePoints}
                />
              </>
            ) : null}

            {/* Data points & X labels */}
            {points.map((pt) => (
              <g key={pt.id}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="4.5"
                  fill={
                    pt.percentage < 65
                      ? 'var(--iq-status-warning)'
                      : 'var(--iq-accent-primary)'
                  }
                  stroke="var(--iq-bg-surface)"
                  strokeWidth="2"
                >
                  <title>
                    {pt.topic}: {pt.percentage}% ({pt.scoreLabel})
                  </title>
                </circle>
                <text
                  x={pt.x}
                  y={pt.y - 10}
                  textAnchor="middle"
                  fill="var(--iq-text-secondary)"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {pt.percentage}%
                </text>
                <text
                  x={pt.x}
                  y={height - 10}
                  textAnchor="middle"
                  fill="var(--iq-text-muted)"
                  fontSize="10.5"
                >
                  {pt.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      )}
    </Card>
  );
}
