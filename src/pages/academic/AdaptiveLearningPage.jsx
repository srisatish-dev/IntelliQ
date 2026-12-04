import {
  TrendingUp,
  Target,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  ArrowRight,
  Sigma,
  Network,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  PageHeader,
  ProgressRing,
} from '../../components/ui';
import { useLearning } from '../../context/LearningContext';
import { findRouteMeta } from '../../data/navigation';
import { classifyTopicStatus, getSuggestedDifficulty } from '../../services/adaptiveService';

const STATUS_BADGE_TONE = {
  Strong: 'success',
  Developing: 'accent',
  'Needs Revision': 'warning',
};

export function AdaptiveLearningPage() {
  const routeMeta = findRouteMeta('/adaptive');
  const { adaptivePlan, topicStats, resetLearningData } = useLearning();

  const sortedTopics = [...topicStats].sort((a, b) => a.mastery - b.mastery);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
        actions={
          <Button variant="secondary" size="sm" onClick={resetLearningData}>
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Baseline</span>
          </Button>
        }
      />

      {/* Top Intelligence Position Hero + Subject Mastery Rings */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <Card variant="tint" className="xl:col-span-4 flex items-center gap-5 p-6">
          <ProgressRing
            value={adaptivePlan.overallMastery}
            size={76}
            strokeWidth={7}
            tone="accent"
          />
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
              Overall Mastery
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-display text-xl font-extrabold text-text-primary">
                {adaptivePlan.overallDifficulty} Level
              </span>
              <Badge tone="accent">Calibrated</Badge>
            </div>
            <p className="text-xs text-text-secondary">
              {adaptivePlan.strongTopics.length} strong •{' '}
              {adaptivePlan.strugglingTopics.length} needing revision
            </p>
          </div>
        </Card>

        <Card className="xl:col-span-8 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-sm font-bold text-text-primary">
              Subject-Wise Mastery Snapshot
            </h2>
            <Badge tone="neutral">
              {adaptivePlan.subjectMastery.length} Active Subjects
            </Badge>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {adaptivePlan.subjectMastery.map((subj) => {
              const tone =
                subj.mastery >= 80
                  ? 'success'
                  : subj.mastery >= 65
                    ? 'accent'
                    : 'warning';
              return (
                <div
                  key={subj.subject}
                  className="p-3 rounded-2xl bg-surface-subtle border border-border-subtle flex flex-col items-center text-center gap-2"
                >
                  <ProgressRing
                    value={subj.mastery}
                    size={50}
                    strokeWidth={5}
                    tone={tone}
                  />
                  <div className="min-w-0 w-full">
                    <p className="text-xs font-bold text-text-primary truncate">
                      {subj.subject}
                    </p>
                    <span className="text-[10px] text-text-muted">
                      Next: {subj.suggestedDifficulty}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Main Split: Recommended Sequence (7 cols) + Topic Proficiency & Activity (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center justify-between px-1">
            <div>
              <h2 className="font-display text-base font-extrabold text-text-primary">
                Recommended Next Steps
              </h2>
              <p className="text-xs text-text-secondary mt-0.5">
                Prerequisite-aware study sequence calibrated from your latest performance.
              </p>
            </div>
            <Badge tone="accent">Live Sequencing</Badge>
          </div>

          <div className="flex flex-col gap-4">
            {adaptivePlan.recommendations.map((rec, idx) => {
              const isFirst = idx === 0;
              return (
                <Card
                  key={rec.id}
                  variant={isFirst ? 'gradient' : 'default'}
                  padding="p-5 sm:p-6"
                  className="flex flex-col gap-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isFirst ? 'text-white/90' : 'text-accent-text'
                        }`}
                      >
                        Step {idx + 1} • {rec.priorityLabel}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          isFirst
                            ? 'bg-white/20 text-white'
                            : 'bg-surface-subtle border border-border-subtle text-text-secondary'
                        }`}
                      >
                        Difficulty: {rec.suggestedDifficulty}
                      </span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold tabular-nums ${
                        isFirst
                          ? 'bg-white text-[#4B3DE6]'
                          : 'bg-accent-tint text-accent-tint-text'
                      }`}
                    >
                      {rec.mastery}% Mastery
                    </span>
                  </div>

                  <div>
                    <h3
                      className={`font-display text-lg font-extrabold ${
                        isFirst ? 'text-white' : 'text-text-primary'
                      }`}
                    >
                      {rec.topic}
                    </h3>
                    <span
                      className={`text-xs ${
                        isFirst ? 'text-white/80' : 'text-text-muted'
                      }`}
                    >
                      {rec.subject}
                    </span>
                  </div>

                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isFirst ? 'text-white/90' : 'text-text-secondary'
                    }`}
                  >
                    {rec.rationale}
                  </p>

                  {rec.weakAreas?.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {rec.weakAreas.map((area) => (
                        <span
                          key={area}
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                            isFirst
                              ? 'bg-white/15 text-white border border-white/25'
                              : 'bg-status-warning-bg text-status-warning-text border border-status-warning/25'
                          }`}
                        >
                          Gap: {area}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  <div className="pt-1 flex flex-wrap items-center gap-2">
                    <Link
                      to={`/quiz?subject=${encodeURIComponent(
                        rec.subject
                      )}&topic=${encodeURIComponent(
                        rec.topic
                      )}&difficulty=${encodeURIComponent(rec.suggestedDifficulty)}`}
                      className={`inline-flex items-center gap-1.5 h-8 px-4 rounded-full text-xs font-bold transition-colors ${
                        isFirst
                          ? 'bg-[#11131D] text-white hover:bg-[#1E2233]'
                          : 'bg-accent-primary text-white hover:bg-accent-hover'
                      }`}
                    >
                      <span>Practice Quiz ({rec.suggestedDifficulty})</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>

                    {rec.isNumerical ? (
                      <Link
                        to={`/formula-solver?topic=${encodeURIComponent(rec.topic)}`}
                        className={`inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full text-xs font-semibold border transition-colors ${
                          isFirst
                            ? 'bg-white/15 border-white/30 text-white hover:bg-white/25'
                            : 'bg-surface border-border-subtle text-text-primary hover:border-border-strong'
                        }`}
                      >
                        <Sigma className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Formula Practice</span>
                      </Link>
                    ) : null}

                    <Link
                      to="/concepts"
                      className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-semibold transition-colors ${
                        isFirst
                          ? 'text-white/90 hover:bg-white/15'
                          : 'text-text-secondary hover:bg-surface-subtle hover:text-text-primary'
                      }`}
                    >
                      <Network className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Concept Map</span>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Right Column: Topic Proficiency Breakdown + Recent Activity */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Card className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
              <h2 className="font-display text-base font-bold text-text-primary">
                Topic Proficiency
              </h2>
              <span className="text-xs font-mono text-text-muted tabular-nums">
                {sortedTopics.length} topics
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {sortedTopics.map((item) => {
                const status = classifyTopicStatus(item.mastery);
                const nextDiff = getSuggestedDifficulty(item.mastery);
                return (
                  <div
                    key={item.id}
                    className="p-3 rounded-2xl bg-surface-subtle border border-border-subtle flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-text-primary truncate">
                        {item.topic}
                      </p>
                      <p className="text-[11px] text-text-muted truncate">
                        {item.lastActivity} • Next: {nextDiff}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs font-bold text-text-primary tabular-nums">
                        {item.mastery}%
                      </span>
                      <Badge tone={STATUS_BADGE_TONE[status] || 'neutral'}>
                        {status}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card className="flex flex-col gap-3">
            <h2 className="font-display text-base font-bold text-text-primary pb-2 border-b border-border-subtle">
              Recent Activity Signals
            </h2>

            <div className="flex flex-col gap-2">
              {adaptivePlan.recentQuizzes.map((q) => (
                <div
                  key={q.id}
                  className="p-3 rounded-2xl bg-surface-subtle border border-border-subtle flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-text-primary truncate">
                      Quiz: {q.topic} ({q.difficulty})
                    </p>
                    <p className="text-[11px] text-text-muted">{q.timestamp}</p>
                  </div>
                  <Badge
                    tone={
                      q.percentage >= 80
                        ? 'success'
                        : q.percentage >= 60
                          ? 'warning'
                          : 'danger'
                    }
                  >
                    {q.score}/{q.total} ({q.percentage}%)
                  </Badge>
                </div>
              ))}

              {adaptivePlan.recentFormulaPractice.map((f) => (
                <div
                  key={f.id}
                  className="p-3 rounded-2xl bg-surface-subtle border border-border-subtle flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-text-primary truncate">
                      Formula: {f.topic}
                    </p>
                    <p className="text-[11px] text-text-muted truncate">
                      {f.finalAnswer} • {f.timestamp}
                    </p>
                  </div>
                  <Badge tone="accent">Solved</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
