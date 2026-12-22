import type { HubChapter } from '../types';

export const CHM_4: HubChapter = {
  id: 'chm-4',
  subject: 'chemistry',
  order: 4,
  branch: 'Inorganic',
  title: 'd- and f-Block Elements',
  tagline: 'Transition elements, oxidation states, colour, magnetism, KMnO₄, K₂Cr₂O₇, lanthanoids and actinoids.',
  notes: [
    {
      heading: 'Electronic configuration and general trends of the 3d series',
      points: [
        'General outer configuration: (n−1)d¹⁻¹⁰ ns¹⁻². A transition element has an incomplete d subshell in its atom or in a common oxidation state.',
        'Chromium (3d⁵4s¹) and copper (3d¹⁰4s¹) have half-filled and fully filled d subshells for extra stability. Their configurations are exceptions to the Aufbau order.',
        'Atomic radii fall across the 3d series at first because nuclear charge rises while shielding by d electrons is weak; near the end, electron–electron repulsion makes radii nearly constant or slightly larger.',
        'Density and ionisation enthalpy increase across the series. Melting points are high because strong metallic bonding involves d electrons. Zn, Cd and Hg have low melting points because their d subshell is full.',
      ],
    },
    {
      heading: 'Oxidation states, colour and magnetic moment',
      points: [
        'Transition metals show variable oxidation states because (n−1)d and ns orbitals have similar energies. In the 3d series, manganese shows the highest state, +7 (KMnO₄).',
        'Colour comes from d–d electronic transitions between split d orbitals. Ions with d⁰ (Sc³⁺, Ti⁴⁺) or d¹⁰ (Zn²⁺) configurations are colourless or white.',
        'Spin-only magnetic moment μ = √(n(n+2)) BM, where n is the number of unpaired d electrons. Fe³⁺ (d⁵, five unpaired) gives √35 ≈ 5.92 BM.',
        'Transition metal ions and their compounds often act as catalysts (Fe in Haber process, V₂O₅ in contact process) and form alloys and interstitial compounds.',
      ],
    },
    {
      heading: 'KMnO₄ and K₂Cr₂O₇: preparation, structure and redox action',
      points: [
        'Potassium permanganate is made by fusing MnO₂ with KOH and an oxidising agent (KNO₃ or air) to give potassium manganate(VI), which then disproportionates in acidic or neutral solution to KMnO₄.',
        'In acidic medium: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (colourless Mn²⁺). In neutral or faintly alkaline medium it gives MnO₂ (brown); in strongly alkaline medium it gives green manganate, MnO₄²⁻.',
        'Potassium dichromate is made from chromite ore (FeCr₂O₄) by fusion with Na₂CO₃ and O₂, then acidification with H₂SO₄. In acidic medium: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O (green Cr³⁺).',
        'K₂Cr₂O₇ is preferred as a primary standard in volumetric analysis because it is stable and does not react with organic matter as readily as KMnO₄.',
      ],
    },
    {
      heading: 'Lanthanoids and actinoids',
      points: [
        'Lanthanoids have configuration [Xe] 4f¹⁻¹⁴ 5d⁰⁻¹ 6s². The steady filling of 4f orbitals causes a small, regular decrease in size called the lanthanoid contraction.',
        'Lanthanoid contraction is caused by poor shielding of the 4f electrons. It makes Zr and Hf (and Nb and Ta) almost equal in size, which makes their separation difficult.',
        'Common oxidation state of lanthanoids is +3. Ce⁴⁺ is a good oxidising agent and Eu²⁺ is a good reducing agent. Gd³⁺ (4f⁷) and Lu³⁺ are colourless.',
        'Actinoids have filling 5f orbitals, show oxidation states from +3 to +6, are radioactive, and are more reactive than lanthanoids. Contrast: lanthanoids are mostly colourless or pale, actinoids are coloured.',
      ],
    },
  ],
  callouts: [
    { kind: 'equation', title: 'Redox half-reactions', lines: ['MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O  (acidic, pink decolourised)', 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O  (acidic, orange to green)'] },
    { kind: 'iupac', title: 'IUPAC names of common reagents', lines: ['KMnO₄: potassium tetraoxomanganate(VII)', 'K₂Cr₂O₇: potassium heptaoxodichromate(VI)', 'K₂CrO₄: potassium tetraoxochromate(VI)'] },
    { kind: 'note', title: 'Magnetic moment shortcut', lines: ['μ = √(n(n+2)) BM. n = 1 → 1.73, n = 2 → 2.83, n = 3 → 3.87, n = 4 → 4.90, n = 5 → 5.92 BM.', 'Count unpaired electrons after d–d splitting only if the ligand field is given.'] },
    { kind: 'safety', title: 'Lab safety for transition metal chemistry', lines: ['Dichromate salts are carcinogenic. Wear gloves and avoid dust.', 'Permanganate stains skin and broadcloth; rinse spills at once.', 'Hydrogen peroxide and acidified permanganate are strong oxidisers. Keep away from organic solvents.'] },
  ],
  glossary: [
    { term: 'Transition element', meaning: 'A d-block element with an incomplete d subshell in its atom or in one of its common oxidation states.' },
    { term: 'Lanthanoid contraction', meaning: 'Gradual decrease in atomic and ionic size across the lanthanoid series due to poor shielding by 4f electrons.' },
    { term: 'Interstitial compound', meaning: 'A compound formed when small atoms such as H, C or N fill the spaces between metal atoms in a lattice.' },
    { term: 'Disproportionation', meaning: 'A redox reaction in which the same species is both oxidised and reduced.' },
  ],
  examTraps: [
    'Do not call Zn, Cd and Hg transition elements. Their d subshell is complete in the atom and in all common oxidation states.',
    'Permanganate in neutral medium gives brown MnO₂, not Mn²⁺. Read the medium before writing the product.',
    'Cr³⁺ is green and Mn²⁺ is nearly colourless. Match the colour to the product when describing the end point.',
  ],
  lab: {
    title: 'Virtual lab: estimation of Fe²⁺ with standard potassium permanganate',
    objective: 'Titrate Mohr’s salt solution against standard KMnO₄ in acidic medium and calculate the strength of Fe²⁺ in g L⁻¹.',
    apparatus: ['Burette (50 mL) with stand', 'Pipette (20 mL)', 'Conical flask (250 mL)', 'Mohr’s salt solution (0.05 M Fe²⁺)', 'Standard KMnO₄ solution (0.02 M)', 'Dilute H₂SO₄ (diluting agent, not HCl)'],
    procedure: [
      'Rinse the burette with a little KMnO₄ solution and fill it. Set the initial reading at zero.',
      'Pipette 20.0 mL of Mohr’s salt solution into a clean conical flask.',
      'Add 10 mL of dilute H₂SO₄. Do not use HCl or HNO₃.',
      'Titrate against KMnO₄ with constant swirling at room temperature until a permanent pale pink colour appears that lasts 30 seconds.',
      'Repeat to get concordant readings (within ±0.10 mL) and calculate the molarity of Fe²⁺.',
    ],
    observations: [
      { label: 'Colour of KMnO₄ solution', expected: 'Deep purple' },
      { label: 'Colour in the conical flask during titration', expected: 'Pale yellow (Fe³⁺) and nearly colourless' },
      { label: 'End point', expected: 'Pale pink, permanent for 30 s (KMnO₄ is self-indicating)' },
      { label: 'Pipette volume of Mohr’s salt', expected: '20.0 mL' },
      { label: 'Typical burette reading', expected: 'about 10.0 mL (depends on concentrations)' },
    ],
    formulas: [
      { label: 'Ionic equation', expr: 'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O' },
      { label: 'Mole ratio', expr: '1 mol MnO₄⁻ ≡ 5 mol Fe²⁺' },
      { label: 'Molarity relation', expr: 'M₁V₁/n₁ = M₂V₂/n₂  →  M(Fe²⁺) = 5 × M(KMnO₄) × V(KMnO₄) / V(Fe²⁺)' },
    ],
    errorSources: ['Air oxidation of Fe²⁺ if the solution is old', 'Using HCl, which is oxidised by KMnO₄ and causes a high reading', 'Reading the lower meniscus of a dark KMnO₄ column', 'Slow titration or heating causes MnO₂ formation'],
    safety: ['Dilute H₂SO₄ is corrosive. Add acid to water, never the reverse.', 'KMnO₄ is a strong oxidiser and stains skin; wear gloves.', 'Do not heat the flask during this titration.'],
    viva: [
      { q: 'Why is dilute H₂SO₄ used instead of HCl?', a: 'HCl is oxidised by KMnO₄ to chlorine, which consumes extra permanganate and makes the titre too high. HNO₃ is itself an oxidising agent.' },
      { q: 'Why is KMnO₄ called a self-indicating titrant?', a: 'KMnO₄ is intensely purple while Fe²⁺ and Fe³⁺ solutions are pale. The first drop in excess makes the solution pale pink, which marks the end point without an external indicator.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'chm4-m1', topic: 'Electronic configuration', question: 'The correct ground-state configuration of chromium (Z = 24) is:', options: ['[Ar] 3d⁴ 4s²', '[Ar] 3d⁵ 4s¹', '[Ar] 3d⁶ 4s⁰', '[Ar] 3d³ 4s³'], answer: 1, explanation: 'Half-filled d⁵ is more stable than d⁴. One 4s electron moves to 3d, giving [Ar] 3d⁵ 4s¹.' },
      { id: 'chm4-m2', topic: 'IUPAC nomenclature', question: 'The IUPAC name of KMnO₄ is:', options: ['Potassium manganate(VII)', 'Potassium tetraoxomanganate(VII)', 'Potassium permanganate(II)', 'Potassium oxomanganate(VI)'], answer: 1, explanation: 'The anion has one Mn and four O atoms, so it is tetraoxomanganate. The oxidation state of Mn is +7, written as (VII).' },
      { id: 'chm4-m3', topic: 'Magnetism', question: 'The spin-only magnetic moment of Fe³⁺ (d⁵, high spin) is closest to:', options: ['1.73 BM', '3.87 BM', '5.92 BM', '0 BM'], answer: 2, explanation: 'd⁵ high spin has 5 unpaired electrons. μ = √(5 × 7) = √35 = 5.92 BM.' },
      { id: 'chm4-m4', topic: 'Oxidation state', question: 'The oxidation state of chromium in K₂Cr₂O₇ is:', options: ['+3', '+6', '+7', '+2'], answer: 1, explanation: 'Two K give +2. Seven O give −14. So 2(Cr) + 2 − 14 = 0, which gives Cr = +6.' },
    ],
    drills: [
      { id: 'chm4-d1', topic: 'Magnetic moment', kind: 'numerical', question: 'Calculate the spin-only magnetic moment of Mn²⁺ (d⁵, high spin).', answer: '5.92 BM', working: 'Mn²⁺ is d⁵ with 5 unpaired electrons. μ = √(n(n+2)) = √(5 × 7) = √35 = 5.92 BM.' },
      { id: 'chm4-d2', topic: 'Redox equation', kind: 'short', question: 'Balance the reaction of acidified KMnO₄ with Fe²⁺ and state the colour change.', answer: 'MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O. The deep purple permanganate solution becomes pale pink at the end point; Fe²⁺ is oxidised to pale yellow Fe³⁺.' },
      { id: 'chm4-d3', topic: 'Lanthanoids', kind: 'short', question: 'What is the lanthanoid contraction and why does it occur?', answer: 'It is the steady decrease in size across the lanthanoid series. It occurs because 4f electrons shield the nuclear charge poorly, so the effective nuclear charge rises and pulls the electrons closer.' },
    ],
  },
  video: {
    hook: 'Manganese can lose up to seven electrons, and that is why purple permanganate turns clear in a titration flask.',
    points: ['3d configurations and exceptions', 'Variable oxidation states and colour', 'KMnO₄ and K₂Cr₂O₇ redox behaviour', 'Lanthanoid contraction'],
  },
};
