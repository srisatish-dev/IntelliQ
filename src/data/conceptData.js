export const CONCEPT_PRESETS = [
  {
    id: 'eigenvalues',
    label: 'Eigenvalues & Eigenvectors',
    subject: 'Linear Algebra',
  },
  {
    id: 'backpropagation',
    label: 'Backpropagation',
    subject: 'Machine Learning',
  },
  {
    id: 'dynamic-programming',
    label: 'Dynamic Programming',
    subject: 'Data Structures & Algorithms',
  },
  {
    id: 'virtual-memory',
    label: 'Virtual Memory & Paging',
    subject: 'Operating Systems',
  },
];

export const CONCEPT_SUBJECTS = [
  'All Subjects',
  'Linear Algebra',
  'Machine Learning',
  'Data Structures & Algorithms',
  'Operating Systems',
  'Calculus & Physics',
];

export const DIFFICULTY_LEVELS = [
  { id: 'intuitive', label: 'Intuitive (Beginner)' },
  { id: 'standard', label: 'Standard (College)' },
  { id: 'rigorous', label: 'Rigorous (Formal)' },
];

export const CONCEPT_LIBRARY = {
  eigenvalues: {
    id: 'eigenvalues',
    title: 'Eigenvalues & Eigenvectors',
    subject: 'Linear Algebra',
    oneLineSummary:
      'Special directions (eigenvectors) that stay on their original line when transformed by a matrix, scaled by a stretch factor (eigenvalue).',
    explanations: {
      intuitive: {
        paragraphs: [
          'Imagine drawing hundreds of arrows on a stretchy rubber sheet, all starting from the center dot. When you pull and twist the sheet, almost every arrow rotates onto a brand-new angle.',
          'Eigenvectors are the rare arrows that stay pointing along the exact same line—only getting longer, shorter, or flipped backwards. The eigenvalue (λ) is simply the number telling you how much that arrow was stretched.',
        ],
        analogy:
          'Think of a spinning globe: every point on the surface moves in a circle except the North–South axis line, which stays fixed in direction.',
        formula: 'A · v = λ · v   (Matrix A stretches vector v by factor λ)',
      },
      standard: {
        paragraphs: [
          'For a square n × n matrix A representing a linear transformation, a non-zero vector v is an eigenvector if multiplying A by v only scales v by a scalar λ without rotating it off its span.',
          'To find eigenvalues, we rewrite Av = λv as (A − λI)v = 0, which has non-zero solutions only when the matrix (A − λI) collapses space—meaning det(A − λI) = 0.',
        ],
        analogy:
          'Finding eigenvectors discovers the natural coordinate axes of a linear system where coupled equations decouple into simple scaling.',
        formula: 'det(A − λI) = 0   →   solve for λ, then solve (A − λI)v = 0',
      },
      rigorous: {
        paragraphs: [
          'Given a linear operator T: V → V on a finite-dimensional vector space V over field F, λ ∈ F is an eigenvalue if ker(T − λI) ≠ {0}. The subspace E_λ = ker(T − λI) is the eigenspace corresponding to λ.',
          'T is diagonalizable over F if and only if V decomposes as the direct sum of its eigenspaces, i.e., geometric multiplicity dim(E_λ) equals algebraic multiplicity for every root of the characteristic polynomial.',
        ],
        analogy:
          'Spectral decomposition expresses a symmetric/Hermitian operator as orthogonal projections onto invariant 1D eigenspaces.',
        formula: 'A = P · D · P⁻¹   (when n linearly independent eigenvectors exist)',
      },
    },
    prerequisites: [
      {
        id: 'linear-transformations',
        title: 'Linear Transformations',
        readiness: 'mastered',
        reason: 'Understand how matrices stretch, rotate, and shear vectors in space.',
      },
      {
        id: 'determinants',
        title: 'Determinants',
        readiness: 'review',
        reason: 'Needed to solve det(A − λI) = 0 where the transform collapses volume to zero.',
      },
    ],
    subtopics: [
      {
        id: 'characteristic-equation',
        title: 'Characteristic Polynomial',
        role: 'Computation',
        summary: 'Setting det(A − λI) = 0 turns the matrix problem into a polynomial equation in λ.',
      },
      {
        id: 'eigenspace-nullspace',
        title: 'Eigenspace & Null Space',
        role: 'Structure',
        summary: 'Every eigenvector for λ lives inside the null space of (A − λI).',
      },
    ],
    relatedConcepts: [
      {
        id: 'pca',
        title: 'Principal Component Analysis (PCA)',
        relationship: 'Applied in ML',
        summary: 'Uses top eigenvectors of the covariance matrix to compress high-dimensional datasets.',
      },
      {
        id: 'diagonalization',
        title: 'Matrix Diagonalization & SVD',
        relationship: 'Extends to',
        summary: 'Simplifies matrix powers A^k and generalizes to non-square matrices via Singular Value Decomposition.',
      },
    ],
    graph: {
      nodes: [
        {
          id: 'linear-transformations',
          label: 'Linear Transformations',
          category: 'prerequisite',
          shortTag: 'Prerequisite',
          relationshipNote: 'Foundation: defines what matrix multiplication A·v does geometrically.',
          explanation:
            'A matrix A acts as a function mapping vectors to new positions while keeping grid lines parallel and evenly spaced.',
        },
        {
          id: 'determinants',
          label: 'Determinants',
          category: 'prerequisite',
          shortTag: 'Prerequisite',
          relationshipNote: 'Used to find λ where (A − λI) flattens space: det(A − λI) = 0.',
          explanation:
            'The determinant measures the area or volume scaling factor of a matrix; zero determinant means space collapses onto a lower dimension.',
        },
        {
          id: 'eigenvalues',
          label: 'Eigenvalues & Eigenvectors',
          category: 'core',
          shortTag: 'Core Concept',
          relationshipNote: 'Central concept connecting matrix geometry to invariant directions.',
          explanation:
            'Eigenvectors keep their span under transformation A, and eigenvalues measure the scalar factor by which they stretch or flip.',
        },
        {
          id: 'characteristic-equation',
          label: 'Characteristic Equation',
          category: 'subtopic',
          shortTag: 'Subtopic',
          relationshipNote: 'Subtopic: algebraic method det(A − λI) = 0 used to compute λ.',
          explanation:
            'Expanding det(A − λI) = 0 produces a degree-n polynomial whose roots are the eigenvalues of matrix A.',
        },
        {
          id: 'eigenspace-nullspace',
          label: 'Eigenspace (Null Space)',
          category: 'subtopic',
          shortTag: 'Subtopic',
          relationshipNote: 'Subtopic: collection of all eigenvectors sharing eigenvalue λ.',
          explanation:
            'Once λ is known, solving (A − λI)v = 0 finds the basis vectors that span the invariant direction.',
        },
        {
          id: 'pca',
          label: 'PCA in Machine Learning',
          category: 'related',
          shortTag: 'Related',
          relationshipNote: 'Application: top eigenvectors capture maximum data variance.',
          explanation:
            'Principal Component Analysis projects features onto the eigenvectors of the covariance matrix with the largest eigenvalues.',
        },
        {
          id: 'diagonalization',
          label: 'Diagonalization & SVD',
          category: 'related',
          shortTag: 'Related',
          relationshipNote: 'Extension: decomposes A into PDP⁻¹ or UΣVᵀ.',
          explanation:
            'Diagonalizing a matrix makes computing A^k or solving systems of differential equations dramatically faster.',
        },
      ],
      edges: [
        { from: 'linear-transformations', to: 'eigenvalues', label: 'defines' },
        { from: 'determinants', to: 'eigenvalues', label: 'solves' },
        { from: 'eigenvalues', to: 'characteristic-equation', label: 'uses' },
        { from: 'eigenvalues', to: 'eigenspace-nullspace', label: 'forms' },
        { from: 'eigenvalues', to: 'pca', label: 'powers' },
        { from: 'eigenvalues', to: 'diagonalization', label: 'enables' },
      ],
    },
  },

  backpropagation: {
    id: 'backpropagation',
    title: 'Backpropagation',
    subject: 'Machine Learning',
    oneLineSummary:
      'An efficient algorithm that uses the chain rule to pass prediction error backward through a neural network so every weight knows how to adjust.',
    explanations: {
      intuitive: {
        paragraphs: [
          'When a neural network makes a wrong prediction, every weight in every layer shares part of the blame. Checking each weight one-by-one would be painfully slow.',
          'Backpropagation starts at the final error and walks backward layer-by-layer, telling each weight whether nudging it up or down will reduce the mistake.',
        ],
        analogy:
          'Like tracing a late delivery back through a supply chain: each station checks how much delay it added and adjusts its own schedule accordingly.',
        formula: 'δ^(l) = ((W^(l+1))ᵀ · δ^(l+1)) ⊙ σ′(z^(l))',
      },
      standard: {
        paragraphs: [
          'Backpropagation applies reverse-mode automatic differentiation to compute ∂L/∂W^(l) for all layers in a single forward and backward pass.',
          'Intermediate activations a^(l) cached during forward propagation are combined with downstream error signals δ^(l+1) via the multivariable chain rule.',
        ],
        analogy:
          'Reverse-mode differentiation reuses shared downstream derivative paths instead of recomputing them for each parameter.',
        formula: '∂L / ∂W^(l) = δ^(l) · (a^(l−1))ᵀ',
      },
      rigorous: {
        paragraphs: [
          'Viewing a neural network as a directed acyclic computational graph of differentiable compositions f_L ∘ … ∘ f_1, backpropagation computes vector-Jacobian products (VJPs) from the scalar loss node backward.',
          'Time complexity matches the forward pass O(W), avoiding the O(W²) cost of forward-mode differentiation for many-to-one loss functions.',
        ],
        analogy:
          'Adjoint state propagation along a computational graph.',
        formula: '∇_θ L = Σ_l (J_lᵀ · δ^(l+1))',
      },
    },
    prerequisites: [
      {
        id: 'chain-rule',
        title: 'Multivariable Chain Rule',
        readiness: 'mastered',
        reason: 'Explains how derivatives multiply across nested layer functions.',
      },
      {
        id: 'matrix-calculus',
        title: 'Matrix Multiplication & Transposes',
        readiness: 'mastered',
        reason: 'Propagates error vectors backward through weight matrices Wᵀ.',
      },
    ],
    subtopics: [
      {
        id: 'forward-cache',
        title: 'Forward Pass Caching',
        role: 'Preparation',
        summary: 'Stores pre-activations z^(l) and activations a^(l) needed for backward derivatives.',
      },
      {
        id: 'error-signal',
        title: 'Local Gradient & Delta (δ)',
        role: 'Core Step',
        summary: 'Combines downstream error with local activation derivative σ′(z).',
      },
    ],
    relatedConcepts: [
      {
        id: 'gradient-descent',
        title: 'Gradient Descent & Adam',
        relationship: 'Feeds into',
        summary: 'Uses the gradients produced by backpropagation to update model weights.',
      },
      {
        id: 'vanishing-gradients',
        title: 'Vanishing Gradients & ReLU',
        relationship: 'Failure mode',
        summary: 'Repeated multiplication by small sigmoid derivatives shrinks early-layer gradients.',
      },
    ],
    graph: {
      nodes: [
        {
          id: 'chain-rule',
          label: 'Chain Rule',
          category: 'prerequisite',
          shortTag: 'Prerequisite',
          relationshipNote: 'Mathematical rule allowing derivatives to flow across composite layers.',
          explanation:
            'If y = f(g(x)), then dy/dx = (dy/dg) · (dg/dx). Backpropagation applies this recursively.',
        },
        {
          id: 'matrix-calculus',
          label: 'Matrix Transposes',
          category: 'prerequisite',
          shortTag: 'Prerequisite',
          relationshipNote: 'Aligns dimensions when passing error signals backward across weights.',
          explanation:
            'Forward propagation multiplies by W; backward propagation multiplies by Wᵀ.',
        },
        {
          id: 'backpropagation',
          label: 'Backpropagation',
          category: 'core',
          shortTag: 'Core Concept',
          relationshipNote: 'Computes gradients for all parameters in one backward sweep.',
          explanation:
            'Propagates loss sensitivity backward from output to input using cached activations.',
        },
        {
          id: 'forward-cache',
          label: 'Forward Activation Cache',
          category: 'subtopic',
          shortTag: 'Subtopic',
          relationshipNote: 'Subtopic: values saved during forward pass for derivative evaluation.',
          explanation:
            'Computing ∂L/∂W^(l) requires knowing the input activation a^(l−1) that entered layer l.',
        },
        {
          id: 'error-signal',
          label: 'Error Signal (δ)',
          category: 'subtopic',
          shortTag: 'Subtopic',
          relationshipNote: 'Subtopic: sensitivity of loss with respect to layer pre-activation z.',
          explanation:
            'Each layer multiplies incoming δ^(l+1) by Wᵀ and local activation derivative σ′(z).',
        },
        {
          id: 'gradient-descent',
          label: 'Gradient Descent',
          category: 'related',
          shortTag: 'Related',
          relationshipNote: 'Optimizer step that updates weights using computed gradients.',
          explanation:
            'Updates W ← W − η·∇L repeatedly to minimize training loss.',
        },
        {
          id: 'vanishing-gradients',
          label: 'Vanishing Gradients',
          category: 'related',
          shortTag: 'Related',
          relationshipNote: 'Key issue when activation derivatives are repeatedly < 1.',
          explanation:
            'Using ReLU and residual skip connections keeps gradients healthy in deep networks.',
        },
      ],
      edges: [
        { from: 'chain-rule', to: 'backpropagation', label: 'enables' },
        { from: 'matrix-calculus', to: 'backpropagation', label: 'shapes' },
        { from: 'backpropagation', to: 'forward-cache', label: 'reads' },
        { from: 'backpropagation', to: 'error-signal', label: 'computes' },
        { from: 'backpropagation', to: 'gradient-descent', label: 'feeds' },
        { from: 'backpropagation', to: 'vanishing-gradients', label: 'can suffer' },
      ],
    },
  },

  'dynamic-programming': {
    id: 'dynamic-programming',
    title: 'Dynamic Programming',
    subject: 'Data Structures & Algorithms',
    oneLineSummary:
      'Solving complex problems by breaking them into overlapping subproblems and storing each subproblem answer once so it is never recomputed.',
    explanations: {
      intuitive: {
        paragraphs: [
          'Imagine someone asks you what 1+1+1+1+1+1 equals—you count to 6. If they then add "+1" at the end, you do not recount from 1; you remember "6" and say "7".',
          'Dynamic programming applies that exact memory trick to recursion: whenever a problem repeats the same smaller sub-questions, save each answer in a table the first time and look it up instantly afterward.',
        ],
        analogy:
          'Writing answers on sticky notes instead of re-solving the same math puzzle from scratch every time it shows up.',
        formula: 'DP = Recursion + Memoization (or Bottom-Up Table)',
      },
      standard: {
        paragraphs: [
          'Dynamic programming applies when a problem exhibits two properties: optimal substructure (an optimal solution is built from optimal sub-solutions) and overlapping subproblems.',
          'You can implement it top-down using recursion with a memo cache, or bottom-up by filling a state table in dependency order.',
        ],
        analogy:
          'Turning an exponential recursion tree into a directed acyclic graph (DAG) of unique states.',
        formula: 'dp[state] = combine(dp[smaller_state_1], dp[smaller_state_2], ...)',
      },
      rigorous: {
        paragraphs: [
          'Let G = (V, E) be the state-dependency DAG induced by a Bellman recurrence. Dynamic programming computes f(v) in topological order (bottom-up) or via DFS memoization (top-down) in O(|V| + |E|) time.',
          'Space optimization often reduces O(|V|) memory to O(layer_width) when transitions depend only on the immediately preceding stage.',
        ],
        analogy:
          'Shortest/optimal path evaluation over a topological ordering of states.',
        formula: 'T = (# unique states) × (transition work per state)',
      },
    },
    prerequisites: [
      {
        id: 'recursion',
        title: 'Recursion & Base Cases',
        readiness: 'mastered',
        reason: 'Every DP transition starts by expressing a problem in terms of smaller inputs.',
      },
      {
        id: 'time-complexity',
        title: 'Time & Space Complexity',
        readiness: 'mastered',
        reason: 'Helps recognize when naive recursion explodes exponentially (e.g. O(2^n)).',
      },
    ],
    subtopics: [
      {
        id: 'overlapping-subproblems',
        title: 'Overlapping Subproblems',
        role: 'Condition',
        summary: 'Same sub-states appear repeatedly across recursive branches.',
      },
      {
        id: 'state-transition',
        title: 'State & Recurrence Relation',
        role: 'Design Step',
        summary: 'Defining what dp[i] represents and how it builds from smaller indices.',
      },
    ],
    relatedConcepts: [
      {
        id: 'greedy-algorithms',
        title: 'Greedy Algorithms',
        relationship: 'Contrasts with',
        summary: 'Greedy commits to one local choice; DP evaluates all valid subproblem choices.',
      },
      {
        id: 'shortest-paths',
        title: 'Shortest Paths (Bellman-Ford)',
        relationship: 'Realizes',
        summary: 'Bellman-Ford is essentially bottom-up DP over edge count and destination vertex.',
      },
    ],
    graph: {
      nodes: [
        {
          id: 'recursion',
          label: 'Recursion',
          category: 'prerequisite',
          shortTag: 'Prerequisite',
          relationshipNote: 'Provides the self-similar subproblem decomposition.',
          explanation:
            'Breaks a problem down into smaller instances until reaching trivial base cases.',
        },
        {
          id: 'time-complexity',
          label: 'Big-O Complexity',
          category: 'prerequisite',
          shortTag: 'Prerequisite',
          relationshipNote: 'Reveals why repeated recursive calls need caching.',
          explanation:
            'Counting unique states shows how caching drops exponential O(2^n) down to polynomial O(n).',
        },
        {
          id: 'dynamic-programming',
          label: 'Dynamic Programming',
          category: 'core',
          shortTag: 'Core Concept',
          relationshipNote: 'Caches overlapping subproblem results for optimal efficiency.',
          explanation:
            'Combines optimal substructure with state caching (top-down memoization or bottom-up tabulation).',
        },
        {
          id: 'overlapping-subproblems',
          label: 'Overlapping Subproblems',
          category: 'subtopic',
          shortTag: 'Subtopic',
          relationshipNote: 'Subtopic: repeated sub-queries that make caching worthwhile.',
          explanation:
            'Unlike merge sort (independent halves), DP problems hit identical sub-states many times.',
        },
        {
          id: 'state-transition',
          label: 'State & Recurrence',
          category: 'subtopic',
          shortTag: 'Subtopic',
          relationshipNote: 'Subtopic: formula connecting dp[state] to earlier states.',
          explanation:
            'Clear state definition is 80% of solving any DP problem cleanly.',
        },
        {
          id: 'greedy-algorithms',
          label: 'Greedy Algorithms',
          category: 'related',
          shortTag: 'Related',
          relationshipNote: 'Alternative when a local optimal choice is provably globally safe.',
          explanation:
            'Greedy avoids storing a DP table when one choice strictly dominates all others.',
        },
        {
          id: 'shortest-paths',
          label: 'Bellman-Ford Shortest Path',
          category: 'related',
          shortTag: 'Related',
          relationshipNote: 'Classic graph algorithm built as bottom-up DP.',
          explanation:
            'Computes shortest paths using at most k edges from results using k − 1 edges.',
        },
      ],
      edges: [
        { from: 'recursion', to: 'dynamic-programming', label: 'structures' },
        { from: 'time-complexity', to: 'dynamic-programming', label: 'motivates' },
        { from: 'dynamic-programming', to: 'overlapping-subproblems', label: 'exploits' },
        { from: 'dynamic-programming', to: 'state-transition', label: 'requires' },
        { from: 'dynamic-programming', to: 'greedy-algorithms', label: 'contrasts' },
        { from: 'dynamic-programming', to: 'shortest-paths', label: 'powers' },
      ],
    },
  },

  'virtual-memory': {
    id: 'virtual-memory',
    title: 'Virtual Memory & Paging',
    subject: 'Operating Systems',
    oneLineSummary:
      'Gives every running program its own clean, private address space by translating virtual pages into physical RAM frames on demand.',
    explanations: {
      intuitive: {
        paragraphs: [
          'Imagine five students sharing one tiny library desk, each reading a 500-page textbook. Instead of placing all 2,500 pages on the desk at once, each student keeps only the 4 pages they are reading right now on the desk and leaves the rest on the shelf.',
          'Virtual memory gives every program the illusion of a huge, private workspace, while the OS and CPU quietly map active 4 KB "pages" into whatever physical RAM "frames" are free.',
        ],
        analogy:
          'A bookmark + shelf index system that lets many programs share limited physical RAM safely without stepping on each other.',
        formula: 'Physical Address = Frame(Page Table[VPN]) + Offset',
      },
      standard: {
        paragraphs: [
          'The Memory Management Unit (MMU) splits every virtual address into a Virtual Page Number (VPN) and a page offset. Using the process page table (accelerated by the TLB), it translates the VPN into a Physical Frame Number (PFN).',
          'If a page is not currently in RAM (valid bit = 0), the hardware raises a page fault so the OS can load the page from disk and resume execution.',
        ],
        analogy:
          'An address translation layer isolating process memory while supporting demand paging.',
        formula: 'Effective Access Time = (1 − p) · t_mem + p · t_page_fault',
      },
      rigorous: {
        paragraphs: [
          'Multi-level radix page tables (e.g. x86-64 4-level paging) avoid allocating contiguous page-table arrays for sparse 48-bit virtual address spaces.',
          'Translation Lookaside Buffer (TLB) hit ratios exceeding 99% keep address translation near single-cycle latency; page replacement policies (LRU approximation / Clock) minimize thrashing under memory pressure.',
        ],
        analogy:
          'Hierarchical hardware-walked indirection tables backed by associative caching.',
        formula: 'VA = [PML4 | PDPT | PD | PT | 12-bit Offset]',
      },
    },
    prerequisites: [
      {
        id: 'binary-addressing',
        title: 'Binary & Hexadecimal Addressing',
        readiness: 'mastered',
        reason: 'Needed to split a virtual address into upper page-number bits and lower offset bits.',
      },
      {
        id: 'cpu-cache',
        title: 'CPU Caching & Locality',
        readiness: 'review',
        reason: 'Explains why programs mostly access a small working set of pages at any time.',
      },
    ],
    subtopics: [
      {
        id: 'page-table-tlb',
        title: 'Page Table & TLB',
        role: 'Translation',
        summary: 'Maps virtual page numbers to physical frames with a fast hardware cache (TLB).',
      },
      {
        id: 'page-faults',
        title: 'Page Fault Handling',
        role: 'Demand Loading',
        summary: 'OS trap triggered when a valid virtual page has not yet been loaded into RAM.',
      },
    ],
    relatedConcepts: [
      {
        id: 'process-isolation',
        title: 'Process Isolation & Protection',
        relationship: 'Guarantees',
        summary: 'Prevents one process from reading or corrupting another process’s memory frames.',
      },
      {
        id: 'page-replacement',
        title: 'Page Replacement (LRU / Clock)',
        relationship: 'Depends on',
        summary: 'Decides which frame to evict to disk when physical RAM becomes full.',
      },
    ],
    graph: {
      nodes: [
        {
          id: 'binary-addressing',
          label: 'Binary Addressing',
          category: 'prerequisite',
          shortTag: 'Prerequisite',
          relationshipNote: 'Splits address bits into page number and byte offset.',
          explanation:
            'For 4 KB (2¹²) pages, the lowest 12 bits stay unchanged as the offset.',
        },
        {
          id: 'cpu-cache',
          label: 'Spatial & Temporal Locality',
          category: 'prerequisite',
          shortTag: 'Prerequisite',
          relationshipNote: 'Why only active working-set pages need to stay in RAM.',
          explanation:
            'Programs repeatedly access nearby instructions and data, making demand paging fast.',
        },
        {
          id: 'virtual-memory',
          label: 'Virtual Memory & Paging',
          category: 'core',
          shortTag: 'Core Concept',
          relationshipNote: 'Maps isolated virtual spaces onto shared physical RAM frames.',
          explanation:
            'Provides memory isolation, larger address spaces, and efficient RAM sharing across processes.',
        },
        {
          id: 'page-table-tlb',
          label: 'Page Table & TLB',
          category: 'subtopic',
          shortTag: 'Subtopic',
          relationshipNote: 'Subtopic: translation table + fast associative cache in MMU.',
          explanation:
            'TLB caches recent VPN → PFN translations so memory lookups stay fast.',
        },
        {
          id: 'page-faults',
          label: 'Page Faults',
          category: 'subtopic',
          shortTag: 'Subtopic',
          relationshipNote: 'Subtopic: OS exception when an accessed page is on disk.',
          explanation:
            'OS loads the missing page into a free frame, updates the page table, and retries.',
        },
        {
          id: 'process-isolation',
          label: 'Process Isolation',
          category: 'related',
          shortTag: 'Related',
          relationshipNote: 'Security outcome: separate page tables isolate processes.',
          explanation:
            'One program cannot address another program’s frames without explicit shared mapping.',
        },
        {
          id: 'page-replacement',
          label: 'Page Replacement (LRU)',
          category: 'related',
          shortTag: 'Related',
          relationshipNote: 'Policy choosing which frame to evict when RAM is full.',
          explanation:
            'Algorithms like Clock and LRU approximate evicting the least recently used page.',
        },
      ],
      edges: [
        { from: 'binary-addressing', to: 'virtual-memory', label: 'splits' },
        { from: 'cpu-cache', to: 'virtual-memory', label: 'justifies' },
        { from: 'virtual-memory', to: 'page-table-tlb', label: 'translates via' },
        { from: 'virtual-memory', to: 'page-faults', label: 'handles' },
        { from: 'virtual-memory', to: 'process-isolation', label: 'enforces' },
        { from: 'virtual-memory', to: 'page-replacement', label: 'requires' },
      ],
    },
  },
};
