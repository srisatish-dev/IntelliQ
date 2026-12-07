import { useEffect, useMemo, useState } from 'react';
import { Play, Pause, Square, RotateCcw, Sparkles, Wind } from 'lucide-react';
import { Badge, Button, Card, ProgressRing } from '../ui';
import { BREATHING_EXERCISES } from '../../data/wellbeingData';
import { formatSecondsClock } from '../../services/wellbeingService';

const BREATHING_DURATIONS = [
  { label: '1 min', seconds: 60 },
  { label: '2 min', seconds: 120 },
  { label: '3 min', seconds: 180 },
  { label: '5 min', seconds: 300 },
];

/**
 * Computes the active breathing phase and seconds remaining within the current cycle.
 */
function resolvePhaseAtSecond(phases, elapsedSeconds) {
  const cycleLength = phases.reduce((sum, p) => sum + p.seconds, 0);
  const pos = elapsedSeconds % cycleLength;
  let running = 0;

  for (let i = 0; i < phases.length; i += 1) {
    const phase = phases[i];
    if (pos < running + phase.seconds) {
      return {
        phaseIndex: i,
        phase,
        secondsLeftInPhase: running + phase.seconds - pos,
        cyclesCompleted: Math.floor(elapsedSeconds / cycleLength),
      };
    }
    running += phase.seconds;
  }

  return {
    phaseIndex: 0,
    phase: phases[0],
    secondsLeftInPhase: phases[0].seconds,
    cyclesCompleted: 0,
  };
}

/**
 * Interactive guided breathing player with animated circle, phase guidance, and timer controls.
 */
export function BreathingStudio({ onCompleteBreathing }) {
  const [selectedPatternId, setSelectedPatternId] = useState(
    BREATHING_EXERCISES[0].id
  );
  const [durationSeconds, setDurationSeconds] = useState(120);
  const [status, setStatus] = useState('idle'); // idle | running | paused | completed
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const selectedExercise = useMemo(
    () =>
      BREATHING_EXERCISES.find((ex) => ex.id === selectedPatternId) ||
      BREATHING_EXERCISES[0],
    [selectedPatternId]
  );

  useEffect(() => {
    if (status !== 'running') return undefined;

    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (next >= durationSeconds) {
          setStatus('completed');
          onCompleteBreathing?.(Math.max(1, Math.round(durationSeconds / 60)));
          return durationSeconds;
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [status, durationSeconds, onCompleteBreathing]);

  const phaseState = useMemo(
    () => resolvePhaseAtSecond(selectedExercise.phases, elapsedSeconds),
    [selectedExercise.phases, elapsedSeconds]
  );

  const secondsRemaining = Math.max(0, durationSeconds - elapsedSeconds);
  const sessionProgressPct =
    durationSeconds > 0
      ? Math.min(100, Math.round((elapsedSeconds / durationSeconds) * 100))
      : 0;

  // Determine calm circle scale from breathing phase
  let orbScale = 'scale-100';
  if (status === 'running') {
    if (phaseState.phase.label === 'Inhale') {
      orbScale = 'scale-[1.22]';
    } else if (phaseState.phase.label === 'Hold') {
      orbScale =
        phaseState.phaseIndex === 1 ? 'scale-[1.22]' : 'scale-[0.86]';
    } else if (phaseState.phase.label === 'Exhale') {
      orbScale = 'scale-[0.86]';
    }
  }

  const handleSelectPattern = (patternId) => {
    if (status === 'running') return;
    setSelectedPatternId(patternId);
    setElapsedSeconds(0);
    setStatus('idle');
  };

  const handleSelectDuration = (secs) => {
    if (status === 'running') return;
    setDurationSeconds(secs);
    setElapsedSeconds(0);
    setStatus('idle');
  };

  const handleStop = () => {
    setStatus('idle');
    setElapsedSeconds(0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* Left: Pattern & Duration Picker (5 cols) */}
      <Card className="lg:col-span-5 flex flex-col justify-between gap-5">
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="font-display text-base font-bold text-text-primary">
              Choose Breathing Rhythm
            </h2>
            <p className="text-xs text-text-secondary mt-0.5">
              Select a gentle pacing guide and session length before starting.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {BREATHING_EXERCISES.map((exercise) => {
              const isSelected = exercise.id === selectedExercise.id;
              return (
                <button
                  key={exercise.id}
                  type="button"
                  disabled={status === 'running'}
                  onClick={() => handleSelectPattern(exercise.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer disabled:opacity-70 ${
                    isSelected
                      ? 'iq-pastel-surface border-accent-primary shadow-xs'
                      : 'bg-surface-subtle/60 border-border-subtle hover:border-border-strong'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-text-primary">
                      {exercise.name}
                    </span>
                    <Badge tone={isSelected ? 'accent' : 'neutral'} className="whitespace-nowrap shrink-0">
                      {exercise.tag}
                    </Badge>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed mt-1.5">
                    {exercise.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2.5 pt-3 border-t border-border-subtle">
          <span className="text-xs font-semibold text-text-secondary">
            Session Duration
          </span>
          <div className="grid grid-cols-4 gap-2">
            {BREATHING_DURATIONS.map((opt) => (
              <button
                key={opt.seconds}
                type="button"
                disabled={status === 'running'}
                onClick={() => handleSelectDuration(opt.seconds)}
                className={`py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-60 ${
                  durationSeconds === opt.seconds
                    ? 'bg-accent-primary text-white border-accent-primary'
                    : 'bg-surface-subtle border-border-subtle text-text-secondary hover:text-text-primary'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Right: Animated Guided Breathing Visualizer (7 cols) */}
      <Card
        variant="tint"
        className="lg:col-span-7 flex flex-col justify-between gap-6 p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl iq-card-gradient text-white flex items-center justify-center shrink-0">
              <Wind className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-text-primary">
                {selectedExercise.name}
              </h3>
              <p className="text-xs text-text-secondary">
                Cycle {phaseState.cyclesCompleted + 1} •{' '}
                {status === 'running'
                  ? 'Follow the expanding circle'
                  : status === 'paused'
                    ? 'Paused — resume whenever ready'
                    : status === 'completed'
                      ? 'Completed break'
                      : 'Press Start to begin guided breath'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ProgressRing
              value={sessionProgressPct}
              size={44}
              strokeWidth={4}
              tone={status === 'completed' ? 'success' : 'accent'}
            />
            <span
              aria-label="Breathing session timer"
              className="font-display text-xl font-extrabold text-text-primary tabular-nums"
            >
              {formatSecondsClock(secondsRemaining)}
            </span>
          </div>
        </div>

        {/* Visual Animated Breathing Orb */}
        <div className="flex flex-col items-center justify-center py-8 gap-5">
          <div className="relative w-52 h-52 flex items-center justify-center">
            {/* Soft outer atmospheric halo */}
            <div
              className={`absolute inset-2 rounded-full bg-accent-primary/15 blur-xl transition-transform duration-[1600ms] ease-in-out ${orbScale}`}
              aria-hidden="true"
            />
            {/* Concentric ring */}
            <div
              className={`absolute inset-4 rounded-full border-2 border-accent-primary/35 transition-transform duration-[1600ms] ease-in-out ${orbScale}`}
              aria-hidden="true"
            />
            {/* Primary animated orb */}
            <div
              className={`relative w-36 h-36 rounded-full iq-card-gradient text-white shadow-elevated flex flex-col items-center justify-center text-center px-3 transition-transform duration-[1600ms] ease-in-out ${orbScale}`}
            >
              {status === 'completed' ? (
                <>
                  <Sparkles className="w-6 h-6 text-white mb-1" aria-hidden="true" />
                  <span className="font-display text-sm font-bold">Complete</span>
                </>
              ) : (
                <>
                  <span
                    aria-live="polite"
                    className="font-display text-xl font-extrabold tracking-tight"
                  >
                    {status === 'idle' ? 'Ready' : phaseState.phase.label}
                  </span>
                  <span className="font-mono text-xs text-white/85 tabular-nums mt-0.5">
                    {status === 'idle'
                      ? `${selectedExercise.phases[0].seconds}s start`
                      : `${phaseState.secondsLeftInPhase}s`}
                  </span>
                </>
              )}
            </div>
          </div>

          <p className="text-sm font-medium text-text-primary text-center max-w-md min-h-[20px]">
            {status === 'completed'
              ? 'Great pause — notice the slower pace before returning to your study tasks.'
              : status === 'idle'
                ? 'Relax your shoulders, rest your hands comfortably, and follow the circle cue.'
                : phaseState.phase.cue}
          </p>
        </div>

        {/* Phase Indicator Pills + Controls */}
        <div className="flex flex-col gap-4 pt-3 border-t border-border-subtle">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {selectedExercise.phases.map((p, idx) => {
              const isCurrent =
                status === 'running' && idx === phaseState.phaseIndex;
              return (
                <span
                  key={`${p.label}-${idx}`}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                    isCurrent
                      ? 'bg-accent-primary text-white border-accent-primary'
                      : 'bg-surface border-border-subtle text-text-secondary'
                  }`}
                >
                  {p.label} {p.seconds}s
                </span>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {status === 'idle' || status === 'completed' ? (
              <Button
                id="breathing-start-btn"
                variant="primary"
                onClick={() => {
                  setElapsedSeconds(0);
                  setStatus('running');
                }}
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>{status === 'completed' ? 'Practice Again' : 'Start Exercise'}</span>
              </Button>
            ) : status === 'running' ? (
              <Button
                id="breathing-pause-btn"
                variant="secondary"
                onClick={() => setStatus('paused')}
              >
                <Pause className="w-4 h-4" aria-hidden="true" />
                <span>Pause</span>
              </Button>
            ) : (
              <Button
                id="breathing-resume-btn"
                variant="primary"
                onClick={() => setStatus('running')}
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </Button>
            )}

            {status === 'running' || status === 'paused' ? (
              <Button
                id="breathing-stop-btn"
                variant="outline"
                onClick={handleStop}
              >
                <Square className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Stop</span>
              </Button>
            ) : null}

            {status === 'completed' ? (
              <Button variant="ghost" onClick={handleStop}>
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </Button>
            ) : null}
          </div>
        </div>
      </Card>
    </div>
  );
}
