import type { HubChapter } from '../types';

export const CHM_9: HubChapter = {
  id: 'chm-9',
  subject: 'chemistry',
  order: 9,
  branch: 'Organic',
  title: 'Organic Compounds Containing Nitrogen',
  tagline: 'Amines, basicity, separation tests, diazonium salts and azo dyes.',
  notes: [
    {
      heading: 'Amines: classification, structure and basicity',
      points: [
        'Amines are classified as primary (R–NH₂), secondary (R₂NH) or tertiary (R₃N). A quaternary ammonium salt has four organic groups bonded to nitrogen and is not an amine for basicity comparisons.',
        'Naming: alkanamines, for example methanamine (CH₃NH₂), N-methylethanamine (CH₃NHCH₂CH₃), N,N-dimethylaniline. Aniline is benzenamine (C₆H₅NH₂).',
        'The nitrogen in an amine is sp³ hybridised and pyramidal. The bond angle is near 108°, less than the tetrahedral 109.5°, because the lone pair is held more tightly by the nitrogen nucleus.',
        'Basicity in aqueous solution for methylamines: (CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃. The order is set by the balance between the +I effect of alkyl groups, the hydration of the cation and steric hindrance.',
        'Aniline is a weaker base than ammonia because the lone pair is delocalised into the benzene ring. Electron-donating groups (–CH₃, –OCH₃) raise basicity; electron-withdrawing groups (–NO₂, –CN, –X) lower it.',
      ],
    },
    {
      heading: 'Preparation and reactions of amines',
      points: [
        'Reduction of nitro compounds: C₆H₅NO₂ + 3H₂ (Ni/Pd) or Fe/HCl → C₆H₅NH₂ + 2H₂O. Ammonolysis of alkyl halides gives a mixture of 1°, 2°, 3° amines and the quaternary salt; excess NH₃ improves the yield of the primary amine.',
        'Gabriel phthalimide synthesis gives a pure primary amine from an alkyl halide and potassium phthalimide, followed by hydrolysis with aqueous KOH. It does not work for aromatic amines, because aryl halides do not undergo the required substitution.',
        'Hoffmann bromamide degradation: R–CONH₂ + Br₂ + 4NaOH → R–NH₂ + 2NaBr + Na₂CO₃ + 2H₂O. The amine has one carbon less than the amide.',
        'Reactions: acetylation with CH₃COCl/pyridine to protect the –NH₂ group; benzoylation (Schotten–Baumann) with benzoyl chloride/NaOH; reaction with nitrous acid; carbylamine test with CHCl₃ and alcoholic KOH gives a foul-smelling isocyanide (1° amines only).',
        'Aniline undergoes electrophilic substitution like phenol but less vigorously. Bromination in water gives 2,4,6-tribromoaniline. Nitration is carried out after acetylation to protect the amino group and avoid oxidation.',
      ],
    },
    {
      heading: 'Diazonium salts and coupling reactions',
      points: [
        'Diazotisation: aniline + NaNO₂ + HCl at 273–278 K (0–5 °C) gives benzenediazonium chloride, C₆H₅N₂⁺Cl⁻. Above 278 K the salt decomposes to phenol and nitrogen.',
        'Replacement of the diazonium group: with CuCl/HCl or CuBr/HBr (Sandmeyer reaction) to give chlorobenzene or bromobenzene; with KI to give iodobenzene; with CuCN to give benzonitrile; with H₃PO₂ to give benzene; with warm water to give phenol.',
        'Balz–Schiemann reaction: benzenediazonium tetrafluoroborate heated gives fluorobenzene. This is the standard route to aryl fluorides.',
        'Azo coupling: benzenediazonium chloride + phenol (alkaline, 273–278 K) gives p-hydroxyazobenzene, an orange dye. With aniline (weakly acidic, pH 4–5) it gives p-aminoazobenzene, a yellow dye.',
        'Azo dyes contain the –N=N– chromophore. The coupling occurs at the para position (or ortho if para is blocked) of the activated aromatic ring.',
      ],
    },
    {
      heading: 'Tests and separation of amines: exam reasoning',
      points: [
        'Carbylamine test: only primary amines (aliphatic and aromatic) give isocyanide with CHCl₃ and alcoholic KOH. The smell is extremely unpleasant; perform it in a fume hood.',
        'Hinsberg test uses benzenesulfonyl chloride (C₆H₅SO₂Cl). A 1° amine gives an N-alkylbenzenesulfonamide with an acidic N–H that dissolves in aqueous KOH. A 2° amine gives an N,N-dialkylbenzenesulfonamide with no acidic N–H, insoluble in KOH. A 3° amine does not react and stays insoluble in KOH.',
        'Basicity order in the ISC list: ethylamine > ammonia > aniline > acetanilide. Acetanilide is almost neutral because the lone pair is pulled into the carbonyl group.',
        'Reaction with nitrous acid: aliphatic 1° amines give alcohols and N₂ with effervescence; aromatic 1° amines give a stable diazonium salt at low temperature; 2° amines give N-nitrosamines (yellow oily liquid); 3° amines give nitrite salts that dissolve.',
      ],
    },
  ],
  callouts: [
    { kind: 'mechanism', title: 'Diazotisation (273–278 K)', lines: ['Step 1: NaNO₂ + HCl → HNO₂ + NaCl (nitrous acid formed in situ).', 'Step 2: C₆H₅NH₂ + HNO₂ + HCl → C₆H₅N₂⁺Cl⁻ + 2H₂O.', 'Step 3: the diazonium ion is stabilised by resonance; keep the temperature below 278 K.'] },
    { kind: 'equation', title: 'Key conversions', lines: ['Def: C₆H₅N₂⁺Cl⁻ + CuCl/HCl → C₆H₅Cl + N₂ (Sandmeyer)', 'C₆H₅N₂⁺Cl⁻ + H₃PO₂ + H₂O → C₆H₅H + N₂ + H₃PO₃', 'C₆H₅N₂⁺Cl⁻ + H₂O (warm) → C₆H₅OH + N₂ + HCl'] },
    { kind: 'iupac', title: 'IUPAC names', lines: ['CH₃CH₂NH₂ → ethanamine', 'CH₃NHCH₃ → N-methylmethanamine', '(CH₃)₃N → N,N-dimethylmethanamine', 'C₆H₅NH₂ → benzenamine (aniline)'] },
    { kind: 'safety', title: 'Lab safety for nitrogen compounds', lines: ['Aniline is toxic and is absorbed through the skin. Wear nitrile gloves and work in a fume hood.', 'Diazonium salts decompose violently above 5 °C. Keep the flask in an ice bath and use it immediately.', 'The carbylamine test produces an extremely foul isocyanide vapour. Use only small amounts in a fume hood.'] },
  ],
  glossary: [
    { term: 'Basicity', meaning: 'The tendency of a base to accept a proton; for amines it depends on lone-pair availability and cation stability.' },
    { term: 'Diazotisation', meaning: 'Formation of a diazonium salt from a primary aromatic amine with NaNO₂ and HCl at 0–5 °C.' },
    { term: 'Azo coupling', meaning: 'Electrophilic attack of a diazonium ion on an activated aromatic ring to form an azo dye.' },
    { term: 'Hinsberg reagent', meaning: 'Benzenesulfonyl chloride, used to distinguish 1°, 2° and 3° amines.' },
  ],
  examTraps: [
    'Gabriel synthesis gives only primary amines, and it fails for aryl amines. Do not use it to make aniline.',
    'The carbylamine test is positive for 1° amines only. Hinsberg test separates 1°, 2° and 3° amines.',
    'Nitration of aniline directly with HNO₃/H₂SO₄ gives a low yield due to oxidation. Protect the –NH₂ group by acetylation first.',
  ],
  lab: {
    title: 'Virtual lab: Hinsberg test and carbylamine test for primary, secondary and tertiary amines',
    objective: 'Classify ethylamine, diethylamine and triethylamine using the Hinsberg test, and confirm the primary amine by the carbylamine test.',
    apparatus: ['Test tubes (3) and test-tube rack', 'Benzenesulfonyl chloride (Hinsberg reagent)', 'Aqueous KOH (10%) and dilute HCl', 'Ethylamine, diethylamine and triethylamine samples', 'Chloroform and alcoholic KOH', 'Fume hood, dropper, glass rod'],
    procedure: [
      'Place 1 mL of each amine solution in separate test tubes. Add 2 mL of 10% KOH and 0.5 mL of benzenesulfonyl chloride.',
      'Shake vigorously for 2 minutes. Note whether a solid separates.',
      'Add dilute HCl and shake. A 3° amine dissolves as the hydrochloride salt; 1° and 2° amines give a solid.',
      'Add excess 10% KOH to the solid from step 2. A 1° amine gives a clear solution (soluble sulfonamide salt); a 2° amine gives a solid that stays insoluble.',
      'For the carbylamine test, warm 1 mL of the primary amine with 0.5 mL of CHCl₃ and 1 mL of alcoholic KOH. Note the foul smell of ethyl isocyanide.',
    ],
    observations: [
      { label: 'Ethylamine (1°) with Hinsberg reagent', expected: 'Solid sulfonamide forms; dissolves in excess KOH' },
      { label: 'Ethylamine with HCl', expected: 'Solid remains (not a hydrochloride)' },
      { label: 'Diethylamine (2°) with Hinsberg reagent', expected: 'Solid sulfonamide forms; insoluble in KOH' },
      { label: 'Triethylamine (3°) with Hinsberg reagent', expected: 'No solid; dissolves in dilute HCl as the salt' },
      { label: 'Ethylamine with CHCl₃ + alcoholic KOH', expected: 'Foul-smelling ethyl isocyanide; positive carbylamine test' },
    ],
    formulas: [
      { label: '1° amine + Hinsberg', expr: 'C₂H₅NH₂ + C₆H₅SO₂Cl → C₆H₅SO₂NHC₂H₅ + HCl (soluble in KOH)' },
      { label: '2° amine + Hinsberg', expr: '(C₂H₅)₂NH + C₆H₅SO₂Cl → C₆H₅SO₂N(C₂H₅)₂ + HCl (insoluble in KOH)' },
      { label: 'Carbylamine reaction', expr: 'C₂H₅NH₂ + CHCl₃ + 3KOH → C₂H₅NC + 3KCl + 3H₂O' },
    ],
    errorSources: ['Benzenesulfonyl chloride hydrolyses in moisture; use freshly opened reagent', 'Incomplete shaking gives incomplete reaction', 'Adding too little KOH fails to dissolve the 1° sulfonamide', 'Contamination of the tertiary amine with a trace of primary amine gives a false carbylamine smell'],
    safety: ['Amines and benzenesulfonyl chloride are corrosive and harmful. Work in a fume hood.', 'Ethyl isocyanide has an extremely unpleasant smell. Keep the carbylamine test small.', 'Alcoholic KOH is corrosive and flammable. Keep away from flames.'],
    viva: [
      { q: 'Why does the 1° amine sulfonamide dissolve in KOH but the 2° one does not?', a: 'The N-alkylbenzenesulfonamide from a 1° amine has an N–H proton that is acidic enough to form a soluble potassium salt. The N,N-dialkyl sulfonamide from a 2° amine has no such N–H proton, so it does not dissolve.' },
      { q: 'What is formed when a 3° amine reacts with benzenesulfonyl chloride?', a: 'No sulfonamide forms. The 3° amine does not react with the reagent; it only dissolves in dilute HCl by forming a soluble hydrochloride salt.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'chm9-m1', topic: 'Basicity', question: 'Which is the strongest base in aqueous solution?', options: ['Aniline', 'Ammonia', 'Ethylamine', 'Acetanilide'], answer: 2, explanation: 'The ethyl group donates electrons and stabilises the ethylammonium ion. Aniline’s lone pair is delocalised into the ring; acetanilide is almost neutral.' },
      { id: 'chm9-m2', topic: 'Amine preparation', question: 'Which method gives a pure primary amine without a mixture of 2° and 3° amines?', options: ['Ammonolysis of alkyl halides', 'Gabriel phthalimide synthesis', 'Hoffmann bromamide degradation', 'Reduction of a nitro compound with Sn/HCl'], answer: 1, explanation: 'Gabriel synthesis uses potassium phthalimide, which has only one replaceable hydrogen. Alkylation stops at a single group, so a pure 1° amine forms after hydrolysis.' },
      { id: 'chm9-m3', topic: 'Diazonium reactions', question: 'Benzenediazonium chloride treated with CuCl and HCl gives:', options: ['Phenol', 'Chlorobenzene', 'Benzene', 'Benzonitrile'], answer: 1, explanation: 'This is the Sandmeyer reaction. CuCl replaces the diazonium group with chlorine: C₆H₅N₂⁺Cl⁻ + CuCl → C₆H₅Cl + N₂.' },
      { id: 'chm9-m4', topic: 'Characteristic tests', question: 'Which amine does NOT react with the Hinsberg reagent to form a sulfonamide?', options: ['Ethylamine', 'Diethylamine', 'Triethylamine', 'Aniline'], answer: 2, explanation: 'A tertiary amine has no N–H bond. It does not form a sulfonamide with benzenesulfonyl chloride.' },
    ],
    drills: [
      { id: 'chm9-d1', topic: 'Diazonium conversion', kind: 'short', question: 'Aniline is treated with NaNO₂/HCl at 273 K and the product is warmed with water. Write the overall reaction and name the product.', answer: 'C₆H₅NH₂ + NaNO₂ + HCl → C₆H₅N₂⁺Cl⁻ + NaCl + 2H₂O (at 273 K), then C₆H₅N₂⁺Cl⁻ + H₂O (warm) → C₆H₅OH + N₂ + HCl. The product is phenol.' },
      { id: 'chm9-d2', topic: 'Basicity order', kind: 'short', question: 'Arrange in increasing order of basicity: aniline, ammonia, ethylamine, p-nitroaniline. Explain briefly.', answer: 'p-Nitroaniline < aniline < ammonia < ethylamine. The –NO₂ group withdraws electrons and weakens basicity; the ethyl group donates electrons and increases basicity. Aniline is weaker than ammonia because its lone pair is delocalised into the ring.' },
      { id: 'chm9-d3', topic: 'Amine preparation', kind: 'short', question: 'How is aniline prepared from nitrobenzene? Why is Gabriel synthesis not used for aniline?', answer: 'C₆H₅NO₂ + 3H₂ (Ni) or Fe/HCl → C₆H₅NH₂ + 2H₂O. Gabriel synthesis needs nucleophilic substitution of an alkyl halide; aryl halides are unreactive due to partial double-bond character of the C–Cl bond, so it fails for aniline.' },
    ],
  },
  video: {
    hook: 'One drop of chloroform and strong alkali gives a smell that clears a room. That is the carbylamine test, positive only for primary amines.',
    points: ['Basicity of amines in water', 'Gabriel and Hoffmann preparations', 'Hinsberg and carbylamine tests', 'Diazonium salts and azo dyes'],
  },
};
