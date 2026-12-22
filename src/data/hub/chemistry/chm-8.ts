import type { HubChapter } from '../types';

export const CHM_8: HubChapter = {
  id: 'chm-8',
  subject: 'chemistry',
  order: 8,
  branch: 'Organic',
  title: 'Aldehydes, Ketones & Carboxylic Acids',
  tagline: 'Nucleophilic addition, aldol and Cannizzaro reactions, Tollens’ test, iodoform test and acid strength.',
  notes: [
    {
      heading: 'Structure, naming and relative reactivity',
      points: [
        'The carbonyl group C=O is polar: oxygen is partially negative and carbon is partially positive, so the carbon is attacked by nucleophiles. The carbon is sp² hybridised with a bond angle near 120°.',
        'IUPAC naming: -al for aldehydes (ethanal, 2-methylpropanal, benzene carbaldehyde), -one for ketones (propanone, pentan-2-one, cyclohexanone). Common names: formaldehyde, acetaldehyde, benzaldehyde, acetone, benzophenone.',
        'Reactivity towards nucleophilic addition: HCHO > RCHO > ketones. Aldehydes have less steric crowding and less electron-donating alkyl groups than ketones, so the carbonyl carbon is more electrophilic.',
        'Aldehydes are easily oxidised because they still have a hydrogen attached to the carbonyl carbon. Ketones need breaking a C–C bond, so they resist mild oxidation.',
      ],
    },
    {
      heading: 'Nucleophilic addition and oxidation tests for aldehydes',
      points: [
        'Nucleophilic addition: HCN gives cyanohydrin (hydroxynitrile); NaHSO₃ gives a crystalline bisulfite adduct (used for purification); RMgX gives an alcohol after hydrolysis; NH₂OH gives oxime; NH₂NH₂ gives hydrazone; semicarbazide gives semicarbazone; LiAlH₄ gives alcohol.',
        'Tollens’ test: warm with ammoniacal silver nitrate. Aldehydes give a shining silver mirror, while ketones do not (except α-hydroxy ketones).',
        'Fehling’s test: aldehydes (except aromatic aldehydes such as benzaldehyde) give a red-brown precipitate of Cu₂O. Benedict’s test is a related copper(II) reduction test.',
        'Aromatic aldehydes (benzaldehyde) do not reduce Fehling’s and Benedict’s solutions, but they do give a silver mirror with Tollens’ reagent.',
      ],
    },
    {
      heading: 'Named reactions: aldol, Cannizzaro, iodoform and reductions',
      points: [
        'Aldol condensation: two molecules of an aldehyde or ketone with α-hydrogen react with dilute NaOH to give a β-hydroxy carbonyl compound; on heating it dehydrates to an α,β-unsaturated carbonyl compound. Example: 2 CH₃CHO → CH₃CH(OH)CH₂CHO → CH₃CH=CHCHO (crotonaldehyde).',
        'Cannizzaro reaction: aldehydes without α-hydrogen (HCHO, C₆H₅CHO) disproportionate with concentrated NaOH to give a primary alcohol and a carboxylate salt. Example: 2HCHO + NaOH → CH₃OH + HCOONa.',
        'Iodoform (haloform) test: compounds with CH₃–CO– or CH₃–CH(OH)– group react with I₂ and NaOH to give yellow iodoform CHI₃ with a characteristic smell. Positive for acetone, acetaldehyde, ethanol and propan-2-ol.',
        'Clemmensen reduction (Zn–Hg, concentrated HCl) and Wolff–Kishner reduction (hydrazine, KOH, glycol) convert the carbonyl group to CH₂. LiAlH₄ reduces aldehydes and ketones to alcohols; NaBH₄ reduces only aldehydes and ketones, not acids or esters.',
        'HVZ reaction: carboxylic acids with an α-hydrogen react with red phosphorus and X₂ to give an α-halo acid. This is used to prepare α-amino acids.',
      ],
    },
    {
      heading: 'Carboxylic acids: acidity, preparation and reactions',
      points: [
        'Carboxylic acids are acidic because the carboxylate ion is resonance stabilised and the O–H bond is polar. Acidity order in water: HCOOH > CH₃COOH > C₂H₅COOH.',
        'Electron-withdrawing groups raise acidity: ClCH₂COOH > CH₃COOH; CCl₃COOH is a strong acid. Electron-donating alkyl groups lower acidity.',
        'Preparations: oxidation of primary alcohols or aldehydes; hydrolysis of nitriles, esters or amides; Grignard reagent + CO₂ followed by acidification; hydrolysis of acid chloride.',
        'Reactions: esterification with alcohol/conc. H₂SO₄; acid chloride with SOCl₂, PCl₅ or PCl₃; anhydride with P₂O₅; amide with NH₃ on heating; reduction to alcohol with LiAlH₄; decarboxylation with NaOH/CaO to give an alkane with one carbon less.',
        'Formic acid (HCOOH) gives Tollens’ test and Fehling’s test positive because it has an aldehyde-like H–C=O group. It also decomposes to CO + H₂O on warming with concentrated H₂SO₄.',
      ],
    },
  ],
  callouts: [
    { kind: 'mechanism', title: 'Nucleophilic addition to a carbonyl', lines: ['Step 1: the nucleophile attacks the polar C=O carbon and pushes the π electrons onto oxygen.', 'Step 2: protonation of the alkoxide oxygen by water or acid gives the addition product.', 'Example: CH₃CHO + HCN → CH₃CH(OH)CN (lactonitrile).'] },
    { kind: 'equation', title: 'Key tests as equations', lines: ['Tollens: RCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → RCOO⁻ + 2Ag↓ + 4NH₃ + 2H₂O', 'Fehling: RCHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O↓ (red-brown) + 3H₂O', 'Iodoform: CH₃COCH₃ + 3I₂ + 4NaOH → CHI₃↓ (yellow) + CH₃COONa + 3NaI + 3H₂O'] },
    { kind: 'mechanism', title: 'Cannizzaro reaction (disproportionation)', lines: ['Two molecules of HCHO react with concentrated NaOH.', 'One is oxidised to formate HCOO⁻ and the other is reduced to methanol CH₃OH.', 'This happens only when there is no α-hydrogen; aldehydes with α-H prefer aldol condensation.'] },
    { kind: 'safety', title: 'Lab safety for carbonyl chemistry', lines: ['Prepare Tollens’ reagent fresh and do not store it. Solid silver fulminate can form on the glass and explode on scraping.', 'Concentrated NaOH and H₂SO₄ are corrosive. Wear goggles and gloves.', 'Iodine and iodoform stain and irritate. Work in a fume hood and avoid heating sealed tubes.'] },
  ],
  glossary: [
    { term: 'Carbonyl group', meaning: 'The C=O group found in aldehydes, ketones and carboxylic acid derivatives.' },
    { term: 'α-Hydrogen', meaning: 'A hydrogen atom attached to the carbon next to the carbonyl carbon; it is acidic and enables aldol condensation.' },
    { term: 'Cannizzaro reaction', meaning: 'Disproportionation of aldehydes without α-hydrogen in concentrated alkali to an alcohol and a carboxylate.' },
    { term: 'Iodoform test', meaning: 'A test for methyl ketones and methyl carbinols using iodine and NaOH; a yellow precipitate of CHI₃ confirms the group.' },
  ],
  examTraps: [
    'Benzaldehyde gives Tollens’ test positive but Fehling’s test negative. Formic acid gives both positive.',
    'Aldol condensation needs at least one α-hydrogen. Cannizzaro needs none. Check the structure before choosing.',
    'Only methyl ketones (CH₃CO–) and compounds that form CH₃CO– on oxidation give the iodoform test. Acetophenone (C₆H₅COCH₃) does give it; benzophenone does not.',
  ],
  lab: {
    title: 'Virtual lab: distinguish acetaldehyde, acetone and benzaldehyde by Tollens’ and 2,4-DNP tests',
    objective: 'Use Tollens’ reagent, Fehling’s solution and 2,4-dinitrophenylhydrazine to classify an unknown carbonyl compound.',
    apparatus: ['Test tubes (3 + 1 unknown) and a water bath at 60 °C', 'Tollens’ reagent (freshly prepared ammoniacal AgNO₃)', 'Fehling’s A and B solutions (mixed just before use)', '2,4-DNP reagent (Brady’s reagent)', 'Samples: acetaldehyde, acetone, benzaldehyde', 'Dropper and beaker of dilute nitric acid for cleaning'],
    procedure: [
      'Take 1 mL of Tollens’ reagent in a clean test tube. Add 3–4 drops of acetaldehyde and warm in a water bath at 50–60 °C for 2 minutes. Record the silver mirror.',
      'Repeat with acetone and with benzaldehyde.',
      'Mix 1 mL Fehling A and 1 mL Fehling B. Add the sample and heat in a boiling water bath for 2 minutes. Look for the red-brown Cu₂O precipitate.',
      'Add 3 drops of each sample to 2 mL of 2,4-DNP reagent. Note the orange-red precipitate.',
      'Tabulate the results and identify the unknown from its set of results.',
    ],
    observations: [
      { label: 'Acetaldehyde + Tollens’', expected: 'Shining silver mirror' },
      { label: 'Acetaldehyde + Fehling’s', expected: 'Red-brown precipitate of Cu₂O' },
      { label: 'Benzaldehyde + Tollens’', expected: 'Silver mirror' },
      { label: 'Benzaldehyde + Fehling’s', expected: 'No red precipitate' },
      { label: 'Acetone + Tollens’ / Fehling’s', expected: 'No silver mirror; no Cu₂O precipitate' },
      { label: 'All three + 2,4-DNP', expected: 'Orange-red to yellow precipitate of the hydrazone' },
    ],
    formulas: [
      { label: 'Tollens’ reaction', expr: 'RCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → RCOO⁻ + 2Ag↓ + 4NH₃ + 2H₂O' },
      { label: 'Fehling’s reaction', expr: 'RCHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O↓ + 3H₂O' },
      { label: 'Hydrazone formation', expr: 'R₂C=O + H₂N–NH–C₆H₃(NO₂)₂ → R₂C=N–NH–C₆H₃(NO₂)₂ + H₂O' },
    ],
    errorSources: ['Tollens’ reagent stored too long gives a dark deposit of silver oxide', 'Not heating Fehling’s test long enough gives no precipitate', 'Using metal spatulas with Tollens’ reagent', 'Too little sample or too much reagent makes the precipitates hard to see'],
    safety: ['Tollens’ reagent becomes explosive when dry. Prepare it fresh, use it immediately, and wash the tubes with dilute HNO₃ after use.', 'Hot water bath causes burns. Use tongs.', '2,4-DNP is toxic and stains skin; wear gloves.'],
    viva: [
      { q: 'Why does acetone not give Tollens’ test while acetaldehyde does?', a: 'Aldehydes have a hydrogen on the carbonyl carbon and are easily oxidised to carboxylate, reducing Ag⁺ to silver. Ketones have two alkyl groups and need C–C bond cleavage, so they do not reduce Tollens’ reagent.' },
      { q: 'What does 2,4-DNP confirm?', a: 'It confirms the presence of a carbonyl group (aldehyde or ketone) by forming an orange-red 2,4-dinitrophenylhydrazone precipitate. It does not distinguish between them.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'chm8-m1', topic: 'Cannizzaro reaction', question: 'Which compound undergoes the Cannizzaro reaction?', options: ['Ethanal', 'Propanone', 'Benzaldehyde', 'Propanal'], answer: 2, explanation: 'Cannizzaro reaction needs an aldehyde without α-hydrogen. Benzaldehyde has no α-H, so it disproportionates in concentrated NaOH.' },
      { id: 'chm8-m2', topic: 'Iodoform test', question: 'Which compound gives a positive iodoform test?', options: ['Benzophenone', 'Acetophenone', 'Benzaldehyde', 'Formaldehyde'], answer: 1, explanation: 'Acetophenone contains CH₃–CO–, so it gives yellow CHI₃ with I₂/NaOH. Benzophenone has no methyl ketone group.' },
      { id: 'chm8-m3', topic: 'Oxidation tests', question: 'Benzaldehyde gives a positive test with:', options: ['Fehling’s solution only', 'Tollens’ reagent only', 'Both Tollens’ and Fehling’s', 'Neither Tollens’ nor Fehling’s'], answer: 1, explanation: 'Aromatic aldehydes reduce Tollens’ reagent (silver mirror) but do not reduce Fehling’s solution.' },
      { id: 'chm8-m4', topic: 'Acid strength', question: 'Which is the strongest acid?', options: ['CH₃COOH', 'CH₂ClCOOH', 'CCl₃COOH', 'HCOOH'], answer: 2, explanation: 'Three electron-withdrawing Cl atoms strongly stabilise the carboxylate ion, so CCl₃COOH (trichloroacetic acid) is the strongest of these.' },
    ],
    drills: [
      { id: 'chm8-d1', topic: 'Aldol condensation', kind: 'short', question: 'Write the product of aldol condensation of two molecules of ethanal, and the product after dehydration.', answer: 'CH₃CH(OH)CH₂CHO (3-hydroxybutanal) first. On heating it dehydrates to CH₃CH=CHCHO (but-2-enal, crotonaldehyde).' },
      { id: 'chm8-d2', topic: 'Distinguishing carbonyls', kind: 'short', question: 'How will you distinguish propanal from propanone in the laboratory?', answer: 'Warm each with Tollens’ reagent. Propanal gives a silver mirror; propanone does not. Fehling’s test also works: propanal gives red-brown Cu₂O, propanone gives no precipitate.' },
      { id: 'chm8-d3', topic: 'Acidity', kind: 'short', question: 'Arrange in increasing order of acidity: CH₃COOH, ClCH₂COOH, FCH₂COOH, BrCH₂COOH. Give a reason.', answer: 'CH₃COOH < BrCH₂COOH < ClCH₂COOH < FCH₂COOH. More electronegative halogen stabilises the carboxylate ion more strongly through the inductive effect, so acidity increases from Br to F.' },
    ],
  },
  video: {
    hook: 'A clean glass tube taken from a warm water bath shines like a mirror. That silver mirror is the Tollens’ test for an aldehyde.',
    points: ['Nucleophilic addition to carbonyls', 'Aldol vs Cannizzaro', 'Tollens’, Fehling’s and iodoform tests', 'Acidity of carboxylic acids'],
  },
};
