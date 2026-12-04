import { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Clock,
  Map as MapIcon,
  ShieldCheck,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  PageHeader,
  ProgressBar,
  ProgressRing,
} from '../../components/ui';
import { useLearning } from '../../context/LearningContext';
import { findRouteMeta } from '../../data/navigation';

export function PersonalizedRoadmapPage() {
  const routeMeta = findRouteMeta('/roadmap');
  const {
    selectedCareer,
    skillGapAnalysis,
    personalizedRoadmap,
    roadmapProgress,
    completedTaskIds,
    toggleRoadmapTask,
    toggleRoadmapPhase,
  } = useLearning();

  const [selectedPhaseFilter, setSelectedPhaseFilter] = useState('all');

  if (!selectedCareer || !skillGapAnalysis || !personalizedRoadmap) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader
          section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
          title={routeMeta.label}
          description={routeMeta.description}
        />
        <EmptyState
          icon={MapIcon}
          title="Select a career to build your roadmap"
          description="Choose a target role in AI Career Recommendation and inspect your Skill Gap Analysis to generate a personalized learning path."
          action={
            <Button to="/careers" variant="primary" size="sm">
              Go to Career Recommendation
            </Button>
          }
        />
      </div>
    );
  }

  const visiblePhases =
    selectedPhaseFilter === 'all'
      ? personalizedRoadmap.phases
      : personalizedRoadmap.phases.filter((p) => p.id === selectedPhaseFilter);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
        actions={
          <div className="flex items-center gap-2">
            <Button to="/skill-gaps" variant="secondary" size="sm">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Skill Gaps</span>
            </Button>
            <Button to="/careers" variant="outline" size="sm">
              <span>Change Career</span>
            </Button>
          </div>
        }
      />

      {/* Roadmap Summary Hero Card */}
      <Card variant="tint" className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge tone="accent">{selectedCareer.title}</Badge>
            <Badge tone="neutral">
              <Clock className="w-3 h-3" aria-hidden="true" />
              {personalizedRoadmap.totalWeeks} Weeks Estimated
            </Badge>
            <Badge tone="neutral">
              {personalizedRoadmap.phases.length} Phases
            </Badge>
          </div>

          <h2 className="font-display text-xl font-bold text-text-primary">
            Your Skill-Gap-Driven Learning Path
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            Built from your <strong className="text-text-primary">{skillGapAnalysis.readinessScore}%</strong> role readiness assessment.
            This roadmap skips{' '}
            <strong className="text-text-primary">
              {personalizedRoadmap.exemptSkills.length} already-mastered skill(s)
            </strong>{' '}
            and focuses directly on closing your{' '}
            <strong className="text-text-primary">
              {personalizedRoadmap.gapCount} missing or partial skill gap(s)
            </strong>{' '}
            in prerequisite order.
          </p>
        </div>

        <div className="flex items-center gap-5 shrink-0 p-4 rounded-2xl bg-surface border border-border-subtle shadow-xs">
          <ProgressRing
            value={roadmapProgress.percentage}
            size={68}
            strokeWidth={6}
            tone={roadmapProgress.percentage === 100 ? 'success' : 'accent'}
          />
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Overall Progress
            </span>
            <span className="font-display text-lg font-bold text-text-primary tabular-nums">
              {roadmapProgress.completedCount} / {roadmapProgress.totalCount} Tasks
            </span>
            <span className="text-xs text-text-secondary">
              {roadmapProgress.percentage === 100
                ? 'All milestones completed'
                : 'Check off tasks below'}
            </span>
          </div>
        </div>
      </Card>

      {/* Already Mastered Skills (Exempt from redundant study) */}
      {personalizedRoadmap.exemptSkills.length > 0 ? (
        <Card variant="tint" padding="p-4" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-2.5">
            <ShieldCheck
              className="w-4 h-4 text-status-success shrink-0 mt-0.5 sm:mt-0"
              aria-hidden="true"
            />
            <span className="text-xs text-text-secondary">
              <strong className="text-text-primary">
                Already Proficient (Skipped from introductory phases):{' '}
              </strong>
              {personalizedRoadmap.exemptSkills
                .map((s) => `${s.name} (${s.currentLevel}%)`)
                .join(', ')}
            </span>
          </div>
        </Card>
      ) : null}

      {/* Phase Navigation Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedPhaseFilter('all')}
          className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
            selectedPhaseFilter === 'all'
              ? 'iq-card-gradient text-white border-transparent shadow-xs'
              : 'bg-surface border-border-subtle text-text-secondary hover:text-text-primary'
          }`}
        >
          All Phases ({personalizedRoadmap.phases.length})
        </button>

        {personalizedRoadmap.phases.map((phase) => {
          const isSelected = selectedPhaseFilter === phase.id;
          const doneCount = phase.tasks.filter((t) => completedTaskIds[t.id]).length;
          return (
            <button
              key={phase.id}
              type="button"
              onClick={() => setSelectedPhaseFilter(phase.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer tabular-nums ${
                isSelected
                  ? 'iq-card-gradient text-white border-transparent shadow-xs'
                  : 'bg-surface border-border-subtle text-text-secondary hover:text-text-primary'
              }`}
            >
              Phase {phase.phaseNumber} ({doneCount}/{phase.tasks.length})
            </button>
          );
        })}
      </div>

      {/* Learning Phases Timeline */}
      <div className="flex flex-col gap-5">
        {visiblePhases.map((phase) => {
          const taskIds = phase.tasks.map((t) => t.id);
          const completedInPhase = taskIds.filter((id) => completedTaskIds[id]).length;
          const totalInPhase = taskIds.length;
          const phasePct =
            totalInPhase > 0
              ? Math.round((completedInPhase / totalInPhase) * 100)
              : 0;
          const phaseStatus =
            completedInPhase === totalInPhase && totalInPhase > 0
              ? 'Completed'
              : completedInPhase > 0
                ? 'In Progress'
                : 'Not Started';

          const statusTone =
            phaseStatus === 'Completed'
              ? 'success'
              : phaseStatus === 'In Progress'
                ? 'accent'
                : 'neutral';

          return (
            <Card
              key={phase.id}
              variant={phaseStatus === 'In Progress' ? 'tint' : 'default'}
              className={`p-5 sm:p-6 flex flex-col gap-5 ${
                phaseStatus === 'In Progress'
                  ? 'border-accent-primary/50'
                  : phaseStatus === 'Completed'
                    ? 'border-status-success/45'
                    : ''
              }`}
            >
              {/* Phase Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border-subtle">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                      phaseStatus === 'Completed'
                        ? 'bg-status-success text-white'
                        : phaseStatus === 'In Progress'
                          ? 'iq-card-gradient text-white shadow-xs'
                          : 'bg-accent-tint text-accent-tint-text border border-accent-primary/25'
                    }`}
                  >
                    {String(phase.phaseNumber).padStart(2, '0')}
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-semibold uppercase tracking-wider text-accent-text">
                        Phase {phase.phaseNumber} • {phase.durationWeeks} Weeks
                      </span>
                      <Badge tone={statusTone}>{phaseStatus}</Badge>
                      {phase.isCapstone ? <Badge tone="accent">Capstone</Badge> : null}
                    </div>
                    <h3 className="font-display text-lg font-bold text-text-primary">
                      {phase.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="w-32">
                    <ProgressBar
                      value={phasePct}
                      tone={phaseStatus === 'Completed' ? 'success' : 'accent'}
                      valueLabel={`${completedInPhase}/${totalInPhase}`}
                      height="h-1.5"
                    />
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      toggleRoadmapPhase(
                        taskIds,
                        phaseStatus !== 'Completed'
                      )
                    }
                  >
                    {phaseStatus === 'Completed'
                      ? 'Reopen Phase'
                      : 'Complete Phase'}
                  </Button>
                </div>
              </div>

              {/* Skills Targeted + Objectives + Expected Outcome */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-5 flex flex-col gap-3">
                  {phase.skills.length > 0 ? (
                    <div className="flex flex-col gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                        Skills &amp; Gaps Targeted
                      </span>
                      <div className="flex flex-col gap-2">
                        {phase.skills.map((skill) => (
                          <div
                            key={skill.name}
                            className="p-3 rounded-xl bg-surface-subtle border border-border-subtle flex items-center justify-between gap-2"
                          >
                            <span className="text-xs font-semibold text-text-primary">
                              {skill.name}
                            </span>
                            <Badge
                              tone={
                                skill.status === 'Missing' ? 'danger' : 'warning'
                              }
                            >
                              {skill.currentLevel}% → {skill.requiredLevel}%
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  <div className="p-3.5 rounded-xl bg-surface-subtle border border-border-subtle flex flex-col gap-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                      Expected Outcome
                    </span>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {phase.expectedOutcome}
                    </p>
                  </div>
                </div>

                {/* Objectives & Interactive Tasks */}
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                      Learning Objectives
                    </span>
                    <ul className="list-disc pl-5 flex flex-col gap-1 text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {phase.objectives.map((obj, idx) => (
                        <li key={idx}>{obj}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                      Actionable Milestones
                    </span>
                    <div className="flex flex-col gap-2">
                      {phase.tasks.map((task) => {
                        const checked = Boolean(completedTaskIds[task.id]);
                        return (
                          <div
                            key={task.id}
                            className={`p-3 rounded-xl border transition-colors flex flex-wrap items-center justify-between gap-3 ${
                              checked
                                ? 'bg-status-success-bg/50 border-status-success/30'
                                : 'bg-surface-subtle border-border-subtle'
                            }`}
                          >
                            <label className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-[200px]">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleRoadmapTask(task.id)}
                                className="sr-only"
                              />
                              {checked ? (
                                <CheckCircle2
                                  className="w-4 h-4 text-status-success shrink-0"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Circle
                                  className="w-4 h-4 text-text-muted shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                              <span
                                className={`text-xs sm:text-sm ${
                                  checked
                                    ? 'line-through text-text-muted'
                                    : 'text-text-primary font-medium'
                                }`}
                              >
                                {task.label}
                              </span>
                            </label>

                            <Button
                              to={task.linkedRoute}
                              variant="outline"
                              size="sm"
                              className="shrink-0"
                            >
                              <span>{task.linkedLabel}</span>
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
