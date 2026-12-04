import { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Badge, Button, Card, ProgressBar } from '../ui';

/**
 * Step 2: Interactive Quiz Attempt runner with question navigation, review state, and submission.
 */
export function QuizAttemptPanel({
  quiz,
  answers,
  onSelectAnswer,
  onSubmitQuiz,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showReviewWarning, setShowReviewWarning] = useState(false);

  const questions = quiz.questions;
  const activeQuestion = questions[currentIndex];
  const answeredCount = questions.filter(
    (q) => typeof answers[q.id] === 'number'
  ).length;
  const progressPct = Math.round((answeredCount / questions.length) * 100);
  const unansweredCount = questions.length - answeredCount;

  const handleAttemptSubmit = () => {
    if (unansweredCount > 0 && !showReviewWarning) {
      setShowReviewWarning(true);
      return;
    }
    onSubmitQuiz();
  };

  if (!activeQuestion) return null;

  const selectedOption = answers[activeQuestion.id];

  return (
    <Card className="p-6 sm:p-7 flex flex-col gap-6">
      {/* Header + Progress */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border-subtle">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-accent-text">
              {quiz.subject} • {activeQuestion.topic}
            </span>
            <Badge tone="neutral">{activeQuestion.difficulty}</Badge>
          </div>
          <h2 className="font-display text-lg font-semibold text-text-primary tabular-nums">
            Question {currentIndex + 1} of {questions.length}
          </h2>
        </div>

        <div className="w-44 shrink-0">
          <ProgressBar
            value={progressPct}
            label="Answered"
            valueLabel={`${answeredCount}/${questions.length}`}
            height="h-2"
          />
        </div>
      </div>

      {/* Question Navigator Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-text-muted mr-1">Jump to:</span>
        {questions.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = typeof answers[q.id] === 'number';
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Question ${idx + 1}${isAnswered ? ' (answered)' : ''}`}
              className={`w-8 h-8 rounded-md text-xs font-mono font-semibold border transition-colors cursor-pointer tabular-nums ${
                isCurrent
                  ? 'bg-accent-primary text-white border-accent-primary'
                  : isAnswered
                    ? 'bg-accent-tint text-accent-tint-text border-accent-primary/35'
                    : 'bg-surface-subtle text-text-secondary border-border-subtle hover:border-border-strong'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Question Prompt & Options */}
      <div className="flex flex-col gap-4">
        <p className="text-base font-medium text-text-primary leading-relaxed">
          {activeQuestion.prompt}
        </p>

        <div className="flex flex-col gap-2.5">
          {activeQuestion.options.map((optionText, optIdx) => {
            const isSelected = selectedOption === optIdx;
            const letter = String.fromCharCode(65 + optIdx);
            return (
              <label
                key={optIdx}
                className={`flex items-start gap-3 p-3.5 rounded-lg border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-accent-tint/60 border-accent-primary text-text-primary'
                    : 'bg-surface-subtle border-border-subtle text-text-secondary hover:border-border-strong hover:text-text-primary'
                }`}
              >
                <input
                  type="radio"
                  name={`question-${activeQuestion.id}`}
                  checked={isSelected}
                  onChange={() => {
                    onSelectAnswer(activeQuestion.id, optIdx);
                    setShowReviewWarning(false);
                  }}
                  className="mt-0.5 accent-accent-primary cursor-pointer"
                />
                <span className="flex items-center gap-3 text-sm leading-snug">
                  <span
                    className={`w-7 h-7 rounded-full font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-accent-primary text-white'
                        : 'bg-surface border border-border-subtle text-text-secondary'
                    }`}
                  >
                    {letter}
                  </span>
                  <span>{optionText}</span>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Unanswered confirmation notice */}
      {showReviewWarning && unansweredCount > 0 ? (
        <div
          role="alert"
          className="rounded-lg bg-status-warning-bg border border-status-warning/30 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-status-warning-text"
        >
          <span>
            You still have {unansweredCount} unanswered question
            {unansweredCount === 1 ? '' : 's'}. Review using the numbers above, or click Submit Quiz again to evaluate anyway.
          </span>
        </div>
      ) : null}

      {/* Navigation & Submit Footer */}
      <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="outline"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Previous</span>
        </Button>

        <div className="flex items-center gap-2.5">
          {currentIndex < questions.length - 1 ? (
            <Button
              variant="secondary"
              onClick={() =>
                setCurrentIndex((prev) =>
                  Math.min(questions.length - 1, prev + 1)
                )
              }
            >
              <span>Next Question</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          ) : null}

          <Button
            id="submit-quiz-btn"
            variant="primary"
            onClick={handleAttemptSubmit}
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>
              {showReviewWarning && unansweredCount > 0
                ? 'Confirm Submit'
                : 'Submit & Evaluate'}
            </span>
          </Button>
        </div>
      </div>
    </Card>
  );
}
