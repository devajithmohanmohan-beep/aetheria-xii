import type { HubChapter } from '../types';

export const MTH_3: HubChapter = {
  id: 'mth-3',
  subject: 'mathematics',
  order: 3,
  branch: 'Algebra',
  title: 'Matrices & Determinants',
  tagline: 'Matrix algebra, determinants, adjoint, inverse and solving linear systems.',
  notes: [
    {
      heading: 'Matrices: types and operations',
      points: [
        'A matrix of order m × n has m rows and n columns. Types: row, column, square, diagonal, scalar, identity, zero, symmetric (Aᵀ = A) and skew-symmetric (Aᵀ = −A, diagonal entries zero).',
        'Matrix addition is defined only for matrices of the same order. Matrix multiplication AB is defined when columns of A equal rows of B; in general AB ≠ BA.',
        'Transpose properties: (A + B)ᵀ = Aᵀ + Bᵀ, (AB)ᵀ = BᵀAᵀ, (Aᵀ)ᵀ = A. For a square matrix A, (A⁻¹)ᵀ = (Aᵀ)⁻¹.',
        'Every square matrix splits uniquely as A = ½(A + Aᵀ) + ½(A − Aᵀ), where the first part is symmetric and the second is skew-symmetric.',
        'Elementary row operations (swap rows, multiply by a non-zero scalar, add a multiple of one row to another) preserve the solution of a linear system and are used to find inverses.',
      ],
    },
    {
      heading: 'Determinants and their properties',
      points: [
        'The determinant is a number associated with a square matrix. For 2 × 2, |A| = a₁₁a₂₂ − a₁₂a₂₁. For 3 × 3, expand along a row or column using cofactors.',
        'Cofactor C_ij = (−1)^(i+j) M_ij, where M_ij is the minor. Expansion along the first row: |A| = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃.',
        'Properties: |Aᵀ| = |A|, |AB| = |A||B|, |kA| = kⁿ|A| for order n, and swapping two rows changes the sign. If two rows are identical or proportional, |A| = 0.',
        'If A is singular, |A| = 0 and A⁻¹ does not exist. For a non-singular matrix, |adj A| = |A|^(n−1) and |A⁻¹| = 1/|A|.',
        'Area of a triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃) = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|. Three points are collinear if this determinant is zero.',
      ],
    },
    {
      heading: 'Adjoint, inverse and solving systems',
      points: [
        'Adjoint of A = transpose of the cofactor matrix. For A = [[a, b], [c, d]], adj A = [[d, −b], [−c, a]].',
        'Inverse A⁻¹ = adj A / |A|, valid only when |A| ≠ 0. Check: A A⁻¹ = A⁻¹ A = I.',
        'A linear system AX = B has a unique solution X = A⁻¹B when |A| ≠ 0. If |A| = 0, it has either no solution or infinitely many solutions.',
        'For a system of 3 equations in x, y, z, form the coefficient matrix A, find |A|, find adj A, and compute X = A⁻¹B. Verify the solution in any one original equation.',
        'Consistency: for AX = B, compare |A|, |A₁|, |A₂|, |A₃| (replace the appropriate column with B). If |A| ≠ 0: unique. If |A| = 0 and all |Aᵢ| = 0: infinite solutions. If |A| = 0 and any |Aᵢ| ≠ 0: no solution.',
      ],
    },
    {
      heading: 'Application-type and exam questions',
      points: [
        'Common 4–6 mark questions: prove a determinant identity, solve a system by matrix method, find A⁻¹ and use it to solve AX = B, or find x from a singular matrix condition.',
        'For determinant identities, apply row or column operations to create zeros and factor out common terms. Do not expand a 3 × 3 determinant too early.',
        'For matrix equations: A² − 5A + 7I = 0 type questions are solved by multiplying by A⁻¹ to show A⁻¹ = (5I − A)/7.',
        'The trace of a skew-symmetric matrix is zero, because every diagonal entry is zero. Also (AB)ᵀ = BᵀAᵀ, so AB is symmetric when AB = BA.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Worked example: solve the system by the matrix method', lines: ['Solve x + 2y − z = 1, 2x − y + z = 2, x + y + 2z = 5.', '1. A = [[1, 2, −1], [2, −1, 1], [1, 1, 2]], B = [1, 2, 5]ᵀ.', '2. |A| = 1(−2 − 1) − 2(4 − 1) + (−1)(2 + 1) = −3 − 6 − 3 = −12.', '3. Cofactors give adj A = [[−3, −5, 1], [−3, 3, −3], [3, 1, −5]]; check A(adj A) = −12 I.', '4. X = A⁻¹B = (−1/12) adj A · B = (−1/12)[−3 − 10 + 5, −3 + 6 − 15, 3 + 2 − 25]ᵀ = (−1/12)[−8, −12, −20]ᵀ = [2/3, 1, 5/3]ᵀ.', 'Result: x = 2/3, y = 1, z = 5/3. Verify in equation 1: 2/3 + 2 − 5/3 = 1. ✓'] },
    { kind: 'trap', title: 'Exam traps', lines: ['|kA| = kⁿ|A|, not k|A|. For a 3 × 3 matrix, multiplying by 2 multiplies the determinant by 8.', 'For a skew-symmetric matrix of odd order, |A| = 0. For a skew-symmetric matrix of even order, |A| may be non-zero.', 'AB = 0 does not imply A = 0 or B = 0. Matrices do not cancel unless they are invertible.', 'Find adj A by transposing the cofactor matrix. A common error is forgetting the transpose.'] },
    { kind: 'note', title: 'Quick formulas', lines: ['Inverse: A⁻¹ = adj A / |A|', 'Adjoint determinant: |adj A| = |A|^(n−1)', 'Inverse determinant: |A⁻¹| = 1/|A|', 'Symmetric + skew-symmetric split: A = ½(A + Aᵀ) + ½(A − Aᵀ)', 'Linear system: X = A⁻¹B when |A| ≠ 0'] },
  ],
  glossary: [
    { term: 'Minor', meaning: 'The determinant of the submatrix left after deleting one row and one column.' },
    { term: 'Cofactor', meaning: 'The minor with a sign (−1)^(i+j) attached.' },
    { term: 'Singular matrix', meaning: 'A square matrix with zero determinant, so it has no inverse.' },
    { term: 'Adjoint', meaning: 'The transpose of the cofactor matrix of a square matrix.' },
  ],
  examTraps: [
    'Check the order before adding or multiplying matrices. AB and BA need not even have the same order.',
    'For a 3 × 3 system, an arithmetic slip in one cofactor changes the whole inverse. Verify A(adj A) = |A|I before solving.',
    'If |A| = 0, do not write “no solution” at once. Check whether the system is dependent (infinite solutions) or inconsistent (no solution).',
  ],
  lab: {
    title: 'Virtual lab: 3 × 3 matrix solver — determinant, adjoint and consistency',
    objective: 'Compute the determinant and inverse of a 3 × 3 coefficient matrix, solve a linear system, and test consistent, inconsistent and dependent cases.',
    parameters: ['A = [[1, 2, −1], [2, −1, 1], [1, 1, 2]], B = [1, 2, 5]ᵀ', 'Test matrices: singular A and dependent rows'],
    apparatus: ['Virtual 3 × 3 matrix grid', 'Determinant and cofactor panel', 'Adjoint and inverse calculator', 'Row-reduction (RREF) view', '3D plane plotter showing the three planes and their intersection'],
    procedure: [
      'Enter the matrix A and B. Read |A| from the determinant panel and note whether the matrix is non-singular.',
      'Build the cofactor matrix, transpose it to get adj A, and divide by |A| to get A⁻¹.',
      'Multiply A⁻¹B to get X = (x, y, z). Check AX = B in the matrix panel.',
      'In the 3D plane plotter, confirm that the three planes meet at the single point (x, y, z).',
      'Replace the third equation with x + y + 2z = 9 (dependent) and then with x + y + 2z = 6 (inconsistent). Compare |A| with |Aᵢ| for each case.',
    ],
    observations: [
      { label: '|A| for the standard system', expected: '−12 (non-singular → unique solution)' },
      { label: 'Solution X = A⁻¹B', expected: 'x = 2/3, y = 1, z = 5/3' },
      { label: 'A(adj A)', expected: '−12 I₃' },
      { label: 'Dependent case', expected: '|A| = |A₁| = |A₂| = |A₃| = 0 → infinitely many solutions' },
      { label: 'Inconsistent case', expected: '|A| = 0 but some |Aᵢ| ≠ 0 → no solution' },
    ],
    formulas: [
      { label: 'Inverse', expr: 'A⁻¹ = adj A / |A|' },
      { label: 'Adjoint determinant', expr: '|adj A| = |A|^(n−1)' },
      { label: 'Linear system', expr: 'AX = B → X = A⁻¹B' },
      { label: 'Determinant of kA', expr: '|kA| = kⁿ|A|' },
    ],
    errorSources: ['Sign error in a cofactor (−1)^(i+j)', 'Forgetting to transpose the cofactor matrix', 'Arithmetic slip in |A|', 'Not checking the final solution in the original equations'],
    safety: ['Verify A(adj A) = |A|I before you trust the inverse.', 'Check the solution in all three original equations, not just one.', 'If |A| = 0, stop and analyse consistency instead of dividing by zero.'],
    viva: [
      { q: 'When does a system of three linear equations have a unique solution?', a: 'When the determinant of the coefficient matrix is non-zero. Then A⁻¹ exists and X = A⁻¹B is the unique solution.' },
      { q: 'Why is |adj A| = |A|^(n−1)?', a: 'A(adj A) = |A|I. Taking determinants: |A| |adj A| = |A|ⁿ |I| = |A|ⁿ. For |A| ≠ 0, divide by |A| to get |adj A| = |A|^(n−1).' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'mth3-m1', topic: 'Determinant properties', question: 'If A is a 3 × 3 matrix with |A| = 4, then |2A| is:', options: ['8', '12', '32', '64'], answer: 2, explanation: '|kA| = kⁿ|A|. Here n = 3 and k = 2, so |2A| = 2³ × 4 = 32.' },
      { id: 'mth3-m2', topic: 'Adjoint and inverse', question: 'If A is a 3 × 3 matrix with |A| = 5, then |adj A| is:', options: ['5', '25', '125', '1/5'], answer: 1, explanation: '|adj A| = |A|^(n−1) = 5^(3−1) = 25.' },
      { id: 'mth3-m3', topic: 'Skew-symmetric matrix', question: 'A skew-symmetric matrix of odd order has determinant:', options: ['Always 1', 'Always 0', 'Always −1', 'Cannot be determined'], answer: 1, explanation: 'For skew-symmetric A, Aᵀ = −A. Taking determinants: |A| = |Aᵀ| = |−A| = (−1)ⁿ|A|. For odd n, |A| = −|A|, so |A| = 0.' },
      { id: 'mth3-m4', topic: 'Matrix equation', question: 'A is an invertible square matrix with A² = A. Then A⁻¹ equals:', options: ['A', 'A²', '2A', 'Does not exist'], answer: 0, explanation: 'Multiply A² = A on the left by A⁻¹: A⁻¹A² = A⁻¹A, which gives A = I. Therefore A⁻¹ = I = A. An invertible idempotent matrix is always the identity matrix.' },
    ],
    drills: [
      { id: 'mth3-d1', topic: 'Matrix inverse', kind: 'short', question: 'Find the inverse of A = [[2, 1], [3, 2]].', answer: 'A⁻¹ = [[2, −1], [−3, 2]]', working: '|A| = 2(2) − 1(3) = 1 ≠ 0. For a 2 × 2 matrix, adj A = [[d, −b], [−c, a]] = [[2, −1], [−3, 2]]. A⁻¹ = adj A/|A| = [[2, −1], [−3, 2]]. Check A A⁻¹ = I.' },
      { id: 'mth3-d2', topic: 'Symmetric split', kind: 'short', question: 'Write A = [[1, 2], [4, 3]] as the sum of a symmetric and a skew-symmetric matrix.', answer: 'A = [[1, 3], [3, 3]] + [[0, −1], [1, 0]]', working: 'Aᵀ = [[1, 4], [2, 3]]. A + Aᵀ = [[2, 6], [6, 6]], so ½(A + Aᵀ) = [[1, 3], [3, 3]] (symmetric). A − Aᵀ = [[0, −2], [2, 0]], so ½(A − Aᵀ) = [[0, −1], [1, 0]] (skew-symmetric). The sum is [[1, 2], [4, 3]] = A. ✓' },
      { id: 'mth3-d3', topic: 'Consistency', kind: 'short', question: 'For what value of k does the system x + y = 2, 2x + 2y = k have infinitely many solutions? No solutions?', answer: 'Infinitely many when k = 4; no solution when k ≠ 4.', working: '|A| = 1(2) − 1(2) = 0. For consistency, the second equation must be a multiple of the first: 2x + 2y = 4, so k = 4 gives dependent lines (infinitely many solutions). Any k ≠ 4 gives parallel lines (no solution).' },
    ],
  },
  video: {
    hook: 'A determinant tells you in one number whether three planes meet at a point, a line, or never meet at all.',
    points: ['Matrix operations and transpose', 'Determinant properties and expansion', 'Adjoint and inverse', 'Solving 3 × 3 systems and consistency'],
  },
};
