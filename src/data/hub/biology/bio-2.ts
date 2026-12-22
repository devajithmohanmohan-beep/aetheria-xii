import type { HubChapter } from '../types';

export const BIO_2: HubChapter = {
  id: 'bio-2',
  subject: 'biology',
  order: 2,
  branch: 'Genetics & Evolution',
  title: 'Genetics & Evolution',
  tagline: 'Mendel’s laws, linkage, sex determination, molecular basis of inheritance, lac operon and evolution.',
  notes: [
    {
      heading: 'Mendelian inheritance and its extensions',
      points: [
        'Mendel’s laws: law of dominance, law of segregation (alleles separate during gamete formation), and law of independent assortment (genes on different chromosomes assort independently).',
        'Monohybrid cross: phenotypic ratio 3 : 1, genotypic ratio 1 : 2 : 1. Dihybrid cross: 9 : 3 : 3 : 1. A test cross with the recessive parent identifies the genotype of a dominant individual.',
        'Incomplete dominance: the heterozygote shows an intermediate phenotype. Antirrhinum (snapdragon) flower colour gives red : pink : white = 1 : 2 : 1. Codominance: both alleles express, as in AB blood group (I^A and I^B).',
        'Multiple alleles: the ABO blood group has three alleles I^A, I^B and i, giving four blood groups and six genotypes. Pleiotropy: one gene affects many traits, as in phenylketonuria and sickle-cell anaemia.',
        'Polygenic inheritance: a trait is controlled by many genes, with additive effects. Human skin colour and kernel colour in wheat are examples. The distribution of phenotypes is continuous.',
      ],
    },
    {
      heading: 'Linkage, sex determination and genetic disorders',
      points: [
        'Sutton and Boveri proposed the chromosomal theory of inheritance. Morgan showed linkage in Drosophila: genes on the same chromosome tend to stay together in inheritance. Recombination frequency is inversely related to the distance between genes.',
        'Sex determination: XX–XY in humans (female XX, male XY), XX–XO in grasshoppers, ZZ–ZW in birds. In humans, the father determines the sex of the child because he contributes either X or Y.',
        'Mendelian disorders: haemophilia and red–green colour blindness are X-linked recessive, so males are affected more often. Sickle-cell anaemia is autosomal recessive: glutamic acid at the sixth position of the β-globin chain is replaced by valine in HbS.',
        'Sickle-cell anaemia: homozygous HbS/HbS shows the disease; heterozygotes are carriers and are protected against malaria. The HbA and HbS alleles are codominant at the molecular level.',
        'Chromosomal disorders: Down syndrome (trisomy of 21, 47 chromosomes), Klinefelter syndrome (XXY, 47), Turner syndrome (XO, 45). Thalassaemia is a quantitative defect with reduced globin chain synthesis.',
      ],
    },
    {
      heading: 'Molecular basis of inheritance',
      points: [
        'DNA is a double helix with two antiparallel strands of deoxyribonucleotides. Adenine pairs with thymine by two hydrogen bonds and guanine with cytosine by three. The helix has a rise of 0.34 nm per base pair and a pitch of 3.4 nm (10 base pairs).',
        'DNA packaging: negatively charged DNA winds around positively charged histone octamers to form nucleosomes (about 200 bp), which pack into chromatin fibres. Meselson and Stahl proved semi-conservative replication using ¹⁵N in E. coli.',
        'Transcription in bacteria: RNA polymerase transcribes a gene from a promoter to a terminator. Initiation needs the sigma (σ) factor. RNA processing (splicing, capping, tailing) is needed in eukaryotes.',
        'The genetic code is triplet, degenerate and nearly universal. AUG is the start codon and also codes for methionine; UAA, UAG and UGA are stop codons. tRNA carries an anticodon loop and is called the adapter molecule.',
        'The lac operon contains structural genes z (β-galactosidase), y (permease) and a (transacetylase), plus promoter and operator. Lactose acts as the inducer; it binds the repressor and allows transcription. A mutation in the repressor gene (i) causes constitutive expression.',
        'DNA fingerprinting uses VNTR (variable number tandem repeats) and Southern blotting. The Human Genome Project (completed 2003) found about 3 × 10⁹ base pairs and roughly 30,000 genes; only about 1.5% of the genome codes for proteins.',
      ],
    },
    {
      heading: 'Evolution and population genetics',
      points: [
        'Evidence for evolution: fossils (paleontology), homologous organs (same structure, different function, e.g. forelimbs), analogous organs (different structure, same function, e.g. wings of butterfly and bird), embryology and biochemical similarities.',
        'Darwin’s theory of natural selection: variations exist in populations, some are inherited, more individuals are born than can survive, and individuals with favourable variations leave more offspring (fitness).',
        'Hardy–Weinberg principle: in a large, randomly mating population with no mutation, migration or selection, allele frequencies stay constant and p² + 2pq + q² = 1.',
        'Factors that change allele frequencies: gene migration (gene flow), genetic drift (sudden change in a small population, founder effect), mutation, genetic recombination and natural selection.',
        'Types of natural selection: stabilising (favours the mean), directional (shifts the mean) and disruptive (favours both extremes). Adaptive radiation produced Darwin’s finches and Australian marsupials.',
        'Human evolution: Dryopithecus and Ramapithecus (15 mya), Australopithecus (3–4 mya), Homo habilis (2 mya, 650–800 cc), Homo erectus (1.5 mya, 900 cc), Neanderthal (1400 cc), Homo sapiens (arose in Africa, spread across continents).',
      ],
    },
  ],
  callouts: [
    { kind: 'diagram', title: 'Diagram: dihybrid cross (round yellow × wrinkled green)', lines: ['Def: Parents: RRYY (round, yellow) × rryy (wrinkled, green). F₁: RrYy (round, yellow).', 'Def: F₁ gametes: RY, Ry, rY, ry in equal numbers (1:1:1:1).', 'Def: Punnett square 4 × 4 gives 9 round-yellow : 3 round-green : 3 wrinkled-yellow : 1 wrinkled-green.', 'Def: Law of independent assortment holds because the two gene pairs lie on different chromosomes.'] },
    { kind: 'diagram', title: 'Diagram: lac operon', lines: ['Def: Regulatory gene i → repressor protein (binds operator when lactose is absent → transcription off).', 'Def: Promoter: binding site for RNA polymerase.', 'Def: Operator: binding site for repressor.', 'Def: Structural genes z (β-galactosidase), y (permease), a (transacetylase).', 'Def: Inducer (lactose/allolactose) binds the repressor → transcription on.'] },
    { kind: 'term', title: 'Terminology for full marks', lines: ['Def: Recombination frequency: percentage of recombinant offspring; 1% recombination = 1 map unit (centimorgan).', 'Def: Codominance: both alleles express fully in the heterozygote (AB blood group).', 'Def: Genetic drift: random change in allele frequency in a small population.', 'Def: Fitness: reproductive success of an individual relative to others in the population.'] },
    { kind: 'trap', title: 'Exam traps', lines: ['Def: In incomplete dominance the heterozygote is intermediate (pink); in codominance both phenotypes appear side by side (AB blood group). Do not mix them.', 'Def: Haemophilia is X-linked recessive. A carrier mother (X^H X^h) can pass it to sons, who are then affected.', 'Def: In the lac operon, the repressor is made by the i gene and acts only when lactose is absent. Lactose is the inducer.', 'Def: Hardy–Weinberg applies only to large populations with random mating and no selection, mutation or migration. Do not apply it to a small isolated group with drift.'] },
  ],
  glossary: [
    { term: 'Allele', meaning: 'One of the alternative forms of a gene at a given locus.' },
    { term: 'Linkage', meaning: 'The tendency of genes located on the same chromosome to be inherited together.' },
    { term: 'Triplet codon', meaning: 'A sequence of three nucleotides in mRNA that specifies one amino acid or a stop signal.' },
    { term: 'Genetic drift', meaning: 'A random change in allele frequencies, important in small populations (founder effect, bottleneck effect).' },
  ],
  examTraps: [
    'Do not use Punnett squares for linked genes as if they assort independently. Linked genes produce fewer recombinants than expected.',
    'DNA replication is semi-conservative: each new molecule has one old strand and one new strand. This was proved by the Meselson–Stahl experiment.',
    'Sickle-cell anaemia is caused by a single base substitution (GAG → GUG) in the β-globin gene, which changes glutamic acid to valine. It is not a chromosomal disorder.',
  ],
  lab: {
    title: 'Virtual lab: monohybrid and dihybrid cross simulator with chi-square test',
    objective: 'Simulate monohybrid and dihybrid crosses in pea plants, count offspring phenotypes and test the observed ratio against the expected ratio using chi-square.',
    parameters: ['Monohybrid: Tt × Tt (tall × tall); dihybrid: RrYy × RrYy; sample size 1000 offspring'],
    apparatus: ['Virtual Punnett square generator', 'Pea plant trait selector (height, seed shape, seed colour)', 'Offspring counter (tall/dwarf, round/wrinkled, yellow/green)', 'Chi-square calculator and table of critical values (df = 1, α = 0.05, critical χ² = 3.84)'],
    procedure: [
      'Select the monohybrid cross Tt × Tt. Generate 1000 offspring and record the number of tall and dwarf plants.',
      'Calculate the expected numbers for a 3 : 1 ratio: 750 tall and 250 dwarf.',
      'Compute χ² = Σ (O − E)²/E. Compare with the critical value 3.84 at 1 degree of freedom. A smaller χ² means the observed data fit the 3 : 1 ratio.',
      'Select the dihybrid cross RrYy × RrYy. Generate 1000 offspring and count the four phenotypes.',
      'Calculate the expected numbers for 9 : 3 : 3 : 1 and compute χ². Check that the data fit the 9 : 3 : 3 : 1 ratio.',
    ],
    observations: [
      { label: 'Monohybrid: tall : dwarf (1000 offspring)', expected: 'about 750 : 250 (3 : 1)' },
      { label: 'Monohybrid χ²', expected: 'Small (less than 3.84) → data fit 3 : 1' },
      { label: 'Dihybrid expected numbers', expected: 'Round-yellow 562.5, round-green 187.5, wrinkled-yellow 187.5, wrinkled-green 62.5' },
      { label: 'Dihybrid observed numbers', expected: 'Close to the expected values, with small random deviations' },
      { label: 'Dihybrid χ² (df = 3)', expected: 'Below the critical value (7.82) → data fit 9 : 3 : 3 : 1' },
      { label: 'Test cross Tt × tt', expected: '1 tall : 1 dwarf (1 : 1)' },
    ],
    formulas: [
      { label: 'Monohybrid ratio', expr: 'Tt × Tt → 3 tall : 1 dwarf; genotypes 1 TT : 2 Tt : 1 tt' },
      { label: 'Dihybrid ratio', expr: 'RrYy × RrYy → 9 : 3 : 3 : 1' },
      { label: 'Test cross', expr: 'Tt × tt → 1 tall : 1 dwarf' },
      { label: 'Chi-square', expr: 'χ² = Σ (O − E)² / E; df = number of classes − 1' },
      { label: 'Hardy–Weinberg', expr: 'p² + 2pq + q² = 1; p + q = 1' },
    ],
    errorSources: ['Small sample size gives random deviations that fail the chi-square test', 'Wrong expected ratio (forgetting to multiply by the total number)', 'Counting phenotypes inaccurately when traits overlap', 'Using the wrong degrees of freedom'],
    safety: ['Use a large sample size for a reliable ratio; small samples vary a lot by chance.', 'Accept the hypothesis when χ² is less than the critical value. Do not say the ratio is “exactly” 3 : 1; it is a statistical fit.', 'Keep the counts in a clear table with observed and expected values side by side.'],
    viva: [
      { q: 'Why is the F₂ phenotypic ratio 3 : 1 in a monohybrid cross but 9 : 3 : 3 : 1 in a dihybrid cross?', a: 'For one gene, only one allele is dominant, so three of the four genotype combinations show the dominant trait. For two independent genes, the two 3 : 1 ratios multiply: (3 : 1) × (3 : 1) = 9 : 3 : 3 : 1.' },
      { q: 'What does a chi-square test tell you in genetics?', a: 'It measures how far the observed numbers are from the expected Mendelian ratio. If χ² is less than the critical value, the deviation is small enough to be due to chance, so the data fit the expected ratio.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'bio2-m1', topic: 'Mendelian ratios', question: 'In a dihybrid cross between two heterozygous individuals (RrYy × RrYy), the F₂ phenotypic ratio is:', options: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '1 : 1 : 1 : 1'], answer: 2, explanation: 'Two independent gene pairs assort independently. F₁ gametes are RY, Ry, rY and ry in equal numbers, giving 9 round-yellow : 3 round-green : 3 wrinkled-yellow : 1 wrinkled-green.' },
      { id: 'bio2-m2', topic: 'Sickle-cell anaemia', question: 'Sickle-cell anaemia is caused by the substitution of:', options: ['Valine by glutamic acid at position 6 of the β chain', 'Glutamic acid by valine at position 6 of the β chain', 'Glutamic acid by valine at position 6 of the α chain', 'Lysine by valine at position 6 of the β chain'], answer: 1, explanation: 'In HbS, glutamic acid at the sixth position of the β-globin chain is replaced by valine because of a single base substitution GAG → GUG.' },
      { id: 'bio2-m3', topic: 'Sex-linked inheritance', question: 'Haemophilia in humans is inherited as:', options: ['Autosomal dominant', 'Autosomal recessive', 'X-linked recessive', 'Y-linked'], answer: 2, explanation: 'The haemophilia allele is recessive and lies on the X chromosome. Males with one affected X are affected because they have no second X to mask it.' },
      { id: 'bio2-m4', topic: 'lac operon', question: 'In the lac operon, the inducer is:', options: ['Glucose', 'Lactose (allolactose)', 'Galactose', 'Repressor protein'], answer: 1, explanation: 'Lactose (through its isomer allolactose) binds the repressor protein and stops it from binding the operator, so transcription of z, y and a begins.' },
    ],
    drills: [
      { id: 'bio2-d1', topic: 'Hardy–Weinberg', kind: 'numerical', question: 'In a population at Hardy–Weinberg equilibrium, 4% of individuals are homozygous recessive (aa). Find the frequency of the dominant allele A.', answer: 'p = 0.8 (80%)', working: 'q² = 0.04 → q = 0.2. Since p + q = 1, p = 1 − 0.2 = 0.8. The frequency of heterozygotes is 2pq = 2 × 0.8 × 0.2 = 0.32 (32%).' },
      { id: 'bio2-d2', topic: 'Blood groups', kind: 'short', question: 'A man with blood group AB marries a woman with blood group O. What blood groups can their children have?', answer: 'Blood group A (genotype I^A i) or blood group B (genotype I^B i), each with probability 1/2. No child can be AB or O.', working: 'Father I^A I^B × mother ii. Gametes: father I^A or I^B; mother i. Offspring: I^A i (A) and I^B i (B) in 1 : 1 ratio.' },
      { id: 'bio2-d3', topic: 'Molecular genetics', kind: 'short', question: 'State the salient features of the genetic code.', answer: 'The code is triplet (3 bases per codon), degenerate (more than one codon for some amino acids), specific (AUG always methionine), nearly universal, non-overlapping and comma-less. AUG is the start codon; UAA, UAG and UGA are stop codons.' },
    ],
  },
  video: {
    lessonId: 'vid-bio-1',
    hook: 'One letter of DNA changed, and a red blood cell bends into a sickle. That single change explains a whole disease.',
    points: ['Mendel’s laws and deviations', 'Chromosomal disorders and pedigree analysis', 'DNA replication, transcription and translation', 'Hardy–Weinberg and natural selection'],
  },
};
