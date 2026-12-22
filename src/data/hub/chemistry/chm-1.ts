import type { HubChapter } from '../types';

export const CHM_1: HubChapter = {
  id: 'chm-1',
  subject: 'chemistry',
  order: 1,
  branch: 'Physical',
  title: 'Solutions',
  tagline: 'Concentration terms, Raoult’s law, azeotropes and colligative properties.',
  notes: [
    {
      heading: 'Concentration terms and when to use them',
      points: [
        'Molarity (M) = moles of solute per litre of solution. It changes with temperature because the volume of a solution expands on heating.',
        'Molality (m) = moles of solute per kg of solvent. It does not depend on temperature, so every colligative formula uses molality.',
        'Mole fraction is the ratio of moles of one component to the total moles. In a binary solution, xₐ + x_b = 1.',
        'For very dilute solutions, concentration is often written in ppm = (mass of solute / mass of solution) × 10⁶.',
      ],
    },
    {
      heading: 'Raoult’s law and ideal solutions',
      points: [
        'Raoult’s law: the partial vapour pressure of each volatile component is p = p° × x, where p° is the vapour pressure of the pure liquid.',
        'Total pressure of a binary solution: p_total = pₐ° xₐ + p_b° x_b. The relative lowering of vapour pressure equals the mole fraction of the solute: (p° − p) / p° = x_solute.',
        'An ideal solution obeys Raoult’s law at every concentration, with ΔH_mix = 0 and ΔV_mix = 0. Examples: n-hexane + n-heptane, benzene + toluene.',
        'In a real solution, forces between unlike molecules differ from forces between like molecules, so the vapour pressure deviates from the ideal value.',
      ],
    },
    {
      heading: 'Positive and negative deviations, azeotropes',
      points: [
        'Positive deviation: A–B attractions are weaker than A–A and B–B attractions, so vapour pressure is higher than predicted and ΔH_mix > 0. Example: ethanol + acetone.',
        'Negative deviation: A–B attractions are stronger (often due to hydrogen bonding), so vapour pressure is lower than predicted and ΔH_mix < 0. Example: chloroform + acetone.',
        'An azeotrope is a mixture that boils at a constant temperature with the same composition in liquid and vapour. Positive deviation gives a minimum-boiling azeotrope; negative deviation gives a maximum-boiling azeotrope.',
        'Azeotropes cannot be separated by simple distillation, because the vapour has the same composition as the liquid.',
      ],
    },
    {
      heading: 'Colligative properties and van’t Hoff factor',
      points: [
        'Colligative properties depend only on the number of solute particles, not on their nature: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point, and osmotic pressure.',
        'ΔT_b = i · K_b · m and ΔT_f = i · K_f · m. For water, K_b = 0.52 K kg mol⁻¹ and K_f = 1.86 K kg mol⁻¹.',
        'Osmotic pressure π = i · C · R · T, with C in mol L⁻¹ and R = 0.0821 L atm K⁻¹ mol⁻¹. Solutions with equal osmotic pressure at the same temperature are isotonic.',
        'van’t Hoff factor i = normal molar mass / observed molar mass. For dissociation i > 1 (KCl ≈ 2, K₂SO₄ ≈ 3); for association i < 1 (benzoic acid in benzene dimerises, i ≈ 0.5).',
      ],
    },
  ],
  callouts: [
    { kind: 'equation', title: 'Raoult’s law', lines: ['p_total = pₐ° xₐ + p_b° x_b', '(p° − p) / p° = x_solute  (for a non-volatile solute)'] },
    { kind: 'equation', title: 'Colligative formulas', lines: ['ΔT_b = i · K_b · m', 'ΔT_f = i · K_f · m', 'π = i · C · R · T'] },
    { kind: 'note', title: 'Why the van’t Hoff factor matters', lines: ['One mole of NaCl gives two moles of particles in water, so i ≈ 2. Its observed molar mass is about half the formula mass. Skip i and every numerical loses a mark.'] },
    { kind: 'safety', title: 'Lab safety for solution experiments', lines: ['Wear goggles and nitrile gloves when handling phenol, benzene or concentrated acids.', 'Never pipette by mouth. Add acid to water, not water to acid.', 'Keep the freezing bath well stirred and do not overfill the freezing tube.'] },
  ],
  glossary: [
    { term: 'Molality', meaning: 'Moles of solute per kilogram of solvent; temperature independent.' },
    { term: 'Azeotrope', meaning: 'A constant-boiling mixture whose liquid and vapour have the same composition.' },
    { term: 'Osmosis', meaning: 'Net flow of solvent through a semi-permeable membrane from lower to higher solute concentration.' },
    { term: 'Isotonic solutions', meaning: 'Two solutions with the same osmotic pressure at the same temperature.' },
  ],
  examTraps: [
    'Do not put molarity into ΔT_f or π formulas. Convert to molality or mol L⁻¹ correctly and keep the units.',
    'For electrolytes, multiply by i before you compute ΔT. For weak electrolytes, calculate i from the degree of dissociation.',
    'A positive deviation means weaker A–B forces; do not write “stronger” in the explanation.',
  ],
  lab: {
    title: 'Virtual lab: freezing-point depression of aqueous glucose',
    objective: 'Find the freezing point depression of a dilute glucose solution and use it to calculate the molar mass of glucose.',
    apparatus: ['Beckmann thermometer (±0.01 °C)', 'Freezing tube with side arm', 'Stirrer (glass loop)', 'Ice–salt cooling bath at about −8 °C', 'Analytical balance', 'Pipette (25 mL) and beaker'],
    procedure: [
      'Weigh 1.80 g of anhydrous glucose and dissolve it in 50.0 g of distilled water in the freezing tube.',
      'Set up the cooling bath with ice and common salt. Cool the tube while stirring slowly in a circular motion.',
      'Record the temperature when the first crystals appear and the temperature stays steady for 30 seconds. This is the freezing point of the solution.',
      'Repeat with pure water (50.0 g) to record the freezing point of the solvent, T_f°.',
      'Calculate ΔT_f = T_f° − T_f and then the molar mass from K_f = 1.86 K kg mol⁻¹.',
    ],
    observations: [
      { label: 'Mass of glucose, w₂', expected: '1.80 g' },
      { label: 'Mass of water, w₁', expected: '50.0 g = 0.050 kg' },
      { label: 'Freezing point of pure water, T_f°', expected: '0.00 °C' },
      { label: 'Freezing point of solution, T_f', expected: 'about −0.37 °C' },
      { label: 'Depression, ΔT_f', expected: '0.37 K' },
    ],
    formulas: [
      { label: 'Depression', expr: 'ΔT_f = K_f · m' },
      { label: 'Molality', expr: 'm = w₂ × 1000 / (M₂ × w₁)' },
      { label: 'Molar mass', expr: 'M₂ = K_f × w₂ × 1000 / (ΔT_f × w₁)' },
    ],
    errorSources: ['Supercooling before crystallisation starts', 'Incomplete stirring causes an uneven temperature', 'Weighing error in glucose mass', 'Water absorbing moisture from the air'],
    safety: ['Goggles and lab coat are required.', 'Keep the ice–salt bath in a tray to catch spills.', 'Do not push the thermometer against the tube wall.'],
    viva: [
      { q: 'Why is the freezing point of the solution lower than that of water?', a: 'Solute particles occupy surface sites and lower the vapour pressure. The solution must cool further before its vapour pressure equals that of solid ice.' },
      { q: 'Why is molality used in this formula instead of molarity?', a: 'Molality uses masses, which do not change with temperature; volume and molarity do change.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'chm1-m1', topic: 'Concentration terms', question: 'Which concentration term does NOT change with temperature?', options: ['Molarity', 'Molality', 'Normality', 'Formality'], answer: 1, explanation: 'Molality uses mass of solvent, and mass does not change with temperature. Molarity uses volume, which changes.' },
      { id: 'chm1-m2', topic: 'Deviations', question: 'A solution of ethanol and acetone shows positive deviation from Raoult’s law. This means:', options: ['A–B interactions are stronger than A–A and B–B', 'A–B interactions are weaker than A–A and B–B', 'ΔH_mix is zero', 'It forms a maximum-boiling azeotrope'], answer: 1, explanation: 'Positive deviation appears when unlike molecules attract each other less than like molecules do. Vapour pressure rises above the ideal value.' },
      { id: 'chm1-m3', topic: 'van’t Hoff factor', question: 'For benzoic acid dissolved in benzene, the van’t Hoff factor i is about:', options: ['2.0', '1.0', '0.5', '3.0'], answer: 2, explanation: 'Benzoic acid dimerises in benzene through hydrogen bonding. Two molecules act as one particle, so i ≈ 1/2 = 0.5.' },
      { id: 'chm1-m4', topic: 'Colligative properties', question: 'Which pair of solutions is isotonic at the same temperature?', options: ['0.1 M glucose and 0.1 M NaCl', '0.1 M glucose and 0.05 M NaCl', '0.1 M urea and 0.2 M glucose', '0.2 M KCl and 0.1 M KCl'], answer: 1, explanation: 'NaCl gives i ≈ 2 particles, so 0.05 M NaCl gives about 0.1 M particles, equal to 0.1 M glucose.' },
    ],
    drills: [
      { id: 'chm1-d1', topic: 'Freezing point depression', kind: 'numerical', question: '1.80 g of glucose (M = 180 g mol⁻¹) is dissolved in 100 g of water. Find ΔT_f. (K_f = 1.86 K kg mol⁻¹)', answer: '0.186 K (freezing point −0.186 °C)', working: 'Moles = 1.80/180 = 0.010 mol. Molality = 0.010/0.100 = 0.10 m. ΔT_f = 1.86 × 0.10 = 0.186 K.' },
      { id: 'chm1-d2', topic: 'Osmotic pressure', kind: 'numerical', question: 'Calculate the osmotic pressure of 0.10 M glucose solution at 300 K. (R = 0.0821 L atm K⁻¹ mol⁻¹)', answer: '2.46 atm', working: 'π = iCRT = 1 × 0.10 × 0.0821 × 300 = 2.463 atm.' },
      { id: 'chm1-d3', topic: 'Azeotropes', kind: 'short', question: 'Why can a 95.4% ethanol–water mixture not be made pure by simple distillation?', answer: 'It is a minimum-boiling azeotrope. At 95.4% ethanol the vapour has the same composition as the liquid, so distillation does not separate it further. Methods such as fractional distillation with a drying agent or azeotropic distillation are needed.' },
    ],
  },
  video: {
    hook: 'A pinch of salt on icy roads melts the ice. That single fact is a colligative property, and it is worth easy marks in ISC Chemistry.',
    points: ['Concentration terms and unit care', 'Raoult’s law and deviations', 'Azeotropes', 'van’t Hoff factor and colligative numericals'],
  },
};
