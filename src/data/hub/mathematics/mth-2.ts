import type { HubChapter } from '../types';

export const MTH_2: HubChapter = {
  id: 'mth-2',
  subject: 'mathematics',
  order: 2,
  branch: 'Algebra',
  title: 'Inverse Trigonometric Functions',
  tagline: 'Principal value branches, identities and simplification using substitutions.',
  notes: [
    {
      heading: 'Principal value branches and domains',
      points: [
        'Inverse trigonometric functions return one principal value only. Their ranges are: sin⁻¹: [−π/2, π/2]; cos⁻¹: [0, π]; tan⁻¹: (−π/2, π/2); cot⁻¹: (0, π); sec⁻¹: [0, π] \ {π/2}; cosec⁻¹: [−π/2, π/2] \ {0}.',
        'Domains: sin⁻¹, cos⁻¹ have domain [−1, 1]; tan⁻¹ has domain R; sec⁻¹ and cosec⁻¹ have domain (−∞, −1] ∪ [1, ∞).',
        'Always decide the quadrant of the principal angle first. For example sin⁻¹(−1/2) = −π/6, not 7π/6, because the range of sin⁻¹ is [−π/2, π/2].',
        'The functions are neither even nor odd in general, but sin⁻¹(−x) = −sin⁻¹x, tan⁻¹(−x) = −tan⁻¹x and cos⁻¹(−x) = π − cos⁻¹x.',
      ],
    },
    {
      heading: 'Standard identities',
      points: [
        'Complementary pairs: sin⁻¹x + cos⁻¹x = π/2, tan⁻¹x + cot⁻¹x = π/2, sec⁻¹x + cosec⁻¹x = π/2 for x in the common domain.',
        'Sum and difference for tan⁻¹: tan⁻¹x + tan⁻¹y = tan⁻¹[(x + y)/(1 − xy)] when xy < 1; if xy > 1, add π. For difference: tan⁻¹x − tan⁻¹y = tan⁻¹[(x − y)/(1 + xy)] for xy > −1.',
        '2tan⁻¹x = tan⁻¹[2x/(1 − x²)] for |x| < 1. When x > 1, add π; when x < −1, subtract π, to stay in the principal range of tan⁻¹.',
        '2sin⁻¹x = sin⁻¹(2x√(1 − x²)) for |x| ≤ 1/√2, and 2cos⁻¹x = cos⁻¹(2x² − 1) for 0 ≤ x ≤ 1.',
        '3tan⁻¹x = tan⁻¹[(3x − x³)/(1 − 3x²)] for |x| < 1/√3.',
      ],
    },
    {
      heading: 'Simplification with trigonometric substitutions',
      points: [
        'For √(a² − x²), put x = a sin θ or a cos θ. For √(a² + x²), put x = a tan θ. For √(x² − a²), put x = a sec θ.',
        'After substitution, simplify the inverse expression back to a function of x, keeping the range of θ in mind.',
        'Worked example: sin⁻¹(2x√(1 − x²)) = 2sin⁻¹x for |x| ≤ 1/√2. Put x = sin θ, then 2x√(1 − x²) = 2 sin θ cos θ = sin 2θ, so the expression is 2θ = 2sin⁻¹x.',
        'Worked example: tan⁻¹[(√(1 + x²) − 1)/x]. Put x = tan θ, so √(1 + x²) = sec θ. Then (sec θ − 1)/tan θ = (1 − cos θ)/sin θ = tan(θ/2). So the expression is θ/2 = ½tan⁻¹x.',
        'When the argument is negative inside an even root, simplify with |x| and then use the odd property of tan⁻¹ or the negative-argument identity for cos⁻¹.',
      ],
    },
    {
      heading: 'Equations and exam patterns',
      points: [
        'To solve an equation such as tan⁻¹(2x) + tan⁻¹(3x) = π/4, apply the sum formula and check the condition xy < 1. Here (2x)(3x) = 6x² must be less than 1.',
        'For 3tan⁻¹x = tan⁻¹(3x) or similar equations, convert both sides to a single inverse and compare arguments. Reject any root outside the domain or outside the principal branch.',
        'Simplifying expressions with two different inverse functions usually needs a common substitution or the complementary identity.',
        'The principal branch is the most tested idea. A correct algebra step with a wrong branch loses the full mark.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Worked example: simplify tan⁻¹[(cos x)/(1 + sin x)]', lines: ['1. cos x = sin(π/2 − x)? Or use cos x = cos²(x/2) − sin²(x/2) and 1 + sin x = (sin(x/2) + cos(x/2))².', '2. Write cos x/(1 + sin x) = [cos(x/2) − sin(x/2)]/[cos(x/2) + sin(x/2)].', '3. Divide numerator and denominator by cos(x/2): (1 − tan(x/2))/(1 + tan(x/2)) = tan(π/4 − x/2).', 'Result: the expression equals π/4 − x/2 for x in (−π/2, 3π/2).'] },
    { kind: 'trap', title: 'Exam traps', lines: ['For xy > 1, tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1−xy)] + π. Forgetting the +π gives a wrong branch.', 'cos⁻¹(−x) = π − cos⁻¹x, not −cos⁻¹x. Only sin⁻¹ and tan⁻¹ are odd.', 'The range of cos⁻¹ is [0, π], so cos⁻¹(cos θ) = θ only when θ ∈ [0, π]. For θ = 5π/3, cos⁻¹(cos θ) = π/3.'] },
    { kind: 'note', title: 'Principal ranges at a glance', lines: ['sin⁻¹: [−π/2, π/2]', 'cos⁻¹: [0, π]', 'tan⁻¹: (−π/2, π/2)', 'cot⁻¹: (0, π)', 'sec⁻¹: [0, π] except π/2', 'cosec⁻¹: [−π/2, π/2] except 0'] },
  ],
  glossary: [
    { term: 'Principal value', meaning: 'The unique value of an inverse trigonometric function that lies in its defined range.' },
    { term: 'Principal branch', meaning: 'The restricted domain of a trigonometric function used to define its inverse.' },
    { term: 'Complementary identity', meaning: 'A relation such as sin⁻¹x + cos⁻¹x = π/2 for x in the common domain.' },
    { term: 'Substitution', meaning: 'Replacing x with a trigonometric function of θ to simplify an inverse expression.' },
  ],
  examTraps: [
    'Check the range after every simplification. Many answers are correct expressions but in the wrong branch.',
    'For tan⁻¹x + tan⁻¹y with positive x and y, the sum can exceed π/2. Use xy < 1 or xy > 1 to select the correct form.',
    'sin⁻¹x means an angle, so sin⁻¹(sin θ) is not always θ. Reduce θ to the principal range first.',
  ],
  lab: {
    title: 'Virtual lab: inverse trigonometric explorer — principal values and identities',
    objective: 'Check principal values, test the sum formula for tan⁻¹ under different signs, and verify substitutions on a graph.',
    parameters: ['Input x in [−1, 1] (or R for tan⁻¹)'],
    apparatus: ['Virtual unit-circle slider for x', 'Principal-range display for all six inverse functions', 'Identity tester: sin⁻¹x + cos⁻¹x, tan⁻¹x + tan⁻¹y', 'Graph plotter for y = sin⁻¹x and y = tan⁻¹x'],
    procedure: [
      'Set x = −0.5. Read the principal values of sin⁻¹x, cos⁻¹x and tan⁻¹x. Check they lie in their ranges.',
      'Verify sin⁻¹(−0.5) + cos⁻¹(−0.5) = π/2.',
      'Set x = 2 and y = 3. Compute tan⁻¹x + tan⁻¹y directly, then compare with tan⁻¹[(x+y)/(1−xy)] + π. Note that xy = 6 > 1, so the +π correction is required.',
      'Test x = 0.5 with 2sin⁻¹x and sin⁻¹(2x√(1−x²)). Compare their values; both equal π/3.',
      'Move x beyond 1/√2 ≈ 0.707 and note that 2sin⁻¹x leaves the principal range of sin⁻¹, so the simple identity fails.',
    ],
    observations: [
      { label: 'sin⁻¹(−0.5)', expected: '−π/6 ≈ −0.524 rad' },
      { label: 'cos⁻¹(−0.5)', expected: '2π/3 ≈ 2.094 rad' },
      { label: 'sin⁻¹(−0.5) + cos⁻¹(−0.5)', expected: 'π/2 ≈ 1.571 rad' },
      { label: 'tan⁻¹2 + tan⁻¹3', expected: 'about 2.356 rad = 3π/4; the formula with +π gives the same' },
      { label: '2sin⁻¹(0.8) vs sin⁻¹(0.96)', expected: '2sin⁻¹(0.8) ≈ 1.855 rad, but sin⁻¹(0.96) ≈ 1.287 rad: not equal, since x > 1/√2' },
    ],
    formulas: [
      { label: 'Complementary', expr: 'sin⁻¹x + cos⁻¹x = π/2' },
      { label: 'tan⁻¹ sum', expr: 'tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1−xy)] + (0 or π)' },
      { label: 'Double angle', expr: '2tan⁻¹x = tan⁻¹[2x/(1−x²)] for |x| < 1' },
      { label: 'Negative argument', expr: 'cos⁻¹(−x) = π − cos⁻¹x' },
    ],
    errorSources: ['Using a calculator in degree mode while the answer is needed in radians', 'Ignoring the condition xy < 1 or |x| < 1/√2', 'Choosing the wrong quadrant for cos⁻¹', 'Cancelling inverse functions without checking the principal range'],
    safety: ['Write the branch condition next to every identity you use.', 'Check the final answer against the domain and range of the inverse function.', 'Keep angle units consistent: π/2 rad = 90°.'],
    viva: [
      { q: 'Why is the range of sin⁻¹ restricted to [−π/2, π/2]?', a: 'The sine function is one-one only on [−π/2, π/2]. Restricting the domain to this interval makes the inverse a well-defined function.' },
      { q: 'When does tan⁻¹x + tan⁻¹y need a +π correction?', a: 'When xy > 1, the principal value of tan⁻¹[(x+y)/(1−xy)] lies in the wrong quadrant. Adding π brings it into the correct branch.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'mth2-m1', topic: 'Principal values', question: 'The principal value of cos⁻¹(−1/2) is:', options: ['−π/3', '2π/3', 'π/3', '5π/3'], answer: 1, explanation: 'cos(2π/3) = −1/2 and 2π/3 lies in the range [0, π] of cos⁻¹. Use cos⁻¹(−x) = π − cos⁻¹x = π − π/3 = 2π/3.' },
      { id: 'mth2-m2', topic: 'Identities', question: 'The value of sin⁻¹(1/2) + cos⁻¹(1/2) is:', options: ['π/6', 'π/3', 'π/2', 'π'], answer: 2, explanation: 'By the complementary identity sin⁻¹x + cos⁻¹x = π/2 for all x in [−1, 1].' },
      { id: 'mth2-m3', topic: 'tan⁻¹ formula', question: 'tan⁻¹1 + tan⁻¹(1/3) is equal to:', options: ['tan⁻¹(4/3)', 'π/4', 'tan⁻¹2', 'π/3'], answer: 2, explanation: 'xy = 1/3 < 1, so use tan⁻¹[(x+y)/(1−xy)] = tan⁻¹[(1 + 1/3)/(1 − 1/3)] = tan⁻¹[(4/3)/(2/3)] = tan⁻¹2.' },
      { id: 'mth2-m4', topic: 'Range', question: 'The value of cos⁻¹(cos 5π/3) is:', options: ['5π/3', 'π/3', '−π/3', '2π/3'], answer: 1, explanation: 'cos(5π/3) = cos(2π − π/3) = cos(π/3) = 1/2. The principal value in [0, π] is π/3.' },
    ],
    drills: [
      { id: 'mth2-d1', topic: 'Equation', kind: 'numerical', question: 'Solve tan⁻¹(2x) + tan⁻¹(3x) = π/4.', answer: 'x = 1/6 (reject x = −1)', working: 'tan(π/4) = 1 = (2x + 3x)/(1 − 6x²). So 5x = 1 − 6x² → 6x² + 5x − 1 = 0 → (6x − 1)(x + 1) = 0 → x = 1/6 or x = −1. For x = −1, xy = 6 > 1 and the left side is negative, so it cannot equal π/4. Reject. x = 1/6 works: xy = 6(1/36) = 1/6 < 1.' },
      { id: 'mth2-d2', topic: 'Simplification', kind: 'short', question: 'Simplify tan⁻¹[(√(1 + x²) − 1)/x] for x > 0.', answer: '½tan⁻¹x', working: 'Put x = tan θ, θ ∈ (0, π/2). Then √(1 + x²) = sec θ. (sec θ − 1)/tan θ = (1 − cos θ)/sin θ = 2sin²(θ/2) / [2sin(θ/2)cos(θ/2)] = tan(θ/2). So the expression is tan⁻¹(tan(θ/2)) = θ/2 = ½tan⁻¹x.' },
      { id: 'mth2-d3', topic: 'Reasoning', kind: 'short', question: 'Is sin⁻¹(sin θ) = θ for every θ? Explain with θ = 2π/3.', answer: 'No. sin(2π/3) = √3/2, so sin⁻¹(sin 2π/3) = sin⁻¹(√3/2) = π/3, not 2π/3. The result must lie in [−π/2, π/2]. The identity sin⁻¹(sin θ) = θ holds only for θ ∈ [−π/2, π/2].' },
    ],
  },
  video: {
    hook: 'Your calculator shows one angle for sin⁻¹(0.5), never the infinite set. That single answer is the principal value.',
    points: ['Principal ranges of all six inverses', 'Complementary and sum identities', 'Substitutions for simplification', 'Solving equations and branch checks'],
  },
};
