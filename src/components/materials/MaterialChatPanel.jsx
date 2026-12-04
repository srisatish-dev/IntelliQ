import { useEffect, useRef, useState } from 'react';
import {
  FileSearch,
  Send,
  Loader2,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { Badge, Button, Card, TextInput } from '../ui';
import { STUDENT_PROFILE } from '../../data/overviewData';
import { MATERIAL_SUGGESTED_ACTIONS } from '../../data/studyMaterialData';

/**
 * Right split panel providing document-grounded Q&A, quick actions, and page citations.
 */
export function MaterialChatPanel({
  activeDocument,
  messages,
  isGenerating,
  onSendQuestion,
  onJumpToPage,
}) {
  const [inputValue, setInputValue] = useState('');
  const [showTopicHelper, setShowTopicHelper] = useState(false);
  const [topicQuery, setTopicQuery] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isGenerating]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!inputValue.trim() || isGenerating) return;
    onSendQuestion({ question: inputValue.trim(), action: 'qa' });
    setInputValue('');
  };

  const handleQuickAction = (spec) => {
    if (isGenerating) return;
    if (spec.action === 'explain-topic') {
      setShowTopicHelper((prev) => !prev);
      return;
    }
    onSendQuestion({ question: spec.prompt, action: spec.action });
  };

  const handleTopicSubmit = (event) => {
    event.preventDefault();
    if (!topicQuery.trim() || isGenerating) return;
    onSendQuestion({
      question: `Explain the topic "${topicQuery.trim()}" based on this document.`,
      action: 'explain-topic',
    });
    setTopicQuery('');
    setShowTopicHelper(false);
  };

  return (
    <Card
      padding="p-0"
      className="lg:col-span-6 flex flex-col justify-between overflow-hidden min-h-[540px] lg:h-[calc(100vh-14.5rem)]"
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-border-subtle bg-surface-subtle flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <FileSearch className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
          <h2 className="font-display text-sm font-semibold text-text-primary truncate">
            Document Q&amp;A
          </h2>
        </div>
        <Badge tone="accent" className="max-w-[220px] truncate">
          Context: {activeDocument.name}
        </Badge>
      </div>

      {/* Quick Actions Bar */}
      <div className="px-4 py-2.5 border-b border-border-subtle bg-surface flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {MATERIAL_SUGGESTED_ACTIONS.map((spec) => (
            <Button
              key={spec.id}
              variant={
                spec.action === 'explain-topic' && showTopicHelper
                  ? 'primary'
                  : 'secondary'
              }
              size="sm"
              disabled={isGenerating}
              onClick={() => handleQuickAction(spec)}
            >
              <span>{spec.label}</span>
            </Button>
          ))}
        </div>

        {showTopicHelper ? (
          <form
            onSubmit={handleTopicSubmit}
            className="p-2.5 rounded-lg bg-surface-subtle border border-border-subtle flex flex-col gap-2"
          >
            <span className="text-[11px] font-semibold text-text-secondary">
              Which topic in {activeDocument.name} would you like explained?
            </span>
            <div className="flex items-center gap-2">
              <TextInput
                type="text"
                value={topicQuery}
                onChange={(e) => setTopicQuery(e.target.value)}
                placeholder="Enter topic or keyword from the PDF..."
                className="py-1.5 text-xs flex-1"
              />
              <Button
                type="submit"
                size="sm"
                disabled={isGenerating || !topicQuery.trim()}
              >
                Explain
              </Button>
            </div>
          </form>
        ) : null}
      </div>

      {/* Conversation Thread */}
      <div className="flex-1 p-4 sm:p-5 overflow-y-auto flex flex-col gap-4">
        {messages.length === 0 && !isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-4 py-6 gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent-tint border border-accent-primary/30 text-accent-tint-text flex items-center justify-center">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1 max-w-sm">
              <h3 className="text-sm font-semibold text-text-primary">
                Document Ready for Questions
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed">
                Ask anything about{' '}
                <span className="text-text-primary font-medium">
                  {activeDocument.name}
                </span>
                , or click <strong>Summarize Document</strong> above for a page-by-page overview.
              </p>
            </div>
          </div>
        ) : null}

        {messages.map((msg) => {
          if (msg.role === 'student') {
            return (
              <div key={msg.id} className="flex items-start justify-end gap-2.5">
                <div className="max-w-md rounded-[10px] bg-accent-primary text-white px-3.5 py-2.5 flex flex-col gap-1">
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  <span className="text-[11px] text-white/75 self-end tabular-nums">
                    {msg.timestamp}
                  </span>
                </div>
                <div className="w-7 h-7 rounded-full bg-accent-tint border border-accent-primary/35 text-accent-tint-text text-[11px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                  {STUDENT_PROFILE.initials}
                </div>
              </div>
            );
          }

          const { answer } = msg;
          return (
            <article
              key={msg.id}
              className="rounded-[10px] bg-surface-subtle border border-border-subtle p-4 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-border-subtle/80">
                <span className="text-xs font-semibold text-accent-text">
                  Study Material Assistant
                </span>
                {answer.citations?.[0] ? (
                  <button
                    type="button"
                    onClick={() =>
                      onJumpToPage(
                        answer.citations[0].pageNumber,
                        answer.citations[0].excerpt
                      )
                    }
                    className="px-2 py-0.5 rounded-full bg-accent-tint border border-accent-primary/30 text-[11px] font-mono text-accent-tint-text hover:border-accent-primary cursor-pointer tabular-nums"
                  >
                    Jump to Page {answer.citations[0].pageNumber}
                  </button>
                ) : (
                  <span className="text-[11px] text-text-muted tabular-nums">
                    {msg.timestamp}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="font-display text-sm font-semibold text-text-primary">
                  {answer.heading}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {answer.summary}
                </p>
              </div>

              {answer.bullets?.length > 0 ? (
                <ul className="list-disc pl-5 flex flex-col gap-1.5 text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {answer.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              ) : null}

              {answer.citations?.length > 1 ? (
                <div className="flex flex-wrap gap-2 pt-1">
                  {answer.citations.map((cite) => (
                    <button
                      key={cite.pageNumber}
                      type="button"
                      onClick={() => onJumpToPage(cite.pageNumber, cite.excerpt)}
                      className="text-xs font-medium text-accent-text hover:underline cursor-pointer tabular-nums"
                    >
                      View Page {cite.pageNumber}
                    </button>
                  ))}
                </div>
              ) : null}

              {answer.followUps?.length > 0 ? (
                <div className="pt-2.5 border-t border-border-subtle/80 flex flex-wrap gap-1.5">
                  {answer.followUps.map((followUp) => (
                    <button
                      key={followUp}
                      type="button"
                      disabled={isGenerating}
                      onClick={() =>
                        onSendQuestion({ question: followUp, action: 'qa' })
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface border border-border-subtle hover:border-accent-primary/60 text-xs text-text-primary transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <span>{followUp}</span>
                      <ArrowUpRight className="w-3 h-3 text-text-muted" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              ) : null}
            </article>
          );
        })}

        {isGenerating ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-[10px] bg-surface-subtle border border-border-subtle px-4 py-3 flex items-center gap-2.5 text-sm text-text-secondary"
          >
            <Loader2 className="w-4 h-4 animate-spin text-accent-text shrink-0" aria-hidden="true" />
            <span>Searching {activeDocument.name} for an answer...</span>
          </div>
        ) : null}

        <div ref={bottomRef} />
      </div>

      {/* Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="p-3.5 sm:p-4 bg-surface border-t border-border-subtle flex items-center gap-2.5"
      >
        <TextInput
          id="material-question-input"
          type="text"
          value={inputValue}
          disabled={isGenerating}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={`Ask a question about ${activeDocument.name}...`}
          aria-label="Ask a question about the uploaded document"
          className="flex-1"
        />
        <Button
          type="submit"
          variant="primary"
          disabled={isGenerating || !inputValue.trim()}
        >
          <span>Ask</span>
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
        </Button>
      </form>
    </Card>
  );
}
