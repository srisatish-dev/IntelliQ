import {
  Target,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ArrowLeft,
  ArrowRight,
  Milestone,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  MetricCard,
  PageHeader,
  ProgressBar,
  ProgressRing,
} from '../../components/ui';
import { useLearning } from '../../context/LearningContext';
import { findRouteMeta } from '../../data/navigation';

const SKILL_STATUS_TONE = {
  Matching: 'success',
  Partial: 'warning',
  Missing: 'danger',
};

const SKILL_BAR_TONE = {
  Matching: 'success',
  Partial: 'warning',
  Missing: 'danger',
};

export function SkillGapAnalysisPage() {
  const routeMeta = findRouteMeta('/skill-gaps');
  const {
    selectedCareer,
    skillGapAnalysis,
    updateSkillProficiency,
  } = useLearning();

  if (!selectedCareer || !skillGapAnalysis) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader
          section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
          title={routeMeta.label}
          description={routeMeta.description}
        />
        <EmptyState
          icon={Target}
          title="No career selected for comparison"
          description="Choose a recommended career in AI Career Recommendation first so we can benchmark your skills against its requirements."
          action={
            <Button to="/careers" variant="primary" size="sm">
              Choose a Career
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
        actions={
          <Button to="/careers" variant="secondary" size="sm">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Change Career</span>
          </Button>
        }
      />

      {/* Selected Career Context Banner */}
      <Card variant="tint" className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge tone="accent">Selected Career</Badge>
            <Badge tone="success">Saved for Personalized Roadmap</Badge>
          </div>
          <h2 className="font-display text-xl font-bold text-text-primary">
            {selectedCareer.title} — Skill Benchmark
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed max-w-2xl">
            {skillGapAnalysis.gapSummary}
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0 px-4 py-3 rounded-2xl bg-surface border border-border-subtle shadow-xs">
          <ProgressRing
            value={skillGapAnalysis.readinessScore}
            size={64}
            strokeWidth={6}
            tone={skillGapAnalysis.readinessScore >= 75 ? 'success' : 'accent'}
          />
          <div>
            <span className="font-display text-sm font-bold text-text-primary block">
              Role Readiness
            </span>
            <p className="text-xs text-text-muted">Target alignment</p>
          </div>
        </div>
      </Card>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          label="Role Readiness"
          value={`${skillGapAnalysis.readinessScore}%`}
          ringValue={skillGapAnalysis.readinessScore}
          ringTone={skillGapAnalysis.readinessScore >= 75 ? 'success' : 'accent'}
          icon={Target}
          caption={`Against ${selectedCareer.title} benchmarks`}
        />
        <MetricCard
          label="Matching Requirements"
          value={`${skillGapAnalysis.matchingSkills.length}`}
          badge="Ready"
          badgeTone="success"
          icon={CheckCircle2}
          caption="Meets or exceeds target proficiency"
        />
        <MetricCard
          label="Partially Developed"
          value={`${skillGapAnalysis.partialSkills.length}`}
          badge="Upskill"
          badgeTone="warning"
          icon={AlertTriangle}
          caption="40%+ foundation, below target level"
        />
        <MetricCard
          label="Missing Skills"
          value={`${skillGapAnalysis.missingSkills.length}`}
          badge="Priority"
          badgeTone={skillGapAnalysis.missingSkills.length > 0 ? 'danger' : 'success'}
          icon={XCircle}
          caption="Below 40% current proficiency"
        />
      </div>

      {/* Main Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Proficiency vs Role Benchmark Bars */}
        <Card className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border-subtle">
            <div>
              <h2 className="font-display text-base font-semibold text-text-primary">
                Current Proficiency vs. Required Benchmarks
              </h2>
              <p className="text-xs text-text-secondary mt-0.5">
                Vertical tick marks show required target proficiency. Adjust sliders to simulate upskilling.
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-0.5 h-3 bg-text-primary inline-block" />
                Target
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {skillGapAnalysis.comparisons.map((item) => (
              <div
                key={item.name}
                className="p-4 rounded-2xl bg-surface-subtle/70 border border-border-subtle flex flex-col gap-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-text-primary">
                      {item.name}
                    </span>
                    <Badge tone="neutral">{item.importance}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-text-secondary tabular-nums">
                      {item.currentLevel}% / {item.requiredLevel}%
                      {item.gap > 0 ? ` (−${item.gap}% gap)` : ''}
                    </span>
                    <Badge tone={SKILL_STATUS_TONE[item.status]}>
                      {item.status}
                    </Badge>
                  </div>
                </div>

                <ProgressBar
                  value={item.currentLevel}
                  target={item.requiredLevel}
                  tone={SKILL_BAR_TONE[item.status]}
                  height="h-2.5"
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-text-muted flex-1 min-w-[200px]">
                    {item.whyImportant}
                  </span>
                  <label className="flex items-center gap-2 text-[11px] text-text-secondary shrink-0">
                    <span>Simulate:</span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      aria-label={`Simulate proficiency for ${item.name}`}
                      value={item.currentLevel}
                      onChange={(e) =>
                        updateSkillProficiency(item.name, e.target.value)
                      }
                      className="w-24 accent-accent-primary cursor-pointer"
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Right: Categorized Breakdown & Priority Order */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Buckets */}
          <Card className="flex flex-col gap-4">
            <h2 className="font-display text-base font-semibold text-text-primary pb-2 border-b border-border-subtle">
              Skill Categories
            </h2>

            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-status-success-text">
                Matching Skills ({skillGapAnalysis.matchingSkills.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {skillGapAnalysis.matchingSkills.length > 0 ? (
                  skillGapAnalysis.matchingSkills.map((s) => (
                    <Badge key={s.name} tone="success">
                      {s.name} ({s.currentLevel}%)
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-text-muted">None yet</span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-status-warning-text">
                Partially Developed ({skillGapAnalysis.partialSkills.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {skillGapAnalysis.partialSkills.length > 0 ? (
                  skillGapAnalysis.partialSkills.map((s) => (
                    <Badge key={s.name} tone="warning">
                      {s.name} (−{s.gap}%)
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-text-muted">None</span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-status-danger-text">
                Missing Skills ({skillGapAnalysis.missingSkills.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {skillGapAnalysis.missingSkills.length > 0 ? (
                  skillGapAnalysis.missingSkills.map((s) => (
                    <Badge key={s.name} tone="danger">
                      {s.name} ({s.currentLevel}%)
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-text-muted">
                    No missing skills
                  </span>
                )}
              </div>
            </div>
          </Card>

          {/* Priority Order for Development */}
          <Card className="flex flex-col gap-4">
            <h2 className="font-display text-base font-semibold text-text-primary pb-2 border-b border-border-subtle">
              Priority Order for Skill Development
            </h2>

            {skillGapAnalysis.priorityOrder.length === 0 ? (
              <p className="text-sm text-status-success-text">
                You meet every benchmark requirement for {selectedCareer.title}.
              </p>
            ) : (
              <ol className="flex flex-col gap-3">
                {skillGapAnalysis.priorityOrder.map((skill, idx) => (
                  <li
                    key={skill.name}
                    className="p-4 rounded-2xl bg-surface-subtle/70 border border-border-subtle flex items-start gap-3"
                  >
                    <span className="w-7 h-7 rounded-full iq-card-gradient text-white text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-xs sm:text-sm font-semibold text-text-primary">
                          {skill.name}
                        </span>
                        <Badge tone={SKILL_STATUS_TONE[skill.status]}>
                          {skill.status} • −{skill.gap}% gap
                        </Badge>
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {skill.whyImportant}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </Card>

          {/* Handoff State Card for Next Feature (Personalized Roadmap) */}
          <Card variant="accent" className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Milestone className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold text-accent-tint-text">
                Ready for Personalized Roadmap
              </span>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed">
              Target role <strong className="text-text-primary">{selectedCareer.title}</strong> and{' '}
              <strong className="text-text-primary">
                {skillGapAnalysis.priorityOrder.length} prioritized gap(s)
              </strong>{' '}
              are stored in your workspace context for the Personalized Roadmap stage.
            </p>
            <Button to="/roadmap" variant="secondary" size="sm" className="self-start">
              <span>View Roadmap Route</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
