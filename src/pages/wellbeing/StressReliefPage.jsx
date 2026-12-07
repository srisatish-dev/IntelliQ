import { useEffect, useMemo, useState } from 'react';
import {
  Wind,
  Sparkles,
  Heart,
  Clock,
  CheckCircle2,
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  Inbox,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  MetricCard,
  PageHeader,
  ProgressRing,
  Tabs,
} from '../../components/ui';
import { BreathingStudio } from '../../components/wellbeing/BreathingStudio';
import { useWellbeing } from '../../context/WellbeingContext';
import { findRouteMeta } from '../../data/navigation';
import {
  MEDITATION_SESSIONS,
  RELAXATION_ACTIVITIES,
} from '../../data/wellbeingData';
import {
  filterMeditationSessions,
  formatSecondsClock,
} from '../../services/wellbeingService';

const MEDITATION_PURPOSES = [
  'All',
  'Quick Reset',
  'Focus Transition',
  'Pre-Exam Calm',
  'Unwind',
];

export function StressReliefPage() {
  const routeMeta = findRouteMeta('/stress-relief');
  const {
    wellnessStats,
    recordBreathingCompletion,
    recordMeditationCompletion,
    toggleRelaxationActivityComplete,
  } = useWellbeing();

  const [activeTab, setActiveTab] = useState('breathing'); // breathing | meditation | relaxation

  // Mindfulness & Meditation player state
  const [purposeFilter, setPurposeFilter] = useState('All');
  const [selectedMeditationId, setSelectedMeditationId] = useState(
    MEDITATION_SESSIONS[0].id
  );
  const [medStatus, setMedStatus] = useState('idle'); // idle | running | paused | completed
  const [medSecondsLeft, setMedSecondsLeft] = useState(
    MEDITATION_SESSIONS[0].durationSeconds
  );
  const [medStepIndex, setMedStepIndex] = useState(0);

  const visibleMeditations = useMemo(
    () => filterMeditationSessions(purposeFilter),
    [purposeFilter]
  );

  const activeMeditation = useMemo(
    () =>
      MEDITATION_SESSIONS.find((m) => m.id === selectedMeditationId) ||
      MEDITATION_SESSIONS[0],
    [selectedMeditationId]
  );

  useEffect(() => {
    if (medStatus !== 'running') return undefined;

    const timer = window.setInterval(() => {
      setMedSecondsLeft((prev) => {
        if (prev <= 1) {
          setMedStatus('completed');
          recordMeditationCompletion(
            Math.max(1, Math.round(activeMeditation.durationSeconds / 60))
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [medStatus, activeMeditation.durationSeconds, recordMeditationCompletion]);

  const handleSelectMeditation = (session) => {
    setSelectedMeditationId(session.id);
    setMedSecondsLeft(session.durationSeconds);
    setMedStepIndex(0);
    setMedStatus('idle');
  };

  const handleCompleteMeditationNow = () => {
    if (medStatus === 'completed') return;
    setMedStatus('completed');
    setMedSecondsLeft(0);
    recordMeditationCompletion(
      Math.max(1, Math.round(activeMeditation.durationSeconds / 60))
    );
  };

  const medProgressPct =
    activeMeditation.durationSeconds > 0
      ? Math.min(
          100,
          Math.round(
            ((activeMeditation.durationSeconds - medSecondsLeft) /
              activeMeditation.durationSeconds) *
              100
          )
        )
      : 0;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
        actions={
          <Button to="/mind-dump" variant="secondary" size="sm">
            <Inbox className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Unload Mind Dump</span>
          </Button>
        }
      />

      {/* Non-Clinical Everyday Study Wellness Notice */}
      <div className="px-4 py-2.5 rounded-2xl bg-surface-subtle border border-border-subtle flex flex-wrap items-center justify-between gap-2 text-xs text-text-secondary">
        <span>
          Gentle study-break exercises designed to support everyday calm and focus—intended for relaxation, not medical treatment or diagnosis.
        </span>
        <Badge tone="neutral">Self-Care Break Space</Badge>
      </div>

      {/* Wellness Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          label="Breathing Sessions"
          value={`${wellnessStats.breathingSessions}`}
          badge="Guided Pacing"
          badgeTone="accent"
          icon={Wind}
          caption="Box breathing & calm exhale resets completed"
        />
        <MetricCard
          label="Mindfulness Breaks"
          value={`${wellnessStats.meditationsCompleted}`}
          badge="Mindful Focus"
          badgeTone="success"
          icon={Sparkles}
          caption="Short meditation sessions finished"
        />
        <MetricCard
          label="Relaxation Activities"
          value={`${wellnessStats.completedRelaxationIds.length}/${RELAXATION_ACTIVITIES.length}`}
          badge="Active Breaks"
          badgeTone="neutral"
          icon={Heart}
          caption="Grounding, stretch & eye-rest routines"
        />
        <MetricCard
          label="Total Calm Minutes"
          value={`${wellnessStats.totalMindfulMinutes}m`}
          badge="Recharged"
          badgeTone="success"
          icon={Clock}
          caption="Time invested in sustainable study pacing"
        />
      </div>

      {/* Section Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs
          items={[
            { id: 'breathing', label: 'Guided Breathing' },
            { id: 'meditation', label: 'Mindfulness & Meditation' },
            { id: 'relaxation', label: 'Relaxation Activities' },
          ]}
          activeId={activeTab}
          onChange={setActiveTab}
        />
      </div>

      {/* TAB 1: Guided Breathing */}
      {activeTab === 'breathing' ? (
        <BreathingStudio onCompleteBreathing={recordBreathingCompletion} />
      ) : null}

      {/* TAB 2: Mindfulness & Meditation */}
      {activeTab === 'meditation' ? (
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            {MEDITATION_PURPOSES.map((purpose) => (
              <button
                key={purpose}
                type="button"
                onClick={() => setPurposeFilter(purpose)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  purposeFilter === purpose
                    ? 'bg-accent-primary text-white border-accent-primary'
                    : 'bg-surface border-border-subtle text-text-secondary hover:text-text-primary'
                }`}
              >
                {purpose}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Session List (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {visibleMeditations.map((session) => {
                const isSelected = session.id === activeMeditation.id;
                return (
                  <button
                    key={session.id}
                    type="button"
                    onClick={() => handleSelectMeditation(session)}
                    className={`w-full text-left p-4 rounded-3xl border transition-all cursor-pointer flex flex-col gap-2 ${
                      isSelected
                        ? 'iq-card-gradient text-white border-transparent shadow-card'
                        : 'bg-surface border-border-subtle hover:border-border-strong'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-accent-tint text-accent-tint-text'
                        }`}
                      >
                        {session.purpose}
                      </span>
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          isSelected ? 'text-white/85' : 'text-text-muted'
                        }`}
                      >
                        {session.durationLabel}
                      </span>
                    </div>
                    <h3
                      className={`font-display text-sm font-bold ${
                        isSelected ? 'text-white' : 'text-text-primary'
                      }`}
                    >
                      {session.title}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        isSelected ? 'text-white/85' : 'text-text-secondary'
                      }`}
                    >
                      {session.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Guided Player (7 cols) */}
            <Card variant="tint" className="lg:col-span-7 flex flex-col justify-between gap-5 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-border-subtle">
                <div className="flex flex-col gap-1.5 max-w-lg">
                  <div className="flex items-center gap-2">
                    <Badge tone="accent">{activeMeditation.purpose}</Badge>
                    <Badge tone="neutral">{activeMeditation.durationLabel}</Badge>
                    {medStatus === 'completed' ? (
                      <Badge tone="success">Completed</Badge>
                    ) : null}
                  </div>
                  <h2 className="font-display text-xl font-bold text-text-primary">
                    {activeMeditation.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {activeMeditation.summary}
                  </p>
                </div>

                <div className="flex items-center gap-3 px-3.5 py-2 rounded-2xl bg-surface border border-border-subtle">
                  <ProgressRing
                    value={medProgressPct}
                    size={46}
                    strokeWidth={4.5}
                    tone={medStatus === 'completed' ? 'success' : 'accent'}
                  />
                  <span
                    aria-label="Meditation session timer"
                    className="font-display text-xl font-extrabold text-text-primary tabular-nums"
                  >
                    {formatSecondsClock(medSecondsLeft)}
                  </span>
                </div>
              </div>

              {/* Guided Steps */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent-text">
                    Guided Steps
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setMedStepIndex(
                        (prev) => (prev + 1) % activeMeditation.steps.length
                      )
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent-text hover:underline cursor-pointer"
                  >
                    <span>Next Cue</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <ol className="flex flex-col gap-2.5">
                  {activeMeditation.steps.map((stepText, idx) => {
                    const isCurrent = idx === medStepIndex;
                    return (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => setMedStepIndex(idx)}
                          className={`w-full text-left p-3.5 rounded-2xl border flex items-start gap-3 transition-all cursor-pointer ${
                            isCurrent
                              ? 'bg-surface border-accent-primary shadow-xs'
                              : 'bg-surface/60 border-border-subtle hover:border-border-strong'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-full text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                              isCurrent
                                ? 'bg-accent-primary text-white'
                                : 'bg-accent-tint text-accent-tint-text'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span className="text-xs sm:text-sm text-text-primary leading-relaxed">
                            {stepText}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border-subtle">
                <div className="flex items-center gap-2">
                  {medStatus === 'idle' || medStatus === 'completed' ? (
                    <Button
                      id="meditation-start-btn"
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setMedSecondsLeft(activeMeditation.durationSeconds);
                        setMedStatus('running');
                      }}
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {medStatus === 'completed' ? 'Replay Session' : 'Start Session'}
                      </span>
                    </Button>
                  ) : medStatus === 'running' ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setMedStatus('paused')}
                    >
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setMedStatus('running')}
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Resume</span>
                    </Button>
                  )}

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setMedStatus('idle');
                      setMedSecondsLeft(activeMeditation.durationSeconds);
                      setMedStepIndex(0);
                    }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </Button>
                </div>

                <Button
                  id="meditation-complete-btn"
                  variant="secondary"
                  size="sm"
                  disabled={medStatus === 'completed'}
                  onClick={handleCompleteMeditationNow}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {medStatus === 'completed' ? 'Logged Complete' : 'Mark Complete'}
                  </span>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      ) : null}

      {/* TAB 3: Short Relaxation Activities */}
      {activeTab === 'relaxation' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {RELAXATION_ACTIVITIES.map((activity) => {
            const isCompleted = wellnessStats.completedRelaxationIds.includes(
              activity.id
            );

            return (
              <Card
                key={activity.id}
                variant={isCompleted ? 'tint' : 'default'}
                className={`flex flex-col justify-between gap-4 ${
                  isCompleted ? 'border-status-success/45' : ''
                }`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge tone="accent">{activity.category}</Badge>
                      <Badge tone="neutral">{activity.durationLabel}</Badge>
                    </div>
                    {isCompleted ? (
                      <Badge tone="success">Completed</Badge>
                    ) : null}
                  </div>

                  <div>
                    <h3 className="font-display text-base font-bold text-text-primary">
                      {activity.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mt-1">
                      {activity.description}
                    </p>
                  </div>

                  <ol className="flex flex-col gap-2 pt-1">
                    {activity.steps.map((step, idx) => (
                      <li
                        key={idx}
                        className="p-2.5 rounded-xl bg-surface-subtle border border-border-subtle flex items-start gap-2.5 text-xs text-text-secondary leading-relaxed"
                      >
                        <span className="font-mono font-bold text-accent-text shrink-0">
                          {idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex items-center justify-end pt-3 border-t border-border-subtle">
                  <Button
                    type="button"
                    variant={isCompleted ? 'outline' : 'primary'}
                    size="sm"
                    onClick={() =>
                      toggleRelaxationActivityComplete(
                        activity.id,
                        parseInt(activity.durationLabel, 10) || 2
                      )
                    }
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {isCompleted ? 'Completed ✓ (Undo)' : 'Complete Activity'}
                    </span>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
