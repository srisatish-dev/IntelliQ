import {
  ArrowRight,
  ArrowUpRight,
  MessageSquare,
  FileText,
  Network,
  CheckSquare,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  ProgressBar,
  ProgressRing,
} from '../components/ui';
import { useLearning } from '../context/LearningContext';
import { useWellbeing } from '../context/WellbeingContext';
import {
  ACADEMIC_FEATURES,
  SKILL_FEATURES,
  WELLBEING_FEATURES,
} from '../data/navigation';
import { STUDENT_PROFILE } from '../data/overviewData';

const QUICK_LAUNCH_TILES = [
  {
    title: 'Practice Quiz',
    subtitle: 'Test & evaluate understanding',
    to: '/quiz',
    icon: CheckSquare,
    accent: true,
  },
  {
    title: 'AI Personal Tutor',
    subtitle: 'Interactive guided Q&A',
    to: '/tutor',
    icon: MessageSquare,
  },
  {
    title: 'Study Material',
    subtitle: 'Upload PDF & ask questions',
    to: '/materials',
    icon: FileText,
  },
  {
    title: 'Concept Map',
    subtitle: 'Simplify & connect topics',
    to: '/concepts',
    icon: Network,
  },
];

const SUBJECT_BADGE_TONE = {
  Strong: 'success',
  'On Track': 'accent',
  'Needs Attention': 'warning',
};

export function OverviewPage() {
  const {
    topicStats,
    learningAnalytics,
    adaptivePlan,
    selectedCareer,
    skillGapAnalysis,
    roadmapProgress,
  } = useLearning();
  const { mindDumpSummary, matchedPartner, wellnessStats } = useWellbeing();

  const nextRec = adaptivePlan.recommendations[0];
  const nextFocusTopic = nextRec?.topic || STUDENT_PROFILE.currentFocus;

  const skillPipelineCards = [
    {
      step: '01',
      label: 'Career Discovery',
      title: selectedCareer?.title || STUDENT_PROFILE.targetRole,
      meta: `${selectedCareer?.compatibilityScore ?? 82}% profile match`,
      to: '/careers',
    },
    {
      step: '02',
      label: 'Skill Assessment',
      title: `${skillGapAnalysis?.priorityOrder?.length ?? 0} Priority Skill Gaps`,
      meta: `${skillGapAnalysis?.readinessScore ?? 67}% role readiness`,
      to: '/skill-gaps',
    },
    {
      step: '03',
      label: 'Learning Path',
      title: `${roadmapProgress.completedCount} / ${roadmapProgress.totalCount} Milestones`,
      meta: `${roadmapProgress.percentage}% roadmap complete`,
      to: '/roadmap',
    },
  ];

  const wellbeingCards = [
    {
      title: WELLBEING_FEATURES[0]?.label || 'Mind Dump Box',
      meta: `${mindDumpSummary.pendingCount} pending • ${mindDumpSummary.laterCount} planned later`,
      description: 'Unload thoughts, prioritize tasks, and regain focus.',
      to: '/mind-dump',
      icon: WELLBEING_FEATURES[0]?.icon,
      tag: 'Clarity',
    },
    {
      title: WELLBEING_FEATURES[1]?.label || 'Digital Twin: Study Companion',
      meta: matchedPartner
        ? `Paired with ${matchedPartner.name}`
        : 'Ready to match with a co-study partner',
      description: 'Share session goals and study together with live timers.',
      to: '/study-companion',
      icon: WELLBEING_FEATURES[1]?.icon,
      tag: 'Co-Study',
    },
    {
      title: WELLBEING_FEATURES[2]?.label || 'Stress Relief & Relaxation',
      meta: `${wellnessStats.totalMindfulMinutes} calm min logged`,
      description: 'Guided breathing, short meditations, and desk resets.',
      to: '/stress-relief',
      icon: WELLBEING_FEATURES[2]?.icon,
      tag: 'Calm Break',
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* 1. Reference-1 Inspired Hero Composition: Bold Greeting + 4 Floating Launch Tiles */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-5 rounded-3xl iq-hero-surface border border-border-subtle shadow-card p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge tone="accent">{STUDENT_PROFILE.program}</Badge>
              <span className="text-xs font-semibold text-text-muted tabular-nums">
                {STUDENT_PROFILE.semester}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-[34px] font-extrabold tracking-tight text-text-primary leading-[1.12]">
              Hi, {STUDENT_PROFILE.name.split(' ')[0]}!
              <span className="block text-accent-text mt-0.5">
                What are you learning today?
              </span>
            </h1>
            <p className="text-sm text-text-secondary leading-relaxed">
              {learningAnalytics.activitiesCompleted} completed study activities •{' '}
              <span className="text-text-primary font-semibold">
                {learningAnalytics.strongTopics.length} of {topicStats.length}
              </span>{' '}
              topics at strong mastery.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button to="/tutor" variant="ink">
              Open AI Tutor
            </Button>
            <Button to="/roadmap" variant="outline">
              View Roadmap
            </Button>
          </div>
        </div>

        <div className="xl:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {QUICK_LAUNCH_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <Link key={tile.to} to={tile.to} className="group block h-full">
                <Card
                  variant={tile.accent ? 'tint' : 'interactive'}
                  padding="p-5"
                  className="h-full flex flex-col justify-between gap-4 group-hover:border-accent-primary/55"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                        tile.accent
                          ? 'bg-accent-primary text-white shadow-xs'
                          : 'bg-accent-tint text-accent-text'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-text-muted group-hover:text-accent-text transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h2 className="font-display text-sm font-bold text-text-primary">
                      {tile.title}
                    </h2>
                    <p className="text-xs text-text-secondary mt-0.5 leading-snug">
                      {tile.subtitle}
                    </p>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 2. Reference-1 Asymmetric Bento Row: Assessment Rows + Dual Circular Gauges + Gradient Spotlight */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Recent Assessments (Task-row style) */}
        <Card className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-text-primary">
                Recent Assessments
              </h2>
              <p className="text-xs text-text-muted mt-0.5">
                Live accuracy across your latest quizzes
              </p>
            </div>
            <Link
              to="/analytics"
              className="text-xs font-semibold text-accent-text hover:underline"
            >
              Full Analytics →
            </Link>
          </div>

          <div className="flex flex-col gap-2.5">
            {learningAnalytics.recentAssessments.slice(0, 4).map((quiz) => {
              const barTone =
                quiz.percentage >= 80
                  ? 'success'
                  : quiz.percentage >= 60
                    ? 'accent'
                    : 'warning';
              return (
                <Link
                  key={quiz.id}
                  to="/quiz"
                  className="p-3.5 rounded-2xl bg-surface-subtle border border-border-subtle hover:border-accent-primary/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-semibold text-text-primary truncate">
                      {quiz.topic}
                    </p>
                    <p className="text-[11px] text-text-muted truncate">
                      {quiz.subject} • {quiz.timestamp}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="w-20">
                      <ProgressBar
                        value={quiz.percentage}
                        tone={barTone}
                        height="h-1.5"
                      />
                    </div>
                    <span className="font-mono text-xs font-bold text-text-primary tabular-nums w-10 text-right">
                      {quiz.percentage}%
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>

        {/* Middle: Dual Circular Progress Gauges + Subject Bars */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Card padding="p-4" className="flex flex-col justify-between gap-3 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <ProgressRing
                  value={learningAnalytics.overallProgress}
                  size={44}
                  strokeWidth={4.5}
                  tone="accent"
                />
                <Badge tone="accent" className="!px-2 !py-0.5 !text-[10px]">
                  Mastery
                </Badge>
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-text-primary truncate">
                  Overall Progress
                </p>
                <Link
                  to="/adaptive"
                  className="text-[11px] font-semibold text-accent-text hover:underline"
                >
                  Adaptive plan →
                </Link>
              </div>
            </Card>

            <Card padding="p-4" className="flex flex-col justify-between gap-3 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <ProgressRing
                  value={Math.round(learningAnalytics.averageQuizScore)}
                  size={44}
                  strokeWidth={4.5}
                  tone="success"
                />
                <Badge tone="success" className="!px-2 !py-0.5 !text-[10px]">
                  {learningAnalytics.trendStatus}
                </Badge>
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-text-primary truncate">
                  Quiz Average
                </p>
                <Link
                  to="/analytics"
                  className="text-[11px] font-semibold text-accent-text hover:underline"
                >
                  Check trends →
                </Link>
              </div>
            </Card>
          </div>

          <Card padding="p-4" className="flex-1 flex flex-col justify-between gap-3">
            <span className="text-xs font-bold text-text-primary">
              Subject Readiness
            </span>
            <div className="flex flex-col gap-2.5">
              {learningAnalytics.subjectPerformance.slice(0, 3).map((subj) => (
                <div key={subj.subject} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-text-secondary truncate">
                      {subj.subject}
                    </span>
                    <Badge tone={SUBJECT_BADGE_TONE[subj.status] || 'neutral'}>
                      {subj.mastery}%
                    </Badge>
                  </div>
                  <ProgressBar
                    value={subj.mastery}
                    tone={
                      subj.mastery >= 80
                        ? 'success'
                        : subj.mastery >= 65
                          ? 'accent'
                          : 'warning'
                    }
                    height="h-1.5"
                  />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right: Signature Violet Gradient Spotlight Card */}
        <Card
          variant="gradient"
          padding="p-6"
          className="lg:col-span-3 flex flex-col justify-between gap-5 text-white"
        >
          <div className="flex flex-col gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-white/80">
              Next Adaptive Focus
            </span>
            <h2 className="font-display text-xl font-extrabold leading-snug text-white">
              {nextFocusTopic}
            </h2>
            <p className="text-xs text-white/85 leading-relaxed">
              {nextRec
                ? `${nextRec.mastery}% current mastery • Suggested ${nextRec.suggestedDifficulty} practice to reinforce fundamentals.`
                : 'Continue your personalized sequence in Adaptive Learning.'}
            </p>
          </div>

          <Link
            to={
              nextRec
                ? `/quiz?subject=${encodeURIComponent(
                    nextRec.subject
                  )}&topic=${encodeURIComponent(
                    nextRec.topic
                  )}&difficulty=${encodeURIComponent(nextRec.suggestedDifficulty)}`
                : '/adaptive'
            }
            className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-[#11131D] text-white hover:bg-[#1E2233] text-xs font-bold transition-colors"
          >
            <span>Practice Now</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </Card>
      </section>

      {/* 3. Academic Learning All 7 Modules (Numbered Bento Showcase) */}
      <section aria-label="Academic learning tools" className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-extrabold text-text-primary">
              Academic Learning Suite
            </h2>
            <p className="text-xs text-text-secondary mt-0.5">
              All seven AI-assisted learning, practice, and diagnostic workspaces.
            </p>
          </div>
          <span className="text-xs font-mono text-text-muted tabular-nums">
            01 – 07
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACADEMIC_FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            const isHighlighted = idx === 0;
            return (
              <Link
                key={feature.id}
                to={feature.path}
                className={`group block h-full ${
                  idx === 6 ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <Card
                  variant={isHighlighted ? 'tint' : 'interactive'}
                  padding="p-5"
                  className="h-full flex flex-col justify-between gap-3.5 group-hover:border-accent-primary/55"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-accent-tint text-accent-text flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-bold text-text-muted">
                        0{idx + 1}
                      </span>
                    </div>
                    <span className="w-7 h-7 rounded-full border border-border-subtle flex items-center justify-center text-text-muted group-hover:border-accent-primary group-hover:text-accent-text transition-colors">
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-display text-[15px] font-bold text-text-primary leading-snug">
                      {feature.label}
                    </h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Skill Development 3-Stage Stepper Band (Reference 2 & 3 Inspired) */}
      <section aria-label="Skill development pipeline">
        <Card className="p-6 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="font-display text-lg font-extrabold text-text-primary">
                  Skill Development Pathway
                </h2>
                <Badge tone="accent">
                  {selectedCareer?.title || STUDENT_PROFILE.targetRole}
                </Badge>
              </div>
              <p className="text-xs text-text-secondary mt-1">
                Connected 3-stage progression from career discovery to your personalized roadmap.
              </p>
            </div>
            <Button to="/roadmap" variant="secondary" size="sm">
              <span>Open Roadmap</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {skillPipelineCards.map((stage, idx) => {
              const feature = SKILL_FEATURES[idx];
              const Icon = feature?.icon;
              return (
                <Link key={stage.step} to={stage.to} className="group block h-full">
                  <div className="h-full p-4 rounded-2xl bg-surface-subtle border border-border-subtle group-hover:border-accent-primary/50 transition-all flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-full bg-accent-primary text-white font-mono text-xs font-bold flex items-center justify-center">
                          {stage.step}
                        </span>
                        <span className="text-xs font-bold text-accent-text">
                          {stage.label}
                        </span>
                      </div>
                      {Icon ? (
                        <Icon
                          className="w-4 h-4 text-text-muted group-hover:text-accent-text transition-colors"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-bold text-text-primary">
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

      {/* 5. Module 3: Student Well-being & Mental Wellness */}
      <section aria-label="Student well-being and mental wellness">
        <Card className="p-6 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="font-display text-lg font-extrabold text-text-primary">
                  Student Well-being &amp; Mental Wellness
                </h2>
                <Badge tone="success">Sustainable Focus</Badge>
              </div>
              <p className="text-xs text-text-secondary mt-1">
                Balance academic momentum with mental clarity, peer co-study, and calm recovery breaks.
              </p>
            </div>
            <Button to="/stress-relief" variant="secondary" size="sm">
              <span>Take Calm Break</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {wellbeingCards.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} className="group block h-full">
                  <div className="h-full p-4 rounded-2xl bg-surface-subtle border border-border-subtle group-hover:border-accent-primary/50 transition-all flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-accent-tint text-accent-tint-text text-[11px] font-bold">
                        {item.tag}
                      </span>
                      {Icon ? (
                        <Icon
                          className="w-4 h-4 text-text-muted group-hover:text-accent-text transition-colors"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-bold text-text-primary">
                        {item.title}
                      </span>
                      <span className="text-xs font-medium text-accent-text">
                        {item.meta}
                      </span>
                      <span className="text-xs text-text-secondary leading-relaxed">
                        {item.description}
                      </span>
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
