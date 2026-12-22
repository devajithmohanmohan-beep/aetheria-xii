import type { HubChapter } from '../types';

export const MTH_5: HubChapter = {
  id: 'mth-5',
  subject: 'mathematics',
  order: 5,
  branch: 'Calculus',
  title: 'Integrals & Applications',
  tagline: 'Indefinite integrals, substitution, partial fractions, by parts, definite integral properties and area under curves.',
  notes: [
    {
      heading: 'Methods of indefinite integration',
      points: [
        'Standard forms: ∫xⁿ dx = x^(n+1)/(n+1) + C (n ≠ −1), ∫1/x dx = ln|x| + C, ∫eˣ dx = eˣ + C, ∫sin x dx = −cos x + C, ∫sec²x dx = tan x + C, ∫1/(a² + x²) dx = (1/a)tan⁻¹(x/a) + C.',
        'Substitution: choose u = g(x) so that du = g′(x) dx appears in the integrand. For linear radicals, use the whole radical as u.',
        'Partial fractions: split a proper rational function into simpler fractions before integrating. Forms: (x − a)(x − b) → A/(x − a) + B/(x − b); repeated factors → A/(x − a) + B/(x − a)².',
        'Integration by parts: ∫u v dx = u∫v dx − ∫(u′∫v dx) dx. Choose u by ILATE: Inverse, Logarithmic, Algebraic, Trigonometric, Exponential.',
        'Special result: ∫eˣ[f(x) + f′(x)] dx = eˣ f(x) + C. Look for this pattern when the integrand is a sum of a function and its derivative times eˣ.',
      ],
    },
    {
      heading: 'Definite integrals and their properties',
      points: [
        'Fundamental theorem: ∫ₐᵇ f(x) dx = F(b) − F(a), where F′ = f. Constant C cancels for definite integrals.',
        'King’s property: ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx. It is the key to most trigonometric definite integrals.',
        'Useful results: ∫₀^(2a) f(x) dx = ∫₀ᵃ [f(x) + f(2a − x)] dx; ∫₋ₐᵃ f(x) dx = 2∫₀ᵃ f(x) dx if f is even, and 0 if f is odd.',
        'Standard values: ∫₀^(π/2) sin²x dx = ∫₀^(π/2) cos²x dx = π/4, ∫₀^(π/2) sin x dx = 1, and ∫₀^(π/2) sin x cos x dx = 1/2.',
        'If the limits are reversed, the sign changes: ∫ₐᵇ f = −∫_bᵃ f. If the integrand is undefined at a point inside the interval, split the integral at that point.',
      ],
    },
    {
      heading: 'Area under curves and between curves',
      points: [
        'Area bounded by y = f(x), the x-axis and the lines x = a, x = b is ∫ₐᵇ |f(x)| dx. If f changes sign in [a, b], split at the zero and take absolute areas.',
        'Area between two curves y = f(x) (upper) and y = g(x) (lower) from a to b is ∫ₐᵇ [f(x) − g(x)] dx, where a and b are the x-coordinates of the intersection points.',
        'Area with the y-axis: ∫ x dy using y-limits. For a curve x = g(y), area between the curve and the y-axis from y = c to y = d is ∫_c^d |g(y)| dy.',
        'Always find the intersection points first, sketch the region, and decide which curve is above. Example: the region between y = 2x and y = x² meets at x = 0 and x = 2, so area = ∫₀² (2x − x²) dx = [x² − x³/3]₀² = 4 − 8/3 = 4/3 square units.',
        'When the question says “area in the first quadrant” or names the axes, use only that part of the region. Draw the shaded region in your answer for full marks.',
      ],
    },
    {
      heading: 'Exam technique for integration questions',
      points: [
        'First try to simplify the integrand using trigonometric identities or algebra before choosing a method. Many ISC integrals reduce to standard forms in one line.',
        'For definite integrals with sin/cos and limits 0 to π or 0 to 2π, test the symmetry properties f(2a − x) = f(x) or f(2a − x) = −f(x) before integrating.',
        'For by-parts questions with a polynomial and a logarithm or inverse trigonometric function, take the logarithm or inverse function as u (ILATE).',
        'Keep the constant +C in every indefinite integral and write the answer without extra algebra errors. In area questions, give square units.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Worked example: ∫₀^(π/2) x sin x dx', lines: ['1. By parts with u = x, v = sin x: ∫x sin x dx = −x cos x + ∫cos x dx = −x cos x + sin x.', '2. Apply limits 0 to π/2: [−x cos x + sin x]₀^(π/2) = (−0 + 1) − (0 + 0) = 1.', 'Result: the integral equals 1.'] },
    { kind: 'derivation', title: 'Worked example: area between y = 2x and y = x²', lines: ['1. Intersection: 2x = x² → x = 0 or x = 2. On (0, 2), 2x > x².', '2. Area = ∫₀² (2x − x²) dx = [x² − x³/3]₀².', '3. Evaluate: (4 − 8/3) − 0 = 4/3.', 'Result: area = 4/3 square units.'] },
    { kind: 'trap', title: 'Exam traps', lines: ['∫1/x dx = ln|x| + C, not ln x + C. The modulus handles negative x.', 'For area, take the absolute value or split where the curve crosses the axis. A signed integral can be zero even when the area is not.', 'In the King’s property, apply the substitution only inside the same limits 0 to a. Do not change the limits to a to 0 without a sign.', 'When using ∫eˣ[f + f′], the f′ must be exactly the derivative of the f you pick. Check before writing the answer.'] },
  ],
  glossary: [
    { term: 'ILATE rule', meaning: 'The rule for choosing u in integration by parts: Inverse, Logarithmic, Algebraic, Trigonometric, Exponential.' },
    { term: 'King’s property', meaning: '∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx, used to simplify definite integrals by symmetry.' },
    { term: 'Definite integral', meaning: 'The signed area under a curve between two limits, evaluated as F(b) − F(a).' },
    { term: 'Area between curves', meaning: 'The integral of the upper function minus the lower function between their intersection x-values.' },
  ],
  examTraps: [
    'Do not forget +C in indefinite integrals. For definite integrals, do not include C in the final value.',
    'If you substitute u = g(x) in a definite integral, change the limits to u-values or convert back to x before evaluating. Mixing limits and the wrong variable gives wrong answers.',
    'For area bounded by a parabola and a line, find intersection points by solving the two equations together. Do not assume the origin is always a boundary.',
  ],
  lab: {
    title: 'Virtual lab: Riemann sums — area under y = x² from 0 to 2',
    objective: 'Approximate the area under y = x² on [0, 2] with left and right Riemann sums for increasing n, and compare with the exact integral.',
    parameters: ['f(x) = x², interval [0, 2], n = 4, 10, 50 and 200 rectangles'],
    apparatus: ['Virtual graph with rectangles under the curve', 'Table of left sum, right sum, midpoint sum and exact value', 'Trapezium rule calculator', 'Zoom slider to inspect the error regions'],
    procedure: [
      'Select n = 4 and read the left and right Riemann sums for f(x) = x² on [0, 2]. Note that the left sum underestimates and the right sum overestimates a rising curve.',
      'Increase n to 10, 50 and 200. Record each sum and the error compared with the exact value 8/3 ≈ 2.6667.',
      'Compare the midpoint and trapezium sums at n = 4 with the exact value.',
      'Observe that both left and right sums converge to the same limit as n grows.',
      'Use the fundamental theorem to compute ∫₀² x² dx = [x³/3]₀² = 8/3 and confirm the limit.',
    ],
    observations: [
      { label: 'n = 4, left sum', expected: '1.75' },
      { label: 'n = 4, right sum', expected: '3.75' },
      { label: 'n = 10, left and right sums', expected: 'about 2.28 and 3.08' },
      { label: 'n = 200 sums', expected: 'both ≈ 2.65–2.68, close to 2.6667' },
      { label: 'Exact value', expected: '8/3 ≈ 2.6667 square units' },
    ],
    formulas: [
      { label: 'Right Riemann sum', expr: 'R_n = Σ f(x_i) Δx,  Δx = (b − a)/n' },
      { label: 'Exact integral', expr: '∫₀² x² dx = [x³/3]₀² = 8/3' },
      { label: 'Error bound', expr: 'Error decreases as n increases; for a smooth curve it is proportional to 1/n' },
      { label: 'King’s property', expr: '∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx' },
    ],
    errorSources: ['Forgetting to use the function value at the correct endpoint (left vs right)', 'Using unequal subinterval widths in the sum', 'Rounding intermediate sums too early', 'Taking a signed area when the curve crosses the axis'],
    safety: ['Estimate the area first (between the inscribed and circumscribed rectangles) before trusting a calculator answer.', 'Keep exact fractions until the final step to avoid rounding errors.', 'State units as square units for every area answer.'],
    viva: [
      { q: 'Why do the left and right sums approach the same value as n increases?', a: 'As the rectangles become narrower, the height difference between the left and right endpoints over each subinterval becomes small. Both sums approach the definite integral, the exact area under the curve.' },
      { q: 'What is the geometric meaning of ∫ₐᵇ [f(x) − g(x)] dx when f is above g?', a: 'It is the area of the region between the two curves from x = a to x = b, because each vertical strip has height f(x) − g(x).' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'mth5-m1', topic: 'Integration by parts', question: 'The value of ∫₀^(π/2) x sin x dx is:', options: ['0', '1', 'π/2', '2'], answer: 1, explanation: '∫x sin x dx = −x cos x + sin x. From 0 to π/2: (−π/2 · 0 + 1) − (0 + 0) = 1.' },
      { id: 'mth5-m2', topic: 'Standard integrals', question: '∫ eˣ (sin x + cos x) dx equals:', options: ['eˣ sin x + C', 'eˣ cos x + C', 'eˣ(sin x + cos x) + C', 'eˣ tan x + C'], answer: 0, explanation: 'Use ∫eˣ[f(x) + f′(x)] dx = eˣ f(x) + C with f(x) = sin x and f′(x) = cos x. The result is eˣ sin x + C.' },
      { id: 'mth5-m3', topic: 'Definite integral properties', question: 'If f is an odd function, then ∫₋ₐᵃ f(x) dx equals:', options: ['2∫₀ᵃ f(x) dx', '0', '∫₀ᵃ f(x) dx', '−2∫₀ᵃ f(x) dx'], answer: 1, explanation: 'For an odd function f(−x) = −f(x), the area on the left of the y-axis cancels the area on the right. The integral over symmetric limits is zero.' },
      { id: 'mth5-m4', topic: 'Area under curves', question: 'The area of the region bounded by y = 2x and y = x² is:', options: ['2/3 square units', '4/3 square units', '8/3 square units', '4 square units'], answer: 1, explanation: 'The curves meet at x = 0 and x = 2. Area = ∫₀² (2x − x²) dx = [x² − x³/3]₀² = 4 − 8/3 = 4/3 square units.' },
    ],
    drills: [
      { id: 'mth5-d1', topic: 'Partial fractions', kind: 'short', question: 'Evaluate ∫ (x + 1)/[(x − 1)(x + 2)] dx.', answer: '(2/3)ln|x − 1| + (1/3)ln|x + 2| + C', working: '(x + 1)/[(x − 1)(x + 2)] = A/(x − 1) + B/(x + 2). x + 1 = A(x + 2) + B(x − 1). x = 1 gives 2 = 3A → A = 2/3. x = −2 gives −1 = −3B → B = 1/3. Integrate: (2/3)ln|x − 1| + (1/3)ln|x + 2| + C.' },
      { id: 'mth5-d2', topic: 'King’s property', kind: 'short', question: 'Evaluate ∫₀^(π/2) sin x / (sin x + cos x) dx.', answer: 'π/4', working: 'Let I = ∫₀^(π/2) sin x/(sin x + cos x) dx. By the King’s property, I = ∫₀^(π/2) cos x/(cos x + sin x) dx. Add: 2I = ∫₀^(π/2) 1 dx = π/2, so I = π/4.' },
      { id: 'mth5-d3', topic: 'Area numerical', kind: 'numerical', question: 'Find the area bounded by the parabola y = x², the x-axis and the lines x = 1 and x = 3.', answer: '26/3 ≈ 8.67 square units', working: 'Area = ∫₁³ x² dx = [x³/3]₁³ = 27/3 − 1/3 = 26/3 ≈ 8.67 square units.' },
    ],
  },
  video: {
    lessonId: 'vid-math-2',
    hook: 'Slice a curved region into thin rectangles, add them up, and the exact area appears. That is integration.',
    points: ['Substitution, partial fractions, by parts', 'King’s property for definite integrals', 'Area under and between curves', 'Step-by-step worked examples'],
  },
};
