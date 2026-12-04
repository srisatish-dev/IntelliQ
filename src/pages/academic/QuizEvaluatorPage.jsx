import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LoadingState, PageHeader, Tabs } from '../../components/ui';
import { QuizSetupPanel } from '../../components/quiz/QuizSetupPanel';
import { QuizAttemptPanel } from '../../components/quiz/QuizAttemptPanel';
import { QuizResultsPanel } from '../../components/quiz/QuizResultsPanel';
import { useLearning } from '../../context/LearningContext';
import { findRouteMeta } from '../../data/navigation';
import { QUIZ_DIFFICULTIES, QUIZ_SUBJECTS } from '../../data/quizData';
import { evaluateQuizAttempt, generateQuiz } from '../../services/quizService';

export function QuizEvaluatorPage() {
  const routeMeta = findRouteMeta('/quiz');
  const [searchParams] = useSearchParams();
  const { recordQuizResult } = useLearning();

  const [stage, setStage] = useState('setup'); // 'setup' | 'attempt' | 'results'
  const [config, setConfig] = useState({
    subject: QUIZ_SUBJECTS[0].subject,
    topic: QUIZ_SUBJECTS[0].topics[0],
    difficulty: 'Medium',
    count: 5,
    questionType: 'Multiple Choice',
  });

  const [activeQuiz, setActiveQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [evaluation, setEvaluation] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Allow Adaptive Learning links to pre-fill Subject, Topic, and Difficulty
  useEffect(() => {
    const paramSubject = searchParams.get('subject');
    const paramTopic = searchParams.get('topic');
    const paramDiff = searchParams.get('difficulty');

    if (!paramSubject && !paramTopic && !paramDiff) return;

    const matchedSubject = QUIZ_SUBJECTS.find(
      (s) => s.subject.toLowerCase() === (paramSubject || '').toLowerCase()
    );

    if (matchedSubject) {
      const matchedTopic =
        matchedSubject.topics.find(
          (t) => t.toLowerCase() === (paramTopic || '').toLowerCase()
        ) || matchedSubject.topics[0];

      setConfig((prev) => ({
        ...prev,
        subject: matchedSubject.subject,
        topic: matchedTopic,
        difficulty: QUIZ_DIFFICULTIES.includes(paramDiff)
          ? paramDiff
          : prev.difficulty,
      }));
    }
  }, [searchParams]);

  const handleGenerateQuiz = async () => {
    setIsGenerating(true);
    try {
      const quiz = await generateQuiz(config);
      setActiveQuiz(quiz);
      setAnswers({});
      setEvaluation(null);
      setStage('attempt');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectAnswer = (questionId, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitQuiz = () => {
    if (!activeQuiz) return;
    const result = evaluateQuizAttempt({ quiz: activeQuiz, answers });
    setEvaluation(result);
    recordQuizResult(result);
    setStage('results');
  };

  const stageTabs = [
    { id: 'setup', label: '01 · Quiz Setup' },
    { id: 'attempt', label: '02 · Quiz Attempt' },
    { id: 'results', label: '03 · Evaluation Results' },
  ];

  const handleTabChange = (nextStage) => {
    if (nextStage === 'attempt' && !activeQuiz) return;
    if (nextStage === 'results' && !evaluation) return;
    setStage(nextStage);
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl w-full mx-auto">
      <PageHeader
        section={`${routeMeta.section} • ${routeMeta.groupLabel}`}
        title={routeMeta.label}
        description={routeMeta.description}
      />

      <div className="flex flex-wrap items-center justify-center sm:justify-between gap-3">
        <Tabs items={stageTabs} activeId={stage} onChange={handleTabChange} />
      </div>

      {isGenerating ? (
        <LoadingState message={`Generating ${config.difficulty} questions for ${config.topic}...`} />
      ) : stage === 'setup' ? (
        <QuizSetupPanel
          config={config}
          onChangeConfig={setConfig}
          onGenerate={handleGenerateQuiz}
          isGenerating={isGenerating}
        />
      ) : stage === 'attempt' && activeQuiz ? (
        <QuizAttemptPanel
          quiz={activeQuiz}
          answers={answers}
          onSelectAnswer={handleSelectAnswer}
          onSubmitQuiz={handleSubmitQuiz}
        />
      ) : evaluation ? (
        <QuizResultsPanel
          evaluation={evaluation}
          onRetakeNewQuiz={() => setStage('setup')}
        />
      ) : null}
    </div>
  );
}
