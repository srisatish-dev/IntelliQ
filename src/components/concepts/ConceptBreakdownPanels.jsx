import { Lightbulb, Layers, GitBranch, Compass, ArrowRight } from 'lucide-react';
import { Badge, Card } from '../ui';

const READINESS_TONE = {
  mastered: 'success',
  review: 'warning',
  needed: 'danger',
};

const READINESS_LABEL = {
  mastered: 'Mastered',
  review: 'Review Recommended',
  needed: 'Learn First',
};

/**
 * Displays simplified explanation, subtopics, prerequisites, and related concepts.
 */
export function ConceptBreakdownPanels({
  conceptData,
  onSelectNode,
  onExploreConcept,
}) {
  const { explanation, subtopics, prerequisites, relatedConcepts } = conceptData;

  return (
    <div className="flex flex-col gap-6">
      {/* Row 1: Simplified Explanation + Subtopics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <Card className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
              <h2 className="font-display text-base font-semibold text-text-primary">
                Simplified Explanation
              </h2>
            </div>
            <Badge tone="accent">{conceptData.subject}</Badge>
          </div>

          <p className="text-sm font-medium text-text-primary leading-relaxed">
            {conceptData.oneLineSummary}
          </p>

          <div className="flex flex-col gap-2.5">
            {explanation.paragraphs?.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm text-text-secondary leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {explanation.analogy ? (
            <div className="rounded-2xl bg-accent-tint/50 border border-accent-primary/25 px-4 py-3 flex flex-col gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-accent-tint-text">
                Intuitive Analogy
              </span>
              <p className="text-xs sm:text-sm text-text-primary leading-relaxed">
                {explanation.analogy}
              </p>
            </div>
          ) : null}

          {explanation.formula ? (
            <div className="rounded-xl bg-surface-subtle border border-border-subtle px-3.5 py-2.5 overflow-x-auto">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted block mb-1">
                Key Relationship
              </span>
              <code className="font-mono text-xs text-accent-text font-medium">
                {explanation.formula}
              </code>
            </div>
          ) : null}
        </Card>

        {/* Subtopics */}
        <Card className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
              <h2 className="font-display text-base font-semibold text-text-primary">
                Subtopics &amp; Building Blocks
              </h2>
            </div>
            <span className="text-xs font-mono text-text-muted tabular-nums">
              {subtopics.length} parts
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {subtopics.map((sub) => (
              <div
                key={sub.id}
                className="p-3.5 rounded-2xl bg-surface-subtle border border-border-subtle flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectNode(sub.id)}
                    className="text-sm font-semibold text-text-primary hover:text-accent-text text-left cursor-pointer"
                  >
                    {sub.title}
                  </button>
                  <Badge tone="neutral">{sub.role}</Badge>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {sub.summary}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectNode(sub.id)}
                    className="text-xs font-medium text-text-muted hover:text-text-primary cursor-pointer"
                  >
                    Highlight in map
                  </button>
                  <button
                    type="button"
                    onClick={() => onExploreConcept(sub.title)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent-text hover:underline cursor-pointer"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Row 2: Prerequisites & Related Concepts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <Card className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-status-warning shrink-0" aria-hidden="true" />
              <h2 className="font-display text-base font-semibold text-text-primary">
                Prerequisites Required
              </h2>
            </div>
            <span className="text-xs text-text-muted">Learn these first</span>
          </div>

          <ul className="flex flex-col gap-3">
            {prerequisites.map((prereq) => (
              <li
                key={prereq.id}
                className="p-3.5 rounded-2xl bg-surface-subtle border border-border-subtle flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => onSelectNode(prereq.id)}
                    className="text-sm font-semibold text-text-primary hover:text-accent-text text-left cursor-pointer"
                  >
                    {prereq.title}
                  </button>
                  <Badge tone={READINESS_TONE[prereq.readiness] || 'neutral'}>
                    {READINESS_LABEL[prereq.readiness] || prereq.readiness}
                  </Badge>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {prereq.reason}
                </p>
                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => onExploreConcept(prereq.title)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent-text hover:underline cursor-pointer"
                  >
                    <span>Simplify prerequisite</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
            <div className="flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
              <h2 className="font-display text-base font-semibold text-text-primary">
                Related Concepts &amp; Connections
              </h2>
            </div>
            <span className="text-xs text-text-muted">Where it leads</span>
          </div>

          <ul className="flex flex-col gap-3">
            {relatedConcepts.map((related) => (
              <li
                key={related.id}
                className="p-3.5 rounded-2xl bg-surface-subtle border border-border-subtle flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => onSelectNode(related.id)}
                    className="text-sm font-semibold text-text-primary hover:text-accent-text text-left cursor-pointer"
                  >
                    {related.title}
                  </button>
                  <Badge tone="accent">{related.relationship}</Badge>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {related.summary}
                </p>
                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => onExploreConcept(related.title)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent-text hover:underline cursor-pointer"
                  >
                    <span>Explore connection</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
