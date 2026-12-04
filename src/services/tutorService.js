/**
 * Simulated AI Personal Tutor response service.
 * Designed with an async request/response boundary so it can be replaced
 * directly with a FastAPI + Gemini API client in a later integration phase.
 */

function formatDelay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getLastTutorContext(history = []) {
  for (let i = history.length - 1; i >= 0; i -= 1) {
    if (history[i].role === 'tutor') {
      return history[i];
    }
  }
  return null;
}

function getLastStudentQuestion(history = []) {
  for (let i = history.length - 1; i >= 0; i -= 1) {
    if (history[i].role === 'student') {
      return history[i].text;
    }
  }
  return '';
}

function buildSimplerExplanation({ lastTutor, lastQuestion, subject, topic }) {
  const focusTopic =
    lastTutor?.topic || topic || lastTutor?.explanation?.heading || 'this concept';
  const combined = `${focusTopic} ${lastQuestion}`.toLowerCase();

  if (combined.includes('dijkstra') || combined.includes('bellman') || combined.includes('shortest')) {
    return {
      heading: 'Simpler Intuition: Road Toll Analogy',
      summary:
        'Think of edge weights like road tolls. Dijkstra assumes you only ever pay money; Bellman-Ford allows roads that pay you a rebate.',
      sections: [
        {
          title: 'Everyday analogy',
          paragraphs: [
            'Suppose two routes lead to City B. Route 1 costs $5 right away, and Route 2 starts at $8. If every future road costs at least $0, Route 2 can never beat $5—so Dijkstra locks in $5 and moves on.',
            'Now imagine a secret road after the $8 leg that gives you a -$6 rebate (making the total $2). Because Dijkstra already locked City B at $5, it misses the $2 route.',
          ],
        },
        {
          title: 'Key takeaway',
          bullets: [
            'Use Dijkstra when all costs are zero or positive.',
            'Use Bellman-Ford when negative weights (rebates) can appear—it re-checks every road V - 1 times so no shortcut is missed.',
          ],
        },
      ],
      followUps: [
        'Walk me through a 3-node counterexample step-by-step',
        'Why is V - 1 passes enough for Bellman-Ford?',
      ],
    };
  }

  if (combined.includes('eigen') || combined.includes('matrix') || combined.includes('linear')) {
    return {
      heading: 'Simpler Intuition: Stretching a Rubber Sheet',
      summary:
        'Imagine drawing arrows on a rubber sheet and stretching it. Most arrows rotate, but eigenvectors stay pointing along their original line.',
      sections: [
        {
          title: 'What happens visually',
          paragraphs: [
            'A matrix transformation stretches, squishes, or rotates every vector in space. Almost every arrow gets knocked off its starting direction.',
            'An eigenvector is a special arrow that stays on the exact same line—it only gets longer, shorter, or flipped backwards. The eigenvalue is just that stretch multiplier.',
          ],
          math: ['A * v = lambda * v   (stretch factor = lambda)'],
        },
        {
          title: 'Quick rule of thumb',
          bullets: [
            'lambda = 2 means the vector doubles in length in the same direction.',
            'lambda = -1 means the vector flips to the opposite direction.',
            'lambda = 0 means the matrix squashes that direction down to zero.',
          ],
        },
      ],
      followUps: [
        'How do we actually compute lambda from det(A - lambda*I) = 0?',
        'Why do eigenvalues matter in machine learning (PCA)?',
      ],
    };
  }

  if (combined.includes('backprop') || combined.includes('gradient') || combined.includes('sigmoid')) {
    return {
      heading: 'Simpler Intuition: Assigning Blame Backwards',
      summary:
        'Backpropagation asks how much each layer contributed to the final error, passing a correction signal backward like a relay race.',
      sections: [
        {
          title: 'Why signals shrink (vanishing gradients)',
          paragraphs: [
            'Imagine whispering a number down a line of 10 people where each person multiplies it by 0.25 before passing it on. By the time it reaches the first person, the message is nearly zero.',
            'Sigmoid squashes derivatives to at most 0.25, so deep networks stop updating early weights. ReLU passes gradients of 1 for positive values, keeping the signal alive.',
          ],
          math: ['0.25^10 ≈ 0.00000095   (signal vanishes across 10 layers)'],
        },
      ],
      followUps: [
        'Show the chain rule equation for one hidden layer',
        'How does ReLU solve vanishing gradients?',
      ],
    };
  }

  return {
    heading: `Simpler Breakdown: ${focusTopic}`,
    summary: `Here is a stripped-down explanation of ${focusTopic} without heavy jargon, building directly on our ${subject !== 'Any Subject' ? subject : 'current'} discussion.`,
    sections: [
      {
        title: 'Core idea in plain terms',
        paragraphs: [
          `At its simplest, ${focusTopic} answers one practical question: how do individual parts combine to produce a predictable result?`,
          'Instead of memorizing formulas first, focus on three questions: (1) what goes in, (2) what rule transforms it, and (3) what constraint or edge case can break that rule.',
        ],
      },
      {
        title: '3-step mental checklist',
        bullets: [
          'Identify the inputs and units before applying any rule.',
          'Trace a tiny 2-step example with concrete numbers.',
          'Check boundary cases (zero, negative values, or empty inputs).',
        ],
      },
    ],
    followUps: [
      `Give me a concrete numerical example for ${focusTopic}`,
      'Test me with one quick check question',
    ],
  };
}

function buildTopicExplanation({ question, subject, topic, history }) {
  const q = question.toLowerCase();
  const contextNote =
    history.length > 0
      ? `Building on our previous discussion`
      : `Within ${subject !== 'Any Subject' ? subject : 'your study session'}`;

  if (q.includes('dijkstra') || q.includes('bellman')) {
    return {
      heading: 'Dijkstra vs. Bellman-Ford: Negative Weights & Trade-offs',
      summary:
        'Dijkstra assumes path costs never decrease as you add edges. Bellman-Ford relaxes all edges repeatedly so negative weights are handled safely.',
      sections: [
        {
          title: '1. Why Dijkstra fails on negative edges',
          paragraphs: [
            'Dijkstra relies on a greedy invariant: the closest unsettled vertex already has its final shortest distance. A negative edge downstream can create a cheaper path to a vertex that was already settled.',
          ],
        },
        {
          title: '2. Complexity & when to choose each',
          bullets: [
            'Choose Dijkstra when all edge weights are non-negative (GPS maps, network latency).',
            'Choose Bellman-Ford when edges can be negative or you need to detect negative-weight cycles (arbitrage, constraint graphs).',
          ],
          math: [
            'Dijkstra:      T(V, E) = O((V + E) log V)',
            'Bellman-Ford:  T(V, E) = O(V * E)',
          ],
        },
      ],
      followUps: [
        'Explain this simpler',
        'Walk me through a 3-node counterexample',
        'How does Bellman-Ford detect a negative cycle?',
      ],
    };
  }

  if (q.includes('negative cycle')) {
    return {
      heading: 'Detecting Negative-Weight Cycles in Bellman-Ford',
      summary:
        'Any simple shortest path in a V-vertex graph uses at most V - 1 edges. A distance drop on the V-th pass proves a negative cycle exists.',
      sections: [
        {
          title: 'How the V-th pass works',
          paragraphs: [
            'After V - 1 full relaxation passes over all E edges, every shortest path without cycles has converged. If running one additional pass still lowers any dist[v] < dist[u] + w(u, v) check, a loop with net negative weight is reachable.',
          ],
          math: ['If dist[u] + w(u, v) < dist[v] on pass V  =>  Negative Cycle Detected'],
        },
        {
          title: 'Why this matters',
          bullets: [
            'In a negative cycle, you could loop infinitely to make the path cost arbitrarily small (-infinity).',
            'Detecting it early prevents infinite loops and flags invalid routing/arbitrage states.',
          ],
        },
      ],
      followUps: [
        'Explain this simpler',
        'Which nodes are affected by a negative cycle?',
      ],
    };
  }

  if (q.includes('eigen')) {
    return {
      heading: 'Geometric Meaning of Eigenvalues & Eigenvectors',
      summary:
        'When a square matrix A transforms space, eigenvectors keep their original line of direction while eigenvalues measure how much they scale.',
      sections: [
        {
          title: '1. The defining equation',
          paragraphs: [
            'For a square n x n matrix A, a non-zero vector v is an eigenvector if multiplying by A produces a scalar multiple of v.',
          ],
          math: ['A * v = lambda * v', 'det(A - lambda * I) = 0   (characteristic equation)'],
        },
        {
          title: '2. Practical interpretation',
          bullets: [
            'Direction invariant: v defines an axis that does not rotate under the linear map A.',
            'Magnitude scaling: |lambda| > 1 stretches along v, 0 < |lambda| < 1 shrinks, and lambda < 0 reverses direction.',
            'Applications: Principal Component Analysis (PCA), vibration modes, and Google PageRank.',
          ],
        },
      ],
      followUps: [
        'Explain this simpler',
        'How do we solve det(A - lambda*I) = 0 for a 2x2 matrix?',
        'Why do eigenvalues matter in PCA?',
      ],
    };
  }

  if (q.includes('backprop') || q.includes('vanish') || q.includes('chain rule')) {
    return {
      heading: 'Backpropagation, Chain Rule & Vanishing Gradients',
      summary:
        'Backpropagation computes parameter gradients layer-by-layer from output to input using the multivariable chain rule.',
      sections: [
        {
          title: '1. Chain rule through layers',
          paragraphs: [
            'To update weights W^(l) in layer l, we multiply the downstream error signal delta^(l+1) by the transpose weight matrix and the local activation derivative.',
          ],
          math: [
            'delta^(l) = ((W^(l+1))^T * delta^(l+1)) * sigma\'(z^(l))',
            'dL / dW^(l) = delta^(l) * (a^(l-1))^T',
          ],
        },
        {
          title: '2. Why sigmoid gradients vanish',
          bullets: [
            'The sigmoid derivative reaches its maximum at z = 0 with sigma\'(0) = 0.25.',
            'Multiplying fractions <= 0.25 across L layers shrinks gradients exponentially as (0.25)^L.',
            'Switching to ReLU (derivative = 1 for z > 0) and residual connections prevents gradient collapse.',
          ],
        },
      ],
      followUps: [
        'Explain this simpler',
        'How does ReLU avoid vanishing gradients?',
        'What is the difference between vanishing and exploding gradients?',
      ],
    };
  }

  if (q.includes('deadlock') || q.includes('coffman') || q.includes('banker')) {
    return {
      heading: "Deadlock Conditions & Banker's Algorithm",
      summary:
        'Deadlock occurs when processes wait indefinitely for resources held by each other. Avoidance checks whether every allocation leaves a safe execution sequence.',
      sections: [
        {
          title: '1. Four Coffman conditions (all must hold simultaneously)',
          bullets: [
            'Mutual Exclusion: At least one resource is non-shareable.',
            'Hold and Wait: A process holds resources while requesting more.',
            'No Preemption: Resources cannot be forcibly taken away.',
            'Circular Wait: A closed cycle of processes waits on each other.',
          ],
        },
        {
          title: "2. How Banker's Algorithm avoids deadlock",
          paragraphs: [
            'Before granting a request, the OS simulates the allocation and checks if at least one safe sequence exists where every process can finish using Available + Held resources.',
          ],
          math: ['Need[i] = Max[i] - Allocation[i]', 'Safe if Need[i] <= Work for all processes in sequence'],
        },
      ],
      followUps: [
        'Explain this simpler',
        'Walk through a safe-sequence check example',
        'What is the difference between deadlock prevention and avoidance?',
      ],
    };
  }

  const label = topic || (subject !== 'Any Subject' ? subject : 'your question');
  const prevQuestion = getLastStudentQuestion(history);
  const continuityLine =
    history.length > 0 && prevQuestion
      ? `${contextNote} ("${prevQuestion.slice(0, 68)}${prevQuestion.length > 68 ? '...' : ''}"), here is how this connects:`
      : `${contextNote}, let's break down ${label} step-by-step:`;

  return {
    heading: topic ? `${topic} — Guided Explanation` : `Guided Explanation (${subject})`,
    summary: continuityLine,
    sections: [
      {
        title: '1. Core Principle',
        paragraphs: [
          `Your question focuses on "${question.trim()}". The key is separating the underlying rule from the mechanics: first identify what quantities or states are changing, then check the invariant that governs each step.`,
        ],
      },
      {
        title: '2. Structured Breakdown',
        bullets: [
          `Context: ${subject}${topic ? ` • ${topic}` : ''}`,
          'Mechanism: Break the problem into small transitions and verify assumptions before moving to the next step.',
          'Common Pitfall: Skipping boundary conditions (edge cases, units, or base cases) often leads to subtle errors.',
        ],
      },
    ],
    followUps: [
      'Explain this simpler',
      `Give me a worked example for ${topic || 'this concept'}`,
      'What common mistake should I watch out for?',
    ],
  };
}

/**
 * Generates a simulated tutor response preserving subject, topic, and conversation history.
 *
 * @param {Object} params
 * @param {string} params.question
 * @param {string} params.subject
 * @param {string} params.topic
 * @param {Array} params.history
 * @param {'standard'|'simpler'} [params.mode]
 */
export async function generateTutorReply({
  question,
  subject = 'Any Subject',
  topic = '',
  history = [],
  mode = 'standard',
}) {
  await formatDelay(520);

  const trimmed = question.trim();
  const qLower = trimmed.toLowerCase();
  const isSimplerRequest =
    mode === 'simpler' ||
    qLower.includes('simpler') ||
    qLower.includes('simplify') ||
    qLower.includes('easier') ||
    qLower.includes("don't understand") ||
    qLower.includes('clarify');

  const lastTutor = getLastTutorContext(history);
  const lastQuestion = getLastStudentQuestion(history);

  const explanation = isSimplerRequest
    ? buildSimplerExplanation({ lastTutor, lastQuestion, subject, topic })
    : buildTopicExplanation({ question: trimmed, subject, topic, history });

  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    role: 'tutor',
    subject: subject || lastTutor?.subject || 'Any Subject',
    topic: topic || lastTutor?.topic || '',
    timestamp: new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    }),
    explanation,
  };
}
