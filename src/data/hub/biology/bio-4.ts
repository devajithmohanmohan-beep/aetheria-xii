import type { HubChapter } from '../types';

export const BIO_4: HubChapter = {
  id: 'bio-4',
  subject: 'biology',
  order: 4,
  branch: 'Biotechnology',
  title: 'Biotechnology & Its Applications',
  tagline: 'Recombinant DNA tools, PCR, bioreactors, insulin, gene therapy, Bt crops and biopiracy.',
  notes: [
    {
      heading: 'Principles and tools of genetic engineering',
      points: [
        'Genetic engineering is the manipulation of genes to produce desired products or traits. The three basic steps are: identify and isolate the gene, insert it into a vector with a suitable promoter, transfer the recombinant DNA into a host, and select and maintain the transformed cells.',
        'Restriction enzymes (molecular scissors): cut DNA at specific palindromic sequences, leaving sticky ends. EcoRI (from Escherichia coli RY13) recognises GAATTC and cuts between G and A. Restriction endonuclease cuts inside the DNA; exonuclease removes nucleotides from the ends.',
        'Cloning vector: must have an origin of replication (ori), a selectable marker (antibiotic resistance genes such as ampᴿ, tetᴿ) and unique recognition sites. pBR322 is a common plasmid vector. Agrobacterium tumefaciens Ti plasmid is a natural vector for plant cells; it is disarmed before use.',
        'Host cells: bacteria, yeast, animal or plant cells. Bacterial cells are made competent with CaCl₂ and heat shock so that DNA can enter. Other methods: microinjection, biolistics (gene gun) and disarmed pathogen vectors.',
        'Gel electrophoresis separates DNA fragments by size. Negatively charged DNA moves towards the anode through an agarose gel; smaller fragments move farther. Bands are visualised with ethidium bromide under UV light.',
      ],
    },
    {
      heading: 'PCR, bioreactors and the rDNA workflow',
      points: [
        'Polymerase chain reaction (PCR): denaturation at about 94 °C, annealing of primers at about 50–55 °C, and extension at 72 °C using thermostable Taq polymerase from Thermus aquaticus. Thirty cycles amplify DNA about a billion times (2³⁰).',
        'Isolation of genetic material: bacterial cells are treated with lysozyme; plant cells with cellulase; fungal cells with chitinase. RNA is removed with ribonuclease and protein with protease. DNA is then precipitated with chilled ethanol as fine fibres.',
        'Ligation: DNA fragments with complementary sticky ends are joined by DNA ligase. The recombinant DNA is transferred into the host, and transformed cells are selected using antibiotic markers.',
        'Bioreactor: a large vessel with an agitator (impeller), sparger (for air), oxygen, pH and temperature sensors, sampling ports and a cooling jacket. It gives a sterile environment for large-scale culture.',
        'Downstream processing: separation and purification, quality control, formulation with suitable preservatives, and clinical trials for drugs. The final product must be tested for safety and potency.',
      ],
    },
    {
      heading: 'Applications: medicine and agriculture',
      points: [
        'Human insulin (Humulin, Eli Lilly, 1983): the first genetically engineered insulin. Human insulin has two short polypeptide chains: A chain with 21 amino acids and B chain with 30 amino acids. In the human body, C peptide is removed during maturation. In bacteria, the two chains are produced separately and joined by disulphide bonds.',
        'Gene therapy: correction of a genetic defect by inserting a normal gene into cells. First done in 1990 for ADA (adenosine deaminase) deficiency, which causes SCID. Gene therapy is still experimental and raises ethical concerns.',
        'Molecular diagnosis: PCR detects very low amounts of pathogen DNA or RNA early (for example HIV, hepatitis, tuberculosis). ELISA detects antigens or antibodies, often based on enzyme-linked colour change.',
        'Transgenic animals: animals with foreign genes, used for medicine, vaccines and biological products. Rosie, a transgenic cow, produced human α-lactalbumin-enriched milk. Transgenic mice and sheep are also used as models and for organ transplantation research.',
        'Bt cotton: Bacillus thuringiensis contains cry genes (cryIAc, cryIIAb) that make a crystal protein toxic to bollworm larvae. The gene is inserted into cotton. Bt toxin is activated by the alkaline gut pH of the insect. Pest-resistant crops reduce pesticide use.',
        'RNA interference (RNAi): double-stranded RNA binds and silences a specific mRNA. It is used to protect tobacco from the nematode Meloidogyne incognita. Golden rice is GM rice fortified with β-carotene (vitamin A).',
      ],
    },
    {
      heading: 'Tissue culture, ethics and biopiracy',
      points: [
        'Plant tissue culture: totipotency allows any plant cell to form a whole plant in a nutrient medium with auxins and cytokinins. Micropropagation produces thousands of plants from a small explant; meristem culture gives virus-free plants.',
        'Somaclonal variation is genetic variation in plants regenerated from tissue culture; it can create useful new varieties. Somatic hybridisation fuses protoplasts of different species to form a somatic hybrid (for example pomato from potato and tomato).',
        'Biopiracy: use of another country’s bioresources or traditional knowledge without permission or patent rights. Examples: Basmati rice and neem patents. GEAC (Genetic Engineering Approval Committee) regulates GM research and the release of GM organisms in India.',
        'Ethical issues: human cloning, genetic testing and privacy, bioweapons, release of GM organisms into the environment and the safety of GM foods. The Cartagena Protocol deals with biosafety.',
        'Question types: arrange the steps of rDNA technology in order, explain the role of restriction enzymes and ligase, write the PCR steps with temperatures, and discuss the advantages and risks of transgenic crops.',
      ],
    },
  ],
  callouts: [
    { kind: 'diagram', title: 'Diagram: PCR — three steps per cycle', lines: ['Def: Denaturation (94 °C): the double-stranded template DNA separates into two single strands.', 'Def: Annealing (50–55 °C): short primers bind to the complementary regions on each strand.', 'Def: Extension (72 °C): Taq polymerase adds nucleotides and copies the template.', 'Def: Each cycle doubles the DNA; 30 cycles give about 2³⁰ (more than one billion) copies.', 'Def: Taq polymerase is thermostable because it comes from Thermus aquaticus, a bacterium of hot springs.'] },
    { kind: 'diagram', title: 'Diagram: pBR322 cloning vector', lines: ['Def: ori: origin of replication, controls copy number.', 'Def: ampᴿ: ampicillin resistance gene (selectable marker).', 'Def: tetᴿ: tetracycline resistance gene; insertional inactivation by a foreign gene removes tetracycline resistance and helps to select recombinants.', 'Def: Unique restriction sites such as BamHI, EcoRI, SalI let foreign DNA enter.', 'Def: A vector needs a marker and ori; without them the host cannot be selected or maintained.'] },
    { kind: 'term', title: 'Terminology for full marks', lines: ['Def: Restriction endonuclease: enzyme that cuts double-stranded DNA at a specific palindromic sequence.', 'Def: Sticky ends: single-stranded overhangs produced by staggered cuts; they pair with complementary ends.', 'Def: Competent cell: a cell made able to take up foreign DNA, usually by CaCl₂ treatment.', 'Def: Bioreactor: a vessel for large-scale culture of genetically modified cells with controlled sterile conditions.'] },
    { kind: 'trap', title: 'Exam traps', lines: ['Def: Taq polymerase is used in PCR because it survives high temperature. DNA polymerase from E. coli would be denatured at 94 °C.', 'Def: In gel electrophoresis, DNA moves towards the anode (positive electrode) because it is negatively charged. Smaller fragments move farther.', 'Def: Bt toxin is effective only when it is eaten and activated by the insect’s alkaline gut. It does not kill the bacterium itself.', 'Def: Eli Lilly produced the first genetically engineered insulin in 1983. Do not call it a hormone made by recombinant bacteria without mentioning the two chains and disulphide bonds.'] },
  ],
  glossary: [
    { term: 'Palindrome in DNA', meaning: 'A base sequence that reads the same on both strands when read in the 5′→3′ direction (for example GAATTC and its complement CTTAAG).' },
    { term: 'Vector', meaning: 'A carrier DNA molecule (plasmid, phage or cosmid) that can replicate in a host and carry a foreign gene.' },
    { term: 'Transformation', meaning: 'The process by which a cell takes up and expresses foreign DNA from its surroundings.' },
    { term: 'Biopiracy', meaning: 'Exploitation of biological resources or traditional knowledge without fair payment or permission.' },
  ],
  examTraps: [
    'In PCR, denaturation is at 94 °C, annealing at 50–55 °C and extension at 72 °C. Do not mix the temperatures.',
    'Restriction enzymes cut at specific sites and leave sticky ends. DNA ligase joins the ends. Cuts require Mg²⁺ as a cofactor.',
    'Gel electrophoresis separates fragments by size, not by sequence. Smaller fragments travel farther towards the anode.',
  ],
  lab: {
    title: 'Virtual lab: agarose gel electrophoresis of DNA and PCR amplification',
    objective: 'Separate DNA fragments of known sizes on a virtual agarose gel and calculate the amplification of a gene after a given number of PCR cycles.',
    apparatus: ['Virtual electrophoresis apparatus with agarose gel', 'DNA sample and a DNA ladder (100 bp to 3000 bp)', 'Loading dye, micropipette and power supply (100 V)', 'TBE buffer', 'Ethidium bromide or safer stain and UV transilluminator', 'PCR tube simulator with temperature cycles'],
    procedure: [
      'Prepare a 1% agarose gel and place it in the electrophoresis tank with TBE buffer.',
      'Load the DNA ladder in the first lane and your sample in the next lane using a micropipette. Record the loading order.',
      'Run the gel at 100 V for 45 minutes. In the virtual tank, watch the dye fronts move from the cathode (negative) to the anode (positive).',
      'View the gel under UV. Compare the positions of the sample bands with the ladder bands and estimate the fragment sizes in base pairs.',
      'In the PCR simulator, set the temperatures 94 °C, 55 °C and 72 °C for 30 cycles. Calculate the number of copies after 10, 20 and 30 cycles.',
    ],
    observations: [
      { label: 'Direction of DNA migration', expected: 'From the negative electrode (cathode) to the positive electrode (anode)' },
      { label: 'Smallest fragments', expected: 'Move the farthest down the gel' },
      { label: 'Ladder bands', expected: 'A series of known sizes (for example 100, 500, 1000, 2000 bp)' },
      { label: 'Sample bands', expected: 'Line up with ladder bands of the matching size' },
      { label: 'Copies after 10 PCR cycles', expected: '2¹⁰ = 1024 copies from one template' },
      { label: 'Copies after 30 cycles', expected: '2³⁰ ≈ 1.07 × 10⁹ copies' },
    ],
    formulas: [
      { label: 'PCR amplification', expr: 'Number of copies = 2ⁿ, where n = number of cycles' },
      { label: 'Mobility', expr: 'Smaller fragments travel farther; distance is roughly proportional to 1/log(size)' },
      { label: 'Human insulin chains', expr: 'A chain: 21 amino acids; B chain: 30 amino acids; linked by disulphide bonds' },
      { label: 'Restriction site (EcoRI)', expr: '5′-G↓AATTC-3′ / 3′-CTTAA↑G-5′ → sticky end AATT' },
    ],
    errorSources: ['Loading too much DNA, giving thick smears instead of clear bands', 'Running the gel too long, so small fragments run off the gel', 'Forgotten loading dye, so the sample sinks or floats', 'Using the wrong buffer concentration or voltage, causing heating'],
    safety: ['Ethidium bromide is a mutagen. Wear gloves and handle it in a fume hood; wash hands after use.', 'UV light damages eyes and skin. Use a face shield and never look directly at the transilluminator.', 'The electrophoresis tank uses high voltage. Turn off the power before opening the lid or touching the gel.'],
    viva: [
      { q: 'Why does DNA move towards the anode in gel electrophoresis?', a: 'DNA molecules are negatively charged because of their phosphate groups. In an electric field, they move towards the positive electrode (anode). Smaller fragments move through the gel pores more easily, so they travel farther.' },
      { q: 'Why is Taq polymerase used in PCR?', a: 'PCR needs a DNA polymerase that survives repeated heating at 94 °C during denaturation. Taq polymerase, from the hot-spring bacterium Thermus aquaticus, is heat stable and works best near 72 °C.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'bio4-m1', topic: 'PCR', question: 'The three steps of a PCR cycle in the correct order are:', options: ['Annealing, denaturation, extension', 'Denaturation, annealing, extension', 'Extension, denaturation, annealing', 'Denaturation, extension, annealing'], answer: 1, explanation: 'First the double-stranded DNA is separated at 94 °C (denaturation), then primers bind at 50–55 °C (annealing), and Taq polymerase extends the new strand at 72 °C.' },
      { id: 'bio4-m2', topic: 'Restriction enzymes', question: 'EcoRI cuts DNA at the sequence:', options: ['GAATTC', 'GGATCC', 'AAGCTT', 'GTCGAC'], answer: 0, explanation: 'EcoRI recognises the palindromic sequence 5′-GAATTC-3′ and cuts between G and A, producing sticky ends with the overhang AATT.' },
      { id: 'bio4-m3', topic: 'Bt crops', question: 'Bt toxin in Bt cotton is harmful to insects because it:', options: ['Blocks photosynthesis', 'Is activated by the alkaline pH of the insect gut and damages gut cells', 'Acts as a contact poison on the leaf surface', 'Prevents the insect from laying eggs'], answer: 1, explanation: 'The inactive crystal protein is eaten by the larva. The alkaline pH of the insect gut converts it into the active toxin, which binds gut epithelial cells and creates pores.' },
      { id: 'bio4-m4', topic: 'Insulin', question: 'Human insulin is made of how many polypeptide chains, and what joins them?', options: ['One chain; peptide bond', 'Two chains (A and B); disulphide bonds', 'Two chains; hydrogen bonds', 'Three chains; disulphide bonds'], answer: 1, explanation: 'Mature human insulin has an A chain (21 amino acids) and a B chain (30 amino acids), linked by two interchain disulphide bonds and one intrachain disulphide bond in the A chain.' },
    ],
    drills: [
      { id: 'bio4-d1', topic: 'PCR numerical', kind: 'numerical', question: 'A single DNA molecule is amplified by PCR for 20 cycles. How many copies are produced?', answer: '2²⁰ = 1,048,576 copies (about 1.05 × 10⁶)', working: 'Each cycle doubles the number of molecules. After n cycles, number = 2ⁿ. For n = 20, 2²⁰ = 1,048,576.' },
      { id: 'bio4-d2', topic: 'rDNA steps', kind: 'short', question: 'Arrange the steps of recombinant DNA technology in the correct order: ligation, isolation of DNA, transformation, cutting with restriction enzymes, selection of transformants, bioreactor.', answer: 'Isolation of DNA → cutting with restriction enzymes → ligation (insertion of the gene into the vector) → transformation (transfer into host) → selection of transformants → culture in a bioreactor → downstream processing.' },
      { id: 'bio4-d3', topic: 'Gene therapy', kind: 'short', question: 'What is gene therapy? Give one example.', answer: 'Gene therapy is the correction of a genetic defect by delivering a normal gene into the cells or tissues of a patient. Example: ADA (adenosine deaminase) deficiency causing SCID was treated in 1990 by introducing a functional ADA gene into the patient’s lymphocytes, which were then returned to the body.' },
    ],
  },
  video: {
    lessonId: 'vid-bio-4',
    hook: 'A cut-and-paste job on DNA gave bacteria the ability to make human insulin. That is genetic engineering.',
    points: ['Restriction enzymes, vectors and hosts', 'PCR and gel electrophoresis', 'Insulin, gene therapy and molecular diagnosis', 'Bt crops, RNAi and biopiracy'],
  },
};
