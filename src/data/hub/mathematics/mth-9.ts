import type { HubChapter } from '../types';

export const MTH_9: HubChapter = {
  id: 'mth-9',
  subject: 'mathematics',
  order: 9,
  branch: 'Applied Calculus',
  title: 'Application of Calculus, Regression & LPP',
  tagline: 'Marginal cost and profit, regression lines, correlation coefficient and linear programming.',
  notes: [
    {
      heading: 'Applications of calculus to economics (Section C)',
      points: [
        'Cost function C(x), revenue R(x) = x · p(x), and profit P(x) = R(x) − C(x), where x is the number of items.',
        'Marginal cost MC = dC/dx, marginal revenue MR = dR/dx, marginal profit = dP/dx. If C(x) is the cost, the average cost is C(x)/x.',
        'Profit is maximum when MR = MC and d²P/dx² < 0. The break-even point is where R(x) = C(x).',
        'Demand function p(x) gives the price per unit. Total revenue = price × quantity. If price is given as p = a − bx, then R = ax − bx².',
        'Example: C(x) = 2x² + 30x + 100, R(x) = 120x − 2x². Profit P(x) = 90x − 4x² − 100. P′(x) = 90 − 8x = 0 → x = 11.25. P″ = −8 < 0 → maximum. Practical answers may be rounded to the nearest whole number.',
      ],
    },
    {
      heading: 'Correlation and regression lines',
      points: [
        'The correlation coefficient r measures the strength and direction of a linear relation: −1 ≤ r ≤ 1. r = +1 perfect positive, r = −1 perfect negative, r = 0 no linear correlation.',
        'Regression coefficient of y on x: b_yx = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)². Regression line of y on x: y − ȳ = b_yx (x − x̄).',
        'Regression coefficient of x on y: b_xy = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(yᵢ − ȳ)². Regression line of x on y: x − x̄ = b_xy (y − ȳ).',
        'Both regression lines pass through the mean point (x̄, ȳ). The correlation coefficient r = ±√(b_yx · b_xy), with the sign taken from the sign of b_yx and b_xy (the same sign). Also b_yx · b_xy ≤ 1.',
        'The two regression lines coincide only when r = ±1 (perfect correlation). The angle between them measures how good the linear fit is: a smaller angle means stronger correlation.',
      ],
    },
    {
      heading: 'Linear programming (LPP): graphical method',
      points: [
        'A linear programming problem has a linear objective function Z = ax + by to maximise or minimise, subject to linear constraints (inequalities) and the non-negativity conditions x ≥ 0, y ≥ 0.',
        'Steps: (1) convert each inequality to an equation and draw the line; (2) test the origin to shade the feasible side; (3) find the feasible region common to all constraints; (4) locate the corner points; (5) evaluate Z at every corner point.',
        'The corner-point theorem: if a linear objective has an optimum on a bounded feasible region, it occurs at a corner point (vertex) of the region.',
        'Example: maximise Z = 3x + 2y subject to x + y ≤ 4, x + 2y ≤ 6, x ≥ 0, y ≥ 0. Corner points: (0, 0) → Z = 0; (4, 0) → Z = 12; (0, 3) → Z = 6; intersection (2, 2) → Z = 10. Maximum Z = 12 at (4, 0).',
        'If the feasible region is unbounded, the optimum may not exist; check with a level line. If the problem asks to minimise, evaluate the objective at the same corner points and choose the smallest value.',
      ],
    },
    {
      heading: 'Exam technique and common errors',
      points: [
        'In regression questions, build a table with x, y, x², y² and xy, find the totals and means, then substitute into the formulas. Write the regression equation in a clear form.',
        'In LPP, shade the feasible region and scale the axes clearly. Mark every corner point with its coordinates. For unbounded regions, draw a dashed line parallel to the objective level line to check.',
        'Check that the vertex values satisfy all constraints. If a corner point fails a constraint, it is not a corner of the feasible region.',
        'Section C is an alternative to Section B. Choose one section and answer consistently in the ISC paper.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Worked example: regression lines from summary data', lines: ['Def: n = 5, x̄ = 4, ȳ = 5, Σ(x − x̄)² = 40, Σ(y − ȳ)² = 25, Σ(x − x̄)(y − ȳ) = 24.', '1. b_yx = 24/40 = 0.6. Regression line of y on x: y − 5 = 0.6(x − 4) → y = 0.6x + 2.6.', '2. b_xy = 24/25 = 0.96. Regression line of x on y: x − 4 = 0.96(y − 5) → x = 0.96y − 0.8.', '3. r = √(0.6 × 0.96) = √0.576 = 0.759 (positive, since both b values are positive).', 'Result: the lines meet at (4, 5); r ≈ 0.76 shows a fairly strong positive correlation.'] },
    { kind: 'derivation', title: 'Worked example: maximum profit from marginal functions', lines: ['R(x) = 50x − 0.5x² and C(x) = 5x + 100. Find the maximum profit.', '1. P(x) = R − C = 45x − 0.5x² − 100.', '2. P′(x) = 45 − x = 0 → x = 45.', '3. P″(x) = −1 < 0 → maximum.', 'Result: maximum profit P(45) = 45(45) − 0.5(45)² − 100 = 2025 − 1012.5 − 100 = 912.5.'] },
    { kind: 'trap', title: 'Exam traps', lines: ['b_yx and b_xy are not reciprocals. They are both positive or both negative, and their product is r² ≤ 1.', 'r = ±√(b_yx b_xy): the sign is the common sign of the two regression coefficients, not an arbitrary choice.', 'In LPP, the optimum is at a corner point of the feasible region, not at an arbitrary intersection of constraint lines outside the region.', 'Break-even means profit is zero, R(x) = C(x), not maximum profit.', 'Read “maximise” or “minimise” carefully. The same region gives different answers for the two objectives.'] },
  ],
  glossary: [
    { term: 'Marginal cost', meaning: 'The rate of change of total cost with respect to quantity, dC/dx.' },
    { term: 'Regression line', meaning: 'The best-fit straight line that predicts one variable from another.' },
    { term: 'Correlation coefficient', meaning: 'A number between −1 and 1 that measures the strength and direction of a linear relation.' },
    { term: 'Feasible region', meaning: 'The set of all points that satisfy every constraint, including non-negativity, in a linear programming problem.' },
  ],
  examTraps: [
    'In regression, use the mean point (x̄, ȳ) in the line equation. Substituting x = 0 instead gives a wrong intercept.',
    'For profit maximisation, use P′(x) = 0 and check P″(x) < 0. Do not just set R(x) = C(x); that gives break-even, not maximum profit.',
    'For unbounded LPP regions, the maximum may not exist. Check whether the level line can move outward forever while still touching feasible points.',
  ],
  lab: {
    title: 'Virtual lab: LPP feasible region and regression line explorer',
    objective: 'Plot the feasible region for a two-variable LPP, evaluate the objective at every corner point, and fit a regression line to a small data set.',
    parameters: ['Maximise Z = 3x + 2y subject to x + y ≤ 4, x + 2y ≤ 6, x ≥ 0, y ≥ 0', 'Data: (1, 2), (2, 3), (3, 5), (4, 4), (5, 6)'],
    apparatus: ['Virtual graph with constraint lines and shaded feasible region', 'Corner-point table with objective values', 'Regression calculator with Σx, Σy, Σxy, Σx², Σy²', 'Scatter plot with the fitted regression line'],
    procedure: [
      'Draw the lines x + y = 4 and x + 2y = 6. Shade the side containing the origin for each because the origin satisfies both ≤ inequalities.',
      'Identify the feasible region in the first quadrant and mark its corner points: (0, 0), (4, 0), (2, 2) and (0, 3).',
      'Evaluate Z = 3x + 2y at each corner point. Note the maximum value and where it occurs.',
      'For the data set, compute x̄ and ȳ, then Σ(x − x̄)(y − ȳ), Σ(x − x̄)² and Σ(y − ȳ)². Find b_yx and b_xy.',
      'Write both regression lines and plot them on the scatter plot. Confirm that they intersect at (x̄, ȳ) and compute r = √(b_yx b_xy).',
    ],
    observations: [
      { label: 'Z at (0, 0)', expected: '0' },
      { label: 'Z at (4, 0)', expected: '12 (maximum)' },
      { label: 'Z at (2, 2)', expected: '10' },
      { label: 'Z at (0, 3)', expected: '6' },
      { label: 'Data means (x̄, ȳ)', expected: 'x̄ = 3, ȳ = 4' },
      { label: 'Regression coefficients', expected: 'Σ(x − x̄)(y − ȳ) = 9, Σ(x − x̄)² = 10, Σ(y − ȳ)² = 10 → b_yx = 0.9, b_xy = 0.9; r = 0.9' },
      { label: 'Regression lines', expected: 'y = 0.9x + 1.3; x = 0.9y − 0.6; both pass through (3, 4)' },
    ],
    formulas: [
      { label: 'Marginal cost', expr: 'MC = dC/dx' },
      { label: 'Profit', expr: 'P(x) = R(x) − C(x); maximum when MR = MC and P″ < 0' },
      { label: 'Regression of y on x', expr: 'y − ȳ = b_yx (x − x̄), b_yx = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)²' },
      { label: 'Correlation', expr: 'r = ±√(b_yx · b_xy), same sign as the b values' },
      { label: 'LPP', expr: 'Evaluate Z = ax + by at every corner point of the feasible region' },
    ],
    errorSources: ['Shading the wrong side of a constraint line', 'Missing a corner point at the intersection of two lines', 'Using ΣxΣy/n instead of Σ(x − x̄)(y − ȳ) in regression', 'Dropping the sign of the regression coefficients'],
    safety: ['Check every corner point by substituting it into all constraints.', 'Check that r lies between −1 and 1. A value outside this range signals an arithmetic error.', 'Label axes and scale clearly so the feasible region is easy to read.'],
    viva: [
      { q: 'Why is the optimum of a linear programming problem found at a corner point?', a: 'The objective function is linear, so its level lines are straight and parallel. Moving the level line in the improving direction reaches the feasible region last at a vertex (or along an edge in a special case).' },
      { q: 'Can two regression lines have slopes whose product is greater than 1?', a: 'No. b_yx · b_xy = r², and |r| ≤ 1 means r² ≤ 1, so the product of the two regression coefficients is at most 1.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'mth9-m1', topic: 'Marginal cost', question: 'If C(x) = 3x² + 5x + 20, the marginal cost at x = 4 is:', options: ['24', '29', '48', '53'], answer: 1, explanation: 'MC = dC/dx = 6x + 5. At x = 4, MC = 24 + 5 = 29.' },
      { id: 'mth9-m2', topic: 'Correlation', question: 'If b_yx = 0.8 and b_xy = 0.45, the correlation coefficient r is:', options: ['0.36', '0.60', '−0.60', '1.25'], answer: 1, explanation: 'r = √(b_yx b_xy) = √(0.8 × 0.45) = √0.36 = 0.6. Both coefficients are positive, so r is positive.' },
      { id: 'mth9-m3', topic: 'Regression lines', question: 'Both regression lines always pass through:', options: ['The origin', '(0, ȳ)', '(x̄, ȳ)', '(x̄, 0)'], answer: 2, explanation: 'The regression line equations are written using deviations from the means, so both lines pass through the mean point (x̄, ȳ).' },
      { id: 'mth9-m4', topic: 'LPP', question: 'Maximise Z = 2x + 3y subject to x + y ≤ 5, x ≥ 0, y ≥ 0. The maximum value is:', options: ['10 at (5, 0)', '15 at (0, 5)', '13 at (2, 3)', '5 at (0, 1)'], answer: 1, explanation: 'Corner points are (0, 0) → 0, (5, 0) → 10 and (0, 5) → 15. The maximum is 15 at (0, 5).' },
    ],
    drills: [
      { id: 'mth9-d1', topic: 'Profit maximisation', kind: 'numerical', question: 'R(x) = 50x − 0.5x² and C(x) = 5x + 100. Find the value of x for maximum profit and the maximum profit.', answer: 'x = 45, maximum profit = 912.5', working: 'P(x) = R − C = 45x − 0.5x² − 100. P′(x) = 45 − x = 0 → x = 45. P″ = −1 < 0 → maximum. P(45) = 45(45) − 0.5(45)² − 100 = 2025 − 1012.5 − 100 = 912.5.' },
      { id: 'mth9-d2', topic: 'Regression numerical', kind: 'numerical', question: 'For a data set, b_yx = 0.6 and b_xy = 0.96. Find r and explain its meaning.', answer: 'r = 0.76; strong positive linear correlation', working: 'r = +√(0.6 × 0.96) = √0.576 ≈ 0.759. Since both regression coefficients are positive, r is positive. A value near 0.76 shows a fairly strong positive linear relation: as x increases, y tends to increase.' },
      { id: 'mth9-d3', topic: 'LPP numerical', kind: 'numerical', question: 'Minimise Z = 3x + 5y subject to x + y ≥ 4, x ≥ 0, y ≥ 0. Find the minimum value.', answer: 'Z_min = 12 at (4, 0)', working: 'The feasible region is unbounded above the line x + y = 4. Corner points: (4, 0) → Z = 12 and (0, 4) → Z = 20. The half-plane x + y ≥ 4 has no other finite vertices. Since 3 < 5, increasing y costs more than increasing x, so the minimum is at (4, 0), Z = 12.' },
    ],
  },
  video: {
    hook: 'A company wants maximum profit and minimum waste. Linear programming draws the limits as lines and finds the best corner of what is possible.',
    points: ['Marginal cost, revenue and profit', 'Regression lines and correlation', 'Graphical linear programming', 'Corner-point method and exam traps'],
  },
};
