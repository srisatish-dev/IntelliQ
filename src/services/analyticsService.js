/**
 * Learning Progress & Weakness Analyzer computation service.
 * Derives all metrics, trends, difficulties, and suggestions directly from
 * live topicStats, quizHistory, and formulaHistory in LearningContext.
 */

export function buildLearningAnalytics({
  topicStats = [],
  quizHistory = [],
  formulaHistory = [],
}) {
  const overallProgress =
    topicStats.length > 0
      ? Math.round(
          topicStats.reduce((sum, item) => sum + item.mastery, 0) /
            topicStats.length
        )
      : 0;

  const totalCorrect = quizHistory.reduce((sum, q) => sum + (q.score || 0), 0);
  const totalQuestions = quizHistory.reduce((sum, q) => sum + (q.total || 0), 0);

  const averageQuizScore =
    quizHistory.length > 0
      ? Number(
          (
            quizHistory.reduce((sum, q) => sum + q.percentage, 0) /
            quizHistory.length
          ).toFixed(1)
        )
      : 0;

  // Subject-wise aggregation
  const subjectBuckets = new Map();
  for (const item of topicStats) {
    if (!subjectBuckets.has(item.subject)) {
      subjectBuckets.set(item.subject, {
        subject: item.subject,
        masterySum: 0,
        topicCount: 0,
        correct: 0,
        total: 0,
      });
    }
    const bucket = subjectBuckets.get(item.subject);
    bucket.masterySum += item.mastery;
    bucket.topicCount += 1;
    bucket.correct += item.correctCount || 0;
    bucket.total += item.totalCount || 0;
  }

  const subjectPerformance = Array.from(subjectBuckets.values())
    .map((b) => {
      const mastery = Math.round(b.masterySum / b.topicCount);
      const accuracy =
        b.total > 0 ? Math.round((b.correct / b.total) * 100) : mastery;
      return {
        subject: b.subject,
        mastery,
        accuracy,
        topicCount: b.topicCount,
        status:
          mastery >= 80
            ? 'Strong'
            : mastery >= 65
              ? 'On Track'
              : 'Needs Attention',
      };
    })
    .sort((a, b) => b.mastery - a.mastery);

  // Chronological quiz trend (quizHistory is newest-first, so reverse for chart)
  const chronologicalQuizzes = [...quizHistory].reverse();
  const trendSeries = chronologicalQuizzes.slice(-8).map((q, idx) => ({
    id: q.id,
    label: `Q${idx + 1}`,
    topic: q.topic,
    subject: q.subject,
    percentage: q.percentage,
    scoreLabel: `${q.score}/${q.total}`,
    timestamp: q.timestamp,
  }));

  let trendDelta = 0;
  let trendStatus = 'Stable';
  if (trendSeries.length >= 2) {
    trendDelta =
      trendSeries[trendSeries.length - 1].percentage - trendSeries[0].percentage;
    if (trendDelta >= 5) trendStatus = 'Improving';
    else if (trendDelta <= -5) trendStatus = 'Declining';
  }

  // Topic-level strengths, weaknesses, and per-topic trend classification
  const topicInsights = topicStats.map((t) => {
    const accuracy =
      t.totalCount > 0 ? Math.round((t.correctCount / t.totalCount) * 100) : t.mastery;
    const delta =
      typeof t.lastScore === 'number' ? t.lastScore - t.mastery : 0;

    let direction = 'stable';
    if (delta >= 5) direction = 'improving';
    else if (delta <= -5) direction = 'declining';

    return {
      ...t,
      accuracy,
      direction,
      delta,
      classification:
        t.mastery >= 80 ? 'Strong' : t.mastery >= 65 ? 'Developing' : 'Weak',
    };
  });

  const strongTopics = topicInsights
    .filter((t) => t.classification === 'Strong')
    .sort((a, b) => b.mastery - a.mastery);

  const weakTopics = topicInsights
    .filter((t) => t.classification === 'Weak' || (t.weakAreas && t.weakAreas.length > 0 && t.mastery < 75))
    .sort((a, b) => a.mastery - b.mastery);

  const improvingTopics = topicInsights.filter((t) => t.direction === 'improving');
  const decliningTopics = topicInsights.filter((t) => t.direction === 'declining');

  // Collect recurring mistakes / learning difficulties
  const weaknessList = [];
  for (const t of topicInsights) {
    for (const area of t.weakAreas || []) {
      weaknessList.push({
        id: `${t.id}-${area}`,
        topic: t.topic,
        subject: t.subject,
        mastery: t.mastery,
        difficultyArea: area,
        direction: t.direction,
        severity: t.mastery < 65 ? 'High Priority' : 'Moderate',
      });
    }
  }
  weaknessList.sort((a, b) => a.mastery - b.mastery);

  // Synthesize actionable narrative diagnostics & improvement suggestions
  const topSubject = subjectPerformance[0];
  const lowestSubject = subjectPerformance[subjectPerformance.length - 1];
  const primaryWeakTopic = weakTopics[0];

  const diagnosticSummary = primaryWeakTopic
    ? `Your strongest momentum is in ${topSubject?.subject} (${topSubject?.mastery}%), while ${lowestSubject?.subject} (${lowestSubject?.mastery}%) is holding back overall readiness. Specifically, "${primaryWeakTopic.topic}" (${primaryWeakTopic.mastery}%) shows recurring difficulty around ${primaryWeakTopic.weakAreas?.[0] || 'core problem steps'}.`
    : `All tracked topics are performing well (${overallProgress}% overall mastery) with ${averageQuizScore}% quiz accuracy across ${quizHistory.length} assessments.`;

  const suggestions = [];
  if (primaryWeakTopic) {
    suggestions.push({
      id: 'sug-1',
      title: `Revise ${primaryWeakTopic.topic} fundamentals`,
      reason: `Lowest mastery (${primaryWeakTopic.mastery}%)${
        primaryWeakTopic.weakAreas?.[0]
          ? ` with repeated misses in "${primaryWeakTopic.weakAreas[0]}"`
          : ''
      }.`,
      ctaLabel: 'Review Concept Map',
      to: '/concepts',
    });
  }
  if (decliningTopics.length > 0) {
    const dec = decliningTopics[0];
    suggestions.push({
      id: 'sug-2',
      title: `Stabilize declining accuracy in ${dec.topic}`,
      reason: `Most recent score (${dec.lastScore}%) dropped below your topic baseline (${dec.mastery}%).`,
      ctaLabel: 'Take Easy Practice Quiz',
      to: `/quiz?subject=${encodeURIComponent(dec.subject)}&topic=${encodeURIComponent(dec.topic)}&difficulty=Easy`,
    });
  }
  const numericalWeak = weakTopics.find((t) => t.isNumerical);
  if (numericalWeak) {
    suggestions.push({
      id: 'sug-3',
      title: `Walk through ${numericalWeak.topic} step-by-step`,
      reason: 'Practicing variable extraction and derivations builds formula accuracy.',
      ctaLabel: 'Open Formula Solver',
      to: `/formula-solver?topic=${encodeURIComponent(numericalWeak.topic)}`,
    });
  }

  return {
    overallProgress,
    averageQuizScore,
    totalCorrect,
    totalQuestions,
    assessmentCount: quizHistory.length,
    activitiesCompleted: quizHistory.length + formulaHistory.length,
    subjectPerformance,
    trendSeries,
    trendDelta,
    trendStatus,
    strongTopics,
    weakTopics,
    improvingTopics,
    decliningTopics,
    weaknessList,
    recentAssessments: quizHistory.slice(0, 6),
    diagnosticSummary,
    suggestions,
  };
}
