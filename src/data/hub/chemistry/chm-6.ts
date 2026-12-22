import type { HubChapter } from '../types';

export const CHM_6: HubChapter = {
  id: 'chm-6',
  subject: 'chemistry',
  order: 6,
  branch: 'Organic',
  title: 'Haloalkanes & Haloarenes',
  tagline: 'Nomenclature, SN1 vs SN2, elimination, named reactions, and aryl halide reactivity.',
  notes: [
    {
      heading: 'Classification, structure and physical properties',
      points: [
        'Haloalkanes are classified as primary (1°), secondary (2°) or tertiary (3°) depending on the carbon that holds the halogen. Allylic and benzylic halides have the halogen next to a double bond or a benzene ring; vinylic and aryl halides have it directly on an sp² carbon.',
        'IUPAC naming: name the parent chain, number from the end nearer the halogen. Example: (CH₃)₃C–Br is 2-bromo-2-methylpropane; CH₂=CH–CH₂Cl is 3-chloroprop-1-ene.',
        'The C–X bond is polar. Boiling points follow RI > RBr > RCl > RF because of higher molar mass and stronger dispersion forces. Halogen atoms are electron withdrawing, so halides have higher boiling points than the parent alkanes.',
        'Haloalkanes are mostly insoluble in water because they cannot form hydrogen bonds, but they dissolve in organic solvents such as ether and benzene.',
      ],
    },
    {
      heading: 'Nucleophilic substitution: SN2 and SN1 in detail',
      points: [
        'SN2 is a one-step bimolecular reaction. Rate = k[R–X][Nu⁻]. The nucleophile attacks from the side opposite the leaving group through a transition state, so the product has inversion of configuration (Walden inversion).',
        'SN2 is fastest for primary halides, with strong nucleophiles and polar aprotic solvents (acetone, DMSO). Methyl halides are most reactive; tertiary halides almost do not react by SN2 because of steric crowding.',
        'SN1 is a two-step unimolecular reaction. Rate = k[R–X]. The leaving group departs first to form a carbocation, then the nucleophile attacks. The planar carbocation gives racemisation (a mixture of both configurations).',
        'SN1 is fastest for tertiary halides, with weak nucleophiles (polar protic solvents such as water or ethanol). Carbocation stability follows 3° > 2° > 1° > methyl because of hyperconjugation and inductive effects.',
        'Reactivity of halides in SN reactions: R–I > R–Br > R–Cl > R–F, because the C–I bond is the weakest and I⁻ is the best leaving group.',
      ],
    },
    {
      heading: 'Elimination and other named reactions',
      points: [
        'Heating a haloalkane with alcoholic KOH gives an alkene by E2 elimination. The major product is the more substituted alkene (Saytzeff rule). With bulky base (tert-butoxide) the less substituted alkene is favoured (Hoffmann product).',
        'Williamson ether synthesis: R–X + R′ONa → R–O–R′ + NaX. Use a primary halide; tertiary halides prefer elimination.',
        'Finkelstein reaction: R–I is formed from R–Cl or R–Br with NaI in dry acetone. Swarts reaction: R–F is formed using AgF or Hg₂F₂.',
        'Wurtz reaction: 2R–X + 2Na (dry ether) → R–R + 2NaX. Wurtz–Fittig reaction: Ar–X + R–X + Na → Ar–R. Friedel–Crafts alkylation of benzene uses R–X with anhydrous AlCl₃.',
        'Chloroform (CHCl₃) is formed from methane and Cl₂ in UV light. It is oxidised to phosgene (COCl₂) in air and light, so it is stored in dark bottles with a little ethanol. DDT is a persistent pesticide that accumulates in food chains and was restricted by the Stockholm Convention.',
      ],
    },
    {
      heading: 'Haloarenes and their unusual reactivity',
      points: [
        'In chlorobenzene, the lone pair on chlorine is delocalised into the ring by resonance. This gives the C–Cl bond partial double-bond character, so it is shorter and stronger than in CH₃Cl, and aryl halides do not undergo ordinary SN reactions.',
        'Aryl halides undergo electrophilic substitution because the ring is deactivated by the halogen but ortho/para directing. Example: chlorobenzene + Cl₂/AlCl₃ gives a mixture of o- and p-dichlorobenzene.',
        'Nucleophilic substitution becomes easy when electron-withdrawing groups such as NO₂ are present at the ortho or para position. Example: 2,4,6-trinitrochlorobenzene reacts readily with OH⁻ through an addition–elimination (SNAr) mechanism.',
        'Aryl halides also give the Wurtz–Fittig reaction with an alkyl halide and sodium in dry ether: C₆H₅Cl + CH₃Cl + 2Na → C₆H₅CH₃ (toluene) + 2NaCl. They are attacked by strong nucleophiles only when electron-withdrawing groups activate the ring.',
      ],
    },
  ],
  callouts: [
    { kind: 'mechanism', title: 'SN2 mechanism (one step, inversion)', lines: ['HO⁻ + CH₃Br → [HO···CH₃···Br]‡ → CH₃OH + Br⁻', 'Rate = k[CH₃Br][HO⁻]; rate increases with [OH⁻].', 'Product has inverted configuration at the chiral carbon.'] },
    { kind: 'mechanism', title: 'SN1 mechanism (two steps, racemisation)', lines: ['Step 1 (slow): (CH₃)₃C–Br → (CH₃)₃C⁺ + Br⁻', 'Step 2 (fast): (CH₃)₃C⁺ + OH⁻ → (CH₃)₃C–OH', 'Rate = k[(CH₃)₃CBr]; planar carbocation gives a racemic product.'] },
    { kind: 'iupac', title: 'IUPAC names', lines: ['CH₃CH₂CH₂Br → 1-bromopropane', '(CH₃)₃CCl → 2-chloro-2-methylpropane', 'C₆H₅CH₂Cl → (chloromethyl)benzene', '2,4,6-trinitrochlorobenzene → 2-chloro-1,3,5-trinitrobenzene (common name picryl chloride)'] },
    { kind: 'safety', title: 'Lab safety for haloalkanes', lines: ['Haloalkanes are volatile and harmful by inhalation. Use a fume hood.', 'Never use chloroform as an anaesthetic; it can cause liver damage.', 'DDT and other organochlorines are persistent pollutants. Do not pour them down the drain.'] },
  ],
  glossary: [
    { term: 'Nucleophile', meaning: 'A species that donates an electron pair to an electron-poor carbon and attacks it.' },
    { term: 'Leaving group', meaning: 'The atom or group that departs with the bonding electron pair; good leaving groups are weak bases such as I⁻, Br⁻ and Cl⁻.' },
    { term: 'Walden inversion', meaning: 'Inversion of configuration at a chiral carbon during an SN2 reaction.' },
    { term: 'Saytzeff rule', meaning: 'In elimination, the more substituted (and generally more stable) alkene is the major product.' },
  ],
  examTraps: [
    'Polarity does not decide SN1 vs SN2 speed by itself. Check the substrate (1°/2°/3°), the nucleophile strength and the solvent polarity.',
    'SN1 gives racemisation; SN2 gives inversion. Do not write the opposite.',
    'Aryl halides do not give the silver nitrate test at room temperature. The C–Cl bond has partial double-bond character.',
  ],
  lab: {
    title: 'Virtual lab: comparing the SN1 reactivity of alkyl halides with ethanolic AgNO₃',
    objective: 'Observe the time of precipitate formation when primary, secondary and tertiary halides react with AgNO₃ in ethanol, and compare SN1 reactivity.',
    apparatus: ['Test tubes (3) and a test-tube rack', '1-bromobutane (primary), 2-bromobutane (secondary), 2-bromo-2-methylpropane (tertiary)', 'AgNO₃ in ethanol (0.05 M)', 'Stopwatch', 'Water bath at 40 °C', 'Dropper'],
    procedure: [
      'Place 2 mL of ethanolic AgNO₃ solution in each of three clean, dry test tubes.',
      'Add 3 drops of 1-bromobutane to tube A, 2-bromobutane to tube B and 2-bromo-2-methylpropane to tube C at the same time.',
      'Shake each tube gently and start the stopwatch. Note the time when a pale yellow precipitate of AgBr appears.',
      'Warm tube A in the water bath at 40 °C if no precipitate forms in 10 minutes.',
      'Record and compare the times: C, then B, then A.',
    ],
    observations: [
      { label: 'Tube C (tertiary, 2-bromo-2-methylpropane)', expected: 'Immediate pale yellow precipitate at room temperature' },
      { label: 'Tube B (secondary, 2-bromobutane)', expected: 'Precipitate in a few minutes' },
      { label: 'Tube A (primary, 1-bromobutane)', expected: 'No precipitate at room temperature; forms slowly on warming' },
      { label: 'Precipitate colour', expected: 'Pale yellow (AgBr)' },
    ],
    formulas: [
      { label: 'Precipitate reaction', expr: 'R–Br + AgNO₃ (ethanol) → R–ONO₂ + AgBr↓' },
      { label: 'SN1 rate law', expr: 'rate = k[R–Br] (first order, depends only on the halide)' },
      { label: 'Carbocation stability', expr: '3° > 2° > 1° > CH₃⁺' },
    ],
    errorSources: ['Moisture in the tubes slows the reaction and gives a cloudy mixture', 'Tubes not at the same temperature', 'AgNO₃ solution not fresh or exposed to light', 'Drops of halide of unequal size'],
    safety: ['Alkyl halides are harmful by inhalation. Perform the experiment in a fume hood.', 'AgNO₃ stains skin and clothes and is harmful if swallowed. Wear gloves.', 'Keep the water bath away from the edge of the bench to avoid burns.'],
    viva: [
      { q: 'Why is ethanolic AgNO₃ used instead of aqueous AgNO₃?', a: 'Ethanol is a polar protic solvent that dissolves the alkyl halide and stabilises the carbocation, so SN1 is favoured. Aqueous AgNO₃ would not mix well with the halide and would favour SN2.' },
      { q: 'Why is 2-bromo-2-methylpropane the fastest?', a: 'It forms the most stable tertiary carbocation, so the first step of SN1 has the lowest activation energy.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'chm6-m1', topic: 'SN1 vs SN2', question: 'Which substrate reacts fastest with ethanolic AgNO₃ at room temperature?', options: ['1-bromobutane', '2-bromobutane', '2-bromo-2-methylpropane', 'Bromobenzene'], answer: 2, explanation: 'The reaction is SN1. The tertiary halide forms the most stable carbocation, so its precipitate appears at once.' },
      { id: 'chm6-m2', topic: 'Stereochemistry', question: 'The reaction of an optically active halide with OH⁻ by the SN2 mechanism gives:', options: ['A racemic mixture', 'Inversion of configuration', 'Retention of configuration', 'No reaction'], answer: 1, explanation: 'SN2 is a backside attack through a planar transition state. This gives complete inversion of configuration (Walden inversion).' },
      { id: 'chm6-m3', topic: 'Named reactions', question: 'Chlorobenzene reacts with CH₃Cl in the presence of sodium and dry ether to give:', options: ['Biphenyl', 'Toluene', 'Phenol', 'Benzoic acid'], answer: 1, explanation: 'This is the Wurtz–Fittig reaction: Ar–X + R–X + 2Na (dry ether) → Ar–R + 2NaX. Here Ar–Cl + CH₃Cl gives toluene (C₆H₅CH₃).' },
      { id: 'chm6-m4', topic: 'Haloarene reactivity', question: 'Chlorobenzene is much less reactive than chloroethane towards SN reactions because:', options: ['Chlorine is more electronegative', 'The C–Cl bond has partial double-bond character due to resonance', 'Chlorobenzene is non-polar', 'The benzene ring is electron-rich'], answer: 1, explanation: 'The lone pair on chlorine delocalises into the aromatic ring, giving the C–Cl bond partial double-bond character. It is shorter and stronger, so it does not leave easily.' },
    ],
    drills: [
      { id: 'chm6-d1', topic: 'Elimination products', kind: 'short', question: '2-bromo-2-methylbutane is heated with alcoholic KOH. Predict the major product and name the rule used.', answer: '2-methylbut-2-ene is the major product. The reaction is E2 elimination and the Saytzeff rule applies: the more substituted alkene is favoured. Minor product: 2-methylbut-1-ene.' },
      { id: 'chm6-d2', topic: 'Mechanism reasoning', kind: 'short', question: 'Explain why SN2 is fastest for methyl halides and slowest for tertiary halides.', answer: 'SN2 needs a backside attack on the carbon. Methyl halide has the least steric crowding, so the nucleophile reaches the carbon easily. A tertiary halide has three bulky groups that block the backside, so SN2 is almost impossible.' },
      { id: 'chm6-d3', topic: 'IUPAC naming', kind: 'short', question: 'Write the IUPAC names of (a) CH₃CHBrCH₂CH₃ and (b) C₆H₅CH₂Br.', answer: '(a) 2-bromobutane (a secondary halide). (b) (bromomethyl)benzene, a benzylic halide.' },
    ],
  },
  video: {
    lessonId: 'vid-chem-4',
    hook: 'One carbon atom can switch its chirality like a left hand turning into a right hand. The SN1 and SN2 mechanisms explain how.',
    points: ['SN1 vs SN2 with mechanisms', 'Stereochemistry: inversion vs racemisation', 'Elimination and named reactions', 'Aryl halide inertness'],
  },
};
