import { Sparkles } from 'lucide-react';
import { Button, Card, FieldLabel, SelectField } from '../ui';
import {
  QUIZ_COUNTS,
  QUIZ_DIFFICULTIES,
  QUIZ_SUBJECTS,
} from '../../data/quizData';

/**
 * Step 1: Quiz Configuration form (Subject, Topic, Difficulty, Question Count & Type).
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
    <Card className="max-w-3xl flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-lg font-semibold text-text-primary">
          Configure Practice Quiz
        </h2>
        <p className="text-sm text-text-secondary">
          Select a subject, topic, and difficulty level. Answers are evaluated with detailed explanations and synced to Adaptive Learning.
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

        <FieldLabel label="Difficulty">
          <SelectField
            id="quiz-difficulty"
            value={config.difficulty}
            disabled={isGenerating}
            onChange={(e) =>
              onChangeConfig({ ...config, difficulty: e.target.value })
            }
          >
            {QUIZ_DIFFICULTIES.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </SelectField>
        </FieldLabel>

        <FieldLabel
          label="Number of Questions"
          hint="Adjusts if topic pool is smaller"
        >
          <SelectField
            id="quiz-count"
            value={config.count}
            disabled={isGenerating}
            onChange={(e) =>
              onChangeConfig({ ...config, count: Number(e.target.value) })
            }
          >
            {QUIZ_COUNTS.map((num) => (
              <option key={num} value={num}>
                {num} Questions
              </option>
            ))}
          </SelectField>
        </FieldLabel>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-text-secondary tracking-wide">
          Question Format
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex items-center gap-2.5 p-3 rounded-lg border border-accent-primary/50 bg-accent-tint/40 cursor-pointer">
            <input
              type="radio"
              name="quiz-type"
              checked
              readOnly
              className="accent-accent-primary"
            />
            <div className="flex flex-col">
              <span className="text-sm font-medium text-text-primary">
                Multiple Choice (MCQ)
              </span>
              <span className="text-xs text-text-secondary">
                Instant evaluation with step-by-step explanations
              </span>
            </div>
          </label>
        </div>
      </div>

      <div className="pt-2 border-t border-border-subtle flex items-center justify-end">
        <Button
          id="generate-quiz-btn"
          variant="primary"
          disabled={isGenerating}
          onClick={onGenerate}
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span>Generate Quiz</span>
        </Button>
      </div>
    </Card>
  );
}
