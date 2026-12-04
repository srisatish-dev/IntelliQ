import { ArrowRight, Clock, Award, BookCheck, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  CardTitle,
  CardDescription,
  MetricCard,
  ProgressBar,
} from '../components/ui';
import { ACADEMIC_FEATURES, SKILL_FEATURES } from '../data/navigation';
import {
  STUDENT_PROFILE,
  LEARNING_METRICS,
  SUBJECT_PROGRESS,
  RECENT_ACTIVITY,
  SKILL_JOURNEY_SUMMARY,
} from '../data/overviewData';

const METRIC_ICONS = {
  'study-hours': Clock,
  'quiz-avg': Award,
  'topics-mastered': BookCheck,
  'semester-progress': TrendingUp,
};

const CATEGORY_TONE = {
  Learn: 'accent',
  Practice: 'neutral',
  Intelligence: 'neutral',
};

const SUBJECT_BADGE_TONE = {
  Strong: 'success',
  'On Track': 'accent',
  'Focus Needed': 'warning',
};

export function OverviewPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* 1. Welcome Section */}
      <Card className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <div className="flex items-center gap-2.5 flex-wrap">
            <Badge tone="accent">IntelliQ Workspace</Badge>
            <span className="text-xs text-text-secondary tabular-nums">
              {STUDENT_PROFILE.program} • {STUDENT_PROFILE.semester}
            </span>
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-text-primary">
            Welcome back, {STUDENT_PROFILE.name.split(' ')[0]}
          </h1>
          <p className="text-sm text-text-secondary leading-relaxed">
            {STUDENT_PROFILE.weeklyGoalCompleted} of {STUDENT_PROFILE.weeklyGoalTotal} weekly study goals completed. Recommended focus:{' '}
            <span className="text-text-primary font-medium">
              {STUDENT_PROFILE.currentFocus}
            </span>{' '}
            ahead of your Linear Algebra review.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button to="/tutor" variant="primary">
            Open AI Tutor
          </Button>
          <Button to="/quiz" variant="secondary">
            Practice Quiz
          </Button>
        </div>
      </Card>

      {/* 2. Learning Activity Summary (KPIs) */}
      <section aria-label="Learning activity summary" className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-text-primary">
            Learning Activity Summary
          </h2>
          <Link
            to="/analytics"
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent-text hover:underline"
          >
            <span>Progress &amp; Weakness Analyzer</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {LEARNING_METRICS.map((metric) => (
            <MetricCard
              key={metric.id}
              label={metric.label}
              value={metric.value}
              badge={metric.badge}
              badgeTone={metric.badgeTone}
              caption={metric.caption}
              progress={metric.progress}
              icon={METRIC_ICONS[metric.id]}
            />
          ))}
        </div>
      </section>

      {/* 3. Academic Learning Overview (All 7 Features) */}
      <section aria-label="Academic learning tools" className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-4 flex-wrap">
          <div>
            <h2 className="font-display text-lg font-semibold text-text-primary">
              Academic Learning
            </h2>
            <p className="text-xs text-text-secondary mt-0.5">
              Quick access to all seven academic study, practice, and intelligence tools.
            </p>
          </div>
          <span className="text-xs text-text-muted tabular-nums">7 modules</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACADEMIC_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link key={feature.id} to={feature.path} className="group block h-full">
                <Card
                  variant="interactive"
                  padding="p-4"
                  className="h-full flex flex-col justify-between gap-3 group-hover:border-accent-primary/60"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-surface-subtle border border-border-subtle flex items-center justify-center text-accent-text shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <CardTitle className="text-[15px] leading-snug truncate">
                        {feature.label}
                      </CardTitle>
                    </div>
                    <Badge tone={CATEGORY_TONE[feature.categoryTag] || 'neutral'}>
                      {feature.categoryTag}
                    </Badge>
                  </div>

                  <CardDescription className="text-xs">
                    {feature.description}
                  </CardDescription>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Subject Progress & Recent Learning Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Subject / Topic Progress */}
        <Card className="lg:col-span-6 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-semibold text-text-primary">
                Subject &amp; Topic Progress
              </h2>
              <p className="text-xs text-text-secondary mt-0.5">
                Current mastery calibrated across active coursework.
              </p>
            </div>
            <Link
              to="/adaptive"
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent-text hover:underline shrink-0"
            >
              <span>Adaptive Plan</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col gap-4">
            {SUBJECT_PROGRESS.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-lg bg-surface-subtle border border-border-subtle flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-text-primary">
                    {item.subject}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge tone={SUBJECT_BADGE_TONE[item.status] || 'neutral'}>
                      {item.status}
                    </Badge>
                    <span className="font-mono text-xs text-text-primary tabular-nums">
                      {item.mastery}%
                    </span>
                  </div>
                </div>
                <ProgressBar value={item.mastery} tone={item.tone} height="h-1.5" />
                <span className="text-xs text-text-muted">{item.detail}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Learning Activity */}
        <Card className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-semibold text-text-primary">
                Recent Learning Activity
              </h2>
              <p className="text-xs text-text-secondary mt-0.5">
                Pick up where you left off across recent modules.
              </p>
            </div>
          </div>

          <ul className="flex flex-col divide-y divide-border-subtle">
            {RECENT_ACTIVITY.map((entry) => (
              <li
                key={entry.id}
                className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">
                    {entry.title}
                  </p>
                  <p className="text-xs text-text-secondary mt-0.5 truncate">
                    {entry.meta}
                  </p>
                </div>
                <Link
                  to={entry.to}
                  className="text-xs font-semibold text-accent-text hover:underline shrink-0"
                >
                  {entry.actionLabel}
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      {/* 5. Skill Development Quick Access (Features 8-10) */}
      <section aria-label="Skill development pipeline">
        <Card className="p-6 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="font-display text-lg font-semibold text-text-primary">
                  Skill Development
                </h2>
                <Badge tone="accent">{STUDENT_PROFILE.targetRole}</Badge>
              </div>
              <p className="text-xs text-text-secondary mt-1">
                Three-stage progression from career discovery to your personalized learning roadmap.
              </p>
            </div>
            <span className="text-xs text-text-muted tabular-nums shrink-0">
              3 modules
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SKILL_JOURNEY_SUMMARY.map((stage, idx) => {
              const feature = SKILL_FEATURES[idx];
              const Icon = feature?.icon;
              return (
                <Link key={stage.step} to={stage.to} className="group block h-full">
                  <div className="h-full p-4 rounded-lg bg-surface-subtle border border-border-subtle group-hover:border-accent-primary/60 transition-colors duration-150 flex flex-col justify-between gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-accent-text">
                        {stage.step}
                      </span>
                      {Icon ? (
                        <Icon
                          className="w-4 h-4 text-text-muted group-hover:text-accent-text transition-colors"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold text-text-primary">
                        {stage.title}
                      </span>
                      <span className="text-xs text-text-secondary">{stage.meta}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>
      </section>
    </div>
  );
}
