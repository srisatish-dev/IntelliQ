export const QUIZ_SUBJECTS = [
  {
    subject: 'Linear Algebra',
    topics: [
      'All Topics',
      'Eigenvalues & Eigenvectors',
      'Matrix Decomposition (SVD)',
      'Linear Transformations & Determinants',
    ],
  },
  {
    subject: 'Data Structures & Algorithms',
    topics: [
      'All Topics',
      'Graph Shortest Paths',
      'Dynamic Programming',
    ],
  },
  {
    subject: 'Machine Learning',
    topics: [
      'All Topics',
      'Backpropagation & Chain Rule',
    ],
  },
  {
    subject: 'Operating Systems',
    topics: [
      'All Topics',
      'Deadlock Prevention & Avoidance',
    ],
  },
  {
    subject: 'Physics & Calculus',
    topics: [
      'All Topics',
      'Kinematics & Projectile Motion',
    ],
  },
];

export const QUIZ_DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
export const QUIZ_COUNTS = [3, 5, 8];

export const QUIZ_QUESTION_BANK = [
  // Linear Algebra — Eigenvalues & Eigenvectors
  {
    id: 'la-eig-1',
    subject: 'Linear Algebra',
    topic: 'Eigenvalues & Eigenvectors',
    subtopic: 'Determinant-eigenvalue relation',
    difficulty: 'Easy',
    prompt:
      'If a 2×2 matrix A has eigenvalues λ₁ = 4 and λ₂ = −2, what is the determinant of matrix A?',
    options: [
      '2 (sum of eigenvalues)',
      '−8 (product of eigenvalues)',
      '6 (difference of eigenvalues)',
      'Cannot be determined without matrix entries',
    ],
    correctIndex: 1,
    explanation:
      'For any square matrix, the determinant equals the product of its eigenvalues: det(A) = λ₁ · λ₂ = 4 × (−2) = −8.',
  },
  {
    id: 'la-eig-2',
    subject: 'Linear Algebra',
    topic: 'Eigenvalues & Eigenvectors',
    subtopic: 'Trace-eigenvalue relation',
    difficulty: 'Easy',
    prompt:
      'What does the sum of all eigenvalues (counting multiplicity) of a square matrix A equal?',
    options: [
      'The determinant det(A)',
      'The rank of A',
      'The trace tr(A) (sum of diagonal entries)',
      'The Frobenius norm of A',
    ],
    correctIndex: 2,
    explanation:
      'By Vieta’s formulas on the characteristic polynomial det(A − λI) = 0, the sum of eigenvalues always equals the matrix trace tr(A).',
  },
  {
    id: 'la-eig-3',
    subject: 'Linear Algebra',
    topic: 'Eigenvalues & Eigenvectors',
    subtopic: 'Characteristic equation roots',
    difficulty: 'Medium',
    prompt:
      'Which equation is solved to find the eigenvalues λ of a square matrix A?',
    options: [
      'A · v = 0',
      'det(A − λI) = 0',
      'Aᵀ · A = λI',
      'tr(A + λI) = 1',
    ],
    correctIndex: 1,
    explanation:
      'Rewriting Av = λv gives (A − λI)v = 0. Non-zero eigenvectors exist only when (A − λI) is singular, meaning det(A − λI) = 0.',
  },
  {
    id: 'la-eig-4',
    subject: 'Linear Algebra',
    topic: 'Eigenvalues & Eigenvectors',
    subtopic: 'Algebraic vs. geometric multiplicity',
    difficulty: 'Hard',
    prompt:
      'When is an n×n matrix A with repeated eigenvalues guaranteed to be diagonalizable?',
    options: [
      'Whenever det(A) ≠ 0',
      'Whenever every eigenvalue has geometric multiplicity equal to its algebraic multiplicity',
      'Whenever A has at least one zero row',
      'Repeated eigenvalues can never be diagonalized',
    ],
    correctIndex: 1,
    explanation:
      'Diagonalizability requires n linearly independent eigenvectors. This holds if and only if dim(ker(A − λI)) equals the algebraic multiplicity of every λ.',
  },
  {
    id: 'la-eig-5',
    subject: 'Linear Algebra',
    topic: 'Eigenvalues & Eigenvectors',
    subtopic: 'Zero eigenvalue meaning',
    difficulty: 'Medium',
    prompt:
      'If λ = 0 is an eigenvalue of square matrix A, what can you immediately conclude about A?',
    options: [
      'A must be the zero matrix',
      'A is singular (non-invertible) with a non-trivial null space',
      'A has orthogonal columns',
      'A is symmetric',
    ],
    correctIndex: 1,
    explanation:
      'Av = 0·v = 0 for a non-zero eigenvector v means ker(A) ≠ {0}, so A maps a non-zero direction to zero and is non-invertible.',
  },

  // Linear Algebra — Matrix Decomposition (SVD)
  {
    id: 'la-svd-1',
    subject: 'Linear Algebra',
    topic: 'Matrix Decomposition (SVD)',
    subtopic: 'Non-square matrix dimensions',
    difficulty: 'Easy',
    prompt:
      'Unlike eigendecomposition (which requires a square matrix), Singular Value Decomposition (A = UΣVᵀ) applies to:',
    options: [
      'Symmetric matrices only',
      'Any real or complex m×n matrix',
      'Invertible square matrices only',
      'Diagonal matrices only',
    ],
    correctIndex: 1,
    explanation:
      'SVD generalizes eigendecomposition to arbitrary rectangular m×n matrices by using orthogonal bases U (m×m) and V (n×n).',
  },
  {
    id: 'la-svd-2',
    subject: 'Linear Algebra',
    topic: 'Matrix Decomposition (SVD)',
    subtopic: 'Singular values from A^T A',
    difficulty: 'Medium',
    prompt:
      'How do the non-zero singular values σᵢ of matrix A relate to the eigenvalues λᵢ of AᵀA?',
    options: [
      'σᵢ = λᵢ²',
      'σᵢ = √λᵢ',
      'σᵢ = 1 / λᵢ',
      'σᵢ = −λᵢ',
    ],
    correctIndex: 1,
    explanation:
      'Since AᵀA is symmetric positive semidefinite with eigenvalues λᵢ ≥ 0, the singular values of A are their square roots: σᵢ = √λᵢ.',
  },
  {
    id: 'la-svd-3',
    subject: 'Linear Algebra',
    topic: 'Matrix Decomposition (SVD)',
    subtopic: 'Low-rank approximation',
    difficulty: 'Hard',
    prompt:
      'According to the Eckart–Young theorem, keeping the top k singular values and vectors in A_k = Σᵢ₌₁ᵏ σᵢ uᵢ vᵢᵀ produces:',
    options: [
      'An exact inverse of A',
      'The best rank-k approximation to A in Frobenius and spectral norm',
      'A strictly upper-triangular matrix',
      'A matrix with trace equal to k',
    ],
    correctIndex: 1,
    explanation:
      'Truncated SVD discards the smallest singular values, minimizing ||A − A_k|| among all matrices of rank at most k.',
  },

  // Linear Algebra — Linear Transformations & Determinants
  {
    id: 'la-det-1',
    subject: 'Linear Algebra',
    topic: 'Linear Transformations & Determinants',
    subtopic: 'Geometric meaning of determinant',
    difficulty: 'Easy',
    prompt:
      'Geometrically, what does |det(A)| represent for a 2×2 transformation matrix A?',
    options: [
      'The angle of rotation',
      'The area scaling factor of the unit square under A',
      'The length of the first column vector',
      'The number of pivots in A',
    ],
    correctIndex: 1,
    explanation:
      '|det(A)| measures how much a linear map scales area in 2D (or volume in 3D); det(A) = 0 means space is squashed onto a lower dimension.',
  },
  {
    id: 'la-det-2',
    subject: 'Linear Algebra',
    topic: 'Linear Transformations & Determinants',
    subtopic: 'Determinant scaling under row swaps',
    difficulty: 'Medium',
    prompt:
      'If you swap two rows of a square matrix A to form matrix B, how does det(B) compare to det(A)?',
    options: [
      'det(B) = det(A)',
      'det(B) = −det(A)',
      'det(B) = 2 · det(A)',
      'det(B) = 0',
    ],
    correctIndex: 1,
    explanation:
      'Swapping any two rows reverses orientation, which negates the determinant: det(B) = −det(A).',
  },

  // Data Structures & Algorithms — Graph Shortest Paths
  {
    id: 'dsa-gsp-1',
    subject: 'Data Structures & Algorithms',
    topic: 'Graph Shortest Paths',
    subtopic: 'Negative edge weights',
    difficulty: 'Easy',
    prompt:
      'Why can Dijkstra’s algorithm produce an incorrect shortest path when a graph contains negative edge weights?',
    options: [
      'Priority queues cannot store negative integers',
      'It greedily locks settled vertices assuming path cost never decreases later',
      'It only works on undirected trees',
      'It requires an adjacency matrix instead of adjacency list',
    ],
    correctIndex: 1,
    explanation:
      'Once Dijkstra pops a vertex, it treats its distance as final. A negative edge encountered later can make an already-settled vertex cheaper.',
  },
  {
    id: 'dsa-gsp-2',
    subject: 'Data Structures & Algorithms',
    topic: 'Graph Shortest Paths',
    subtopic: 'Bellman-Ford complexity & cycles',
    difficulty: 'Medium',
    prompt:
      'How many full edge-relaxation passes does Bellman-Ford perform before checking for negative-weight cycles?',
    options: [
      'log₂(V) passes',
      'V − 1 passes',
      'E passes',
      'V² passes',
    ],
    correctIndex: 1,
    explanation:
      'A simple shortest path in a V-vertex graph has at most V − 1 edges, so V − 1 relaxation passes guarantee convergence unless a negative cycle exists.',
  },
  {
    id: 'dsa-gsp-3',
    subject: 'Data Structures & Algorithms',
    topic: 'Graph Shortest Paths',
    subtopic: 'Time complexity with binary heap',
    difficulty: 'Medium',
    prompt:
      'Using a binary min-heap on a sparse connected graph with V vertices and E edges, what is Dijkstra’s time complexity?',
    options: [
      'O(V + E)',
      'O((V + E) log V)',
      'O(V · E)',
      'O(V³)',
    ],
    correctIndex: 1,
    explanation:
      'Each vertex is extracted once and each edge relaxation performs at most one heap decrease-key/push, giving O((V + E) log V).',
  },

  // Data Structures & Algorithms — Dynamic Programming
  {
    id: 'dsa-dp-1',
    subject: 'Data Structures & Algorithms',
    topic: 'Dynamic Programming',
    subtopic: 'DP prerequisites',
    difficulty: 'Easy',
    prompt:
      'Which two properties indicate that a problem is a strong candidate for Dynamic Programming?',
    options: [
      'Sorted input and constant space',
      'Optimal substructure and overlapping subproblems',
      'Negative edge weights and directed cycles',
      'Unique keys and hash collisions',
    ],
    correctIndex: 1,
    explanation:
      'DP relies on optimal substructure (combining optimal sub-answers) and overlapping subproblems (caching repeated sub-states).',
  },
  {
    id: 'dsa-dp-2',
    subject: 'Data Structures & Algorithms',
    topic: 'Dynamic Programming',
    subtopic: 'State transition boundary cases',
    difficulty: 'Hard',
    prompt:
      'In 0/1 Knapsack with N items and capacity W, why must a 1D rolling DP array iterate capacity w from W down to weight[i]?',
    options: [
      'To improve CPU branch prediction only',
      'To prevent reusing item i multiple times within the same iteration',
      'Because negative weights require backward traversal',
      'To sort items by value-to-weight ratio',
    ],
    correctIndex: 1,
    explanation:
      'Iterating w downward ensures dp[w − weight[i]] still holds the value from the previous item row (i − 1), enforcing the 0/1 constraint.',
  },

  // Machine Learning — Backpropagation & Chain Rule
  {
    id: 'ml-bp-1',
    subject: 'Machine Learning',
    topic: 'Backpropagation & Chain Rule',
    subtopic: 'Sigmoid derivative saturation',
    difficulty: 'Easy',
    prompt:
      'What is the maximum value of the sigmoid activation derivative σ′(z) = σ(z)(1 − σ(z))?',
    options: ['1.0', '0.5', '0.25', '0.1'],
    correctIndex: 2,
    explanation:
      'At z = 0, σ(0) = 0.5, so σ′(0) = 0.5 × 0.5 = 0.25. Across deep layers, multiplying terms ≤ 0.25 causes vanishing gradients.',
  },
  {
    id: 'ml-bp-2',
    subject: 'Machine Learning',
    topic: 'Backpropagation & Chain Rule',
    subtopic: 'Weight gradient equation',
    difficulty: 'Medium',
    prompt:
      'Given layer error signal δ^(l) and previous-layer activation a^(l−1), how is the weight gradient ∂L/∂W^(l) computed?',
    options: [
      'δ^(l) + a^(l−1)',
      'δ^(l) · (a^(l−1))ᵀ',
      '(W^(l))ᵀ · a^(l−1)',
      'σ(z^(l)) / δ^(l)',
    ],
    correctIndex: 1,
    explanation:
      'By the chain rule on z^(l) = W^(l)a^(l−1) + b^(l), the gradient with respect to W^(l) is the outer product δ^(l)(a^(l−1))ᵀ.',
  },
  {
    id: 'ml-bp-3',
    subject: 'Machine Learning',
    topic: 'Backpropagation & Chain Rule',
    subtopic: 'Mitigating vanishing gradients',
    difficulty: 'Hard',
    prompt:
      'Why do residual skip connections (y = F(x) + x) help train very deep neural networks?',
    options: [
      'They remove the need for any activation functions',
      'They create an additive gradient highway (∂y/∂x = ∂F/∂x + I) that prevents exponential decay',
      'They force all weights to remain positive',
      'They replace backpropagation with k-means clustering',
    ],
    correctIndex: 1,
    explanation:
      'The identity term +I lets gradients flow directly backward without repeatedly shrinking through activation derivatives.',
  },

  // Operating Systems — Deadlock Prevention & Avoidance
  {
    id: 'os-dl-1',
    subject: 'Operating Systems',
    topic: 'Deadlock Prevention & Avoidance',
    subtopic: 'Coffman conditions',
    difficulty: 'Easy',
    prompt:
      'Which of the following is NOT one of the four necessary Coffman conditions for deadlock?',
    options: [
      'Mutual Exclusion',
      'Hold and Wait',
      'Preemptive Scheduling',
      'Circular Wait',
    ],
    correctIndex: 2,
    explanation:
      'The four Coffman conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.',
  },
  {
    id: 'os-dl-2',
    subject: 'Operating Systems',
    topic: 'Deadlock Prevention & Avoidance',
    subtopic: "Banker's safe-sequence release step",
    difficulty: 'Medium',
    prompt:
      'In Banker’s Algorithm, after simulating a process Pᵢ finishing execution in a safe sequence, what happens to Work?',
    options: [
      'Work = Work − Need[i]',
      'Work = Work + Allocation[i]',
      'Work resets to zero',
      'Work = Max[i]',
    ],
    correctIndex: 1,
    explanation:
      'When Pᵢ finishes, it releases all resources currently allocated to it back into the available pool: Work = Work + Allocation[i].',
  },
  {
    id: 'os-dl-3',
    subject: 'Operating Systems',
    topic: 'Deadlock Prevention & Avoidance',
    subtopic: 'Circular wait prevention',
    difficulty: 'Hard',
    prompt:
      'How does imposing a strict global ordering on resource lock acquisition prevent deadlocks?',
    options: [
      'It eliminates Mutual Exclusion',
      'It breaks the Circular Wait condition because cycles cannot form in an ordered graph',
      'It forces processes to release locks mid-transaction',
      'It doubles virtual memory page size',
    ],
    correctIndex: 1,
    explanation:
      'Requiring locks to be acquired in strictly increasing order makes a cycle of waiting processes impossible, breaking Circular Wait.',
  },

  // Physics & Calculus — Kinematics & Projectile Motion
  {
    id: 'phys-kin-1',
    subject: 'Physics & Calculus',
    topic: 'Kinematics & Projectile Motion',
    subtopic: 'Vertical velocity decomposition (v0 sin θ)',
    difficulty: 'Easy',
    prompt:
      'For a projectile launched at speed v₀ and angle θ above horizontal, which component determines the time to reach peak height?',
    options: [
      'Horizontal component v₀ cos(θ)',
      'Vertical component v₀ sin(θ)',
      'Total speed v₀ alone regardless of angle',
      'Mass of the projectile',
    ],
    correctIndex: 1,
    explanation:
      'Gravity acts vertically, so peak time t_peak = (v₀ sin θ) / g depends strictly on the initial vertical velocity component.',
  },
  {
    id: 'phys-kin-2',
    subject: 'Physics & Calculus',
    topic: 'Kinematics & Projectile Motion',
    subtopic: 'Maximum height formula',
    difficulty: 'Medium',
    prompt:
      'Ignoring air resistance, what is the maximum height H_max reached by a projectile launched at 20 m/s at 30° (g = 10 m/s²)?',
    options: ['5 meters', '10 meters', '20 meters', '40 meters'],
    correctIndex: 0,
    explanation:
      'v₀y = 20 · sin(30°) = 10 m/s. Using H_max = v₀y² / (2g) = 10² / (2 × 10) = 100 / 20 = 5 meters.',
  },
  {
    id: 'phys-kin-3',
    subject: 'Physics & Calculus',
    topic: 'Kinematics & Projectile Motion',
    subtopic: 'Horizontal velocity invariance',
    difficulty: 'Medium',
    prompt:
      'At the highest point of an ideal projectile trajectory (launched at 45°), what is the projectile’s velocity?',
    options: [
      'Zero in both horizontal and vertical directions',
      'Equal to v₀ cos(45°) horizontally, and 0 vertically',
      'Equal to g downward',
      'Equal to v₀ sin(45°) vertically',
    ],
    correctIndex: 1,
    explanation:
      'Vertical velocity reaches 0 at the peak, while horizontal velocity v₀ cos(θ) remains constant throughout ideal flight.',
  },
];
