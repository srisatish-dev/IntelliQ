export const TUTOR_SUBJECTS = [
  {
    id: 'general',
    label: 'Any Subject',
    topics: ['General Concept', 'Study Strategy', 'Exam Review'],
  },
  {
    id: 'dsa',
    label: 'Data Structures & Algorithms',
    topics: [
      'Graph Shortest Paths',
      'Dynamic Programming',
      'Recursion & Time Complexity',
      'Balanced Trees (AVL / Red-Black)',
    ],
  },
  {
    id: 'linalg',
    label: 'Linear Algebra',
    topics: [
      'Eigenvalues & Eigenvectors',
      'Matrix Decomposition (SVD)',
      'Vector Spaces & Linear Independence',
    ],
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    topics: [
      'Gradient Descent & Optimization',
      'Backpropagation & Chain Rule',
      'Bias-Variance Tradeoff',
    ],
  },
  {
    id: 'os',
    label: 'Operating Systems',
    topics: [
      'Deadlock Prevention & Avoidance',
      'CPU Scheduling',
      'Virtual Memory & Paging',
    ],
  },
  {
    id: 'calc-physics',
    label: 'Calculus & Physics',
    topics: [
      'Chain Rule & Partial Derivatives',
      'Kinematics & Projectile Motion',
      'Differential Equations',
    ],
  },
];

export const SUGGESTED_QUESTIONS = {
  general: [
    {
      subject: 'Data Structures & Algorithms',
      topic: 'Graph Shortest Paths',
      question:
        'Why does Dijkstra fail with negative edge weights, and when should I use Bellman-Ford instead?',
    },
    {
      subject: 'Linear Algebra',
      topic: 'Eigenvalues & Eigenvectors',
      question:
        'What do eigenvalues and eigenvectors actually represent geometrically?',
    },
    {
      subject: 'Machine Learning',
      topic: 'Backpropagation & Chain Rule',
      question:
        'How does backpropagation use the chain rule, and why do sigmoid gradients vanish?',
    },
    {
      subject: 'Operating Systems',
      topic: 'Deadlock Prevention & Avoidance',
      question:
        "What are the four Coffman conditions for deadlock, and how does Banker's algorithm avoid them?",
    },
  ],
  'Data Structures & Algorithms': [
    {
      subject: 'Data Structures & Algorithms',
      topic: 'Graph Shortest Paths',
      question:
        'Why does Dijkstra fail with negative edge weights, and when should I use Bellman-Ford instead?',
    },
    {
      subject: 'Data Structures & Algorithms',
      topic: 'Dynamic Programming',
      question:
        'How do I tell whether a problem needs memoization (top-down DP) versus greedy?',
    },
    {
      subject: 'Data Structures & Algorithms',
      topic: 'Recursion & Time Complexity',
      question:
        'How does the Master Theorem help find the Big-O complexity of divide-and-conquer recurrences?',
    },
  ],
  'Linear Algebra': [
    {
      subject: 'Linear Algebra',
      topic: 'Eigenvalues & Eigenvectors',
      question:
        'What do eigenvalues and eigenvectors actually represent geometrically?',
    },
    {
      subject: 'Linear Algebra',
      topic: 'Matrix Decomposition (SVD)',
      question:
        'Why is Singular Value Decomposition (SVD) useful for non-square matrices?',
    },
  ],
  'Machine Learning': [
    {
      subject: 'Machine Learning',
      topic: 'Backpropagation & Chain Rule',
      question:
        'How does backpropagation use the chain rule, and why do sigmoid gradients vanish?',
    },
    {
      subject: 'Machine Learning',
      topic: 'Bias-Variance Tradeoff',
      question:
        'How do bias and variance explain underfitting versus overfitting?',
    },
  ],
  'Operating Systems': [
    {
      subject: 'Operating Systems',
      topic: 'Deadlock Prevention & Avoidance',
      question:
        "What are the four Coffman conditions for deadlock, and how does Banker's algorithm avoid them?",
    },
    {
      subject: 'Operating Systems',
      topic: 'Virtual Memory & Paging',
      question:
        'What happens step-by-step during a page fault in virtual memory?',
    },
  ],
  'Calculus & Physics': [
    {
      subject: 'Calculus & Physics',
      topic: 'Chain Rule & Partial Derivatives',
      question:
        'How does a partial derivative differ from a total derivative in multivariable functions?',
    },
    {
      subject: 'Calculus & Physics',
      topic: 'Kinematics & Projectile Motion',
      question:
        'Why does horizontal velocity stay constant in ideal projectile motion?',
    },
  ],
};

export const INITIAL_TUTOR_SESSIONS = [
  {
    id: 'session-new',
    title: 'New Conversation',
    subject: 'Any Subject',
    topic: '',
    updatedAt: 'Active',
    messages: [],
  },
  {
    id: 'session-dijkstra',
    title: 'Dijkstra vs Bellman-Ford',
    subject: 'Data Structures & Algorithms',
    topic: 'Graph Shortest Paths',
    updatedAt: 'Earlier today',
    messages: [
      {
        id: 'm-1',
        role: 'student',
        text: 'Why does Dijkstra fail with negative edge weights, and what is the practical trade-off compared to Bellman-Ford?',
        timestamp: '9:12 AM',
      },
      {
        id: 'm-2',
        role: 'tutor',
        subject: 'Data Structures & Algorithms',
        topic: 'Graph Shortest Paths',
        timestamp: '9:12 AM',
        explanation: {
          heading: 'Shortest Path Algorithms with Negative Weights',
          summary:
            'Dijkstra commits greedily to the closest unvisited vertex, assuming future edges can only increase path cost. Negative edges break that guarantee.',
          sections: [
            {
              title: '1. Why Dijkstra breaks on negative edges',
              paragraphs: [
                'Once Dijkstra pops a vertex u from the min-priority queue, it marks dist[u] as final. If another path reaches u later through a negative edge, u is never re-evaluated.',
              ],
            },
            {
              title: '2. Complexity & capability comparison',
              bullets: [
                'Dijkstra: Fast when all edge weights w(u, v) >= 0; cannot detect negative cycles.',
                'Bellman-Ford: Relaxes all E edges V - 1 times, supporting negative weights and detecting negative-weight cycles on a V-th pass.',
              ],
              math: [
                'Dijkstra:      O((V + E) log V)   [requires w >= 0]',
                'Bellman-Ford:  O(V * E)           [allows w < 0]',
              ],
            },
          ],
          followUps: [
            'Explain this simpler with a small 3-node example',
            'How does Bellman-Ford detect a negative cycle?',
            'When would I use Floyd-Warshall instead?',
          ],
        },
      },
    ],
  },
];
