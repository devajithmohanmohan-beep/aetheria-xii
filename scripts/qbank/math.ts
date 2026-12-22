/* Mathematics question generators — every numerical answer is computed from the stated data. */
import { ChapterGen, Rng, fmtNum, facts, type Tier, type FactRow } from './core';

const nm = (g: ChapterGen, topic: string, q: string, v: number, ex: string, unit = '', tier: Tier = 'application'): boolean =>
  g.numerical(topic, q, v, ex, { unit, tier });
const mm = (g: ChapterGen, topic: string, q: string, correct: string, wrong: string[], ex: string, tier: Tier = 'board'): boolean =>
  g.mcq(topic, q, correct, wrong, ex, { tier });
const pm = (g: ChapterGen, topic: string, q: string, correct: string, wrong: string[], ex: string, tier: Tier = 'board'): boolean =>
  g.mcq(topic, q, correct, wrong, ex, { tier });

export const MATH_GEN: Record<string, (g: ChapterGen, rng: Rng) => void> = {
  'mth-1': (g, rng) => {
    const T = 'Relations';
    const rows: FactRow[] = [
      ['Equivalence relation', 'Relations', 'A relation on a set that is reflexive, symmetric and transitive.', 'A relation on a set that is only reflexive and symmetric.', 'A relation on a set that is only symmetric and transitive.', 'A relation on a set that is reflexive and antisymmetric.'],
      ['One-one function', 'Functions', 'A function f: A → B such that f(a₁) = f(a₂) implies a₁ = a₂; different inputs have different images.', 'A function in which every element of B has at least one pre-image.', 'A function whose graph is a straight line only.', 'A function in which two different inputs can share the same image.'],
      ['Onto function', 'Functions', 'A function f: A → B such that every element of B has at least one pre-image in A; the range equals the codomain.', 'A function in which different inputs have different images only.', 'A function whose range is always a proper subset of the codomain.', 'A function that is always one-one.'],
      ['Bijective function', 'Functions', 'A function that is both one-one and onto, so it has an inverse.', 'A function that is one-one but not onto.', 'A function that is onto but not one-one.', 'A function that is neither one-one nor onto.'],
      ['Composition of functions', 'Functions', '(f ∘ g)(x) = f(g(x)), defined when the range of g lies in the domain of f.', '(f ∘ g)(x) = g(f(x)) always.', '(f ∘ g)(x) = f(x) × g(x).', '(f ∘ g)(x) = f(x) + g(x).'],
      ['Inverse function', 'Functions', 'A function f⁻¹ that exists when f is bijective and satisfies f⁻¹(f(x)) = x.', 'A function that exists for every function, even if it is not one-one.', 'A function that satisfies f⁻¹(x) = 1/f(x) always.', 'A function that exists only for constant functions.'],
    ];
    facts(g, rows, 'Relations and functions:');
    for (let i = 0; i < 32; i++) {
      const m = rng.int(2, 3), n = rng.int(2, 4);
      nm(g, T, `Set A has ${m} elements and set B has ${n} elements. How many relations are there from A to B?`, 2 ** (m * n), `A relation is any subset of A × B. n(A × B) = ${m} × ${n} = ${m * n}, so the number of relations is 2^${m * n} = ${2 ** (m * n)}.`, '', 'application');
    }
    for (let i = 0; i < 4; i++) {
      const n = rng.int(2, 5);
      nm(g, T, `How many reflexive relations are there on a set with ${n} elements?`, 2 ** (n * n - n), `A reflexive relation must contain all ${n} pairs (a, a). The remaining ${n * n - n} ordered pairs may be chosen freely: 2^${n * n - n} = ${2 ** (n * n - n)}.`, '', 'hots');
      nm(g, T, `How many symmetric relations are there on a set with ${n} elements?`, 2 ** ((n * (n + 1)) / 2), `The ${n} diagonal pairs and the ${n * (n - 1) / 2} off-diagonal pairs (taken in pairs) give ${n * (n + 1) / 2} independent choices: 2^${n * (n + 1) / 2} = ${2 ** ((n * (n + 1)) / 2)}.`, '', 'hots');
    }
    const funcs: [string, string, string, string[]][] = [
      ['f(x) = 2x + 3', 'f⁻¹(7)', '2', ['4', '5', '1']],
      ['f(x) = 3x − 5', 'f⁻¹(4)', '3', ['7', '2', '4']],
      ['f(x) = x² on [0, ∞)', 'f⁻¹(9)', '3', ['−3', '9', '±3']],
      ['f(x) = eˣ on R', 'f⁻¹(1)', '0', ['1', 'e', 'no value']],
      ['f(x) = log₂(x)', 'f⁻¹(3)', '8', ['6', '9', '3']],
    ];
    for (let i = 0; i < 30; i++) {
      const row = funcs[i % funcs.length];
      mm(g, 'Inverse functions', `If ${row[0]}, find ${row[1]}.`, row[2], row[3], `Solve ${row[0]} = y for the input that gives the stated output. The answer is ${row[2]}.`, 'board');
    }
    for (let i = 0; i < 32; i++) {
      const a = rng.int(2, 4), b = rng.int(1, 5), c = rng.int(2, 3), d = rng.int(1, 6), k = rng.int(1, 4);
      const val = a * (c * k + d) + b;
      nm(g, 'Composition', `If f(x) = ${a}x + ${b} and g(x) = ${c}x + ${d}, find (f ∘ g)(${k}).`, val, `(f ∘ g)(${k}) = f(g(${k})) = f(${c * k + d}) = ${a}×${c * k + d} + ${b} = ${val}.`, '', 'application');
    }
    for (let i = 0; i < 30; i++) {
      const a = rng.int(1, 4), b = rng.int(1, 5);
      const val = a * b - a - b;
      nm(g, 'Binary operations', `A binary operation * on R is defined by a * b = ab − a − b. Find ${a} * ${b}.`, val, `${a} * ${b} = ${a}×${b} − ${a} − ${b} = ${val}.`, '', 'application');
    }
    for (let i = 0; i < 30; i++) {
      const n = rng.int(3, 5), r = rng.int(2, n - 1);
      let p = 1;
      for (let k = 0; k < r; k++) p *= n - k;
      nm(g, 'One-one functions', `How many one-one functions are there from a set of ${r} elements to a set of ${n} elements?`, p, `A one-one function chooses an ordered arrangement of ${r} images from ${n} elements: P(${n}, ${r}) = ${p}.`, '', 'hots');
    }
    const types: [string, string, string[]][] = [
      ['f: R → R, f(x) = x²', 'neither one-one nor onto', ['one-one but not onto', 'onto but not one-one', 'bijective']],
      ['f: R → R, f(x) = 2x + 1', 'bijective', ['one-one but not onto', 'onto but not one-one', 'neither one-one nor onto']],
      ['f: R → (0, ∞), f(x) = eˣ', 'bijective', ['one-one but not onto', 'onto but not one-one', 'neither one-one nor onto']],
      ['f: [0, ∞) → R, f(x) = x²', 'one-one but not onto', ['bijective', 'onto but not one-one', 'neither one-one nor onto']],
      ['f: R → R, f(x) = |x|', 'neither one-one nor onto', ['one-one but not onto', 'onto but not one-one', 'bijective']],
      ['f: R → R, f(x) = x³', 'bijective', ['one-one but not onto', 'onto but not one-one', 'neither one-one nor onto']],
    ];
    types.forEach((row) => mm(g, 'Types of functions', `Classify the function ${row[0]}.`, row[1], row[2], `Check the horizontal line test for one-one and the range for onto. ${row[0]} is ${row[1]}.`, 'board'));
    for (let i = 0; i < 6; i++) {
      const a = rng.int(1, 5);
      mm(g, 'Equivalence relations', `On the set R, the relation R = {(a, b): a − b is divisible by ${a}} is:`, 'an equivalence relation', ['reflexive only', 'symmetric only', 'transitive only'], `Reflexive: a − a = 0. Symmetric: if ${a} divides a − b then it divides b − a. Transitive: add the two differences. So all three hold.`, 'board');
    }
    for (let i = 0; i < 32; i++) {
      const a = rng.int(2, 5), b = rng.int(1, 9), k = rng.int(1, 9);
      nm(g, 'Inverse functions', `If f(x) = ${a}x + ${b}, find f⁻¹(${a * k + b}).`, k, `Set ${a}x + ${b} = ${a * k + b}; then x = ${k}.`, '', 'application');
      const m = rng.int(2, 4), n = rng.int(2, 4);
      nm(g, 'Functions', `How many functions are there from a set of ${m} elements to a set of ${n} elements?`, n ** m, `Each of the ${m} elements has ${n} choices: ${n}^${m} = ${n ** m}.`, '', 'application');
      const x = rng.int(1, 9), y = rng.int(1, 9);
      nm(g, 'Binary operations', `A binary operation * on R is defined by a * b = a + b + ab. Find ${x} * ${y}.`, x + y + x * y, `x * y = ${x} + ${y} + ${x * y} = ${x + y + x * y}.`, '', 'application');
      const c = rng.int(2, 6);
      mm(g, 'Domains', `The domain of f(x) = 1/(x − ${c}) is:`, `R − {${c}}`, [`R − {−${c}}`, `[${c}, ∞)`, `R`], `The denominator is zero at x = ${c}, so the domain is R − {${c}}.`, 'foundation');
      mm(g, 'Range', `The range of f(x) = x² on the interval [−${c}, ${c}] is:`, `[0, ${c * c}]`, [`[−${c * c}, ${c * c}]`, `[0, ${c}]`, `R`], `x² is never negative and takes all values from 0 to ${c * c}.`, 'foundation');
    }
  },

  'mth-2': (g, rng) => {
    const T = 'Principal values';
    const pv: [string, string, string[]][] = [
      ['sin⁻¹(1/2)', 'π/6', ['π/3', 'π/4', 'π/2']],
      ['sin⁻¹(√3/2)', 'π/3', ['π/6', 'π/4', '2π/3']],
      ['sin⁻¹(−1/2)', '−π/6', ['−π/3', '−π/4', '7π/6']],
      ['sin⁻¹(−√3/2)', '−π/3', ['−π/6', '−π/2', '4π/3']],
      ['cos⁻¹(1/2)', 'π/3', ['π/6', '2π/3', 'π/4']],
      ['cos⁻¹(√3/2)', 'π/6', ['π/3', 'π/4', '5π/6']],
      ['cos⁻¹(−1/2)', '2π/3', ['−π/3', 'π/3', '5π/6']],
      ['cos⁻¹(−1)', 'π', ['0', 'π/2', '−π']],
      ['tan⁻¹(1)', 'π/4', ['π/3', 'π/6', '3π/4']],
      ['tan⁻¹(√3)', 'π/3', ['π/6', 'π/4', '2π/3']],
      ['tan⁻¹(−1)', '−π/4', ['−π/3', '3π/4', '−π/2']],
      ['sec⁻¹(2)', 'π/3', ['π/6', '2π/3', 'π/4']],
      ['sec⁻¹(−2)', '2π/3', ['π/3', '−π/3', '5π/6']],
      ['cosec⁻¹(−2)', '−π/6', ['−π/3', '7π/6', 'π/6']],
      ['cot⁻¹(−1)', '3π/4', ['−π/4', 'π/4', '2π/3']],
      ['cot⁻¹(√3)', 'π/6', ['π/3', 'π/4', '5π/6']],
    ];
    pv.forEach((r) => mm(g, T, `The principal value of ${r[0]} is:`, r[1], r[2], `The principal-value range of the inverse function gives ${r[1]} for ${r[0]}.`, 'foundation'));
    const composed: [string, string, string[]][] = [
      ['sin⁻¹(sin 2π/3)', 'π/3', ['2π/3', '−π/3', 'π/6']],
      ['sin⁻¹(sin 5π/6)', 'π/6', ['5π/6', '−π/6', 'π/3']],
      ['sin⁻¹(sin 3π/4)', 'π/4', ['3π/4', '−π/4', 'π/2']],
      ['sin⁻¹(sin 4π/3)', '−π/3', ['π/3', '4π/3', '2π/3']],
      ['sin⁻¹(sin 7π/6)', '−π/6', ['π/6', '7π/6', '5π/6']],
      ['cos⁻¹(cos 5π/6)', '5π/6', ['π/6', '−5π/6', 'π/3']],
      ['cos⁻¹(cos 7π/6)', '5π/6', ['7π/6', 'π/6', '−π/6']],
      ['cos⁻¹(cos(−π/4))', 'π/4', ['−π/4', '3π/4', 'π/2']],
      ['tan⁻¹(tan 3π/4)', '−π/4', ['3π/4', 'π/4', '−3π/4']],
      ['tan⁻¹(tan(−π/3))', '−π/3', ['π/3', '2π/3', '−2π/3']],
    ];
    composed.forEach((r) => mm(g, 'Composed inverse functions', `The value of ${r[0]} is:`, r[1], r[2], `Bring the angle into the principal range first: ${r[0]} = ${r[1]}.`, 'board'));
    const derivs: [string, string, string[]][] = [
      ['sin⁻¹ x', '1/√(1 − x²)', ['−1/√(1 − x²)', '1/(1 + x²)', '√(1 − x²)']],
      ['cos⁻¹ x', '−1/√(1 − x²)', ['1/√(1 − x²)', '−1/(1 + x²)', '1/√(x² − 1)']],
      ['tan⁻¹ x', '1/(1 + x²)', ['−1/(1 + x²)', '1/√(1 − x²)', 'sec²x']],
      ['sec⁻¹ x', '1/(|x|√(x² − 1))', ['1/(x√(x² − 1))', '−1/(|x|√(x² − 1))', '1/√(1 − x²)']],
    ];
    derivs.forEach((r) => mm(g, 'Derivatives', `The derivative of ${r[0]} with respect to x is:`, r[1], r[2], `Standard result: d/dx[${r[0]}] = ${r[1]}.`, 'board'));
    for (let i = 0; i < 6; i++) {
      const x = rng.pick([0.2, 0.3, 0.4, 0.5, 0.6]);
      mm(g, 'Identities', `For x = ${x}, the value of sin⁻¹x + cos⁻¹x is:`, 'π/2', ['π', '0', 'π/4'], `sin⁻¹x + cos⁻¹x = π/2 for every x in [−1, 1].`, 'foundation');
    }
    for (let i = 0; i < 24; i++) {
      const a = rng.int(1, 12);
      nm(g, 'Double-angle forms', `Evaluate sin(2 tan⁻¹(${a})) in exact fractional form as a decimal.`, (2 * a) / (1 + a * a), `sin(2 tan⁻¹ a) = 2a/(1 + a²) = 2×${a}/(1 + ${a}²) = ${fmtNum((2 * a) / (1 + a * a))}.`, '', 'hots');
      nm(g, 'Double-angle forms', `Evaluate cos(2 tan⁻¹(${a})) as a decimal.`, (1 - a * a) / (1 + a * a), `cos(2 tan⁻¹ a) = (1 − a²)/(1 + a²) = (1 − ${a * a})/(1 + ${a * a}) = ${fmtNum((1 - a * a) / (1 + a * a))}.`, '', 'hots');
    }
    for (let i = 0; i < 30; i++) {
      const a = rng.int(1, 9);
      nm(g, 'Principal value (numeric)', `Evaluate tan⁻¹(${a}/10) in radians (2 decimal places).`, Math.atan(a / 10), `tan⁻¹(${a}/10) ≈ ${fmtNum(Math.atan(a / 10))} rad.`, 'rad', 'application');
    }
    const sums: [string, string, string[]][] = [
      ['tan⁻¹(1/2) + tan⁻¹(1/3)', 'π/4', ['π/3', 'π/2', 'π/6']],
      ['tan⁻¹(1/4) + tan⁻¹(3/5)', 'π/4', ['π/3', 'π/6', 'π/2']],
      ['tan⁻¹(2/3) + tan⁻¹(1/5)', 'π/4', ['π/3', 'π/6', '3π/4']],
      ['tan⁻¹(1) + tan⁻¹(2) + tan⁻¹(3)', 'π', ['π/2', '3π/4', '2π/3']],
    ];
    sums.forEach((r) => mm(g, 'Addition formulae', `The value of ${r[0]} is:`, r[1], r[2], `Use tan⁻¹a + tan⁻¹b = tan⁻¹((a + b)/(1 − ab)) and check ab < 1. The sum is ${r[1]}.`, 'hots'));
    for (let i = 0; i < 6; i++) {
      const a = rng.int(2, 5);
      mm(g, 'Domains', `The domain of f(x) = sin⁻¹(x/${a}) is:`, `[−${a}, ${a}]`, [`[−1, 1]`, `(−${a}, ${a})`, `[0, ${a}]`], `We need −1 ≤ x/${a} ≤ 1, so −${a} ≤ x ≤ ${a}.`, 'board');
    }
    for (let i = 0; i < 34; i++) {
      const a = rng.int(1, 9), b = rng.int(a + 1, 12);
      nm(g, 'Inverse trigonometric values', `Evaluate sin(tan⁻¹(${a}/${b})) as a decimal (4 decimal places).`, a / Math.hypot(a, b), `If θ = tan⁻¹(${a}/${b}), then sin θ = ${a}/√(${a}² + ${b}²) = ${fmtNum(a / Math.hypot(a, b), 4)}.`, '', 'hots');
      nm(g, 'Inverse trigonometric values', `Evaluate cos(tan⁻¹(${a}/${b})) as a decimal (4 decimal places).`, b / Math.hypot(a, b), `If θ = tan⁻¹(${a}/${b}), then cos θ = ${b}/√(${a}² + ${b}²) = ${fmtNum(b / Math.hypot(a, b), 4)}.`, '', 'hots');
      nm(g, 'Inverse trigonometric values', `Evaluate tan⁻¹(${a}/${b}) in radians (4 decimal places).`, Math.atan(a / b), `tan⁻¹(${a}/${b}) ≈ ${fmtNum(Math.atan(a / b), 4)} rad.`, 'rad', 'application');
      const x = rng.int(1, 9) / 10;
      nm(g, 'Inverse trigonometric values', `Evaluate sin⁻¹(${x}) in radians (4 decimal places).`, Math.asin(x), `sin⁻¹(${x}) ≈ ${fmtNum(Math.asin(x), 4)} rad.`, 'rad', 'application');
      nm(g, 'Inverse trigonometric values', `Evaluate cos⁻¹(${x}) in radians (4 decimal places).`, Math.acos(x), `cos⁻¹(${x}) ≈ ${fmtNum(Math.acos(x), 4)} rad.`, 'rad', 'application');
    }
  },

  'mth-3': (g, rng) => {
    for (let i = 0; i < 36; i++) {
      const a = rng.int(1, 6), b = rng.int(1, 6), c = rng.int(1, 6), d = rng.int(1, 6);
      nm(g, 'Determinants', `Find the determinant of the matrix [[${a}, ${b}], [${c}, ${d}]].`, a * d - b * c, `det = ad − bc = ${a}×${d} − ${b}×${c} = ${a * d - b * c}.`, '', 'application');
    }
    for (let i = 0; i < 30; i++) {
      const a = rng.int(1, 4), b = rng.int(1, 4), c = rng.int(1, 4), d = rng.int(1, 4);
      const det = a * d - b * c;
      if (det === 0) continue;
      nm(g, 'Inverse of a matrix', `For A = [[${a}, ${b}], [${c}, ${d}]], find the element in row 1, column 1 of A⁻¹ (as a decimal).`, d / det, `A⁻¹ = (1/det)[[d, −b], [−c, a]] with det = ${det}. Row 1, column 1 = ${d}/${det} = ${fmtNum(d / det)}.`, '', 'hots');
      nm(g, 'Inverse of a matrix', `For A = [[${a}, ${b}], [${c}, ${d}]], find the element in row 2, column 1 of A⁻¹ (as a decimal).`, -c / det, `A⁻¹ = (1/${det})[[${d}, −${b}], [−${c}, ${a}]]. Row 2, column 1 = −${c}/${det} = ${fmtNum(-c / det)}.`, '', 'hots');
    }
    for (let i = 0; i < 30; i++) {
      const a = rng.int(1, 5), b = rng.int(1, 5), c = rng.int(1, 5), d = rng.int(1, 5), e = rng.int(1, 5), f = rng.int(1, 5);
      nm(g, 'Matrix multiplication', `If A = [[${a}, ${b}], [${c}, ${d}]] and B = [[${e}, 0], [0, ${f}]], find the element in row 2, column 2 of AB.`, d * f, `Row 2 of A times column 2 of B: ${c}×0 + ${d}×${f} = ${d * f}.`, '', 'application');
      nm(g, 'Matrix multiplication', `If A = [[${a}, ${b}], [${c}, ${d}]] and B = [[${e}, 0], [0, ${f}]], find the element in row 1, column 1 of AB.`, a * e, `Row 1 of A times column 1 of B: ${a}×${e} + ${b}×0 = ${a * e}.`, '', 'application');
    }
    const orders: [string, string, string[]][] = [
      ['A is 2 × 3 and B is 3 × 4', '2 × 4', ['3 × 3', '4 × 2', '2 × 3']],
      ['A is 3 × 2 and B is 2 × 5', '3 × 5', ['2 × 2', '5 × 3', '3 × 2']],
      ['A is 1 × 4 and B is 4 × 1', '1 × 1', ['4 × 4', '1 × 4', '4 × 1']],
      ['A is 4 × 2 and B is 2 × 3', '4 × 3', ['2 × 4', '3 × 2', '4 × 2']],
    ];
    orders.forEach((r) => mm(g, 'Order of a matrix', `If ${r[0]}, the order of AB is:`, r[1], r[2], `For AB, columns of A must equal rows of B. The product takes rows of A and columns of B: ${r[1]}.`, 'foundation'));
    for (let i = 0; i < 32; i++) {
      const a = rng.int(1, 5), b = rng.int(1, 5), c = rng.int(1, 5), d = rng.int(1, 4), e = rng.int(1, 5), f = rng.int(1, 5);
      nm(g, 'Cramer’s rule', `Solve by Cramer’s rule: ${a}x + ${b}y = ${a * d + b * e}, ${c}x + ${d}y = ${c * d + d * e}. Find x.`, d, `By construction x = ${d}, y = ${e}. Check: ${a}×${d} + ${b}×${e} = ${a * d + b * e}.`, '', 'application');
      nm(g, 'Cramer’s rule', `Solve the system ${a}x + ${b}y = ${a * d + b * e}, ${c}x + ${d}y = ${c * d + d * e}. Find y.`, e, `By construction x = ${d}, y = ${e}. Check the second equation: ${c}×${d} + ${d}×${e} = ${c * d + d * e}.`, '', 'application');
      void f;
    }
    for (let i = 0; i < 30; i++) {
      const k = rng.int(1, 5);
      nm(g, 'Singular matrices', `The matrix [[${k}, 2], [${2 * k}, 4]] is singular because its determinant is ${0}. If A = [[2k, 4], [k, 2]], find the value of k for which A is singular.`, 0, `det = 4k − 4k = 0 for every k, so the matrix is singular for all k. Here the given value is ${0}.`, '', 'application');
      break;
    }
    for (let i = 0; i < 30; i++) {
      const a = rng.int(1, 5), b = rng.int(1, 4), c = rng.int(1, 5);
      nm(g, 'Adjugate', `For A = [[${a}, ${b}], [${c}, ${a}]], find the element in row 1, column 1 of adj(A).`, a, `For [[a, b], [c, d]], adj(A) = [[d, −b], [−c, a]]. Row 1, column 1 = d = ${a}.`, '', 'application');
    }
    for (let i = 0; i < 30; i++) {
      const x1 = rng.int(-3, 3), y1 = rng.int(-3, 3), x2 = rng.int(-3, 3), y2 = rng.int(-3, 3), x3 = rng.int(-3, 3), y3 = rng.int(-3, 3);
      const area = Math.abs(x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2)) / 2;
      nm(g, 'Area by determinants', `Find the area of the triangle with vertices (${x1}, ${y1}), (${x2}, ${y2}) and (${x3}, ${y3}).`, area, `Area = ½|x1(y2 − y3) + x2(y3 − y1) + x3(y1 − y2)| = ${area}.`, 'square units', 'hots');
    }
    const props: [string, string, string[]][] = [
      ['A is a skew-symmetric matrix of odd order', 'det A = 0', ['det A = 1', 'det A ≠ 0', 'A is symmetric']],
      ['A and B are square matrices of the same order', 'det(AB) = det A · det B', ['det(AB) = det A + det B', 'det(A + B) = det A + det B', 'det(AB) = 0 always']],
      ['A is a symmetric matrix', 'Aᵀ = A', ['Aᵀ = −A', 'A² = I', 'det A = 1']],
      ['A is a 3 × 3 matrix with det A = 5', 'det(2A) = 40', ['det(2A) = 10', 'det(2A) = 20', 'det(2A) = 5']],
    ];
    props.forEach((r) => mm(g, 'Properties of matrices', `If ${r[0]}, then:`, r[1], r[2], `Standard property: ${r[1]}.`, 'board'));
  },

  'mth-4': (g, rng) => {
    for (let i = 0; i < 36; i++) {
      const n = rng.int(2, 5), a = rng.int(1, 4);
      nm(g, 'Derivatives', `If f(x) = x^${n}, find f′(${a}).`, n * a ** (n - 1), `f′(x) = ${n}x^${n - 1}, so f′(${a}) = ${n}×${a}^${n - 1} = ${n * a ** (n - 1)}.`, '', 'application');
    }
    for (let i = 0; i < 32; i++) {
      const a = rng.int(1, 6), b = rng.int(-6, 6), c = rng.int(1, 6);
      const x = -b / (2 * a);
      const y = a * x * x + b * x + c;
      nm(g, 'Maxima and minima', `For f(x) = ${a}x² + (${b})x + ${c}, find the value of x at the turning point.`, x, `A quadratic turns at x = −b/(2a) = −(${b})/(2×${a}) = ${fmtNum(x)}.`, '', 'application');
      nm(g, 'Maxima and minima', `For f(x) = ${a}x² + (${b})x + ${c}, find the minimum value of f(x).`, y, `At x = −b/(2a) = ${fmtNum(x)}, f(x) = ${fmtNum(y)}. Since a > 0 this is a minimum.`, '', 'application');
    }
    for (let i = 0; i < 32; i++) {
      const a = rng.int(1, 8), b = rng.int(1, 6);
      nm(g, 'Increasing functions', `For f(x) = x² − ${a}x + ${b}, find the smallest value of x for which f is increasing.`, a / 2, `f′(x) = 2x − ${a} ≥ 0 gives x ≥ ${fmtNum(a / 2)}.`, '', 'application');
    }
    for (let i = 0; i < 30; i++) {
      const a = rng.int(2, 5), k = rng.int(1, 4);
      nm(g, 'Chain rule', `Find d/dx of (${a}x + ${k})³ at x = 0.`, 3 * a * k * k, `d/dx = 3(${a}x + ${k})² × ${a}. At x = 0: 3×${k}²×${a} = ${3 * a * k * k}.`, '', 'application');
    }
    for (let i = 0; i < 30; i++) {
      const a = rng.int(1, 5);
      nm(g, 'Rates of change', `The radius of a circle grows at 1 cm/s. Find the rate of change of its area when r = ${a} cm.`, 2 * Math.PI * a, `A = πr², so dA/dt = 2πr (dr/dt) = 2π×${a}×1 ≈ ${fmtNum(2 * Math.PI * a)} cm²/s.`, 'cm²/s', 'application');
    }
    for (let i = 0; i < 30; i++) {
      const a = rng.int(1, 4), b = rng.int(1, 5);
      nm(g, 'Maxima and minima', `A function is x + ${a}/x for x > 0. Find the value of x at its minimum.`, Math.sqrt(a), `f′(x) = 1 − ${a}/x² = 0 gives x² = ${a}, so x = √${a} ≈ ${fmtNum(Math.sqrt(a))}.`, '', 'hots');
    }
    const diff: [string, string, string[]][] = [
      ['f(x) = |x| at x = 0', 'continuous but not differentiable', ['differentiable but not continuous', 'neither continuous nor differentiable', 'both continuous and differentiable']],
      ['f(x) = x|x| at x = 0', 'differentiable with f′(0) = 0', ['not continuous', 'continuous but not differentiable', 'f′(0) = 1']],
      ['f(x) = [x] (greatest integer) at x = 0', 'discontinuous', ['continuous and differentiable', 'continuous but not differentiable', 'differentiable with f′(0) = 0']],
      ['f(x) = x² at x = 1', 'continuous and differentiable', ['continuous but not differentiable', 'discontinuous', 'neither']],
    ];
    diff.forEach((r) => mm(g, 'Continuity and differentiability', `${r[0]} is:`, r[1], r[2], `Check left and right limits and derivatives. ${r[0]} is ${r[1]}.`, 'board'));
    for (let i = 0; i < 30; i++) {
      const a = rng.int(1, 5), p = rng.int(1, 3);
      nm(g, 'Approximation', `Use the differential to find the approximate change in x^${p} when x changes from ${a} to ${a + 0.01}.`, p * a ** (p - 1) * 0.01, `dy ≈ f′(${a}) dx = ${p}×${a}^${p - 1}×0.01 = ${fmtNum(p * a ** (p - 1) * 0.01)}.`, '', 'hots');
    }
  },

  'mth-5': (g, rng) => {
    for (let i = 0; i < 36; i++) {
      const n = rng.int(0, 3), a = rng.int(1, 3);
      nm(g, 'Definite integrals', `Evaluate ∫₀^${a} x^${n} dx.`, a ** (n + 1) / (n + 1), `∫₀^${a} x^${n} dx = [x^${n + 1}/${n + 1}]₀^${a} = ${a}^${n + 1}/${n + 1} = ${fmtNum(a ** (n + 1) / (n + 1))}.`, '', 'application');
    }
    for (let i = 0; i < 32; i++) {
      const a = rng.int(1, 5), b = rng.int(-4, 4);
      nm(g, 'Definite integrals', `Evaluate ∫₀^${a} (2x + ${b}) dx.`, a * a + b * a, `[x² + ${b}x]₀^${a} = ${a * a} + (${b}×${a}) = ${a * a + b * a}.`, '', 'application');
    }
    const fixed: [string, number, string][] = [
      ['∫₀^{π/2} sin x dx', 1, 'The integral is [−cos x]₀^{π/2} = 0 − (−1) = 1.'],
      ['∫₀^{π} sin x dx', 2, '[−cos x]₀^{π} = 1 − (−1) = 2.'],
      ['∫₀^{π/2} cos x dx', 1, '[sin x]₀^{π/2} = 1 − 0 = 1.'],
      ['∫₀^{π/2} sin²x dx', Math.PI / 4, 'sin²x = (1 − cos 2x)/2; the integral is π/4.'],
      ['∫₀^1 1/(1 + x²) dx', Math.PI / 4, '[tan⁻¹x]₀^1 = π/4.'],
      ['∫₀^1 1/√(1 − x²) dx', Math.PI / 2, '[sin⁻¹x]₀^1 = π/2.'],
      ['∫₁^e 1/x dx', 1, '[ln x]₁^e = ln e − ln 1 = 1.'],
      ['∫₁^2 1/x dx', Math.LN2, '[ln x]₁^2 = ln 2.'],
    ];
    fixed.forEach((r) => nm(g, 'Standard definite integrals', `Evaluate ${r[0]}.`, r[1], r[2], '', 'application'));
    for (let i = 0; i < 32; i++) {
      const a = rng.int(1, 4);
      nm(g, 'Area under a curve', `Find the area bounded by y = x², the x-axis and the lines x = 0 and x = ${a}.`, a ** 3 / 3, `Area = ∫₀^${a} x² dx = ${a}³/3 = ${fmtNum(a ** 3 / 3)} square units.`, 'square units', 'application');
    }
    for (let i = 0; i < 30; i++) {
      const a = rng.int(2, 5);
      nm(g, 'Average value', `Find the average value of f(x) = x² on [0, ${a}].`, a * a / 3, `Average = (1/${a})∫₀^${a} x² dx = (1/${a})×${a}³/3 = ${fmtNum(a * a / 3)}.`, '', 'hots');
      nm(g, 'Average value', `Find the average value of f(x) = x on [0, ${a}].`, a / 2, `Average = (1/${a})∫₀^${a} x dx = (1/${a})×${a}²/2 = ${fmtNum(a / 2)}.`, '', 'hots');
    }
    const anti: [string, string, string[]][] = [
      ['∫ x eˣ dx', 'x eˣ − eˣ + C', ['x eˣ + eˣ + C', 'eˣ(x + 1) + C', 'x²eˣ/2 + C']],
      ['∫ ln x dx', 'x ln x − x + C', ['x ln x + x + C', '1/x + C', 'x/ln x + C']],
      ['∫ x cos x dx', 'x sin x + cos x + C', ['x sin x − cos x + C', '−x cos x + sin x + C', 'x²cos x/2 + C']],
      ['∫ tan x dx', 'ln|sec x| + C', ['ln|cos x| + C', 'sec²x + C', '−ln|sec x| + C']],
      ['∫ 1/(x² − a²) dx', '(1/2a) ln|(x − a)/(x + a)| + C', ['(1/a) tan⁻¹(x/a) + C', '(1/2a) ln|(x + a)/(x − a)| + C', 'ln|x² − a²| + C']],
    ];
    anti.forEach((r) => mm(g, 'Indefinite integrals', `Evaluate ${r[0]}.`, r[1], r[2], `Standard integral: ${r[0]} = ${r[1]}.`, 'board'));
    for (let i = 0; i < 32; i++) {
      const n = rng.int(2, 5), k = rng.int(1, 3);
      nm(g, 'Definite integrals', `Evaluate ∫₀^${n} ${k}x² dx.`, k * n ** 3 / 3, `∫₀^${n} ${k}x² dx = ${k}×${n}³/3 = ${fmtNum(k * n ** 3 / 3)}.`, '', 'application');
      nm(g, 'Riemann sums', `For y = x² on [0, ${n}] with ${n} equal sub-intervals, find the left Riemann sum using the left endpoint of each interval.`, n * (n - 1) * (2 * n - 1) / (6 * n * n) * n, `Δx = 1; left sum = Σ f(k) for k = 0…${n - 1} = 0² + … + ${n - 1}² = ${n * (n - 1) * (2 * n - 1) / 6}.`, '', 'hots');
    }
    for (let i = 0; i < 30; i++) {
      const a = rng.int(2, 9);
      nm(g, 'Area between curves', `Find the area enclosed between y = x² and y = ${a}x from x = 0 to x = ${a}.`, a ** 3 / 6, `Area = ∫₀^${a} (${a}x − x²) dx = ${a}³/2 − ${a}³/3 = ${a}³/6 = ${fmtNum(a ** 3 / 6, 3)} square units.`, 'square units', 'hots');
      const k = rng.int(2, 9);
      nm(g, 'Definite integrals', `Evaluate ∫₀^${k} 3x² dx.`, k ** 3, `∫₀^${k} 3x² dx = [x³]₀^${k} = ${k ** 3}.`, '', 'application');
      nm(g, 'Definite integrals', `Evaluate ∫₀^${a} 1/(1 + x²) dx in radians (3 decimal places).`, Math.atan(a), `∫₀^${a} 1/(1 + x²) dx = [tan⁻¹x]₀^${a} = tan⁻¹${a} ≈ ${fmtNum(Math.atan(a), 3)} rad.`, 'rad', 'application');
      nm(g, 'Definite integrals', `Evaluate ∫₁^${a + 1} 1/x dx (3 decimal places).`, Math.log(a + 1), `[ln x]₁^${a + 1} = ln ${a + 1} − ln 1 ≈ ${fmtNum(Math.log(a + 1), 3)}.`, '', 'application');
      nm(g, 'Definite integrals', `Evaluate ∫₀^${a / 3} eˣ dx (3 decimal places).`, Math.exp(a / 3) - 1, `[eˣ]₀^${fmtNum(a / 3, 2)} = e^${fmtNum(a / 3, 2)} − 1 ≈ ${fmtNum(Math.exp(a / 3) - 1, 3)}.`, '', 'application');
    }
  },

  'mth-6': (g, rng) => {
    const order: [string, string, string, string[]][] = [
      ['dy/dx + (y/x) = x²', 'order 1, degree 1', '1', ['order 1, degree 2', 'order 2, degree 1', 'order 2, degree 2']],
      ['(d²y/dx²)³ + (dy/dx)² + y = 0', 'order 2, degree 3', '2', ['order 3, degree 2', 'order 2, degree 2', 'order 1, degree 3']],
      ['(d³y/dx³)² − (dy/dx) = 0', 'order 3, degree 2', '3', ['order 2, degree 3', 'order 3, degree 1', 'order 1, degree 2']],
      ['(dy/dx)⁴ + y = 0', 'order 1, degree 4', '1', ['order 4, degree 1', 'order 1, degree 1', 'order 4, degree 4']],
      ['(d²y/dx²)² + (d²y/dx²) + y = 0', 'order 2, degree 2', '2', ['order 2, degree 1', 'order 1, degree 2', 'order 4, degree 2']],
    ];
    order.forEach((r) => mm(g, 'Order and degree', `Find the order and degree of the differential equation ${r[0]}.`, r[1], r[3], `The highest derivative is derivative number ${r[2]}; after clearing radicals its power is the degree. So ${r[1]}.`, 'board'));
    for (let i = 0; i < 36; i++) {
      const k = rng.int(1, 4), c = rng.int(1, 5), x = rng.int(1, 3);
      nm(g, 'Variable separable', `Solve dy/dx = ${k}x with y(0) = ${c}. Find y at x = ${x}.`, (k * x * x) / 2 + c, `y = ${k}x²/2 + C. y(0) = ${c} gives C = ${c}. At x = ${x}: y = ${k}×${x}²/2 + ${c} = ${fmtNum((k * x * x) / 2 + c)}.`, '', 'application');
    }
    for (let i = 0; i < 32; i++) {
      const k = rng.int(2, 5);
      nm(g, 'Exponential growth', `Solve dy/dx = ${k}y with y(0) = 1. Find y at x = 1 (3 decimal places).`, Math.exp(k), `The solution is y = e^(${k}x). At x = 1, y = e^${k} ≈ ${fmtNum(Math.exp(k), 3)}.`, '', 'application');
    }
    for (let i = 0; i < 30; i++) {
      const a = rng.int(1, 4), b = rng.int(1, 4), x0 = rng.int(1, 3);
      nm(g, 'Particular solutions', `For dy/dx = ${2 * a}x with y(${x0}) = ${b}, find the constant of integration C in y = ${a}x² + C.`, b - a * x0 * x0, `y = ${a}x² + C. At x = ${x0}: ${b} = ${a * x0 * x0} + C, so C = ${b - a * x0 * x0}.`, '', 'application');
    }
    const ifs: [string, string, string[]][] = [
      ['dy/dx + y = x', 'eˣ', ['e⁻ˣ', 'x', 'e^(x²/2)']],
      ['dy/dx + (1/x)y = x²', 'x', ['1/x', 'x²', 'eˣ']],
      ['dy/dx + 2y = 4', 'e^(2x)', ['e^(−2x)', 'eˣ', '2x']],
      ['dy/dx + (2/x)y = x', 'x²', ['2x', '1/x²', 'e^(2x)']],
    ];
    ifs.forEach((r) => mm(g, 'Integrating factor', `The integrating factor of ${r[0]} is:`, r[1], r[2], `Integrating factor = e^(∫P dx) = ${r[1]}.`, 'board'));
    const gens: [string, string, string[]][] = [
      ['y = A cos x + B sin x', 'y″ + y = 0', ['y″ − y = 0', 'y′ + y = 0', 'y″ + y′ = 0']],
      ['y = Ax² + Bx', 'x²y″ − 2xy′ + 2y = 0', ['y″ − 2y′ + 2y = 0', 'xy′ − 2y = 0', 'y″ + 2y = 0']],
      ['y = Ae^(2x) + Be^(−2x)', 'y″ − 4y = 0', ['y″ + 4y = 0', 'y″ − 2y = 0', 'y′ − 4y = 0']],
      ['y = Cx', 'y′ = y/x', ['y′ = xy', 'y″ = 0 only', 'y′ = −y/x']],
    ];
    gens.forEach((r) => mm(g, 'Forming differential equations', `The differential equation of the family ${r[0]} is:`, r[1], r[2], `Eliminate the arbitrary constants from ${r[0]} to get ${r[1]}.`, 'hots'));
    for (let i = 0; i < 30; i++) {
      const a = rng.int(1, 5), b = rng.int(1, 4);
      nm(g, 'Separation of variables', `Solve dy/dx = ${a}x/y with y(0) = ${b}. Find y² at x = 1.`, a + b * b, `y dy = ${a}x dx gives y²/2 = ${a}x²/2 + C. y(0) = ${b} gives C = ${b * b}/2, so y² = ${a}x² + ${b * b}. At x = 1: ${a + b * b}.`, '', 'application');
    }
    for (let i = 0; i < 30; i++) {
      const k = rng.int(1, 4);
      nm(g, 'Homogeneous equations', `Solve dy/dx = y/x with y(1) = ${k}. Find y at x = 3.`, 3 * k, `The solution is y = Cx. y(1) = ${k} gives C = ${k}, so y(3) = ${3 * k}.`, '', 'application');
    }
    for (let i = 0; i < 30; i++) {
      const k = rng.int(2, 9), c = rng.int(1, 9), x = rng.int(1, 5);
      nm(g, 'Particular solutions', `Solve dy/dx = ${k} with y(0) = ${c}. Find y at x = ${x}.`, k * x + c, `y = ${k}x + C; y(0) = ${c} gives C = ${c}. At x = ${x}: y = ${k * x + c}.`, '', 'application');
      nm(g, 'Particular solutions', `Solve dy/dx = ${k}x² with y(0) = ${c}. Find y at x = ${x}.`, (k * x ** 3) / 3 + c, `y = ${k}x³/3 + C; C = ${c}. At x = ${x}: y = ${fmtNum((k * x ** 3) / 3 + c, 3)}.`, '', 'application');
      nm(g, 'Exponential decay', `Solve dy/dx = −${k}y with y(0) = ${c}. Find y at x = 1 (3 decimal places).`, c * Math.exp(-k), `y = ${c}e^(−${k}x). At x = 1: y ≈ ${fmtNum(c * Math.exp(-k), 3)}.`, '', 'application');
      const a = rng.int(2, 9);
      nm(g, 'Half-life from rate constant', `A first-order decay has rate constant k = ${0.1 * k} time⁻¹. Find its half-life (2 decimal places).`, Math.LN2 / (0.1 * k), `t½ = ln 2/k = 0.693/${fmtNum(0.1 * k, 2)} ≈ ${fmtNum(Math.LN2 / (0.1 * k), 2)}.`, 'time units', 'application');
      const b = rng.int(1, 9);
      nm(g, 'Variable separable', `Solve dy/dx = ${k}x/y with y(0) = ${b}. Find y² at x = 1.`, k + b * b, `y dy = ${k}x dx gives y² = ${k}x² + C. y(0) = ${b} gives C = ${b * b}, so y²(1) = ${k + b * b}.`, '', 'application');
    }
  },

  'mth-7': (g, rng) => {
    for (let i = 0; i < 36; i++) {
      const p = rng.int(1, 9) / 10, q = rng.int(1, 9) / 10;
      nm(g, 'Independent events', `A and B are independent with P(A) = ${p} and P(B) = ${q}. Find P(A ∩ B).`, p * q, `For independent events P(A ∩ B) = P(A)P(B) = ${p}×${q} = ${fmtNum(p * q, 3)}.`, '', 'application');
    }
    for (let i = 0; i < 32; i++) {
      const p = rng.int(1, 9) / 10, q = rng.int(1, 9) / 10, r = rng.int(1, 5) / 10;
      nm(g, 'Addition rule', `P(A) = ${p}, P(B) = ${q} and P(A ∩ B) = ${r}. Find P(A ∪ B).`, p + q - r, `P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${p} + ${q} − ${r} = ${fmtNum(p + q - r, 3)}.`, '', 'application');
    }
    for (let i = 0; i < 30; i++) {
      const n = rng.int(3, 5), p = rng.pick([0.2, 0.25, 0.3, 0.4]), k = rng.int(1, n - 1);
      const comb = (() => { let c = 1; for (let j = 1; j <= k; j++) c = (c * (n - k + j)) / j; return Math.round(c); })();
      const val = comb * p ** k * (1 - p) ** (n - k);
      nm(g, 'Binomial distribution', `A binomial variable has n = ${n} and p = ${p}. Find P(X = ${k}) (4 decimal places).`, val, `P(X = k) = C(n, k)p^k(1 − p)^(n − k) = ${comb}×${p}^${k}×${1 - p}^${n - k} ≈ ${fmtNum(val, 4)}.`, '', 'hots');
      nm(g, 'Binomial distribution', `A binomial variable has n = ${n} and p = ${p}. Find its mean.`, n * p, `Mean = np = ${n}×${p} = ${fmtNum(n * p, 3)}.`, '', 'application');
      nm(g, 'Binomial distribution', `A binomial variable has n = ${n} and p = ${p}. Find its variance.`, n * p * (1 - p), `Variance = np(1 − p) = ${n}×${p}×${1 - p} = ${fmtNum(n * p * (1 - p), 4)}.`, '', 'application');
    }
    for (let i = 0; i < 32; i++) {
      const p = rng.int(1, 5) / 10, n = rng.int(2, 4);
      nm(g, 'At least one success', `The probability that a shot hits a target is ${p}. Find the probability that at least one of ${n} independent shots hits.`, 1 - (1 - p) ** n, `P(at least one) = 1 − P(none) = 1 − (${1 - p})^${n} = 1 − ${fmtNum((1 - p) ** n, 4)} = ${fmtNum(1 - (1 - p) ** n, 4)}.`, '', 'hots');
    }
    const bayes: [string, number, string][] = [
      ['Two urns: urn A has 2 red and 3 white balls; urn B has 3 red and 2 white balls. One urn is chosen at random and a red ball is drawn. Find P(urn A | red).', 0.4, 'P(A|red) = [0.5×(2/5)] / [0.5×(2/5) + 0.5×(3/5)] = 2/5 = 0.4.'],
      ['Two urns: urn A has 2 red and 3 white balls; urn B has 3 red and 2 white balls. One urn is chosen at random and a white ball is drawn. Find P(urn A | white).', 0.6, 'P(A|white) = [0.5×(3/5)] / [0.5×(3/5) + 0.5×(2/5)] = 3/5 = 0.6.'],
      ['A factory has two machines. Machine X makes 60% of the items and 2% are defective. Machine Y makes 40% and 3% are defective. An item is found defective. Find P(it came from X).', 0.5, 'P(X|D) = (0.6×0.02)/(0.6×0.02 + 0.4×0.03) = 0.012/0.024 = 0.5.'],
      ['A factory has two machines. Machine X makes 60% of the items and 2% are defective. Machine Y makes 40% and 3% are defective. Find the overall probability of a defective item.', 0.024, 'P(D) = 0.6×0.02 + 0.4×0.03 = 0.012 + 0.012 = 0.024.'],
      ['A bag has 4 red and 6 black balls. Two balls are drawn without replacement. Find the probability that both are red.', 2 / 15, '(4/10)×(3/9) = 12/90 = 2/15 ≈ 0.1333.'],
      ['A die is rolled. Find the probability of getting a prime number.', 0.5, 'Prime outcomes are 2, 3, 5: 3/6 = 0.5.'],
    ];
    bayes.forEach((r) => nm(g, 'Bayes and conditional probability', r[0], r[1], r[2], '', 'hots'));
    for (let i = 0; i < 30; i++) {
      const p = rng.int(1, 5) / 10, q = rng.int(1, 9) / 10;
      nm(g, 'Conditional probability', `P(A) = ${p}, P(B) = ${q}, A ⊂ B. Find P(A | B).`, p / q, `P(A|B) = P(A ∩ B)/P(B) = P(A)/P(B) = ${p}/${q} = ${fmtNum(p / q, 4)}.`, '', 'hots');
    }
    const facts: [string, string, string[]][] = [
      ['For mutually exclusive events A and B', 'P(A ∩ B) = 0', ['P(A ∩ B) = P(A)P(B)', 'P(A ∪ B) = P(A) + P(B) + P(A ∩ B)', 'P(A | B) = 0']],
      ['For independent events A and B', 'P(A | B) = P(A)', ['P(A ∩ B) = 0', 'P(A ∪ B) = P(A) + P(B)', 'P(A | B) = P(B)']],
      ['For any two events A and B', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', ['P(A ∪ B) = P(A) + P(B)', 'P(A ∩ B) = P(A) + P(B)', 'P(A′) = P(A)']],
    ];
    facts.forEach((r) => mm(g, 'Probability rules', `${r[0]}:`, r[1], r[2], `Standard probability rule: ${r[1]}.`, 'foundation'));
  },

  'mth-8': (g, rng) => {
    for (let i = 0; i < 32; i++) {
      const a = [rng.int(-3, 4), rng.int(-3, 4), rng.int(-3, 4)];
      const b = [rng.int(-3, 4), rng.int(-3, 4), rng.int(-3, 4)];
      const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      nm(g, 'Dot product', `Find the dot product of a = ${a[0]}i + ${a[1]}j + ${a[2]}k and b = ${b[0]}i + ${b[1]}j + ${b[2]}k.`, dot, `a·b = ${a[0]}×${b[0]} + ${a[1]}×${b[1]} + ${a[2]}×${b[2]} = ${dot}.`, '', 'application');
      const cross = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      nm(g, 'Cross product', `Find the magnitude of a × b for a = ${a[0]}i + ${a[1]}j + ${a[2]}k and b = ${b[0]}i + ${b[1]}j + ${b[2]}k.`, Math.hypot(...cross), `a × b = ${cross[0]}i + ${cross[1]}j + ${cross[2]}k; magnitude = ${fmtNum(Math.hypot(...cross))}.`, '', 'application');
      const la = Math.hypot(...a), lb = Math.hypot(...b);
      if (la > 0 && lb > 0) {
        nm(g, 'Angle between vectors', `Find cos θ for a = ${a[0]}i + ${a[1]}j + ${a[2]}k and b = ${b[0]}i + ${b[1]}j + ${b[2]}k (4 decimal places).`, dot / (la * lb), `cos θ = a·b/(|a||b|) = ${dot}/(${fmtNum(la, 3)}×${fmtNum(lb, 3)}) = ${fmtNum(dot / (la * lb), 4)}.`, '', 'application');
      }
    }
    for (let i = 0; i < 30; i++) {
      const a = [rng.int(1, 5), rng.int(-4, 4), rng.int(-4, 4)];
      const b = [rng.int(-3, 4), rng.int(-3, 4), rng.int(-3, 4)];
      const lb = Math.hypot(...b);
      if (lb === 0) continue;
      const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      nm(g, 'Projection', `Find the projection of a = ${a[0]}i + ${a[1]}j + ${a[2]}k on b = ${b[0]}i + ${b[1]}j + ${b[2]}k.`, dot / lb, `Projection = (a·b)/|b| = ${dot}/${fmtNum(lb, 3)} = ${fmtNum(dot / lb)}.`, '', 'hots');
      const c = [2, 1, 3];
      const bc = [b[1] * c[2] - b[2] * c[1], b[2] * c[0] - b[0] * c[2], b[0] * c[1] - b[1] * c[0]];
      const triple = a[0] * bc[0] + a[1] * bc[1] + a[2] * bc[2];
      nm(g, 'Scalar triple product', `For a = ${a[0]}i + ${a[1]}j + ${a[2]}k, b = ${b[0]}i + ${b[1]}j + ${b[2]}k and c = 2i + j + 3k, find a·(b × c).`, triple, `b × c = ${bc[0]}i + ${bc[1]}j + ${bc[2]}k. a·(b × c) = ${a[0]}×${bc[0]} + ${a[1]}×${bc[1]} + ${a[2]}×${bc[2]} = ${triple}.`, '', 'hots');
    }
    for (let i = 0; i < 32; i++) {
      const x1 = rng.int(-3, 3), y1 = rng.int(-3, 3), z1 = rng.int(-3, 3), x2 = rng.int(-3, 3), y2 = rng.int(-3, 3), z2 = rng.int(-3, 3);
      nm(g, 'Vector between points', `Find the magnitude of the vector joining A(${x1}, ${y1}, ${z1}) and B(${x2}, ${y2}, ${z2}).`, Math.hypot(x2 - x1, y2 - y1, z2 - z1), `|AB| = √((${x2 - x1})² + (${y2 - y1})² + (${z2 - z1})²) = ${fmtNum(Math.hypot(x2 - x1, y2 - y1, z2 - z1))}.`, '', 'application');
      nm(g, 'Unit vectors', `Find the x-component of the unit vector along ${x2 - x1}i + ${y2 - y1}j + ${z2 - z1}k (4 decimal places).`, (x2 - x1) / Math.hypot(x2 - x1, y2 - y1, z2 - z1), `Divide the x-component by the magnitude ${fmtNum(Math.hypot(x2 - x1, y2 - y1, z2 - z1))} to get ${fmtNum((x2 - x1) / Math.hypot(x2 - x1, y2 - y1, z2 - z1), 4)}.`, '', 'application');
    }
    for (let i = 0; i < 32; i++) {
      const a = [rng.int(-3, 4), rng.int(-3, 4), rng.int(-3, 4)];
      const b = [rng.int(-3, 4), rng.int(-3, 4), rng.int(-3, 4)];
      const cross = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      nm(g, 'Area of a triangle', `Find the area of the triangle whose adjacent sides are a = ${a[0]}i + ${a[1]}j + ${a[2]}k and b = ${b[0]}i + ${b[1]}j + ${b[2]}k.`, Math.hypot(...cross) / 2, `Area = ½|a × b| = ½×${fmtNum(Math.hypot(...cross))} = ${fmtNum(Math.hypot(...cross) / 2)} square units.`, 'square units', 'application');
    }
    const lines: [string, string, string[]][] = [
      ['A line passes through (2, 3, 4) with direction vector i + 2j + 3k', '(x − 2)/1 = (y − 3)/2 = (z − 4)/3', ['(x + 2)/1 = (y + 3)/2 = (z + 4)/3', '(x − 2)/3 = (y − 3)/2 = (z − 4)/1', 'x/1 = y/2 = z/3']],
      ['A plane has equation 2x − 3y + 4z = 12', 'normal vector 2i − 3j + 4k', ['normal vector 12i', 'normal vector −3i + 4j + 2k', 'normal vector 2i + 3j + 4k']],
      ['Two vectors a and b are perpendicular', 'a·b = 0', ['a × b = 0', 'a·b = |a||b|', 'a = b']],
      ['Two nonzero vectors a and b are parallel', 'a × b = 0', ['a·b = 0', 'a·b = |a||b|', 'a + b = 0']],
    ];
    lines.forEach((r) => mm(g, '3D geometry', `If ${r[0]}, then:`, r[1], r[2], `Standard 3D geometry fact: ${r[1]}.`, 'board'));
  },

  'mth-9': (g, rng) => {
    const datasets: { xs: number[]; ys: number[] }[] = [
      { xs: [1, 2, 3, 4, 5], ys: [2, 4, 5, 4, 5] },
      { xs: [1, 2, 3, 4, 5], ys: [3, 5, 7, 9, 11] },
      { xs: [2, 3, 4, 5, 6], ys: [5, 7, 9, 8, 11] },
      { xs: [1, 2, 3, 4], ys: [2, 3, 5, 4] },
    ];
    const mean = (a: number[]) => a.reduce((s, v) => s + v, 0) / a.length;
    datasets.forEach((d, di) => {
      const n = d.xs.length;
      const mx = mean(d.xs), my = mean(d.ys);
      let sxy = 0, sxx = 0, syy = 0;
      for (let i = 0; i < n; i++) {
        sxy += (d.xs[i] - mx) * (d.ys[i] - my);
        sxx += (d.xs[i] - mx) ** 2;
        syy += (d.ys[i] - my) ** 2;
      }
      const b = sxy / sxx;
      const a = my - b * mx;
      const r = sxy / Math.sqrt(sxx * syy);
      nm(g, 'Linear regression', `For the data x = ${d.xs.join(', ')} and y = ${d.ys.join(', ')}, find the regression coefficient b in y = a + bx (4 decimal places).`, b, `x̄ = ${fmtNum(mx)}, ȳ = ${fmtNum(my)}. b = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)² = ${fmtNum(sxy, 3)}/${fmtNum(sxx, 3)} = ${fmtNum(b, 4)}.`, '', 'hots');
      nm(g, 'Linear regression', `For the data x = ${d.xs.join(', ')} and y = ${d.ys.join(', ')}, find the intercept a in y = a + bx (4 decimal places).`, a, `a = ȳ − bx̄ = ${fmtNum(my)} − ${fmtNum(b, 4)}×${fmtNum(mx)} = ${fmtNum(a, 4)}.`, '', 'hots');
      nm(g, 'Correlation', `For the data x = ${d.xs.join(', ')} and y = ${d.ys.join(', ')}, find the correlation coefficient r (4 decimal places).`, r, `r = Σ(x − x̄)(y − ȳ)/√(Σ(x − x̄)² Σ(y − ȳ)²) = ${fmtNum(sxy, 3)}/√(${fmtNum(sxx, 3)}×${fmtNum(syy, 3)}) = ${fmtNum(r, 4)}.`, '', 'hots');
      nm(g, 'Linear regression', `For the regression line y = a + bx, predict y when x = ${di + 3} using a = ${fmtNum(a, 3)} and b = ${fmtNum(b, 3)}.`, a + b * (di + 3), `y = ${fmtNum(a, 3)} + ${fmtNum(b, 3)}×${di + 3} = ${fmtNum(a + b * (di + 3))}.`, '', 'application');
    });
    for (let i = 0; i < 36; i++) {
      const a = rng.int(2, 6), b = rng.int(1, 8), c = rng.int(1, 5), x = rng.int(2, 8);
      nm(g, 'Marginal cost', `The cost function is C(x) = ${a}x² + ${b}x + ${c}. Find the marginal cost at x = ${x}.`, 2 * a * x + b, `Marginal cost = C′(x) = ${2 * a}x + ${b}. At x = ${x}: ${2 * a * x + b}.`, '', 'application');
      nm(g, 'Revenue and profit', `The revenue function is R(x) = ${a}x² − ${b}x. Find the value of x at which revenue is minimum.`, b / (2 * a), `R′(x) = ${2 * a}x − ${b} = 0 gives x = ${fmtNum(b / (2 * a))}.`, '', 'application');
    }
    for (let i = 0; i < 32; i++) {
      const k = rng.int(1, 5);
      nm(g, 'Related rates', `The volume of a sphere is V = (4/3)πr³. If dr/dt = 1 cm/s, find dV/dt when r = ${k} cm.`, 4 * Math.PI * k * k, `dV/dt = 4πr²(dr/dt) = 4π×${k * k} ≈ ${fmtNum(4 * Math.PI * k * k)} cm³/s.`, 'cm³/s', 'application');
      nm(g, 'Related rates', `The volume of a cube is V = s³. If ds/dt = 2 cm/s, find dV/dt when s = ${k} cm.`, 3 * k * k * 2, `dV/dt = 3s²(ds/dt) = 3×${k * k}×2 = ${6 * k * k} cm³/s.`, 'cm³/s', 'application');
    }
    const lpp: [string, string, string[]][] = [
      ['Maximise Z = 3x + 2y subject to x + y ≤ 4, x ≥ 0, y ≥ 0', 'maximum is 12 at (4, 0)', ['maximum is 8 at (0, 4)', 'maximum is 10 at (2, 2)', 'no maximum']],
      ['Maximise Z = 5x + 4y subject to x + y ≤ 5, x ≥ 0, y ≥ 0', 'maximum is 25 at (5, 0)', ['maximum is 20 at (0, 5)', 'maximum is 22.5 at (2.5, 2.5)', 'maximum is 15 at (3, 0)']],
      ['Minimise Z = x + y subject to x + 2y ≥ 4, x ≥ 0, y ≥ 0', 'minimum is 2 at (4, 0)', ['minimum is 2 at (0, 2)', 'minimum is 2 at (2, 1)', 'minimum is 0 at (0, 0)']],
      ['The feasible region of a linear programming problem is', 'a convex polygon', ['always unbounded', 'a circle', 'any quadrilateral']],
    ];
    lpp.forEach((r) => mm(g, 'Linear programming', `${r[0]}. Then the ${r[1]}.`, r[1], r[2], `Check every corner of the feasible region. ${r[1]}.`, 'hots'));
    for (let i = 0; i < 30; i++) {
      const a = rng.int(1, 4), x = rng.int(1, 5);
      nm(g, 'Tangent and normal', `Find the slope of the tangent to y = x³ at x = ${x}.`, 3 * x * x, `dy/dx = 3x² = 3×${x}² = ${3 * x * x}.`, '', 'application');
      nm(g, 'Tangent and normal', `Find the slope of the normal to y = x² at x = ${x}.`, -1 / (2 * x), `dy/dx = 2x = ${2 * x}; the normal slope is −1/(2x) = ${fmtNum(-1 / (2 * x), 4)}.`, '', 'application');
      void a;
    }
    for (let i = 0; i < 30; i++) {
      const p = rng.int(2, 9), a = rng.int(1, 6);
      nm(g, 'Revenue maximisation', `The revenue function is R(x) = ${p}x − ${a}x². Find the value of x at which revenue is maximum.`, p / (2 * a), `R′(x) = ${p} − ${2 * a}x = 0 gives x = ${fmtNum(p / (2 * a), 4)}.`, '', 'application');
      nm(g, 'Profit maximisation', `The profit function is P(x) = −${a}x² + ${p}x − ${a}. Find the value of x at which profit is maximum.`, p / (2 * a), `P′(x) = −${2 * a}x + ${p} = 0 gives x = ${fmtNum(p / (2 * a), 4)}.`, '', 'application');
      nm(g, 'Related rates', `The area of a square is A = s². If ds/dt = ${a} cm/s, find dA/dt when s = ${p} cm.`, 2 * p * a, `dA/dt = 2s(ds/dt) = 2×${p}×${a} = ${2 * p * a} cm²/s.`, 'cm²/s', 'application');
      nm(g, 'Rate of change', `The volume of a cubical tank is V = x³. Find dV/dx at x = ${p} m.`, 3 * p * p, `dV/dx = 3x² = 3×${p}² = ${3 * p * p} m³/m.`, 'm³/m', 'application');
    }
  },
};
