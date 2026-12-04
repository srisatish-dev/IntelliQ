import { FeatureScaffold } from '../../components/layout/FeatureScaffold';
import { findRouteMeta } from '../../data/navigation';

export function QuizEvaluatorPage() {
  const meta = findRouteMeta('/quiz');
  return (
    <FeatureScaffold
      routeMeta={meta}
      plannedScope="Will implement the 3-stage workflow: Quiz Setup (subject, difficulty, question type), Quiz Attempt (MCQ + descriptive), and Automated Evaluation."
      layoutSections={[
        {
          title: 'Quiz Workflow Workspace',
          subtitle: 'Step 1: Setup • Step 2: Attempt • Step 3: Evaluation Results',
          colSpan: 'lg:col-span-12',
          badge: '3-Stage Flow',
          placeholderTitle: 'Quiz generator and evaluator stages',
          placeholderDescription:
            'Interactive quiz configuration, question runner, and per-answer rubric feedback will be built in the feature phase.',
        },
      ]}
    />
  );
}
