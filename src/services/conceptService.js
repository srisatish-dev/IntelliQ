import { CONCEPT_LIBRARY } from '../data/conceptData';

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function matchPresetKey(conceptText = '') {
  const q = conceptText.toLowerCase();
  if (q.includes('eigen')) return 'eigenvalues';
  if (q.includes('backprop') || q.includes('gradient') || q.includes('neural')) {
    return 'backpropagation';
  }
  if (q.includes('dynamic') || q.includes('memoiz') || q.includes('dp')) {
    return 'dynamic-programming';
  }
  if (q.includes('virtual') || q.includes('paging') || q.includes('page fault') || q.includes('tlb')) {
    return 'virtual-memory';
  }
  return null;
}

function buildCustomConcept({ concept, subject, difficulty }) {
  const title = concept.trim();
  const cleanSubject =
    subject && subject !== 'All Subjects' ? subject : 'General Academics';

  const depthIntro =
    difficulty === 'rigorous'
      ? `At a rigorous level, ${title} is defined by its formal assumptions, invariant properties, and exact boundary conditions within ${cleanSubject}.`
      : difficulty === 'standard'
        ? `In ${cleanSubject}, ${title} serves as a core building block that connects foundational principles to practical problem-solving.`
        : `Think of ${title} as a clear cause-and-effect rule in ${cleanSubject}: instead of memorizing steps blindly, focus on what input enters, how it transforms, and what output is guaranteed.`;

  return {
    id: `custom-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    title,
    subject: cleanSubject,
    difficulty,
    oneLineSummary: `Structured simplification and concept map for ${title} in ${cleanSubject}.`,
    explanation: {
      paragraphs: [
        depthIntro,
        `Breaking ${title} into smaller pieces reveals two prerequisite ideas you rely on first, two internal subtopics that explain how it works, and two downstream concepts it unlocks.`,
      ],
      analogy: `Approach ${title} like a blueprint: verify the foundational parts first, trace one small example through the core mechanism, then connect it to real applications.`,
      formula: `${title}: Prerequisites  →  Core Mechanism  →  Downstream Applications`,
    },
    prerequisites: [
      {
        id: 'foundational-definitions',
        title: `${cleanSubject} Foundations`,
        readiness: 'review',
        reason: `Provides the core vocabulary and notation used throughout ${title}.`,
      },
      {
        id: 'problem-modeling',
        title: 'Input–Output Modeling',
        readiness: 'mastered',
        reason: `Helps translate word descriptions of ${title} into structured steps.`,
      },
    ],
    subtopics: [
      {
        id: 'core-mechanism',
        title: `Core Mechanism of ${title}`,
        role: 'Mechanism',
        summary: `How ${title} transforms inputs or states step-by-step.`,
      },
      {
        id: 'edge-cases',
        title: 'Constraints & Edge Cases',
        role: 'Verification',
        summary: `Boundary conditions where ${title} behaves differently or requires caution.`,
      },
    ],
    relatedConcepts: [
      {
        id: 'applied-problems',
        title: `Applied ${cleanSubject} Problems`,
        relationship: 'Applied in',
        summary: `Real coursework and exam problems that use ${title} directly.`,
      },
      {
        id: 'advanced-extensions',
        title: `Advanced Extensions of ${title}`,
        relationship: 'Extends to',
        summary: `Higher-level generalizations built on top of ${title}.`,
      },
    ],
    graph: {
      nodes: [
        {
          id: 'foundational-definitions',
          label: `${cleanSubject} Basics`,
          category: 'prerequisite',
          shortTag: 'Prerequisite',
          relationshipNote: `Prerequisite vocabulary and notation needed before studying ${title}.`,
          explanation: `Establishes the basic terms, units, and assumptions behind ${title}.`,
        },
        {
          id: 'problem-modeling',
          label: 'Input–Output Modeling',
          category: 'prerequisite',
          shortTag: 'Prerequisite',
          relationshipNote: `Helps frame what ${title} takes in and produces.`,
          explanation: `Separates known parameters from unknown results before applying ${title}.`,
        },
        {
          id: 'core-concept',
          label: title,
          category: 'core',
          shortTag: 'Core Concept',
          relationshipNote: `Central concept currently selected for simplification.`,
          explanation: depthIntro,
        },
        {
          id: 'core-mechanism',
          label: 'Core Mechanism',
          category: 'subtopic',
          shortTag: 'Subtopic',
          relationshipNote: `Internal working step inside ${title}.`,
          explanation: `Explains the step-by-step transformation performed by ${title}.`,
        },
        {
          id: 'edge-cases',
          label: 'Edge Cases & Limits',
          category: 'subtopic',
          shortTag: 'Subtopic',
          relationshipNote: `Conditions where ${title} fails or needs special handling.`,
          explanation: `Checks zero, boundary, or invalid assumptions before trusting a result.`,
        },
        {
          id: 'applied-problems',
          label: 'Applied Problems',
          category: 'related',
          shortTag: 'Related',
          relationshipNote: `Practical scenarios where ${title} is used.`,
          explanation: `Connects ${title} to concrete exercises and real systems.`,
        },
        {
          id: 'advanced-extensions',
          label: 'Advanced Extensions',
          category: 'related',
          shortTag: 'Related',
          relationshipNote: `Next topic unlocked after mastering ${title}.`,
          explanation: `Generalizes ${title} to multi-step or larger-scale problems.`,
        },
      ],
      edges: [
        { from: 'foundational-definitions', to: 'core-concept', label: 'prepares' },
        { from: 'problem-modeling', to: 'core-concept', label: 'frames' },
        { from: 'core-concept', to: 'core-mechanism', label: 'breaks into' },
        { from: 'core-concept', to: 'edge-cases', label: 'checks' },
        { from: 'core-concept', to: 'applied-problems', label: 'powers' },
        { from: 'core-concept', to: 'advanced-extensions', label: 'leads to' },
      ],
    },
  };
}

/**
 * Generates a simplified concept breakdown, prerequisites, related topics, and concept map.
 * Structured as an async service so Gemini API + FastAPI can replace this directly later.
 */
export async function generateConceptMap({
  concept,
  subject = 'All Subjects',
  difficulty = 'intuitive',
}) {
  await delay(450);

  const presetKey = matchPresetKey(concept);
  if (presetKey && CONCEPT_LIBRARY[presetKey]) {
    const entry = CONCEPT_LIBRARY[presetKey];
    const explanation =
      entry.explanations[difficulty] || entry.explanations.intuitive;

    return {
      ...entry,
      difficulty,
      explanation,
    };
  }

  return buildCustomConcept({ concept, subject, difficulty });
}
