import type { HubChapter } from '../types';

export const MTH_1: HubChapter = {
  id: 'mth-1',
  subject: 'mathematics',
  order: 1,
  branch: 'Algebra',
  title: 'Relations & Functions',
  tagline: 'Equivalence relations, one-one and onto functions, inverses and binary operations.',
  notes: [
    {
      heading: 'Relations and their properties',
      points: [
        'A relation R from set A to set B is a subset of A × B. A relation on A is reflexive if (a, a) ∈ R for every a, symmetric if (a, b) ∈ R implies (b, a) ∈ R, and transitive if (a, b), (b, c) ∈ R implies (a, c) ∈ R.',
        'A relation that is reflexive, symmetric and transitive is an equivalence relation. Its equivalence class [a] is the set of all elements related to a.',
        'Number of relations from A to B = 2^(mn), where m and n are the numbers of elements. Number of reflexive relations on a set of n elements = 2^(n² − n).',
        'To test an equivalence relation, always check all three properties with a general element, then give one counter-example to disprove.',
      ],
    },
    {
      heading: 'Types of functions',
      points: [
        'A function f: A → B is one-one (injective) if f(a₁) = f(a₂) implies a₁ = a₂. For a finite set, a function is one-one if the number of elements in B ≥ the number in A, and the graph passes the horizontal line test.',
        'A function is onto (surjective) if every element of B has at least one pre-image. For finite sets, onto requires n(B) ≤ n(A). A bijective function is both one-one and onto, so n(A) = n(B).',
        'For real functions: f(x) = ax + b (a ≠ 0) is bijective on R; f(x) = x² is not one-one on R but is one-one on [0, ∞); f(x) = eˣ is one-one but not onto R (range is (0, ∞)).',
        'To prove onto, take y ∈ B, solve y = f(x) for x, and show x ∈ A for every y. To disprove onto, find a y ∈ B with no pre-image.',
      ],
    },
    {
      heading: 'Composition and inverse functions',
      points: [
        'Composition (f ∘ g)(x) = f(g(x)), defined when the range of g lies in the domain of f. In general f ∘ g ≠ g ∘ f, but (f ∘ g) ∘ h = f ∘ (g ∘ h).',
        'The identity function I(x) = x satisfies f ∘ I = I ∘ f = f. A function f is invertible if and only if it is bijective.',
        'Inverse: if y = f(x), then x = f⁻¹(y), with f⁻¹(f(x)) = x and f(f⁻¹(y)) = y. The graphs of f and f⁻¹ are mirror images in the line y = x.',
        '(g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹ (reverse the order). The inverse of a bijective function is unique.',
        'Worked example: f: R → R, f(x) = 2x + 3. Let y = 2x + 3, then x = (y − 3)/2, so f⁻¹(x) = (x − 3)/2. Check: f(f⁻¹(x)) = 2((x − 3)/2) + 3 = x.',
      ],
    },
    {
      heading: 'Binary operations',
      points: [
        'A binary operation * on a set A is a function A × A → A. It is commutative if a * b = b * a and associative if (a * b) * c = a * (b * c).',
        'An identity element e satisfies a * e = e * a = a for all a. It is unique if it exists. An element a is invertible if there is b with a * b = b * a = e.',
        'Number of binary operations on a set with n elements = n^(n²). Number of commutative binary operations = n^(n(n+1)/2).',
        'Worked example: on Q, a * b = a + b − ab. Commutative and associative? a*b = a + b − ab = b*a (yes). Identity e: a + e − ae = a → e(1 − a) = 0 → e = 0. Inverse b: a + b − ab = 0 → b = a/(a − 1), defined for a ≠ 1.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Worked example: classify a relation', lines: ['Let R be defined on Z by aRb ⇔ a − b is divisible by 5.', 'Reflexive: a − a = 0 is divisible by 5 → yes.', 'Symmetric: if a − b = 5k, then b − a = −5k = 5(−k) → yes.', 'Transitive: if a − b = 5k and b − c = 5m, then a − c = 5(k + m) → yes.', 'Result: R is an equivalence relation. The equivalence classes are the five residue classes mod 5.'] },
    { kind: 'trap', title: 'Exam traps', lines: ['One-one is NOT the same as onto. A function can be one-one without being onto (for example eˣ from R to R).', 'For f: A → A on a finite set, one-one ⇔ onto. On infinite sets this is false.', 'The inverse exists only when f is bijective. Do not find f⁻¹ before checking bijectivity.', 'Number of one-one functions from A (m elements) to B (n elements) = n!/(n−m)!; onto functions = nᵐ − C(n,1)(n−1)ᵐ + C(n,2)(n−2)ᵐ − …'] },
    { kind: 'note', title: 'Useful counts', lines: ['Relations from A to B: 2^(mn).', 'Reflexive relations on A: 2^(n²−n).', 'Symmetric relations on A: 2^(n(n+1)/2).', 'Bijective functions on A: n!.'] },
  ],
  glossary: [
    { term: 'Equivalence class', meaning: 'The set of all elements of A related to a given element under an equivalence relation.' },
    { term: 'Injective', meaning: 'One-one: different inputs give different outputs.' },
    { term: 'Surjective', meaning: 'Onto: every element of the codomain is the image of some element of the domain.' },
    { term: 'Binary operation', meaning: 'A rule that assigns to each ordered pair of elements of a set another element of the same set.' },
  ],
  examTraps: [
    'In an onto proof, state the codomain clearly and check the range against it. If the question says f: R → R, the range must cover every real number, including negatives.',
    'For a relation to be an equivalence relation, all three properties must hold. A single counter-example is enough to disprove it.',
    'In composition, the inner function acts first: (f ∘ g)(x) = f(g(x)). The order of the inverses is (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹.',
  ],
  lab: {
    title: 'Virtual lab: function mapper — one-one, onto and inverse',
    objective: 'Classify relations and functions on finite sets, test bijectivity, and build inverse functions from a mapping diagram.',
    parameters: ['A = {1, 2, 3, 4}, B = {1, 2, 3, 4}'],
    apparatus: ['Virtual mapping board with input and output columns', 'Set of relation rules (a − b divisible by 5, a < b, a = b ± 1)', 'Function builder: f(x) = 2x + 3, f(x) = x², f(x) = eˣ', 'Graph plotter for y = f(x), y = f⁻¹(x) and the line y = x'],
    procedure: [
      'Select each relation rule on the board. Tick reflexive, symmetric and transitive if all ordered pairs satisfy them.',
      'Build a mapping with each input sending one arrow to an output. Keep the rule one-one: no output gets two arrows.',
      'Count how many outputs are used. If all of B is used, the function is onto. If n(A) = n(B) and the map is one-one, it is bijective.',
      'For a bijective map, reverse every arrow to get f⁻¹ and verify f(f⁻¹(x)) = x on each element.',
      'For f(x) = 2x + 3 on R, plot f, f⁻¹ and y = x. Check the mirror symmetry between the two graphs.',
    ],
    observations: [
      { label: 'Relation aRb ⇔ 5 divides (a − b) on Z', expected: 'Reflexive, symmetric, transitive → equivalence relation' },
      { label: 'Relation aRb ⇔ a < b on Z', expected: 'Not reflexive, not symmetric, transitive' },
      { label: 'f(x) = 2x + 3 on R', expected: 'One-one and onto → bijective; f⁻¹(x) = (x − 3)/2' },
      { label: 'f(x) = x² on R', expected: 'Not one-one (f(−1) = f(1)), not onto (no pre-image for −1)' },
      { label: 'A = {1,2,3}, B = {1,2,3,4}: one-one maps', expected: '4P3 = 24 one-one functions; none is onto' },
    ],
    formulas: [
      { label: 'Equivalence relation', expr: 'Reflexive + Symmetric + Transitive' },
      { label: 'Invertible iff', expr: 'f is bijective (one-one and onto)' },
      { label: 'Inverse of a composition', expr: '(g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹' },
      { label: 'Number of relations', expr: '2^(mn) from A to B' },
    ],
    errorSources: ['Checking only one pair instead of a general element', 'Forgetting to state the domain before checking one-one', 'Finding the inverse of a non-bijective function', 'Mixing up f(g(x)) and g(f(x))'],
    safety: ['Check every mapping against the domain and codomain before writing the final answer.', 'Keep work in an ordered table so that no input is listed twice.', 'In proofs, write “for all” or “there exists” clearly and avoid changing the order of quantifiers.'],
    viva: [
      { q: 'Why is f(x) = x² on R not invertible?', a: 'It is not one-one, because f(1) = f(−1) = 1, and it is not onto R, because negative numbers have no pre-image. A function must be bijective to have an inverse.' },
      { q: 'If f is one-one on a finite set A to itself, why is it onto?', a: 'A one-one map uses distinct outputs for all n elements. Since the codomain has n elements, all of them must be used, so the map is onto.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'mth1-m1', topic: 'Equivalence relations', question: 'The relation R on Z defined by aRb ⇔ a − b is divisible by 7 is:', options: ['Only reflexive', 'Reflexive and symmetric but not transitive', 'An equivalence relation', 'Only symmetric'], answer: 2, explanation: 'a − a = 0 is divisible by 7; a − b = 7k gives b − a = −7k; and a − b = 7k, b − c = 7m gives a − c = 7(k + m). All three hold, so R is an equivalence relation.' },
      { id: 'mth1-m2', topic: 'One-one and onto', question: 'The function f: R → R, f(x) = x² is:', options: ['One-one and onto', 'One-one but not onto', 'Neither one-one nor onto', 'Onto but not one-one'], answer: 2, explanation: 'f(1) = f(−1) = 1, so it is not one-one. Negative numbers are not in the range, so it is not onto.' },
      { id: 'mth1-m3', topic: 'Inverse functions', question: 'If f(x) = 2x + 3 on R, then f⁻¹(x) is:', options: ['(x − 3)/2', '2x − 3', '(x + 3)/2', '1/(2x + 3)'], answer: 0, explanation: 'Put y = 2x + 3, so x = (y − 3)/2. Swap x and y to get f⁻¹(x) = (x − 3)/2.' },
      { id: 'mth1-m4', topic: 'Binary operations', question: 'On Q, the operation a * b = a + b − ab has identity element:', options: ['1', '0', '−1', 'No identity'], answer: 1, explanation: 'a * e = a + e − ae = a gives e(1 − a) = 0 for all a, so e = 0. Check: a * 0 = a.' },
    ],
    drills: [
      { id: 'mth1-d1', topic: 'Counting functions', kind: 'numerical', question: 'A = {1, 2, 3}, B = {a, b, c, d}. Find the number of one-one functions from A to B and the number of onto functions from A to B.', answer: '24 one-one functions; 0 onto functions', working: 'One-one: choose and order 3 distinct images from 4: 4P3 = 4 × 3 × 2 = 24. Onto: impossible because n(B) = 4 > n(A) = 3; there is always one element of B left unused.' },
      { id: 'mth1-d2', topic: 'Inverse and composition', kind: 'short', question: 'Let f(x) = 3x − 2 and g(x) = x + 4 on R. Find (f ∘ g)(x) and (f ∘ g)⁻¹(x).', answer: '(f ∘ g)(x) = 3x + 10; (f ∘ g)⁻¹(x) = (x − 10)/3', working: '(f ∘ g)(x) = f(g(x)) = 3(x + 4) − 2 = 3x + 10. Put y = 3x + 10, so x = (y − 10)/3 and (f ∘ g)⁻¹(x) = (x − 10)/3. Check with g⁻¹ ∘ f⁻¹: f⁻¹(x) = (x + 2)/3, g⁻¹(x) = x − 4, so g⁻¹(f⁻¹(x)) = (x + 2)/3 − 4 = (x − 10)/3. ✓' },
      { id: 'mth1-d3', topic: 'Binary operations', kind: 'short', question: 'For a * b = a + b − ab on Q, find the inverse of a = 2.', answer: 'The inverse of 2 is 2', working: 'The identity is e = 0. Find b such that 2 * b = 2 + b − 2b = 0 → 2 − b = 0 → b = 2. Check: 2 * 2 = 2 + 2 − 4 = 0. For general a ≠ 1, b = a/(a − 1).' },
    ],
  },
  video: {
    hook: 'A function is a machine: one input, one output. Whether the machine can be reversed is the whole story of inverse functions.',
    points: ['Reflexive, symmetric, transitive', 'One-one and onto proofs', 'Inverse functions and composition', 'Binary operations and identity'],
  },
};
