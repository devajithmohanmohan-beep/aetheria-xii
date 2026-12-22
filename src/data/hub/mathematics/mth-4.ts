import type { HubChapter } from '../types';

export const MTH_4: HubChapter = {
  id: 'mth-4',
  subject: 'mathematics',
  order: 4,
  branch: 'Calculus',
  title: 'Continuity, Differentiability & Applications',
  tagline: 'Continuity, derivatives, mean value theorems, tangents, rates and maxima–minima.',
  notes: [
    {
      heading: 'Continuity and differentiability',
      points: [
        'A function f is continuous at x = c if lim(x→c) f(x) = f(c). For piecewise functions, check the left-hand limit, right-hand limit and value separately.',
        'Differentiability at c needs both one-sided derivatives to exist and be equal. Differentiability implies continuity, but continuity does not imply differentiability: f(x) = |x| is continuous at 0 but not differentiable there.',
        'Derivative rules: product (uv)′ = u′v + uv′, quotient (u/v)′ = (u′v − uv′)/v², chain d/dx f(g(x)) = f′(g(x)) g′(x).',
        'Implicit differentiation: differentiate both sides with respect to x and multiply every derivative of y by dy/dx. Logarithmic differentiation is useful for y = [u(x)]^v(x): take ln y first.',
        'Parametric differentiation: if x = x(t), y = y(t), then dy/dx = (dy/dt)/(dx/dt) and d²y/dx² = [d/dt(dy/dx)]/(dx/dt).',
      ],
    },
    {
      heading: 'Rolle’s theorem and Lagrange’s mean value theorem',
      points: [
        'Rolle’s theorem: if f is continuous on [a, b], differentiable on (a, b), and f(a) = f(b), then there exists at least one c in (a, b) with f′(c) = 0.',
        'Lagrange’s mean value theorem (LMVT): if f is continuous on [a, b] and differentiable on (a, b), then there exists c in (a, b) with f′(c) = [f(b) − f(a)]/(b − a).',
        'For f(x) = x² on [2, 4]: LMVT gives f′(c) = 2c = (16 − 4)/(4 − 2) = 6, so c = 3, which lies in (2, 4).',
        'For a proof-type question, state both conditions, compute the required c, and show that c lies in the open interval. That completes the answer.',
      ],
    },
    {
      heading: 'Tangents, normals and rates of change',
      points: [
        'Slope of the tangent at (x₁, y₁) is dy/dx evaluated at that point. Tangent: y − y₁ = m(x − x₁). Normal: y − y₁ = −(1/m)(x − x₁) for m ≠ 0.',
        'A curve has a horizontal tangent when dy/dx = 0 and a vertical tangent when dx/dy = 0 (or dy/dx → ∞).',
        'Related rates: given a relation between quantities, differentiate both sides with respect to time t. Example: a spherical balloon, V = (4/3)πr³ → dV/dt = 4πr² dr/dt.',
        'For a ladder of length L sliding against a wall, x² + y² = L². Differentiating gives x dx/dt + y dy/dt = 0, which links the two speeds.',
      ],
    },
    {
      heading: 'Increasing, decreasing and maxima–minima',
      points: [
        'On an interval: f′(x) > 0 → f is strictly increasing; f′(x) < 0 → strictly decreasing. Test the sign of f′ in each sub-interval separated by critical points, where f′(x) = 0 or is undefined.',
        'First derivative test: sign of f′ changes + to − at c → local maximum; − to + → local minimum; no sign change → point of inflection.',
        'Second derivative test: at a critical point c, f″(c) < 0 → local maximum; f″(c) > 0 → local minimum; f″(c) = 0 → test fails, use the first derivative test.',
        'Absolute extrema on [a, b]: find f at all critical points in (a, b) and at the end points a and b. The largest is the absolute maximum and the smallest is the absolute minimum.',
        'Word problems: write the quantity (area, volume, cost) as a function of one variable using the given constraint, find the domain, differentiate, set f′ = 0, test for the maximum or minimum, and state the answer with units.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Worked example: second derivative of a parametric curve', lines: ['x = at², y = 2at. Find d²y/dx².', '1. dx/dt = 2at, dy/dt = 2a → dy/dx = (2a)/(2at) = 1/t.', '2. d/dt (dy/dx) = −1/t².', '3. d²y/dx² = [−1/t²] / (2at) = −1/(2at³).'] },
    { kind: 'derivation', title: 'Worked example: maximum volume of an open box', lines: ['An 8 cm × 8 cm sheet has squares of side x cut from each corner. V = x(8 − 2x)² = 64x − 32x² + 4x³.', '1. dV/dx = 64 − 64x + 12x² = 4(3x² − 16x + 16) = 0 → (3x − 4)(x − 4) = 0.', '2. x = 4 gives V = 0 (no sheet left), so reject it. x = 4/3 is the only physical critical point.', '3. d²V/dx² = −64 + 24x = −32 < 0 at x = 4/3 → local maximum.', 'Result: maximum volume = (4/3)(16/3)² = 1024/27 ≈ 37.9 cm³ when x = 4/3 cm.'] },
    { kind: 'trap', title: 'Exam traps', lines: ['For piecewise functions, write both one-sided limits or derivatives and equate them. Do not differentiate each piece only.', 'In parametric d²y/dx², divide by dx/dt once more. Forgetting this is the most common mistake.', 'For a closed interval, include the end points when finding absolute extrema. A local maximum is not always the absolute maximum.', 'For f′(c) = 0, always check whether it is a maximum, minimum or neither before giving the final answer.'] },
  ],
  glossary: [
    { term: 'Critical point', meaning: 'A point where f′(x) = 0 or f′(x) does not exist.' },
    { term: 'Rolle’s theorem', meaning: 'If f(a) = f(b) and f is continuous and differentiable as required, then f′(c) = 0 for some c in (a, b).' },
    { term: 'Inflection point', meaning: 'A point where the concavity changes; the second derivative changes sign there.' },
    { term: 'Absolute extremum', meaning: 'The largest or smallest value of a function on a given closed interval.' },
  ],
  examTraps: [
    'Continuity at a point requires the function value and both one-sided limits to match. A missing f(c) makes it discontinuous even if the limit exists.',
    'For related rates, differentiate before substituting the instantaneous values. Substituting first gives zero.',
    'The second derivative test gives no conclusion when f″(c) = 0. Fall back to the first derivative test in that case.',
  ],
  lab: {
    title: 'Virtual lab: maxima and minima explorer — open box volume and curve sketching',
    objective: 'Find the cut size that maximises the volume of an open box made from an 8 cm × 8 cm sheet, and verify the second derivative test numerically.',
    parameters: ['Sheet side 8 cm; cut size x between 0 and 4 cm'],
    apparatus: ['Virtual sheet and net view', 'Volume table for x = 0.5, 1.0, 1.333, 2.0, 3.0 cm', 'Derivative plotter for V′(x) = 4(3x² − 16x + 16)', 'Second derivative readout V″(x) = −64 + 24x'],
    procedure: [
      'Set the cut size x = 1.0 cm and read the box dimensions and volume V from the net view.',
      'Try x = 0.5, 1.0, 4/3, 2.0 and 3.0. Record the volume for each value in the table.',
      'Plot V′(x) = 4(3x² − 16x + 16) and find its zeros: x = 4/3 and x = 4. Note the sign of V′ on each side of x = 4/3.',
      'Read V″(4/3) = −32 < 0. Confirm that x = 4/3 gives the local maximum.',
      'Check the end points x = 0 and x = 4: both give V = 0. Compare to conclude the absolute maximum is at x = 4/3 cm with V = 1024/27 cm³.',
    ],
    observations: [
      { label: 'x = 0.5 cm', expected: 'V = 0.5 × 7² = 24.5 cm³' },
      { label: 'x = 1.0 cm', expected: 'V = 1 × 6² = 36 cm³' },
      { label: 'x = 4/3 cm', expected: 'V = 1024/27 ≈ 37.93 cm³ (maximum)' },
      { label: 'x = 2.0 cm', expected: 'V = 2 × 4² = 32 cm³' },
      { label: 'x = 3.0 cm', expected: 'V = 3 × 2² = 12 cm³' },
      { label: 'V″ at x = 4/3', expected: '−32 < 0 → maximum' },
    ],
    formulas: [
      { label: 'Volume', expr: 'V(x) = x(8 − 2x)², 0 < x < 4' },
      { label: 'First derivative', expr: "V′(x) = 4(3x² − 16x + 16), zeros x = 4/3, 4" },
      { label: 'Second derivative test', expr: 'V″(c) < 0 → local maximum; V″(c) > 0 → local minimum' },
      { label: 'LMVT', expr: "f′(c) = [f(b) − f(a)] / (b − a)" },
    ],
    errorSources: ['Forgetting the domain 0 < x < 4 and accepting x = 4', 'Expanding V(x) incorrectly: (8 − 2x)² = 64 − 32x + 4x²', 'Using the second derivative test when V″ = 0', 'Leaving out units in the final answer'],
    safety: ['State the physical domain before accepting a critical point.', 'Check both first and second derivative conditions for each critical point.', 'Verify the final answer by substituting back and checking the end points.'],
    viva: [
      { q: 'Why is x = 4 rejected?', a: 'If 4 cm squares are cut from each corner, the remaining base has zero size, so the volume is zero and no box exists. The physical domain is 0 < x < 4.' },
      { q: 'When does the second derivative test fail?', a: 'When f″(c) = 0 at the critical point. Then the point may be a maximum, a minimum or a point of inflection, so the first derivative test is needed.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'mth4-m1', topic: 'Continuity', question: 'The function f(x) = |x| at x = 0 is:', options: ['Continuous and differentiable', 'Continuous but not differentiable', 'Differentiable but not continuous', 'Neither continuous nor differentiable'], answer: 1, explanation: 'The left and right limits and f(0) are all 0, so it is continuous. The left derivative is −1 and the right derivative is +1, so it is not differentiable at 0.' },
      { id: 'mth4-m2', topic: 'Parametric derivative', question: 'If x = at² and y = 2at, then d²y/dx² equals:', options: ['−1/(2at³)', '1/(2at³)', '−1/t²', '2a/t'], answer: 0, explanation: 'dy/dx = 1/t. Then d²y/dx² = [d/dt(1/t)]/(dx/dt) = (−1/t²)/(2at) = −1/(2at³).' },
      { id: 'mth4-m3', topic: 'Maxima and minima', question: 'For f(x) = x³ − 3x, the local maximum occurs at:', options: ['x = 1', 'x = −1', 'x = 0', 'x = 2'], answer: 1, explanation: 'f′(x) = 3x² − 3 = 0 gives x = ±1. f″(x) = 6x, so f″(−1) = −6 < 0 → local maximum at x = −1. At x = 1, f″ = 6 > 0 → local minimum.' },
      { id: 'mth4-m4', topic: 'Related rates', question: 'The volume of a sphere changes at 12π cm³ s⁻¹. When the radius is 2 cm, the rate of change of radius is:', options: ['3 cm s⁻¹', '3/4 cm s⁻¹', '4/3 cm s⁻¹', '6 cm s⁻¹'], answer: 1, explanation: 'V = (4/3)πr³ gives dV/dt = 4πr² dr/dt. So 12π = 4π(4) dr/dt → dr/dt = 12/16 = 3/4 cm s⁻¹.' },
    ],
    drills: [
      { id: 'mth4-d1', topic: 'LMVT', kind: 'short', question: 'Verify Lagrange’s mean value theorem for f(x) = x² + 2x on [1, 3].', answer: 'c = 2 in (1, 3)', working: 'f is a polynomial, so continuous on [1, 3] and differentiable on (1, 3). f(1) = 3, f(3) = 15. [f(3) − f(1)]/(3 − 1) = 12/2 = 6. f′(x) = 2x + 2 = 6 → x = 2, which lies in (1, 3). LMVT is verified.' },
      { id: 'mth4-d2', topic: 'Maxima numerical', kind: 'numerical', question: 'Find the maximum volume of an open box made from an 8 cm × 8 cm sheet by cutting squares of side x from each corner.', answer: 'x = 4/3 cm, V_max = 1024/27 ≈ 37.93 cm³', working: 'V = x(8 − 2x)² = 64x − 32x² + 4x³. V′ = 64 − 64x + 12x² = 4(3x − 4)(x − 4) = 0 → x = 4/3 or 4. Reject x = 4. V″ = −64 + 24x; at x = 4/3, V″ = −32 < 0 → maximum. V(4/3) = (4/3)(16/3)² = 1024/27 ≈ 37.93 cm³.' },
      { id: 'mth4-d3', topic: 'Tangent and normal', kind: 'short', question: 'Find the slope of the tangent and the normal to y = x³ − 2x at x = 1.', answer: 'Tangent slope = 1; normal slope = −1', working: 'dy/dx = 3x² − 2. At x = 1, slope m = 3 − 2 = 1. The point is (1, −1). Normal slope = −1/m = −1. Tangent: y + 1 = x − 1 → y = x − 2. Normal: y + 1 = −(x − 1) → y = −x.' },
    ],
  },
  video: {
    lessonId: 'vid-math-1',
    hook: 'Roller coasters climb to a peak and drop. Calculus finds that exact peak with one equation: the derivative is zero.',
    points: ['Continuity and differentiability tests', 'Parametric and logarithmic derivatives', 'LMVT and Rolle’s theorem', 'Maxima–minima word problems'],
  },
};
