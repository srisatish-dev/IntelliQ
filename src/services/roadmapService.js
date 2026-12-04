/**
 * Skill-gap-driven Personalized Roadmap generator.
 * Builds learning phases strictly around missing and partially developed skills
 * from Skill Gap Analysis, skipping already-mastered skills from new instruction.
 */

const SKILL_PHASE_BLUEPRINTS = {
  // Phase 1: Mathematical, Data & CS Foundations
  'Linear Algebra & Calculus': {
    phaseTier: 1,
    objectives: [
      'Master matrix operations, eigenvalues/eigenvectors, and multivariable gradients.',
      'Connect linear transformations directly to ML optimization and PCA.',
    ],
    tasks: [
      {
        label: 'Simplify Eigenvalues & Eigenvectors in Concept Map',
        linkedRoute: '/concepts',
        linkedLabel: 'Concept Map',
      },
      {
        label: 'Solve 2×2 matrix eigenvalue derivations step-by-step',
        linkedRoute: '/formula-solver?topic=Eigenvalues',
        linkedLabel: 'Formula Solver',
      },
      {
        label: 'Score 80%+ on a Medium Linear Algebra practice quiz',
        linkedRoute: '/quiz?subject=Linear%20Algebra&topic=Eigenvalues%20%26%20Eigenvectors&difficulty=Medium',
        linkedLabel: 'Practice Quiz',
      },
    ],
  },
  'Statistics & Experimentation': {
    phaseTier: 1,
    objectives: [
      'Design statistically sound A/B tests, confidence intervals, and hypothesis tests.',
      'Detect p-hacking, sample bias, and variance inflation in experiments.',
    ],
    tasks: [
      {
        label: 'Review hypothesis testing & Bayes probability with AI Tutor',
        linkedRoute: '/tutor',
        linkedLabel: 'AI Tutor',
      },
      {
        label: 'Analyze experiment metrics and probability trade-offs',
        linkedRoute: '/concepts',
        linkedLabel: 'Concept Map',
      },
    ],
  },
  SQL: {
    phaseTier: 1,
    objectives: [
      'Write analytical window functions, multi-table CTEs, and indexed aggregations.',
      'Optimize slow analytical queries using execution plan inspection.',
    ],
    tasks: [
      {
        label: 'Practice relational joins, CTEs, and window aggregations with AI Tutor',
        linkedRoute: '/tutor',
        linkedLabel: 'AI Tutor',
      },
      {
        label: 'Upload SQL cheat-sheet notes and summarize key query patterns',
        linkedRoute: '/materials',
        linkedLabel: 'Study Material',
      },
    ],
  },
  'Data Structures & Algorithms': {
    phaseTier: 1,
    objectives: [
      'Strengthen graph traversal, dynamic programming, and time-complexity reasoning.',
      'Write memory- and latency-efficient data processing pipelines.',
    ],
    tasks: [
      {
        label: 'Review Dynamic Programming & Graph Shortest Paths in Concept Map',
        linkedRoute: '/concepts',
        linkedLabel: 'Concept Map',
      },
      {
        label: 'Complete a Medium DSA practice assessment',
        linkedRoute: '/quiz?subject=Data%20Structures%20%26%20Algorithms&difficulty=Medium',
        linkedLabel: 'Practice Quiz',
      },
    ],
  },
  Python: {
    phaseTier: 1,
    objectives: [
      'Write clean, modular Python using typing, list comprehensions, and vectorization.',
    ],
    tasks: [
      {
        label: 'Practice Pythonic data structures and error handling with AI Tutor',
        linkedRoute: '/tutor',
        linkedLabel: 'AI Tutor',
      },
    ],
  },

  // Phase 2: Core Role Technical Stack
  'Scikit-Learn & Classical ML': {
    phaseTier: 2,
    objectives: [
      'Build leak-free preprocessing + cross-validation pipelines in Scikit-Learn.',
      'Compare linear, tree-based, and regularized models systematically.',
    ],
    tasks: [
      {
        label: 'Review Bias-Variance Tradeoff and regularization with AI Tutor',
        linkedRoute: '/tutor',
        linkedLabel: 'AI Tutor',
      },
      {
        label: 'Take a Machine Learning foundations evaluation quiz',
        linkedRoute: '/quiz?subject=Machine%20Learning&difficulty=Medium',
        linkedLabel: 'Practice Quiz',
      },
    ],
  },
  PyTorch: {
    phaseTier: 2,
    objectives: [
      'Build custom Dataset/DataLoader pipelines and nn.Module architectures.',
      'Write clean forward/backward training loops and debug gradient flow.',
    ],
    tasks: [
      {
        label: 'Connect Backpropagation math to PyTorch autograd via Concept Map',
        linkedRoute: '/concepts',
        linkedLabel: 'Concept Map',
      },
      {
        label: 'Pass a Medium Machine Learning Backpropagation quiz',
        linkedRoute: '/quiz?subject=Machine%20Learning&topic=Backpropagation%20%26%20Chain%20Rule&difficulty=Medium',
        linkedLabel: 'Practice Quiz',
      },
      {
        label: 'Implement and train a PyTorch image or tabular classifier milestone',
        linkedRoute: '/tutor',
        linkedLabel: 'Ask Tutor',
      },
    ],
  },
  'FastAPI & REST APIs': {
    phaseTier: 2,
    objectives: [
      'Design typed REST endpoints with Pydantic validation and async handlers.',
      'Structure clean service layers with error handling and OpenAPI schemas.',
    ],
    tasks: [
      {
        label: 'Walk through FastAPI dependency injection & async patterns with AI Tutor',
        linkedRoute: '/tutor',
        linkedLabel: 'AI Tutor',
      },
      {
        label: 'Build a health-checked inference or CRUD API endpoint',
        linkedRoute: '/tutor',
        linkedLabel: 'Ask Tutor',
      },
    ],
  },
  'React & TypeScript': {
    phaseTier: 2,
    objectives: [
      'Architect reusable UI components with predictable state and typed props.',
      'Handle async loading, error, and responsive accessibility states cleanly.',
    ],
    tasks: [
      {
        label: 'Review React state patterns & component composition with AI Tutor',
        linkedRoute: '/tutor',
        linkedLabel: 'AI Tutor',
      },
      {
        label: 'Connect a frontend dashboard view to structured API responses',
        linkedRoute: '/tutor',
        linkedLabel: 'Ask Tutor',
      },
    ],
  },

  // Phase 3: Production Engineering, Tooling & Deployment
  'Docker & Containers': {
    phaseTier: 3,
    objectives: [
      'Write multi-stage Dockerfiles for lean, reproducible application containers.',
      'Run multi-service local stacks with environment isolation and health checks.',
    ],
    tasks: [
      {
        label: 'Learn container layers, caching, and multi-stage builds with AI Tutor',
        linkedRoute: '/tutor',
        linkedLabel: 'AI Tutor',
      },
      {
        label: 'Containerize your application service and verify reproducible startup',
        linkedRoute: '/tutor',
        linkedLabel: 'Ask Tutor',
      },
    ],
  },
  'MLOps & CI/CD': {
    phaseTier: 3,
    objectives: [
      'Automate testing, model/artifact versioning, and CI/CD deployment workflows.',
      'Monitor inference latency, data drift, and regression thresholds.',
    ],
    tasks: [
      {
        label: 'Map out experiment tracking, model registry, and CI/CD flow',
        linkedRoute: '/concepts',
        linkedLabel: 'Concept Map',
      },
      {
        label: 'Set up automated evaluation gates before production deployment',
        linkedRoute: '/tutor',
        linkedLabel: 'Ask Tutor',
      },
    ],
  },
  'Git & Collaboration': {
    phaseTier: 3,
    objectives: [
      'Use clean feature branching, pull request reviews, and rebase workflows.',
    ],
    tasks: [
      {
        label: 'Review Git branching, rebasing, and conflict resolution with AI Tutor',
        linkedRoute: '/tutor',
        linkedLabel: 'AI Tutor',
      },
    ],
  },
};

const TIER_META = {
  1: {
    title: 'Foundations & Prerequisite Readiness',
    outcome:
      'Close foundational math, data, and algorithmic gaps so advanced frameworks build on solid fundamentals.',
  },
  2: {
    title: 'Core Role Technical Stack',
    outcome:
      'Gain hands-on fluency in the primary frameworks and engineering tools required for the role.',
  },
  3: {
    title: 'Production Tooling & Deployment',
    outcome:
      'Package, automate, and ship reliable systems ready for team collaboration and production scale.',
  },
};

function estimateWeeksForTier(skillsInTier) {
  if (skillsInTier.length === 0) return 1;
  const totalGap = skillsInTier.reduce((sum, s) => sum + s.gap, 0);
  return Math.max(2, Math.min(6, Math.ceil(totalGap / 28)));
}

/**
 * Generates a personalized, gap-driven roadmap from the selected career and Skill Gap Analysis.
 */
export function buildPersonalizedRoadmap({ career, skillGapAnalysis }) {
  if (!career || !skillGapAnalysis) return null;

  const { matchingSkills, priorityOrder, readinessScore } = skillGapAnalysis;

  // Group only the skills with gaps (missing or partial) into prerequisite-ordered tiers
  const tierGroups = { 1: [], 2: [], 3: [] };
  for (const gapSkill of priorityOrder) {
    const blueprint = SKILL_PHASE_BLUEPRINTS[gapSkill.name];
    const tier = blueprint?.phaseTier || 2;
    tierGroups[tier].push(gapSkill);
  }

  const phases = [];
  let phaseIndex = 1;

  for (const tierNum of [1, 2, 3]) {
    const skills = tierGroups[tierNum];
    if (skills.length === 0) continue;

    const meta = TIER_META[tierNum];
    const objectives = [];
    const tasks = [];

    for (const skill of skills) {
      const blueprint = SKILL_PHASE_BLUEPRINTS[skill.name];
      if (blueprint?.objectives) {
        objectives.push(...blueprint.objectives);
      } else {
        objectives.push(
          `Raise ${skill.name} from ${skill.currentLevel}% to target ${skill.requiredLevel}%.`
        );
      }

      if (blueprint?.tasks) {
        blueprint.tasks.forEach((task, idx) => {
          tasks.push({
            id: `${career.id}-t${tierNum}-${skill.name
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')}-${idx}`,
            skillName: skill.name,
            label: task.label,
            linkedRoute: task.linkedRoute,
            linkedLabel: task.linkedLabel,
          });
        });
      } else {
        tasks.push({
          id: `${career.id}-t${tierNum}-${skill.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')}-0`,
          skillName: skill.name,
          label: `Practice ${skill.name} fundamentals to close the ${skill.gap}% gap`,
          linkedRoute: '/tutor',
          linkedLabel: 'AI Tutor',
        });
      }
    }

    phases.push({
      id: `${career.id}-phase-${phaseIndex}`,
      phaseNumber: phaseIndex,
      title: meta.title,
      durationWeeks: estimateWeeksForTier(skills),
      skills,
      objectives: Array.from(new Set(objectives)).slice(0, 4),
      expectedOutcome: meta.outcome,
      tasks,
    });

    phaseIndex += 1;
  }

  // Final Capstone Phase tailored to the career & closing the student's actual gaps
  const gapSkillNames = priorityOrder.slice(0, 3).map((s) => s.name);
  phases.push({
    id: `${career.id}-capstone`,
    phaseNumber: phaseIndex,
    title: `${career.title} Applied Capstone`,
    durationWeeks: 2,
    skills: [],
    isCapstone: true,
    objectives: [
      `Integrate ${
        gapSkillNames.length > 0
          ? gapSkillNames.join(', ')
          : career.knowledgeAreas.slice(0, 2).join(' and ')
      } into one end-to-end project.`,
      'Demonstrate job-ready problem solving, documentation, and measurable evaluation metrics.',
    ],
    expectedOutcome: `A portfolio-ready ${career.title} project proving you have closed your priority skill gaps.`,
    tasks: [
      {
        id: `${career.id}-capstone-design`,
        skillName: career.title,
        label: `Scope and architect an end-to-end ${career.title} capstone project`,
        linkedRoute: '/tutor',
        linkedLabel: 'Plan with Tutor',
      },
      {
        id: `${career.id}-capstone-verify`,
        skillName: career.title,
        label: 'Validate core concepts with a Hard-difficulty assessment check',
        linkedRoute: '/quiz',
        linkedLabel: 'Final Assessment',
      },
    ],
  });

  const totalWeeks = phases.reduce((sum, p) => sum + p.durationWeeks, 0);

  return {
    careerId: career.id,
    careerTitle: career.title,
    readinessScore,
    exemptSkills: matchingSkills,
    gapCount: priorityOrder.length,
    totalWeeks,
    phases,
  };
}
