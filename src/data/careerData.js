export const DEFAULT_CAREER_PROFILE = {
  education: 'B.S. Computer Science',
  preferredDomain: 'AI & Machine Learning Systems',
  careerPreference: 'Product Engineering & R&D',
  interests: [
    'Applied AI & Neural Nets',
    'Algorithms & Optimization',
    'Backend APIs & Systems',
  ],
  skills: {
    Python: 90,
    'Data Structures & Algorithms': 91,
    'Scikit-Learn & Classical ML': 79,
    'Linear Algebra & Calculus': 66,
    'Git & Collaboration': 84,
    SQL: 62,
    PyTorch: 30,
    'FastAPI & REST APIs': 48,
    'Docker & Containers': 20,
    'MLOps & CI/CD': 15,
    'Statistics & Experimentation': 68,
    'React & TypeScript': 55,
  },
};

export const EDUCATION_OPTIONS = [
  'B.S. Computer Science',
  'B.S. Data Science & Analytics',
  'B.S. Software Engineering',
  'B.S. Mathematics & Statistics',
  'B.S. Electrical & Computer Engineering',
];

export const DOMAIN_OPTIONS = [
  'AI & Machine Learning Systems',
  'Data & Statistical Analytics',
  'Backend & Distributed Systems',
  'Full-Stack Product Engineering',
  'Cloud & MLOps Infrastructure',
];

export const PREFERENCE_OPTIONS = [
  'Product Engineering & R&D',
  'Data Storytelling & Research',
  'Systems Architecture & Scale',
  'User-Facing Web Applications',
];

export const INTEREST_OPTIONS = [
  'Applied AI & Neural Nets',
  'Algorithms & Optimization',
  'Statistical Modeling & Data',
  'Backend APIs & Systems',
  'Cloud & DevOps',
  'Frontend & Product UI',
];

export const SKILL_CATALOG = Object.keys(DEFAULT_CAREER_PROFILE.skills);

export const CAREER_CATALOG = [
  {
    id: 'ml-engineer',
    title: 'Machine Learning Engineer',
    domain: 'AI & Machine Learning Systems',
    preference: 'Product Engineering & R&D',
    description:
      'Designs, trains, optimizes, and deploys production machine learning models and inference services.',
    matchingEducation: ['B.S. Computer Science', 'B.S. Data Science & Analytics', 'B.S. Mathematics & Statistics'],
    matchingInterests: ['Applied AI & Neural Nets', 'Algorithms & Optimization', 'Backend APIs & Systems'],
    knowledgeAreas: [
      'Deep Learning Architectures',
      'Linear Algebra & Optimization',
      'Model Serving & Inference Latency',
      'Experiment Tracking & Evaluation',
    ],
    requiredSkills: [
      {
        name: 'Python',
        requiredLevel: 85,
        importance: 'Critical',
        whyImportant: 'Primary language for training pipelines, data preprocessing, and model inference.',
      },
      {
        name: 'Data Structures & Algorithms',
        requiredLevel: 80,
        importance: 'High',
        whyImportant: 'Essential for optimizing feature pipelines and low-latency model serving.',
      },
      {
        name: 'Scikit-Learn & Classical ML',
        requiredLevel: 80,
        importance: 'High',
        whyImportant: 'Provides strong baselines, feature engineering, and cross-validation workflows.',
      },
      {
        name: 'Linear Algebra & Calculus',
        requiredLevel: 80,
        importance: 'High',
        whyImportant: 'Underpins backpropagation, matrix factorization, and dimensionality reduction.',
      },
      {
        name: 'PyTorch',
        requiredLevel: 80,
        importance: 'Critical',
        whyImportant: 'Industry standard for building and fine-tuning custom neural network architectures.',
      },
      {
        name: 'Docker & Containers',
        requiredLevel: 70,
        importance: 'High',
        whyImportant: 'Ensures reproducible model environments from local training to cloud deployment.',
      },
      {
        name: 'MLOps & CI/CD',
        requiredLevel: 70,
        importance: 'Medium',
        whyImportant: 'Automates model versioning, drift monitoring, and reliable deployment rollouts.',
      },
    ],
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    domain: 'Data & Statistical Analytics',
    preference: 'Data Storytelling & Research',
    description:
      'Extracts actionable insights using statistical modeling, A/B experimentation, and predictive analytics.',
    matchingEducation: ['B.S. Data Science & Analytics', 'B.S. Mathematics & Statistics', 'B.S. Computer Science'],
    matchingInterests: ['Statistical Modeling & Data', 'Applied AI & Neural Nets', 'Algorithms & Optimization'],
    knowledgeAreas: [
      'Hypothesis Testing & A/B Experiments',
      'Exploratory Data Analysis',
      'Regression & Classification Modeling',
      'Relational Data Querying',
    ],
    requiredSkills: [
      {
        name: 'Python',
        requiredLevel: 80,
        importance: 'Critical',
        whyImportant: 'Core scripting environment for data cleaning, visualization, and modeling.',
      },
      {
        name: 'SQL',
        requiredLevel: 85,
        importance: 'Critical',
        whyImportant: 'Required daily to extract, join, and aggregate large analytical datasets.',
      },
      {
        name: 'Statistics & Experimentation',
        requiredLevel: 85,
        importance: 'Critical',
        whyImportant: 'Prevents false discoveries in A/B tests and validates causal/predictive claims.',
      },
      {
        name: 'Scikit-Learn & Classical ML',
        requiredLevel: 80,
        importance: 'High',
        whyImportant: 'Powers interpretable predictive models, clustering, and feature selection.',
      },
      {
        name: 'Linear Algebra & Calculus',
        requiredLevel: 75,
        importance: 'Medium',
        whyImportant: 'Supports multivariate statistics, PCA, and optimization intuition.',
      },
      {
        name: 'Git & Collaboration',
        requiredLevel: 75,
        importance: 'Medium',
        whyImportant: 'Keeps notebooks, queries, and experiment scripts reproducible across teams.',
      },
    ],
  },
  {
    id: 'backend-ai-engineer',
    title: 'Software Engineer (Backend & AI)',
    domain: 'Backend & Distributed Systems',
    preference: 'Systems Architecture & Scale',
    description:
      'Builds scalable APIs, data-intensive services, and AI-integrated backend applications.',
    matchingEducation: ['B.S. Computer Science', 'B.S. Software Engineering'],
    matchingInterests: ['Backend APIs & Systems', 'Algorithms & Optimization', 'Applied AI & Neural Nets'],
    knowledgeAreas: [
      'REST & Async API Architecture',
      'Database Query Optimization',
      'Containerized Microservices',
      'LLM / ML Service Integration',
    ],
    requiredSkills: [
      {
        name: 'Python',
        requiredLevel: 85,
        importance: 'Critical',
        whyImportant: 'Powers FastAPI services and AI orchestration layers.',
      },
      {
        name: 'Data Structures & Algorithms',
        requiredLevel: 85,
        importance: 'Critical',
        whyImportant: 'Crucial for designing low-latency caching, queues, and service logic.',
      },
      {
        name: 'FastAPI & REST APIs',
        requiredLevel: 85,
        importance: 'Critical',
        whyImportant: 'Core framework for typed endpoints, validation, and async request handling.',
      },
      {
        name: 'SQL',
        requiredLevel: 80,
        importance: 'High',
        whyImportant: 'Essential for schema design, indexing, and transactional integrity.',
      },
      {
        name: 'Docker & Containers',
        requiredLevel: 75,
        importance: 'High',
        whyImportant: 'Standardizes packaging and deployment of backend services.',
      },
      {
        name: 'Git & Collaboration',
        requiredLevel: 80,
        importance: 'High',
        whyImportant: 'Supports code reviews, branching workflows, and release management.',
      },
    ],
  },
  {
    id: 'fullstack-engineer',
    title: 'Full-Stack Product Engineer',
    domain: 'Full-Stack Product Engineering',
    preference: 'User-Facing Web Applications',
    description:
      'Crafts responsive web interfaces paired with reliable backend APIs and product telemetry.',
    matchingEducation: ['B.S. Software Engineering', 'B.S. Computer Science'],
    matchingInterests: ['Frontend & Product UI', 'Backend APIs & Systems'],
    knowledgeAreas: [
      'Component Architecture & State Management',
      'API Design & Integration',
      'Accessibility & Responsive Design',
      'Relational Data Modeling',
    ],
    requiredSkills: [
      {
        name: 'React & TypeScript',
        requiredLevel: 85,
        importance: 'Critical',
        whyImportant: 'Primary stack for building maintainable interactive web applications.',
      },
      {
        name: 'FastAPI & REST APIs',
        requiredLevel: 75,
        importance: 'High',
        whyImportant: 'Connects client workflows to structured backend data and AI endpoints.',
      },
      {
        name: 'SQL',
        requiredLevel: 75,
        importance: 'Medium',
        whyImportant: 'Supports application data persistence and query design.',
      },
      {
        name: 'Git & Collaboration',
        requiredLevel: 80,
        importance: 'High',
        whyImportant: 'Essential for shipping iterative product features cleanly.',
      },
      {
        name: 'Data Structures & Algorithms',
        requiredLevel: 75,
        importance: 'Medium',
        whyImportant: 'Helps optimize UI state transforms and backend endpoints.',
      },
    ],
  },
  {
    id: 'mlops-engineer',
    title: 'MLOps & Cloud Platform Engineer',
    domain: 'Cloud & MLOps Infrastructure',
    preference: 'Systems Architecture & Scale',
    description:
      'Automates model training pipelines, container orchestration, monitoring, and cloud reliability.',
    matchingEducation: ['B.S. Computer Science', 'B.S. Electrical & Computer Engineering', 'B.S. Software Engineering'],
    matchingInterests: ['Cloud & DevOps', 'Backend APIs & Systems', 'Applied AI & Neural Nets'],
    knowledgeAreas: [
      'Containerization & Orchestration',
      'CI/CD Automation',
      'Model Registry & Monitoring',
      'Infrastructure as Code',
    ],
    requiredSkills: [
      {
        name: 'Docker & Containers',
        requiredLevel: 85,
        importance: 'Critical',
        whyImportant: 'Foundation for packaging reproducible training and serving workloads.',
      },
      {
        name: 'MLOps & CI/CD',
        requiredLevel: 85,
        importance: 'Critical',
        whyImportant: 'Core discipline for automated retraining, testing, and zero-downtime rollouts.',
      },
      {
        name: 'Python',
        requiredLevel: 80,
        importance: 'High',
        whyImportant: 'Used for automation scripts, pipeline SDKs, and serving wrappers.',
      },
      {
        name: 'FastAPI & REST APIs',
        requiredLevel: 75,
        importance: 'Medium',
        whyImportant: 'Builds health-checked inference wrappers and internal tooling APIs.',
      },
      {
        name: 'Git & Collaboration',
        requiredLevel: 85,
        importance: 'High',
        whyImportant: 'Drives GitOps workflows and infrastructure change tracking.',
      },
    ],
  },
];
