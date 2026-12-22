import type { HubChapter } from '../types';

export const BIO_5: HubChapter = {
  id: 'bio-5',
  subject: 'biology',
  order: 5,
  branch: 'Ecology & Environment',
  title: 'Ecology & Environment',
  tagline: 'Populations, ecosystems, energy flow, biodiversity, conservation and environmental issues.',
  notes: [
    {
      heading: 'Organisms, populations and interactions',
      points: [
        'Adaptations can be morphological (cactus spines, camouflage), physiological (desert animals excreting concentrated urine, aestivation) or behavioural (migration, courtship). Organisms are also classified by thermal tolerance (eurythermal and stenothermal) and water tolerance (euryhaline and stenohaline).',
        'Population attributes: size (N), natality, mortality, sex ratio and age distribution (pyramids: expanding, stable, declining). Exponential growth: N_t = N₀ e^(rt), where r is the intrinsic rate of natural increase. Logistic growth adds carrying capacity K: dN/dt = rN[(K − N)/K], giving a sigmoid (S-shaped) curve.',
        'Population interactions: mutualism (lichen: alga + fungus; mycorrhiza; fig–wasp; sea anemone–clownfish), competition (Darwin’s finches; Gause’s competitive exclusion principle: two competing species cannot coexist indefinitely on the same limiting resource), predation (starfish Pisaster controls mussels), parasitism (Cuscuta on hedge plants, liver fluke, malaria parasite; brood parasitism in koel), commensalism (clownfish with sea anemone, cattle egret with cattle), amensalism (secretions of Penicillium harm bacteria).',
        'Predation is a community-level interaction; the prey population is regulated by the predator, and the predator population follows the prey (cyclic fluctuations).',
      ],
    },
    {
      heading: 'Ecosystem: structure, energy flow and productivity',
      points: [
        'Ecosystem components: abiotic factors (temperature, water, light, soil) and biotic factors (producers, consumers, decomposers). Producers (autotrophs) fix solar energy; consumers are herbivores (primary), carnivores (secondary, tertiary); decomposers (bacteria and fungi) break down dead organic matter.',
        'Food chains are grazing (Grassland: grass → grasshopper → frog → snake → hawk) or detritus (dead leaves → earthworm → bird). Trophic levels are levels of energy transfer. Food webs are inter-connected food chains and are more stable.',
        'Energy flow is unidirectional: sun → producers → consumers → decomposers. Lindeman’s 10% law: only about 10% of the energy at one trophic level is transferred to the next; the rest is lost as heat in respiration.',
        'Ecological pyramids: pyramid of number (may be inverted, as in a single banyan tree supporting many insects), pyramid of biomass (may be inverted in ocean, where phytoplankton have less biomass than zooplankton) and pyramid of energy (always upright).',
        'Gross primary productivity (GPP) is the total organic matter fixed; net primary productivity (NPP) = GPP − respiration. Standing crop is the biomass present at a given time. Decomposition steps: fragmentation, leaching, catabolism, humification (humus is resistant to microbes) and mineralisation (inorganic nutrients released).',
        'Ecological succession: primary succession begins on bare rock with pioneer species (lichens and mosses) and takes a long time; secondary succession begins where vegetation was destroyed (faster). Hydrarch succession moves from water to forest; xerarch moves from dry rock to forest. Climax community is self-sustaining; the pioneer stage is not.',
      ],
    },
    {
      heading: 'Biodiversity and its conservation',
      points: [
        'Levels of biodiversity: genetic (variation within a species), species (variety of species) and ecological (variety of ecosystems). India has about 8.1% of global species diversity and is one of the mega-diverse countries.',
        'Patterns: species diversity decreases from the equator to the poles (latitudinal gradient); the tropical Amazon rain forest has the greatest biodiversity. Species–area relationship: log S = log C + Z log A. For small areas, the slope Z is 0.1–0.2; for large areas such as entire continents, Z is 0.6–1.2.',
        'Causes of biodiversity loss: habitat loss and fragmentation (most important), over-exploitation (teak, rhinos), alien species invasion (Nile perch in Lake Victoria; water hyacinth), co-extinction (host–parasite, plant–pollinator). The IUCN Red List classifies species as extinct, critically endangered, endangered, vulnerable, etc.',
        'In-situ conservation: biodiversity hotspots (Western Ghats–Sri Lanka, Himalaya, Indo-Burma), biosphere reserves, national parks, wildlife sanctuaries and sacred groves. Ex-situ conservation: captive breeding, zoos, botanical gardens, gene banks, tissue culture and cryopreservation.',
        'Biodiversity hotspots have high species richness, high endemism and a high rate of habitat loss. India has two of the world’s hotspots (Western Ghats–Sri Lanka and Himalaya; some lists add Indo-Burma and Sundaland).',
      ],
    },
    {
      heading: 'Environmental issues and their management',
      points: [
        'Air pollution: gases and dust cause respiratory diseases. Control methods: electrostatic precipitators (remove fine particles), scrubbers (remove SO₂), catalytic converters with unleaded petrol in vehicles. The Taj Mahal is affected by acid rain from SO₂ and NO₂.',
        'Water pollution: sewage adds organic matter and raises BOD; biomagnification of DDT increases its concentration at each trophic level (maximum in humans). Eutrophication from fertilisers causes algal blooms and fish deaths.',
        'Solid waste management: sanitary landfills, incineration and composting. E-waste and radioactive waste need special disposal. Recycling reduces the load on landfills.',
        'Greenhouse effect and global warming: CO₂, CH₄, CFCs and N₂O trap infrared radiation and raise global temperature. The Montreal Protocol (1987) phases out ozone-depleting substances such as CFCs. The ozone shield in the stratosphere absorbs UV radiation; its thinning causes the Antarctic ozone hole.',
        'Deforestation causes loss of habitat, soil erosion and floods. The Chipko movement (1970s) protected Himalayan forests through non-violent resistance; Joint Forest Management involves local communities in forest protection.',
      ],
    },
  ],
  callouts: [
    { kind: 'diagram', title: 'Diagram: energy flow and trophic levels', lines: ['Def: Sun → producers (first trophic level) → primary consumers (herbivores) → secondary consumers (small carnivores) → tertiary consumers (top carnivores).', 'Def: Decomposers act at every level and recycle nutrients; energy is lost as heat at each step (about 90%).', 'Def: Only about 10% of energy passes to the next level, so food chains usually have only 3–4 trophic levels.', 'Def: Pyramid of energy is always upright; pyramids of number and biomass can be inverted.'] },
    { kind: 'diagram', title: 'Diagram: logistic (S-shaped) population growth', lines: ['Def: dN/dt = rN[(K − N)/K]', 'Def: N = population density; r = intrinsic rate of natural increase; K = carrying capacity.', 'Def: Lag phase, exponential (log) phase and stationary (plateau) phase near K.', 'Def: Exponential growth N_t = N₀ e^(rt) applies when resources are unlimited; no real population grows this way for long.'] },
    { kind: 'term', title: 'Terminology for full marks', lines: ['Def: Standing crop: biomass or number of organisms present at a given time.', 'Def: Decomposition: breakdown of complex organic matter into inorganic substances by decomposers; steps are fragmentation, leaching, catabolism, humification and mineralisation.', 'Def: Endemism: species that are found only in a particular area.', 'Def: Biomagnification: increase in the concentration of a toxic substance at successive trophic levels.'] },
    { kind: 'trap', title: 'Exam traps', lines: ['Def: The pyramid of energy is always upright; the pyramid of biomass can be inverted in aquatic ecosystems. Do not state that all pyramids are upright.', 'Def: Gause’s competitive exclusion principle states that two species with identical niches cannot coexist indefinitely; Darwin’s finches illustrate adaptive radiation after competition.', 'Def: BOD measures organic pollution; higher BOD means more organic waste and more pollution. Clean water has low BOD.', 'Def: 10% law: only about 10% of energy is transferred to the next trophic level, so the top consumer gets very little of the Sun’s energy.'] },
  ],
  glossary: [
    { term: 'Carrying capacity (K)', meaning: 'The maximum population size that an environment can sustain indefinitely.' },
    { term: 'Ecosystem services', meaning: 'Benefits people get from ecosystems, such as oxygen, pollination, clean water and climate control.' },
    { term: 'Hotspot', meaning: 'A biogeographic region with high species richness and high endemism that is under severe habitat threat.' },
    { term: 'Ecological succession', meaning: 'The gradual change in the species composition of a community over time, leading to a climax community.' },
  ],
  examTraps: [
    'Exponential growth is J-shaped and has no carrying capacity; logistic growth is S-shaped and slows as N approaches K.',
    'In decomposition, humus is formed by humification and is resistant to microbial action. Mineralisation releases inorganic nutrients from humus.',
    'Methyl mercury poisoning (Minamata disease) is a classic example of biomagnification. DDT concentration also increases from water to fish to birds.',
  ],
  lab: {
    title: 'Virtual lab: quadrat sampling — population density and species diversity',
    objective: 'Sample a virtual grassland with 1 m × 1 m quadrats, estimate the density and frequency of plant species, and calculate the Simpson index of diversity.',
    apparatus: ['Virtual grassland with 10 random 1 m × 1 m quadrats', 'Quadrat frame (25 cm × 25 cm or 1 m × 1 m)', 'Field notebook and identification chart', 'Calculator / spreadsheet for density and diversity index'],
    procedure: [
      'Lay the quadrat frame at randomly chosen positions in the grassland. Count the number of individuals of each species inside each quadrat.',
      'Compute density for each species: number of individuals / total area sampled. Express in individuals per m².',
      'Compute frequency: percentage of quadrats in which a species occurs = (number of quadrats containing the species / total quadrats) × 100.',
      'Tabulate the counts (nᵢ) and total individuals (N). Compute Simpson’s index D = 1 − Σ(nᵢ/N)² (higher D means higher diversity).',
      'Compare a grazed and an ungrazed area: record which area has higher diversity and which has a dominant species.',
    ],
    observations: [
      { label: 'Number of quadrats sampled', expected: '10 quadrats of 1 m × 1 m = 10 m² total area' },
      { label: 'Species A count per quadrat', expected: 'Example: 4, 5, 3, 6, 4, 5, 3, 4, 5, 4 → mean 4.3 m⁻²' },
      { label: 'Frequency of species A', expected: 'Present in 10/10 quadrats = 100%' },
      { label: 'Simpson’s diversity index', expected: 'Between 0 and 1; closer to 1 means higher diversity' },
      { label: 'Grazed vs ungrazed area', expected: 'Ungrazed area usually shows higher species richness and diversity' },
    ],
    formulas: [
      { label: 'Density', expr: 'Density = total individuals of a species / total area sampled' },
      { label: 'Frequency', expr: 'Frequency (%) = (quadrats with the species / total quadrats) × 100' },
      { label: 'Simpson’s index', expr: 'D = 1 − Σ (nᵢ / N)², where nᵢ = individuals of species i, N = total individuals' },
      { label: 'Species–area relationship', expr: 'log S = log C + Z log A' },
      { label: 'Logistic growth', expr: 'dN/dt = rN[(K − N)/K]' },
    ],
    errorSources: ['Non-random placement of quadrats (choosing only convenient spots)', 'Species misidentification, especially of similar grasses', 'Counting edge plants inside the frame twice', 'Too few quadrats give an unreliable estimate of diversity'],
    safety: ['Do not sample protected areas without permission. Avoid trampling vegetation and never pick endangered plants.', 'Watch for snakes, insects and thorny plants in the field. Wear closed shoes and carry a first-aid kit.', 'Wash hands after fieldwork and do not taste any plant material.'],
    viva: [
      { q: 'Why must quadrats be placed randomly?', a: 'Random placement avoids bias. If quadrats are placed only in convenient spots, the counts over- or underestimate the real population. Random sampling gives a representative estimate.' },
      { q: 'What does a high Simpson index mean?', a: 'The Simpson index D = 1 − Σ(nᵢ/N)² measures evenness and diversity. When many species are present in similar numbers, Σ(nᵢ/N)² is small, so D is close to 1, showing high diversity.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'bio5-m1', topic: 'Energy flow', question: 'According to Lindeman’s 10% law, if producers fix 20,000 kJ of energy, the energy available to the secondary consumer is about:', options: ['2000 kJ', '200 kJ', '20 kJ', '2 kJ'], answer: 1, explanation: 'Producers → primary consumer: 10% of 20,000 = 2000 kJ. Primary → secondary consumer: 10% of 2000 = 200 kJ.' },
      { id: 'bio5-m2', topic: 'Population growth', question: 'The logistic growth equation dN/dt = rN[(K − N)/K] gives a curve that is:', options: ['J-shaped with no limit', 'S-shaped (sigmoid) and levels off at K', 'Straight line', 'Exponential without carrying capacity'], answer: 1, explanation: 'As N approaches the carrying capacity K, the term (K − N)/K falls towards zero and growth slows. The resulting curve is sigmoid (S-shaped).' },
      { id: 'bio5-m3', topic: 'Population interactions', question: 'The relationship between a clownfish and a sea anemone is an example of:', options: ['Parasitism', 'Mutualism', 'Commensalism', 'Competition'], answer: 2, explanation: 'The clownfish gains protection from predators by living among the anemone’s stinging tentacles, while the anemone is not harmed or helped. One gains, the other is unaffected: commensalism.' },
      { id: 'bio5-m4', topic: 'Biodiversity', question: 'Which of the following is an ex-situ method of conservation?', options: ['National park', 'Biosphere reserve', 'Sacred grove', 'Cryopreservation in a gene bank'], answer: 3, explanation: 'Ex-situ conservation keeps species outside their natural habitat: zoos, botanical gardens, gene banks and cryopreservation. National parks, biosphere reserves and sacred groves are in-situ.' },
    ],
    drills: [
      { id: 'bio5-d1', topic: 'Simpson’s index', kind: 'numerical', question: 'In a quadrat sample, species A has 30 individuals, species B has 20 and species C has 50. Find Simpson’s index D.', answer: 'D = 0.62', working: 'N = 100. Σ(nᵢ/N)² = (0.3)² + (0.2)² + (0.5)² = 0.09 + 0.04 + 0.25 = 0.38. D = 1 − 0.38 = 0.62.' },
      { id: 'bio5-d2', topic: 'Logistic growth', kind: 'short', question: 'What is carrying capacity? How does it limit population growth?', answer: 'Carrying capacity (K) is the maximum population size that an environment can support with the available resources. As N approaches K, resources become limiting, natality falls and mortality rises, so growth slows and the population levels off near K.' },
      { id: 'bio5-d3', topic: 'Environmental issues', kind: 'short', question: 'What is biomagnification? Give one example and one harmful effect.', answer: 'Biomagnification is the increase in concentration of a toxic, non-degradable substance at successive trophic levels of a food chain. Example: DDT accumulates from water to plankton to fish to fish-eating birds, causing eggshell thinning. Mercury accumulates as methyl mercury and causes Minamata disease in humans.' },
    ],
  },
  video: {
    hook: 'Only one-tenth of the energy in a blade of grass reaches the deer that eats it. That simple rule limits the length of every food chain.',
    points: ['Population growth and interactions', 'Energy flow and ecological pyramids', 'Biodiversity hotspots and conservation', 'Pollution, ozone and climate change'],
  },
};
