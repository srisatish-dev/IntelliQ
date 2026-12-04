import { createContext, useContext, useMemo, useState } from 'react';
import {
  INITIAL_FORMULA_HISTORY,
  INITIAL_QUIZ_HISTORY,
  INITIAL_TOPIC_STATS,
} from '../data/learningSeedData';
import { DEFAULT_CAREER_PROFILE } from '../data/careerData';
import { buildAdaptivePlan } from '../services/adaptiveService';
import { buildLearningAnalytics } from '../services/analyticsService';
import {
  analyzeSkillGaps,
  computeCareerRecommendations,
} from '../services/careerService';
import { buildPersonalizedRoadmap } from '../services/roadmapService';

const LearningContext = createContext(null);

export function LearningProvider({ children }) {
  const [topicStats, setTopicStats] = useState(INITIAL_TOPIC_STATS);
  const [quizHistory, setQuizHistory] = useState(INITIAL_QUIZ_HISTORY);
  const [formulaHistory, setFormulaHistory] = useState(INITIAL_FORMULA_HISTORY);

  // Career Recommendation & Skill Gap shared state (preserved for Personalized Roadmap)
  const [careerProfile, setCareerProfile] = useState(DEFAULT_CAREER_PROFILE);
  const [careerRecommendations, setCareerRecommendations] = useState(() =>
    computeCareerRecommendations(DEFAULT_CAREER_PROFILE)
  );
  const [selectedCareerId, setSelectedCareerId] = useState(
    () => computeCareerRecommendations(DEFAULT_CAREER_PROFILE)[0]?.id || 'ml-engineer'
  );
  const [completedTaskIds, setCompletedTaskIds] = useState({});

  const adaptivePlan = useMemo(
    () =>
      buildAdaptivePlan({
        topicStats,
        quizHistory,
        formulaHistory,
      }),
    [topicStats, quizHistory, formulaHistory]
  );

  const learningAnalytics = useMemo(
    () =>
      buildLearningAnalytics({
        topicStats,
        quizHistory,
        formulaHistory,
      }),
    [topicStats, quizHistory, formulaHistory]
  );

  const selectedCareer = useMemo(
    () =>
      careerRecommendations.find((c) => c.id === selectedCareerId) ||
      careerRecommendations[0] ||
      null,
    [careerRecommendations, selectedCareerId]
  );

  const skillGapAnalysis = useMemo(
    () =>
      analyzeSkillGaps({
        career: selectedCareer,
        studentSkills: careerProfile.skills,
      }),
    [selectedCareer, careerProfile.skills]
  );

  const personalizedRoadmap = useMemo(
    () =>
      buildPersonalizedRoadmap({
        career: selectedCareer,
        skillGapAnalysis,
      }),
    [selectedCareer, skillGapAnalysis]
  );

  const roadmapProgress = useMemo(() => {
    if (!personalizedRoadmap) {
      return { completedCount: 0, totalCount: 0, percentage: 0 };
    }
    const allTasks = personalizedRoadmap.phases.flatMap((p) => p.tasks);
    const totalCount = allTasks.length;
    const completedCount = allTasks.filter((t) =>
      Boolean(completedTaskIds[t.id])
    ).length;
    const percentage =
      totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    return { completedCount, totalCount, percentage };
  }, [personalizedRoadmap, completedTaskIds]);

  const recordQuizResult = (evaluation) => {
    const entry = {
      id: `quiz-${Date.now()}`,
      subject: evaluation.subject,
      topic: evaluation.topic,
      difficulty: evaluation.difficulty,
      score: evaluation.correctCount,
      total: evaluation.totalCount,
      percentage: evaluation.percentage,
      weakAreas: evaluation.weakAreas,
      timestamp: 'Just now',
    };

    setQuizHistory((prev) => [entry, ...prev]);

    setTopicStats((prev) => {
      const idx = prev.findIndex(
        (t) =>
          t.topic.toLowerCase() === evaluation.topic.toLowerCase() ||
          (evaluation.topic === 'All Topics' &&
            t.subject.toLowerCase() === evaluation.subject.toLowerCase())
      );

      if (idx === -1) {
        const newTopic = {
          id: evaluation.topic.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          subject: evaluation.subject,
          topic: evaluation.topic,
          mastery: evaluation.percentage,
          attempts: 1,
          correctCount: evaluation.correctCount,
          totalCount: evaluation.totalCount,
          lastScore: evaluation.percentage,
          prerequisites: [],
          isNumerical:
            evaluation.subject === 'Linear Algebra' ||
            evaluation.subject === 'Physics & Calculus',
          weakAreas: evaluation.weakAreas,
          lastActivity: `Quiz scored ${evaluation.percentage}% • Just now`,
        };
        return [newTopic, ...prev];
      }

      return prev.map((item, i) => {
        const topicBreakdown = evaluation.topicBreakdown?.find(
          (b) => b.topic.toLowerCase() === item.topic.toLowerCase()
        );

        if (i !== idx && !topicBreakdown) return item;

        const earnedPct = topicBreakdown
          ? topicBreakdown.percentage
          : evaluation.percentage;
        const earnedCorrect = topicBreakdown
          ? topicBreakdown.correct
          : evaluation.correctCount;
        const earnedTotal = topicBreakdown
          ? topicBreakdown.total
          : evaluation.totalCount;

        const updatedMastery = Math.max(
          15,
          Math.min(100, Math.round(item.mastery * 0.45 + earnedPct * 0.55))
        );

        const mergedWeakAreas =
          earnedPct >= 85
            ? []
            : Array.from(
                new Set([
                  ...evaluation.weakAreas,
                  ...(earnedPct < 70 ? item.weakAreas : []),
                ])
              ).slice(0, 3);

        return {
          ...item,
          mastery: updatedMastery,
          attempts: item.attempts + 1,
          correctCount: item.correctCount + earnedCorrect,
          totalCount: item.totalCount + earnedTotal,
          lastScore: earnedPct,
          weakAreas: mergedWeakAreas,
          lastActivity: `Quiz scored ${earnedPct}% • Just now`,
        };
      });
    });
  };

  const recordFormulaPractice = ({
    domain,
    topic,
    problemSummary,
    finalAnswer,
  }) => {
    const entry = {
      id: `formula-${Date.now()}`,
      domain,
      topic: topic || domain,
      problemSummary,
      finalAnswer,
      timestamp: 'Just now',
    };

    setFormulaHistory((prev) => [entry, ...prev]);

    if (topic) {
      setTopicStats((prev) =>
        prev.map((item) => {
          if (item.topic.toLowerCase() !== topic.toLowerCase()) return item;
          const boosted = Math.min(100, item.mastery + 3);
          return {
            ...item,
            mastery: boosted,
            lastActivity: 'Formula solved step-by-step • Just now',
          };
        })
      );
    }
  };

  const updateCareerProfileAndMatches = (nextProfile, rankedMatches) => {
    setCareerProfile(nextProfile);
    const computed = rankedMatches || computeCareerRecommendations(nextProfile);
    setCareerRecommendations(computed);
    if (computed.length > 0 && !computed.some((c) => c.id === selectedCareerId)) {
      setSelectedCareerId(computed[0].id);
    }
  };

  const updateSkillProficiency = (skillName, level) => {
    setCareerProfile((prev) => {
      const updated = {
        ...prev,
        skills: {
          ...prev.skills,
          [skillName]: Math.max(0, Math.min(100, Number(level) || 0)),
        },
      };
      setCareerRecommendations(computeCareerRecommendations(updated));
      return updated;
    });
  };

  const toggleRoadmapTask = (taskId) => {
    setCompletedTaskIds((prev) => ({
      ...prev,
      [taskId]: !prev[taskId],
    }));
  };

  const toggleRoadmapPhase = (taskIds, markDone) => {
    setCompletedTaskIds((prev) => {
      const next = { ...prev };
      for (const id of taskIds) {
        next[id] = markDone;
      }
      return next;
    });
  };

  const resetLearningData = () => {
    setTopicStats(INITIAL_TOPIC_STATS);
    setQuizHistory(INITIAL_QUIZ_HISTORY);
    setFormulaHistory(INITIAL_FORMULA_HISTORY);
  };

  const value = {
    topicStats,
    quizHistory,
    formulaHistory,
    adaptivePlan,
    learningAnalytics,
    recordQuizResult,
    recordFormulaPractice,
    resetLearningData,
    careerProfile,
    careerRecommendations,
    selectedCareerId,
    selectedCareer,
    skillGapAnalysis,
    personalizedRoadmap,
    roadmapProgress,
    completedTaskIds,
    toggleRoadmapTask,
    toggleRoadmapPhase,
    setSelectedCareerId,
    updateCareerProfileAndMatches,
    updateSkillProficiency,
  };

  return (
    <LearningContext.Provider value={value}>{children}</LearningContext.Provider>
  );
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning must be used inside LearningProvider');
  }
  return ctx;
}
