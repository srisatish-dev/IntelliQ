import {
  Award,
  TrendingUp,
  AlertTriangle,
  Activity,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  MetricCard,
  PageHeader,
  ProgressBar,
} from '../../components/ui';
import { ScoreTrendChart } from '../../components/analytics/ScoreTrendChart';
import { useLearning } from '../../context/LearningContext';
import { findRouteMeta } from '../../data/navigation';

const STATUS_BADGE_TONE = {
  Strong: 'success',
  'On Track': 'accent',
  'Needs Attention': 'warning',
};

const DIRECTION_TONE = {
  improving: 'success',
  declining: 'danger',
  stable: 'neutral',
};

export function LearningAnalyticsPage() {
  const routeMeta = findRouteMeta('/analytics');
  const { learningAnalytics } = useLearning();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
        actions={
          <Button to="/adaptive" variant="secondary" size="sm">
            <span>Open Adaptive Plan</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Button>
        }
      />

      {/* 1. Overall Progress KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          label="Overall Learning Progress"
          value={`${learningAnalytics.overallProgress}%`}
          ringValue={learningAnalytics.overallProgress}
          ringTone="accent"
          icon={TrendingUp}
          caption="Average mastery across all tracked topics"
        />
        <MetricCard
          label="Average Quiz Score"
          value={`${learningAnalytics.averageQuizScore}%`}
          ringValue={learningAnalytics.averageQuizScore}
          ringTone={
            learningAnalytics.averageQuizScore >= 75 ? 'success' : 'warning'
          }
          badge={learningAnalytics.trendStatus}
          badgeTone={
            learningAnalytics.trendStatus === 'Improving'
              ? 'success'
              : learningAnalytics.trendStatus === 'Declining'
                ? 'danger'
                : 'neutral'
          }
          icon={Award}
          caption={`${learningAnalytics.totalCorrect} / ${learningAnalytics.totalQuestions} questions answered correctly`}
        />
        <MetricCard
          label="Weak Topics Flagged"
          value={`${learningAnalytics.weakTopics.length}`}
          badge={
            learningAnalytics.weakTopics.length > 0
              ? 'Needs Revision'
              : 'All Strong'
          }
          badgeTone={learningAnalytics.weakTopics.length > 0 ? 'warning' : 'success'}
          icon={AlertTriangle}
          caption="Topics below 75% mastery or with repeated misses"
        />
        <MetricCard
          label="Completed Activities"
          value={`${learningAnalytics.activitiesCompleted}`}
          badge={`${learningAnalytics.assessmentCount} quizzes`}
          badgeTone="accent"
          icon={Activity}
          caption="Evaluated quizzes & solved numerical derivations"
        />
      </div>

      {/* 2. Performance Trends & Subject-Wise Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <ScoreTrendChart
          series={learningAnalytics.trendSeries}
          trendStatus={learningAnalytics.trendStatus}
          trendDelta={learningAnalytics.trendDelta}
        />

        <Card className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-text-primary">
              Subject-Wise Performance
            </h2>
            <span className="text-xs text-text-muted tabular-nums">
              {learningAnalytics.subjectPerformance.length} subjects
            </span>
          </div>

          <div className="flex flex-col gap-3.5">
            {learningAnalytics.subjectPerformance.map((subj) => {
              const tone =
                subj.mastery >= 80
                  ? 'success'
                  : subj.mastery >= 65
                    ? 'accent'
                    : 'warning';
              return (
                <div
                  key={subj.subject}
                  className="p-3.5 rounded-2xl bg-surface-subtle/70 border border-border-subtle flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-medium text-text-primary truncate">
                      {subj.subject}
                    </span>
                    <Badge tone={STATUS_BADGE_TONE[subj.status] || 'neutral'}>
                      {subj.status}
                    </Badge>
                  </div>
                  <ProgressBar
                    value={subj.mastery}
                    tone={tone}
                    valueLabel={`Mastery ${subj.mastery}% • Accuracy ${subj.accuracy}%`}
                    height="h-2"
                  />
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* 3. Topic Strengths & Weaknesses + Major Learning Difficulties */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <Card className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
            <h2 className="font-display text-base font-semibold text-text-primary">
              Topic-Wise Strengths &amp; Weaknesses
            </h2>
            <Badge tone="neutral">Accuracy &amp; Trend</Badge>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-status-success-text">
                Strong Topics ({learningAnalytics.strongTopics.length})
              </span>
              <div className="flex flex-col gap-2">
                {learningAnalytics.strongTopics.map((topic) => (
                  <div
                    key={topic.id}
                    className="p-3 rounded-lg bg-surface-subtle border border-border-subtle flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <CheckCircle2
                        className="w-4 h-4 text-status-success shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-xs sm:text-sm font-medium text-text-primary truncate">
                        {topic.topic}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge tone={DIRECTION_TONE[topic.direction]}>
                        {topic.direction}
                      </Badge>
                      <span className="font-mono text-xs text-text-primary tabular-nums">
                        {topic.mastery}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-status-warning-text">
                Weak &amp; Revision Topics ({learningAnalytics.weakTopics.length})
              </span>
              {learningAnalytics.weakTopics.length === 0 ? (
                <p className="text-xs text-text-secondary">
                  No weak topics detected right now.
                </p>
              ) : (
                <div className="flex flex-col gap-2">
                  {learningAnalytics.weakTopics.map((topic) => (
                    <div
                      key={topic.id}
                      className="p-3 rounded-lg bg-surface-subtle border border-status-warning/30 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-medium text-text-primary truncate">
                          {topic.topic}
                        </p>
                        <p className="text-[11px] text-text-muted truncate">
                          {topic.subject} • Accuracy {topic.accuracy}%
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Badge tone={DIRECTION_TONE[topic.direction]}>
                          {topic.direction}
                        </Badge>
                        <span className="font-mono text-xs text-status-warning-text tabular-nums">
                          {topic.mastery}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Major Difficulties & Personalized Suggestions */}
        <Card className="lg:col-span-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
              <h2 className="font-display text-base font-semibold text-text-primary">
                Weakness Diagnosis &amp; Improvement Plan
              </h2>
              <Badge tone="accent">Personalized</Badge>
            </div>

            <p className="text-sm text-text-secondary leading-relaxed">
              {learningAnalytics.diagnosticSummary}
            </p>

            {learningAnalytics.weaknessList.length > 0 ? (
              <div className="flex flex-col gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  Identified Learning Difficulties
                </span>
                {learningAnalytics.weaknessList.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-surface-subtle border border-border-subtle flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-text-primary truncate">
                        {item.difficultyArea}
                      </p>
                      <p className="text-[11px] text-text-muted truncate">
                        {item.topic} ({item.mastery}% mastery)
                      </p>
                    </div>
                    <Badge
                      tone={item.severity === 'High Priority' ? 'danger' : 'warning'}
                    >
                      {item.severity}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          {learningAnalytics.suggestions.length > 0 ? (
            <div className="flex flex-col gap-2.5 pt-3 border-t border-border-subtle">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-accent-text">
                Recommended Revision Actions
              </span>
              {learningAnalytics.suggestions.map((sug) => (
                <div
                  key={sug.id}
                  className="p-3.5 rounded-2xl iq-pastel-surface border border-accent-primary/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-text-primary">
                      {sug.title}
                    </p>
                    <p className="text-[11px] text-text-secondary mt-0.5">
                      {sug.reason}
                    </p>
                  </div>
                  <Button
                    to={sug.to}
                    variant="secondary"
                    size="sm"
                    className="shrink-0 self-start sm:self-center"
                  >
                    {sug.ctaLabel}
                  </Button>
                </div>
              ))}
            </div>
          ) : null}
        </Card>
      </div>

      {/* 4. Recent Assessment Results */}
      <Card className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-base font-semibold text-text-primary">
            Recent Assessment Results
          </h2>
          <Button to="/quiz" variant="outline" size="sm">
            Take New Quiz
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border-subtle text-[11px] uppercase tracking-wider text-text-muted">
                <th className="py-2.5 pr-4 font-semibold">Topic</th>
                <th className="py-2.5 pr-4 font-semibold">Subject</th>
                <th className="py-2.5 pr-4 font-semibold">Difficulty</th>
                <th className="py-2.5 pr-4 font-semibold">Score</th>
                <th className="py-2.5 pr-4 font-semibold">When</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle/70">
              {learningAnalytics.recentAssessments.map((quiz) => (
                <tr key={quiz.id} className="text-text-secondary">
                  <td className="py-3 pr-4 font-medium text-text-primary">
                    {quiz.topic}
                  </td>
                  <td className="py-3 pr-4">{quiz.subject}</td>
                  <td className="py-3 pr-4">
                    <Badge tone="neutral">{quiz.difficulty}</Badge>
                  </td>
                  <td className="py-3 pr-4 font-mono tabular-nums">
                    <Badge
                      tone={
                        quiz.percentage >= 80
                          ? 'success'
                          : quiz.percentage >= 60
                            ? 'warning'
                            : 'danger'
                      }
                    >
                      {quiz.score}/{quiz.total} ({quiz.percentage}%)
                    </Badge>
                  </td>
                  <td className="py-3 pr-4 text-text-muted">{quiz.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
