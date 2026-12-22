import type { HubChapter } from '../types';

export const CHM_2: HubChapter = {
  id: 'chm-2',
  subject: 'chemistry',
  order: 2,
  branch: 'Physical',
  title: 'Electrochemistry',
  tagline: 'Galvanic cells, Nernst equation, conductance and electrolysis.',
  notes: [
    {
      heading: 'Galvanic cells and standard electrode potential',
      points: [
        'Oxidation happens at the anode (negative electrode in a galvanic cell) and reduction happens at the cathode (positive electrode). Electrons flow from anode to cathode through the wire.',
        'Cell notation: anode | anode solution || cathode solution | cathode. A single line is a phase boundary; the double line is the salt bridge.',
        'Standard electrode potential is measured against the standard hydrogen electrode (SHE), whose potential is exactly 0 V at 298 K, 1 bar and 1 M H⁺. All values are written as reduction potentials.',
        'E°_cell = E°_cathode − E°_anode. A positive E°_cell means the cell reaction is spontaneous.',
      ],
    },
    {
      heading: 'Nernst equation and free energy',
      points: [
        'Nernst equation at 298 K: E = E° − (0.0591 / n) log Q, where n is the number of electrons transferred and Q is the reaction quotient.',
        'At equilibrium E = 0, so E°_cell = (0.0591 / n) log K_c. A large K_c means a strongly spontaneous reaction.',
        'Gibbs energy relation: ΔG° = −n F E°_cell and ΔG° = −2.303 R T log K_c. F = 96500 C mol⁻¹.',
        'For a concentration cell with the same electrode, E_cell = (0.0591 / n) log(C_right / C_left).',
      ],
    },
    {
      heading: 'Conductance and Kohlrausch’s law',
      points: [
        'Molar conductivity Λ_m = (κ × 1000) / M, where κ is conductivity in S cm⁻¹ and M is concentration in mol L⁻¹. Units of Λ_m: S cm² mol⁻¹.',
        'For a weak electrolyte, Λ_m increases sharply on dilution because the degree of dissociation rises. For a strong electrolyte it rises only slightly.',
        'Kohlrausch’s law: limiting molar conductivity Λ_m° = ν₊λ₊° + ν₋λ₋°. It allows calculation of Λ_m° for weak electrolytes such as acetic acid.',
        'Degree of dissociation α = Λ_m / Λ_m°; dissociation constant K_a = Cα² / (1 − α).',
      ],
    },
    {
      heading: 'Electrolysis, batteries and fuel cells',
      points: [
        'Faraday’s first law: mass deposited m = (M × I × t) / (n × F). One faraday = 96500 C is the charge of one mole of electrons.',
        'At the cathode, the species with the higher reduction potential is reduced first. At the anode, the species with the lower reduction potential is oxidised first.',
        'Lead storage battery: anode Pb, cathode PbO₂, electrolyte 38% H₂SO₄. During discharge, both electrodes are converted to PbSO₄ and H₂SO₄ is used up.',
        'H₂–O₂ fuel cell: the overall reaction is 2H₂ + O₂ → 2H₂O. Efficiency is about 70%, much higher than a thermal power plant, and the only product is water.',
      ],
    },
  ],
  callouts: [
    { kind: 'equation', title: 'Nernst equation (298 K)', lines: ['E = E° − (0.0591 / n) log Q', 'E°_cell = (0.0591 / n) log K_c'] },
    { kind: 'equation', title: 'Energy and electrolysis', lines: ['ΔG° = −n F E°_cell', 'm = (M × I × t) / (n × F)'] },
    { kind: 'note', title: 'Why E° is an intensive property', lines: ['E° is per mole of charge transfer. If you multiply the cell reaction by 2, E° stays the same, but ΔG° doubles because n doubles.'] },
    { kind: 'safety', title: 'Lab safety for electrochemistry', lines: ['Dilute H₂SO₄ and CuSO₄ solutions irritate skin and eyes; wear goggles.', 'Keep flame away from hydrogen gas produced at the cathode.', 'Dispose of heavy metal salt solutions in the marked waste bottle.'] },
  ],
  glossary: [
    { term: 'Anode', meaning: 'The electrode where oxidation takes place.' },
    { term: 'Salt bridge', meaning: 'An inverted U-tube of inert electrolyte that maintains electrical neutrality and completes the circuit.' },
    { term: 'Molar conductivity', meaning: 'Conductance of a solution containing one mole of electrolyte, Λ_m = κ × 1000 / M.' },
    { term: 'Overpotential', meaning: 'Extra voltage beyond the theoretical value needed for a real electrode process to proceed at a useful rate.' },
  ],
  examTraps: [
    'E°_cell = E°_cathode − E°_anode, using reduction potentials for both. Never add oxidation and reduction potentials by mistake.',
    'In the Nernst equation, Q uses products to the power of their coefficients over reactants. Solids and pure liquids are left out.',
    'Balance the atoms and the charge before you count n (electrons). A wrong n spoils both E and ΔG.',
  ],
  lab: {
    title: 'Virtual lab: measuring the EMF of a zinc–copper (Daniell) cell',
    objective: 'Measure the cell EMF with a high-resistance voltmeter and compare it with the value predicted from standard electrode potentials.',
    apparatus: ['Zinc strip and copper strip', '1 M ZnSO₄ and 1 M CuSO₄ solutions', 'Two beakers (100 mL)', 'Salt bridge (KNO₃ in agar)', 'Digital voltmeter (high resistance)', 'Connecting wires and sandpaper'],
    procedure: [
      'Clean the zinc and copper strips with sandpaper to remove any oxide layer.',
      'Fill one beaker with 50 mL of 1 M ZnSO₄ and the other with 50 mL of 1 M CuSO₄. Dip zinc into ZnSO₄ and copper into CuSO₄.',
      'Connect the two strips through the voltmeter: copper to the positive terminal, zinc to the negative terminal.',
      'Insert the salt bridge with its ends in both solutions and record the voltmeter reading.',
      'Repeat with 0.1 M CuSO₄ in the cathode beaker and note the change in EMF.',
    ],
    observations: [
      { label: 'Polarity of copper strip', expected: 'Positive (cathode)' },
      { label: 'Polarity of zinc strip', expected: 'Negative (anode)' },
      { label: 'EMF with 1 M solutions', expected: 'about 1.10 V' },
      { label: 'EMF with 0.1 M CuSO₄', expected: 'about 1.07 V (slightly lower)' },
      { label: 'Colour change near zinc strip', expected: 'Zinc dissolves; solution stays colourless' },
    ],
    formulas: [
      { label: 'Standard EMF', expr: 'E°_cell = E°_cathode − E°_anode = 0.34 − (−0.76) = 1.10 V' },
      { label: 'Nernst equation', expr: 'E = E° − (0.0591 / n) log([Zn²⁺]/[Cu²⁺]), n = 2' },
      { label: 'Free energy', expr: 'ΔG° = −n F E°_cell = −2 × 96500 × 1.10 = −212.3 kJ mol⁻¹' },
    ],
    errorSources: ['Oxide layer on the electrodes adds a contact resistance', 'A voltmeter with low resistance draws current and lowers the reading', 'Incomplete salt bridge contact breaks the circuit', 'Concentration of solutions is not exactly 1 M'],
    safety: ['ZnSO₄ and CuSO₄ are harmful if swallowed; wash hands after the experiment.', 'Keep electrical leads dry and do not short the cell with a wire.', 'Hot agar for the salt bridge must be handled with tongs.'],
    viva: [
      { q: 'Why is a high-resistance voltmeter used?', a: 'It draws almost no current, so the cell is measured near the zero-current (open circuit) condition and the EMF is close to the true reversible value.' },
      { q: 'What is the function of the salt bridge?', a: 'It completes the circuit and keeps both half-cells electrically neutral by allowing ions to move in opposite directions.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'chm2-m1', topic: 'Cell EMF', question: 'Given E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V, what is E°_cell for Zn | Zn²⁺ || Cu²⁺ | Cu?', options: ['−1.10 V', '+1.10 V', '+0.42 V', '−0.42 V'], answer: 1, explanation: 'Copper is the cathode (higher reduction potential) and zinc is the anode. E°_cell = 0.34 − (−0.76) = +1.10 V.' },
      { id: 'chm2-m2', topic: 'Nernst equation', question: 'At 298 K, E°_cell = 1.10 V and n = 2. If [Zn²⁺] = 0.1 M and [Cu²⁺] = 1 M, the cell EMF is closest to:', options: ['1.10 V', '1.13 V', '1.07 V', '1.04 V'], answer: 1, explanation: 'Q = [Zn²⁺]/[Cu²⁺] = 0.1/1 = 0.1, so log Q = −1. E = 1.10 − (0.0591/2)(−1) = 1.10 + 0.0296 = 1.13 V. A lower Zn²⁺ concentration makes the cell slightly more spontaneous.' },
      { id: 'chm2-m3', topic: 'Faraday’s law', question: 'How many coulombs pass through a cell carrying 2.0 A for 965 seconds?', options: ['1930 C', '482.5 C', '965 C', '193000 C'], answer: 0, explanation: 'Charge Q = I × t = 2.0 × 965 = 1930 C, which is 0.02 faraday.' },
      { id: 'chm2-m4', topic: 'Conductance', question: 'Molar conductivity of a solution is given by:', options: ['Λ_m = κ × M / 1000', 'Λ_m = κ × 1000 / M', 'Λ_m = κ / M', 'Λ_m = M × 1000 / κ'], answer: 1, explanation: 'Λ_m = (κ × 1000) / M when κ is in S cm⁻¹ and M is in mol L⁻¹. The factor 1000 converts litres to cm³.' },
    ],
    drills: [
      { id: 'chm2-d1', topic: 'Electrolysis numerical', kind: 'numerical', question: 'A current of 2.0 A flows for 1930 s through CuSO₄ solution. Find the mass of copper deposited. (M = 63.5 g mol⁻¹, F = 96500 C mol⁻¹)', answer: '1.27 g of copper', working: 'Q = 2.0 × 1930 = 3860 C = 0.04 F. Cu²⁺ + 2e⁻ → Cu, so 2 F deposits 1 mol. Moles Cu = 0.04/2 = 0.02. Mass = 0.02 × 63.5 = 1.27 g.' },
      { id: 'chm2-d2', topic: 'Kohlrausch’s law', kind: 'short', question: 'Limiting molar conductivities (S cm² mol⁻¹) are λ°(H⁺) = 349.6, λ°(CH₃COO⁻) = 40.9. Find Λ_m° of acetic acid.', answer: '390.5 S cm² mol⁻¹', working: 'CH₃COOH is a weak electrolyte. Kohlrausch’s law: Λ_m° = λ°(H⁺) + λ°(CH₃COO⁻) = 349.6 + 40.9 = 390.5 S cm² mol⁻¹.' },
      { id: 'chm2-d3', topic: 'Fuel cells', kind: 'short', question: 'Write the electrode reactions of the H₂–O₂ fuel cell and state one advantage over a thermal plant.', answer: 'Anode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻. Cathode: O₂ + 2H₂O + 4e⁻ → 4OH⁻. Overall: 2H₂ + O₂ → 2H₂O. Advantage: about 70% efficiency and the only product is water, so it is clean.' },
    ],
  },
  video: {
    lessonId: 'vid-chem-2',
    hook: 'A zinc nail dropped in blue copper sulfate turns the blue solution pale and coats itself with red copper. This electron transfer is the basis of every battery.',
    points: ['Cell notation and E°_cell', 'Nernst equation numericals', 'Kohlrausch’s law and conductance', 'Faraday’s laws and batteries'],
  },
};
