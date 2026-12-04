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
import {
  Badge,
  Button,
  Card,
  MetricCard,
  PageHeader,
  ProgressBar,
} from '../../components/ui';
import { useLearning } from '../../context/LearningContext';
import { findRouteMeta } from '../../data/navigation';
import { classifyTopicStatus, getSuggestedDifficulty } from '../../services/adaptiveService';

const STATUS_BADGE_TONE = {
  Strong: 'success',
  Developing: 'accent',
  'Needs Revision': 'warning',
};

const BAR_TONE = {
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

      {/* Current Learning Position KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          label="Overall Mastery"
          value={`${adaptivePlan.overallMastery}%`}
          progress={adaptivePlan.overallMastery}
          icon={TrendingUp}
          caption="Updated live from quiz evaluations & practice"
        />
        <MetricCard
          label="Suggested Practice Level"
          value={adaptivePlan.overallDifficulty}
          badge="Calibrated"
          badgeTone="accent"
          icon={Target}
          caption="Difficulty adapts per topic proficiency"
        />
        <MetricCard
          label="Strong Topics"
          value={`${adaptivePlan.strongTopics.length}`}
          badge=">= 80%"
          badgeTone="success"
          icon={CheckCircle2}
          caption="Ready for Hard challenge quizzes"
        />
        <MetricCard
          label="Needs Revision"
          value={`${adaptivePlan.strugglingTopics.length}`}
          badge="< 70%"
          badgeTone={adaptivePlan.strugglingTopics.length > 0 ? 'warning' : 'success'}
          icon={AlertTriangle}
          caption="Prioritized in your study sequence below"
        />
      </div>

      {/* Subject-Wise Mastery Overview */}
      <Card className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-semibold text-text-primary">
              Subject-Wise Mastery
            </h2>
            <p className="text-xs text-text-secondary mt-0.5">
              Aggregated from topic-level quiz scores, mistake patterns, and completed formula practice.
            </p>
          </div>
          <Badge tone="accent">
            {adaptivePlan.subjectMastery.length} Active Subjects
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {adaptivePlan.subjectMastery.map((subj) => (
            <div
              key={subj.subject}
              className="p-4 rounded-lg bg-surface-subtle border border-border-subtle flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-text-primary truncate">
                  {subj.subject}
                </span>
                <Badge tone={STATUS_BADGE_TONE[subj.status] || 'neutral'}>
                  {subj.status}
                </Badge>
              </div>
              <ProgressBar
                value={subj.mastery}
                tone={BAR_TONE[subj.status] || 'accent'}
                valueLabel={`${subj.mastery}% • Next: ${subj.suggestedDifficulty}`}
                height="h-2"
              />
              <span className="text-xs text-text-muted">
                {subj.focusTopic
                  ? `Focus needed: ${subj.focusTopic}`
                  : `Strongest: ${subj.strongestTopic}`}
              </span>
            </div>
          ))}
        </div>
      </Card>

      {/* Main Split: Recommended Sequence (7 cols) + Topic Proficiency & Activity (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Personalized Learning Sequence */}
        <Card className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
            <div>
              <h2 className="font-display text-base font-semibold text-text-primary">
                Recommended Next Steps
              </h2>
              <p className="text-xs text-text-secondary mt-0.5">
                Prerequisite-aware study sequence calibrated from your latest performance.
              </p>
            </div>
            <Badge tone="accent">Live Sequencing</Badge>
          </div>

          <div className="flex flex-col gap-3.5">
            {adaptivePlan.recommendations.map((rec, idx) => (
              <article
                key={rec.id}
                className={`p-4 rounded-lg border flex flex-col gap-2.5 ${
                  idx === 0
                    ? 'bg-accent-tint/35 border-accent-primary/45'
                    : 'bg-surface-subtle border-border-subtle'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-semibold text-accent-text">
                      Step {idx + 1} • {rec.priorityLabel}
                    </span>
                    <Badge tone="neutral">
                      Difficulty: {rec.suggestedDifficulty}
                    </Badge>
                  </div>
                  <Badge
                    tone={
                      rec.mastery < 65
                        ? 'warning'
                        : rec.mastery < 80
                          ? 'accent'
                          : 'success'
                    }
                  >
                    {rec.mastery}% Mastery
                  </Badge>
                </div>

                <div>
                  <h3 className="font-display text-sm font-semibold text-text-primary">
                    {rec.topic}
                  </h3>
                  <span className="text-[11px] text-text-muted">{rec.subject}</span>
                </div>

                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {rec.rationale}
                </p>

                {rec.weakAreas?.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {rec.weakAreas.map((area) => (
                      <Badge key={area} tone="warning">
                        Gap: {area}
                      </Badge>
                    ))}
                  </div>
                ) : null}

                <div className="pt-1 flex flex-wrap items-center gap-2">
                  <Button
                    to={`/quiz?subject=${encodeURIComponent(
                      rec.subject
                    )}&topic=${encodeURIComponent(
                      rec.topic
                    )}&difficulty=${encodeURIComponent(rec.suggestedDifficulty)}`}
                    variant={idx === 0 ? 'primary' : 'secondary'}
                    size="sm"
                  >
                    <span>Practice Quiz ({rec.suggestedDifficulty})</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Button>

                  {rec.isNumerical ? (
                    <Button
                      to={`/formula-solver?topic=${encodeURIComponent(rec.topic)}`}
                      variant="outline"
                      size="sm"
                    >
                      <Sigma className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
                      <span>Formula Practice</span>
                    </Button>
                  ) : null}

                  <Button to="/concepts" variant="ghost" size="sm">
                    <Network className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Concept Map</span>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </Card>

        {/* Right Column: Topic Proficiency Breakdown + Recent Activity */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Card className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
              <h2 className="font-display text-base font-semibold text-text-primary">
                Topic Proficiency
              </h2>
              <span className="text-xs text-text-muted tabular-nums">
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
                    className="p-3 rounded-lg bg-surface-subtle border border-border-subtle flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-medium text-text-primary truncate">
                        {item.topic}
                      </p>
                      <p className="text-[11px] text-text-muted truncate">
                        {item.lastActivity} • Next: {nextDiff}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs text-text-primary tabular-nums">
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
            <h2 className="font-display text-base font-semibold text-text-primary pb-2 border-b border-border-subtle">
              Recent Activity Signals
            </h2>

            <div className="flex flex-col gap-2">
              {adaptivePlan.recentQuizzes.map((q) => (
                <div
                  key={q.id}
                  className="p-2.5 rounded-lg bg-surface-subtle border border-border-subtle flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-text-primary truncate">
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
                  className="p-2.5 rounded-lg bg-surface-subtle border border-border-subtle flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-text-primary truncate">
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
