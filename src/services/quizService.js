import { QUIZ_QUESTION_BANK } from '../data/quizData';

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Selects and orders questions matching subject, topic, difficulty, and count.
 * Separated as an async service so Gemini API + FastAPI can replace it cleanly later.
 */
export async function generateQuiz({
  subject,
  topic = 'All Topics',
  difficulty = 'Medium',
  count = 5,
  questionType = 'Multiple Choice',
}) {
  await delay(420);

  const subjectPool = QUIZ_QUESTION_BANK.filter(
    (q) => q.subject === subject
  );

  const topicPool =
    topic && topic !== 'All Topics'
      ? subjectPool.filter((q) => q.topic === topic)
      : subjectPool;

  // Prefer matching difficulty first, then backfill from the same topic/subject pool
  const exactDifficulty = topicPool.filter((q) => q.difficulty === difficulty);
  const otherTopicPool = topicPool.filter((q) => q.difficulty !== difficulty);
  const otherSubjectPool = subjectPool.filter(
    (q) => !topicPool.some((t) => t.id === q.id)
  );

  const combined = [...exactDifficulty, ...otherTopicPool, ...otherSubjectPool];
  const selected = combined.slice(0, Math.min(count, combined.length));

  return {
    id: `quiz-${Date.now()}`,
    subject,
    topic,
    difficulty,
    questionType,
    requestedCount: count,
    questions: selected,
    createdAt: new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    }),
  };
}

/**
 * Evaluates all student selections deterministically and computes topic-wise
 * breakdown and specific weak areas for Adaptive Learning.
 */
export function evaluateQuizAttempt({ quiz, answers }) {
  const results = quiz.questions.map((question, index) => {
    const selectedIndex =
      typeof answers[question.id] === 'number' ? answers[question.id] : null;
    const isCorrect = selectedIndex === question.correctIndex;

    return {
      questionId: question.id,
      number: index + 1,
      prompt: question.prompt,
      topic: question.topic,
      subtopic: question.subtopic,
      options: question.options,
      selectedIndex,
      selectedText:
        selectedIndex !== null ? question.options[selectedIndex] : 'Not answered',
      correctIndex: question.correctIndex,
      correctText: question.options[question.correctIndex],
      isCorrect,
      explanation: question.explanation,
    };
  });

  const totalCount = results.length;
  const correctCount = results.filter((r) => r.isCorrect).length;
  const incorrectCount = totalCount - correctCount;
  const percentage =
    totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  // Topic-wise performance aggregation
  const topicBuckets = new Map();
  for (const item of results) {
    if (!topicBuckets.has(item.topic)) {
      topicBuckets.set(item.topic, {
        topic: item.topic,
        correct: 0,
        total: 0,
      });
    }
    const bucket = topicBuckets.get(item.topic);
    bucket.total += 1;
    if (item.isCorrect) bucket.correct += 1;
  }

  const topicBreakdown = Array.from(topicBuckets.values()).map((bucket) => ({
    ...bucket,
    percentage: Math.round((bucket.correct / bucket.total) * 100),
  }));

  const weakAreas = Array.from(
    new Set(
      results
        .filter((r) => !r.isCorrect && r.subtopic)
        .map((r) => r.subtopic)
    )
  );

  let summaryFeedback =
    'Solid mastery across these concepts. Consider advancing to harder problems.';
  if (percentage < 60) {
    summaryFeedback =
      'Foundational gaps detected. Review the missed explanations and practice at Easy difficulty before advancing.';
  } else if (percentage < 85) {
    summaryFeedback =
      'Good progress with a few targeted gaps. Reviewing the highlighted subtopics below will raise your accuracy.';
  }

  return {
    quizId: quiz.id,
    subject: quiz.subject,
    topic: quiz.topic,
    difficulty: quiz.difficulty,
    totalCount,
    correctCount,
    incorrectCount,
    percentage,
    topicBreakdown,
    weakAreas,
    summaryFeedback,
    results,
  };
}
