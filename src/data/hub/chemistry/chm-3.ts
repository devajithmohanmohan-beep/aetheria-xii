import type { HubChapter } from '../types';

export const CHM_3: HubChapter = {
  id: 'chm-3',
  subject: 'chemistry',
  order: 3,
  branch: 'Physical',
  title: 'Chemical Kinetics',
  tagline: 'Rate laws, zero and first order, half-life, and the Arrhenius equation.',
  notes: [
    {
      heading: 'Rate of reaction and order of reaction',
      points: [
        'Rate of reaction = change in concentration of a reactant or product per unit time. Units: mol L⁻¹ s⁻¹. Rate always positive.',
        'Average rate is taken over a time interval; instantaneous rate is the slope of the concentration–time graph at a given instant (use −d[R]/dt for reactants).',
        'Rate law: rate = k[A]^x[B]^y. The powers x and y are found by experiment, not from the balanced equation. Order of reaction = x + y; it can be zero, fractional or negative.',
        'Molecularity is the number of species that collide in an elementary step. It is always a whole number and applies only to elementary reactions.',
        'Units of k: (mol L⁻¹)^(1−n) s⁻¹ for order n. Zero order: mol L⁻¹ s⁻¹. First order: s⁻¹. Second order: L mol⁻¹ s⁻¹.',
      ],
    },
    {
      heading: 'Zero-order and first-order integrated rate laws',
      points: [
        'Zero order: rate = k. Integrated form: [A] = [A]₀ − kt. A plot of [A] against t is a straight line with slope −k. Half-life t½ = [A]₀ / (2k), so it depends on the initial concentration.',
        'First order: rate = k[A]. Integrated form: ln([A]₀/[A]) = kt, or k = (2.303/t) log([A]₀/[A]). A plot of log[A] against t is a straight line with slope −k/2.303.',
        'For first order, t½ = 0.693 / k. It does not depend on the initial concentration. After n half-lives, amount left = [A]₀ / 2ⁿ.',
        'A general relation: t½ ∝ 1/[A]₀^(n−1). Half-life is constant when n = 1 and doubles when the initial concentration doubles (-) only for zero order.',
      ],
    },
    {
      heading: 'Pseudo first order and experimental methods',
      points: [
        'A second-order reaction can behave as first order when one reactant is in large excess. Example: acid hydrolysis of ethyl acetate with water in excess, rate = k′[ester].',
        'Inversion of cane sugar is another pseudo first-order reaction: rate = k′[sucrose], because water is in excess.',
        'Order is found by the integrated rate method (test which plot is linear), the half-life method, or the initial rate (differential) method.',
        'Radioactive decay and many decomposition reactions follow first-order kinetics.',
      ],
    },
    {
      heading: 'Arrhenius equation and collision theory',
      points: [
        'Arrhenius equation: k = A e^(−Ea/RT), where A is the frequency factor and Ea is the activation energy in J mol⁻¹.',
        'Two-temperature form: log(k₂/k₁) = Ea / (2.303 R) × (1/T₁ − 1/T₂). R = 8.314 J K⁻¹ mol⁻¹. Use Kelvin, never Celsius.',
        'On a log k versus 1/T plot, the slope is −Ea / (2.303 R) and the intercept is log A.',
        'Collision theory: only collisions with energy ≥ threshold energy and correct orientation are effective. A catalyst lowers Ea and speeds up both forward and backward reactions equally; it does not change ΔH or the equilibrium constant.',
        'A 10 °C rise in temperature roughly doubles the rate for many reactions near room temperature, because the fraction of molecules with energy ≥ Ea rises sharply.',
      ],
    },
  ],
  callouts: [
    { kind: 'equation', title: 'First-order kinetics', lines: ['k = (2.303 / t) log([A]₀ / [A])', 't½ = 0.693 / k'] },
    { kind: 'equation', title: 'Arrhenius equation', lines: ['k = A e^(−Ea/RT)', 'log(k₂/k₁) = Ea/(2.303R) × (1/T₁ − 1/T₂)'] },
    { kind: 'note', title: 'Units of k reveal the order', lines: ['s⁻¹ means first order. mol L⁻¹ s⁻¹ means zero order. L mol⁻¹ s⁻¹ means second order. Use the unit to check your answer.'] },
    { kind: 'safety', title: 'Lab safety for kinetics experiments', lines: ['Iodine solutions stain skin and clothes; wear gloves and goggles.', 'Hot water baths cause burns; use tongs and keep the bath below boiling.', 'Do not mouth-pipette potassium iodate or sodium thiosulfate solutions.'] },
  ],
  glossary: [
    { term: 'Order of reaction', meaning: 'Sum of the powers of concentration terms in the experimental rate law.' },
    { term: 'Half-life', meaning: 'Time for the concentration of a reactant to fall to half of its initial value.' },
    { term: 'Activation energy', meaning: 'Minimum extra energy needed by colliding molecules to form products.' },
    { term: 'Pseudo first order', meaning: 'A higher-order reaction that behaves as first order because one reactant is in large excess.' },
  ],
  examTraps: [
    'Order is experimental. Do not add the coefficients of the balanced equation to get the order.',
    'Use Kelvin in the Arrhenius equation. A common error is putting 25 instead of 298.',
    'For zero order, t½ depends on [A]₀. For first order, it does not. Read the question before choosing the formula.',
  ],
  lab: {
    title: 'Virtual lab: iodine clock reaction — effect of concentration and temperature on rate',
    objective: 'Measure the time for a fixed amount of iodine to be released and study how concentration and temperature change the rate.',
    apparatus: ['Test tubes and a test-tube rack', 'Stopwatch', 'Measuring cylinders (10 mL)', 'Potassium iodate solution (0.02 M)', 'Sodium bisulfite solution with starch indicator', 'Water bath at 30 °C, 40 °C and 50 °C', 'Thermometer'],
    procedure: [
      'Mix 10 mL of potassium iodate solution with 10 mL of the bisulfite–starch mixture and start the stopwatch at once. Stop when the blue-black colour appears.',
      'Repeat with 5 mL of potassium iodate made up to 10 mL with distilled water. Record the time again.',
      'Warm both solutions to 40 °C in a water bath, mix at that temperature, and record the time.',
      'Repeat at 50 °C. Keep the concentrations the same as the first run.',
      'Tabulate time against concentration and temperature, then calculate relative rate = 1/time.',
    ],
    observations: [
      { label: '10 mL iodate, 25 °C: time for blue-black colour', expected: 'about 45 s' },
      { label: '5 mL iodate, 25 °C: time', expected: 'about 90 s (rate halves)' },
      { label: '10 mL iodate, 40 °C: time', expected: 'about 20 s' },
      { label: '10 mL iodate, 50 °C: time', expected: 'about 9 s' },
      { label: 'Colour at the end point', expected: 'Colourless to intense blue-black' },
    ],
    formulas: [
      { label: 'Relative rate', expr: 'rate ∝ 1 / t' },
      { label: 'Rate ratio', expr: 'rate₂ / rate₁ = t₁ / t₂' },
      { label: 'Temperature coefficient', expr: 'rate at (T + 10 °C) / rate at T ≈ 2' },
    ],
    errorSources: ['Late mixing or late start of the stopwatch', 'Temperature falls while solutions stand in air', 'Bisulfite solution oxidises on standing and loses strength', 'Uneven drop of the final few millilitres'],
    safety: ['Iodine and iodate solutions are irritants. Wear goggles and gloves.', 'Handle hot water baths with care and keep them on a stable bench.', 'Wash all glassware after the experiment to remove iodine stains.'],
    viva: [
      { q: 'Why does the colour appear suddenly and not slowly?', a: 'Bisulfite uses up the iodine as it forms and keeps the solution colourless. Only when bisulfite is used up does free iodine react with starch to give the blue-black colour.' },
      { q: 'What is the order with respect to iodate?', a: 'When the iodate concentration is halved, the time doubles, so the rate halves. The reaction is first order with respect to iodate.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'chm3-m1', topic: 'Units of k', question: 'The rate constant of a reaction has units mol L⁻¹ s⁻¹. The order of the reaction is:', options: ['Zero', 'First', 'Second', 'Fractional'], answer: 0, explanation: 'For order n, units of k are (mol L⁻¹)^(1−n) s⁻¹. For n = 0 this gives (mol L⁻¹)¹ s⁻¹ = mol L⁻¹ s⁻¹. So the reaction is zero order.' },
      { id: 'chm3-m2', topic: 'First-order half-life', question: 'A first-order reaction has k = 0.0693 s⁻¹. Its half-life is:', options: ['0.10 s', '10 s', '100 s', '0.693 s'], answer: 1, explanation: 't½ = 0.693 / k = 0.693 / 0.0693 = 10 s. First-order half-life does not depend on concentration.' },
      { id: 'chm3-m3', topic: 'Arrhenius equation', question: 'How does a positive catalyst change a reaction?', options: ['Raises activation energy and lowers rate', 'Lowers activation energy without changing ΔH', 'Changes ΔH and equilibrium constant', 'Lowers activation energy only at high temperature'], answer: 1, explanation: 'A catalyst provides an alternative path with lower Ea. Forward and backward rates rise equally, so ΔH and K stay the same.' },
      { id: 'chm3-m4', topic: 'Order of reaction', question: 'For the reaction 2A + B → products, the rate law is rate = k[A]²[B]. The overall order is:', options: ['2', '3', '4', '1'], answer: 1, explanation: 'Overall order is the sum of the powers in the experimental rate law: 2 + 1 = 3.' },
    ],
    drills: [
      { id: 'chm3-d1', topic: 'First-order numerical', kind: 'numerical', question: 'A first-order reaction is 75% complete in 60 minutes. Find k and the half-life.', answer: 't½ = 30 min and k = 0.0231 min⁻¹', working: '75% complete means 25% is left, so [A]/[A]₀ = 1/4. That is two half-lives, so t½ = 60/2 = 30 min. k = 0.693/30 = 0.0231 min⁻¹.' },
      { id: 'chm3-d2', topic: 'Arrhenius numerical', kind: 'numerical', question: 'The rate constant doubles when the temperature rises from 300 K to 310 K. Find Ea. (R = 8.314 J K⁻¹ mol⁻¹)', answer: 'about 53.6 kJ mol⁻¹', working: 'log(k₂/k₁) = log 2 = 0.3010. 0.3010 = Ea/(2.303 × 8.314) × (1/300 − 1/310) = Ea/19.147 × 1.0753×10⁻⁴. Ea = 0.3010 × 19.147 / 1.0753×10⁻⁴ = 53,600 J mol⁻¹ ≈ 53.6 kJ mol⁻¹.' },
      { id: 'chm3-d3', topic: 'Order of reactions', kind: 'short', question: 'The acid hydrolysis of ethyl acetate is a second-order reaction, yet it obeys first-order kinetics. Explain.', answer: 'Water is present in large excess, so its concentration hardly changes during the reaction. The rate depends only on the ester concentration, so the reaction is pseudo first order.' },
    ],
  },
  video: {
    lessonId: 'vid-chem-3',
    hook: 'A reaction that is 50% done in ten minutes is not 100% done in twenty. Half-life tells you exactly how much is left.',
    points: ['Rate law and order', 'Zero and first-order integrated equations', 'Half-life and pseudo first order', 'Arrhenius numericals'],
  },
};
