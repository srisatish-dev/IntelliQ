import { Sparkles } from 'lucide-react';
import { Button, Card, FieldLabel, SelectField } from '../ui';
import {
  QUIZ_COUNTS,
  QUIZ_DIFFICULTIES,
  QUIZ_SUBJECTS,
} from '../../data/quizData';

const DIFFICULTY_HINT = {
  Easy: 'Core definitions & concepts',
  Medium: 'Applied reasoning & standard derivations',
  Hard: 'Edge cases & multi-step synthesis',
};

/**
 * Step 1: Visual Quiz Configuration (Subject, Topic, Difficulty Cards, Question Count Pills).
 */
export function QuizSetupPanel({
  config,
  onChangeConfig,
  onGenerate,
  isGenerating,
}) {
  const subjectEntry =
    QUIZ_SUBJECTS.find((s) => s.subject === config.subject) || QUIZ_SUBJECTS[0];

  const handleSubjectChange = (nextSubject) => {
    const nextEntry =
      QUIZ_SUBJECTS.find((s) => s.subject === nextSubject) || QUIZ_SUBJECTS[0];
    onChangeConfig({
      ...config,
      subject: nextSubject,
      topic: nextEntry.topics[0],
    });
  };

  return (
    <Card className="p-6 sm:p-7 flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-lg font-extrabold text-text-primary">
          Configure Practice Quiz
        </h2>
        <p className="text-sm text-text-secondary">
          Select your subject, topic, difficulty tier, and question count. Evaluated results automatically calibrate Adaptive Learning.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldLabel label="Subject">
          <SelectField
            id="quiz-subject"
            value={config.subject}
            disabled={isGenerating}
            onChange={(e) => handleSubjectChange(e.target.value)}
          >
            {QUIZ_SUBJECTS.map((entry) => (
              <option key={entry.subject} value={entry.subject}>
                {entry.subject}
              </option>
            ))}
          </SelectField>
        </FieldLabel>

        <FieldLabel label="Topic or Chapter">
          <SelectField
            id="quiz-topic"
            value={config.topic}
            disabled={isGenerating}
            onChange={(e) =>
              onChangeConfig({ ...config, topic: e.target.value })
            }
          >
            {subjectEntry.topics.map((topicName) => (
              <option key={topicName} value={topicName}>
                {topicName}
              </option>
            ))}
          </SelectField>
        </FieldLabel>
      </div>

      {/* Visual Difficulty Cards */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="quiz-difficulty"
          className="text-xs font-semibold text-text-secondary tracking-wide"
        >
          Difficulty Level
        </label>
        {/* Keep #quiz-difficulty accessible as select or sync with visual cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {QUIZ_DIFFICULTIES.map((level) => {
            const selected = config.difficulty === level;
            return (
              <button
                key={level}
                type="button"
                disabled={isGenerating}
                onClick={() =>
                  onChangeConfig({ ...config, difficulty: level })
                }
                aria-pressed={selected}
                className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  selected
                    ? 'bg-accent-tint border-accent-primary shadow-card'
                    : 'bg-surface-subtle border-border-subtle hover:border-border-strong'
                }`}
              >
                <span
                  className={`font-display text-sm font-bold block ${
                    selected ? 'text-accent-tint-text' : 'text-text-primary'
                  }`}
                >
                  {level}
                </span>
                <span className="text-[11px] text-text-muted mt-0.5 block">
                  {DIFFICULTY_HINT[level]}
                </span>
              </button>
            );
          })}
        </div>
        <SelectField
          id="quiz-difficulty"
          value={config.difficulty}
          disabled={isGenerating}
          onChange={(e) =>
            onChangeConfig({ ...config, difficulty: e.target.value })
          }
          className="sr-only"
          aria-label="Difficulty"
        >
          {QUIZ_DIFFICULTIES.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </SelectField>
      </div>

      {/* Question Count Pills + Format */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="quiz-count"
            className="text-xs font-semibold text-text-secondary tracking-wide"
          >
            Number of Questions
          </label>
          <div className="flex items-center gap-2">
            {QUIZ_COUNTS.map((num) => {
              const selected = config.count === num;
              return (
                <button
                  key={num}
                  type="button"
                  disabled={isGenerating}
                  onClick={() => onChangeConfig({ ...config, count: num })}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer tabular-nums ${
                    selected
                      ? 'bg-accent-primary text-white border-accent-primary'
                      : 'bg-surface-subtle text-text-secondary border-border-subtle hover:text-text-primary'
                  }`}
                >
                  {num} Questions
                </button>
              );
            })}
          </div>
          <SelectField
            id="quiz-count"
            value={config.count}
            disabled={isGenerating}
            onChange={(e) =>
              onChangeConfig({ ...config, count: Number(e.target.value) })
            }
            className="sr-only"
            aria-label="Number of Questions"
          >
            {QUIZ_COUNTS.map((num) => (
              <option key={num} value={num}>
                {num} Questions
              </option>
            ))}
          </SelectField>
        </div>

        <div className="flex items-center justify-end">
          <Button
            id="generate-quiz-btn"
            variant="primary"
            size="lg"
            disabled={isGenerating}
            onClick={onGenerate}
            className="w-full sm:w-auto"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Generate Quiz</span>
          </Button>
        </div>
      </div>
    </Card>
  );
}
