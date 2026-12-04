export const FORMULA_DOMAINS = [
  'Physics — Classical Mechanics',
  'Linear Algebra',
  'Calculus & Optimization',
  'Algebra & Quadratic Equations',
  'Probability & Statistics',
];

export const FORMULA_PRESETS = [
  {
    id: 'projectile-height',
    label: 'Projectile Max Height',
    domain: 'Physics — Classical Mechanics',
    linkedTopic: 'Kinematics & Projectile Motion',
    problem:
      'A 2.5 kg projectile is launched from ground level at 30 m/s at an angle of 37° above the horizontal. Ignoring air resistance (g = 9.8 m/s²), calculate the maximum height reached.',
  },
  {
    id: 'eigenvalues-2x2',
    label: '2×2 Matrix Eigenvalues',
    domain: 'Linear Algebra',
    linkedTopic: 'Eigenvalues & Eigenvectors',
    problem:
      'Find the eigenvalues of the 2×2 matrix A = [[4, 1], [2, 3]] using its characteristic equation.',
  },
  {
    id: 'quadratic-roots',
    label: 'Quadratic Equation',
    domain: 'Algebra & Quadratic Equations',
    linkedTopic: 'Linear Transformations & Determinants',
    problem:
      'Solve the quadratic equation 2x² - 7x + 3 = 0 for x step by step.',
  },
  {
    id: 'kinetic-energy',
    label: 'Kinetic Energy',
    domain: 'Physics — Classical Mechanics',
    linkedTopic: 'Kinematics & Projectile Motion',
    problem:
      'A 1200 kg car travels at a speed of 25 m/s. Calculate its kinetic energy in Joules.',
  },
];
