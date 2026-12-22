import type { DeepChapter } from '../library';

export const DEEP_BIOLOGY: Record<string, DeepChapter[]> = {
  'vid-bio-1': [
    {
      title: 'DNA structure and chemical details',
      paragraphs: [
        'DNA is a polymer of nucleotides. Each nucleotide has three parts: a deoxyribose sugar, a phosphate group and a nitrogenous base. The four bases are adenine and guanine, which are purines with two rings, and thymine and cytosine, which are pyrimidines with one ring. A purine always pairs with a pyrimidine, so the width of the helix stays constant at about two nanometres. This is the structural reason behind the pairing rule.',
        'The two strands run in opposite directions, so they are antiparallel. One strand runs from the five prime end to the three prime end, and the other runs from three prime to five prime. Adenine pairs with thymine by two hydrogen bonds, and guanine pairs with cytosine by three hydrogen bonds. Because GC pairs have three hydrogen bonds, DNA rich in GC is more stable and needs a higher temperature to separate its strands.',
        'Chargaff studied the base composition of DNA from many organisms and found that the amount of adenine equals the amount of thymine, and the amount of guanine equals the amount of cytosine. Also, the ratio of purines to pyrimidines is always one. These rules helped Watson and Crick build the double helix model. The helix has a pitch of about 3.4 nanometres and about ten base pairs per turn.',
        'A common numerical gives the percentage of one base and asks for the others. If adenine is 28 percent, then thymine is also 28 percent. Their sum is 56 percent, so guanine plus cytosine is 44 percent. Since guanine equals cytosine, each is 22 percent. Always write the equalities A = T and G = C first, then use the total of 100 percent.',
      ],
    },
    {
      title: 'The replication machinery in detail',
      paragraphs: [
        'Replication begins at specific sites called origins of replication. The enzyme helicase unwinds the double helix by breaking the hydrogen bonds between the bases. This creates a replication fork. Ahead of the fork, topoisomerase relieves the strain of supercoiling by cutting and rejoining the DNA strands. Single-strand binding proteins attach to the separated strands and keep them from rejoining.',
        'DNA polymerase cannot start a new strand from scratch. An enzyme called primase first makes short RNA primers. DNA polymerase then adds deoxyribonucleotides to the three prime end of the growing strand, using the complementary base pairing rule. Because polymerase can only work in the five prime to three prime direction, the two strands are copied differently.',
        'On the leading strand, the new strand grows continuously towards the replication fork. On the lagging strand, the new strand grows away from the fork in short pieces called Okazaki fragments. Each fragment starts with a short RNA primer. Later, DNA polymerase one removes the RNA primers and replaces them with DNA. DNA ligase then joins the sugar-phosphate backbones by forming phosphodiester bonds, sealing the nicks between fragments.',
        'Replication is semi-conservative. Each daughter DNA molecule contains one parental strand and one newly synthesised strand. Replication is also semi-discontinuous because one strand is made continuously and the other in fragments. The process is highly accurate because DNA polymerase has proofreading activity. If a wrong base is added, the enzyme removes it and inserts the correct one, keeping the error rate extremely low.',
      ],
    },
    {
      title: 'Meselson and Stahl experiment: proof of semi-conservative replication',
      paragraphs: [
        'Before the Meselson-Stahl experiment, three models were proposed: conservative, in which the original double helix stays intact and a new copy is made; semi-conservative, in which each daughter molecule keeps one old strand; and dispersive, in which old and new DNA are mixed in each strand. Meselson and Stahl designed a clever experiment to distinguish these models.',
        'They grew Escherichia coli bacteria in a medium containing heavy nitrogen, nitrogen fifteen, for many generations. The DNA became fully heavy, so it formed a single band at a lower position in a density gradient when spun in a centrifuge. Then they transferred the bacteria to a medium with normal light nitrogen, nitrogen fourteen, and allowed them to divide.',
        'After one generation, the DNA formed a single band at an intermediate position between heavy and light. This ruled out the conservative model, because conservative replication would give one heavy band and one light band. After two generations, two bands appeared: one intermediate hybrid band and one light band, of equal intensity. This ruled out the dispersive model, which would predict a single band shifting gradually to lighter density.',
        'The experiment clearly supported semi-conservative replication. In the exam, if asked about the result after one generation, write that all DNA molecules are hybrid, with one strand containing nitrogen fifteen and one strand containing nitrogen fourteen. After two generations, half the molecules are hybrid and half are light. This conclusion is a very common short-answer question.',
      ],
    },
    {
      title: 'Transcription, RNA processing and the genetic code',
      paragraphs: [
        'The central dogma states that genetic information flows from DNA to RNA to protein. Transcription is the synthesis of RNA from a DNA template. The enzyme RNA polymerase binds to the promoter region of the gene and unwinds the DNA. It reads the template strand in the three prime to five prime direction and builds the RNA strand in the five prime to three prime direction. In prokaryotes, transcription and translation can occur at the same place and time.',
        'In eukaryotes, the primary transcript is called heterogeneous nuclear RNA. It is processed before leaving the nucleus. A cap is added at the five prime end and a poly-A tail at the three prime end. Introns, which are non-coding regions, are removed by splicing, and exons are joined together. Only the mature messenger RNA moves to the cytoplasm for translation.',
        'Translation takes place on ribosomes. The messenger RNA is read in groups of three bases called codons. Each codon specifies one amino acid or a stop signal. There are sixty-four codons in all. AUG is the start codon and also codes for methionine. UAA, UAG and UGA are stop codons. Transfer RNA molecules bring the correct amino acids because each tRNA has an anticodon complementary to the mRNA codon.',
        'The genetic code has several important properties. It is a triplet code. It is degenerate, meaning some amino acids are coded by more than one codon. It is non-overlapping and commaless. It is nearly universal, meaning the same codons specify the same amino acids in almost all organisms. These properties explain why a human gene can be expressed in a bacterium.',
      ],
    },
    {
      title: 'Gene regulation and the lac operon',
      paragraphs: [
        'Bacteria need to use their resources efficiently. They produce certain enzymes only when needed. The lac operon of Escherichia coli is the classic example of gene regulation. An operon is a group of structural genes controlled by a common promoter and operator. The lac operon includes three structural genes: lacZ, lacY and lacA. These code for enzymes that break down lactose into glucose and galactose.',
        'When lactose is absent, a repressor protein produced by the regulatory gene binds to the operator region. This blocks RNA polymerase from transcribing the structural genes, so no lactase enzymes are made. When lactose is present, some of it is converted into allolactose, which binds to the repressor and changes its shape. The repressor can no longer bind to the operator, so transcription proceeds.',
        'This mechanism is called negative regulation or induction, because the presence of the substrate induces the enzymes. The lac operon also responds to glucose levels. If glucose is present along with lactose, the bacteria prefer glucose and the lac operon is only weakly expressed. If both lactose is present and glucose is absent, transcription is strong. This double control makes the system very efficient.',
        'In the exam, draw the operon as a line with the regulatory gene, promoter, operator and structural genes labelled. Show the repressor in the absence and presence of the inducer. A clear diagram with brief labels earns marks. Remember the key point: the repressor blocks transcription when the substrate is absent, and the inducer removes the block when the substrate is present.',
      ],
    },
    {
      title: 'ISC exam focus: numericals, experiments and common mistakes',
      paragraphs: [
        'Chargaff numericals are nearly guaranteed questions. The method is simple. Write A = T and G = C. If one base percentage is given, find its partner. Subtract the sum from 100 to get the percentage of the other pair, then halve it. For example, if guanine is 20 percent, then cytosine is 20 percent, A plus T is 60 percent, and each is 30 percent. Practise a few of these until the steps are automatic.',
        'Questions on replication often test the order of enzymes or the direction of synthesis. Remember the order: helicase unwinds, primase makes primer, DNA polymerase adds nucleotides, DNA polymerase one replaces primers, ligase joins fragments. Remember the direction: new strands always grow in the five prime to three prime direction. The lagging strand is made in short pieces away from the fork.',
        'Common mistakes include saying DNA polymerase can add nucleotides to the five prime end, confusing the leading and lagging strands, and saying that both strands are made continuously. Also, do not confuse transcription and replication. Transcription makes RNA using RNA polymerase, and only one strand is used as template. Replication makes DNA using DNA polymerase, and both strands act as templates.',
        'For the genetic code, remember the start codon AUG and the three stop codons UAA, UAG and UGA. Remember that there are sixty-four codons in total, not sixty-one. Sixty-one code for amino acids and three are stop codons. Remember that the code is degenerate but not ambiguous: each codon specifies only one amino acid, though one amino acid may have several codons.',
        'A useful way to remember the central dogma is the order DNA, RNA, protein. Transcription is DNA to RNA, translation is RNA to protein. In retroviruses, the enzyme reverse transcriptase makes DNA from RNA, which is the reverse of normal transcription. This exception is often asked in objective questions.',
      ],
    },
  ],

  'vid-bio-2': [
    {
      title: 'Mendel\'s experiments and the laws of inheritance',
      paragraphs: [
        'Gregor Mendel used the garden pea, Pisum sativum, because it has clear contrasting traits, a short life cycle and can be self-pollinated or cross-pollinated easily. He chose seven pairs of contrasting characters, such as tall and dwarf, round and wrinkled seeds, and yellow and green pods. His careful quantitative counting of offspring led to the basic laws of inheritance.',
        'The law of dominance states that in a pair of contrasting characters, one character is dominant and expresses itself in the first filial generation, while the other is recessive and remains hidden. In a monohybrid cross between pure tall and pure dwarf plants, all the F one plants are tall. When these F one plants are self-pollinated, the F two generation shows a phenotypic ratio of three tall to one dwarf, and a genotypic ratio of one pure tall to two heterozygous tall to one pure dwarf.',
        'The law of segregation states that the alleles of a gene separate during gamete formation, so each gamete receives only one allele. This is why a heterozygous plant produces two kinds of gametes in equal proportion. Segregation occurs during anaphase one of meiosis when homologous chromosomes separate. This law is universal and has no exceptions.',
        'The law of independent assortment states that alleles of different genes assort independently during gamete formation, provided the genes are on different chromosomes. A dihybrid cross between plants heterozygous for two traits gives four kinds of gametes in equal proportion, and the F two generation shows the phenotypic ratio nine to three to three to one. This law does not apply to linked genes on the same chromosome.',
      ],
    },
    {
      title: 'Deviations from Mendel: incomplete dominance, co-dominance and multiple alleles',
      paragraphs: [
        'Incomplete dominance occurs when neither allele is completely dominant, so the heterozygote shows an intermediate phenotype. In snapdragon flower colour, red parents crossed with white parents give pink F one plants. When these are self-pollinated, the F two generation gives one red, two pink and one white, both phenotypic and genotypic ratio one to two to one. The two alleles are still separate and do not blend permanently.',
        'Co-dominance occurs when both alleles express themselves fully in the heterozygote. In the AB blood group, both A and B antigens are present on the red blood cells. The ABO blood group system also shows multiple alleles, because there are three alleles, I A, I B and i. However, any one person has only two of these alleles. The alleles I A and I B are co-dominant, and both are dominant over i.',
        'Lethal genes cause death at some stage of development. For example, in a cross between two heterozygous yellow mice, the homozygous yellow offspring die before birth, so the living offspring show a ratio of two yellow to one agouti. Another example is the recessive lethal allele that causes cystic fibrosis in humans. Lethal genes alter the standard Mendelian ratios.',
        'Epistasis is the interaction of two or more genes where one gene masks or modifies the expression of another. In sweet pea, flower colour requires a dominant allele at two different loci, so a cross between two double heterozygotes gives a ratio of nine coloured to seven white. Another type is twelve to three to one, where a dominant inhibitor masks another gene. These modified ratios are common in ISC reasoning questions, so practise identifying the type from the ratio.',
      ],
    },
    {
      title: 'Linkage, recombination and chromosome mapping',
      paragraphs: [
        'Walter Sutton and Theodor Boveri proposed the chromosomal theory of inheritance, which states that genes are located on chromosomes and behave like Mendelian factors. Morgan worked on fruit flies and found that some genes do not assort independently. Genes located close together on the same chromosome tend to be inherited together, which is called linkage.',
        'Linked genes do not show the independent assortment ratio. In a test cross with linked genes, the parental combinations are much more frequent than recombinant combinations. The frequency of recombination depends on the distance between genes. If the genes are far apart, crossing over between them is more likely, so recombination frequency is higher.',
        'The recombination frequency is used to construct genetic maps. One map unit, or centimorgan, is a one percent recombination frequency. The distance between genes is measured in map units. Recombination frequency never exceeds fifty percent, because even genes on different chromosomes show fifty percent recombination due to independent assortment. Genes very far apart on the same chromosome also show nearly fifty percent recombination.',
        'For exam questions, remember that complete linkage shows only parental types, while incomplete linkage shows mostly parental types with a few recombinants. If a question gives numbers of offspring from a test cross, add the recombinant numbers and divide by the total, then multiply by 100 to get the recombination frequency. This value is a direct measure of distance.',
      ],
    },
    {
      title: 'Sex determination and sex-linked inheritance',
      paragraphs: [
        'In humans and many other animals, sex is determined by the XY system. Females have two X chromosomes and are homogametic, producing eggs that all carry X. Males have one X and one Y chromosome and are heterogametic, producing two types of sperm, half with X and half with Y. The father\'s sperm determines the sex of the child. Therefore the probability of a boy or a girl is about fifty percent at each birth.',
        'In birds, the system is ZW, where males are ZZ and females are ZW. In some insects, sex is determined by the number of X chromosomes. In honeybees, fertilised eggs become females and unfertilised eggs become males by parthenogenesis. In plants, some species have sex chromosomes, but many are monoecious or dioecious with other mechanisms. ISC mainly focuses on the human XY system and X-linked disorders.',
        'X-linked genes are located on the X chromosome. Since males have only one X chromosome, they show recessive X-linked traits with a single copy of the allele. Such males are called hemizygous. Females need two copies of the recessive allele to show the trait, so they are usually carriers. This is why X-linked recessive disorders such as haemophilia and red-green colour blindness are much more common in males.',
        'The inheritance pattern of an X-linked recessive disorder has a characteristic feature. An affected male receives the allele from his carrier mother and passes his X chromosome to all his daughters, who become carriers, and his Y chromosome to all his sons, who are unaffected. A carrier mother has a fifty percent chance of passing the allele to each child. An affected father cannot pass the trait to his sons, which is a key point for pedigree questions.',
      ],
    },
    {
      title: 'Human genetic disorders and pedigree analysis',
      paragraphs: [
        'Pedigree analysis uses squares for males and circles for females, with shaded symbols for affected individuals. Pedigree charts help determine the mode of inheritance. Autosomal recessive traits usually skip generations and affect both sexes equally. Autosomal dominant traits appear in every generation, and an affected person usually has at least one affected parent. X-linked recessive traits affect mostly males, and an affected male usually has an unaffected carrier mother. X-linked dominant traits affect both sexes, and an affected father passes the trait to all his daughters.',
        'Haemophilia is an X-linked recessive disorder in which blood clotting is defective due to lack of a clotting factor. Red-green colour blindness is also X-linked recessive and results from defective cone cells in the retina. Both are more common in males. Sickle cell anaemia is an autosomal recessive disorder caused by substitution of valine for glutamic acid in the beta globin chain, leading to sickle-shaped red blood cells and haemolysis.',
        'Thalassemia is an autosomal recessive blood disorder characterised by reduced synthesis of globin chains. Phenylketonuria is an autosomal recessive metabolic disorder caused by deficiency of the enzyme phenylalanine hydroxylase. Down syndrome is a chromosomal disorder caused by trisomy of chromosome twenty-one, giving forty-seven chromosomes. Turner syndrome is forty-five XO, and Klinefelter syndrome is forty-seven XXY. These are numerical chromosomal abnormalities, not single-gene disorders.',
        'In pedigree questions, follow a step-by-step method. First, check if the trait skips generations. If it does, it is likely recessive. If it appears in every generation, it is likely dominant. Second, check if the affected individuals are mostly male. If yes, suspect X-linked recessive. Third, test the hypothesis with one affected individual and their parents. If it fits all relationships, state the genotype of each person using letters such as X H and X h for haemophilia.',
      ],
    },
    {
      title: 'Hardy-Weinberg equilibrium and evolution',
      paragraphs: [
        'The Hardy-Weinberg principle describes the genetic structure of a population that is not evolving. It states that in a large, randomly mating population with no mutation, no migration and no natural selection, allele frequencies and genotype frequencies remain constant from generation to generation. For a gene with two alleles A and a, let the frequency of A be p and the frequency of a be q, with p plus q equal to one. The genotype frequencies are p squared for AA, two p q for Aa, and q squared for aa.',
        'If a recessive phenotype has frequency q squared, then the allele frequency q is the square root of q squared. The carrier frequency is two p q. For example, if one in ten thousand people has a recessive disorder, q squared is 0.0001, so q is 0.01, p is 0.99, and the carrier frequency is two times 0.99 times 0.01, which is about 0.0198 or two percent. This is a very common ISC numerical.',
        'Hardy-Weinberg equilibrium can be disturbed by several factors. Mutation introduces new alleles. Gene flow or migration changes allele frequencies when individuals move between populations. Genetic drift causes random changes in small populations, including the founder effect and the bottleneck effect. Non-random mating changes genotype frequencies. Natural selection changes allele frequencies when individuals with different genotypes have different reproductive success.',
        'Evolution is a change in allele frequencies in a population over time. Evidence for evolution includes fossils, homologous organs with similar structure but different functions, analogous organs with different structure but similar function, vestigial organs, and molecular homologies in DNA and proteins. Industrial melanism in peppered moths is a classic example of natural selection. Darwin\'s finches show adaptive radiation, where one ancestral species diversified into many species with different beak shapes.',
      ],
    },
  ],
  'vid-bio-3': [
    {
      title: 'Reproductive structures of flowering plants',
      paragraphs: [
        'A typical flower has four whorls: calyx made of sepals, corolla made of petals, androecium made of stamens, and gynoecium made of carpels. The stamen is the male reproductive organ and consists of a filament and a two-lobed anther. The carpel is the female reproductive organ and consists of an ovary, a style and a stigma. A flower may be bisexual or unisexual, and may contain one or many carpels.',
        'The anther has four microsporangia, also called pollen sacs. The wall of a microsporangium has four layers: epidermis, endothecium, middle layers and tapetum. The tapetum is the innermost layer and nourishes the developing pollen grains. The innermost cells of the microsporangium are microspore mother cells, which are diploid. Each microspore mother cell undergoes meiosis to form a microspore tetrad of four haploid microspores.',
        'The ovule is the female reproductive structure attached to the placenta inside the ovary. It has a stalk called the funicle, a protective covering called the integument, and an opening called the micropyle. Inside the integument is the nucellus, and inside the nucellus is the megaspore mother cell. After fertilisation, the ovule develops into the seed and the ovary develops into the fruit. The integument becomes the seed coat.',
        'A useful way to remember the ploidy of structures is this: the plant body is diploid, the spore mother cells are diploid, the spores are haploid, the gametophytes are haploid, the gametes are haploid, the zygote is diploid, the endosperm is triploid, and the seed coat and pericarp are diploid. Questions often ask for ploidy, so keep this list ready.',
      ],
    },
    {
      title: 'Microsporogenesis and the pollen grain',
      paragraphs: [
        'Microsporogenesis is the formation of microspores from microspore mother cells. The process happens by meiosis, so the resulting microspores are haploid. The four microspores remain together as a tetrad for some time, then separate. Each microspore develops into a pollen grain, which is the male gametophyte. The pollen grain has two layers: the outer exine made of sporopollenin and the inner intine made of pectin and cellulose.',
        'Sporopollenin is one of the most resistant organic materials known. It protects the pollen grain from high temperatures, strong acids and alkalis, and enzymes. It is because of sporopollenin that pollen grains are well preserved as fossils. The exine has spiny or smooth surfaces depending on the species. The intine has pores from which the pollen tube emerges during germination.',
        'Inside the pollen grain, the cytoplasm is divided into a large vegetative cell and a small generative cell. The vegetative cell has abundant food reserves and a large irregular nucleus. The generative cell is smaller and spindle-shaped. In most angiosperms, pollen is shed at the two-celled stage, with the generative cell still undivided. In some species such as wheat and rice, the generative cell divides before shedding, so pollen is shed at the three-celled stage.',
        'Pollen viability varies widely. In some cereals like rice and wheat, pollen loses viability within about thirty minutes. In some members of Rosaceae and Leguminosae, pollen remains viable for months. Pollen grains are tiny, about 25 to 50 micrometres in diameter. They cause allergies in many people, for example Parthenium pollen. Pollen tablets and syrups are also used as food supplements and to improve performance in athletics.',
      ],
    },
    {
      title: 'Megasporogenesis and the embryo sac',
      paragraphs: [
        'Megasporogenesis is the formation of megaspores. A single megaspore mother cell in the nucellus undergoes meiosis to produce four megaspores arranged in a linear row. Usually the middle one, among the four, remains functional while the other three degenerate. The functional megaspore is haploid and develops into the female gametophyte called the embryo sac through three successive mitotic divisions.',
        'After the first mitotic division there are two nuclei, after the second four, and after the third eight. These eight nuclei arrange themselves into seven cells. At the micropylar end, two synergids and one egg cell form the egg apparatus. In the centre is a large central cell with two polar nuclei. At the chalazal end are three antipodal cells. This is the Polygonum type of embryo sac, which is seven-celled and eight-nucleate.',
        'The synergids have special finger-like thickenings at their base called the filiform apparatus. These guide the pollen tube into the embryo sac and help in pollen tube entry. The egg cell is the female gamete. The two polar nuclei in the central cell may fuse before fertilisation to form a diploid secondary nucleus. After triple fusion, the central cell becomes the primary endosperm cell.',
        'Some plants show other types of embryo sacs. For example, in Oenothera the embryo sac is four-nucleate, in Allium it is eight-nucleate but with a different arrangement, and in Peperomia it is sixteen-nucleate. ISC focuses mainly on the Polygonum type, but objective questions may mention that other types exist. Always base the numerical answer on the standard seven-celled, eight-nucleate Polygonum type unless the question says otherwise.',
      ],
    },
    {
      title: 'Pollination, outbreeding devices and pollen-pistil interaction',
      paragraphs: [
        'Pollination is the transfer of pollen grains from the anther to the stigma. If pollen is transferred to the stigma of the same flower, it is called autogamy. If it is transferred to another flower of the same plant, it is called geitonogamy, which is genetically similar to self-pollination because the pollen comes from the same plant. If pollen is transferred to a flower of a different plant of the same species, it is called xenogamy or cross-pollination, which brings genetic variation.',
        'Pollinating agents include wind, water, insects, birds, bats and other animals. Wind-pollinated flowers are small, dull-coloured, without nectar, and produce large amounts of light pollen with long feathery stigmas. Water-pollinated flowers are seen in aquatic plants such as Vallisneria and Zostera. Insect-pollinated flowers are bright, fragrant, have nectar and sticky pollen with spiny exine. This is called entomophily.',
        'Plants have several devices to prevent self-pollination and encourage cross-pollination. These include dichogamy, where the anther and stigma mature at different times; cleistogamy, where flowers never open, as in Commelina and Oxalis; herkogamy, where the anther and stigma are placed at different positions; and self-incompatibility, where the pollen fails to germinate on the stigma of the same flower or plant. These outbreeding devices maintain genetic diversity.',
        'After pollination, the pollen grain germinates on the stigma if it is compatible. The pollen tube grows through the style towards the ovule, carrying two male gametes. The synergid guides the pollen tube into the embryo sac. This whole process is called pollen-pistil interaction. If the pollen is incompatible, the pistil rejects it by chemical or structural mechanisms. Artificial hybridisation makes use of this knowledge, for example in emasculation and bagging.',
      ],
    },
    {
      title: 'Double fertilisation, endosperm and embryo development',
      paragraphs: [
        'The pollen tube enters the embryo sac through one of the synergids and releases two male gametes into the cytoplasm of the synergid. One male gamete fuses with the egg cell to form a diploid zygote. This fusion is called syngamy or fertilisation. The other male gamete fuses with the two polar nuclei or the secondary nucleus in the central cell. This is called triple fusion, because three nuclei fuse together.',
        'After triple fusion, the central cell becomes the primary endosperm nucleus, which is triploid. It develops into the endosperm, which stores food for the developing embryo. Because both syngamy and triple fusion occur in the same embryo sac, the process is called double fertilisation. It is unique to angiosperms. The zygote develops into the embryo, and the ovule becomes the seed.',
        'Endosperm development begins before embryo development. In most plants, the endosperm is completely consumed by the developing embryo, so the mature seed has no endosperm. Such seeds are called non-albuminous or ex-albuminous seeds, for example pea, bean and groundnut. In some plants, the endosperm persists in the mature seed and is called albuminous or endospermic seed, for example wheat, maize, castor and coconut. The coconut water is free nuclear endosperm.',
        'The embryo develops from the zygote. In dicot plants, the embryo has two cotyledons, while in monocot plants such as grasses, the embryo has one large shield-shaped cotyledon called the scutellum. The zygote first divides to form a proembryo, then a globular stage, then a heart-shaped stage in dicots, and finally a mature embryo. The suspensor pushes the embryo into the endosperm so that it can absorb nutrients.',
      ],
    },
    {
      title: 'Special reproductive phenomena and ISC exam focus',
      paragraphs: [
        'Apomixis is the production of seeds without fertilisation. It is a form of asexual reproduction that mimics sexual reproduction. Apomixis is important in agriculture because hybrid seeds produced this way retain the same desirable characters year after year, so farmers do not need to buy new hybrid seeds each season. Polyembryony is the presence of more than one embryo in a single seed, as seen in citrus and coconut. It may arise from multiple embryo sacs or from cells of the nucellus.',
        'Parthenocarpy is the development of fruit without fertilisation. Such fruits are seedless, for example seedless banana and seedless grape. Parthenocarpy can be induced artificially by applying growth hormones such as auxins and gibberellins. Parthenocarpy is different from apomixis: in parthenocarpy only the fruit develops without fertilisation, while in apomixis a seed with an embryo develops without fertilisation.',
        'Emasculation is the removal of anthers from a bisexual flower before they mature, to prevent self-pollination. Bagging is covering the emasculated flower with a paper bag to prevent pollination by unwanted pollen. When the stigma matures, compatible pollen is dusted on it and the flower is bagged again. This technique is used to produce hybrid seeds. For unisexual female flowers, emasculation is not needed, only bagging.',
        'For numericals, remember that a functional megaspore undergoes three mitotic divisions to form eight nuclei and seven cells. Double fertilisation involves two fusions: syngamy gives a diploid zygote, and triple fusion gives a triploid primary endosperm nucleus. Endosperm is triploid, the embryo is diploid, the seed coat is diploid, and the perisperm, which is leftover nucellus, is diploid. Perisperm is found in black pepper and beet.',
        'Common mistakes include calling the endosperm diploid, confusing synergids with antipodals, and saying double fertilisation occurs in all plants. Only angiosperms show double fertilisation. Also, remember that the egg apparatus consists of two synergids and one egg cell, while the three antipodals are at the chalazal end. A clear labelled diagram of the seven-celled embryo sac earns easy marks.',
      ],
    },
  ],

  'vid-bio-4': [
    {
      title: 'Organisms and their environment: adaptations and abiotic factors',
      paragraphs: [
        'Ecology is the study of interactions between organisms and their environment. The environment has abiotic factors such as temperature, water, light, soil and salinity, and biotic factors such as plants, animals and microbes. Every organism shows adaptations to its environment. These adaptations may be morphological, physiological or behavioural, and they help the organism survive and reproduce.',
        'Temperature is an important abiotic factor because most biological processes occur within a narrow temperature range. Organisms are classified as eurythermal if they can tolerate a wide range of temperatures and stenothermal if they can tolerate only a narrow range. In regions with extreme cold, some animals hibernate or migrate, and some plants become dormant. Polar bears and penguins show adaptations such as thick fur, blubber and compact body size to reduce heat loss.',
        'Water is essential for life. Organisms in dry habitats show desert adaptations. For example, camel has long legs, a water-storing stomach and concentrated urine. Plants called xerophytes have thick cuticles, sunken stomata and deep roots. In aquatic environments, organisms are adapted to salinity and oxygen levels. Freshwater organisms face the problem of water entering their bodies by osmosis, while marine organisms face water loss.',
        'Light is important for photosynthesis and for animal behaviour. Plants in forests show adaptations to low light under the canopy. Many animals are active only at night to avoid heat and predators. Soil provides nutrients and anchorage to plants. Soil pH, mineral content and water-holding capacity affect the type of vegetation. These factors together determine the habitat and distribution of organisms.',
      ],
    },
    {
      title: 'Population growth, regulation and age pyramids',
      paragraphs: [
        'A population is a group of individuals of the same species living in a given area at a given time. Population density is the number of individuals per unit area or volume. Population size changes due to births, deaths, immigration and emigration. The change in population size is given by the number of births plus immigrants minus deaths plus emigrants.',
        'If resources are unlimited, population grows exponentially. The rate of change is proportional to the current population: d N by d t = r N, where r is the intrinsic rate of natural increase. Integrating gives N = N zero e to the r t. This produces a J-shaped curve. Exponential growth is seen in a newly colonised habitat or in a laboratory culture where food is abundant.',
        'In nature, resources are limited, so growth slows as population approaches the carrying capacity K. The logistic growth equation is d N by d t = r N times K minus N over K. This gives an S-shaped or sigmoid curve. Initially growth is slow, then it becomes rapid, and then it slows and levels off at K. The growth rate is maximum when the population is half of the carrying capacity. Carrying capacity depends on food, space, predators and disease.',
        'Populations are regulated by density-dependent factors such as competition, predation and disease, and density-independent factors such as natural disasters and weather. Age pyramids show the proportion of individuals in different age groups. A broad-based pyramid indicates a growing population, a bell-shaped pyramid indicates a stable population, and a narrow-based pyramid indicates a declining population. These pyramids are useful for predicting future population trends.',
      ],
    },
    {
      title: 'Population interactions: competition, predation and symbiosis',
      paragraphs: [
        'Species interact in many ways, and these interactions affect population sizes. Competition occurs when two species use the same resource and both are harmed. Gause\'s competitive exclusion principle states that two species competing for the same limiting resource cannot coexist indefinitely; one will outcompete the other. Resource partitioning allows similar species to coexist by using different parts of a resource, for example different feeding zones in a forest.',
        'Predation is an interaction in which one species, the predator, benefits by killing and eating another species, the prey. Predators keep prey populations under control, which can increase species diversity by reducing the dominance of a single prey species. The classic example is the starfish Pisaster, which is a keystone predator. When it was removed from a rocky shore, species diversity dropped sharply because mussels took over the area.',
        'Mutualism is an interaction in which both species benefit. Lichens are a mutualism between a fungus and an alga. Mycorrhizae are mutualistic associations between fungi and plant roots, helping the plant absorb phosphorus and water. The interaction between a fig and its pollinator wasp is a highly specific mutualism. Commensalism is an interaction in which one species benefits and the other is neither harmed nor helped, for example an orchid growing on a mango tree or barnacles on a whale.',
        'Parasitism is an interaction in which one species, the parasite, benefits and the host is harmed. Parasites may be ectoparasites, living on the body surface, or endoparasites, living inside the host. Cuscuta, also called dodder, is a plant parasite that draws nutrients from the host plant. Malaria is caused by the parasite Plasmodium, which is carried by mosquitoes. Amensalism is an interaction in which one species is harmed and the other is unaffected, as in the release of antibiotics by some fungi.',
      ],
    },
    {
      title: 'Ecosystem structure, energy flow and productivity',
      paragraphs: [
        'An ecosystem is a functional unit of nature where living organisms interact with each other and with the physical environment. It has two main components: abiotic, which includes sunlight, water, soil, air and temperature, and biotic, which includes producers, consumers and decomposers. Producers are autotrophic organisms, mainly green plants and phytoplankton, which fix solar energy by photosynthesis. Consumers are heterotrophs that depend on producers directly or indirectly.',
        'Energy flow in an ecosystem is unidirectional. Sunlight is the ultimate source of energy. Solar energy is captured by producers and converted into chemical energy. This is called gross primary productivity, the rate at which producers capture solar energy. Some of this energy is used by producers for respiration, and the remaining energy is stored as biomass. Net primary productivity is gross primary productivity minus respiration, and it is the energy available to consumers.',
        'According to Lindeman\'s ten percent law, only about ten percent of the energy at one trophic level is transferred to the next trophic level. The rest is lost mainly as heat, in respiration and other metabolic activities. Because of this large loss, food chains usually have only four to five trophic levels, and the pyramid of energy is always upright. A larger biomass of producers is needed at the base to support a smaller biomass of top consumers.',
        'A food chain shows the linear transfer of energy from producers to herbivores and then to carnivores. In nature, food chains are interconnected to form a food web. A food web makes the ecosystem more stable, because if one prey species declines, predators can switch to another. Decomposition is the breakdown of dead organic matter by decomposers. The steps of decomposition are fragmentation, leaching, catabolism, humification and mineralisation. Humus is a dark, colloidal substance that improves soil fertility.',
      ],
    },
    {
      title: 'Ecological pyramids, succession and nutrient cycling',
      paragraphs: [
        'Ecological pyramids show the relationship between trophic levels in terms of numbers, biomass or energy. A pyramid of numbers can be upright, as in a grassland, or inverted, as in a single tree supporting many insects. A pyramid of biomass can also be inverted in an aquatic ecosystem, where a small biomass of phytoplankton supports a larger biomass of zooplankton and fish because the phytoplankton reproduce very fast. A pyramid of energy is always upright because energy is lost at each transfer.',
        'Ecological succession is the gradual and directional change in the species composition of an ecosystem over time. Primary succession starts on a bare area where no life existed before, such as a newly formed volcanic island or a bare rock. Secondary succession starts on an area where life existed before but was destroyed, such as a burnt forest. Pioneer species establish first, then grasses and shrubs, and finally trees form a climax community.',
        'Nutrient cycling is the movement of nutrients through the biotic and abiotic components of an ecosystem. The carbon cycle moves carbon through the atmosphere, plants, animals and decomposers. The phosphorus cycle is mainly sedimentary, since phosphorus is found in soil and rocks and is not present in the atmosphere. Nitrogen is fixed by bacteria such as Rhizobium in legume root nodules and by free-living bacteria such as Azotobacter. Denitrifying bacteria return nitrogen to the atmosphere.',
        'Biodiversity conservation is important for ecosystem stability. The main threats to biodiversity are habitat loss, overexploitation, invasive species and pollution. Conservation methods include in-situ conservation, where species are protected in their natural habitats, such as national parks and biosphere reserves, and ex-situ conservation, where species are protected outside their habitats, such as zoos, botanical gardens, seed banks and cryopreservation. Sacred groves and sacred lakes are traditional in-situ conservation methods.',
      ],
    },
    {
      title: 'ISC exam focus: numericals, graphs and common mistakes',
      paragraphs: [
        'A typical numerical gives gross primary productivity and respiration loss and asks for net primary productivity. The answer is NPP = GPP minus R. Then a second part asks for energy available to herbivores, which is ten percent of NPP. For example, if GPP is 1000 and R is 400, then NPP is 600, and energy to herbivores is 60 kilocalories per square metre per year. Follow the ten percent law for each higher level.',
        'Graph questions ask you to identify J-shaped and S-shaped growth curves. The J-shaped curve is exponential growth with unlimited resources. The S-shaped curve is logistic growth with limited resources and a carrying capacity. The point where the logistic curve levels off is K. The point of maximum growth rate is K over two. Be ready to label axes, K and the inflection point on the graph.',
        'Common mistakes include saying the pyramid of energy can be inverted. It cannot; it is always upright. Also, do not confuse the pyramid of biomass and the pyramid of numbers. In a aquatic ecosystem, the biomass pyramid can be inverted, but the energy pyramid cannot. Another common mistake is to confuse the ten percent law with the ten percent rule of energy loss; state that only about ten percent is transferred to the next level.',
        'For interaction questions, remember the sign convention. Mutualism is plus plus, competition is minus minus, predation and parasitism are plus minus, commensalism is plus zero, and amensalism is minus zero. Identify the example and the type carefully. For example, lichen is mutualism, Cuscuta is parasitism, and an orchid on a mango tree is commensalism. A single clear sentence with the sign convention earns marks.',
        'For population questions, remember that the logistic growth rate has a carrying capacity K. If the question asks when growth is fastest, the answer is at N = K over two. If the question asks about age pyramids, a broad base means growing population. These small facts are often asked as one-mark questions, so keep them ready for quick revision.',
      ],
    },
  ],
  // DEEP_BIO_MORE
};
