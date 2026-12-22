import type { HubChapter } from '../types';

export const MTH_6: HubChapter = {
  id: 'mth-6',
  subject: 'mathematics',
  order: 6,
  branch: 'Calculus',
  title: 'Differential Equations',
  tagline: 'Order and degree, variable separable, homogeneous and linear first-order differential equations.',
  notes: [
    {
      heading: 'Order, degree and formation of differential equations',
      points: [
        'The order of a differential equation is the order of the highest derivative in it. The degree is the power of the highest-order derivative after the equation is made polynomial in derivatives. Example: (d²y/dx²)³ + (dy/dx)² + y = 0 has order 2 and degree 3.',
        'A general solution contains as many arbitrary constants as the order of the equation. A particular solution has no arbitrary constants and is obtained from given conditions.',
        'To form a differential equation from a family of curves y = f(x, a, b), differentiate as many times as the number of constants, then eliminate the constants.',
        'Worked example: y = A cos x + B sin x. Differentiate twice: y′ = −A sin x + B cos x, y″ = −A cos x − B sin x = −y. So the differential equation is y″ + y = 0.',
        'A differential equation with variables that separate is solved by integrating both sides. Keep the constant C on one side only.',
      ],
    },
    {
      heading: 'Variable separable equations',
      points: [
        'Form dy/dx = f(x) g(y). Separate: dy/g(y) = f(x) dx, then integrate both sides.',
        'Example: dy/dx = e^(x − y) = eˣ e^(−y). Then e^y dy = eˣ dx → e^y = eˣ + C.',
        'Example: dy/dx = (1 + y²)/(1 + x²)? Separate: dy/(1 + y²) = dx/(1 + x²)? Check: if dy/dx = (1 + y²)/(1 + x²), rearrange dy/(1 + y²) = dx/(1 + x²). Integrate: tan⁻¹y = tan⁻¹x + C.',
        'Apply the initial condition only after integrating. Substitute x and y and solve for C. Then write the particular solution.',
      ],
    },
    {
      heading: 'Homogeneous differential equations',
      points: [
        'A homogeneous differential equation has the form dy/dx = F(y/x). Substitute y = vx, so dy/dx = v + x dv/dx. The equation then becomes separable in v and x.',
        'Example: dy/dx = (x² + y²)/(xy). Put y = vx: v + x dv/dx = (1 + v²)/v = 1/v + v, so x dv/dx = 1/v. Then v dv = dx/x → v²/2 = ln|x| + C → y² = 2x²(ln|x| + C).',
        'Sometimes the equation is easier as dx/dy = F(x/y). Then substitute x = vy instead. Choose the substitution that makes the algebra simpler.',
        'After integrating, replace v back with y/x to return to the original variables. Do not leave v in the final answer.',
        'Equations of the form (ax + by + c) dx + (a′x + b′y + c′) dy = 0 with a/a′ = b/b′ can be reduced to homogeneous form by a linear substitution. ISC mostly tests the standard homogeneous type.',
      ],
    },
    {
      heading: 'Linear first-order differential equations',
      points: [
        'Standard linear form: dy/dx + P(x) y = Q(x), where P and Q are functions of x only.',
        'Integrating factor (IF) = e^(∫P dx). Multiply the equation by the IF: the left side becomes d/dx(y · IF).',
        'Solution: y · IF = ∫ Q · IF dx + C. If Q = 0, the equation is also separable.',
        'Example: dy/dx + y/x = x². Here P = 1/x, so IF = e^(ln|x|) = x. Then y · x = ∫ x³ dx = x⁴/4 + C → y = x³/4 + C/x.',
        'An equation may look non-linear but become linear after dividing or substituting. For example, x dy/dx + 2y = x² becomes dy/dx + (2/x)y = x when divided by x.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Worked example: linear differential equation', lines: ['Solve x dy/dx + 2y = x², y(1) = 1.', '1. Divide by x: dy/dx + (2/x)y = x. Here P = 2/x, Q = x.', '2. IF = e^(∫2/x dx) = e^(2 ln|x|) = x².', '3. Multiply: d/dx(y x²) = x³ → y x² = x⁴/4 + C.', '4. Apply y(1) = 1: 1 = 1/4 + C → C = 3/4.', 'Result: y = x²/4 + 3/(4x²).'] },
    { kind: 'derivation', title: 'Worked example: variable separable with initial condition', lines: ['Solve dy/dx = e^(x − y), y(0) = 0.', '1. Separate: e^y dy = eˣ dx.', '2. Integrate: e^y = eˣ + C.', '3. Put x = 0, y = 0: 1 = 1 + C → C = 0.', 'Result: e^y = eˣ, or y = x.'] },
    { kind: 'trap', title: 'Exam traps', lines: ['The degree is defined only when the equation is polynomial in derivatives with integer powers. sin(dy/dx) has no degree.', 'IF = e^(∫P dx) applies only when the coefficient of dy/dx is 1. Divide by the coefficient of dy/dx first.', 'In homogeneous equations, remember the x dv/dx term: dy/dx = v + x dv/dx, not just v.', 'Add +C during integration and apply the given condition at the end.'] },
  ],
  glossary: [
    { term: 'Order', meaning: 'The order of the highest derivative present in a differential equation.' },
    { term: 'Integrating factor', meaning: 'The factor e^(∫P dx) that makes the left side of a linear differential equation a perfect derivative.' },
    { term: 'General solution', meaning: 'The solution of a differential equation containing as many arbitrary constants as the order of the equation.' },
    { term: 'Homogeneous equation', meaning: 'An equation that can be written as dy/dx = F(y/x); solved with y = vx.' },
  ],
  examTraps: [
    'Do not write dy/dx = v for homogeneous equations. The correct substitution gives dy/dx = v + x dv/dx.',
    'For a linear equation, check that the coefficient of dy/dx is 1 before finding the IF.',
    'If y(1) = 1 is given, substitute x = 1 and y = 1 after integration, not before. Substituting earlier removes the variable needed for C.',
  ],
  lab: {
    title: 'Virtual lab: slope fields and Euler’s method',
    objective: 'Draw the slope field of dy/dx = x + y, estimate y(0.2) by Euler’s method with h = 0.1, and compare with the exact solution.',
    parameters: ['dy/dx = x + y, y(0) = 1, step h = 0.1'],
    apparatus: ['Virtual slope field plotter', 'Euler stepping table', 'Exact solution plotter y = 2eˣ − x − 1', 'Step-size slider h = 0.2, 0.1, 0.05'],
    procedure: [
      'Plot the slope field of dy/dx = x + y on the grid x ∈ [0, 0.5], y ∈ [1, 2.5]. Observe the direction of the little segments at (0, 1), (0.1, 1.1) and (0.2, 1.2).',
      'Start at (0, 1). For Euler’s method, compute slope m₀ = 0 + 1 = 1 and next point y₁ = 1 + 0.1 × 1 = 1.1 at x₁ = 0.1.',
      'At (0.1, 1.1), slope m₁ = 0.1 + 1.1 = 1.2, so y₂ = 1.1 + 0.1 × 1.2 = 1.22 at x₂ = 0.2.',
      'Compare with the exact solution y = 2eˣ − x − 1. At x = 0.2: y = 2(1.2214) − 0.2 − 1 = 1.2428.',
      'Reduce h to 0.05 and repeat. Note that the Euler estimate moves closer to the exact value.',
    ],
    observations: [
      { label: 'Euler estimate at x = 0.2, h = 0.1', expected: 'y ≈ 1.22' },
      { label: 'Exact value at x = 0.2', expected: 'y ≈ 1.2428' },
      { label: 'Euler estimate with h = 0.05', expected: 'closer to 1.2428 (about 1.231)' },
      { label: 'Slope at (0, 1)', expected: '1 (segments point up and to the right)' },
      { label: 'Initial condition check', expected: 'y = 2e⁰ − 0 − 1 = 1 ✓' },
    ],
    formulas: [
      { label: 'Euler method', expr: 'y_(n+1) = y_n + h · f(x_n, y_n)' },
      { label: 'Linear DE solution', expr: 'y · e^(∫P dx) = ∫Q · e^(∫P dx) dx + C' },
      { label: 'Variable separable', expr: 'dy/dx = f(x)g(y) → ∫dy/g(y) = ∫f(x) dx' },
      { label: 'Homogeneous substitution', expr: 'y = vx → dy/dx = v + x dv/dx' },
    ],
    errorSources: ['Using the slope at the end of the interval instead of the start in Euler’s method', 'Arithmetic slip in repeated steps', 'Forgetting the initial condition when finding C', 'Mixing x and y when separating variables'],
    safety: ['Check every solution by differentiating it or by substituting the initial condition back.', 'Keep the sign of C clear when integrating 1/x (use ln|x|).', 'For slope fields, check that the solution curve follows the segments at every point.'],
    viva: [
      { q: 'Why does a first-order differential equation have one arbitrary constant?', a: 'Integrating once introduces one constant of integration. The general solution represents a one-parameter family of curves, and one initial condition fixes that constant.' },
      { q: 'How do you know an equation is homogeneous?', a: 'It can be written as dy/dx = F(y/x). Equivalently, substituting y = vx turns it into a separable equation in v and x.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'mth6-m1', topic: 'Order and degree', question: 'The order and degree of (d²y/dx²)³ + (dy/dx)² + y = 0 are:', options: ['Order 2, degree 3', 'Order 3, degree 2', 'Order 2, degree 2', 'Order 3, degree 3'], answer: 0, explanation: 'The highest derivative is d²y/dx², so order = 2. Its power in the polynomial equation is 3, so degree = 3.' },
      { id: 'mth6-m2', topic: 'Integrating factor', question: 'The integrating factor of dy/dx + y/x = x² is:', options: ['x', 'x²', 'eˣ', '1/x'], answer: 0, explanation: 'P = 1/x, so IF = e^(∫(1/x) dx) = e^(ln|x|) = x.' },
      { id: 'mth6-m3', topic: 'Homogeneous equations', question: 'For the homogeneous equation dy/dx = F(y/x), the correct substitution gives:', options: ['dy/dx = v', 'dy/dx = v + x dv/dx', 'dy/dx = x dv/dx', 'dy/dx = v − x dv/dx'], answer: 1, explanation: 'With y = vx, differentiate using the product rule: dy/dx = v + x dv/dx.' },
      { id: 'mth6-m4', topic: 'Differential equation formation', question: 'The differential equation of y = A cos x + B sin x is:', options: ['y″ − y = 0', 'y″ + y = 0', 'y′ + y = 0', 'y″ + y′ = 0'], answer: 1, explanation: 'Differentiating twice: y′ = −A sin x + B cos x and y″ = −A cos x − B sin x = −y. So y″ + y = 0.' },
    ],
    drills: [
      { id: 'mth6-d1', topic: 'Linear DE', kind: 'numerical', question: 'Solve dy/dx + y/x = x², given y(1) = 1.', answer: 'y = x³/4 + 3/(4x)', working: 'IF = e^(∫(1/x)dx) = x. Multiply: x dy/dx + y = x³ → d/dx(xy) = x³ → xy = x⁴/4 + C → y = x³/4 + C/x. Put x = 1, y = 1: 1 = 1/4 + C → C = 3/4. So y = x³/4 + 3/(4x). Check at x = 1: y = 1/4 + 3/4 = 1 ✓.' },
      { id: 'mth6-d2', topic: 'Variable separable', kind: 'short', question: 'Solve dy/dx = e^(x − y), given y(0) = 0.', answer: 'e^y = eˣ, or y = x', working: 'Separate: e^y dy = eˣ dx. Integrate: e^y = eˣ + C. Put x = 0, y = 0: 1 = 1 + C → C = 0. So e^y = eˣ and y = x.' },
      { id: 'mth6-d3', topic: 'Homogeneous equation', kind: 'short', question: 'Solve dy/dx = (x² + y²)/(xy).', answer: 'y² = 2x²(ln|x| + C)', working: 'Put y = vx: v + x dv/dx = (1 + v²)/v = 1/v + v → x dv/dx = 1/v → v dv = dx/x → v²/2 = ln|x| + C → v² = 2ln|x| + C′. Replace v = y/x: y² = 2x²(ln|x| + C).' },
    ],
  },
  video: {
    hook: 'A tiny direction arrow at every grid point tells you how a solution curve must flow. That is a slope field, and differential equations are its rulebook.',
    points: ['Order, degree and forming a DE', 'Variable separable equations', 'Homogeneous substitution y = vx', 'Linear equations and integrating factor'],
  },
};
