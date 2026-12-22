/* Biology question generators — curated facts plus data-based numerical items. */
import { ChapterGen, Rng, facts, fmtNum, type Tier, type FactRow } from './core';
import { BIO3_FACTS } from './bio3facts';
import { BIO1_FACTS } from './bio1facts';

const nm = (g: ChapterGen, topic: string, q: string, v: number, ex: string, unit = '', tier: Tier = 'application'): boolean =>
  g.numerical(topic, q, v, ex, { unit, tier });
const mm = (g: ChapterGen, topic: string, q: string, correct: string, wrong: string[], ex: string, tier: Tier = 'board'): boolean =>
  g.mcq(topic, q, correct, wrong, ex, { tier });

export const BIOLOGY_GEN: Record<string, (g: ChapterGen, rng: Rng) => void> = {};

/* ---------------------------------------------------------------- bio-1 Reproduction */
BIOLOGY_GEN['bio-1'] = (g, rng) => {
  for (let i = 0; i < 14; i++) {
    const n = rng.int(2, 30);
    nm(g, 'Microsporogenesis', `How many pollen grains are formed from ${n} microspore mother cells?`, 4 * n, `Each microspore mother cell undergoes meiosis to form 4 microspores (pollen grains): 4 × ${n} = ${4 * n}.`, '', 'application');
    nm(g, 'Spermatogenesis', `How many spermatozoa are formed from ${n} primary spermatocytes?`, 4 * n, `Each primary spermatocyte completes meiosis to give 4 spermatozoa: 4 × ${n} = ${4 * n}.`, '', 'application');
  }
  for (let i = 0; i < 14; i++) {
    const n = rng.int(2, 25);
    nm(g, 'Male gametophyte', `How many male gametes are formed from ${n} pollen grains?`, 2 * n, `Each pollen grain produces 2 male gametes by division of the generative cell: 2 × ${n} = ${2 * n}.`, '', 'application');
    nm(g, 'Megasporogenesis', `How many embryo sacs are formed from ${n} megaspore mother cells?`, n, `Each megaspore mother cell gives one functional megaspore, which forms one embryo sac. So ${n} MMCs give ${n} embryo sacs.`, '', 'application');
  }
  for (let i = 0; i < 14; i++) {
    const twoN = rng.pick([16, 24, 32, 36, 46, 48, 64, 78]);
    nm(g, 'Ploidy', `A diploid organism has 2n = ${twoN}. How many chromosomes are present in a gamete?`, twoN / 2, `A gamete is haploid (n): 2n = ${twoN} gives n = ${twoN / 2}.`, '', 'foundation');
    nm(g, 'Ploidy', `A diploid organism has 2n = ${twoN}. How many chromosomes are present in the primary spermatocyte?`, twoN, `The primary spermatocyte is diploid (2n), so it has ${twoN} chromosomes.`, '', 'foundation');
  }
  for (let i = 0; i < 12; i++) {
    const n = rng.int(2, 8);
    nm(g, 'Mitosis', `Starting with one cell, how many cells are formed after ${n} mitotic divisions?`, 2 ** n, `Each mitotic division doubles the cell number: 2^${n} = ${2 ** n} cells.`, '', 'application');
    const c = rng.int(2, 20);
    nm(g, 'Meiosis', `How many cells are formed when ${c} cells each complete meiosis?`, 4 * c, `Each cell gives 4 haploid cells after meiosis: 4 × ${c} = ${4 * c}.`, '', 'application');
  }
  for (let i = 0; i < 12; i++) {
    const L = rng.int(24, 32);
    nm(g, 'Menstrual cycle', `A woman has a menstrual cycle of ${L} days. On which day of the cycle does ovulation normally occur?`, L - 14, `The luteal phase is about 14 days, so ovulation occurs around day ${L} − 14 = ${L - 14}.`, '', 'application');
    const d = rng.int(7, 70);
    nm(g, 'Gestation', `A pregnancy lasts ${d} days. How many weeks is that (2 decimal places)?`, d / 7, `${d}/7 = ${fmtNum(d / 7, 2)} weeks.`, 'weeks', 'foundation');
  }
  for (let i = 0; i < 8; i++) {
    const n = rng.int(2, 15);
    nm(g, 'Oogenesis', `How many polar bodies are formed in total when ${n} primary oocytes complete meiosis?`, n, `Each primary oocyte completes meiosis to form 1 ovum and 1 (first) polar body; the first polar body may divide, but one functional ovum and one polar body are counted per oocyte. So ${n} polar bodies form (excluding division of the first polar body).`, 'application');
  }
  const ploidy: [string, string, string[]][] = [
    ['antipodal cell', 'n', ['2n', '3n', '4n']],
    ['primary endosperm nucleus', '3n', ['2n', 'n', '4n']],
    ['zygote', '2n', ['n', '3n', '4n']],
    ['nucellus', '2n', ['n', '3n', '4n']],
    ['synergid', 'n', ['2n', '3n', '4n']],
    ['perisperm', '2n', ['n', '3n', '4n']],
    ['endosperm of coconut water', '3n', ['2n', 'n', '4n']],
    ['polar nuclei', 'n', ['2n', '3n', '4n']],
  ];
  ploidy.forEach((r) => mm(g, 'Ploidy', `The ploidy of the ${r[0]} in a typical angiosperm is:`, r[1], r[2], `In angiosperms the ${r[0]} is ${r[1]}.`, 'foundation'));
  for (let i = 0; i < 8; i++) {
    const n = rng.int(5, 40);
    nm(g, 'Double fertilisation', `In ${n} fertilised embryo sacs, how many triploid primary endosperm nuclei are formed?`, n, `Each embryo sac undergoes double fertilisation and forms one triploid primary endosperm nucleus: ${n}.`, '', 'application');
  }
  facts(g, BIO1_FACTS, 'Reproduction:');
};

/* ---------------------------------------------------------------- bio-2 Genetics & Evolution */
BIOLOGY_GEN['bio-2'] = (g, rng) => {
  for (let i = 0; i < 12; i++) {
    const N = rng.int(2, 20) * 4;
    nm(g, 'Monohybrid cross', `In a monohybrid cross, ${N} F₂ plants are produced. How many are expected to show the dominant phenotype?`, (3 * N) / 4, `Dominant phenotype fraction = 3/4, so ${N} × 3/4 = ${(3 * N) / 4}.`, '', 'application');
    nm(g, 'Monohybrid cross', `In a monohybrid cross, ${N} F₂ plants are produced. How many are expected to be heterozygous?`, N / 2, `Heterozygotes are 2/4 = 1/2 of F₂: ${N}/2 = ${N / 2}.`, '', 'application');
  }
  for (let i = 0; i < 12; i++) {
    const N = rng.int(2, 15) * 16;
    nm(g, 'Dihybrid cross', `In a dihybrid cross, ${N} F₂ plants are produced. How many are expected to show both dominant phenotypes?`, (9 * N) / 16, `Both dominant fraction = 9/16, so ${N} × 9/16 = ${(9 * N) / 16}.`, '', 'application');
    nm(g, 'Dihybrid cross', `In a dihybrid cross, ${N} F₂ plants are produced. How many are expected to show both recessive phenotypes?`, N / 16, `Double recessive fraction = 1/16, so ${N}/16 = ${N / 16}.`, '', 'application');
  }
  for (let i = 0; i < 12; i++) {
    const n = rng.int(1, 6);
    nm(g, 'Gamete types', `An organism is heterozygous for ${n} independently assorting gene pairs. How many types of gametes can it form?`, 2 ** n, `Number of gamete types = 2^n = 2^${n} = ${2 ** n}.`, '', 'application');
  }
  for (let i = 0; i < 12; i++) {
    const n = rng.int(2, 30);
    nm(g, 'Genetic code', `How many codons are needed to code for a polypeptide of ${n} amino acids (not counting the stop codon)?`, n, `Each amino acid is coded by one codon, so ${n} amino acids need ${n} codons.`, '', 'application');
    nm(g, 'Genetic code', `How many nucleotides are needed to code for ${n} amino acids (not counting the stop codon)?`, 3 * n, `Each codon has 3 nucleotides: 3 × ${n} = ${3 * n} nucleotides.`, '', 'application');
  }
  for (let i = 0; i < 12; i++) {
    const a = rng.int(10, 34);
    nm(g, 'Base pairing', `In a double-stranded DNA segment, adenine makes up ${a}% of the bases. What percentage of the bases is guanine?`, (100 - 2 * a) / 2, `A = T = ${a}%, so G + C = ${100 - 2 * a}% and G = C = ${fmtNum((100 - 2 * a) / 2, 2)}%.`, '%', 'hots');
  }
  for (let i = 0; i < 12; i++) {
    const q = rng.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6]);
    const q2 = q * q;
    nm(g, 'Hardy–Weinberg', `In a Hardy–Weinberg population, the recessive allele frequency is q = ${q}. Find the frequency of recessive homozygotes.`, q2, `Recessive homozygote frequency = q² = ${q}² = ${fmtNum(q2, 4)}.`, '', 'hots');
    nm(g, 'Hardy–Weinberg', `In a Hardy–Weinberg population, the recessive allele frequency is q = ${q}. Find the frequency of carriers (heterozygotes).`, 2 * q * (1 - q), `p = 1 − q = ${fmtNum(1 - q, 2)}. Carrier frequency = 2pq = 2×${fmtNum(1 - q, 2)}×${q} = ${fmtNum(2 * q * (1 - q), 4)}.`, '', 'hots');
    nm(g, 'Hardy–Weinberg', `In a Hardy–Weinberg population, the recessive allele frequency is q = ${q}. Find the dominant allele frequency p.`, 1 - q, `p = 1 − q = 1 − ${q} = ${fmtNum(1 - q, 2)}.`, '', 'foundation');
  }
  for (let i = 0; i < 12; i++) {
    const q = rng.int(1, 9) / 100;
    const affected = q * q;
    const carriers = 2 * q * (1 - q);
    const ratio = carriers / affected;
    nm(g, 'Hardy–Weinberg (population)', `An autosomal recessive disease affects ${fmtNum(q * 100, 2)}% of a Hardy–Weinberg population. Find the ratio of carriers to affected individuals (2 decimal places).`, ratio, `q² = ${fmtNum(affected, 4)}, so q = ${q}. Carriers = 2pq = ${fmtNum(carriers, 4)}; ratio = ${fmtNum(carriers, 4)}/${fmtNum(affected, 4)} = ${fmtNum(ratio, 2)}.`, '', 'hots');
  }
  const factsList: FactRow[] = BIO2_FACTS;
  facts(g, factsList, 'Genetics and evolution:');
};

/* ---------------------------------------------------------------- bio-3 Human welfare */
BIOLOGY_GEN['bio-3'] = (g) => {
  facts(g, BIO3_FACTS, 'Biology and human welfare:');
};

/* ---------------------------------------------------------------- bio-4 Biotechnology */
BIOLOGY_GEN['bio-4'] = (g, rng) => BIO4(g, rng);

/* ---------------------------------------------------------------- bio-5 Ecology */
BIOLOGY_GEN['bio-5'] = (g, rng) => BIO5(g, rng);

/* Fact banks are defined below. */
const BIO2_FACTS: FactRow[] = [
  ['Law of segregation', 'Mendelian genetics', 'Alleles of a gene separate during gamete formation so that each gamete receives only one allele of each gene.', 'Alleles of a gene blend in the offspring so that the offspring shows an intermediate trait.', 'Both alleles of a gene enter every gamete together.', 'Genes on different chromosomes are always inherited together.'],
  ['Law of independent assortment', 'Mendelian genetics', 'Genes located on different chromosomes assort independently of one another during gamete formation.', 'Genes on the same chromosome always assort independently.', 'Alleles of one gene separate only after fertilisation.', 'All genes of an organism are inherited as one unit.'],
  ['Test cross', 'Mendelian genetics', 'Crossing an individual showing a dominant phenotype with a homozygous recessive individual to find out its genotype.', 'Crossing two homozygous dominant individuals to find the genotype.', 'Crossing an individual with its own offspring only.', 'Crossing two heterozygotes to find the genotype of the parents.'],
  ['Back cross', 'Mendelian genetics', 'Crossing an F₁ individual with either of its parents.', 'Crossing two F₁ individuals only.', 'Crossing two unrelated homozygous plants.', 'Crossing an F₂ plant with a recessive plant only.'],
  ['Incomplete dominance', 'Inheritance patterns', 'A condition in which the F₁ heterozygote shows an intermediate phenotype because neither allele is completely dominant; for example, pink flowers in snapdragon.', 'A condition in which the heterozygote shows the dominant phenotype only.', 'A condition in which both alleles produce their own phenotype separately in the heterozygote.', 'A condition in which the F₂ ratio is 3 : 1 always.'],
  ['Co-dominance', 'Inheritance patterns', 'A condition in which both alleles express themselves fully in the heterozygote, as in AB blood group humans.', 'A condition in which one allele hides the other in the heterozygote.', 'A condition that gives an intermediate blend of traits in the heterozygote.', 'A condition in which the heterozygote has only the recessive phenotype.'],
  ['Multiple allelism', 'Inheritance patterns', 'The presence of more than two alleles of the same gene in a population, as in the ABO blood group gene.', 'The presence of many genes controlling one trait.', 'The presence of only two alleles of a gene in a population.', 'A condition in which alleles are found only on the X chromosome.'],
  ['Pleiotropy', 'Inheritance patterns', 'The ability of a single gene to produce several different phenotypic effects.', 'The control of a single trait by many different genes.', 'The exchange of parts between homologous chromosomes.', 'The loss of a chromosome during meiosis.'],
  ['Polygenic inheritance', 'Inheritance patterns', 'Inheritance of a trait controlled by several genes, each adding a small effect, as in human skin colour and height.', 'Inheritance of a trait controlled by a single gene with multiple alleles.', 'Inheritance of traits only on the sex chromosomes.', 'Inheritance in which one gene controls several traits.'],
  ['Linked genes', 'Chromosomal genetics', 'Genes located on the same chromosome that tend to be inherited together and do not assort independently.', 'Genes on different chromosomes that always assort independently.', 'Genes on the sex chromosomes only.', 'Genes that never recombine during meiosis.'],
  ['Recombination', 'Chromosomal genetics', 'The exchange of genetic material between homologous chromatids during crossing over in meiosis, producing new allele combinations.', 'The random separation of chromosomes in meiosis only.', 'The fusion of two haploid nuclei during fertilisation.', 'The duplication of a chromosome without exchange.'],
  ['Crossing over', 'Chromosomal genetics', 'Exchange of segments between non-sister chromatids of homologous chromosomes in prophase I of meiosis; it is catalysed by recombinase.', 'Exchange of segments between sister chromatids only in mitosis.', 'Fusion of two chromosomes into one.', 'Separation of sister chromatids in anaphase II.'],
  ['Chromosomal theory of inheritance', 'Chromosomal genetics', 'The theory that genes are located on chromosomes and that the behaviour of chromosomes during meiosis explains Mendel’s laws.', 'The theory that genes are made of protein only.', 'The theory that traits are inherited only through the cytoplasm.', 'The theory that acquired characters are inherited.'],
  ['Mutation', 'Mutation', 'A sudden, inheritable change in the DNA sequence or chromosome structure or number of an organism.', 'A temporary change in phenotype caused only by the environment.', 'The normal exchange of alleles during meiosis.', 'A change caused only by crossing over.'],
  ['Point mutation', 'Mutation', 'A mutation that involves a change in a single base pair of DNA, such as sickle-cell anaemia caused by substitution of glutamic acid by valine.', 'A mutation that changes the number of chromosomes only.', 'A mutation that changes the whole karyotype.', 'A mutation that affects only the RNA polymerase gene always.'],
  ['Sickle-cell anaemia', 'Mutation', 'An autosomal recessive disorder caused by a single base substitution in the β-globin gene, turning glutamic acid into valine at the sixth position.', 'An X-linked dominant disorder caused by a deletion in the α-globin gene.', 'A disorder caused by the addition of an extra chromosome 21.', 'A disorder caused by a deficiency of vitamin K.'],
  ['Thalassaemia', 'Mutation', 'A quantitative blood disorder caused by reduced synthesis of globin chains, either α or β, due to mutations in the globin genes.', 'A disorder caused by a single amino acid substitution in the β-globin chain only.', 'A disorder caused by an extra chromosome 21.', 'A disorder caused by a lack of iron in the diet only.'],
  ['Down’s syndrome', 'Chromosomal disorders', 'A chromosomal disorder caused by trisomy of chromosome 21 (45 + XX or 45 + XY), giving 47 chromosomes.', 'A chromosomal disorder caused by monosomy of the X chromosome.', 'A disorder caused by trisomy of chromosome 18 only.', 'A disorder caused by a single base substitution in chromosome 21.'],
  ['Turner’s syndrome', 'Chromosomal disorders', 'A chromosomal disorder in females with 45 chromosomes (44 + XO), in which the second sex chromosome is missing.', 'A chromosomal disorder in males with an extra X chromosome (XXY).', 'A disorder caused by trisomy of chromosome 21.', 'A disorder with 46 chromosomes and an abnormal autosome.'],
  ['Klinefelter’s syndrome', 'Chromosomal disorders', 'A chromosomal disorder in males with 47 chromosomes (44 + XXY), causing some feminine traits and sterility.', 'A chromosomal disorder in females with 45 chromosomes.', 'A disorder caused by trisomy of chromosome 21.', 'A disorder caused by a single base substitution only.'],
  ['Sex-linked inheritance', 'Sex determination and inheritance', 'Inheritance of genes located on the sex chromosomes; X-linked recessive disorders such as colour blindness are more common in males.', 'Inheritance of genes located on autosomes only.', 'Inheritance that affects only females.', 'Inheritance in which fathers pass X-linked genes to their sons only.'],
  ['Haemophilia', 'Sex-linked disorders', 'An X-linked recessive disorder in which blood clotting is impaired because of deficiency of a clotting factor.', 'An autosomal dominant disorder of haemoglobin.', 'A Y-linked disorder that appears only in males.', 'A chromosomal disorder caused by trisomy of chromosome 21.'],
  ['Colour blindness', 'Sex-linked disorders', 'An X-linked recessive disorder in which red and green colours are not distinguished properly; it is more frequent in males.', 'An autosomal dominant disorder affecting both sexes equally.', 'A Y-linked disorder passed from father to son.', 'A disorder caused by trisomy of chromosome 21.'],
  ['Homologous organs', 'Evolution', 'Organs with similar basic structure and origin but different functions, such as the forelimbs of vertebrates.', 'Organs with different basic structure but similar function.', 'Organs that have no evolutionary relationship.', 'Structures that are reduced and functionless in all species.'],
  ['Analogous organs', 'Evolution', 'Organs with different basic structure and origin but similar function, such as the wings of a bird and a bat.', 'Organs with similar structure and origin but different functions.', 'Organs that have no function at all.', 'Structures that are present only in fossils.'],
  ['Hardy–Weinberg law', 'Evolution', 'In a large, randomly mating population with no mutation, migration or selection, allele frequencies remain constant from generation to generation.', 'Allele frequencies always change in every generation.', 'The law applies only to small populations with selection.', 'The law says that dominant alleles become more common each generation.'],
  ['Variation', 'Evolution', 'Differences among individuals of a population caused by mutation, recombination and sexual reproduction.', 'The identical copying of DNA from parents to offspring.', 'The sudden loss of all genetic diversity in a population.', 'The migration of individuals out of a population only.'],
  ['Speciation', 'Evolution', 'The formation of new species when populations become reproductively isolated and accumulate genetic differences.', 'The extinction of a species because of a catastrophe.', 'The mixing of two species to form a single species always.', 'The mating of individuals within one population only.'],
  ['Vestigial organs', 'Evolution', 'Reduced and functionless remnants of organs that were functional in ancestors, such as the vermiform appendix in humans.', 'Organs that are newly evolved and fully functional.', 'Organs present only in plants.', 'Organs that are functionally similar but structurally different.'],
  ['Adaptive radiation', 'Evolution', 'The evolution of different species from a common ancestor in different habitats, as in Darwin’s finches of the Galapagos Islands.', 'The evolution of one species that stays unchanged for millions of years.', 'The interbreeding of all finches on one island.', 'The loss of variation due to natural selection.'],
];
const BIO4_FACTS: FactRow[] = [
  ['Restriction endonuclease', 'Tools of recombinant DNA technology', 'An enzyme that recognises a specific palindromic nucleotide sequence and cuts DNA at or near that site, usually leaving sticky ends.', 'An enzyme that joins two DNA fragments by forming phosphodiester bonds.', 'An enzyme that synthesises DNA from an RNA template.', 'An enzyme that cuts DNA at random positions only.'],
  ['DNA ligase', 'Tools of recombinant DNA technology', 'An enzyme that joins the sugar-phosphate backbones of two DNA fragments by forming phosphodiester bonds.', 'An enzyme that cuts DNA at specific recognition sites.', 'An enzyme that separates DNA fragments by size.', 'An enzyme that unwinds the DNA double helix during replication.'],
  ['Sticky ends', 'Tools of recombinant DNA technology', 'Single-stranded overhangs produced by staggered cuts of restriction enzymes; they pair with complementary overhangs by hydrogen bonds.', 'Blunt ends produced by cutting both strands at the same position.', 'Double-stranded ends that cannot pair with any other DNA.', 'The primers used in PCR.'],
  ['Cloning vector', 'Tools of recombinant DNA technology', 'A DNA molecule such as a plasmid that can carry a foreign DNA fragment into a host cell and replicate there.', 'An enzyme that cuts DNA at a specific site.', 'A protein that binds the origin of replication only.', 'A short single-stranded DNA primer used in PCR.'],
  ['Plasmid pBR322', 'Cloning vectors', 'A widely used cloning vector carrying genes for ampicillin and tetracycline resistance and recognition sites for several restriction enzymes.', 'A bacteriophage vector used only for animal cells.', 'A plasmid with no selectable marker.', 'A single-stranded RNA vector.'],
  ['Selectable marker', 'Cloning vectors', 'A gene in a vector that allows host cells containing the vector to be identified, such as an antibiotic-resistance gene.', 'A gene that makes the host cell unable to grow on any medium.', 'A restriction site that is cut by an enzyme.', 'A primer used to start DNA synthesis.'],
  ['Origin of replication (ori)', 'Cloning vectors', 'A specific DNA sequence in a vector where replication starts; it controls the copy number of the vector in the host cell.', 'The site where a restriction enzyme cuts the vector.', 'The gene that gives antibiotic resistance.', 'The site where the foreign DNA is always inserted only.'],
  ['Competent host cell', 'Host cells', 'A bacterial cell made able to take up foreign DNA, for example by treatment with calcium chloride and brief heat shock.', 'A cell that cannot take up any DNA.', 'A cell that always contains a plasmid before transformation.', 'A virus used to introduce DNA into bacteria.'],
  ['Transformation', 'Host cells', 'The process by which a host cell takes up naked foreign DNA from its surroundings.', 'The transfer of DNA from one bacterium to another through direct contact only.', 'The transfer of DNA by a bacteriophage only.', 'The uptake of nutrients by a bacterial cell.'],
  ['Polymerase chain reaction (PCR)', 'Biotechnology processes', 'A technique that amplifies a specific DNA segment in vitro using denaturation, primer annealing and extension by a thermostable DNA polymerase.', 'A technique that separates proteins according to their size.', 'A technique that cuts DNA into fragments only.', 'A technique that joins two DNA fragments without a template.'],
  ['Taq polymerase', 'Biotechnology processes', 'A thermostable DNA polymerase isolated from the bacterium Thermus aquaticus, used in PCR because it survives the high denaturation temperature.', 'An enzyme that cuts DNA at palindromic sequences.', 'An enzyme that joins DNA fragments at low temperature.', 'A restriction enzyme isolated from E. coli.'],
  ['Denaturation step of PCR', 'Biotechnology processes', 'Heating the reaction mixture to about 94 °C so that the two strands of the DNA template separate.', 'Cooling the mixture to about 50 °C so that primers anneal.', 'Heating the mixture to about 72 °C so that DNA polymerase extends the primer.', 'Adding DNA ligase to join the strands.'],
  ['Gel electrophoresis', 'Biotechnology processes', 'A technique that separates DNA fragments by size as they move through an agarose gel towards the anode because DNA is negatively charged.', 'A technique that separates DNA fragments by charge only in a centrifuge.', 'A technique that cuts DNA using restriction enzymes.', 'A technique that amplifies DNA using a thermal cycler.'],
  ['Bioreactor', 'Biotechnology processes', 'A vessel in which raw materials are converted into a specific product by microbial or enzymatic action under controlled temperature, pH, oxygen and agitation.', 'A small tube used only for PCR amplification.', 'A device used only for gel electrophoresis.', 'A container used only for sterilising glassware.'],
  ['Downstream processing', 'Biotechnology processes', 'The step after biosynthesis that includes separation and purification of the product, formulation with preservatives and clinical trials where needed.', 'The first step of recombinant DNA technology in which the vector is cut.', 'The step in which the plasmid is inserted into the host cell only.', 'The step in which the gene of interest is amplified by PCR only.'],
  ['Bt cotton', 'Applications of biotechnology', 'A genetically modified cotton that carries a cry gene from Bacillus thuringiensis and is resistant to bollworm attack.', 'A cotton variety that is resistant to all herbicides only.', 'A cotton variety produced by tissue culture without any foreign gene.', 'A cotton variety that produces its own nitrogen fertiliser.'],
  ['Golden rice', 'Applications of biotechnology', 'A genetically engineered rice enriched with β-carotene (provitamin A) to help prevent vitamin A deficiency.', 'A rice variety resistant to bacterial blight only.', 'A rice variety with higher protein from a bacterial gene only.', 'A rice variety that grows without water.'],
  ['RNA interference (RNAi)', 'Applications of biotechnology', 'A method of silencing a specific mRNA using double-stranded RNA, used to protect tobacco plants from the nematode Meloidogyne incognita.', 'A method of inserting a gene into a plant to make it produce a new protein.', 'A method of amplifying DNA in a thermal cycler.', 'A method of separating proteins on a gel.'],
  ['Gene therapy', 'Applications of biotechnology', 'A technique that corrects a genetic defect by delivering a normal gene into the cells or tissues of a patient, such as in ADA deficiency.', 'A technique that removes the defective organ and replaces it with an artificial one.', 'A technique that treats genetic disease only with antibiotics.', 'A technique that changes the patient’s blood group by transfusion.'],
  ['Molecular diagnosis by PCR', 'Applications of biotechnology', 'PCR can detect very low amounts of pathogen DNA or RNA in a patient before symptoms appear.', 'PCR can detect pathogens only after antibodies have appeared.', 'PCR is used only to treat infections, not to detect them.', 'PCR detects only mutations in chloroplast DNA.'],
  ['ELISA', 'Applications of biotechnology', 'A diagnostic test that uses an antigen-antibody reaction with an enzyme-linked second antibody to detect small amounts of a pathogen or hormone.', 'A technique that separates DNA fragments by size on agarose gel.', 'A technique that amplifies DNA using Taq polymerase.', 'A technique that cuts DNA at palindromic sites.'],
  ['Transgenic animal', 'Applications of biotechnology', 'An animal whose genome has been altered by the insertion of a foreign gene, for example a mouse used for studying disease or producing a protein.', 'An animal produced only by natural selection.', 'An animal that has received a vaccine only.', 'An animal whose organs are grown in a bioreactor.'],
  ['Biopiracy', 'Applications of biotechnology', 'The use of bio-resources or traditional knowledge by organisations or countries without proper authorisation and without compensating the people concerned.', 'The legal patenting of a new genetically modified crop.', 'The conservation of biodiversity by local communities.', 'The export of agricultural produce with government permission only.'],
];

function BIO4(g: ChapterGen, rng: Rng): void {
  for (let i = 0; i < 13; i++) {
    const n = rng.int(2, 18);
    nm(g, 'Polymerase chain reaction', `A single DNA molecule is amplified for ${n} PCR cycles. How many DNA molecules are produced?`, 2 ** n, `PCR doubles the DNA each cycle, so copies = 2^${n} = ${2 ** n}.`, '', 'application');
    const m = rng.int(2, 10) * 20;
    nm(g, 'Polymerase chain reaction', `Starting with ${m} DNA molecules, how many molecules are present after ${n} PCR cycles?`, m * 2 ** n, `Copies = ${m} × 2^${n} = ${m * 2 ** n}.`, '', 'application');
  }
  for (let i = 0; i < 12; i++) {
    const bp = rng.int(2, 60) * 100;
    nm(g, 'DNA length', `A DNA fragment has ${bp} base pairs. Find its length in nm (take 1 bp = 0.34 nm, 2 decimal places).`, bp * 0.34, `Length = ${bp} × 0.34 = ${fmtNum(bp * 0.34, 2)} nm.`, 'nm', 'application');
    const nt = rng.int(2, 30) * 3;
    nm(g, 'Genetic code', `How many codons are present in an mRNA molecule of ${nt} nucleotides?`, nt / 3, `Codons = ${nt}/3 = ${nt / 3}.`, '', 'application');
  }
  for (let i = 0; i < 12; i++) {
    const aa = rng.int(2, 40);
    nm(g, 'Protein synthesis', `How many nucleotides are needed to code for a polypeptide of ${aa} amino acids, not counting the stop codon?`, 3 * aa, `Each amino acid needs one codon of 3 nucleotides: 3 × ${aa} = ${3 * aa}.`, '', 'application');
    const n = rng.int(3, 30) * 3;
    nm(g, 'Protein synthesis', `What is the maximum number of amino acids coded by an mRNA sequence of ${n} nucleotides (not counting the stop codon)?`, n / 3, `Number of codons = ${n}/3 = ${n / 3}, so up to ${n / 3} amino acids.`, '', 'application');
  }
  for (let i = 0; i < 14; i++) {
    const cuts = rng.int(1, 6);
    nm(g, 'Restriction digestion', `A linear DNA molecule has ${cuts} restriction sites for EcoRI. How many fragments are produced after complete digestion?`, cuts + 1, `Each cut splits a linear molecule once; ${cuts} cuts give ${cuts} + 1 = ${cuts + 1} fragments.`, '', 'application');
    nm(g, 'Restriction digestion', `A circular plasmid has ${cuts} restriction sites for EcoRI. How many fragments are produced after complete digestion?`, cuts, `Each cut splits a circular molecule once; ${cuts} cuts give ${cuts} fragments.`, '', 'hots');
  }
  for (let i = 0; i < 10; i++) {
    const m = rng.int(2, 20);
    nm(g, 'Recombinant DNA technology', `In a cloning experiment, ${m} bacterial cells are transformed and 1 in every 4 carries the recombinant plasmid. How many recombinant cells are obtained?`, m / 4, `${m} ÷ 4 = ${fmtNum(m / 4, 2)} recombinant cells.`, '', 'application');
  }
  facts(g, BIO4_FACTS, 'Biotechnology:');
}

const BIO5_FACTS: FactRow[] = [
  ['Population density', 'Population ecology', 'The number of individuals of a species per unit area or volume at a given time.', 'The total number of species present in an ecosystem.', 'The rate at which individuals are born in a population.', 'The number of trophic levels in a food chain.'],
  ['Natality', 'Population ecology', 'The number of births in a population during a given period, which increases population size.', 'The number of deaths in a population during a given period.', 'The number of individuals that leave a population.', 'The total number of species in a community.'],
  ['Mortality', 'Population ecology', 'The number of deaths in a population during a given period, which decreases population size.', 'The number of births in a population during a given period.', 'The number of individuals that enter a population from outside.', 'The total biomass produced by producers.'],
  ['Exponential growth', 'Population growth', 'Population growth that occurs when resources are unlimited, described by dN/dt = rN, giving a J-shaped curve.', 'Population growth that occurs only when resources are limited, giving an S-shaped curve.', 'Population growth in which the birth rate is always zero.', 'Growth that happens only in laboratory cultures with predators.'],
  ['Logistic growth', 'Population growth', 'Population growth in a limited environment, described by dN/dt = rN(1 − N/K), giving a sigmoid (S-shaped) curve.', 'Population growth with unlimited resources only.', 'Population growth that always follows a J-shaped curve.', 'Growth in which the population never reaches a plateau.'],
  ['Carrying capacity (K)', 'Population growth', 'The maximum population size that a given environment can support with the available resources without damage to the habitat.', 'The maximum growth rate of a population under ideal conditions.', 'The total number of species in an ecosystem.', 'The number of individuals born per year.'],
  ['Age pyramid', 'Population structure', 'A graphical representation of the age distribution of a population; a broad base shows a growing population with many young individuals.', 'A graph of birth rate against death rate over time.', 'A diagram of the trophic levels in an ecosystem.', 'A chart of the biomass at each trophic level.'],
  ['Primary productivity', 'Ecosystem productivity', 'The rate at which producers capture solar energy and convert it into biomass, expressed as energy per unit area per unit time.', 'The rate at which consumers convert plant biomass into animal biomass.', 'The total dry weight of all organisms in an ecosystem.', 'The energy lost as heat during respiration only.'],
  ['Gross primary productivity (GPP)', 'Ecosystem productivity', 'The total rate of organic matter production by producers through photosynthesis, including the amount used in respiration.', 'The organic matter left after producers use some for respiration.', 'The rate at which consumers eat producers.', 'The total energy lost by the ecosystem as heat.'],
  ['Net primary productivity (NPP)', 'Ecosystem productivity', 'The organic matter remaining for consumers after producers use some of the gross production in respiration; NPP = GPP − R.', 'The total production of producers before respiration.', 'The energy lost by consumers during respiration.', 'The total biomass of decomposers in the ecosystem.'],
  ['Detritus food chain', 'Ecosystems', 'A food chain that begins with dead organic matter and is dominated by decomposers, such as dead leaves eaten by earthworms.', 'A food chain that begins with living producers and is grazed by herbivores.', 'A food chain that contains only producers.', 'A food chain that has no decomposers.'],
  ['Secondary productivity', 'Ecosystem productivity', 'The rate at which consumers convert organic matter from one trophic level into their own biomass.', 'The rate at which producers make organic matter from sunlight.', 'The total biomass of producers at a given time.', 'The energy lost as heat by decomposers.'],
  ['Decomposition', 'Ecosystems', 'The breakdown of dead organic matter by decomposers into simpler inorganic substances; it involves fragmentation, leaching, catabolism, humification and mineralisation.', 'The production of organic matter by photosynthesis.', 'The intake of food by herbivores.', 'The loss of energy as heat during respiration only.'],
  ['Humification', 'Decomposition', 'The formation of dark, amorphous humus from dead organic matter by decomposers; humus is rich in organic nutrients and resistant to microbial action.', 'The breakdown of humus into carbon dioxide and water only.', 'The leaching of inorganic nutrients into the soil.', 'The formation of coal from dead plants over millions of years.'],
  ['Ten per cent law', 'Energy flow', 'Only about 10% of the energy available at one trophic level is transferred to the next trophic level, as proposed by Lindeman.', 'About 90% of the energy is transferred to the next trophic level.', 'Energy transfer between trophic levels is about 50%.', 'Energy is transferred completely from producers to consumers.'],
  ['Energy flow in an ecosystem', 'Energy flow', 'Energy flow is unidirectional, decreasing at each trophic level because most energy is lost as heat during respiration.', 'Energy flow is cyclic and returns to the sun from consumers.', 'Energy flow is bidirectional between producers and consumers.', 'Energy is not lost as heat in any trophic level.'],
  ['Food web', 'Ecosystems', 'A network of interconnecting food chains that shows the multiple feeding relationships in a community.', 'A single linear sequence of organisms through which energy flows.', 'A diagram showing the age distribution of a population.', 'A graph of energy content against trophic level.'],
  ['Ecological pyramid', 'Ecosystems', 'A graphical representation of the number, biomass or energy of organisms at successive trophic levels of an ecosystem.', 'A chart of the birth and death rates of a population.', 'A diagram of the water cycle only.', 'A graph showing the growth of a single population.'],
  ['Biodiversity hotspot', 'Biodiversity and conservation', 'A region with a very high level of species richness and endemism that is under serious threat of habitat loss.', 'A region with very few species but no threat to habitat.', 'An area devoted only to agriculture.', 'A protected area with no endemic species.'],
  ['In situ conservation', 'Biodiversity and conservation', 'Conservation of organisms in their natural habitats, for example in national parks and biosphere reserves.', 'Conservation of organisms outside their natural habitats in zoos and seed banks.', 'The removal of all animals from a habitat to protect them.', 'The preservation of organisms only in laboratories.'],
  ['Ex situ conservation', 'Biodiversity and conservation', 'Conservation of organisms outside their natural habitats, for example in zoological parks, botanical gardens and gene banks.', 'Conservation of organisms only inside national parks.', 'Protection of a habitat by banning all human entry.', 'Conservation of soil by contour ploughing.'],
  ['Eutrophication', 'Environmental issues', 'Excessive nutrients such as nitrates and phosphates in a water body cause algal blooms, which die and decompose, depleting oxygen and killing aquatic life.', 'The enrichment of soil with organic matter to increase crop yield.', 'The increase of oxygen in water by aquatic plants.', 'The natural ageing of a lake with no nutrient input.'],
  ['Biological magnification', 'Environmental issues', 'The increase in concentration of toxic substances such as DDT at successive trophic levels of a food chain.', 'The decrease in toxin concentration from producers to consumers.', 'The movement of organisms from one habitat to another.', 'The increase in biomass at higher trophic levels.'],
  ['Ozone depletion', 'Environmental issues', 'The thinning of the ozone layer caused mainly by chlorofluorocarbons releasing chlorine atoms that destroy ozone.', 'The increase in ozone near the earth’s surface caused by plants.', 'The depletion of oxygen in water by algae.', 'The warming of the earth by carbon dioxide only.'],
];

function BIO5(g: ChapterGen, rng: Rng): void {
  for (let i = 0; i < 16; i++) {
    const r = rng.int(1, 9) / 20;
    const N = rng.int(2, 50) * 100;
    nm(g, 'Population growth', `A population of size N = ${N} grows exponentially with intrinsic rate r = ${r} per unit time. Find dN/dt.`, r * N, `dN/dt = rN = ${r} × ${N} = ${fmtNum(r * N, 2)} individuals per unit time.`, 'individuals/unit time', 'application');
  }
  for (let i = 0; i < 16; i++) {
    const E = rng.int(1, 9) * 10000;
    const level = rng.int(1, 4);
    nm(g, 'Energy flow', `Producers fix ${E} J of energy. Using the ten per cent law, how much energy is available to the trophic level ${level} steps above the producers?`, E * 0.1 ** level, `Energy = ${E} × (0.1)^${level} = ${fmtNum(E * 0.1 ** level, 3)} J.`, 'J', 'application');
  }
  for (let i = 0; i < 14; i++) {
    const N = rng.int(2, 40) * 500;
    const area = rng.pick([0.5, 1, 2, 4, 5, 10, 20]);
    nm(g, 'Population density', `${N} individuals of a species live in an area of ${area} km². Find the population density.`, N / area, `Density = ${N}/${area} = ${fmtNum(N / area, 2)} individuals per km².`, 'individuals/km²', 'application');
  }
  for (let i = 0; i < 12; i++) {
    const M = rng.int(2, 20) * 10, C = rng.int(2, 20) * 10, R = rng.pick([4, 5, 8, 10, 20]);
    const N = (M * C) / R;
    nm(g, 'Capture–recapture', `In a mark–recapture study, ${M} animals are marked and released. Later, ${C} animals are caught, of which ${R} are marked. Estimate the population size.`, N, `N = (M × C)/R = (${M} × ${C})/${R} = ${fmtNum(N, 2)}.`, 'individuals', 'hots');
  }
  for (let i = 0; i < 12; i++) {
    const GPP = rng.int(2, 50) * 1000, R = rng.int(1, 15) * 100;
    if (R >= GPP) continue;
    nm(g, 'Ecosystem productivity', `An ecosystem has gross primary productivity ${GPP} J m⁻² yr⁻¹ and respiration loss ${R} J m⁻² yr⁻¹. Find its net primary productivity.`, GPP - R, `NPP = GPP − R = ${GPP} − ${R} = ${GPP - R} J m⁻² yr⁻¹.`, 'J m⁻² yr⁻¹', 'application');
  }
  for (let i = 0; i < 12; i++) {
    const total = rng.pick([50, 100, 200, 250, 400]), species = rng.int(2, total / 2);
    nm(g, 'Community ecology', `A quadrat contains ${species} species out of ${total} individuals counted. Find the percentage of individuals belonging to the most abundant species if they number ${species} (2 decimal places).`, (species / total) * 100, `Percentage = (${species}/${total}) × 100 = ${fmtNum((species / total) * 100, 2)}%.`, '%', 'application');
  }
  for (let i = 0; i < 10; i++) {
    const B = rng.int(30, 90), D = rng.int(5, 25);
    nm(g, 'Population ecology', `A population of 200 individuals has ${B} births and ${D} deaths in a year (no migration). Find the change in population size in that year.`, B - D, `Change = births − deaths = ${B} − ${D} = ${B - D} individuals.`, 'individuals', 'application');
  }
  facts(g, BIO5_FACTS, 'Ecology:');
}


