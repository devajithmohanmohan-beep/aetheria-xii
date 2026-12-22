import type { HubChapter } from '../types';

export const BIO_3: HubChapter = {
  id: 'bio-3',
  subject: 'biology',
  order: 3,
  branch: 'Human Welfare & Immunity',
  title: 'Biology & Human Welfare',
  tagline: 'Microbes in human welfare, human health and disease, immunity, AIDS, cancer, drug abuse and food production.',
  notes: [
    {
      heading: 'Microbes in human welfare',
      points: [
        'Microbes in food: Lactobacillus and other lactic acid bacteria (LAB) curdle milk into curd and add vitamin B₁₂. Yeast (Saccharomyces cerevisiae) ferments dough for bread and produces alcohol. Moulds such as Penicillium roqueforti give flavour to cheese; idli–dosa batter is fermented by bacteria and yeast.',
        'Industrially useful products: antibiotics (penicillin from Penicillium notatum, discovered by Fleming, produced by Chain and Florey), citric acid (Aspergillus niger), ethanol (Saccharomyces cerevisiae), butyric acid, lactic acid and enzymes such as pectinase and protease.',
        'Biogas: methanogens such as Methanobacterium produce methane in anaerobic conditions from cow dung and sewage sludge. Biofertilisers include Rhizobium (legume root nodules), Azospirillum and Azotobacter (free-living), Azolla–Anabaena (rice paddy), mycorrhiza (phosphorus absorption) and Bacillus thuringiensis (insect control).',
        'Sewage treatment: primary treatment is physical (filtration and sedimentation); secondary or biological treatment uses aerobic bacteria and flocs in aeration tanks to reduce BOD. Activated sludge is recycled as inoculum; anaerobic sludge digesters produce biogas.',
        'Biocontrol and biofertilisers reduce chemical pesticide use. Baculovirus (NPV) is a species-specific biocontrol agent for insects; ladybird and Trichoderma are used against aphids and plant pathogens; neem and Bacillus thuringiensis are natural pest controls.',
      ],
    },
    {
      heading: 'Human diseases and pathogens',
      points: [
        'Malaria: caused by Plasmodium species (P. vivax, P. malariae, P. falciparum — the most severe, malignant tertian malaria). The vector is the female Anopheles mosquito. The parasite multiplies in the liver and red blood cells; rupture of RBCs releases haemozoin, causing chills and fever.',
        'Typhoid: Salmonella typhi. It spreads through contaminated food and water. Widal test confirms it. Mary Mallon (Typhoid Mary) was a famous carrier who spread the disease through food.',
        'Common diseases: amoebiasis (Entamoeba histolytica from houseflies), ascariasis (Ascaris lumbricoides), filariasis or elephantiasis (Wuchereria bancrofti and W. malayi, vector mosquito), pneumonia (Streptococcus pneumoniae and Haemophilus influenzae), common cold (Rhinovirus), ringworm (Microsporum, Trichophyton, Epidermophyton) and AIDS (HIV).',
        'Prevention and control: personal hygiene, clean drinking water, vector control (pesticides, nets, larvicides), vaccination, and prompt treatment. For malaria, the life cycle in the mosquito and human must be interrupted.',
      ],
    },
    {
      heading: 'Immunity and AIDS',
      points: [
        'Innate immunity is non-specific and present from birth: physical barriers (skin, mucous membranes), physiological barriers (stomach acid, tears), cellular barriers (phagocytes such as neutrophils and macrophages, natural killer cells) and inflammatory response.',
        'Acquired immunity is specific and develops after exposure. It has two branches: B-lymphocytes produce antibodies (humoral or antibody-mediated immunity) and T-lymphocytes mediate cell-mediated immunity. Helper T cells activate B cells and cytotoxic T cells.',
        'Antibody structure: an antibody has two heavy chains and two light chains (H₂L₂). The antigen-binding site is formed by the variable regions. Primary immune response is slow and of low intensity; the secondary response is quick and strong, which is why vaccines work.',
        'Active immunity develops when the body makes its own antibodies (infection or vaccination). Passive immunity is acquired ready-made (maternal antibodies through the placenta and colostrum, or antiserum).',
        'Lymphoid organs: primary (bone marrow, thymus, where lymphocytes mature) and secondary (spleen, lymph nodes, tonsils, Peyer’s patches, MALT). Allergy involves IgE antibodies and histamine released by mast cells; antihistamines reduce symptoms. Autoimmune diseases include rheumatoid arthritis and Hashimoto’s thyroiditis.',
        'AIDS: caused by HIV (a retrovirus with reverse transcriptase). HIV attacks helper T lymphocytes (CD4⁺), weakening immunity. Transmission by sexual contact, infected blood or needles, and from mother to fetus. Diagnosis by ELISA and Western blot. Treatment uses antiretroviral drugs, but there is no cure yet.',
      ],
    },
    {
      heading: 'Cancer, drug abuse and food production',
      points: [
        'Cancer is uncontrolled cell division. A benign tumour stays at its site; a malignant tumour invades and spreads through metastasis. Causes include physical carcinogens (radiation), chemical carcinogens (tobacco, benzopyrene) and biological oncogenic viruses. Genes involved are oncogenes (cancer-causing) and proto-oncogenes (normal growth genes).',
        'Detection and treatment: biopsy, imaging (CT, MRI), monoclonal antibodies; treatment by surgery, radiotherapy, chemotherapy and immunotherapy. Early detection improves the chance of cure.',
        'Drug and alcohol abuse: opioids (morphine from Papaver somniferum, heroin, codeine), cannabinoids (from Cannabis sativa), coca alkaloids (cocaine from Erythroxylum coca). Effects include euphoria, slowed breathing, dependence and withdrawal. Adolescence is a high-risk period; counselling, de-addiction and rehabilitation help.',
        'Improvement in food production: plant breeding steps (germplasm collection, evaluation, hybridisation, selection, testing, release). Green revolution from semi-dwarf, high-yielding wheat and rice. Biofortification improves nutritional quality (for example protein-rich wheat and iron-rich crops). Tissue culture and micropropagation produce disease-free plants.',
        'Animal husbandry: apiculture (beekeeping), poultry farming, fisheries. Inbreeding depression is corrected by outbreeding; MOET (multiple ovulation and embryo transfer) improves herd quality.',
      ],
    },
  ],
  callouts: [
    { kind: 'diagram', title: 'Diagram: life cycle of Plasmodium (malaria)', lines: ['Def: Human stage: sporozoites from mosquito saliva enter blood and then liver cells; they multiply and release merozoites into red blood cells.', 'Def: RBCs rupture, releasing haemozoin (causes fever and chills) and gametocytes.', 'Def: Mosquito stage: female Anopheles ingests gametocytes; fertilisation and development occur in the mosquito gut; sporozoites form and migrate to the salivary glands.', 'Def: Key point: the mosquito is the definitive host (sexual phase) and the human is the intermediate host (asexual phase).'] },
    { kind: 'diagram', title: 'Diagram: antibody structure and immune response', lines: ['Def: Antibody (immunoglobulin): two heavy chains and two light chains, H₂L₂.', 'Def: Variable regions at the tips form the antigen-binding sites (two per antibody).', 'Def: Constant regions determine the class (IgG, IgM, IgA, IgE, IgD).', 'Def: Humoral immunity: B cells → plasma cells → antibodies; cell-mediated immunity: T cells → cytotoxic T cells kill infected cells.'] },
    { kind: 'term', title: 'Terminology for full marks', lines: ['Def: BOD: amount of oxygen consumed by bacteria to oxidise organic matter in water; higher BOD means more pollution.', 'Def: Flocs: masses of aerobic bacteria and fungal hyphae that clarify sewage.', 'Def: Retro virus: a virus with an RNA genome that makes DNA through reverse transcriptase (HIV).', 'Def: Metastasis: spreading of malignant cancer cells to distant organs through the blood.'] },
    { kind: 'trap', title: 'Exam traps', lines: ['Def: The female Anopheles mosquito transmits malaria. The female Aedes mosquito transmits dengue and chikungunya, not malaria.', 'Def: Antibiotics work against bacteria, not against viruses such as those causing common cold or AIDS.', 'Def: Colostrum provides passive immunity through IgA antibodies. It is not active immunity.', 'Def: The malarial parasite reproduces sexually in the mosquito and asexually in humans. Do not reverse the hosts.'] },
  ],
  glossary: [
    { term: 'Immunity', meaning: 'The ability of the body to resist and fight infection and foreign substances.' },
    { term: 'Vaccination', meaning: 'Deliberate introduction of an antigen (or weakened pathogen) to develop adaptive immunity and memory cells.' },
    { term: 'Oncogenes', meaning: 'Genes that can cause cancer when activated or mutated; proto-oncogenes are their normal cell-growth counterparts.' },
    { term: 'Biofortification', meaning: 'Breeding crops to increase their content of vitamins, minerals or proteins for better nutrition.' },
  ],
  examTraps: [
    'Do not confuse innate and acquired immunity. Innate is non-specific and present at birth; acquired is specific and develops after exposure.',
    'In malaria, the sexual cycle occurs in the mosquito. The human is the intermediate host where asexual reproduction occurs.',
    'For sewage treatment, primary treatment is physical removal of solids; secondary treatment is biological oxidation that reduces BOD.',
    'Antibiotics are effective against bacterial infections. They do not kill viruses; misuse creates antibiotic resistance.',
  ],
  lab: {
    title: 'Virtual lab: microbial staining and identification of bacteria',
    objective: 'Observe the shape and arrangement of common bacteria under a virtual microscope and classify them by Gram staining.',
    apparatus: ['Virtual compound microscope (oil-immersion lens)', 'Curd or water sample', 'Glass slide, inoculating loop and Bunsen burner', 'Crystal violet, Gram’s iodine, 95% ethanol and safranin stain', 'Wash bottle, blotting paper and autoclave'],
    procedure: [
      'Prepare a thin smear of the sample (dilute curd in water) on a clean, grease-free slide. Air-dry and heat-fix quickly.',
      'Cover the smear with crystal violet for 1 minute, then wash gently with water.',
      'Add Gram’s iodine for 30 seconds, then decolourise with 95% ethanol for 10–20 seconds and wash.',
      'Counterstain with safranin for 30 seconds, wash, blot dry and observe under the virtual microscope at 100× oil immersion.',
      'Record the shape (coccus, bacillus, spirillum, vibrio) and the Gram reaction (purple = Gram-positive, pink/red = Gram-negative).',
    ],
    observations: [
      { label: 'Lactobacillus in curd (Gram stain)', expected: 'Gram-positive rod-shaped bacteria (purple)' },
      { label: 'Colour of Gram-positive bacteria', expected: 'Purple (retain crystal violet)' },
      { label: 'Colour of Gram-negative bacteria', expected: 'Pink/red (take up safranin)' },
      { label: 'Old culture or dead cells', expected: 'May stain Gram-negative or unevenly' },
      { label: 'Shape of common bacteria', expected: 'Cocci (spherical), bacilli (rod), spirilla (spiral), vibrio (comma)' },
    ],
    formulas: [
      { label: 'Gram-positive', expr: 'Thick peptidoglycan wall retains crystal violet–iodine complex (purple)' },
      { label: 'Gram-negative', expr: 'Thin peptidoglycan; alcohol removes violet, counterstain safranin gives pink' },
      { label: 'BOD relation', expr: 'BOD ∝ organic load in water; higher BOD = more pollution' },
    ],
    errorSources: ['Over-decolourisation makes Gram-positive cells look pink', 'Smear too thick, so light cannot pass through', 'Heat-fixing too strongly distorts cell shape', 'Old cultures give variable and misleading staining'],
    safety: ['Do not touch bacterial cultures or smear slides with bare hands. Wear gloves.', 'Ethanol is flammable; keep it away from the Bunsen flame.', 'Do not open culture plates near the face. Autoclave contaminated material before disposal.'],
    viva: [
      { q: 'Why do Gram-positive bacteria stain purple?', a: 'They have a thick peptidoglycan cell wall. After crystal violet and iodine form a complex inside the cell, ethanol cannot easily remove it, so the cells stay purple.' },
      { q: 'Why a heat-fixed smear and not a wet mount for staining?', a: 'Heat fixation kills the bacteria, attaches them to the slide and makes the cells permeable to stains, so the shape and Gram reaction can be seen clearly.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'bio3-m1', topic: 'Microbes in human welfare', question: 'The antibiotic penicillin is obtained from:', options: ['Penicillium notatum', 'Aspergillus niger', 'Saccharomyces cerevisiae', 'Methanobacterium'], answer: 0, explanation: 'Penicillin was discovered by Alexander Fleming from the mould Penicillium notatum. Aspergillus niger gives citric acid; yeast gives ethanol.' },
      { id: 'bio3-m2', topic: 'Malaria', question: 'Malaria is caused by Plasmodium and transmitted by:', options: ['Male Anopheles mosquito', 'Female Anopheles mosquito', 'Female Aedes mosquito', 'Housefly'], answer: 1, explanation: 'The female Anopheles mosquito is the vector of malaria. It needs a blood meal for egg development and transmits sporozoites from its salivary glands.' },
      { id: 'bio3-m3', topic: 'Immunity', question: 'Antibodies are produced by:', options: ['T-lymphocytes', 'B-lymphocytes (plasma cells)', 'Macrophages', 'Neutrophils'], answer: 1, explanation: 'B-lymphocytes differentiate into plasma cells, which secrete antibodies. T cells mediate cell-mediated immunity.' },
      { id: 'bio3-m4', topic: 'AIDS', question: 'HIV mainly destroys:', options: ['Red blood cells', 'Helper T-lymphocytes (CD4⁺)', 'B-lymphocytes', 'Neutrophils'], answer: 1, explanation: 'HIV attaches to CD4 receptors on helper T cells and multiplies inside them. Their destruction weakens the whole immune system.' },
    ],
    drills: [
      { id: 'bio3-d1', topic: 'Immunity', kind: 'short', question: 'Differentiate between active and passive immunity with one example each.', answer: 'Active immunity: the body produces its own antibodies after exposure to an antigen; long-lasting; example: vaccination against measles or immunity after infection. Passive immunity: ready-made antibodies are given from outside; short-lived; example: maternal antibodies to the fetus through the placenta, or antitetanus serum.' },
      { id: 'bio3-d2', topic: 'Cancer', kind: 'short', question: 'What is metastasis? Why is it dangerous?', answer: 'Metastasis is the spread of malignant cancer cells from the primary tumour to distant parts of the body through the blood or lymph. It makes cancer hard to treat because secondary tumours form in many organs.' },
      { id: 'bio3-d3', topic: 'Drug abuse', kind: 'short', question: 'Name the plant source of (a) morphine and (b) cocaine, and state one harmful effect of each.', answer: '(a) Morphine comes from the opium poppy Papaver somniferum. It depresses the central nervous system; overdose causes slowed breathing and coma, and it is highly addictive. (b) Cocaine comes from the coca plant Erythroxylum coca. It stimulates the CNS, raises blood pressure and heart rate, and causes severe addiction and anxiety.' },
    ],
  },
  video: {
    hook: 'A tiny mould contaminated a petri dish and killed the bacteria around it. That accident gave medicine its first antibiotic.',
    points: ['Microbes in food, biogas and sewage treatment', 'Malaria, typhoid and other pathogens', 'Immunity and the structure of antibodies', 'AIDS, cancer and drug abuse'],
  },
};
