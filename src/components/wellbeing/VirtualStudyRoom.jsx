import { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Pause,
  SquareCheck,
  Plus,
  Send,
  CheckCircle2,
  Circle,
  Users,
  Clock,
  Sparkles,
  LogOut,
  RotateCcw,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ProgressBar,
  ProgressRing,
  TextInput,
} from '../ui';
import { STUDENT_PROFILE } from '../../data/overviewData';
import {
  buildCompanionReply,
  formatSecondsClock,
} from '../../services/wellbeingService';

const SESSION_DURATIONS = [15, 25, 45];

const QUICK_MESSAGES = [
  'Locked in on my first goal!',
  'Halfway through — steady pace.',
  'Just finished a task!',
  'Taking a 30-second water sip.',
];

/**
 * Shared virtual co-study room for two matched students with live timer, mutual goals, and check-ins.
 */
export function VirtualStudyRoom({
  partner,
  studyFocusTitle,
  myGoals,
  partnerGoalStatus,
  sessionsCompleted,
  onAddGoal,
  onToggleMyGoal,
  onTogglePartnerGoal,
  onFinishSessionRecord,
  onLeaveRoom,
}) {
  const [durationMinutes, setDurationMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [timerStatus, setTimerStatus] = useState('idle'); // idle | running | paused | finished
  const [elapsedStudiedSeconds, setElapsedStudiedSeconds] = useState(0);

  const [newGoalText, setNewGoalText] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [feedMessages, setFeedMessages] = useState(() => [
    {
      id: 'msg-welcome',
      sender: partner.name,
      role: 'partner',
      text: `Glad we matched! I'm working on "${partner.currentGoal}". Ready whenever you hit Start.`,
      timestamp: 'Now',
    },
  ]);

  // Countdown interval when running
  useEffect(() => {
    if (timerStatus !== 'running') return undefined;

    const interval = window.setInterval(() => {
      setElapsedStudiedSeconds((prev) => prev + 1);
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerStatus('finished');
          onFinishSessionRecord?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [timerStatus, onFinishSessionRecord]);

  const totalDurationSeconds = durationMinutes * 60;
  const elapsedPct =
    totalDurationSeconds > 0
      ? Math.min(
          100,
          Math.round(
            ((totalDurationSeconds - secondsLeft) / totalDurationSeconds) * 100
          )
        )
      : 0;

  const partnerGoalsResolved = useMemo(
    () =>
      partner.partnerGoals.map((g) => ({
        ...g,
        completed:
          partnerGoalStatus[g.id] !== undefined
            ? partnerGoalStatus[g.id]
            : g.completed,
      })),
    [partner.partnerGoals, partnerGoalStatus]
  );

  const myDoneCount = myGoals.filter((g) => g.completed).length;
  const partnerDoneCount = partnerGoalsResolved.filter((g) => g.completed).length;

  const myGoalPct =
    myGoals.length > 0 ? Math.round((myDoneCount / myGoals.length) * 100) : 0;
  const partnerGoalPct =
    partnerGoalsResolved.length > 0
      ? Math.round((partnerDoneCount / partnerGoalsResolved.length) * 100)
      : 0;

  const handleSelectDuration = (mins) => {
    if (timerStatus === 'running') return;
    setDurationMinutes(mins);
    setSecondsLeft(mins * 60);
    setTimerStatus('idle');
    setElapsedStudiedSeconds(0);
  };

  const handleFinishEarly = () => {
    setTimerStatus('finished');
    onFinishSessionRecord?.();
  };

  const handleRestartSession = () => {
    setSecondsLeft(durationMinutes * 60);
    setElapsedStudiedSeconds(0);
    setTimerStatus('idle');
  };

  const handleAddGoalSubmit = (event) => {
    event.preventDefault();
    if (!newGoalText.trim()) return;
    onAddGoal(newGoalText);
    setNewGoalText('');
  };

  const postRoomMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const studentMsg = {
      id: `msg-u-${Date.now()}`,
      sender: STUDENT_PROFILE.name,
      role: 'student',
      text: trimmed,
      timestamp: 'Just now',
    };

    const replyMsg = {
      id: `msg-p-${Date.now() + 1}`,
      sender: partner.name,
      role: 'partner',
      text: buildCompanionReply({
        partnerName: partner.name,
        studentMessage: trimmed,
      }),
      timestamp: 'Just now',
    };

    setFeedMessages((prev) => [...prev, studentMsg, replyMsg]);
    setChatInput('');
  };

  const statusBadgeText =
    timerStatus === 'running'
      ? 'Co-Studying Live'
      : timerStatus === 'paused'
        ? 'Session Paused'
        : timerStatus === 'finished'
          ? 'Session Complete'
          : 'Ready in Room';

  const statusBadgeTone =
    timerStatus === 'running'
      ? 'success'
      : timerStatus === 'paused'
        ? 'warning'
        : timerStatus === 'finished'
          ? 'accent'
          : 'neutral';

  return (
    <div className="flex flex-col gap-6">
      {/* Room Header & Leave Action */}
      <Card variant="tint" className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl iq-card-gradient text-white flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-display text-lg font-bold text-text-primary">
                Virtual Co-Study Room
              </h2>
              <Badge tone={statusBadgeTone}>{statusBadgeText}</Badge>
            </div>
            <p className="text-xs text-text-secondary mt-0.5">
              Studying alongside <strong className="text-text-primary">{partner.name}</strong> •{' '}
              {partner.sessionStyle}
            </p>
          </div>
        </div>

        <Button
          id="leave-study-room-btn"
          variant="outline"
          size="sm"
          onClick={onLeaveRoom}
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Switch Partner</span>
        </Button>
      </Card>

      {/* Session Complete Summary Banner */}
      {timerStatus === 'finished' ? (
        <Card variant="gradient" padding="p-6" className="text-white flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider text-white/85">
                Co-Study Session Summary
              </span>
            </div>
            <h3 className="font-display text-xl font-extrabold text-white">
              Great accountability block with {partner.name}!
            </h3>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              You studied{' '}
              <strong>
                {elapsedStudiedSeconds >= 60
                  ? `${Math.round(elapsedStudiedSeconds / 60)} min`
                  : `${elapsedStudiedSeconds} sec`}
              </strong>{' '}
              with <strong>{myDoneCount}/{myGoals.length}</strong> personal goals and{' '}
              <strong>{partnerDoneCount}/{partnerGoalsResolved.length}</strong> partner goals ticked off. Total completed sprints: <strong>{sessionsCompleted}</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleRestartSession}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white text-[#4A3CE0] text-xs font-bold cursor-pointer hover:bg-white/90 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>New Sprint</span>
            </button>
          </div>
        </Card>
      ) : null}

      {/* Top Row: Two Participants + Shared Co-Study Timer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Participants Comparison Cards (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Student Card */}
          <Card className="flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full iq-card-gradient text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {STUDENT_PROFILE.initials}
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent-text">
                    You
                  </span>
                  <h3 className="font-display text-sm font-bold text-text-primary truncate">
                    {STUDENT_PROFILE.name}
                  </h3>
                </div>
              </div>
              <Badge tone={timerStatus === 'running' ? 'success' : 'neutral'}>
                {timerStatus === 'running' ? 'Focusing' : 'In Room'}
              </Badge>
            </div>

            <div className="p-3 rounded-2xl bg-surface-subtle border border-border-subtle flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                Current Focus
              </span>
              <p className="text-xs font-medium text-text-primary leading-relaxed">
                {studyFocusTitle}
              </p>
            </div>

            <ProgressBar
              value={myGoalPct}
              tone="accent"
              label="Goal Progress"
              valueLabel={`${myDoneCount}/${myGoals.length}`}
              height="h-2"
            />
          </Card>

          {/* Study Twin Card */}
          <Card className="flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-accent-tint border border-accent-primary/30 text-accent-tint-text text-xs font-bold flex items-center justify-center shrink-0">
                  {partner.initials}
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                    Study Companion
                  </span>
                  <h3 className="font-display text-sm font-bold text-text-primary truncate">
                    {partner.name}
                  </h3>
                </div>
              </div>
              <Badge tone="success">
                {timerStatus === 'running' ? 'Active Sync' : 'Synced'}
              </Badge>
            </div>

            <div className="p-3 rounded-2xl bg-surface-subtle border border-border-subtle flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                Partner Activity
              </span>
              <p className="text-xs font-medium text-text-primary leading-relaxed">
                {partner.currentGoal}
              </p>
            </div>

            <ProgressBar
              value={partnerGoalPct}
              tone="success"
              label="Partner Goals"
              valueLabel={`${partnerDoneCount}/${partnerGoalsResolved.length}`}
              height="h-2"
            />
          </Card>
        </div>

        {/* Shared Session Timer (5 cols) */}
        <Card className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent-text" aria-hidden="true" />
              <h3 className="font-display text-sm font-bold text-text-primary">
                Shared Session Timer
              </h3>
            </div>
            <div className="flex items-center gap-1">
              {SESSION_DURATIONS.map((mins) => (
                <button
                  key={mins}
                  type="button"
                  disabled={timerStatus === 'running'}
                  onClick={() => handleSelectDuration(mins)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer disabled:opacity-50 ${
                    durationMinutes === mins
                      ? 'bg-accent-primary text-white border-accent-primary'
                      : 'bg-surface-subtle border-border-subtle text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {mins}m
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-5 py-1">
            <ProgressRing
              value={elapsedPct}
              size={76}
              strokeWidth={6}
              tone={timerStatus === 'finished' ? 'success' : 'accent'}
            />
            <div className="flex flex-col">
              <span
                aria-label="Co-study countdown timer"
                className="font-display text-3xl sm:text-4xl font-extrabold text-text-primary tabular-nums tracking-tight"
              >
                {formatSecondsClock(secondsLeft)}
              </span>
              <span className="text-xs text-text-muted mt-0.5 tabular-nums">
                Studied this block: {formatSecondsClock(elapsedStudiedSeconds)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {timerStatus === 'idle' || timerStatus === 'finished' ? (
              <Button
                id="companion-start-timer-btn"
                variant="primary"
                size="sm"
                onClick={() => {
                  if (timerStatus === 'finished') {
                    setSecondsLeft(durationMinutes * 60);
                    setElapsedStudiedSeconds(0);
                  }
                  setTimerStatus('running');
                }}
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Start Session</span>
              </Button>
            ) : timerStatus === 'running' ? (
              <Button
                id="companion-pause-timer-btn"
                variant="secondary"
                size="sm"
                onClick={() => setTimerStatus('paused')}
              >
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pause</span>
              </Button>
            ) : (
              <Button
                id="companion-resume-timer-btn"
                variant="primary"
                size="sm"
                onClick={() => setTimerStatus('running')}
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume</span>
              </Button>
            )}

            {timerStatus === 'running' || timerStatus === 'paused' ? (
              <Button
                id="companion-finish-timer-btn"
                variant="outline"
                size="sm"
                onClick={handleFinishEarly}
              >
                <SquareCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Finish Session</span>
              </Button>
            ) : null}
          </div>
        </Card>
      </div>

      {/* Bottom Row: Shared Goals Checklist & Quick Check-ins */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Shared Goals & Progress (7 cols) */}
        <Card className="lg:col-span-7 flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
            <h3 className="font-display text-base font-bold text-text-primary">
              Shared Session Goals
            </h3>
            <span className="text-xs text-text-muted tabular-nums">
              {myDoneCount + partnerDoneCount} / {myGoals.length + partnerGoalsResolved.length}{' '}
              completed together
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Your Goals */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-text">
                Your Goals
              </span>

              <form onSubmit={handleAddGoalSubmit} className="flex items-center gap-2">
                <TextInput
                  id="new-study-goal-input"
                  value={newGoalText}
                  onChange={(e) => setNewGoalText(e.target.value)}
                  placeholder="Add a session goal..."
                  aria-label="Add a personal study goal"
                  className="flex-1"
                />
                <Button
                  id="add-study-goal-btn"
                  type="submit"
                  variant="secondary"
                  size="sm"
                  disabled={!newGoalText.trim()}
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add</span>
                </Button>
              </form>

              <ul className="flex flex-col gap-2">
                {myGoals.map((goal) => (
                  <li key={goal.id}>
                    <button
                      type="button"
                      onClick={() => onToggleMyGoal(goal.id)}
                      className="w-full text-left p-2.5 rounded-xl bg-surface-subtle border border-border-subtle hover:border-border-strong flex items-start gap-2.5 transition-colors cursor-pointer"
                    >
                      {goal.completed ? (
                        <CheckCircle2
                          className="w-4 h-4 text-status-success shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle
                          className="w-4 h-4 text-text-muted shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`text-xs leading-relaxed ${
                          goal.completed
                            ? 'line-through text-text-muted'
                            : 'text-text-primary font-medium'
                        }`}
                      >
                        {goal.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Companion Goals */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                {partner.name.split(' ')[0]}&apos;s Goals
              </span>

              <ul className="flex flex-col gap-2">
                {partnerGoalsResolved.map((goal) => (
                  <li key={goal.id}>
                    <button
                      type="button"
                      onClick={() => onTogglePartnerGoal(goal.id, goal.completed)}
                      title="Simulate partner completing this milestone"
                      className="w-full text-left p-2.5 rounded-xl bg-surface-subtle/60 border border-border-subtle hover:border-border-strong flex items-start gap-2.5 transition-colors cursor-pointer"
                    >
                      {goal.completed ? (
                        <CheckCircle2
                          className="w-4 h-4 text-status-success shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle
                          className="w-4 h-4 text-text-muted shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`text-xs leading-relaxed ${
                          goal.completed
                            ? 'line-through text-text-muted'
                            : 'text-text-secondary font-medium'
                        }`}
                      >
                        {goal.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>

        {/* Check-in & Accountability Feed (5 cols) */}
        <Card className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-border-subtle">
              <h3 className="font-display text-base font-bold text-text-primary">
                Accountability Check-Ins
              </h3>
              <Badge tone="neutral">{feedMessages.length}</Badge>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {QUICK_MESSAGES.map((quick) => (
                <button
                  key={quick}
                  type="button"
                  onClick={() => postRoomMessage(quick)}
                  className="px-2.5 py-1 rounded-full bg-surface-subtle hover:bg-accent-tint border border-border-subtle text-[11px] font-medium text-text-secondary hover:text-accent-tint-text transition-colors cursor-pointer"
                >
                  {quick}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
              {feedMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.role === 'student'
                      ? 'iq-card-gradient text-white ml-6'
                      : 'bg-surface-subtle border border-border-subtle text-text-secondary mr-6'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`font-semibold ${
                        msg.role === 'student' ? 'text-white' : 'text-text-primary'
                      }`}
                    >
                      {msg.sender}
                    </span>
                    <span
                      className={`text-[10px] tabular-nums ${
                        msg.role === 'student' ? 'text-white/75' : 'text-text-muted'
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>
                  <p>{msg.text}</p>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              postRoomMessage(chatInput);
            }}
            className="flex items-center gap-2 pt-2 border-t border-border-subtle"
          >
            <TextInput
              id="companion-chat-input"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={`Encourage ${partner.name.split(' ')[0]} or share progress...`}
              aria-label="Send co-study check-in message"
              className="flex-1"
            />
            <Button
              type="submit"
              variant="primary"
              size="sm"
              disabled={!chatInput.trim()}
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Send</span>
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
