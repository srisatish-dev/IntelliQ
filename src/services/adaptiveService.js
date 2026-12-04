/**
 * Pure adaptive learning engine analyzing quiz attempts, topic mastery,
 * prerequisites, weak areas, and formula problem-solving history.
 */

export function getSuggestedDifficulty(mastery) {
  if (mastery < 65) return 'Easy';
  if (mastery < 85) return 'Medium';
  return 'Hard';
}

export function classifyTopicStatus(mastery) {
  if (mastery >= 80) return 'Strong';
  if (mastery >= 65) return 'Developing';
  return 'Needs Revision';
}

export function buildAdaptivePlan({
  topicStats = [],
  quizHistory = [],
  formulaHistory = [],
}) {
  const byId = new Map(topicStats.map((item) => [item.id, item]));

  // Aggregate subject-wise mastery
  const subjectMap = new Map();
  for (const item of topicStats) {
    if (!subjectMap.has(item.subject)) {
      subjectMap.set(item.subject, { subject: item.subject, sum: 0, count: 0, topics: [] });
    }
    const group = subjectMap.get(item.subject);
    group.sum += item.mastery;
    group.count += 1;
    group.topics.push(item);
  }

  const subjectMastery = Array.from(subjectMap.values()).map((group) => {
    const avg = Math.round(group.sum / group.count);
    const weakest = [...group.topics].sort((a, b) => a.mastery - b.mastery)[0];
    const strongest = [...group.topics].sort((a, b) => b.mastery - a.mastery)[0];
    return {
      subject: group.subject,
      mastery: avg,
      status: classifyTopicStatus(avg),
      suggestedDifficulty: getSuggestedDifficulty(avg),
      strongestTopic: strongest?.topic || '',
      focusTopic: weakest && weakest.mastery < 80 ? weakest.topic : null,
    };
  });

  const strongTopics = topicStats
    .filter((t) => t.mastery >= 80)
    .sort((a, b) => b.mastery - a.mastery);

  const strugglingTopics = topicStats
    .filter((t) => t.mastery < 70)
    .sort((a, b) => a.mastery - b.mastery);

  const revisionQueue = topicStats
    .filter((t) => t.mastery < 80)
    .sort((a, b) => a.mastery - b.mastery);

  // Build prioritized recommendations respecting prerequisites
  const recommendations = [];
  const addedIds = new Set();

  for (const topicItem of revisionQueue) {
    // Check if any prerequisite itself is weak (< 70%)
    const weakPrereq = (topicItem.prerequisites || [])
      .map((pid) => byId.get(pid))
      .find((prereq) => prereq && prereq.mastery < 70);

    if (weakPrereq && !addedIds.has(weakPrereq.id)) {
      addedIds.add(weakPrereq.id);
      recommendations.push({
        id: `rec-${weakPrereq.id}`,
        topicId: weakPrereq.id,
        subject: weakPrereq.subject,
        topic: weakPrereq.topic,
        mastery: weakPrereq.mastery,
        priorityLabel: 'Revisit Fundamentals First',
        suggestedDifficulty: getSuggestedDifficulty(weakPrereq.mastery),
        isNumerical: weakPrereq.isNumerical,
        weakAreas: weakPrereq.weakAreas || [],
        rationale: `Prerequisite for "${topicItem.topic}". Current mastery is ${weakPrereq.mastery}%, so reinforcing these fundamentals first will prevent compounded mistakes in advanced topics.`,
      });
    }

    if (!addedIds.has(topicItem.id)) {
      addedIds.add(topicItem.id);
      const isStruggling = topicItem.mastery < 65;
      const latestWeakness = topicItem.weakAreas?.[0];
      recommendations.push({
        id: `rec-${topicItem.id}`,
        topicId: topicItem.id,
        subject: topicItem.subject,
        topic: topicItem.topic,
        mastery: topicItem.mastery,
        priorityLabel: isStruggling ? 'Priority Revision' : 'Targeted Practice',
        suggestedDifficulty: getSuggestedDifficulty(topicItem.mastery),
        isNumerical: topicItem.isNumerical,
        weakAreas: topicItem.weakAreas || [],
        rationale: latestWeakness
          ? `Recent quiz performance (${topicItem.lastScore ?? topicItem.mastery}%) flagged "${latestWeakness}". Practicing at ${getSuggestedDifficulty(topicItem.mastery)} difficulty is recommended.`
          : `Mastery sits at ${topicItem.mastery}%. A focused ${getSuggestedDifficulty(topicItem.mastery)} practice set will push this topic into Strong mastery.`,
      });
    }
  }

  // If all topics are >= 80%, recommend advancing the lowest strong topic to Hard challenge
  if (recommendations.length === 0 && topicStats.length > 0) {
    const nextChallenge = [...topicStats].sort((a, b) => a.mastery - b.mastery)[0];
    recommendations.push({
      id: `rec-${nextChallenge.id}`,
      topicId: nextChallenge.id,
      subject: nextChallenge.subject,
      topic: nextChallenge.topic,
      mastery: nextChallenge.mastery,
      priorityLabel: 'Advance to Mastery Challenge',
      suggestedDifficulty: 'Hard',
      isNumerical: nextChallenge.isNumerical,
      weakAreas: nextChallenge.weakAreas || [],
      rationale: `All tracked topics are in strong standing (>= 80%). Challenge yourself with Hard-level questions in ${nextChallenge.topic}.`,
    });
  }

  const overallMastery =
    topicStats.length > 0
      ? Math.round(
          topicStats.reduce((sum, item) => sum + item.mastery, 0) /
            topicStats.length
        )
      : 0;

  return {
    overallMastery,
    overallDifficulty: getSuggestedDifficulty(overallMastery),
    subjectMastery,
    strongTopics,
    strugglingTopics,
    recommendations: recommendations.slice(0, 4),
    recentQuizzes: quizHistory.slice(0, 4),
    recentFormulaPractice: formulaHistory.slice(0, 4),
  };
}
