import type { HubChapter } from '../types';

export const CHM_5: HubChapter = {
  id: 'chm-5',
  subject: 'chemistry',
  order: 5,
  branch: 'Inorganic',
  title: 'Coordination Compounds',
  tagline: 'Ligands, IUPAC names, Werner’s theory, isomerism, VBT/CFT, and applications.',
  notes: [
    {
      heading: 'Ligands, coordination number and IUPAC nomenclature',
      points: [
        'A coordination compound has a central metal atom or ion bonded to ligands by coordinate bonds. A double salt such as potash alum loses its identity in water; a complex such as [Cu(NH₃)₄]SO₄ keeps its complex ion in solution.',
        'Ligands are monodentate (Cl⁻, NH₃, H₂O), bidentate (ox²⁻, en), or polydentate (EDTA⁴⁻, hexadentate). The coordination number is the number of donor atoms bonded to the metal.',
        'Naming: name ligands alphabetically, ignore multipliers when alphabetising, use -o for anionic ligands (chlorido, cyanido, oxalato) and the metal name with its oxidation state in Roman numerals in brackets.',
        'Examples: [Co(NH₃)₆]Cl₃ is hexamminecobalt(III) chloride; [Ni(CO)₄] is tetracarbonylnickel(0); K₄[Fe(CN)₆] is potassium hexacyanidoferrate(II).',
      ],
    },
    {
      heading: 'Werner’s theory, bonding and magnetic behaviour',
      points: [
        'Werner proposed primary (ionisable) valency and secondary (non-ionisable) valency. A secondary valency of 6 gives an octahedron, 4 gives tetrahedral or square planar, and 2 gives linear geometry.',
        'Valence bond theory: empty metal orbitals mix and accept electron pairs from ligands. CN 6 with strong-field ligands gives d²sp³ (inner orbital, low spin); with weak-field ligands it gives sp³d² (outer orbital, high spin).',
        '[Fe(CN)₆]³⁻ is low spin with one unpaired electron (d²sp³, μ ≈ 1.73 BM). [FeF₆]³⁻ is high spin with five unpaired electrons (sp³d², μ ≈ 5.92 BM).',
        'CN 4 gives sp³ (tetrahedral) or dsp² (square planar). [Ni(CO)₄] is sp³ and diamagnetic; [Ni(CN)₄]²⁻ is dsp² and diamagnetic; [NiCl₄]²⁻ is sp³ and paramagnetic.',
      ],
    },
    {
      heading: 'Isomerism in coordination compounds',
      points: [
        'Geometrical isomerism: cis and trans forms. In square planar [Pt(NH₃)₂Cl₂], the cis form is used as the anticancer drug cisplatin, while the trans form is inactive.',
        'Optical isomerism: [Co(en)₃]³⁺ and cis-[Co(en)₂Cl₂]⁺ are chiral and rotate plane-polarised light in opposite directions.',
        'Linkage isomerism comes from ambidentate ligands such as NO₂⁻ (nitrito-N or nitrito-O) and SCN⁻ (thiocyanato-S or thiocyanato-N).',
        'Ionisation isomerism: [Co(NH₃)₅SO₄]Br and [Co(NH₃)₅Br]SO₄. Hydration isomerism: CrCl₃·6H₂O gives three hydrate isomers. Coordination isomerism: [Co(NH₃)₆][Cr(CN)₆] and [Cr(NH₃)₆][Co(CN)₆].',
      ],
    },
    {
      heading: 'Crystal field theory and applications',
      points: [
        'Crystal field theory: ligand lone pairs repel d electrons and split the five d orbitals into a lower t₂g set and a higher e_g set in an octahedral field. The gap is Δ₀.',
        'Strong-field ligands (CN⁻, CO, NO₂⁻) give a large Δ₀ and low-spin complexes; weak-field ligands (I⁻, Br⁻, Cl⁻, F⁻, H₂O) give small Δ₀ and high-spin complexes. Spectrochemical series: I⁻ < Br⁻ < Cl⁻ < F⁻ < H₂O < NH₃ < en < NO₂⁻ < CN⁻ < CO.',
        'Every complex with at least one unpaired d electron is coloured (d–d transition). The colour observed is complementary to the light absorbed. [Cu(NH₃)₄]²⁺ is deep blue; [Cu(H₂O)₄]²⁺ is pale blue.',
        'Applications: chlorophyll (Mg), haemoglobin (Fe), vitamin B₁₂ (Co); cisplatin for cancer treatment; EDTA⁴⁻ for estimating water hardness; [Ag(NH₃)₂]⁺ in Tollens’ reagent; silver extraction by cyanide leaching.',
      ],
    },
  ],
  callouts: [
    { kind: 'iupac', title: 'IUPAC names to memorise', lines: ['[Co(NH₃)₆]Cl₃ → hexamminecobalt(III) chloride', '[Pt(NH₃)₂Cl₂] → diamminedichloridoplatinum(II)', '[Fe(CN)₆]³⁻ → hexacyanidoferrate(III) ion', '[Cu(NH₃)₄]²⁺ → tetraamminecopper(II) ion'] },
    { kind: 'mechanism', title: 'Ligand substitution and colour change', lines: ['[Cu(H₂O)₄]²⁺ (pale blue) + 4NH₃ → [Cu(NH₃)₄]²⁺ (deep blue) + 4H₂O', 'Add ethyl alcohol to lower solubility and crystallise deep blue [Cu(NH₃)₄]SO₄·H₂O.'] },
    { kind: 'note', title: 'Chelate effect', lines: ['Polydentate ligands form rings with the metal and have a large entropy gain on binding. This makes chelate complexes much more stable than complexes with similar monodentate ligands.'] },
    { kind: 'safety', title: 'Lab safety for coordination chemistry', lines: ['Cyanide salts are extremely toxic. Never acidify a cyanide solution inside the lab; HCN gas is released.', 'Concentrated ammonia is pungent and corrosive. Use it in a fume hood.', 'Wash hands after handling copper and nickel salts; they are harmful if swallowed.'] },
  ],
  glossary: [
    { term: 'Ligand', meaning: 'An ion or molecule that donates one or more lone pairs to a metal and forms a coordinate bond.' },
    { term: 'Coordination number', meaning: 'Number of donor atoms directly bonded to the central metal ion.' },
    { term: 'Ambidentate ligand', meaning: 'A ligand that can bond through either of two different donor atoms, such as NO₂⁻ or SCN⁻.' },
    { term: 'Crystal field splitting', meaning: 'Splitting of degenerate d orbitals into different energy levels in the electric field of ligands.' },
  ],
  examTraps: [
    'In the IUPAC name, the oxidation state of the metal goes in Roman numerals in brackets right after the metal name. For zero oxidation state write (0).',
    'A ligand with two donor atoms but only one bonded at a time is still counted once for coordination number.',
    'Low-spin vs high-spin affects the number of unpaired electrons, the magnetic moment and the colour. Do not count paired electrons as unpaired.',
  ],
  lab: {
    title: 'Virtual lab: preparation of tetraamminecopper(II) sulfate monohydrate',
    objective: 'Prepare deep blue [Cu(NH₃)₄]SO₄·H₂O from copper sulfate and ammonia, and record the colour and yield.',
    apparatus: ['Copper sulfate pentahydrate (5.0 g)', 'Concentrated ammonia solution', 'Ethanol (cold)', 'Beaker (250 mL), glass rod and funnel', 'Filter paper and Büchner funnel', 'Dilute H₂SO₄ (for neutralising excess ammonia)'],
    procedure: [
      'Dissolve 5.0 g of CuSO₄·5H₂O in the minimum volume of water. A pale blue solution is formed.',
      'Add concentrated ammonia dropwise with stirring until the pale blue precipitate of Cu(OH)₂ dissolves to give a deep blue solution.',
      'Add 20 mL of ethanol slowly with stirring to reduce solubility. A deep blue crystalline solid separates.',
      'Filter the crystals on a Büchner funnel, wash with a little cold ethanol, and dry between filter papers.',
      'Weigh the product and note the colour and crystal shape.',
    ],
    observations: [
      { label: 'Initial CuSO₄ solution', expected: 'Pale blue' },
      { label: 'Precipitate with a little ammonia', expected: 'Pale blue gelatinous Cu(OH)₂' },
      { label: 'Excess ammonia', expected: 'Precipitate dissolves; deep blue solution' },
      { label: 'Product after drying', expected: 'Deep blue-violet crystals of [Cu(NH₃)₄]SO₄·H₂O' },
      { label: 'Typical yield', expected: 'about 4–5 g' },
    ],
    formulas: [
      { label: 'Formation', expr: 'Cu²⁺(aq) + 4NH₃(aq) ⇌ [Cu(NH₃)₄]²⁺(aq)' },
      { label: 'With little ammonia', expr: 'Cu²⁺ + 2NH₃ + 2H₂O → Cu(OH)₂↓ + 2NH₄⁺' },
      { label: 'Geometry', expr: '[Cu(NH₃)₄]²⁺ is square planar; Cu²⁺ is d⁹ with one unpaired electron' },
    ],
    errorSources: ['Too much ethanol gives smaller crystals that are hard to filter', 'Excess ammonia not removed makes the product sticky', 'Washing with water dissolves the product', 'Crystals turn pale if ammonia is lost to air on drying'],
    safety: ['Concentrated ammonia is corrosive and its vapour is harmful. Work in a fume hood.', 'Copper sulfate is harmful if swallowed and irritates eyes. Wear goggles and gloves.', 'Ethanol is flammable. Keep it away from flames.'],
    viva: [
      { q: 'Why does the pale blue precipitate dissolve in excess ammonia?', a: 'Ammonia replaces water as a ligand and forms the stable, soluble complex [Cu(NH₃)₄]²⁺, which is deep blue.' },
      { q: 'Why is ethanol added?', a: 'The complex is less soluble in ethanol–water mixtures, so it crystallises out. Ethanol also helps dry the crystals quickly.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'chm5-m1', topic: 'IUPAC naming', question: 'The IUPAC name of [Co(NH₃)₆]Cl₃ is:', options: ['Hexamminecobalt(II) chloride', 'Hexamminecobalt(III) chloride', 'Cobalt hexammine chloride', 'Hexamminecobaltate(III) chloride'], answer: 1, explanation: 'Three Cl⁻ give −3, so Co is +3. Six NH₃ ligands give “hexammine”, so the name is hexamminecobalt(III) chloride.' },
      { id: 'chm5-m2', topic: 'Magnetic behaviour', question: 'Which complex is paramagnetic with one unpaired electron?', options: ['[Fe(CN)₆]³⁻', '[Fe(CN)₆]⁴⁻', '[Co(NH₃)₆]³⁺', '[Ni(CO)₄]'], answer: 0, explanation: 'Fe³⁺ is d⁵. CN⁻ is a strong-field ligand, so [Fe(CN)₆]³⁻ is low spin: t₂g⁵, one unpaired electron. [Fe(CN)₆]⁴⁻ is low-spin d⁶ (0 unpaired).' },
      { id: 'chm5-m3', topic: 'Isomerism', question: 'Cisplatin, the anticancer drug, is:', options: ['trans-[Pt(NH₃)₂Cl₂]', 'cis-[Pt(NH₃)₂Cl₂]', '[Pt(NH₃)₄]Cl₂', '[Co(en)₃]Cl₃'], answer: 1, explanation: 'Only the cis isomer of [Pt(NH₃)₂Cl₂] binds DNA effectively and acts as an anticancer drug. The trans isomer is inactive.' },
      { id: 'chm5-m4', topic: 'Applications', question: 'EDTA⁴⁻ is used in water analysis because it:', options: ['Oxidises Ca²⁺ ions', 'Forms stable 1:1 chelate complexes with Ca²⁺ and Mg²⁺', 'Precipitates chloride ions', 'Changes the pH of hard water to 7'], answer: 1, explanation: 'EDTA is a hexadentate ligand that forms very stable chelates with Ca²⁺ and Mg²⁺. This property is used to estimate water hardness.' },
    ],
    drills: [
      { id: 'chm5-d1', topic: 'IUPAC naming', kind: 'short', question: 'Write the IUPAC name of K₄[Fe(CN)₆] and state its magnetic behaviour.', answer: 'Potassium hexacyanidoferrate(II). Fe is +2 (d⁶). CN⁻ is a strong-field ligand, so the complex is low spin and d²sp³ with no unpaired electrons; it is diamagnetic.' },
      { id: 'chm5-d2', topic: 'VBT', kind: 'short', question: 'Explain why [Ni(CO)₄] is tetrahedral and diamagnetic, while [Ni(CN)₄]²⁻ is square planar and diamagnetic.', answer: '[Ni(CO)₄]: Ni is 0 (3d⁸4s²), sp³ hybridisation gives a tetrahedral shape; 3d electrons pair up (diamagnetic). [Ni(CN)₄]²⁻: Ni²⁺ is 3d⁸, CN⁻ is strong field, so electrons pair and dsp² hybridisation gives a square planar shape; diamagnetic.' },
      { id: 'chm5-d3', topic: 'Isomerism', kind: 'short', question: 'How many geometrical isomers does [Co(NH₃)₄Cl₂]⁺ have? Name them.', answer: 'Two: cis and trans. In cis, the two Cl⁻ are adjacent; in trans, they are opposite each other.' },
    ],
  },
  video: {
    lessonId: 'vid-chem-1',
    hook: 'A single drop of ammonia turns a pale blue copper solution into deep royal blue. That colour is a coordination complex at work.',
    points: ['Ligands and nomenclature', 'Werner’s theory and VBT', 'Isomerism in complexes', 'CFT and real applications'],
  },
};
