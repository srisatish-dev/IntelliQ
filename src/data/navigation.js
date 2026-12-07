import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Network,
  CheckSquare,
  Sigma,
  Route,
  BarChart3,
  Briefcase,
  Target,
  Map,
  BookOpen,
  PenTool,
  Brain,
  Compass,
  Gauge,
  Milestone,
  Heart,
  Inbox,
  Users,
  Wind,
  Sparkles,
} from 'lucide-react';

export const OVERVIEW_ROUTE = {
  id: 'overview',
  label: 'Overview',
  shortLabel: 'Overview',
  path: '/',
  section: 'Workspace',
  icon: LayoutDashboard,
};

export const NAVIGATION_SECTIONS = [
  {
    id: 'academic',
    title: 'Academic Learning',
    groups: [
      {
        id: 'learn-understand',
        label: 'Learn & Understand',
        icon: BookOpen,
        items: [
          {
            id: 'personal-tutor',
            featureNumber: 1,
            label: 'AI Personal Tutor',
            shortLabel: 'Personal Tutor',
            path: '/tutor',
            section: 'Academic Learning',
            groupLabel: 'Learn & Understand',
            categoryTag: 'Learn',
            description:
              'Interactive subject-aware explanations, Socratic Q&A, and guided follow-up discussions.',
            icon: MessageSquare,
          },
          {
            id: 'study-material',
            featureNumber: 2,
            label: 'AI Study Material Assistant',
            shortLabel: 'Study Material',
            path: '/materials',
            section: 'Academic Learning',
            groupLabel: 'Learn & Understand',
            categoryTag: 'Learn',
            description:
              'Upload and inspect lecture PDFs side-by-side with page-cited summaries and Q&A.',
            icon: FileText,
          },
          {
            id: 'concept-simplification',
            featureNumber: 3,
            label: 'AI Concept Connection & Simplification',
            shortLabel: 'Concept Map',
            path: '/concepts',
            section: 'Academic Learning',
            groupLabel: 'Learn & Understand',
            categoryTag: 'Learn',
            description:
              'Break down complex topics into intuitive mental models, prerequisites, and concept graphs.',
            icon: Network,
          },
        ],
      },
      {
        id: 'practice-solve',
        label: 'Practice & Solve',
        icon: PenTool,
        items: [
          {
            id: 'quiz-evaluator',
            featureNumber: 4,
            label: 'AI Quiz Generator & Answer Evaluator',
            shortLabel: 'Quiz & Evaluator',
            path: '/quiz',
            section: 'Academic Learning',
            groupLabel: 'Practice & Solve',
            categoryTag: 'Practice',
            description:
              'Generate custom MCQ or descriptive quizzes and receive structured answer evaluation.',
            icon: CheckSquare,
          },
          {
            id: 'formula-solver',
            featureNumber: 5,
            label: 'AI Formula & Problem-Solving Assistant',
            shortLabel: 'Formula Solver',
            path: '/formula-solver',
            section: 'Academic Learning',
            groupLabel: 'Practice & Solve',
            categoryTag: 'Practice',
            description:
              'Solve quantitative math and science problems with governing formulas and step-by-step derivations.',
            icon: Sigma,
          },
        ],
      },
      {
        id: 'learning-intelligence',
        label: 'Learning Intelligence',
        icon: Brain,
        items: [
          {
            id: 'adaptive-learning',
            featureNumber: 6,
            label: 'AI Adaptive Learning',
            shortLabel: 'Adaptive Learning',
            path: '/adaptive',
            section: 'Academic Learning',
            groupLabel: 'Learning Intelligence',
            categoryTag: 'Intelligence',
            description:
              'Dynamic next-topic sequencing and difficulty calibration based on current mastery.',
            icon: Route,
          },
          {
            id: 'progress-weakness',
            featureNumber: 7,
            label: 'AI Learning Progress & Weakness Analyzer',
            shortLabel: 'Progress & Weakness',
            path: '/analytics',
            section: 'Academic Learning',
            groupLabel: 'Learning Intelligence',
            categoryTag: 'Intelligence',
            description:
              'Track quiz performance trends, identify recurring mistakes, and review actionable study insights.',
            icon: BarChart3,
          },
        ],
      },
    ],
  },
  {
    id: 'skills',
    title: 'Skill Development',
    groups: [
      {
        id: 'career-discovery',
        label: 'Career Discovery',
        icon: Compass,
        stepNumber: 1,
        items: [
          {
            id: 'career-recommendation',
            featureNumber: 8,
            label: 'AI Career Recommendation',
            shortLabel: 'Career Recommendation',
            path: '/careers',
            section: 'Skill Development',
            groupLabel: 'Career Discovery',
            categoryTag: 'Step 1',
            description:
              'Match academic strengths, coursework, and technical interests to target career roles.',
            icon: Briefcase,
          },
        ],
      },
      {
        id: 'skill-assessment',
        label: 'Skill Assessment',
        icon: Gauge,
        stepNumber: 2,
        items: [
          {
            id: 'skill-gap-analysis',
            featureNumber: 9,
            label: 'Skill Gap Analysis',
            shortLabel: 'Skill Gap Analysis',
            path: '/skill-gaps',
            section: 'Skill Development',
            groupLabel: 'Skill Assessment',
            categoryTag: 'Step 2',
            description:
              'Benchmark current competencies against target role requirements to surface priority gaps.',
            icon: Target,
          },
        ],
      },
      {
        id: 'learning-path',
        label: 'Learning Path',
        icon: Milestone,
        stepNumber: 3,
        items: [
          {
            id: 'personalized-roadmap',
            featureNumber: 10,
            label: 'Personalized Roadmap',
            shortLabel: 'Personalized Roadmap',
            path: '/roadmap',
            section: 'Skill Development',
            groupLabel: 'Learning Path',
            categoryTag: 'Step 3',
            description:
              'Follow a staged, milestone-driven learning roadmap tailored to close identified skill gaps.',
            icon: Map,
          },
        ],
      },
    ],
  },
  {
    id: 'wellbeing',
    title: 'Student Well-being & Mental Wellness',
    groups: [
      {
        id: 'mental-clarity',
        label: 'Mental Clarity',
        icon: Sparkles,
        items: [
          {
            id: 'mind-dump',
            featureNumber: 11,
            label: 'Mind Dump Box',
            shortLabel: 'Mind Dump Box',
            path: '/mind-dump',
            section: 'Student Well-being & Mental Wellness',
            groupLabel: 'Mental Clarity',
            categoryTag: 'Clarity',
            description:
              'Capture stray thoughts, tasks, ideas, and reminders cleanly so you can regain study focus.',
            icon: Inbox,
          },
        ],
      },
      {
        id: 'co-study',
        label: 'Social Accountability',
        icon: Users,
        items: [
          {
            id: 'study-companion',
            featureNumber: 12,
            label: 'Digital Twin: Study Companion',
            shortLabel: 'Study Companion',
            path: '/study-companion',
            section: 'Student Well-being & Mental Wellness',
            groupLabel: 'Social Accountability',
            categoryTag: 'Co-Study',
            description:
              'Match with a virtual peer study partner, share session goals, and co-study with live timers.',
            icon: Users,
          },
        ],
      },
      {
        id: 'calm-recovery',
        label: 'Calm & Recovery',
        icon: Heart,
        items: [
          {
            id: 'stress-relief',
            featureNumber: 13,
            label: 'Stress Relief & Relaxation',
            shortLabel: 'Stress Relief',
            path: '/stress-relief',
            section: 'Student Well-being & Mental Wellness',
            groupLabel: 'Calm & Recovery',
            categoryTag: 'Wellness',
            description:
              'Take guided breathing breaks, short mindfulness sessions, and simple grounding activities.',
            icon: Wind,
          },
        ],
      },
    ],
  },
];

export const ALL_FEATURE_ROUTES = NAVIGATION_SECTIONS.flatMap((section) =>
  section.groups.flatMap((group) => group.items)
);

export const ACADEMIC_FEATURES = NAVIGATION_SECTIONS[0].groups.flatMap(
  (group) => group.items
);

export const SKILL_FEATURES = NAVIGATION_SECTIONS[1].groups.flatMap(
  (group) => group.items
);

export const WELLBEING_FEATURES = NAVIGATION_SECTIONS[2].groups.flatMap(
  (group) => group.items
);

export function findRouteMeta(pathname) {
  if (pathname === '/') return OVERVIEW_ROUTE;
  return ALL_FEATURE_ROUTES.find((item) => item.path === pathname) || OVERVIEW_ROUTE;
}
