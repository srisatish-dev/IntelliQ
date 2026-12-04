export const STUDENT_PROFILE = {
  name: 'Alex Rivera',
  initials: 'AR',
  program: 'B.S. Computer Science',
  semester: 'Semester 5',
  weeklyGoalCompleted: 4,
  weeklyGoalTotal: 5,
  currentFocus: 'Eigenvalues & Eigenvectors',
  targetRole: 'Machine Learning Engineer',
};

export const LEARNING_METRICS = [
  {
    id: 'study-hours',
    label: 'Weekly Study Activity',
    value: '14.5h',
    badge: '+2.4h vs last wk',
    badgeTone: 'accent',
    caption: '6-day active study streak across 4 subjects',
  },
  {
    id: 'quiz-avg',
    label: 'Quiz Performance',
    value: '86.4%',
    badge: '+4.2%',
    badgeTone: 'success',
    caption: 'Average across 12 evaluated assessments',
  },
  {
    id: 'topics-mastered',
    label: 'Topics Mastered',
    value: '24 / 32',
    badge: '75%',
    badgeTone: 'accent',
    caption: '3 topics flagged for targeted revision',
  },
  {
    id: 'semester-progress',
    label: 'Semester Progress',
    value: '78%',
    progress: 78,
    caption: 'On track for mid-term coursework goals',
  },
];

export const SUBJECT_PROGRESS = [
  {
    id: 'dsa',
    subject: 'Data Structures & Algorithms',
    mastery: 91,
    tone: 'success',
    status: 'Strong',
    detail: 'Graph Shortest Paths, Trees, Dynamic Programming',
  },
  {
    id: 'ml',
    subject: 'Machine Learning Foundations',
    mastery: 82,
    tone: 'accent',
    status: 'On Track',
    detail: 'Gradient Descent, Loss Functions, Regularization',
  },
  {
    id: 'os',
    subject: 'Operating Systems',
    mastery: 78,
    tone: 'accent',
    status: 'On Track',
    detail: 'Process Scheduling, Deadlock Avoidance',
  },
  {
    id: 'linalg',
    subject: 'Linear Algebra',
    mastery: 66,
    tone: 'warning',
    status: 'Focus Needed',
    detail: 'Eigenvalues, Diagonalization, SVD',
  },
];

export const RECENT_ACTIVITY = [
  {
    id: 'act-1',
    title: 'Quiz: Graph Shortest Path Algorithms',
    meta: 'Scored 9 / 10 (90%) • Today, 9:15 AM',
    actionLabel: 'Review',
    to: '/quiz',
  },
  {
    id: 'act-2',
    title: 'Material Review: Backpropagation & Chain Rule',
    meta: 'Neural_Networks_Ch4.pdf • Yesterday',
    actionLabel: 'Open',
    to: '/materials',
  },
  {
    id: 'act-3',
    title: 'Adaptive Focus: Eigenvalues & Multiplicity',
    meta: '66% subject mastery • Suggested revision',
    actionLabel: 'Inspect',
    to: '/adaptive',
  },
  {
    id: 'act-4',
    title: 'Formula Derivation: Projectile Maximum Height',
    meta: 'Classical Mechanics • 2 days ago',
    actionLabel: 'View',
    to: '/formula-solver',
  },
];

export const SKILL_JOURNEY_SUMMARY = [
  {
    step: '01 · Career Discovery',
    title: 'Machine Learning Engineer',
    meta: '92% profile alignment',
    to: '/careers',
  },
  {
    step: '02 · Skill Assessment',
    title: '3 Priority Skill Gaps',
    meta: 'PyTorch, Docker, MLOps Pipelines',
    to: '/skill-gaps',
  },
  {
    step: '03 · Learning Path',
    title: 'Stage 2 of 4 Active',
    meta: '45% roadmap milestones complete',
    to: '/roadmap',
  },
];
