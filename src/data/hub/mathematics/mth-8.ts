import type { HubChapter } from '../types';

export const MTH_8: HubChapter = {
  id: 'mth-8',
  subject: 'mathematics',
  order: 8,
  branch: 'Vectors & 3D',
  title: 'Vectors, 3D Geometry & Area',
  tagline: 'Dot and cross products, lines, planes, skew lines, shortest distance and area between curves.',
  notes: [
    {
      heading: 'Vector algebra: dot and cross products',
      points: [
        'A vector has magnitude and direction. The position vector of P(x, y, z) is r = xi + yj + zk. Direction ratios (a, b, c) give direction cosines l = a/|r|, m = b/|r|, n = c/|r|, with l² + m² + n² = 1.',
        'Dot product: a·b = |a||b| cos θ = a₁b₁ + a₂b₂ + a₃b₃. It is a scalar. a·b = 0 means the vectors are perpendicular. Projection of a on b = (a·b)/|b|.',
        'Cross product: a × b = |a||b| sin θ n̂, a vector perpendicular to both a and b. In determinant form: a × b = |i j k; a₁ a₂ a₃; b₁ b₂ b₃|. a × b = 0 means the vectors are parallel.',
        'Area of a triangle with adjacent sides a and b = ½|a × b|. Area of a parallelogram = |a × b|. Scalar triple product [a b c] = a·(b × c) = volume of the parallelepiped; three vectors are coplanar if [a b c] = 0.',
        'Section formula: the point dividing AB in ratio m : n has position vector (mb + na)/(m + n) for internal division.',
      ],
    },
    {
      heading: 'Straight lines in space',
      points: [
        'Vector equation of a line through a with direction b: r = a + λb. Cartesian form through (x₁, y₁, z₁) with direction ratios (l, m, n): (x − x₁)/l = (y − y₁)/m = (z − z₁)/n.',
        'A line through two points A and B has direction b = AB and passes through A. The angle between two lines is the angle between their direction vectors: cos θ = |b₁·b₂|/(|b₁||b₂|).',
        'Two lines are perpendicular if b₁·b₂ = 0 and parallel if b₁ × b₂ = 0. Skew lines are non-parallel and non-intersecting lines that do not lie in the same plane.',
        'Shortest distance between skew lines r = a₁ + λb₁ and r = a₂ + μb₂: d = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|. The distance is measured along the common perpendicular.',
        'Distance of a point with position vector p from the line r = a + λb: d = |(p − a) × b| / |b|.',
      ],
    },
    {
      heading: 'Planes in space',
      points: [
        'Vector equation of a plane: r·n = d, where n is the normal vector and d is the distance from the origin. Cartesian form: ax + by + cz = d with normal (a, b, c).',
        'A plane through three non-collinear points: find two vectors in the plane, take their cross product as the normal, then use r·n = a·n.',
        'Angle between two planes equals the angle between their normals: cos θ = |n₁·n₂|/(|n₁||n₂|). Angle between a line with direction b and a plane with normal n: sin θ = |b·n|/(|b||n|).',
        'Distance of the point (x₀, y₀, z₀) from the plane ax + by + cz = d: |ax₀ + by₀ + cz₀ − d| / √(a² + b² + c²).',
        'A plane parallel to a given plane has the same normal, with a different d. A line intersecting a plane: substitute the line coordinates into the plane equation and solve for λ, then find the point.',
      ],
    },
    {
      heading: 'Area bounded by curves (Section B)',
      points: [
        'Area between two curves: find the intersection points, decide which curve is above, and integrate (upper − lower) over the common x-interval. If the curves are given as x = f(y), integrate with respect to y.',
        'Worked example: area between y² = 4x and x² = 4y. They meet at (0, 0) and (4, 4). On (0, 4), upper curve y = 2√x and lower curve y = x²/4.',
        'Area = ∫₀⁴ (2√x − x²/4) dx = [4/3 x^(3/2) − x³/12]₀⁴ = (32/3 − 64/12) = 32/3 − 16/3 = 16/3 square units.',
        'For a region bounded by a line and a parabola, find the intersection to get the limits. Sketch the region before integrating and shade it in the answer.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Worked example: shortest distance between two skew lines', lines: ['Lines: r₁ = (i + 2j + 3k) + λ(2i + 3j + 4k) and r₂ = (2i + 4j + 5k) + μ(3i + 4j + 5k).', '1. a₂ − a₁ = i + 2j + 2k. b₁ × b₂ = |i j k; 2 3 4; 3 4 5| = (15 − 16)i − (10 − 12)j + (8 − 9)k = −i + 2j − k.', '2. |b₁ × b₂| = √(1 + 4 + 1) = √6.', '3. (a₂ − a₁)·(b₁ × b₂) = (1)(−1) + (2)(2) + (2)(−1) = −1 + 4 − 2 = 1.', '4. d = |1|/√6 = 1/√6 ≈ 0.408 units.'] },
    { kind: 'derivation', title: 'Worked example: distance from a point to a plane', lines: ['Find the distance of (1, 2, 3) from the plane 2x − y + 2z = 9.', '1. Distance = |2(1) − 1(2) + 2(3) − 9| / √(2² + (−1)² + 2²).', '2. = |2 − 2 + 6 − 9| / √9 = |−3|/3 = 1 unit.', 'Result: the point is 1 unit from the plane.'] },
    { kind: 'trap', title: 'Exam traps', lines: ['The shortest distance formula uses the absolute value in the numerator. A negative number is not a distance.', 'Area of a triangle from vectors is ½|a × b|. Do not forget the ½.', 'Angle between a line and a plane uses sin θ = |b·n|/(|b||n|); angle between two planes uses cos θ. Do not mix sine and cosine.', 'In the line equation, direction ratios can be any non-zero multiple. Normalise if you need the angle with a plane or a line.'] },
  ],
  glossary: [
    { term: 'Skew lines', meaning: 'Two lines in space that are not parallel and do not intersect; they lie in different planes.' },
    { term: 'Scalar triple product', meaning: 'a·(b × c), a scalar whose absolute value equals the volume of the parallelepiped with edges a, b and c.' },
    { term: 'Direction ratios', meaning: 'Numbers proportional to the components of a direction vector; used to write a line without fractions.' },
    { term: 'Normal vector', meaning: 'A vector perpendicular to a plane; the plane equation is r·n = d.' },
  ],
  examTraps: [
    'The angle between two planes is the acute angle between normals, so use the modulus in the dot product.',
    'For the shortest distance between skew lines, first check that the lines are not parallel. If b₁ × b₂ = 0, use the distance between parallel lines instead.',
    'For a plane through three points, do not take the cross product of two position vectors from the origin. Take vectors between the given points.',
  ],
  lab: {
    title: 'Virtual lab: 3D vector and plane explorer',
    objective: 'Compute dot and cross products in 3D, find the angle between vectors, the distance from a point to a plane, and the shortest distance between two skew lines.',
    parameters: ['A = (1, 2, 3), B = (2, −1, 4), C = (0, 1, 2); plane 2x − y + 2z = 9; skew lines from the worked example'],
    apparatus: ['Virtual 3D axes and vector arrows', 'Dot product and angle readout', 'Cross product and area display', 'Plane visualiser with distance readout', 'Skew-line visualiser with the common perpendicular segment'],
    procedure: [
      'Plot vectors AB = B − A and AC = C − A. Compute AB·AC and the angle between them with cos θ = (AB·AC)/(|AB||AC|).',
      'Compute AB × AC. Read its magnitude and check that it is perpendicular to both vectors.',
      'Find the area of triangle ABC as ½|AB × AC|.',
      'Plot the plane 2x − y + 2z = 9 and the point P(1, 2, 3). Read the perpendicular distance from P to the plane and verify 1 unit by formula.',
      'Load the two skew lines. Rotate the view to see the common perpendicular. Read its length and compare with |(a₂ − a₁)·(b₁ × b₂)|/|b₁ × b₂| = 1/√6 ≈ 0.408.',
    ],
    observations: [
      { label: 'AB = (1, −3, 1), AC = (−1, −1, −1)', expected: 'dot = −1 + 3 − 1 = 1' },
      { label: '|AB| and |AC|', expected: '|AB| = √11, |AC| = √3; cos θ = 1/√33 ≈ 0.174 → θ ≈ 80°' },
      { label: 'AB × AC', expected: '|i j k; 1 −3 1; −1 −1 −1| = (3 + 1)i − (−1 + 1)j + (−1 − 3)k = (4, 0, −4), magnitude 4√2' },
      { label: 'Area of triangle ABC', expected: '½ × 4√2 = 2√2 ≈ 2.83 square units' },
      { label: 'Distance from P(1, 2, 3) to plane 2x − y + 2z = 9', expected: '1 unit' },
      { label: 'Shortest distance between the skew lines', expected: '1/√6 ≈ 0.408 units' },
    ],
    formulas: [
      { label: 'Dot product', expr: 'a·b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ' },
      { label: 'Cross product', expr: '|a × b| = |a||b| sin θ = area of parallelogram' },
      { label: 'Triangle area', expr: 'Area = ½ |AB × AC|' },
      { label: 'Skew-line distance', expr: 'd = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|' },
      { label: 'Point–plane distance', expr: 'd = |ax₀ + by₀ + cz₀ − d| / √(a² + b² + c²)' },
    ],
    errorSources: ['Using the wrong order in the cross product (sign reversal)', 'Forgetting the modulus in the distance and angle formulas', 'Mixing up dot and cross product for area', 'Using position vectors from the origin instead of vectors between points'],
    safety: ['Check each cross product with the right-hand rule and by verifying it is perpendicular to both vectors.', 'Keep direction vectors in the same order throughout a calculation.', 'State units for distance and square units for area.'],
    viva: [
      { q: 'What does a·b = 0 tell you about the vectors?', a: 'The dot product is |a||b| cos θ. For non-zero vectors, it is zero only when cos θ = 0, so the vectors are perpendicular.' },
      { q: 'Why is the formula for the shortest distance between skew lines divided by |b₁ × b₂|?', a: 'The common perpendicular lies along b₁ × b₂. Projecting the vector joining the two lines onto this direction gives the component along the unit vector (b₁ × b₂)/|b₁ × b₂|, which is the shortest distance.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'mth8-m1', topic: 'Dot product', question: 'If a = 2i + 3j − k and b = i − 2j + 4k, then a·b is:', options: ['−8', '−10', '8', '0'], answer: 0, explanation: 'a·b = (2)(1) + (3)(−2) + (−1)(4) = 2 − 6 − 4 = −8. The negative value means the angle is obtuse.' },
      { id: 'mth8-m2', topic: 'Cross product', question: 'The area of a triangle with adjacent sides a = i + 2j and b = 2i + j is:', options: ['3/2 square units', '3 square units', '5/2 square units', '6 square units'], answer: 0, explanation: 'a × b = |i j k; 1 2 0; 2 1 0| = k(1 − 4) = −3k, so |a × b| = 3. Area of the triangle = ½ × 3 = 3/2 square units.' },
      { id: 'mth8-m3', topic: 'Point–plane distance', question: 'The distance of the point (2, −1, 3) from the plane 3x + 4y + 12z = 3 is:', options: ['35/13 units', '3 units', '2 units', '1 unit'], answer: 0, explanation: 'd = |3(2) + 4(−1) + 12(3) − 3| / √(3² + 4² + 12²) = |6 − 4 + 36 − 3|/13 = 35/13 ≈ 2.69 units.' },
      { id: 'mth8-m4', topic: 'Skew lines', question: 'Two lines are skew if they are:', options: ['Parallel and coplanar', 'Non-parallel and intersect', 'Non-parallel, non-intersecting and non-coplanar', 'Perpendicular and coplanar'], answer: 2, explanation: 'Skew lines do not intersect and are not parallel, so they cannot lie in a single plane.' },
    ],
    drills: [
      { id: 'mth8-d1', topic: 'Line direction', kind: 'short', question: 'Find the angle between the lines r₁ = (i + j) + λ(2i − j + 2k) and r₂ = (2i − j) + μ(i + j − k).', answer: 'cos θ = 1/(3√3) ≈ 0.192 → θ ≈ 78.9°', working: 'b₁ = (2, −1, 2), |b₁| = 3. b₂ = (1, 1, −1), |b₂| = √3. b₁·b₂ = 2 − 1 − 2 = −1. cos θ = |−1|/(3√3) = 1/(3√3) ≈ 0.1925. θ = cos⁻¹(0.1925) ≈ 78.9°.' },
      { id: 'mth8-d2', topic: 'Plane equation', kind: 'short', question: 'Find the equation of the plane through the points A(1, 2, 3), B(2, −1, 4) and C(0, 1, 2).', answer: 'x + y − z = 0? Compute: AB = (1, −3, 1), AC = (−1, −1, −1), AB × AC = (4, 0, −4) ∝ (1, 0, −1). Plane: 1(x − 1) + 0(y − 2) − 1(z − 3) = 0 → x − z + 2 = 0.', working: 'AB = B − A = (1, −3, 1), AC = C − A = (−1, −1, −1). n = AB × AC = |i j k; 1 −3 1; −1 −1 −1| = i(3 + 1) − j(−1 + 1) + k(−1 − 3) = (4, 0, −4), simplify to (1, 0, −1). Plane: r·n = A·n → x − z = 1 − 3 = −2 → x − z + 2 = 0. Check B: 2 − 4 + 2 = 0 ✓; C: 0 − 2 + 2 = 0 ✓.' },
      { id: 'mth8-d3', topic: 'Area between curves', kind: 'numerical', question: 'Find the area of the region bounded by y² = 4x and x² = 4y.', answer: '16/3 square units', working: 'Intersection: (0, 0) and (4, 4). Upper curve y = 2√x, lower curve y = x²/4. Area = ∫₀⁴ (2x^(1/2) − x²/4) dx = [4/3 x^(3/2) − x³/12]₀⁴ = (4/3)(8) − 64/12 = 32/3 − 16/3 = 16/3 square units.' },
    ],
  },
  video: {
    lessonId: 'vid-math-3',
    hook: 'Two straight paths in space can miss each other forever. The shortest distance between them is one cross product away.',
    points: ['Dot and cross products, triple product', 'Lines in 3D and angle between lines', 'Skew lines and planes', 'Area between curves'],
  },
};
