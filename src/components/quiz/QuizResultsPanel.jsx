import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Sigma } from 'lucide-react';
import { Badge, Button, Card, ProgressBar } from '../ui';

/**
 * Step 3: Evaluated Quiz Results with score summary, topic breakdown, weak areas, and explanations.
 */
export function QuizResultsPanel({ evaluation, onRetakeNewQuiz }) {
  const scoreTone =
    evaluation.percentage >= 80
      ? 'success'
      : evaluation.percentage >= 60
        ? 'warning'
        : 'danger';

  const needsNumericalPractice =
    evaluation.subject === 'Linear Algebra' ||
    evaluation.subject === 'Physics & Calculus' ||
    evaluation.weakAreas.length > 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Score Summary Banner */}
      <Card className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 flex flex-col gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge tone={scoreTone}>Evaluation Complete</Badge>
            <Badge tone="accent">Synced to Adaptive Learning</Badge>
          </div>
          <h2 className="font-display text-2xl font-bold text-text-primary tabular-nums">
            {evaluation.correctCount} / {evaluation.totalCount} Correct (
            {evaluation.percentage}%)
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            {evaluation.summaryFeedback}
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-3">
          <div className="grid grid-cols-2 gap-3 w-full">
            <div className="p-3 rounded-lg bg-surface-subtle border border-border-subtle">
              <span className="text-[11px] text-text-muted block">Correct</span>
              <span className="font-display text-lg font-bold text-status-success tabular-nums">
                {evaluation.correctCount}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-surface-subtle border border-border-subtle">
              <span className="text-[11px] text-text-muted block">Needs Review</span>
              <span className="font-display text-lg font-bold text-status-danger tabular-nums">
                {evaluation.incorrectCount}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full justify-end">
            <Button variant="secondary" size="sm" onClick={onRetakeNewQuiz}>
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>New Quiz</span>
            </Button>
            <Button to="/adaptive" variant="primary" size="sm">
              <span>View Adaptive Plan</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Topic-Wise Performance & Weak Areas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <Card className="lg:col-span-7 flex flex-col gap-4">
          <h3 className="font-display text-base font-semibold text-text-primary">
            Topic-Wise Performance
          </h3>
          <div className="flex flex-col gap-3.5">
            {evaluation.topicBreakdown.map((item) => {
              const tone =
                item.percentage >= 80
                  ? 'success'
                  : item.percentage >= 60
                    ? 'warning'
                    : 'danger';
              return (
                <div
                  key={item.topic}
                  className="p-3.5 rounded-lg bg-surface-subtle border border-border-subtle"
                >
                  <ProgressBar
                    value={item.percentage}
                    tone={tone}
                    label={item.topic}
                    valueLabel={`${item.correct}/${item.total} (${item.percentage}%)`}
                    height="h-2"
                  />
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <h3 className="font-display text-base font-semibold text-text-primary">
              Areas Needing Improvement
            </h3>
            {evaluation.weakAreas.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {evaluation.weakAreas.map((area) => (
                  <Badge key={area} tone="warning">
                    {area}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-status-success-text">
                No weak subtopics detected in this attempt.
              </p>
            )}
            <p className="text-xs text-text-secondary leading-relaxed">
              Your performance has updated your topic mastery and next-topic sequence inside{' '}
              <strong className="text-text-primary">AI Adaptive Learning</strong>.
            </p>
          </div>

          {needsNumericalPractice ? (
            <Button
              to={`/formula-solver?topic=${encodeURIComponent(evaluation.topic)}`}
              variant="outline"
              size="sm"
              className="self-start"
            >
              <Sigma className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
              <span>Practice Numerical Steps in Formula Solver</span>
            </Button>
          ) : null}
        </Card>
      </div>

      {/* Per-Question Answer Review */}
      <section aria-label="Question review" className="flex flex-col gap-3">
        <h3 className="font-display text-base font-semibold text-text-primary">
          Detailed Answer Explanations
        </h3>

        <div className="flex flex-col gap-3">
          {evaluation.results.map((item) => (
            <Card
              key={item.questionId}
              className={`flex flex-col gap-3 ${
                item.isCorrect
                  ? 'border-border-subtle'
                  : 'border-status-danger/40'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xs font-semibold text-text-muted">
                    Q{item.number}
                  </span>
                  <span className="text-xs text-accent-text font-medium">
                    {item.topic} • {item.subtopic}
                  </span>
                </div>
                {item.isCorrect ? (
                  <Badge tone="success">
                    <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                    Correct
                  </Badge>
                ) : (
                  <Badge tone="danger">
                    <XCircle className="w-3 h-3" aria-hidden="true" />
                    Incorrect
                  </Badge>
                )}
              </div>

              <p className="text-sm font-medium text-text-primary leading-relaxed">
                {item.prompt}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-surface-subtle border border-border-subtle">
                  <span className="text-text-muted block mb-0.5">Your Answer</span>
                  <span
                    className={
                      item.isCorrect
                        ? 'text-status-success-text font-medium'
                        : 'text-status-danger-text font-medium'
                    }
                  >
                    {item.selectedText}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-surface-subtle border border-border-subtle">
                  <span className="text-text-muted block mb-0.5">Correct Answer</span>
                  <span className="text-status-success-text font-medium">
                    {item.correctText}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-accent-tint/40 border border-accent-primary/25 text-xs text-text-secondary leading-relaxed">
                <strong className="text-accent-tint-text">Explanation: </strong>
                {item.explanation}
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
