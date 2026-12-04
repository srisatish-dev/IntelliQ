import { useState } from 'react';
import { CheckCircle2, HelpCircle, Loader2, Send, Sigma } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  LoadingState,
  TextInput,
} from '../ui';

/**
 * Right panel displaying the 7-stage mathematical solution and step follow-up Q&A.
 */
export function FormulaSolutionPanel({
  solution,
  isSolving,
  followUps,
  isAnsweringFollowUp,
  onAskFollowUp,
}) {
  const [followUpInput, setFollowUpInput] = useState('');
  const [selectedStep, setSelectedStep] = useState(null);

  const handleFollowUpSubmit = (event) => {
    event.preventDefault();
    if (!followUpInput.trim() || isAnsweringFollowUp) return;
    onAskFollowUp({ question: followUpInput.trim(), stepNumber: selectedStep });
    setFollowUpInput('');
  };

  const handleQuickStepAsk = (stepNumber) => {
    setSelectedStep(stepNumber);
    onAskFollowUp({
      question: `Why do we perform Step ${stepNumber} this way?`,
      stepNumber,
    });
  };

  if (isSolving) {
    return (
      <div className="lg:col-span-8">
        <LoadingState message="Identifying formula, extracting knowns, and deriving step-by-step solution..." />
      </div>
    );
  }

  if (!solution) {
    return (
      <div className="lg:col-span-8">
        <EmptyState
          icon={Sigma}
          title="Enter a problem to view its step-by-step derivation"
          description="The solver identifies the governing formula, explains why it applies, extracts known and unknown values, substitutes numbers, and derives the final answer with units."
        />
      </div>
    );
  }

  return (
    <div className="lg:col-span-8 flex flex-col gap-5">
      {/* 1-3: Understanding & Formula */}
      <Card variant="tint" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-text">
            01–03 · Problem Understanding &amp; Formula
          </span>
          <Badge tone="accent">{solution.domain}</Badge>
        </div>

        <p className="text-sm text-text-secondary leading-relaxed">
          <strong className="text-text-primary">Goal: </strong>
          {solution.problemUnderstanding}
        </p>

        <div className="rounded-2xl bg-surface border border-accent-primary/25 px-5 py-4 flex flex-col items-center justify-center gap-1.5 text-center shadow-card">
          <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
            {solution.formulaName}
          </span>
          <code className="font-mono text-base sm:text-lg font-bold text-accent-text">
            {solution.formulaEquation}
          </code>
        </div>

        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
          <strong className="text-text-primary">Why this formula fits: </strong>
          {solution.whySuitable}
        </p>
      </Card>

      {/* 4-5: Knowns, Unknowns & Substitution */}
      <Card className="flex flex-col gap-4">
        <span className="text-xs font-semibold text-accent-text">
          4–5. Known Values, Unknowns &amp; Substitution
        </span>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {solution.knowns.map((item) => (
            <div
              key={item.symbol}
              className="p-3 rounded-lg bg-surface-subtle border border-border-subtle flex flex-col gap-0.5"
            >
              <span className="font-mono text-xs font-semibold text-accent-text tabular-nums">
                {item.symbol} = {item.value}
              </span>
              <span className="text-[11px] text-text-muted leading-snug">
                {item.description}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-text-muted font-semibold">Unknown(s):</span>
          {solution.unknowns.map((u) => (
            <Badge key={u.symbol} tone="neutral">
              {u.symbol}: {u.description}
            </Badge>
          ))}
        </div>

        <div className="rounded-lg bg-surface-subtle border border-border-subtle px-3.5 py-2.5 overflow-x-auto">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted block mb-1">
            Substitution
          </span>
          <code className="font-mono text-xs text-text-primary whitespace-pre">
            {solution.substitution}
          </code>
        </div>
      </Card>

      {/* 6-7: Numbered Derivation Timeline & Final Answer */}
      <Card className="flex flex-col gap-5">
        <span className="text-xs font-bold uppercase tracking-wider text-accent-text">
          06–07 · Step-by-Step Derivation &amp; Final Answer
        </span>

        <ol className="relative flex flex-col gap-4 pl-5 border-l-2 border-accent-primary/25 ml-3">
          {solution.steps.map((step) => (
            <li
              key={step.stepNumber}
              className="relative p-4 rounded-2xl bg-surface-subtle border border-border-subtle flex flex-col gap-2"
            >
              <span className="absolute -left-[33px] top-4 w-6 h-6 rounded-full bg-accent-primary text-white font-mono text-[11px] font-bold flex items-center justify-center shadow-xs">
                {step.stepNumber}
              </span>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-bold text-text-primary">
                  Step {step.stepNumber}: {step.title}
                </span>
                <button
                  type="button"
                  disabled={isAnsweringFollowUp}
                  onClick={() => handleQuickStepAsk(step.stepNumber)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface border border-border-subtle hover:border-accent-primary/50 text-[11px] font-semibold text-accent-text cursor-pointer disabled:opacity-50"
                >
                  <HelpCircle className="w-3 h-3" aria-hidden="true" />
                  <span>Ask about Step {step.stepNumber}</span>
                </button>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                {step.explanation}
              </p>
              <div className="rounded-xl bg-surface border border-border-subtle px-3.5 py-2.5 overflow-x-auto">
                <code className="font-mono text-xs text-accent-text font-semibold tabular-nums whitespace-pre">
                  {step.equation}
                </code>
              </div>
            </li>
          ))}
        </ol>

        {/* Highlighted Final Answer */}
        <div className="p-4 rounded-lg bg-status-success-bg border border-status-success/35 flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-status-success-text">
              Final Answer
            </span>
            <p className="font-display text-xl font-bold text-status-success-text tabular-nums">
              {solution.finalAnswer}
            </p>
            {solution.answerNote ? (
              <span className="text-xs text-status-success-text/80">
                {solution.answerNote}
              </span>
            ) : null}
          </div>
          <CheckCircle2
            className="w-7 h-7 text-status-success shrink-0"
            aria-hidden="true"
          />
        </div>

        {/* Step Follow-up Questions */}
        <div className="pt-3 border-t border-border-subtle flex flex-col gap-3">
          <span className="text-xs font-semibold text-text-primary">
            Ask Follow-up Questions About Any Step
          </span>

          {followUps.length > 0 ? (
            <div className="flex flex-col gap-2.5">
              {followUps.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-lg bg-surface-subtle border border-border-subtle flex flex-col gap-1.5 text-xs"
                >
                  <span className="font-semibold text-accent-text">
                    Q{item.stepNumber ? ` (Step ${item.stepNumber})` : ''}:{' '}
                    {item.question}
                  </span>
                  <p className="text-text-secondary leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          {isAnsweringFollowUp ? (
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-accent-text" aria-hidden="true" />
              <span>Clarifying solution step...</span>
            </div>
          ) : null}

          <form onSubmit={handleFollowUpSubmit} className="flex items-center gap-2">
            <TextInput
              id="formula-followup-input"
              type="text"
              value={followUpInput}
              disabled={isAnsweringFollowUp}
              onChange={(e) => setFollowUpInput(e.target.value)}
              placeholder="Ask why a step works or how units cancel..."
              className="flex-1 text-xs"
            />
            <Button
              type="submit"
              variant="secondary"
              size="sm"
              disabled={isAnsweringFollowUp || !followUpInput.trim()}
            >
              <span>Ask</span>
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
