import type { HubChapter } from '../types';

export const CHM_10: HubChapter = {
  id: 'chm-10',
  subject: 'chemistry',
  order: 10,
  branch: 'Organic',
  title: 'Biomolecules',
  tagline: 'Carbohydrates, proteins and enzymes, nucleic acids, vitamins and hormones.',
  notes: [
    {
      heading: 'Carbohydrates: structure and classification',
      points: [
        'Carbohydrates are polyhydroxy aldehydes (aldoses) or ketones (ketoses), or compounds that give them on hydrolysis. They are classified as monosaccharides (glucose, fructose), disaccharides (sucrose, maltose, lactose) and polysaccharides (starch, cellulose, glycogen).',
        'Glucose is an aldohexose with the open-chain structure CHO–(CHOH)₄–CH₂OH. In solution it exists mainly as a six-membered pyranose ring (α and β anomers) and a small amount of furanose ring.',
        'Sucrose is formed from α-D-glucopyranose and β-D-fructofuranose linked through C1 of glucose and C2 of fructose. Because both anomeric carbons are used in the glycosidic linkage, sucrose is a non-reducing sugar.',
        'Maltose (α-1,4 linkage) and lactose (β-1,4 linkage) have a free anomeric carbon and are reducing sugars. On hydrolysis, sucrose gives glucose + fructose and the sign of optical rotation changes from dextro to laevo; this is called invert sugar.',
        'Starch is a mixture of amylose (linear α-1,4 chains) and amylopectin (branched α-1,6 chains). Cellulose has β-1,4 linkages, which humans cannot digest. Starch gives a blue-black colour with iodine.',
      ],
    },
    {
      heading: 'Proteins, amino acids and enzymes',
      points: [
        'Amino acids are α-amino carboxylic acids. They exist as zwitterions (NH₃⁺–CHR–COO⁻) in neutral solution and are amphoteric. Glycine is the simplest and the only one without a chiral carbon; alanine is the simplest chiral amino acid.',
        'A peptide bond (–CO–NH–) forms when the –COOH of one amino acid reacts with the –NH₂ of another with loss of water. Peptides are classified as di-, tri-, oligo- or polypeptides; proteins are polypeptides with high molar mass.',
        'Protein structure has four levels: primary (sequence of amino acids), secondary (α-helix or β-pleated sheet held by hydrogen bonds), tertiary (overall 3D fold) and quaternary (arrangement of subunits).',
        'Denaturation by heat, acid, alkali or urea destroys the secondary and tertiary structure but keeps the primary structure intact. Coagulation of egg white is a common example.',
        'Enzymes are biological catalysts, mostly globular proteins. They lower activation energy, are highly specific and work by a lock-and-key or induced-fit model. Examples: pepsin (stomach, protein digestion), trypsin (small intestine), DNA polymerase, amylase (starch to maltose).',
      ],
    },
    {
      heading: 'Nucleic acids: DNA and RNA',
      points: [
        'Nucleotides are made of a pentose sugar, a nitrogenous base and a phosphate group. Purines are adenine (A) and guanine (G); pyrimidines are cytosine (C), thymine (T, in DNA) and uracil (U, in RNA).',
        'DNA is a double helix with two antiparallel strands. Adenine pairs with thymine by two hydrogen bonds (A=T) and guanine pairs with cytosine by three hydrogen bonds (G≡C). This is complementary base pairing.',
        'DNA has 2-deoxy-D-ribose and thymine; RNA has D-ribose and uracil. RNA is single-stranded and exists as mRNA, tRNA and rRNA. RNA carries the code from DNA to the ribosome for protein synthesis.',
        'Chargaff’s rule for double-stranded DNA: %A = %T and %G = %C, so the total purine content equals the total pyrimidine content. The two strands are complementary and run in opposite 5′→3′ directions.',
      ],
    },
    {
      heading: 'Vitamins and hormones for the board exam',
      points: [
        'Vitamins are organic compounds needed in small amounts for growth and health. Fat-soluble vitamins are A, D, E and K; water-soluble vitamins are B-complex and C. Water-soluble vitamins are not stored and excess is excreted.',
        'Deficiency diseases: vitamin A → night blindness; vitamin B₁ (thiamine) → beri-beri; vitamin B₃ (niacin) → pellagra; vitamin B₁₂ → pernicious anaemia; vitamin C → scurvy; vitamin D → rickets; vitamin K → poor blood clotting.',
        'Hormones are chemical messengers secreted by endocrine glands. Insulin is a protein hormone that lowers blood sugar; thyroxine contains iodine and regulates metabolism; adrenaline prepares the body for stress.',
        'Sugar substitutes such as aspartame are peptides and are stable only in a limited pH range; saccharin is a synthetic sweetener that is not metabolised in the body.',
      ],
    },
  ],
  callouts: [
    { kind: 'equation', title: 'Key carbohydrate reactions', lines: ['Sucrose hydrolysis: C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ (glucose) + C₆H₁₂O₆ (fructose)', 'Peptide bond: H₂N–CHR₁–COOH + H₂N–CHR₂–COOH → H₂N–CHR₁–CONH–CHR₂–COOH + H₂O'] },
    { kind: 'note', title: 'Why sucrose is non-reducing', lines: ['Both anomeric carbons (C1 of glucose and C2 of fructose) are locked in the glycosidic bond. No free aldehyde or ketone group is available to reduce Fehling’s or Tollens’ reagent.'] },
    { kind: 'note', title: 'DNA base pairing numbers', lines: ['A=T: two hydrogen bonds. G≡C: three hydrogen bonds.', 'If a DNA segment has 20% A, then T = 20%, so G + C = 60%, which means G = C = 30%.'] },
    { kind: 'safety', title: 'Lab safety for biomolecule tests', lines: ['NaOH and CuSO₄ for the Biuret test are corrosive and harmful. Wear goggles and gloves.', 'Boiling water baths cause scalds; use test-tube holders and keep the tubes pointing away from others.', 'Use clean, dry test tubes to avoid false colours from residues.'] },
  ],
  glossary: [
    { term: 'Reducing sugar', meaning: 'A sugar with a free anomeric carbon (free aldehyde or ketone group) that reduces Fehling’s or Tollens’ reagent.' },
    { term: 'Zwitterion', meaning: 'An amino acid ion that has both a positive NH₃⁺ group and a negative COO⁻ group in the same molecule.' },
    { term: 'Denaturation', meaning: 'Loss of the 2° and 3° structure of a protein without breaking peptide bonds.' },
    { term: 'Complementary base pairing', meaning: 'A–T and G–C pairing between antiparallel DNA strands by hydrogen bonds.' },
  ],
  examTraps: [
    'Sucrose is non-reducing; maltose and lactose are reducing. Do not confuse sucrose with maltose.',
    'Benzaldehyde gives Tollens’ test positive but Fehling’s negative; formic acid gives both positive. This is a common biomolecules-linked question.',
    'RNA has uracil and ribose; DNA has thymine and deoxyribose. In base-pairing questions, U pairs with A in RNA, but do not use U for DNA.',
  ],
  lab: {
    title: 'Virtual lab: food tests for glucose, starch, protein and fat',
    objective: 'Identify reducing sugar, starch, protein and fat in four food samples using Benedict’s test, iodine test, Biuret test and emulsion test.',
    apparatus: ['Test tubes (4) and a test-tube rack', 'Benedict’s solution', 'Iodine solution (in KI)', 'NaOH (10%) and CuSO₄ (1%) for Biuret test', 'Water bath at 80 °C', 'Ethanol and a beaker of water for the emulsion test', 'Samples: glucose solution, starch solution, egg white, cooking oil'],
    procedure: [
      'Benedict’s test: add 2 mL of Benedict’s solution to 1 mL of glucose solution and heat in the water bath for 2 minutes. Note the brick-red precipitate.',
      'Iodine test: add 2 drops of iodine solution to 1 mL of starch solution. Note the blue-black colour. Warm gently: the colour disappears and returns on cooling.',
      'Biuret test: add 1 mL of NaOH to 1 mL of egg white, then 2 drops of CuSO₄. Note the violet colour.',
      'Emulsion test: add 2 drops of oil to 2 mL of ethanol in a dry tube, shake, then pour into water. Note the milky emulsion.',
      'Run the same set of tests on the other samples and tabulate positive and negative results.',
    ],
    observations: [
      { label: 'Glucose + Benedict’s (heat)', expected: 'Green → yellow → brick-red precipitate of Cu₂O' },
      { label: 'Starch + iodine', expected: 'Blue-black colour' },
      { label: 'Egg white + Biuret', expected: 'Violet colour' },
      { label: 'Oil + ethanol → water', expected: 'Milky white emulsion' },
      { label: 'Sucrose + Benedict’s', expected: 'No brick-red precipitate (sucrose is non-reducing)' },
    ],
    formulas: [
      { label: 'Benedict’s reduction', expr: 'RCHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O↓ (brick-red) + 3H₂O' },
      { label: 'Biuret complex', expr: 'Protein (–CONH–) + Cu²⁺ (alkaline) → violet complex' },
      { label: 'Sucrose hydrolysis', expr: 'C₁₂H₂₂O₁₁ + H₂O/H⁺ → glucose + fructose (invert sugar)' },
    ],
    errorSources: ['Benedict’s test not heated long enough gives a green colour only', 'Iodine solution old or exposed to light loses strength', 'Too much CuSO₄ gives a blue colour that hides the Biuret violet', 'Dirty tubes with starch or protein cause false positives'],
    safety: ['Benedict’s solution contains copper sulfate; do not swallow. Wash hands after use.', 'Boiling water bath causes burns. Use tube holders.', 'NaOH is corrosive; add it slowly and avoid splashes.'],
    viva: [
      { q: 'Why does sucrose not give Benedict’s test while glucose does?', a: 'Sucrose has no free anomeric carbon, so it cannot reduce Cu²⁺. Glucose has a free aldehyde group and gives red-brown Cu₂O.' },
      { q: 'What is the chemical basis of the Biuret test?', a: 'Peptide bonds (–CONH–) in proteins form a violet complex with Cu²⁺ ions in alkaline solution. It confirms the presence of peptide linkages.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'chm10-m1', topic: 'Carbohydrates', question: 'Which disaccharide is non-reducing?', options: ['Maltose', 'Lactose', 'Sucrose', 'Cellobiose'], answer: 2, explanation: 'Sucrose has both anomeric carbons locked in the glycosidic linkage, so it has no free aldehyde or ketone group and cannot reduce Tollens’ or Fehling’s reagent.' },
      { id: 'chm10-m2', topic: 'Proteins', question: 'In an α-helix, the secondary structure is held by:', options: ['Peptide bonds', 'Hydrogen bonds between –C=O and –N–H groups', 'Disulphide bridges only', 'Ionic bonds'], answer: 1, explanation: 'The α-helix is stabilised by hydrogen bonds between the C=O of one peptide bond and the N–H of another, four residues apart.' },
      { id: 'chm10-m3', topic: 'Nucleic acids', question: 'In a double-stranded DNA sample, adenine is 20% of the bases. The percentage of guanine is:', options: ['20%', '30%', '40%', '60%'], answer: 1, explanation: 'A = T = 20%, so A + T = 40%. Therefore G + C = 60%, and G = C = 30%.' },
      { id: 'chm10-m4', topic: 'Vitamins', question: 'Deficiency of vitamin B₁ causes:', options: ['Scurvy', 'Rickets', 'Beri-beri', 'Night blindness'], answer: 2, explanation: 'Vitamin B₁ (thiamine) deficiency causes beri-beri. Scurvy is from vitamin C deficiency; rickets from vitamin D; night blindness from vitamin A.' },
    ],
    drills: [
      { id: 'chm10-d1', topic: 'DNA base pairing', kind: 'numerical', question: 'A DNA segment has 150 base pairs. If 30% of the bases are guanine, how many hydrogen bonds hold the two strands together?', answer: '390 hydrogen bonds', working: 'Total bases = 2 × 150 = 300. G = 30% of 300 = 90, so C = 90. A + T = 300 − 180 = 120, so A = T = 60. H-bonds = 3(G≡C) + 2(A=T) = 3×90 + 2×60 = 270 + 120 = 390.' },
      { id: 'chm10-d2', topic: 'Carbohydrates', kind: 'short', question: 'What is invert sugar? Why is the name used?', answer: 'Invert sugar is an equimolar mixture of glucose and fructose formed by hydrolysis of sucrose. Sucrose is dextrorotatory (+66.5°), but the mixture is laevorotatory because fructose is strongly laevo. The sign of rotation inverts, so the mixture is called invert sugar.' },
      { id: 'chm10-d3', topic: 'Proteins', kind: 'short', question: 'What happens during denaturation of a protein? Name one example.', answer: 'Denaturation destroys the secondary and tertiary structure (hydrogen bonds and other weak forces) while peptide bonds stay intact. Example: coagulation of egg white on heating or curdling of milk by acid.' },
    ],
  },
  video: {
    hook: 'Every protein you eat is built from just twenty amino acids, joined by the same peptide bond. Learn that bond and proteins become simple.',
    points: ['Glucose and sucrose structures', 'Reducing and non-reducing sugars', 'Peptide bonds and protein structure', 'DNA base pairing numbers'],
  },
};
