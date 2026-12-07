export const MIND_DUMP_CATEGORIES = ['Thought', 'Task', 'Idea', 'Reminder'];

export const MIND_DUMP_PRIORITIES = ['High', 'Medium', 'Low'];

export const MIND_DUMP_GROUPS = [
  'Exam Prep',
  'Assignments',
  'Research & Ideas',
  'Daily Admin',
  'Personal',
];

export const MIND_DUMP_LANES = [
  {
    id: 'pending',
    label: 'Pending',
    subtitle: 'Captured thoughts & immediate items',
  },
  {
    id: 'later',
    label: 'Later',
    subtitle: 'Organized plan for later sessions',
  },
  {
    id: 'completed',
    label: 'Completed',
    subtitle: 'Resolved & cleared from mind',
  },
];

export const INITIAL_MIND_DUMP_ITEMS = [
  {
    id: 'md-1',
    title: 'Revise eigenvector diagonalization proof before Friday tutorial',
    description:
      'Focus on symmetric matrices having orthogonal eigenvectors; review lecture slide 14.',
    category: 'Task',
    priority: 'High',
    lane: 'pending',
    group: 'Exam Prep',
    createdAt: 'Today, 09:15 AM',
  },
  {
    id: 'md-2',
    title: 'Mental worry: feeling behind on Backpropagation chain-rule derivations',
    description:
      'Break it down into two 20-minute practice sets tonight instead of cramming everything.',
    category: 'Thought',
    priority: 'High',
    lane: 'pending',
    group: 'Exam Prep',
    createdAt: 'Today, 10:05 AM',
  },
  {
    id: 'md-3',
    title: 'Compare Dijkstra vs Bellman-Ford runtime trade-offs for project slide',
    description:
      'Draft one clean comparison diagram using dense vs sparse graph examples.',
    category: 'Idea',
    priority: 'Medium',
    lane: 'later',
    group: 'Assignments',
    createdAt: 'Yesterday',
  },
  {
    id: 'md-4',
    title: 'Email Lab TA about Thursday OS Deadlock Prevention office hours',
    description: 'Attach screenshot of Banker algorithm test case.',
    category: 'Reminder',
    priority: 'Medium',
    lane: 'later',
    group: 'Daily Admin',
    createdAt: 'Yesterday',
  },
  {
    id: 'md-5',
    title: 'Upload Discrete Math lecture PDF to Study Material Assistant',
    description: 'Extract summary for graph coloring theorems.',
    category: 'Task',
    priority: 'Low',
    lane: 'later',
    group: 'Assignments',
    createdAt: '2 days ago',
  },
  {
    id: 'md-6',
    title: 'Drink water & take a 10-minute walk away from screens at 5 PM',
    description: 'Helps reset concentration before evening coding session.',
    category: 'Reminder',
    priority: 'Low',
    lane: 'completed',
    group: 'Personal',
    createdAt: 'Today, 08:30 AM',
  },
];

export const STUDY_PARTNER_PROFILES = [
  {
    id: 'partner-maya',
    name: 'Maya Patel',
    initials: 'MP',
    program: 'B.S. Data Science • Junior',
    subjects: ['Linear Algebra', 'Machine Learning', 'Python Statistics'],
    interests: ['Deep Focus Pomodoro', 'Visual Concept Maps', 'Quiet Check-ins'],
    currentGoal: 'Complete 20 eigenvalue & SVD practice exercises',
    sessionStyle: '25 min focus / 5 min recap',
    matchScore: 94,
    availability: 'Available Now',
    bio: 'Studying ML fundamentals and looking for structured accountability sprints with quick goal check-ins.',
    partnerGoals: [
      { id: 'pg-maya-1', title: 'Review orthogonal projections & Gram-Schmidt', completed: true },
      { id: 'pg-maya-2', title: 'Solve 3 numerical SVD exercises cleanly', completed: false },
      { id: 'pg-maya-3', title: 'Summarize key Linear Algebra formulas', completed: false },
    ],
  },
  {
    id: 'partner-arjun',
    name: 'Arjun Nair',
    initials: 'AN',
    program: 'B.Tech Computer Science • Junior',
    subjects: ['Algorithms', 'Operating Systems', 'System Design'],
    interests: ['LeetCode Sprints', 'Mock Technical Reviews', 'Consistent Schedules'],
    currentGoal: 'Finish Shortest Path & Graph DP problem set',
    sessionStyle: '45 min deep work block',
    matchScore: 89,
    availability: 'Studying • Open to Pair',
    bio: 'Preparing for algorithms midterms and internship prep. Enjoys quiet co-study sessions with progress updates.',
    partnerGoals: [
      { id: 'pg-arjun-1', title: 'Implement Dijkstra priority-queue solution', completed: false },
      { id: 'pg-arjun-2', title: 'Review Bellman-Ford negative cycle notes', completed: false },
    ],
  },
  {
    id: 'partner-sofia',
    name: 'Sofia Chen',
    initials: 'SC',
    program: 'B.S. AI & Cognitive Science • Sophomore',
    subjects: ['Neural Networks', 'Probability', 'Physics & Calculus'],
    interests: ['Calm Study Pacing', 'Mindful Breaks', 'Concept Simplification'],
    currentGoal: 'Clarify chain rule in multi-layer perceptrons',
    sessionStyle: '30 min steady sprint',
    matchScore: 86,
    availability: 'Available Now',
    bio: 'Combines calm mindful study blocks with concept-mapping before problem sets.',
    partnerGoals: [
      { id: 'pg-sofia-1', title: 'Sketch forward & backward pass computational graph', completed: false },
      { id: 'pg-sofia-2', title: 'Verify gradient dimensions for hidden layer', completed: false },
    ],
  },
  {
    id: 'partner-liam',
    name: 'Liam Brooks',
    initials: 'LB',
    program: 'B.S. Software Engineering • Senior',
    subjects: ['Databases', 'SQL Optimization', 'Distributed Systems'],
    interests: ['Capstone Writing', 'Timeboxing', 'Evening Sessions'],
    currentGoal: 'Refactor capstone architecture documentation',
    sessionStyle: '50 min distraction-free block',
    matchScore: 78,
    availability: 'Available in 5m',
    bio: 'Working through senior capstone milestones. Great fit for distraction-free independent co-working.',
    partnerGoals: [
      { id: 'pg-liam-1', title: 'Complete SQL indexing benchmark write-up', completed: false },
      { id: 'pg-liam-2', title: 'Draft API schema overview diagram', completed: false },
    ],
  },
];

export const INITIAL_STUDY_INVITATIONS = [
  {
    id: 'inv-1',
    partnerId: 'partner-maya',
    message:
      'Hey Alex! Want to do a 25-minute co-study sprint on Linear Algebra & ML fundamentals together?',
    proposedDuration: 25,
    sentAt: '3 mins ago',
  },
  {
    id: 'inv-2',
    partnerId: 'partner-arjun',
    message:
      'Starting a 45-minute algorithms focus room if you want a steady study buddy for problem sets.',
    proposedDuration: 45,
    sentAt: '12 mins ago',
  },
];

export const INITIAL_MY_STUDY_GOALS = [
  { id: 'mg-1', title: 'Complete 1 Eigenvalues & Eigenvectors quiz set', completed: false },
  { id: 'mg-2', title: 'Review Backpropagation derivation steps', completed: false },
];

export const BREATHING_EXERCISES = [
  {
    id: 'box-breathing',
    name: 'Box Breathing (4-4-4-4)',
    tag: 'Focus & Grounding',
    description:
      'Four equal phases to steady attention before a quiz, coding lab, or long reading block.',
    phases: [
      { label: 'Inhale', seconds: 4, cue: 'Breathe in slowly through your nose' },
      { label: 'Hold', seconds: 4, cue: 'Keep your shoulders soft and relaxed' },
      { label: 'Exhale', seconds: 4, cue: 'Release air evenly and gently' },
      { label: 'Hold', seconds: 4, cue: 'Rest calmly before the next breath' },
    ],
  },
  {
    id: 'calm-478',
    name: '4-7-8 Calm Reset',
    tag: 'Unwind Tension',
    description:
      'Extended exhale rhythm ideal when feeling overwhelmed by deadlines or exam stress.',
    phases: [
      { label: 'Inhale', seconds: 4, cue: 'Draw a gentle breath through your nose' },
      { label: 'Hold', seconds: 7, cue: 'Pause softly without clenching your jaw' },
      { label: 'Exhale', seconds: 8, cue: 'Let out a slow, steady whoosh of air' },
    ],
  },
  {
    id: 'coherent-55',
    name: 'Steady 5-5 Coherence',
    tag: 'Study Transition',
    description:
      'Smooth, continuous inhales and exhales to reset mental clarity between subjects.',
    phases: [
      { label: 'Inhale', seconds: 5, cue: 'Fill your lungs smoothly from diaphragm up' },
      { label: 'Exhale', seconds: 5, cue: 'Empty evenly and soften your gaze' },
    ],
  },
];

export const MEDITATION_SESSIONS = [
  {
    id: 'med-quick-reset',
    title: 'Two-Minute Study Desk Reset',
    purpose: 'Quick Reset',
    durationSeconds: 120,
    durationLabel: '2 min',
    summary:
      'Pause screen fatigue, drop shoulder tension, and bring clear attention back to one priority.',
    steps: [
      'Sit comfortably with both feet flat on the floor and rest your hands on your lap.',
      'Soften your gaze away from the monitor or gently close your eyes.',
      'Take three unhurried breaths, noticing your shoulders drop slightly on each exhale.',
      'Name one single next task you want to focus on when the timer ends.',
    ],
  },
  {
    id: 'med-pre-exam',
    title: 'Pre-Exam Steady Confidence',
    purpose: 'Pre-Exam Calm',
    durationSeconds: 240,
    durationLabel: '4 min',
    summary:
      'Helpful before timed assessments to quiet racing thoughts and steady recall.',
    steps: [
      'Acknowledge that nerves are simply readiness energy, not a sign of failure.',
      'Breathe in for four counts and lengthen your exhale slightly past your inhale.',
      'Recall one concept you already understand well and trust your preparation.',
      'Set a steady pace: one question at a time, reading each prompt calmly.',
    ],
  },
  {
    id: 'med-focus-transition',
    title: 'Context-Switch Mindful Bridge',
    purpose: 'Focus Transition',
    durationSeconds: 180,
    durationLabel: '3 min',
    summary:
      'Clear residual thoughts from a previous lecture before opening a new subject.',
    steps: [
      'Close unused tabs mentally as you acknowledge the previous study block is complete.',
      'Notice five full breaths without trying to speed them up.',
      'Release tension around your brow, jaw, and wrists.',
      'Decide clearly what good progress looks like for the next 25 minutes.',
    ],
  },
  {
    id: 'med-evening-unwind',
    title: 'Post-Study Mental Closure',
    purpose: 'Unwind',
    durationSeconds: 300,
    durationLabel: '5 min',
    summary:
      'Mark the end of today’s study hours so rest feels guilt-free and restorative.',
    steps: [
      'Acknowledge what you accomplished today, even small steps forward.',
      'Move any leftover thoughts into your Mind Dump Box so tomorrow-you can handle them.',
      'Follow slow diaphragmatic breathing as your body settles out of work mode.',
      'Give yourself permission to step away from coursework and recharge.',
    ],
  },
];

export const RELAXATION_ACTIVITIES = [
  {
    id: 'rel-grounding',
    title: '5-4-3-2-1 Sensory Grounding',
    category: 'Grounding Break',
    durationLabel: '2 min',
    description:
      'Step out of spiraling thoughts by anchoring attention in your immediate physical surroundings.',
    steps: [
      'Notice 5 distinct details you can see around your desk.',
      'Feel 4 physical textures (chair back, cool desk, feet on floor, fabric).',
      'Listen for 3 subtle ambient sounds in the room or outside.',
      'Identify 2 subtle scents and 1 calm sensation as you exhale.',
    ],
  },
  {
    id: 'rel-shoulder',
    title: 'Neck & Shoulder Desk Release',
    category: 'Physical Stretch',
    durationLabel: '3 min',
    description:
      'Gentle seated mobility cues to relieve stiffness from typing and reading.',
    steps: [
      'Roll both shoulders slowly backward in wide circles 5 times.',
      'Gently tilt your right ear toward your right shoulder for 15 seconds, then switch.',
      'Interlace fingers overhead, stretch upward, and breathe into your ribcage.',
      'Shake out both wrists and forearms loosely for 10 seconds.',
    ],
  },
  {
    id: 'rel-eyes',
    title: '20-20-20 Vision & Brain Pause',
    category: 'Eye Rest',
    durationLabel: '1 min',
    description:
      'Quick visual fatigue reset for heavy PDF reading and coding sessions.',
    steps: [
      'Look at an object or window view at least 20 feet away.',
      'Relax focus without squinting and blink naturally for 20 seconds.',
      'Cup warm palms gently near closed eyes without pressing for 15 seconds.',
    ],
  },
  {
    id: 'rel-perspective',
    title: 'Balanced Perspective Check-In',
    category: 'Calm Reframe',
    durationLabel: '3 min',
    description:
      'A gentle self-compassion prompt when a topic feels temporarily frustrating.',
    steps: [
      'Notice one phrase of self-criticism and rewrite it as how you would encourage a classmate.',
      'Separate effort from outcome: remind yourself mastery builds over multiple iterations.',
      'Choose one tiny next step—even 5 minutes counts.',
    ],
  },
];
