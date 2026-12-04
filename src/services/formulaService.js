/**
 * Formula & Problem-Solving service with real numerical solvers for common
 * physics, linear algebra, and algebra expressions plus structured AI-style
 * step-by-step reasoning. Isolated for future FastAPI + Gemini API replacement.
 */

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function trySolveProjectile(text) {
  const lower = text.toLowerCase();
  if (
    !lower.includes('projectile') &&
    !(lower.includes('angle') && lower.includes('height'))
  ) {
    return null;
  }

  const speedMatch = text.match(/(\d+(?:\.\d+)?)\s*m\/s\b/i);
  const angleMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:°|deg|degrees?)/i);
  const gMatch = text.match(/g\s*=\s*(\d+(?:\.\d+)?)/i);
  const massMatch = text.match(/(\d+(?:\.\d+)?)\s*kg\b/i);

  const v0 = speedMatch ? Number(speedMatch[1]) : 30;
  const thetaDeg = angleMatch ? Number(angleMatch[1]) : 37;
  const g = gMatch ? Number(gMatch[1]) : 9.8;
  const mass = massMatch ? Number(massMatch[1]) : null;

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const sinTheta = Math.sin(thetaRad);
  const v0y = v0 * sinTheta;
  const hMax = (v0y * v0y) / (2 * g);

  const knowns = [
    { symbol: 'v₀', value: `${v0} m/s`, description: 'Initial launch speed' },
    { symbol: 'θ', value: `${thetaDeg}°`, description: 'Launch angle above horizontal' },
    { symbol: 'g', value: `${g} m/s²`, description: 'Gravitational acceleration' },
  ];
  if (mass !== null) {
    knowns.push({
      symbol: 'm',
      value: `${mass} kg`,
      description: 'Mass (cancels out in ideal kinematics)',
    });
  }

  return {
    domain: 'Physics — Classical Mechanics',
    linkedTopic: 'Kinematics & Projectile Motion',
    problemUnderstanding:
      'Determine the peak vertical height reached by a projectile under uniform gravity when launched with an initial speed at a given elevation angle.',
    formulaName: 'Vertical Kinematics Peak Height Formula',
    formulaEquation: 'H_max = (v₀ · sin(θ))² / (2g)',
    whySuitable:
      'At the highest point of the trajectory, the vertical velocity becomes zero (v_y = 0) while horizontal motion does not affect vertical climb. Applying the time-independent kinematic equation v_y² = v₀y² − 2gH directly solves for H_max without needing time of flight.',
    knowns,
    unknowns: [
      { symbol: 'v₀y', description: 'Initial vertical velocity component (m/s)' },
      { symbol: 'H_max', description: 'Maximum height above launch level (m)' },
    ],
    substitution: `H_max = (${v0} · sin(${thetaDeg}°))² / (2 × ${g})`,
    steps: [
      {
        stepNumber: 1,
        title: 'Resolve the initial velocity into its vertical component',
        explanation:
          'Only the vertical component v₀y works against gravity to lift the projectile upward.',
        equation: `v₀y = v₀ · sin(θ) = ${v0} × ${sinTheta.toFixed(4)} = ${v0y.toFixed(2)} m/s`,
      },
      {
        stepNumber: 2,
        title: 'Apply v_y² = v₀y² − 2gH at peak height (v_y = 0)',
        explanation:
          'Substitute v_y = 0 at the top of the arc and rearrange for H_max.',
        equation: `0 = (${v0y.toFixed(2)})² − 2(${g})H_max  ⇒  H_max = ${(v0y * v0y).toFixed(2)} / ${(2 * g).toFixed(2)}`,
      },
      {
        stepNumber: 3,
        title: 'Compute the numerical height and verify units',
        explanation:
          'Dividing (m²/s²) by (m/s²) leaves meters (m), matching a distance quantity.',
        equation: `H_max = ${hMax.toFixed(2)} m`,
      },
    ],
    finalAnswer: `H_max = ${hMax.toFixed(2)} meters`,
    answerNote: 'Mass does not affect maximum height when air resistance is neglected.',
  };
}

function trySolveKineticEnergy(text) {
  const lower = text.toLowerCase();
  if (!lower.includes('kinetic energy')) return null;

  const massMatch = text.match(/(\d+(?:\.\d+)?)\s*kg\b/i);
  const speedMatch = text.match(/(\d+(?:\.\d+)?)\s*m\/s\b/i);

  const m = massMatch ? Number(massMatch[1]) : 1200;
  const v = speedMatch ? Number(speedMatch[1]) : 25;
  const ke = 0.5 * m * v * v;

  return {
    domain: 'Physics — Classical Mechanics',
    linkedTopic: 'Kinematics & Projectile Motion',
    problemUnderstanding:
      'Compute the translational kinetic energy of a moving object given its mass and speed.',
    formulaName: 'Translational Kinetic Energy',
    formulaEquation: 'KE = ½ · m · v²',
    whySuitable:
      'Kinetic energy depends directly on an object’s mass and the square of its instantaneous speed, yielding energy in Joules (kg·m²/s²).',
    knowns: [
      { symbol: 'm', value: `${m} kg`, description: 'Mass of the object' },
      { symbol: 'v', value: `${v} m/s`, description: 'Speed of the object' },
    ],
    unknowns: [{ symbol: 'KE', description: 'Kinetic energy (Joules, J)' }],
    substitution: `KE = 0.5 × ${m} kg × (${v} m/s)²`,
    steps: [
      {
        stepNumber: 1,
        title: 'Square the velocity',
        explanation: 'Kinetic energy scales quadratically with speed.',
        equation: `v² = (${v})² = ${v * v} m²/s²`,
      },
      {
        stepNumber: 2,
        title: 'Multiply by half the mass',
        explanation: 'Combine ½m with v² to get kg·m²/s² (Joules).',
        equation: `KE = 0.5 × ${m} × ${v * v} = ${ke.toLocaleString()} J`,
      },
    ],
    finalAnswer: `KE = ${ke.toLocaleString()} J (${(ke / 1000).toFixed(1)} kJ)`,
    answerNote: '1 Joule = 1 kg·m²/s².',
  };
}

function trySolveMatrixEigenvalues(text) {
  const lower = text.toLowerCase();
  const matrixMatch = text.match(
    /\[\[\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\]\s*,\s*\[\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\]\]/
  );
  if (!matrixMatch && !lower.includes('eigenvalue')) return null;

  const a = matrixMatch ? Number(matrixMatch[1]) : 4;
  const b = matrixMatch ? Number(matrixMatch[2]) : 1;
  const c = matrixMatch ? Number(matrixMatch[3]) : 2;
  const d = matrixMatch ? Number(matrixMatch[4]) : 3;

  const trace = a + d;
  const det = a * d - b * c;
  const disc = trace * trace - 4 * det;

  let finalAnswer = '';
  let rootStep = '';
  if (disc >= 0) {
    const l1 = (trace + Math.sqrt(disc)) / 2;
    const l2 = (trace - Math.sqrt(disc)) / 2;
    const fmt1 = Number.isInteger(l1) ? l1 : l1.toFixed(3);
    const fmt2 = Number.isInteger(l2) ? l2 : l2.toFixed(3);
    rootStep = `λ = (${trace} ± √${disc}) / 2  ⇒  λ₁ = ${fmt1}, λ₂ = ${fmt2}`;
    finalAnswer = `λ₁ = ${fmt1},  λ₂ = ${fmt2}`;
  } else {
    const real = (trace / 2).toFixed(2);
    const imag = (Math.sqrt(-disc) / 2).toFixed(2);
    rootStep = `λ = ${real} ± ${imag}i (complex conjugate pair)`;
    finalAnswer = `λ = ${real} ± ${imag}i`;
  }

  return {
    domain: 'Linear Algebra',
    linkedTopic: 'Eigenvalues & Eigenvectors',
    problemUnderstanding:
      'Find the scalar eigenvalues λ of a 2×2 matrix A where Av = λv has non-zero eigenvector solutions.',
    formulaName: '2×2 Characteristic Polynomial',
    formulaEquation: 'det(A − λI) = λ² − tr(A)λ + det(A) = 0',
    whySuitable:
      'Setting det(A − λI) = 0 finds exact scalar values λ that make (A − λI) singular, guaranteeing a non-trivial null space of eigenvectors.',
    knowns: [
      { symbol: 'A', value: `[[${a}, ${b}], [${c}, ${d}]]`, description: 'Input 2×2 matrix' },
      { symbol: 'tr(A)', value: `${trace}`, description: `Trace (a + d = ${a} + ${d})` },
      { symbol: 'det(A)', value: `${det}`, description: `Determinant (ad − bc = ${a * d} − ${b * c})` },
    ],
    unknowns: [{ symbol: 'λ₁, λ₂', description: 'Eigenvalues of matrix A' }],
    substitution: `λ² − (${trace})λ + (${det}) = 0`,
    steps: [
      {
        stepNumber: 1,
        title: 'Compute trace and determinant of A',
        explanation: 'For any 2×2 matrix, the characteristic polynomial coefficients depend directly on tr(A) and det(A).',
        equation: `tr(A) = ${a} + ${d} = ${trace},   det(A) = (${a})(${d}) − (${b})(${c}) = ${det}`,
      },
      {
        stepNumber: 2,
        title: 'Form the characteristic equation',
        explanation: 'Substitute tr(A) and det(A) into det(A − λI) = 0.',
        equation: `λ² − ${trace}λ + ${det} = 0`,
      },
      {
        stepNumber: 3,
        title: 'Solve the quadratic for λ',
        explanation: 'Apply the quadratic formula λ = (tr(A) ± √(tr(A)² − 4·det(A))) / 2.',
        equation: rootStep,
      },
    ],
    finalAnswer,
    answerNote: `Verification check: λ₁ + λ₂ = ${trace} (trace) and λ₁ · λ₂ = ${det} (determinant).`,
  };
}

function trySolveQuadratic(text) {
  const quadMatch = text.match(
    /(-?\d*)\s*x\^?2\s*([+-]\s*\d*)\s*x\s*([+-]\s*\d+)\s*=\s*0/i
  );
  if (!quadMatch && !text.toLowerCase().includes('quadratic')) return null;

  const parseCoeff = (raw, fallback) => {
    if (!raw) return fallback;
    const cleaned = raw.replace(/\s+/g, '');
    if (cleaned === '+' || cleaned === '') return 1;
    if (cleaned === '-') return -1;
    return Number(cleaned);
  };

  const a = quadMatch ? parseCoeff(quadMatch[1], 1) : 2;
  const b = quadMatch ? parseCoeff(quadMatch[2], 1) : -7;
  const c = quadMatch ? parseCoeff(quadMatch[3], 0) : 3;

  const disc = b * b - 4 * a * c;
  let finalAnswer = '';
  let rootEq = '';

  if (disc > 0) {
    const x1 = (-b + Math.sqrt(disc)) / (2 * a);
    const x2 = (-b - Math.sqrt(disc)) / (2 * a);
    const fmt = (n) => (Number.isInteger(n) ? `${n}` : n.toFixed(3));
    rootEq = `x = (${-b} ± √${disc}) / ${2 * a}  ⇒  x₁ = ${fmt(x1)}, x₂ = ${fmt(x2)}`;
    finalAnswer = `x = ${fmt(x1)},  x = ${fmt(x2)}`;
  } else if (disc === 0) {
    const x = -b / (2 * a);
    const fmt = Number.isInteger(x) ? `${x}` : x.toFixed(3);
    rootEq = `x = ${-b} / ${2 * a} = ${fmt}`;
    finalAnswer = `x = ${fmt} (repeated root)`;
  } else {
    const real = (-b / (2 * a)).toFixed(2);
    const imag = (Math.sqrt(-disc) / (2 * a)).toFixed(2);
    rootEq = `x = ${real} ± ${imag}i`;
    finalAnswer = `x = ${real} ± ${imag}i`;
  }

  return {
    domain: 'Algebra & Quadratic Equations',
    linkedTopic: 'Linear Transformations & Determinants',
    problemUnderstanding:
      'Find all values of x that satisfy the quadratic equation ax² + bx + c = 0.',
    formulaName: 'Quadratic Formula',
    formulaEquation: 'x = (−b ± √(b² − 4ac)) / (2a)',
    whySuitable:
      'The quadratic formula works reliably for every second-degree polynomial, regardless of whether roots factor cleanly or are irrational/complex.',
    knowns: [
      { symbol: 'a', value: `${a}`, description: 'Coefficient of x²' },
      { symbol: 'b', value: `${b}`, description: 'Coefficient of x' },
      { symbol: 'c', value: `${c}`, description: 'Constant term' },
    ],
    unknowns: [{ symbol: 'x', description: 'Roots of the equation' }],
    substitution: `x = (−(${b}) ± √((${b})² − 4(${a})(${c}))) / (2(${a}))`,
    steps: [
      {
        stepNumber: 1,
        title: 'Evaluate the discriminant Δ = b² − 4ac',
        explanation:
          'The discriminant tells us whether there are two real roots (Δ > 0), one repeated root (Δ = 0), or complex roots (Δ < 0).',
        equation: `Δ = (${b})² − 4(${a})(${c}) = ${b * b} − ${4 * a * c} = ${disc}`,
      },
      {
        stepNumber: 2,
        title: 'Substitute into the quadratic formula',
        explanation: 'Compute both the + and − branches.',
        equation: rootEq,
      },
    ],
    finalAnswer,
    answerNote: 'Check by substituting each root back into ax² + bx + c = 0.',
  };
}

/**
 * Generates a structured 7-part formula problem solution.
 * Separated so Gemini API + FastAPI can replace this function later.
 */
export async function solveFormulaProblem({ domain, problemText }) {
  await delay(480);

  const trimmed = problemText.trim();
  const matched =
    trySolveProjectile(trimmed) ||
    trySolveKineticEnergy(trimmed) ||
    trySolveMatrixEigenvalues(trimmed) ||
    trySolveQuadratic(trimmed);

  if (matched) {
    return {
      id: `sol-${Date.now()}`,
      problemText: trimmed,
      ...matched,
    };
  }

  // Fallback structured analytical template for arbitrary student-entered problems
  const numbers = trimmed.match(/-?\d+(?:\.\d+)?/g) || [];
  const extractedKnowns =
    numbers.length > 0
      ? numbers.slice(0, 4).map((val, idx) => ({
          symbol: `x_${idx + 1}`,
          value: val,
          description: `Numerical value extracted from problem`,
        }))
      : [
          {
            symbol: 'Inputs',
            value: 'Symbolic',
            description: 'Symbolic parameters defined in statement',
          },
        ];

  return {
    id: `sol-${Date.now()}`,
    problemText: trimmed,
    domain,
    linkedTopic: domain,
    problemUnderstanding: `Analyze the ${domain} problem statement: "${trimmed.slice(0, 110)}${trimmed.length > 110 ? '...' : ''}".`,
    formulaName: `${domain} Governing Method`,
    formulaEquation: 'Unknown = f(Known Variables, Governing Law)',
    whySuitable: `Selecting the governing equation in ${domain} isolates the target variable in terms of the known quantities while keeping units consistent.`,
    knowns: extractedKnowns,
    unknowns: [
      {
        symbol: 'Target',
        description: 'Target quantity requested by the problem statement',
      },
    ],
    substitution:
      numbers.length > 0
        ? `Substitute ${numbers.slice(0, 3).join(', ')} into the governing ${domain} relation`
        : 'Express target quantity algebraically before substituting values',
    steps: [
      {
        stepNumber: 1,
        title: 'Isolate the unknown variable algebraically',
        explanation:
          'Rearrange the governing equation before plugging in numbers to avoid rounding errors.',
        equation: 'Target = Expression(known parameters)',
      },
      {
        stepNumber: 2,
        title: 'Substitute values and check dimensional units',
        explanation:
          'Verify that numerator and denominator units cancel cleanly to produce the expected output unit.',
        equation:
          numbers.length >= 2
            ? `Evaluate with extracted quantities (${numbers.slice(0, 3).join(', ')})`
            : 'Perform final arithmetic simplification',
      },
    ],
    finalAnswer: 'Structured derivation ready (verify specific target units)',
    answerNote:
      'Tip: Try the Physics Projectile, 2×2 Matrix Eigenvalues, Kinetic Energy, or Quadratic presets—or enter custom numeric parameters for exact computed solutions.',
  };
}

/**
 * Answers a student follow-up question about a specific step or equation.
 */
export async function answerStepFollowUp({ solution, question, stepNumber = null }) {
  await delay(360);

  const step =
    stepNumber !== null
      ? solution.steps.find((s) => s.stepNumber === stepNumber)
      : solution.steps[0];

  const stepRef = step ? `Step ${step.stepNumber} (${step.title})` : solution.formulaName;

  return {
    id: `followup-${Date.now()}`,
    question: question.trim(),
    stepNumber,
    answer: step
      ? `Regarding ${stepRef}: ${step.explanation} In the equation "${step.equation}", we keep each quantity's physical or algebraic role explicit so no intermediate factor or sign is dropped. If you check units on both sides, they match identically.`
      : `For ${solution.formulaName} (${solution.formulaEquation}), this relation holds whenever the problem’s baseline assumptions in ${solution.domain} are satisfied.`,
  };
}
