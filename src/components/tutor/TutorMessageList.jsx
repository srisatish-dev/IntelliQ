import { useEffect, useRef } from 'react';
import { BookOpen, Loader2, Lightbulb, ArrowUpRight } from 'lucide-react';
import { Badge, Button } from '../ui';
import { STUDENT_PROFILE } from '../../data/overviewData';

function TutorMessageCard({
  message,
  isLatestTutor,
  isGenerating,
  onRequestSimpler,
  onSelectFollowUp,
}) {
  const { explanation } = message;

  return (
    <div className="flex items-start gap-3">
      <div
        className="w-8 h-8 rounded-lg bg-accent-tint border border-accent-primary/30 text-accent-tint-text flex items-center justify-center shrink-0 mt-0.5"
        aria-hidden="true"
      >
        <BookOpen className="w-4 h-4" />
      </div>

      <article className="flex-1 min-w-0 rounded-[10px] bg-surface-subtle border border-border-subtle p-4 sm:p-5 flex flex-col gap-4">
        {/* Message Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-border-subtle/80">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-accent-text">
              IntelliQ Tutor
            </span>
            {message.subject && message.subject !== 'Any Subject' ? (
              <Badge tone="neutral">{message.subject}</Badge>
            ) : null}
            {message.topic ? <Badge tone="accent">{message.topic}</Badge> : null}
          </div>
          <span className="text-[11px] text-text-muted tabular-nums">
            {message.timestamp}
          </span>
        </div>

        {/* Heading & Summary */}
        <div className="flex flex-col gap-1.5">
          <h3 className="font-display text-base font-semibold text-text-primary">
            {explanation.heading}
          </h3>
          {explanation.summary ? (
            <p className="text-sm text-text-secondary leading-relaxed">
              {explanation.summary}
            </p>
          ) : null}
        </div>

        {/* Structured Sections */}
        <div className="flex flex-col gap-4">
          {explanation.sections?.map((section, idx) => (
            <div key={idx} className="flex flex-col gap-2">
              {section.title ? (
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
                  {section.title}
                </h4>
              ) : null}

              {section.paragraphs?.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm text-text-secondary leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets?.length ? (
                <ul className="list-disc pl-5 flex flex-col gap-1.5 text-sm text-text-secondary leading-relaxed">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>
              ) : null}

              {section.math?.length ? (
                <div className="rounded-lg bg-canvas border border-border-subtle px-3.5 py-2.5 overflow-x-auto">
                  <pre className="font-mono text-xs text-accent-tint-text leading-relaxed whitespace-pre">
                    {section.math.join('\n')}
                  </pre>
                </div>
              ) : null}
            </div>
          ))}
        </div>

        {/* Clarification + Follow-up Controls */}
        <div className="pt-3 border-t border-border-subtle/80 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              Continue Learning
            </span>
            <Button
              variant="secondary"
              size="sm"
              disabled={isGenerating}
              onClick={() => onRequestSimpler(message)}
            >
              <Lightbulb className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
              <span>Explain Simpler</span>
            </Button>
          </div>

          {isLatestTutor && explanation.followUps?.length ? (
            <div className="flex flex-wrap gap-2">
              {explanation.followUps.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isGenerating}
                  onClick={() => onSelectFollowUp(prompt)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-border-subtle hover:border-accent-primary/60 hover:bg-surface-hover text-xs text-text-primary transition-colors duration-150 cursor-pointer disabled:opacity-50"
                >
                  <span>{prompt}</span>
                  <ArrowUpRight className="w-3 h-3 text-text-muted" aria-hidden="true" />
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </article>
    </div>
  );
}

/**
 * Renders either starter suggested questions or the active student/tutor message thread.
 */
export function TutorMessageList({
  messages,
  suggestedQuestions,
  selectedSubject,
  isGenerating,
  onSelectStarter,
  onRequestSimpler,
  onSelectFollowUp,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isGenerating]);

  const latestTutorIndex = messages.reduce(
    (lastIdx, msg, idx) => (msg.role === 'tutor' ? idx : lastIdx),
    -1
  );

  if (messages.length === 0 && !isGenerating) {
    return (
      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-center items-center">
        <div className="w-full max-w-2xl flex flex-col gap-5">
          <div className="flex flex-col gap-1.5 text-center sm:text-left">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent-text">
              Ready to Learn
            </span>
            <h2 className="font-display text-xl font-semibold text-text-primary">
              Ask a question to start your tutoring session
            </h2>
            <p className="text-sm text-text-secondary">
              Optionally choose a subject or topic above for focused context, or try one of these starter questions
              {selectedSubject !== 'Any Subject' ? ` for ${selectedSubject}` : ''}:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {suggestedQuestions.map((item) => (
              <button
                key={item.question}
                type="button"
                onClick={() => onSelectStarter(item)}
                className="text-left p-4 rounded-lg bg-surface-subtle border border-border-subtle hover:border-accent-primary/60 hover:bg-surface-hover/60 transition-colors duration-150 flex flex-col justify-between gap-2.5 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-accent-text truncate">
                    {item.subject}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-text-muted shrink-0" aria-hidden="true" />
                </div>
                <p className="text-xs sm:text-sm text-text-primary leading-snug">
                  {item.question}
                </p>
                {item.topic ? (
                  <span className="text-[11px] text-text-muted">{item.topic}</span>
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-4 sm:p-6 flex flex-col gap-5 overflow-y-auto">
      {messages.map((message, idx) => {
        if (message.role === 'student') {
          return (
            <div key={message.id} className="flex items-start justify-end gap-2.5">
              <div className="max-w-xl rounded-[10px] bg-accent-primary text-white px-4 py-3 flex flex-col gap-1 shadow-card">
                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                  {message.text}
                </p>
                <span className="text-[11px] text-white/75 self-end tabular-nums">
                  {message.timestamp}
                </span>
              </div>
              <div
                className="w-8 h-8 rounded-full bg-accent-tint border border-accent-primary/35 text-accent-tint-text text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5"
                title={STUDENT_PROFILE.name}
              >
                {STUDENT_PROFILE.initials}
              </div>
            </div>
          );
        }

        return (
          <TutorMessageCard
            key={message.id}
            message={message}
            isLatestTutor={idx === latestTutorIndex}
            isGenerating={isGenerating}
            onRequestSimpler={onRequestSimpler}
            onSelectFollowUp={onSelectFollowUp}
          />
        );
      })}

      {isGenerating ? (
        <div className="flex items-start gap-3" role="status" aria-live="polite">
          <div
            className="w-8 h-8 rounded-lg bg-accent-tint border border-accent-primary/30 text-accent-tint-text flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="rounded-[10px] bg-surface-subtle border border-border-subtle px-4 py-3 flex items-center gap-2.5 text-sm text-text-secondary">
            <Loader2 className="w-4 h-4 animate-spin text-accent-text shrink-0" aria-hidden="true" />
            <span>Preparing clear explanation...</span>
          </div>
        </div>
      ) : null}

      <div ref={bottomRef} />
    </div>
  );
}
