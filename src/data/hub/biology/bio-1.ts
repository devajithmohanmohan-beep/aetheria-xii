import type { HubChapter } from '../types';

export const BIO_1: HubChapter = {
  id: 'bio-1',
  subject: 'biology',
  order: 1,
  branch: 'Plant & Human Reproduction',
  title: 'Reproduction',
  tagline: 'Flowering plant reproduction, embryo sac, double fertilisation, human reproduction and reproductive health.',
  notes: [
    {
      heading: 'Flower structure and microsporogenesis (male gametophyte)',
      points: [
        'A typical angiosperm flower has four whorls: calyx (sepals), corolla (petals), androecium (stamens) and gynoecium (carpels). The stamen has a filament and a terminal two-lobed anther with four microsporangia (pollen sacs).',
        'A microsporangium wall has four layers: epidermis, endothecium, middle layers and tapetum. The tapetum is the innermost layer; it nourishes the developing pollen and contributes sporopollenin to the pollen wall.',
        'Microspore mother cells (2n) in the pollen sac undergo meiosis to form microspore tetrads (n). Each microspore develops into a pollen grain with a two-layered wall: the outer exine (sporopollenin, resistant to chemicals) and inner intine (cellulose and pectin), with a germ pore.',
        'At maturity, about 60% of angiosperm pollen grains are shed at the 2-celled stage (a large vegetative cell and a small generative cell); the rest are shed at the 3-celled stage after the generative cell divides.',
        'Pollen grains of many species cause allergies (for example Parthenium, Amaranthus); pollen tablets are used as food supplements and pollen banks store pollen in liquid nitrogen.',
      ],
    },
    {
      heading: 'Megasporogenesis and the embryo sac (female gametophyte)',
      points: [
        'The ovule has a stalk (funicle), a basal hilum, protective integuments enclosing the nucellus, and a small opening called the micropyle. The region where the micropyle and funicle meet the ovule body is the chalaza.',
        'One megaspore mother cell (2n) in the nucellus undergoes meiosis to form four megaspores (n). Usually only one megaspore remains functional; the other three degenerate.',
        'The functional megaspore divides three times by mitosis to form an 8-nucleate, 7-celled embryo sac: one egg cell and two synergids at the micropylar end (the egg apparatus), three antipodal cells at the chalazal end, and a large central cell with two polar nuclei.',
        'The synergids have a special thickening at the micropylar tip called the filiform apparatus. It guides the pollen tube into the embryo sac.',
        'In a mature ovule, the egg apparatus lies close to the micropyle, the antipodals lie at the chalaza, and the polar nuclei lie in the central cell. This arrangement is the standard diagram for ISC.',
      ],
    },
    {
      heading: 'Pollination, double fertilisation and seed development',
      points: [
        'Autogamy is pollination within the same flower; geitonogamy is between flowers of the same plant; xenogamy is between flowers of different plants. Xenogamy brings genetically different pollen and is the only type that requires a pollinating agent.',
        'Pollinating agents: abiotic (wind – anemophily, water – hydrophily) and biotic (animals – entomophily, including bees, butterflies and birds). Wind-pollinated flowers have small, dull, light pollen and feathery stigmas; water-pollinated plants include Vallisneria and Zostera.',
        'After compatible pollination, the pollen tube grows through the style and enters the ovule through the micropyle (porogamy). The pollen tube discharges two male gametes into the synergid.',
        'Double fertilisation: one male gamete fuses with the egg cell (syngamy) to form a diploid zygote (2n); the second male gamete fuses with the two polar nuclei (triple fusion) to form the triploid primary endosperm nucleus (3n).',
        'Post-fertilisation: the zygote develops into the embryo; the primary endosperm nucleus becomes the endosperm, which nourishes the embryo; the ovule becomes the seed and the ovary becomes the fruit. Parthenocarpy is fruit development without fertilisation (for example banana).',
      ],
    },
    {
      heading: 'Human reproduction and reproductive health',
      points: [
        'Testis: seminiferous tubules contain spermatogonia, Sertoli cells (nourish germ cells) and Leydig cells (secrete testosterone). Spermatogenesis from a spermatogonium gives four sperm after meiosis. A sperm has head (nucleus + acrosome), neck, middle piece (mitochondria) and tail.',
        'Ovary: the primary oocyte completes meiosis I just before ovulation to form a secondary oocyte and a first polar body. The menstrual cycle is 28 days: follicular phase, ovulation on about day 14 triggered by an LH surge, and luteal phase with the corpus luteum secreting progesterone.',
        'Fertilisation occurs in the ampullary–isthmic junction of the fallopian tube. The zygote divides by cleavage to form a morula and then a blastocyst. Implantation occurs when the trophoblast invades the endometrium; the inner cell mass differentiates into the embryo. The placenta provides nutrition, respiration, excretion, endocrine function (hCG, hPL, progesterone, estrogens) and immunity.',
        'Gestation is about 9 months. Parturition is triggered by signals from the mature fetus and placenta, and oxytocin causes strong uterine contractions. Colostrum, the first milk, is rich in IgA antibodies.',
        'Reproductive health: family planning methods include physical barriers (condoms), IUDs (CuT), hormonal pills, surgical sterilisation (vasectomy, tubal ligation). ART includes IVF, ZIFT, GIFT and ICSI. Sexually transmitted infections (gonorrhoea, syphilis, chlamydiasis, genital herpes, HIV) need early diagnosis. Amniocentesis is for prenatal diagnosis; it is illegal in India for sex determination.',
      ],
    },
  ],
  callouts: [
    { kind: 'diagram', title: 'Labeled diagram: 7-celled, 8-nucleate embryo sac', lines: ['Def: Micropylar end (top): egg cell + 2 synergids (with filiform apparatus).', 'Def: Centre: central cell with 2 polar nuclei (fuse during triple fusion).', 'Def: Chalazal end (bottom): 3 antipodal cells.', 'Def: Ploidy: egg cell n, synergids n, antipodals n, polar nuclei n each; primary endosperm nucleus 3n; zygote 2n.', 'Def: Micropyle: the entry point of the pollen tube; filiform apparatus guides it.'] },
    { kind: 'diagram', title: 'Labeled diagram: T.S. of an anther (four layers)', lines: ['Def: Outer layers: epidermis, endothecium, middle layers.', 'Def: Innermost: tapetum (nourishes pollen, adds sporopollenin).', 'Def: Inside: pollen sac with microspore mother cells (2n) → microspore tetrads (n) → pollen grains.', 'Def: Four microsporangia per anther; two per lobe.'] },
    { kind: 'note', title: 'Ploidy summary for ISC', lines: ['Def: Microspore mother cell 2n → microspores n; megaspore mother cell 2n → megaspore n.', 'Def: Zygote 2n; primary endosperm nucleus 3n; perisperm (where present) 2n.', 'Def: Nucellus 2n; integuments 2n; endosperm 3n; embryo 2n.'] },
    { kind: 'term', title: 'Terminology to write correctly', lines: ['Def: Syngamy vs triple fusion: syngamy = male gamete + egg; triple fusion = male gamete + 2 polar nuclei.', 'Def: Porogamy: pollen tube enters through the micropyle.', 'Def: Parthenocarpy: fruit formation without fertilisation.', 'Def: Colostrum: first milk rich in IgA antibodies.'] },
    { kind: 'trap', title: 'Exam traps', lines: ['Def: The embryo sac is 7-celled but has 8 nuclei. The central cell has 2 polar nuclei; all other cells have one each.', 'Def: Pollen grains are usually 2-celled at shedding, not 3-celled in most angiosperms.', 'Def: Fertilisation is in the ampullary–isthmic junction, not the uterus.', 'Def: Ovule → seed; ovary → fruit. Do not reverse them.'] },
  ],
  glossary: [
    { term: 'Sporopollenin', meaning: 'A tough polymer in the exine of pollen grains; the most resistant organic material known.' },
    { term: 'Embryo sac', meaning: 'The female gametophyte of angiosperms, with 8 nuclei and 7 cells at maturity.' },
    { term: 'Double fertilisation', meaning: 'The occurrence of syngamy and triple fusion in the same embryo sac.' },
    { term: 'Parthenocarpy', meaning: 'Development of fruit without fertilisation, giving seedless fruit.' },
  ],
  examTraps: [
    'Do not label the central cell as 2 cells. It is one cell with two polar nuclei.',
    'Tapetum is the innermost layer of the anther wall, and it is the one that nourishes pollen. Endothecium helps in dehiscence.',
    'In the menstrual cycle, ovulation is triggered by the LH surge on about day 14. Estrogen peaks just before it.',
  ],
  lab: {
    title: 'Virtual lab: pollen germination in sucrose solution and T.S. of anther',
    objective: 'Observe the structure of a T.S. of anther under a virtual microscope and check pollen germination in sucrose solution.',
    apparatus: ['Virtual compound microscope', 'Virtual permanent slide of T.S. of a mature anther', 'Hibiscus pollen grains', 'Sucrose solutions (5%, 10%, 15%) with a pinch of boric acid', 'Cavity slide, coverslip and dropper', 'Safranin stain and wash bottle'],
    procedure: [
      'Mount the T.S. of anther on the virtual stage and focus first at low power, then at high power.',
      'Identify the four layers of the anther wall and the pollen sacs. Count the layers and locate the tapetum.',
      'Place a drop of 10% sucrose solution with a pinch of boric acid on a cavity slide. Dust Hibiscus pollen grains on it, cover, and leave for 15 minutes.',
      'Observe under the virtual microscope: pollen grains germinate with pollen tubes growing through the germ pore.',
      'Repeat with 5% and 15% sucrose and compare the germination percentage.',
    ],
    observations: [
      { label: 'Number of layers in anther wall', expected: 'Four: epidermis, endothecium, middle layers, tapetum' },
      { label: 'Number of microsporangia', expected: 'Four, two in each lobe' },
      { label: 'Pollen grains in 10% sucrose', expected: 'High germination; pollen tubes emerge from the germ pore' },
      { label: 'Pollen grains in 5% sucrose', expected: 'Low germination' },
      { label: 'Pollen grains in 15% sucrose', expected: 'Germination lower than at 10%; tubes may burst at very high concentration' },
    ],
    formulas: [
      { label: 'Microsporogenesis', expr: '1 microspore mother cell (2n) → 4 microspores (n)' },
      { label: 'Female gametophyte', expr: '1 megaspore (n) → 3 mitoses → 8 nuclei, 7 cells' },
      { label: 'Double fertilisation', expr: 'Egg (n) + male gamete (n) → zygote (2n); 2 polar nuclei (n + n) + male gamete (n) → PEN (3n)' },
    ],
    errorSources: ['Air bubbles under the coverslip mistaken for pollen grains', 'Sucrose concentration too high, causing pollen tubes to burst', 'Pollen grains collected from old dried flowers fail to germinate', 'Slide focused at the wrong plane, blurring the anther layers'],
    safety: ['Handle glass slides and coverslips by the edges.', 'Wear gloves when staining; safranin stains skin and clothes.', 'Wash the slides and dispose of them in the marked container; do not leave broken glass on the bench.'],
    viva: [
      { q: 'Why is 10% sucrose used for pollen germination?', a: 'It gives the right osmotic concentration and an energy source for the growing pollen tube. Very low sucrose gives poor germination; too high sucrose causes the tube to burst.' },
      { q: 'What is the function of the tapetum?', a: 'It nourishes the developing microspores and contributes sporopollenin to the exine. It also releases the enzyme callase to separate microspores from tetrads.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'bio1-m1', topic: 'Embryo sac', question: 'The mature embryo sac of a typical angiosperm has:', options: ['8 cells and 8 nuclei', '7 cells and 8 nuclei', '7 cells and 7 nuclei', '8 cells and 7 nuclei'], answer: 1, explanation: 'The 8 nuclei are arranged in 7 cells: 3 antipodals, 2 synergids, 1 egg cell, and 1 central cell with 2 polar nuclei. So there are 7 cells and 8 nuclei.' },
      { id: 'bio1-m2', topic: 'Double fertilisation', question: 'The primary endosperm nucleus is formed by the fusion of:', options: ['One male gamete with the egg cell', 'Two male gametes with the egg cell', 'One male gamete with two polar nuclei', 'Two polar nuclei only'], answer: 2, explanation: 'Triple fusion is the fusion of one male gamete with the two polar nuclei of the central cell. It produces the triploid primary endosperm nucleus (3n).' },
      { id: 'bio1-m3', topic: 'Anther structure', question: 'The innermost layer of the anther wall that nourishes the developing pollen is:', options: ['Epidermis', 'Endothecium', 'Middle layers', 'Tapetum'], answer: 3, explanation: 'The tapetum is the innermost layer. It nourishes microspores and supplies sporopollenin to the exine.' },
      { id: 'bio1-m4', topic: 'Human reproduction', question: 'Fertilisation in humans normally occurs in the:', options: ['Uterus', 'Ampullary–isthmic junction of the fallopian tube', 'Ovary', 'Cervix'], answer: 1, explanation: 'The sperm meets the ovum at the ampullary–isthmic junction. The zygote then travels to the uterus for implantation.' },
    ],
    drills: [
      { id: 'bio1-d1', topic: 'Ploidy', kind: 'short', question: 'State the ploidy of (a) antipodal cell, (b) primary endosperm nucleus, (c) zygote, (d) nucellus.', answer: '(a) n (haploid), (b) 3n (triploid), (c) 2n (diploid), (d) 2n (diploid).' },
      { id: 'bio1-d2', topic: 'Menstrual cycle', kind: 'short', question: 'Why is the LH surge important in the menstrual cycle?', answer: 'A rapid rise in LH around day 14 triggers the rupture of the mature Graafian follicle and release of the secondary oocyte (ovulation). It also converts the ruptured follicle into the corpus luteum.' },
      { id: 'bio1-d3', topic: 'Human reproduction', kind: 'short', question: 'List any three functions of the placenta.', answer: '(1) Supplies oxygen and nutrients to the fetus and removes CO₂ and metabolic wastes. (2) Secretes hormones such as hCG, hPL, progesterone and estrogens. (3) Provides passive immunity to the fetus through antibodies. (It also acts as an endocrine gland and a barrier.)' },
    ],
  },
  video: {
    lessonId: 'vid-bio-3',
    hook: 'One pollen grain carries two male gametes. One fertilises the egg, the other feeds the seed. This is double fertilisation, unique to flowering plants.',
    points: ['Anther and embryo sac structure', 'Pollination types and agents', 'Double fertilisation and seed development', 'Human reproduction and reproductive health'],
  },
};
