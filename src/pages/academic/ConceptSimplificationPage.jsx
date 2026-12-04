import { useState } from 'react';
import { Network, RotateCcw, Sparkles } from 'lucide-react';
import {
  Button,
  Card,
  EmptyState,
  FieldLabel,
  LoadingState,
  PageHeader,
  SelectField,
  TextInput,
} from '../../components/ui';
import { ConceptMapCanvas } from '../../components/concepts/ConceptMapCanvas';
import { ConceptBreakdownPanels } from '../../components/concepts/ConceptBreakdownPanels';
import { findRouteMeta } from '../../data/navigation';
import {
  CONCEPT_PRESETS,
  CONCEPT_SUBJECTS,
  DIFFICULTY_LEVELS,
} from '../../data/conceptData';
import { generateConceptMap } from '../../services/conceptService';

export function ConceptSimplificationPage() {
  const routeMeta = findRouteMeta('/concepts');

  const [conceptInput, setConceptInput] = useState('');
  const [subject, setSubject] = useState('All Subjects');
  const [difficulty, setDifficulty] = useState('intuitive');
  const [conceptData, setConceptData] = useState(null);
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [exploredTrail, setExploredTrail] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const runSimplification = async ({
    conceptText,
    subjectOverride,
    difficultyOverride,
    pushTrail = true,
  }) => {
    const trimmed = conceptText.trim();
    if (!trimmed || isLoading) return;

    const nextSubject = subjectOverride ?? subject;
    const nextDifficulty = difficultyOverride ?? difficulty;

    setConceptInput(trimmed);
    setSubject(nextSubject);
    setDifficulty(nextDifficulty);
    setIsLoading(true);

    try {
      const result = await generateConceptMap({
        concept: trimmed,
        subject: nextSubject,
        difficulty: nextDifficulty,
      });

      const coreNode =
        result.graph.nodes.find((n) => n.category === 'core') ||
        result.graph.nodes[0];

      setConceptData(result);
      setSelectedNodeId(coreNode?.id || null);

      if (pushTrail) {
        setExploredTrail((prev) => {
          const filtered = prev.filter(
            (item) => item.toLowerCase() !== result.title.toLowerCase()
          );
          return [...filtered.slice(-4), result.title];
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    runSimplification({ conceptText: conceptInput });
  };

  const handleDifficultyChange = (nextDifficulty) => {
    setDifficulty(nextDifficulty);
    if (conceptData) {
      runSimplification({
        conceptText: conceptData.title,
        subjectOverride: subject,
        difficultyOverride: nextDifficulty,
        pushTrail: false,
      });
    }
  };

  const handleReset = () => {
    if (isLoading) return;
    setConceptData(null);
    setSelectedNodeId(null);
    setConceptInput('');
    setExploredTrail([]);
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
        actions={
          conceptData ? (
            <Button
              variant="secondary"
              size="sm"
              disabled={isLoading}
              onClick={handleReset}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear</span>
            </Button>
          ) : null
        }
      />

      {/* Concept Input & Controls */}
      <Card className="flex flex-col gap-4">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:grid sm:grid-cols-2 xl:flex xl:flex-row xl:items-end gap-3.5"
        >
          <div className="xl:flex-[1.5] min-w-0">
            <FieldLabel label="Concept or Topic">
              <TextInput
                id="concept-input"
                type="text"
                value={conceptInput}
                disabled={isLoading}
                onChange={(e) => setConceptInput(e.target.value)}
                placeholder="e.g. Eigenvalues, Backpropagation, Recursion..."
              />
            </FieldLabel>
          </div>

          <div className="xl:flex-1 min-w-0">
            <FieldLabel label="Subject Context">
              <SelectField
                id="concept-subject"
                value={subject}
                disabled={isLoading}
                onChange={(e) => setSubject(e.target.value)}
              >
                {CONCEPT_SUBJECTS.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </SelectField>
            </FieldLabel>
          </div>

          <div className="xl:flex-1 min-w-0">
            <FieldLabel label="Depth">
              <SelectField
                id="concept-difficulty"
                value={difficulty}
                disabled={isLoading}
                onChange={(e) => handleDifficultyChange(e.target.value)}
              >
                {DIFFICULTY_LEVELS.map((level) => (
                  <option key={level.id} value={level.id}>
                    {level.label}
                  </option>
                ))}
              </SelectField>
            </FieldLabel>
          </div>

          <div className="xl:shrink-0">
            <Button
              type="submit"
              variant="primary"
              disabled={isLoading || !conceptInput.trim()}
              className="w-full xl:w-auto whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Simplify &amp; Map</span>
            </Button>
          </div>
        </form>

        {/* Preset Quick-Pick Topics */}
        <div className="pt-2 border-t border-border-subtle flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-text-muted mr-1">
            Popular Topics:
          </span>
          {CONCEPT_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              disabled={isLoading}
              onClick={() =>
                runSimplification({
                  conceptText: preset.label,
                  subjectOverride: preset.subject,
                })
              }
              className="px-3 py-1 rounded-full bg-surface-subtle border border-border-subtle hover:border-accent-primary/60 hover:text-text-primary text-xs text-text-secondary transition-colors cursor-pointer disabled:opacity-50"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Exploration Trail */}
        {exploredTrail.length > 1 ? (
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-text-muted mr-1">Exploration Path:</span>
            {exploredTrail.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                {idx > 0 ? <span className="text-text-muted">→</span> : null}
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() =>
                    runSimplification({
                      conceptText: item,
                      pushTrail: false,
                    })
                  }
                  className={`hover:underline cursor-pointer ${
                    conceptData?.title === item
                      ? 'text-accent-text font-semibold'
                      : 'text-text-secondary'
                  }`}
                >
                  {item}
                </button>
              </span>
            ))}
          </div>
        ) : null}
      </Card>

      {/* Loading / Empty / Result States */}
      {isLoading ? (
        <LoadingState message="Simplifying concept and mapping prerequisites & connections..." />
      ) : !conceptData ? (
        <EmptyState
          icon={Network}
          title="Enter a concept to simplify and map"
          description="Type any academic topic above or choose a popular topic to see a plain-language breakdown, prerequisite building blocks, related topics, and an interactive concept map."
          action={
            <Button
              variant="primary"
              size="sm"
              onClick={() =>
                runSimplification({
                  conceptText: 'Eigenvalues & Eigenvectors',
                  subjectOverride: 'Linear Algebra',
                })
              }
            >
              Try Eigenvalues &amp; Eigenvectors
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-6">
          <ConceptMapCanvas
            conceptData={conceptData}
            selectedNodeId={selectedNodeId}
            onSelectNode={setSelectedNodeId}
            onExploreConcept={(nextConcept) =>
              runSimplification({ conceptText: nextConcept })
            }
          />

          <ConceptBreakdownPanels
            conceptData={conceptData}
            onSelectNode={setSelectedNodeId}
            onExploreConcept={(nextConcept) =>
              runSimplification({ conceptText: nextConcept })
            }
          />
        </div>
      )}
    </div>
  );
}
