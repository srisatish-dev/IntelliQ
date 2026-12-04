import { CAREER_CATALOG } from '../data/careerData';

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Computes compatibility scores, rankings, and personalized reasons for each
 * career in CAREER_CATALOG based on the student's profile.
 */
export function computeCareerRecommendations(profile) {
  const userSkills = profile.skills || {};
  const userInterests = new Set(profile.interests || []);

  const ranked = CAREER_CATALOG.map((career) => {
    // 1. Skill compatibility (55% weight)
    let skillRatioSum = 0;
    const matchedSkills = [];
    const developingSkills = [];

    for (const req of career.requiredSkills) {
      const current = userSkills[req.name] ?? 0;
      const ratio = Math.min(1, current / req.requiredLevel);
      skillRatioSum += ratio;

      if (current >= req.requiredLevel) {
        matchedSkills.push({ name: req.name, current, required: req.requiredLevel });
      } else if (current >= 45) {
        developingSkills.push({ name: req.name, current, required: req.requiredLevel });
      }
    }

    const skillScore =
      career.requiredSkills.length > 0
        ? (skillRatioSum / career.requiredSkills.length) * 100
        : 0;

    // 2. Interest & Domain alignment (30% weight)
    const interestMatches = career.matchingInterests.filter((i) =>
      userInterests.has(i)
    );
    const interestRatio =
      career.matchingInterests.length > 0
        ? interestMatches.length / career.matchingInterests.length
        : 0;
    const domainBonus = career.domain === profile.preferredDomain ? 1 : 0.25;
    const interestDomainScore = (interestRatio * 0.6 + domainBonus * 0.4) * 100;

    // 3. Education & Career Preference alignment (15% weight)
    const eduMatch = career.matchingEducation.includes(profile.education) ? 1 : 0.45;
    const prefMatch = career.preference === profile.careerPreference ? 1 : 0.4;
    const backgroundScore = (eduMatch * 0.55 + prefMatch * 0.45) * 100;

    const compatibilityScore = Math.round(
      skillScore * 0.55 + interestDomainScore * 0.3 + backgroundScore * 0.15
    );

    // Build personalized rationale bullets
    const reasons = [];
    if (matchedSkills.length > 0) {
      const topTwo = matchedSkills
        .slice(0, 2)
        .map((s) => `${s.name} (${s.current}%)`)
        .join(' and ');
      reasons.push(
        `Strong alignment with your existing proficiency in ${topTwo}.`
      );
    } else if (developingSkills.length > 0) {
      reasons.push(
        `Your foundation in ${developingSkills[0].name} (${developingSkills[0].current}%) gives you a practical starting point.`
      );
    }

    if (interestMatches.length > 0) {
      reasons.push(
        `Matches your stated interest in ${interestMatches.join(', ')}.`
      );
    }

    if (career.domain === profile.preferredDomain) {
      reasons.push(
        `Directly aligns with your preferred work domain (${profile.preferredDomain}).`
      );
    } else {
      reasons.push(
        `Pairs well with your ${profile.education} coursework while broadening your options in ${career.domain}.`
      );
    }

    return {
      ...career,
      compatibilityScore: Math.max(25, Math.min(98, compatibilityScore)),
      reasons,
      matchedCount: matchedSkills.length,
    };
  });

  return ranked.sort((a, b) => b.compatibilityScore - a.compatibilityScore);
}

export async function generateCareerRecommendations(profile) {
  await delay(380);
  return computeCareerRecommendations(profile);
}

/**
 * Compares the student's current skills against the selected career's requirements,
 * categorizing matching, partial, and missing skills with prioritized learning order.
 */
export function analyzeSkillGaps({ career, studentSkills = {} }) {
  if (!career) return null;

  const importanceWeight = {
    Critical: 3,
    High: 2,
    Medium: 1,
  };

  const comparisons = career.requiredSkills.map((req) => {
    const currentLevel = studentSkills[req.name] ?? 0;
    const gap = Math.max(0, req.requiredLevel - currentLevel);

    let status = 'Matching';
    if (currentLevel < 40) {
      status = 'Missing';
    } else if (currentLevel < req.requiredLevel) {
      status = 'Partial';
    }

    const priorityScore =
      gap * (importanceWeight[req.importance] || 1) +
      (status === 'Missing' ? 25 : 0);

    return {
      name: req.name,
      currentLevel,
      requiredLevel: req.requiredLevel,
      gap,
      status,
      importance: req.importance,
      whyImportant: req.whyImportant,
      priorityScore,
    };
  });

  const matchingSkills = comparisons.filter((c) => c.status === 'Matching');
  const partialSkills = comparisons.filter((c) => c.status === 'Partial');
  const missingSkills = comparisons.filter((c) => c.status === 'Missing');

  const readinessScore =
    comparisons.length > 0
      ? Math.round(
          (comparisons.reduce(
            (sum, c) => sum + Math.min(1, c.currentLevel / c.requiredLevel),
            0
          ) /
            comparisons.length) *
            100
        )
      : 0;

  const priorityOrder = [...partialSkills, ...missingSkills].sort(
    (a, b) => b.priorityScore - a.priorityScore
  );

  let gapSummary = `You already meet all ${comparisons.length} benchmark requirements for ${career.title}.`;
  if (priorityOrder.length > 0) {
    const topMissing = missingSkills.slice(0, 2).map((s) => s.name);
    const topPartial = partialSkills.slice(0, 2).map((s) => s.name);
    gapSummary = `You currently meet ${matchingSkills.length} of ${comparisons.length} core requirements (${readinessScore}% readiness) for ${career.title}. ${
      topMissing.length > 0
        ? `Prioritize learning missing skills (${topMissing.join(', ')})`
        : 'Focus on upskilling'
    }${
      topPartial.length > 0
        ? ` and strengthening ${topPartial.join(', ')}`
        : ''
    } to reach role readiness.`;
  }

  return {
    careerId: career.id,
    careerTitle: career.title,
    readinessScore,
    comparisons,
    matchingSkills,
    partialSkills,
    missingSkills,
    priorityOrder,
    gapSummary,
  };
}
