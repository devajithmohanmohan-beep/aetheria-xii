import type { HubChapter } from '../types';

export const CHM_7: HubChapter = {
  id: 'chm-7',
  subject: 'chemistry',
  order: 7,
  branch: 'Organic',
  title: 'Alcohols, Phenols & Ethers',
  tagline: 'Preparation, acidity, characterisation tests and named reactions of alcohols, phenols and ethers.',
  notes: [
    {
      heading: 'Classification and structure',
      points: [
        'Alcohols are classified as mono-, di- or trihydric and as primary (1°), secondary (2°) or tertiary (3°) depending on the carbon that holds –OH. Allylic alcohols have –OH next to a C=C bond; benzylic alcohols have –OH next to a benzene ring.',
        'IUPAC naming: the suffix is -ol. Ethane-1,2-diol is ethylene glycol; benzene-1,2-diol is catechol; benzene-1,3-diol is resorcinol; benzene-1,4-diol is hydroquinone.',
        'Alcohols and phenols form hydrogen bonds, so they have much higher boiling points than alkanes or ethers of similar mass. Alcohols up to three carbons mix with water completely; solubility falls as the alkyl chain grows.',
        'Phenol is a colourless crystalline solid that turns pink on exposure to air because of oxidation. It has a characteristic antiseptic smell.',
      ],
    },
    {
      heading: 'Preparation and reactions of alcohols',
      points: [
        'Hydroboration–oxidation: alkene + B₂H₆, then H₂O₂/OH⁻ gives an alcohol with anti-Markovnikov addition and syn addition of H and OH. Oxymercuration–demercuration gives Markovnikov alcohol without rearrangement.',
        'Reduction of aldehydes, ketones and carboxylic acids with LiAlH₄ gives alcohols; NaBH₄ reduces only aldehydes and ketones. Hydration of alkenes with dilute H₂SO₄ gives Markovnikov alcohol.',
        'Dehydration with concentrated H₂SO₄ at 443 K gives an alkene (E1, Saytzeff product). Dehydrogenation over Cu at 573 K gives an aldehyde from a 1° alcohol and a ketone from a 2° alcohol. A 3° alcohol does not react.',
        'Oxidation with acidified K₂Cr₂O₇: 1° alcohol → aldehyde → carboxylic acid; 2° alcohol → ketone; 3° alcohol resists oxidation. PCC in CH₂Cl₂ stops at the aldehyde.',
        'The Lucas test uses concentrated HCl and anhydrous ZnCl₂: a 3° alcohol gives cloudiness at once, a 2° alcohol in about five minutes, and a 1° alcohol only on heating.',
      ],
    },
    {
      heading: 'Phenols: acidity and characteristic reactions',
      points: [
        'Phenol is more acidic than water and alcohols (pKa ≈ 10) because the phenoxide ion is stabilised by resonance. It is less acidic than carboxylic acids (pKa ≈ 4.8).',
        'Electron-withdrawing groups increase phenol acidity. Picric acid (2,4,6-trinitrophenol) is a strong acid; p-nitrophenol is more acidic than phenol. Electron-donating groups such as –CH₃ decrease acidity.',
        'Phenols do not give the Lucas test and do not undergo dehydration. They give a violet colour with neutral FeCl₃ solution (test for phenols) and a white precipitate with bromine water (2,4,6-tribromophenol).',
        'Key reactions: Reimer–Tiemann (CHCl₃/NaOH → salicylaldehyde), Kolbe–Schmitt (CO₂/NaOH, then H⁺ → salicylic acid), esterification with acid chlorides or anhydrides, nitration with dilute HNO₃ at 20 °C gives o- and p-nitrophenol.',
        'Phenol is oxidised to benzoquinone by acidified K₂Cr₂O₇. Reduction with Zn dust gives benzene. Hydrogenation gives cyclohexanol.',
      ],
    },
    {
      heading: 'Ethers: preparation, cleavage and uses',
      points: [
        'Williamson ether synthesis: R–X + R′ONa → R–O–R′ + NaX, using a primary halide to avoid elimination.',
        'Ethers are relatively inert and are used as solvents (diethyl ether, THF). They have much lower boiling points than isomeric alcohols because they do not form hydrogen bonds with each other.',
        'Cleavage with cold HI gives R–I and R′–OH when one group is methyl or primary; with tertiary groups the I⁻ attacks the more stable carbocation, giving tert-iodide and methanol.',
        'Diethyl ether forms explosive peroxides on long storage in air and light. It is stored in dark bottles with an antioxidant and must never be distilled to dryness.',
      ],
    },
  ],
  callouts: [
    { kind: 'mechanism', title: 'Acid-catalysed dehydration of ethanol (E1)', lines: ['Step 1: protonation of –OH, then loss of water to give the ethyl carbocation CH₃CH₂⁺.', 'Step 2: loss of H⁺ from the neighbouring carbon to form CH₂=CH₂.', 'At 443 K, concentrated H₂SO₄ gives ethene; at 413 K, excess ethanol gives ethoxyethane (intermolecular dehydration).'] },
    { kind: 'equation', title: 'Name reactions of phenol', lines: ['Reimer–Tiemann: C₆H₅OH + CHCl₃ + 3NaOH → salicylaldehyde (2-hydroxybenzaldehyde)', 'Kolbe–Schmitt: C₆H₅ONa + CO₂ (400 K, 5 atm) → sodium salicylate → salicylic acid', 'Bromination: C₆H₅OH + 3Br₂(aq) → 2,4,6-tribromophenol↓ (white) + 3HBr'] },
    { kind: 'iupac', title: 'IUPAC and common names', lines: ['CH₃OH → methanol (wood spirit)', 'CH₂OH–CH₂OH → ethane-1,2-diol (ethylene glycol)', 'C₆H₅OH → phenol (carbolic acid)', 'CH₃OCH₂CH₃ → methoxyethane (ethyl methyl ether)'] },
    { kind: 'safety', title: 'Lab safety for alcohols and phenols', lines: ['Phenol is corrosive and causes white burns on skin. Wash at once with plenty of water and inform the teacher.', 'Ethanol and diethyl ether are highly flammable. Keep them away from flames and hot plates.', 'Do not expose ether to air for long periods; peroxides can explode on heating.'] },
  ],
  glossary: [
    { term: 'Hydroxy compound', meaning: 'A compound in which a hydroxyl group is attached to an sp³ carbon (alcohol) or an aromatic ring (phenol).' },
    { term: 'Phenoxide ion', meaning: 'The anion formed when a phenol loses a proton; it is resonance stabilised.' },
    { term: 'Williamson ether synthesis', meaning: 'Formation of an ether from a sodium alkoxide and a primary alkyl halide.' },
    { term: 'Lucas reagent', meaning: 'Concentrated HCl with anhydrous ZnCl₂, used to distinguish 1°, 2° and 3° alcohols.' },
  ],
  examTraps: [
    'Reimer–Tiemann uses chloroform and aqueous NaOH, not CO₂. Kolbe–Schmitt uses CO₂. Do not mix the two.',
    'Phenol is acidic but it does not decompose NaHCO₃ or Na₂CO₃ with effervescence, because it is weaker than carbonic acid. (Only carboxylic acids release CO₂.)',
    'Phenol does not give the Lucas test. Do not use it to distinguish alcohols and phenols.',
  ],
  lab: {
    title: 'Virtual lab: qualitative test of phenol, alcohol and carboxylic acid',
    objective: 'Identify an unknown hydroxy compound using the ferric chloride test, bromine water test, litmus test and sodium bicarbonate test.',
    apparatus: ['Test tubes (4) and a test-tube rack', 'Neutral FeCl₃ solution (1%)', 'Bromine water (saturated)', 'Blue and red litmus paper', 'NaHCO₃ solution (5%)', 'Samples: phenol, ethanol, acetic acid', 'Dropper and glass rod'],
    procedure: [
      'Place 1 mL of each sample in separate test tubes. Add 2 drops of neutral FeCl₃ solution to each and shake.',
      'Note the colour. A violet colour confirms phenol. Alcohols and acetic acid give no violet colour (acetic acid may give a buff colour).',
      'Add bromine water dropwise to the phenol tube. A white precipitate of 2,4,6-tribromophenol appears.',
      'Test each solution with blue litmus paper and then add a little NaHCO₃ solution. Effervescence means a carboxylic acid.',
      'Tabulate your observations and identify the samples.',
    ],
    observations: [
      { label: 'Phenol + FeCl₃', expected: 'Violet colour' },
      { label: 'Phenol + bromine water', expected: 'White precipitate' },
      { label: 'Ethanol + FeCl₃', expected: 'No change (colourless)' },
      { label: 'Acetic acid + NaHCO₃', expected: 'Effervescence of CO₂; turns lime water milky' },
      { label: 'Phenol with blue litmus', expected: 'Turns faint red (phenol is weakly acidic)' },
    ],
    formulas: [
      { label: 'Ferric chloride test', expr: '6C₆H₅OH + FeCl₃ → [Fe(OC₆H₅)₆]³⁻ + 3HCl (violet complex)' },
      { label: 'Bromination', expr: 'C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ + 3HBr' },
      { label: 'Acid + bicarbonate', expr: 'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑' },
    ],
    errorSources: ['FeCl₃ solution not neutral gives misleading colours', 'Bromine water in excess dissolves the precipitate', 'Phenol sample oxidised to a pink colour in old bottles', 'Contaminated droppers carry traces of phenol to other tubes'],
    safety: ['Phenol is corrosive. Handle it with gloves and wash any skin contact with plenty of water.', 'Bromine water is toxic and irritates eyes. Use it in a fume hood.', 'Use a fresh saturated NaHCO₃ solution; keep it away from acids in large amounts.'],
    viva: [
      { q: 'Why does phenol give a violet colour with FeCl₃ but ethanol does not?', a: 'Phenol forms a coloured iron–phenoxide complex with Fe³⁺. Ethanol has no aromatic ring and does not form this complex.' },
      { q: 'Why does acetic acid give effervescence with NaHCO₃ but phenol does not?', a: 'Acetic acid is stronger than carbonic acid and displaces CO₂ from bicarbonate. Phenol is weaker than carbonic acid, so it cannot release CO₂.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'chm7-m1', topic: 'Acidity order', question: 'Which of the following is the most acidic?', options: ['Ethanol', 'Phenol', 'p-Nitrophenol', 'Water'], answer: 2, explanation: 'The –NO₂ group withdraws electrons and stabilises the phenoxide ion by resonance, so p-nitrophenol is more acidic than phenol, water and ethanol.' },
      { id: 'chm7-m2', topic: 'Lucas test', question: 'An unknown alcohol gives immediate cloudiness with Lucas reagent at room temperature. The alcohol is:', options: ['Primary', 'Secondary', 'Tertiary', 'Methanol'], answer: 2, explanation: 'Tertiary alcohols form a stable carbocation at once and give cloudiness immediately. A 2° alcohol takes about 5 minutes; a 1° alcohol does not react at room temperature.' },
      { id: 'chm7-m3', topic: 'Named reactions', question: 'Phenol treated with CHCl₃ and aqueous NaOH gives salicylaldehyde. This is the:', options: ['Kolbe–Schmitt reaction', 'Reimer–Tiemann reaction', 'Williamson synthesis', 'Friedel–Crafts reaction'], answer: 1, explanation: 'The Reimer–Tiemann reaction formylates phenol at the ortho position using chloroform and NaOH, giving salicylaldehyde.' },
      { id: 'chm7-m4', topic: 'Ethers', question: 'The reaction of sodium ethoxide with bromoethane gives:', options: ['Diethyl ether', 'Ethanol', 'Ethene', 'Ethanoic acid'], answer: 0, explanation: 'C₂H₅ONa + C₂H₅Br → C₂H₅–O–C₂H₅ + NaBr. This is Williamson ether synthesis.' },
    ],
    drills: [
      { id: 'chm7-d1', topic: 'Oxidation products', kind: 'short', question: 'What product forms when propan-2-ol vapour is passed over heated copper at 573 K? Write the equation.', answer: 'Propanone (acetone). CH₃CH(OH)CH₃ → CH₃COCH₃ + H₂. A 2° alcohol gives a ketone on dehydrogenation.' },
      { id: 'chm7-d2', topic: 'Distinguishing tests', kind: 'short', question: 'How will you distinguish between ethanol and phenol using two tests?', answer: '1. FeCl₃ test: phenol gives a violet colour; ethanol gives no colour. 2. Bromine water: phenol gives a white precipitate; ethanol does not. (Lucas test: ethanol gives cloudiness only on heating with Lucas reagent.)' },
      { id: 'chm7-d3', topic: 'Reaction equations', kind: 'short', question: 'Write the equation for the reaction of phenol with dilute HNO₃ at 20 °C and name the products.', answer: 'C₆H₅OH + HNO₃ (dil, 20 °C) → o-nitrophenol + p-nitrophenol + H₂O. Both are formed; p-nitrophenol is the main product.' },
    ],
  },
  video: {
    hook: 'Phenol turns violet in ferric chloride and burns skin like an acid. One drop of FeCl₃ can identify it in seconds.',
    points: ['Lucas test and alcohol classes', 'Dehydration and oxidation of alcohols', 'Acidity of phenol and its reactions', 'Ether cleavage and safety'],
  },
};
