import { SubjectId, SUBJECTS } from './syllabus';
import { DEEP_CONTENT } from './deep';
import { AUDIO_DURATIONS } from './audioDurations';

export type LibrarySubject = 'motion' | SubjectId;

export type SceneKind =
  | 'orbit'
  | 'pendulum'
  | 'wave'
  | 'optics'
  | 'molecule'
  | 'circuit'
  | 'decay'
  | 'dna'
  | 'genetics'
  | 'cells'
  | 'graph'
  | 'area'
  | 'vector'
  | 'probability';

export interface NarrationCue {
  /** Approximate start time in seconds */
  at: number;
  text: string;
}

export interface ExplanationSection {
  heading: string;
  body: string;
}

export interface LibraryFormula {
  label: string;
  expr: string;
  meaning: string;
}

export interface SolvedQuestion {
  question: string;
  steps: string[];
  answer: string;
}

export interface DeepChapter {
  title: string;
  paragraphs: string[];
}

export interface AILesson {
  id: string;
  subject: LibrarySubject;
  unitTitle: string;
  title: string;
  subtitle: string;
  duration: number;
  scene: SceneKind;
  accent: string;
  accentSoft: string;
  tags: string[];
  hook: string;
  cues: NarrationCue[];
  deep: DeepChapter[];
  sections: ExplanationSection[];
  formulas: LibraryFormula[];
  solved: SolvedQuestion;
  tips: string[];
}

/** Unit number of each lesson in the ISC Class XII board syllabus. */
export const ISC_UNIT_BY_LESSON: Record<string, number> = {
  'vid-motion-1': 1,
  'vid-motion-2': 2,
  // Chemistry: 2 Electrochemistry, 3 Kinetics, 5 Coordination, 6 Haloalkanes
  'vid-chem-2': 2,
  'vid-chem-3': 3,
  'vid-chem-1': 5,
  'vid-chem-4': 6,
  // Physics: 4 EMI & AC, 5 EM Waves, 6 Optics, 8 Atoms & Nuclei
  'vid-phy-3': 4,
  'vid-phy-1': 5,
  'vid-phy-2': 6,
  'vid-phy-4': 8,
  // Biology: 1 Reproduction, 2 Genetics & Evolution, 5 Ecology
  'vid-bio-3': 1,
  'vid-bio-1': 2,
  'vid-bio-2': 2,
  'vid-bio-4': 5,
  // Mathematics: 4 Applications of Derivatives, 5 Integrals, 7 Probability, 8 Vectors & 3D
  'vid-math-1': 4,
  'vid-math-2': 5,
  'vid-math-4': 7,
  'vid-math-3': 8,
};

export const iscUnitOf = (lessonId: string): number => ISC_UNIT_BY_LESSON[lessonId] ?? 0;

export const ISC_UNIT_TOTAL: Record<LibrarySubject, number> = {
  motion: 2,
  chemistry: SUBJECTS.find((s) => s.id === 'chemistry')?.units.length ?? 10,
  physics: SUBJECTS.find((s) => s.id === 'physics')?.units.length ?? 9,
  biology: SUBJECTS.find((s) => s.id === 'biology')?.units.length ?? 5,
  mathematics: SUBJECTS.find((s) => s.id === 'mathematics')?.units.length ?? 9,
};

export const LIBRARY_SUBJECT_META: Record<
  LibrarySubject,
  { label: string; short: string; accent: string; soft: string }
> = {
  motion: { label: 'Motion', short: '00', accent: '#7dd3fc', soft: 'rgba(125, 211, 252, 0.14)' },
  chemistry: { label: 'Chemistry', short: '01', accent: '#fbbf24', soft: 'rgba(251, 191, 36, 0.14)' },
  physics: { label: 'Physics', short: '02', accent: '#38bdf8', soft: 'rgba(56, 189, 248, 0.14)' },
  biology: { label: 'Biology', short: '03', accent: '#34d399', soft: 'rgba(52, 211, 153, 0.14)' },
  mathematics: { label: 'Mathematics', short: '04', accent: '#a78bfa', soft: 'rgba(167, 139, 250, 0.14)' },
};

export const SCENE_LABELS: Record<SceneKind, string> = {
  orbit: 'Orbital Motion',
  pendulum: 'SHM Pendulum',
  wave: 'EM Wave',
  optics: 'Interference Fringes',
  molecule: '3D Molecule',
  circuit: 'Circuit & Current',
  decay: 'Decay Curve',
  dna: 'DNA Helix',
  genetics: 'Punnett Square',
  cells: 'Embryo Sac',
  graph: 'Growth Curve',
  area: 'Area Under Curve',
  vector: '3D Vectors',
  probability: 'Probability Tree',
};

type BaseLesson = Omit<AILesson, 'deep' | 'duration'> & { duration?: number };

const BASE_LESSONS: BaseLesson[] = [
  // ============================== MOTION ==============================
  {
    id: 'vid-motion-1',
    subject: 'motion',
    unitTitle: 'Physics in Motion',
    title: 'Orbital Motion: Why Planets Never Stop Falling',
    subtitle: 'Gravity, centripetal acceleration and the balance that keeps a satellite in orbit.',
    duration: 186,
    scene: 'orbit',
    accent: '#7dd3fc',
    accentSoft: 'rgba(125, 211, 252, 0.14)',
    tags: ['Gravitation', 'Circular Motion', 'Satellites'],
    hook: 'A satellite does not switch off gravity. It moves sideways so fast that it keeps missing the Earth.',
    cues: [
      { at: 0, text: 'Look at any planet. It moves in a curved path around the Sun, not in a straight line.' },
      { at: 26, text: 'Newton explained this with one idea. Gravity pulls the planet towards the Sun, so the planet falls.' },
      { at: 56, text: 'But the planet also has a sideways speed. While falling, it moves sideways and misses the Sun again and again.' },
      { at: 92, text: 'For a circular orbit, the gravitational pull provides the centripetal force. So G M m over r squared equals m v squared over r.' },
      { at: 128, text: 'Cancel the mass m. You get v equals the square root of G M over r. Closer orbits need higher speed.' },
      { at: 160, text: 'Remember the key line: gravity supplies the centripetal force. It never balances it; it acts as it.' },
    ],
    sections: [
      {
        heading: 'The core idea: falling around a curve',
        body: 'A satellite is always accelerating towards the centre of the Earth. This acceleration changes the direction of velocity, not its size. In a circular orbit the speed stays constant while the velocity vector keeps turning. That is why the motion is called uniform circular motion. If the sideways speed becomes too small, the satellite falls back to Earth. If it becomes too large, it escapes along an open path.',
      },
      {
        heading: 'Where the formula comes from',
        body: 'Gravitational force between Earth (M) and satellite (m) is F = GMm/r². Centripetal force needed for circular motion is F = mv²/r. In a stable orbit these are the same force, so GMm/r² = mv²/r. The satellite mass m cancels. This is a deep fact: a feather and a space station need the same speed at the same height. Solve for v to get v = √(GM/r). Use r measured from the centre of the Earth, not from the surface.',
      },
      {
        heading: 'Time period, Kepler and geostationary orbits',
        body: 'Time period T = 2πr/v. Substitute v = √(GM/r) and you get T² = (4π²/GM) r³, which is Kepler’s third law. This links height to period. A geostationary satellite must have T = 24 hours and orbit above the equator in the same direction as Earth’s rotation. That fixes its height near 36,000 km from the surface. Low Earth orbits at around 400 km have T near 90 minutes. Total mechanical energy of a satellite is negative: E = −GMm/(2r). Negative energy means the satellite is bound to the Earth.',
      },
    ],
    formulas: [
      { label: 'Newton’s Law of Gravitation', expr: 'F = G m₁ m₂ / r²', meaning: 'r is measured between the two centres.' },
      { label: 'Centripetal Acceleration', expr: 'a_c = v² / r = ω² r', meaning: 'Points towards the centre of the circle.' },
      { label: 'Orbital Speed', expr: 'v = √(G M / r)', meaning: 'Independent of the satellite’s mass.' },
      { label: 'Kepler’s Third Law', expr: 'T² = (4π² / G M) r³', meaning: 'Larger orbit means longer period.' },
      { label: 'Total Orbital Energy', expr: 'E = −G M m / (2 r)', meaning: 'Magnitude of kinetic energy is half of potential energy.' },
    ],
    solved: {
      question: 'A satellite orbits Earth at a height of 600 km. Take G = 6.67 × 10⁻¹¹ N m² kg⁻², M = 6 × 10²⁴ kg and R = 6400 km. Find its orbital speed.',
      steps: [
        'Convert height to metres and add Earth’s radius: r = 6400 + 600 = 7000 km = 7 × 10⁶ m.',
        'Use v = √(GM/r).',
        'GM = 6.67 × 10⁻¹¹ × 6 × 10²⁴ = 4.0 × 10¹⁴.',
        'v = √(4.0 × 10¹⁴ / 7 × 10⁶) = √(5.71 × 10⁷) ≈ 7.56 × 10³ m/s.',
      ],
      answer: 'v ≈ 7.56 km/s (about 27,200 km/h).',
    },
    tips: [
      'Always use orbital radius r = R + h. Using R alone is the most common mistake.',
      'Satellite mass m always cancels in orbital speed questions. If it is given, it is often a distractor.',
    ],
  },
  {
    id: 'vid-motion-2',
    subject: 'motion',
    unitTitle: 'Physics in Motion',
    title: 'Simple Harmonic Motion & the Wave Pendulum',
    subtitle: 'Restoring force, energy exchange and why period does not depend on mass.',
    duration: 174,
    scene: 'pendulum',
    accent: '#7dd3fc',
    accentSoft: 'rgba(125, 211, 252, 0.14)',
    tags: ['SHM', 'Oscillations', 'Waves'],
    hook: 'A pendulum does not care how heavy its bob is. It only cares how long the string is.',
    cues: [
      { at: 0, text: 'Watch these pendulums. Each one swings with a slightly different period, and together they create a travelling wave pattern.' },
      { at: 30, text: 'This is simple harmonic motion, or SHM. The force always points back towards the mean position and is proportional to displacement.' },
      { at: 62, text: 'Write F equals minus k x. The minus sign means the force opposes the displacement. That is why the motion repeats.' },
      { at: 95, text: 'For a simple pendulum with small angle, the restoring force gives T equals two pi times the square root of L over g.' },
      { at: 128, text: 'Notice what is missing. The mass of the bob is not in the formula. A heavy bob and a light bob of the same length keep the same time period.' },
      { at: 155, text: 'Energy keeps shifting between potential and kinetic. At the extremes all energy is potential. At the mean position all energy is kinetic.' },
    ],
    sections: [
      {
        heading: 'Defining SHM mathematically',
        body: 'SHM is oscillatory motion in which acceleration is proportional to displacement from the mean position and points towards it: a = −ω²x. Here ω is the angular frequency in rad/s. Displacement follows x = A sin(ωt + φ) or x = A cos(ωt + φ), where A is amplitude and φ is the phase constant. Velocity is v = ωA cos(ωt + φ), and maximum speed is v_max = ωA at the mean position. Acceleration is maximum ω²A at the extremes and zero at the centre.',
      },
      {
        heading: 'The pendulum and the spring',
        body: 'For a simple pendulum of length L, the component of weight along the tangent is mg sinθ. For small angles sinθ ≈ θ = x/L. This gives a restoring force ≈ −(mg/L)x, so the effective spring constant is k = mg/L. Then T = 2π√(m/k) = 2π√(L/g). For a mass on a spring, T = 2π√(m/k), so here mass matters. For a liquid column or a floating cylinder, you find effective k from the buoyant force and then use the same formula.',
      },
      {
        heading: 'Energy and the wave pendulum',
        body: 'Total mechanical energy in SHM is E = ½ m ω² A² and stays constant. Potential energy is U = ½ m ω² x² and kinetic energy is K = ½ m ω² (A² − x²). In the wave pendulum demonstration, pendulums have lengths solved so each has a slightly different frequency. When released together from one side, their phases drift. At certain moments they line up in a smooth wave shape; at others they look random. The pattern repeats as a beat. This shows that superposition of many SHM oscillations builds waves.',
      },
    ],
    formulas: [
      { label: 'SHM Condition', expr: 'a = −ω² x', meaning: 'Acceleration is proportional to −displacement.' },
      { label: 'Pendulum Period', expr: 'T = 2π √(L / g)', meaning: 'Valid for small angles (θ < 10°).' },
      { label: 'Spring–Mass Period', expr: 'T = 2π √(m / k)', meaning: 'Mass does matter for a spring.' },
      { label: 'Maximum Speed', expr: 'v_max = ω A', meaning: 'Occurs at the mean position.' },
      { label: 'Total Energy', expr: 'E = ½ m ω² A²', meaning: 'Constant at every point of the path.' },
    ],
    solved: {
      question: 'A simple pendulum has length 1.0 m. Find its time period and frequency. Take g = 9.8 m/s² and π² ≈ 9.8.',
      steps: [
        'Use T = 2π√(L/g).',
        '√(L/g) = √(1.0 / 9.8) = √(0.102) ≈ 0.3195 s.',
        'T = 2π × 0.3195 ≈ 2.01 s.',
        'Frequency f = 1/T ≈ 1/2.01 ≈ 0.497 Hz.',
      ],
      answer: 'T ≈ 2.0 s and f ≈ 0.5 Hz. This is the classic “seconds pendulum”.',
    },
    tips: [
      'A seconds pendulum has T = 2 s and L ≈ 0.99 m. It takes 1 s for each half-swing.',
      'In SHM graphs, displacement is sine, velocity is cosine (leads by π/2), acceleration is flipped sine (leads by π).',
    ],
  },

  // ============================== CHEMISTRY ==============================
  {
    id: 'vid-chem-1',
    subject: 'chemistry',
    unitTitle: 'Chemical Bonding & Coordination',
    title: 'VSEPR Theory: Molecular Shapes in 3D',
    subtitle: 'Lone pairs, bond angles, hybridisation and the geometry of SF₆, H₂O and NH₃.',
    duration: 198,
    scene: 'molecule',
    accent: '#fbbf24',
    accentSoft: 'rgba(251, 191, 36, 0.14)',
    tags: ['VSEPR', 'Hybridisation', 'Molecular Geometry'],
    hook: 'Electron pairs around a central atom push each other as far apart as possible. That single rule explains almost every molecular shape.',
    cues: [
      { at: 0, text: 'Molecules are not flat drawings. They are three-dimensional objects with real bond angles.' },
      { at: 28, text: 'VSEPR theory says electron pairs around a central atom repel each other and stay as far apart as possible.' },
      { at: 60, text: 'Count the steric number. It equals the number of sigma bonds plus the number of lone pairs on the central atom.' },
      { at: 95, text: 'Steric number two gives linear. Three gives trigonal planar. Four gives tetrahedral. Five gives trigonal bipyramidal. Six gives octahedral.' },
      { at: 132, text: 'Lone pairs occupy more space than bonding pairs. In water, two lone pairs squeeze the two O-H bonds to about one hundred four point five degrees.' },
      { at: 168, text: 'In SF six, six bonding pairs and zero lone pairs give a perfect octahedron with ninety degree angles and s p three d two hybridisation.' },
    ],
    sections: [
      {
        heading: 'The VSEPR counting recipe',
        body: 'Step 1: draw the Lewis structure and count valence electrons. Step 2: find the number of sigma bonds and lone pairs on the central atom. Step 3: add them to get the steric number (SN). Step 4: choose the electron-pair geometry from SN. Step 5: remove lone pairs from the shape name. For example, NH₃ has 3 bonds + 1 lone pair, so SN = 4. The electron geometry is tetrahedral, but the molecular shape is trigonal pyramidal. The lone pair compresses the H-N-H angle from 109.5° to about 107°.',
      },
      {
        heading: 'Repulsion order and angle distortion',
        body: 'Repulsion strength follows lone pair–lone pair > lone pair–bond pair > bond pair–bond pair. That is why water (2 lone pairs, 2 bonds) has 104.5°, ammonia (1 lone pair, 3 bonds) has 107°, and methane (0 lone pairs, 4 bonds) has 109.5°. Multiple bonds also repel more than single bonds. In CO₂, SN = 2 (two double bonds, each counts as one region), giving a linear shape with a 180° angle. In BF₃, SN = 3, giving trigonal planar with 120°.',
      },
      {
        heading: 'Hybridisation and examples you must know',
        body: 'Hybridisation is the mixing of atomic orbitals to form new equivalent orbitals. SN = 2 → sp (linear), 3 → sp² (trigonal planar), 4 → sp³ (tetrahedral), 5 → sp³d (trigonal bipyramidal), 6 → sp³d² (octahedral). Key molecules: CH₄ tetrahedral 109.5° sp³; H₂O bent 104.5° sp³; NH₃ pyramidal 107° sp³; SF₆ octahedral 90° sp³d²; PCl₅ trigonal bipyramidal 90°/120° sp³d; XeF₄ square planar 90° sp³d² (2 lone pairs); CO₂ linear 180° sp. Lone pairs occupy equatorial positions in trigonal bipyramidal shapes to reduce repulsion.',
      },
    ],
    formulas: [
      { label: 'Steric Number', expr: 'SN = (bonding pairs) + (lone pairs)', meaning: 'Also equals the number of hybrid orbitals.' },
      { label: 'Hybridisation', expr: 'spⁿ where n = SN − 1 (for SN ≥ 2)', meaning: 'SN 4 → sp³, SN 6 → sp³d².' },
      { label: 'Repulsion Order', expr: 'lp–lp > lp–bp > bp–bp', meaning: 'More lone pairs → smaller bond angle.' },
      { label: 'CO₂ Shape', expr: 'O = C = O, 180°, sp', meaning: 'Each double bond is one electron region.' },
    ],
    solved: {
      question: 'Predict the shape, hybridisation and bond angle of XeF₄.',
      steps: [
        'Xe has 8 valence electrons; 4 F atoms each form one single bond. So 4 bonding pairs.',
        'Remaining electrons on Xe = 8 − 4 = 4, which make 2 lone pairs.',
        'SN = 4 + 2 = 6, so hybridisation is sp³d² and electron geometry is octahedral.',
        'Both lone pairs go trans to each other (above and below the plane) to minimise repulsion.',
        'Molecular shape is square planar with 90° bond angles.',
      ],
      answer: 'XeF₄ is square planar, sp³d² hybridised, with 90° bond angles.',
    },
    tips: [
      'For VSEPR questions, always state: steric number → electron geometry → lone pairs → molecular shape → angle.',
      'SF₆ and XeF₄ are the most frequent “odd” shapes in ISC reasoning questions.',
    ],
  },
  {
    id: 'vid-chem-2',
    subject: 'chemistry',
    unitTitle: 'Electrochemistry',
    title: 'Galvanic Cells & the Nernst Equation',
    subtitle: 'From electron flow in a cell to exact voltage when concentrations change.',
    duration: 192,
    scene: 'circuit',
    accent: '#fbbf24',
    accentSoft: 'rgba(251, 191, 36, 0.14)',
    tags: ['Galvanic Cell', 'Nernst Equation', 'Gibbs Energy'],
    hook: 'A battery is a controlled chemical reaction that pushes electrons through a wire instead of heating the beaker.',
    cues: [
      { at: 0, text: 'In a galvanic cell, a spontaneous redox reaction is split into two half reactions in separate containers.' },
      { at: 30, text: 'Oxidation happens at the anode, which is the negative electrode. Reduction happens at the cathode, the positive electrode.' },
      { at: 66, text: 'Electrons travel through the external wire from anode to cathode. Ions move through the salt bridge to keep charge balanced.' },
      { at: 100, text: 'The standard cell potential is E cathode minus E anode. A positive value means the reaction is spontaneous.' },
      { at: 132, text: 'When concentrations are not standard, use the Nernst equation. E equals E naught minus zero point zero five nine one over n times log Q.' },
      { at: 165, text: 'At equilibrium, E becomes zero and E naught is linked to the equilibrium constant K by delta G naught equals minus n F E naught.' },
    ],
    sections: [
      {
        heading: 'Cell anatomy and sign convention',
        body: 'The Daniell cell uses zinc in ZnSO₄ as anode and copper in CuSO₄ as cathode. Zinc oxidises: Zn(s) → Zn²⁺(aq) + 2e⁻ (anode, −). Copper ions reduce: Cu²⁺(aq) + 2e⁻ → Cu(s) (cathode, +). The voltmeter reads electron-pushing tendency. The salt bridge (agar with KNO₃ or KCl) completes the circuit and prevents charge build-up. Since IUPAC, anode is always the negative terminal in a galvanic cell. In electrolytic cells, the anode is positive because an external supply drives the reaction.',
      },
      {
        heading: 'Nernst equation and the reaction quotient',
        body: 'For the general reaction aA + bB → cC + dD, write Q = [C]^c[D]^d / [A]^a[B]^b using only aqueous species and gases (pure solids and liquids are 1). Then E = E° − (2.303RT/nF) log Q. At 298 K, 2.303RT/F ≈ 0.0591 V, so E = E° − (0.0591/n) log Q. As the reaction proceeds, Q grows and E drops. When E = 0 the cell is dead; that is chemical equilibrium. Then log K = nE°/0.0591 at 298 K.',
      },
      {
        heading: 'Faraday’s laws and conductivity links',
        body: 'Charge passed Q = I t. The moles of electrons = I t / F, where F = 96500 C/mol. Mass deposited or liberated is m = (M I t)/(n F), where n is the number of electrons per formula unit. For example, electrolysis of CuSO₄ with 1 A for 965 s gives 0.01 mol e⁻ and 0.005 mol Cu. Molar conductivity Λ_m = (κ × 1000)/M. Kohlrausch’s law says limiting molar conductivity of an electrolyte equals the sum of the limiting ionic conductivities. This lets you calculate Λ° for weak electrolytes.',
      },
    ],
    formulas: [
      { label: 'Standard Cell Potential', expr: 'E°_cell = E°_cathode − E°_anode', meaning: 'Use reduction potentials for both electrodes.' },
      { label: 'Nernst Equation (298 K)', expr: 'E = E° − (0.0591 / n) log Q', meaning: 'n = moles of electrons transferred.' },
      { label: 'Gibbs Energy', expr: 'ΔG° = −n F E°_cell', meaning: 'Spontaneous when E° > 0.' },
      { label: 'Equilibrium Constant', expr: 'log K = n E° / 0.0591', meaning: 'At 298 K.' },
      { label: 'Faraday’s Law', expr: 'm = (M · I · t) / (n · F)', meaning: 'F = 96500 C mol⁻¹.' },
    ],
    solved: {
      question: 'For the cell Zn|Zn²⁺(0.1 M)||Cu²⁺(0.01 M)|Cu, E°_cell = 1.10 V. Find E_cell at 298 K.',
      steps: [
        'Write the cell reaction: Zn + Cu²⁺ → Zn²⁺ + Cu. n = 2.',
        'Q = [Zn²⁺] / [Cu²⁺] = 0.1 / 0.01 = 10.',
        'Use E = E° − (0.0591 / n) log Q.',
        'E = 1.10 − (0.0591 / 2) × log(10) = 1.10 − 0.02955 = 1.070 V.',
      ],
      answer: 'E_cell ≈ 1.07 V. It is slightly lower than E° because Q > 1.',
    },
    tips: [
      'If Q = 1 (all 1 M), E = E°. If Q < 1, E > E°.',
      'Never include pure solids or liquids in Q. Only aqueous ions and gases.',
    ],
  },
  {
    id: 'vid-chem-3',
    subject: 'chemistry',
    unitTitle: 'Chemical Kinetics',
    title: 'First-Order Kinetics & Half-Life',
    subtitle: 'Why half-life is constant and how temperature speeds up reactions.',
    duration: 181,
    scene: 'decay',
    accent: '#fbbf24',
    accentSoft: 'rgba(251, 191, 36, 0.14)',
    tags: ['Rate Law', 'Half-Life', 'Arrhenius'],
    hook: 'In a first-order reaction, the time to lose half of what is left is always the same — no matter where you start.',
    cues: [
      { at: 0, text: 'Chemical kinetics answers one question: how fast does a reaction happen?' },
      { at: 28, text: 'The rate law links rate to concentration. Rate equals k times concentration raised to the order.' },
      { at: 58, text: 'For a first-order reaction, the rate depends only on the first power of concentration.' },
      { at: 90, text: 'Integrating gives k equals two point three zero three over t, times log of initial concentration over remaining concentration.' },
      { at: 122, text: 'Put remaining concentration equal to half of initial. Then half-life equals zero point six nine three over k. It does not depend on initial concentration.' },
      { at: 152, text: 'Temperature increases k through the Arrhenius equation. Higher temperature means more molecules cross the activation energy barrier.' },
    ],
    sections: [
      {
        heading: 'Rate, order and units',
        body: 'For a reaction aA + bB → products, rate = −(1/a) d[A]/dt = k[A]^x[B]^y. The powers x and y are found by experiment, not from the balanced equation. Order = x + y. For zero order, rate = k and concentration falls in a straight line. For first order, rate = k[A] and a graph of ln[A] vs time is a straight line with slope −k. Units of k reveal the order: zero order → mol L⁻¹ s⁻¹; first order → s⁻¹; second order → L mol⁻¹ s⁻¹. Molecularity is a theoretical count of colliding species and is always a small whole number.',
      },
      {
        heading: 'Integrated laws and half-life',
        body: 'Zero order: [A] = [A]₀ − kt and t½ = [A]₀/(2k). First order: ln([A]₀/[A]) = kt or k = (2.303/t) log([A]₀/[A]). Half-life t½ = 0.693/k, independent of [A]₀. That is why radioactive decay and many organic reactions show constant half-life. In n half-lives, remaining fraction = (1/2)ⁿ. A useful check: after 3 half-lives, 12.5% remains. Examples of first order: radioactive decay, decomposition of H₂O₂, hydrolysis of sucrose in acid. Pseudo-first-order reactions, like ester hydrolysis in excess water, behave as first order because water concentration barely changes.',
      },
      {
        heading: 'Arrhenius and catalysis',
        body: 'The Arrhenius equation is k = A e^(−Ea/RT), where A is the frequency factor and Ea is activation energy. Taking logs: log k = log A − Ea/(2.303RT). Two temperatures give log(k₂/k₁) = (Ea/2.303R)(1/T₁ − 1/T₂). A rough rule of thumb: rate doubles for a 10 K rise near room temperature. A catalyst lowers Ea by providing a new path; it does not change ΔH or the equilibrium constant. Enzymes are biological catalysts and show high specificity.',
      },
    ],
    formulas: [
      { label: 'First-Order Rate Law', expr: 'Rate = k [A]', meaning: 'Order = 1.' },
      { label: 'Integrated First Order', expr: 'k = (2.303 / t) log([A]₀ / [A])', meaning: 'Use log base 10.' },
      { label: 'First-Order Half-Life', expr: 't½ = 0.693 / k', meaning: 'Independent of initial concentration.' },
      { label: 'After n Half-Lives', expr: '[A] = [A]₀ (1/2)ⁿ', meaning: 'n = total time / t½.' },
      { label: 'Arrhenius Equation', expr: 'k = A e^(−E_a / R T)', meaning: 'A catalyst lowers E_a.' },
    ],
    solved: {
      question: 'A first-order reaction is 50% complete in 10 minutes. What fraction remains after 40 minutes?',
      steps: [
        't½ = 10 minutes.',
        'Number of half-lives in 40 minutes: n = 40 / 10 = 4.',
        'Remaining fraction = (1/2)⁴ = 1/16 = 0.0625.',
        'Percentage remaining = 6.25%.',
      ],
      answer: '1/16 of the reactant remains (6.25%).',
    },
    tips: [
      'If half-life changes with initial concentration, the reaction is NOT first order.',
      'For first-order questions, always find the number of half-lives first. It is faster than using the log formula.',
    ],
  },
  {
    id: 'vid-chem-4',
    subject: 'chemistry',
    unitTitle: 'Haloalkanes & Organic Mechanisms',
    title: 'SN1 vs SN2: How One Carbon Switches Chirality',
    subtitle: 'Mechanism, rate law, stereochemistry and the tests examiners love.',
    duration: 188,
    scene: 'molecule',
    accent: '#fbbf24',
    accentSoft: 'rgba(251, 191, 36, 0.14)',
    tags: ['SN1', 'SN2', 'Stereochemistry', 'Haloalkanes'],
    hook: 'In SN2, the nucleophile attacks from behind and flips the carbon like an umbrella in wind. In SN1, the carbon goes flat first.',
    cues: [
      { at: 0, text: 'Nucleophilic substitution replaces a leaving group, usually a halogen, with a nucleophile.' },
      { at: 30, text: 'In the SN2 mechanism, the nucleophile attacks the carbon from the side opposite to the halogen in one concerted step.' },
      { at: 64, text: 'The carbon passes through a five-coordinate transition state and flips its geometry. This is Walden inversion.' },
      { at: 98, text: 'SN2 rate depends on both substrate and nucleophile: rate equals k times R X times nucleophile. It prefers primary carbons.' },
      { at: 130, text: 'In SN1, the leaving group departs first to form a planar carbocation. The nucleophile then attacks from either side.' },
      { at: 162, text: 'That planar intermediate gives racemisation. SN1 is fast for tertiary halides because tertiary carbocations are stable.' },
    ],
    sections: [
      {
        heading: 'Mechanism comparison',
        body: 'SN2 is a one-step, bimolecular reaction. Bond breaking and bond making happen together. The transition state has partial bonds to both the incoming nucleophile and the leaving halide. Rate = k[RX][Nu⁻]. Steric crowding slows SN2, so the order is CH₃X > 1° > 2° > 3° (3° is practically unreactive). Polar aprotic solvents like DMSO or acetone speed up SN2 by leaving the nucleophile “naked” and reactive. SN1 is a two-step, unimolecular reaction. Step 1 (slow, rate-determining) forms a carbocation; step 2 is fast attack by the nucleophile. Rate = k[RX]. Polar protic solvents like water and alcohols stabilise the carbocation and speed up SN1. Order: 3° > 2° > 1° > CH₃X.',
      },
      {
        heading: 'Stereochemistry and side reactions',
        body: 'For a chiral substrate at the reacting carbon, SN2 gives complete inversion of configuration (Walden inversion). SN1 goes through a flat sp² carbocation, so attack happens equally from both faces and gives a racemic mixture. In SN1, carbocations can rearrange by hydride or methyl shifts to form more stable ions, and elimination (E1) competes to form alkenes. Heating and a bulky base favour elimination. For haloarenes (chlorobenzene), the C–Cl bond has partial double-bond character from resonance and is strong. SN1/SN2 do not occur easily. They need strong electron-withdrawing groups at ortho/para positions for nucleophilic aromatic substitution.',
      },
      {
        heading: 'Named reactions and leaving groups',
        body: 'Reactivity of halides follows C–I > C–Br > C–Cl >> C–F because the C–I bond has the lowest bond enthalpy. Important reactions: Finkelstein (R–I from R–Cl with NaI in dry acetone), Swarts (R–F from R–Cl with AgF), Wurtz (R–R using Na in dry ether), Sandmeyer (aryl halide from diazonium salt with Cu₂Cl₂/Cu₂Br₂), and Wurtz–Fittig (aryl–alkyl coupling). The Lucas test separates alcohols: with conc. HCl + ZnCl₂, 3° reacts immediately, 2° in about 5 minutes, 1° only on heating. That test depends on carbocation stability, which mirrors SN1.',
      },
    ],
    formulas: [
      { label: 'SN2 Rate Law', expr: 'Rate = k [RX] [Nu⁻]', meaning: 'Bimolecular, one step, inversion.' },
      { label: 'SN1 Rate Law', expr: 'Rate = k [RX]', meaning: 'Unimolecular, carbocation intermediate.' },
      { label: 'SN2 Reactivity', expr: '1° > 2° > 3°', meaning: 'Steric crowding blocks backside attack.' },
      { label: 'SN1 Reactivity', expr: '3° > 2° > 1°', meaning: 'Follows carbocation stability.' },
      { label: 'Stereochemical Result', expr: 'SN2 → Inversion;  SN1 → Racemisation', meaning: 'SN1 gives both enantiomers.' },
    ],
    solved: {
      question: 'Identify the mechanism and product when (S)-2-bromobutane reacts with aqueous NaOH.',
      steps: [
        '2-bromobutane is a secondary halide. With a strong nucleophile (OH⁻) in aqueous medium, both SN1 and some SN2 are possible.',
        'In SN2, OH⁻ attacks the backside, so configuration inverts: (S)-2-bromobutane gives (R)-butan-2-ol.',
        'In SN1, the carbocation is planar, so OH⁻ attacks both faces and gives racemic butan-2-ol.',
        'With aqueous NaOH (strong nucleophile), SN2 is the major path, so inversion dominates.',
      ],
      answer: 'Major mechanism: SN2; major product: (R)-butan-2-ol (inversion of configuration).',
    },
    tips: [
      'Match the clues: strong nucleophile + primary → SN2; weak nucleophile (H₂O/ROH) + tertiary → SN1.',
      'Walden inversion is only for SN2 at a chiral carbon. Racemisation is the SN1 signature.',
    ],
  },

  // ============================== PHYSICS ==============================
  {
    id: 'vid-phy-1',
    subject: 'physics',
    unitTitle: 'Electromagnetic Waves',
    title: 'Electromagnetic Waves: E ⊥ B ⊥ k',
    subtitle: 'How oscillating fields travel through empty space at the speed of light.',
    duration: 176,
    scene: 'wave',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    tags: ['EM Waves', 'Maxwell', 'Spectrum'],
    hook: 'Light carries no charge and needs no medium. It is a moving pattern of electric and magnetic fields holding each other up.',
    cues: [
      { at: 0, text: 'An electromagnetic wave is a travelling wave made of an electric field and a magnetic field.' },
      { at: 30, text: 'The electric field and magnetic field are perpendicular to each other, and both are perpendicular to the direction of travel.' },
      { at: 62, text: 'They also oscillate in phase. When the electric field is maximum, the magnetic field is maximum too.' },
      { at: 94, text: 'The wave speed in vacuum is c equals one over the square root of mu naught epsilon naught, about three times ten to the eighth metres per second.' },
      { at: 126, text: 'The ratio of the peak electric field to the peak magnetic field is also c. So E naught equals c times B naught.' },
      { at: 152, text: 'From gamma rays to radio waves, the electromagnetic spectrum is the same wave at different frequencies and wavelengths.' },
    ],
    sections: [
      {
        heading: 'Maxwell’s contribution',
        body: 'Ampère’s law for steady currents says ∮B·dl = μ₀I. Maxwell noticed a problem with a charging capacitor: the current is zero inside the gap, yet a magnetic field exists. He added displacement current I_d = ε₀ dΦ_E/dt. This makes fields self-sustaining: changing E creates B, and changing B creates E. The wave equation that results gives speed 1/√(μ₀ε₀). This showed that light is an electromagnetic wave. The displacement current term also completes the symmetry of Maxwell’s equations.',
      },
      {
        heading: 'Structure, energy and momentum',
        body: 'For a plane wave travelling along +x, let E be along y and B be along z. The direction of propagation is E × B. E₀/B₀ = c. Energy density is shared equally between fields: u = ½ε₀E² + B²/(2μ₀), and for a plane wave the average total energy density is u_avg = ½ε₀E₀². Intensity I = u_avg · c = ½ε₀cE₀² = E₀²/(2μ₀c). EM waves carry momentum p = U/c and exert radiation pressure. This is why sunlight can push a solar sail. The fields are in phase in a vacuum; the wave is transverse, so it can be polarised.',
      },
      {
        heading: 'The electromagnetic spectrum',
        body: 'Order from short wavelength (high frequency, high energy) to long wavelength: gamma rays, X-rays, ultraviolet, visible, infrared, microwaves, radio waves. Energy of a photon is E = hν = hc/λ. Uses: gamma rays for cancer therapy, X-rays for imaging, UV for sterilisation and vitamin D, visible for vision and photosynthesis, IR for remote controls and greenhouse effect, microwaves for radar and cooking, radio waves for communication and broadcasting. Visible light spans roughly 400 nm (violet) to 700 nm (red). Wavelength and frequency are linked by c = νλ. In a medium, frequency stays the same while speed and wavelength fall.',
      },
    ],
    formulas: [
      { label: 'Wave Speed in Vacuum', expr: 'c = 1 / √(μ₀ ε₀) ≈ 3 × 10⁸ m/s', meaning: 'Same for all EM waves in vacuum.' },
      { label: 'Field Ratio', expr: 'E₀ / B₀ = c', meaning: 'E₀ in V/m, B₀ in tesla.' },
      { label: 'Wave Relation', expr: 'c = ν λ', meaning: 'In a medium v = νλ is smaller.' },
      { label: 'Displacement Current', expr: 'I_d = ε₀ dΦ_E / dt', meaning: 'Source of B in the capacitor gap.' },
      { label: 'Average Energy Density', expr: 'u_avg = ½ ε₀ E₀²', meaning: 'Half electric and half magnetic.' },
    ],
    solved: {
      question: 'A plane EM wave has frequency 5.0 × 10¹⁴ Hz and peak electric field E₀ = 300 V/m. Find (a) its wavelength and (b) peak magnetic field.',
      steps: [
        'Use λ = c / ν = (3 × 10⁸) / (5 × 10¹⁴) = 6 × 10⁻⁷ m = 600 nm.',
        'This is visible orange light.',
        'Use B₀ = E₀ / c = 300 / (3 × 10⁸) = 1.0 × 10⁻⁶ T.',
      ],
      answer: 'λ = 600 nm and B₀ = 1.0 × 10⁻⁶ T = 1 μT.',
    },
    tips: [
      'Direction of propagation: thumb along E × B. Use the right-hand rule with fingers along E, curl towards B.',
      'In a medium, frequency never changes when light enters. Only speed and wavelength change.',
    ],
  },
  {
    id: 'vid-phy-2',
    subject: 'physics',
    unitTitle: 'Wave Optics',
    title: 'Young’s Double-Slit Experiment: Fringes from Waves',
    subtitle: 'Path difference, fringe width and how light proves it is a wave.',
    duration: 184,
    scene: 'optics',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    tags: ['Interference', 'Young’s Experiment', 'Optics'],
    hook: 'Two slits turn one light beam into bands of brightness. That pattern is impossible for particles; it is the signature of waves.',
    cues: [
      { at: 0, text: 'In Young’s double-slit experiment, monochromatic light passes through two narrow slits S one and S two.' },
      { at: 30, text: 'The two slits act as coherent sources, so the waves they send out have a constant phase difference.' },
      { at: 60, text: 'On the screen, waves from the two slits overlap. Where crests meet crests, we get bright fringes.' },
      { at: 92, text: 'Where crests meet troughs, we get dark fringes. The path difference decides which one appears.' },
      { at: 124, text: 'For bright fringes, path difference equals n lambda. For dark fringes, it equals n plus one half times lambda.' },
      { at: 156, text: 'The spacing between neighbouring bright fringes is beta equals lambda D over d. Increase wavelength or screen distance and fringes spread out.' },
    ],
    sections: [
      {
        heading: 'Coherence and the superposition principle',
        body: 'Two sources are coherent if their frequency is same and their phase difference stays constant in time. The two slits come from one parent source, so they are coherent. At a point P on the screen at distance x from the centre, the path difference is Δ = S₂P − S₁P ≈ xd/D for small angles. Intensity at P is I = 4I₀ cos²(πΔ/λ). Bright fringe: Δ = nλ → x_n = nλD/d. Dark fringe: Δ = (2n − 1)λ/2. The central fringe is always bright because Δ = 0. Fringe width β = λD/d is the distance between adjacent bright (or dark) fringes and stays uniform on the screen. White light gives a white central fringe with coloured edges.',
      },
      {
        heading: 'What changes the pattern',
        body: 'If the slits are submerged in a liquid of refractive index n, wavelength becomes λ/n, so fringe width shrinks by n. If the slits are moved closer (d smaller), fringes get wider. If D is increased, fringes get wider. If one slit is covered, the interference disappears and the screen shows a single-slit pattern. If a thin transparent sheet of thickness t is placed in front of one slit, the path difference changes by (n − 1)t and the whole pattern shifts towards the side of the sheet by β(n − 1)t/λ. Intensity of the bright fringe is four times a single source’s intensity; this shows energy is redistributed, not created.',
      },
      {
        heading: 'Diffraction and resolving power',
        body: 'Diffraction is bending of light around obstacles or through narrow slits. In single-slit diffraction of width a, minima occur at a sinθ = nλ. The central maximum is twice as wide as the secondary maxima. In a diffraction grating with N lines per metre, principal maxima satisfy d sinθ = nλ, where d = 1/N. Diffraction limits the resolution of optical instruments. Rayleigh criterion: two point sources are just resolved when the central maximum of one falls on the first minimum of the other, θ = 1.22λ/diameter. This explains why very large telescope mirrors and radio dishes give sharper images.',
      },
    ],
    formulas: [
      { label: 'Path Difference', expr: 'Δ = x d / D', meaning: 'Valid when d << D and x << D.' },
      { label: 'Bright Fringe', expr: 'Δ = n λ  →  x_n = n λ D / d', meaning: 'n = 0, 1, 2, …' },
      { label: 'Dark Fringe', expr: 'Δ = (2n − 1) λ / 2', meaning: 'n = 1, 2, 3, …' },
      { label: 'Fringe Width', expr: 'β = λ D / d', meaning: 'Spacing between consecutive bright fringes.' },
      { label: 'After Sheet Insertion', expr: 'Shift = β (n − 1) t / λ', meaning: 'Pattern shifts towards the covered slit.' },
    ],
    solved: {
      question: 'In Young’s experiment, λ = 600 nm, D = 1.0 m and d = 0.2 mm. Find the fringe width. What happens if the apparatus is placed in water (n = 4/3)?',
      steps: [
        'Convert units: λ = 6 × 10⁻⁷ m, d = 2 × 10⁻⁴ m, D = 1.0 m.',
        'β = λD/d = (6 × 10⁻⁷ × 1) / (2 × 10⁻⁴) = 3 × 10⁻³ m = 3 mm.',
        'In water, λ_w = λ/n = (6 × 10⁻⁷) / (4/3) = 4.5 × 10⁻⁷ m.',
        'β_w = β / n = 3 / (4/3) = 2.25 mm.',
      ],
      answer: 'Fringe width in air = 3 mm; in water = 2.25 mm.',
    },
    tips: [
      'β ∝ λ, ∝ D, and ∝ 1/d. Use these proportionalities for quick “what happens if” questions.',
      'Dark fringe formula uses (2n − 1)λ/2, not nλ/2 for every n.',
    ],
  },
  {
    id: 'vid-phy-3',
    subject: 'physics',
    unitTitle: 'Alternating Current',
    title: 'Series LCR Circuit & Resonance',
    subtitle: 'Phasors, impedance and the frequency where current peaks.',
    duration: 190,
    scene: 'circuit',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    tags: ['AC Circuits', 'Resonance', 'LCR'],
    hook: 'At one special frequency, the inductor and capacitor cancel each other, and the circuit behaves as if only the resistor exists.',
    cues: [
      { at: 0, text: 'In an AC circuit, voltage and current alternate, so the elements do not simply add as numbers.' },
      { at: 30, text: 'In a resistor, voltage and current are in phase. In an inductor, voltage leads current by ninety degrees. In a capacitor, voltage lags current by ninety degrees.' },
      { at: 66, text: 'We add these using phasors. The net reactance is X L minus X C, and impedance is the square root of R squared plus that difference squared.' },
      { at: 104, text: 'The phase angle satisfies tan phi equals X L minus X C over R.' },
      { at: 136, text: 'At resonance, X L equals X C, so impedance is minimum and equal to R. Current reaches its maximum.' },
      { at: 164, text: 'The resonant angular frequency is one over the square root of L times C. This is how radio receivers tune to one station.' },
    ],
    sections: [
      {
        heading: 'RMS values and phasor diagrams',
        body: 'AC voltage is V = V₀ sin ωt. RMS value is V_rms = V₀/√2, and similarly I_rms = I₀/√2. RMS is the equivalent DC value that gives the same heating. In a pure resistor, current is in phase with voltage and power P = V_rms I_rms. In a pure inductor, current lags voltage by 90°, so average power over a cycle is zero: energy is stored and returned. In a pure capacitor, current leads voltage by 90°, and again average power is zero. In a series LCR circuit, the phasor diagram adds V_R (along current), V_L (90° ahead) and V_C (90° behind).',
      },
      {
        heading: 'Impedance, phase and power factor',
        body: 'Z = √(R² + (X_L − X_C)²), with X_L = ωL and X_C = 1/(ωC). Current I = V/Z. Phase angle: tan φ = (X_L − X_C)/R. If X_L > X_C the circuit is inductive and current lags. If X_C > X_L it is capacitive and current leads. Average power P = V_rms I_rms cos φ = I_rms² R. The term cos φ is the power factor. In a pure inductor or capacitor, cos φ = 0, so wattless current flows. In a resistor, cos φ = 1 and all energy converts to heat.',
      },
      {
        heading: 'Resonance and Q-factor',
        body: 'Resonance occurs when X_L = X_C, i.e. ω₀L = 1/(ω₀C), so ω₀ = 1/√(LC) and f₀ = 1/(2π√(LC)). At this frequency Z is minimum and equals R, current is maximum I₀ = V₀/R, and the power factor is 1. The circuit is like a pure resistor. The sharpness of resonance is measured by the quality factor Q = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C). A high Q means a narrow resonance curve. Applications: tuning radios and TV receivers, filters, induction heating. Transformers work on mutual induction and power conservation: V_s I_s = V_p I_p for an ideal transformer. Energy losses come from eddy currents, hysteresis, copper resistance and flux leakage.',
      },
    ],
    formulas: [
      { label: 'RMS Values', expr: 'V_rms = V₀ / √2,  I_rms = I₀ / √2', meaning: 'Used in all AC power formulas.' },
      { label: 'Reactances', expr: 'X_L = ωL,  X_C = 1 / (ωC)', meaning: 'ω = 2πf.' },
      { label: 'Impedance', expr: 'Z = √(R² + (X_L − X_C)²)', meaning: 'Opposes current in AC.' },
      { label: 'Phase Angle', expr: 'tan φ = (X_L − X_C) / R', meaning: 'Positive → inductive, negative → capacitive.' },
      { label: 'Resonant Frequency', expr: 'ω₀ = 1 / √(L C),  f₀ = ω₀ / 2π', meaning: 'At resonance, Z = R and cos φ = 1.' },
      { label: 'Average AC Power', expr: 'P = V_rms I_rms cos φ', meaning: 'cos φ is the power factor.' },
    ],
    solved: {
      question: 'A series LCR circuit has R = 40 Ω, L = 0.4 H and C = 10 μF connected to 220 V (rms), 50 Hz supply. Find impedance and current.',
      steps: [
        'ω = 2π × 50 = 314 rad/s.',
        'X_L = ωL = 314 × 0.4 ≈ 125.6 Ω.',
        'X_C = 1/(ωC) = 1/(314 × 10 × 10⁻⁶) ≈ 318.5 Ω.',
        'X_L − X_C = 125.6 − 318.5 = −192.9 Ω.',
        'Z = √(40² + (−192.9)²) = √(1600 + 37,210) ≈ √38,810 ≈ 197 Ω.',
        'I_rms = V/Z = 220 / 197 ≈ 1.12 A.',
      ],
      answer: 'Z ≈ 197 Ω and I_rms ≈ 1.12 A. Since X_C > X_L, current leads voltage.',
    },
    tips: [
      'At resonance Z = R. Write this first for any resonance question.',
      'Average power in a pure inductor or capacitor is zero, even though current flows.',
    ],
  },
  {
    id: 'vid-phy-4',
    subject: 'physics',
    unitTitle: 'Atoms & Nuclei',
    title: 'Bohr Model to Radioactive Half-Life',
    subtitle: 'Quantised energy levels and the exponential laws of nuclear decay.',
    duration: 194,
    scene: 'decay',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    tags: ['Bohr Model', 'Spectra', 'Radioactivity'],
    hook: 'An electron in an atom can only hold certain energies — like stairs, not a ramp. That single rule explains atomic line spectra.',
    cues: [
      { at: 0, text: 'In the Bohr model, the electron moves in only certain allowed orbits.' },
      { at: 28, text: 'Angular momentum is quantised in multiples of h over two pi. This gives fixed energy levels.' },
      { at: 58, text: 'For hydrogen, E n equals minus thirteen point six over n squared electron volts. The ground state is minus thirteen point six electron volts.' },
      { at: 92, text: 'When an electron jumps from a higher level to a lower level, it emits a photon of energy equal to the difference.' },
      { at: 124, text: 'In the nucleus, unstable nuclei decay at random. The number of nuclei follows an exponential law.' },
      { at: 156, text: 'After one half-life, half the nuclei remain. After two, one quarter remain. Activity also falls by half each half-life.' },
    ],
    sections: [
      {
        heading: 'Bohr’s postulates and hydrogen spectrum',
        body: 'Bohr combined classical circular motion with two quantum rules: only orbits with angular momentum L = nh/2π are allowed, and an electron radiates only when it jumps between levels. For hydrogen-like atoms with atomic number Z: r_n = (n²h²ε₀)/(πmZe²) and E_n = −13.6 Z²/n² eV. Ionisation energy of hydrogen is 13.6 eV; the first excited state (n = 2) is −3.4 eV, so excitation from ground takes 10.2 eV. Photon wavelength in a transition is given by the Rydberg formula 1/λ = R Z²(1/n₁² − 1/n₂²), R ≈ 1.097 × 10⁷ m⁻¹. Lyman series (n₁ = 1) lies in the UV, Balmer (n₁ = 2) in the visible, Paschen (n₁ = 3) in the IR. Draw energy diagrams with arrows pointing down from n = 5 to n = 2 for the Balmer line.',
      },
      {
        heading: 'De Broglie and limits of Bohr',
        body: 'De Broglie proposed λ = h/p. An electron in a stable orbit forms a standing wave, so 2πr = nλ, which reproduces Bohr’s angular momentum condition. Limitations of the Bohr model: it works only for single-electron species (H, He⁺, Li²⁺). It cannot explain fine structure, the Zeeman effect (splitting in magnetic field), intensity variations, or multi-electron atoms. It violates the uncertainty principle by treating electron as having a definite orbit. Modern picture: electrons occupy orbitals (probability clouds) with quantum numbers n, l, m_l and spin s.',
      },
      {
        heading: 'Nuclei and radioactivity',
        body: 'Nucleus radius R = R₀A^(1/3), R₀ ≈ 1.2 fm. Mass defect Δm converts to binding energy by E = Δm c²; 1 u = 931.5 MeV. Binding energy per nucleon peaks near ⁵⁶Fe (about 8.8 MeV/nucleon). Fusion releases energy for light nuclei; fission releases energy for heavy nuclei. Radioactive decay law: N = N₀ e^(−λt), and half-life T½ = 0.693/λ. Also N = N₀(1/2)^(t/T½). Activity A = λN falls with the same half-life. Mean life τ = 1/λ = T½/0.693. α decay lowers A by 4 and Z by 2; β⁻ decay raises Z by 1 and leaves A unchanged; γ emission changes neither. In one half-life, 50% remains; after 3 half-lives, 12.5%.',
      },
    ],
    formulas: [
      { label: 'Bohr Energy', expr: 'E_n = −13.6 Z² / n²  eV', meaning: 'For H, Z = 1.' },
      { label: 'Photon from Jump', expr: 'ΔE = E_high − E_low = h ν', meaning: 'Line spectrum comes from definite jumps.' },
      { label: 'Rydberg Formula', expr: '1/λ = R Z² (1/n₁² − 1/n₂²)', meaning: 'R ≈ 1.097 × 10⁷ m⁻¹.' },
      { label: 'Radioactive Decay', expr: 'N = N₀ e^(−λ t)', meaning: 'λ is the decay constant.' },
      { label: 'Half-Life', expr: 'T½ = 0.693 / λ,  N = N₀ (1/2)^(t / T½)', meaning: 'After n half-lives, fraction = (1/2)ⁿ.' },
      { label: 'Mass–Energy', expr: 'E = Δm c²,  1 u = 931.5 MeV', meaning: 'Mass defect is the binding energy.' },
    ],
    solved: {
      question: 'A radioactive sample has a half-life of 6 hours. What fraction remains after 24 hours? Also find the number of half-lives.',
      steps: [
        'Number of half-lives n = t / T½ = 24 / 6 = 4.',
        'Remaining fraction = (1/2)⁴ = 1/16 = 0.0625.',
        'So 6.25% of the sample remains and 93.75% has decayed.',
      ],
      answer: '4 half-lives; 1/16 (6.25%) remains.',
    },
    tips: [
      'Energy levels are negative. Jumping down emits a photon; jumping up absorbs one.',
      'Radioactive decay is random for single nuclei, but exact in large samples. Half-life never depends on temperature or pressure.',
    ],
  },

  // ============================== BIOLOGY ==============================
  {
    id: 'vid-bio-1',
    subject: 'biology',
    unitTitle: 'Genetics & Evolution',
    title: 'DNA Replication: The Semi-Conservative Copy',
    subtitle: 'Helicase, polymerase, Okazaki fragments and the Meselson–Stahl proof.',
    duration: 190,
    scene: 'dna',
    accent: '#34d399',
    accentSoft: 'rgba(52, 211, 153, 0.14)',
    tags: ['DNA', 'Replication', 'Chargaff'],
    hook: 'Every new DNA molecule keeps one old strand. That single fact is the semi-conservative rule.',
    cues: [
      { at: 0, text: 'DNA is a double helix with two strands held together by hydrogen bonds between bases.' },
      { at: 30, text: 'Adenine pairs with thymine by two hydrogen bonds. Guanine pairs with cytosine by three.' },
      { at: 62, text: 'During replication, helicase unwinds the double helix and breaks the hydrogen bonds.' },
      { at: 96, text: 'DNA polymerase adds new nucleotides only in the five prime to three prime direction, using each old strand as a template.' },
      { at: 130, text: 'The leading strand is made continuously. The lagging strand is made in short pieces called Okazaki fragments, which are later joined by ligase.' },
      { at: 162, text: 'Meselson and Stahl grew E. coli in heavy nitrogen and showed that after one cycle, all DNA was hybrid. The copy is semi-conservative.' },
    ],
    sections: [
      {
        heading: 'Structure and base-pair rules',
        body: 'A nucleotide has a deoxyribose sugar, a phosphate group and a nitrogen base. Two antiparallel strands run 5′→3′ and 3′→5′. Purines (A, G) are larger and pair with pyrimidines (T, C) to keep the helix width constant at about 2 nm. A–T has 2 hydrogen bonds; G–C has 3, so GC-rich DNA is more stable to heat. Chargaff’s rules: [A] = [T], [G] = [C], and (A + G)/(T + C) = 1. The B-DNA helix has pitch 3.4 nm and about 10 base pairs per turn. If A = 28%, then T = 28%, so G + C = 44%, meaning G = C = 22%.',
      },
      {
        heading: 'The replication machinery',
        body: 'Replication starts at an origin of replication. Helicase unwinds DNA; topoisomerase relieves supercoiling ahead of the fork; single-strand binding proteins keep the strands apart. Primase makes short RNA primers. DNA polymerase III (in prokaryotes) adds nucleotides to the 3′ end only, so one strand is synthesised continuously towards the fork (leading strand) and the other away from the fork (lagging strand). The lagging strand forms Okazaki fragments, each started by a primer. DNA polymerase I removes RNA primers and fills gaps; DNA ligase seals the nicks. Semiconservative replication means each daughter molecule has one parental and one new strand. The Meselson–Stahl experiment confirmed this: after one generation in ¹⁴N medium, DNA formed a single hybrid band; after two generations, equal hybrid and light bands.',
      },
      {
        heading: 'Transcription and the central dogma',
        body: 'The central dogma is DNA → RNA → Protein. Transcription uses RNA polymerase and makes mRNA from the template strand (3′→5′). In eukaryotes, RNA processing adds a 5′ cap and poly-A tail and removes introns by splicing. Translation occurs on ribosomes: the triplet codon on mRNA pairs with the anticodon on tRNA. There are 64 codons; AUG is the start codon and also codes for methionine; UAA, UAG and UGA are stop codons. The genetic code is degenerate, triplet, non-overlapping and nearly universal. The lac operon is an example of gene regulation: the repressor blocks transcription when lactose is absent; allolactose inactivates the repressor and enables transcription of lacZ, lacY and lacA.',
      },
    ],
    formulas: [
      { label: 'Chargaff’s Rule', expr: '[A] = [T],  [G] = [C]', meaning: '(A + G) / (T + C) = 1.' },
      { label: 'Base Pair Bonds', expr: 'A=T (2 H-bonds),  G≡C (3 H-bonds)', meaning: 'Higher GC → higher melting point.' },
      { label: 'Semi-Conservative Rule', expr: 'Each daughter DNA = 1 old strand + 1 new strand', meaning: 'Proved by Meselson–Stahl.' },
      { label: 'DNA Direction', expr: 'New strand grows 5′ → 3′', meaning: 'Polymerase can only add to the 3′-OH end.' },
      { label: 'Genetic Code', expr: '64 codons, AUG = start, UAA/UAG/UGA = stop', meaning: 'Code is degenerate and non-overlapping.' },
    ],
    solved: {
      question: 'In a double-stranded DNA, Adenine is 30% of the total bases. Find the percentages of Thymine, Guanine and Cytosine.',
      steps: [
        'By Chargaff’s rule, T = A = 30%.',
        'A + T = 60%, so G + C = 100% − 60% = 40%.',
        'Since G = C, each is 20%.',
      ],
      answer: 'T = 30%, G = 20%, C = 20%.',
    },
    tips: [
      'Chargaff numericals are nearly guaranteed 1–2 mark questions. Write A = T and G = C first.',
      'Remember: 3 hydrogen bonds in G–C make GC-rich DNA harder to denature, and it needs higher temperature in PCR.',
    ],
  },
  {
    id: 'vid-bio-2',
    subject: 'biology',
    unitTitle: 'Genetics & Evolution',
    title: 'Mendelian Genetics: Dihybrid Cross & Pedigrees',
    subtitle: 'From 9 : 3 : 3 : 1 to sex-linked inheritance and Hardy–Weinberg.',
    duration: 196,
    scene: 'genetics',
    accent: '#34d399',
    accentSoft: 'rgba(52, 211, 153, 0.14)',
    tags: ['Mendel', 'Dihybrid', 'Pedigree', 'Hardy–Weinberg'],
    hook: 'Mendel’s law of independent assortment says one trait does not care what another trait is doing — unless the genes are linked.',
    cues: [
      { at: 0, text: 'Gregor Mendel crossed pure pea plants and discovered the basic rules of inheritance.' },
      { at: 30, text: 'The law of segregation says the two alleles separate during gamete formation, so each gamete gets one allele.' },
      { at: 62, text: 'The law of independent assortment says two different genes are inherited independently if they are on different chromosomes.' },
      { at: 96, text: 'A dihybrid cross between two heterozygotes gives nine to three to three to one in the F two generation.' },
      { at: 128, text: 'Incomplete dominance gives a blended phenotype. Co-dominance shows both traits together, as in AB blood group.' },
      { at: 162, text: 'Sex-linked genes sit on the X chromosome, so males with only one X show recessive traits more often. Haemophilia and colour blindness are classic examples.' },
    ],
    sections: [
      {
        heading: 'Mendel’s laws and their exceptions',
        body: 'Mendel used seven contrasting traits in pea plants. Monohybrid F₂ ratio is 3 : 1 (phenotype) and 1 : 2 : 1 (genotype). Test cross between a heterozygote and recessive gives 1 : 1. Dihybrid F₂ gives 9 : 3 : 3 : 1 with 9 genotypes and 4 phenotypes. Exceptions: incomplete dominance (Snapdragon flower colour, 1 : 2 : 1), co-dominance (AB blood group, both antigens A and B), and multiple alleles (ABO system has I^A, I^B and i). When two genes lie close on the same chromosome, they are linked and do not assort independently. Recombination frequency between linked genes is less than 50%; this is the basis of genetic mapping. Polygenic traits like skin colour and height show continuous variation.',
      },
      {
        heading: 'Pedigree analysis and sex-linked inheritance',
        body: 'A pedigree chart uses squares for males and circles for females, shaded for affected individuals. Autosomal recessive traits skip generations and appear with equal chance in males and females. Autosomal dominant traits appear in every generation. X-linked recessive traits appear mostly in males; an affected male gets the allele from a carrier mother. An affected father passes the X-linked allele to all daughters (carriers) and no sons. X-linked dominant: affected father passes to all daughters. Haemophilia and red-green colour blindness are X-linked recessive. In females, one of the two X chromosomes is inactivated (Lyon’s hypothesis) to form a Barr body, which balances gene dosage.',
      },
      {
        heading: 'Hardy–Weinberg equilibrium and evolution',
        body: 'In a large, randomly mating population with no mutation, migration or selection, allele frequencies stay constant. For two alleles p + q = 1, the genotype frequencies are p² + 2pq + q² = 1. If a recessive phenotype has frequency q², then q = √(q²), and the carrier frequency is 2pq. Hardy–Weinberg equilibrium is disturbed by natural selection, gene flow, genetic drift, mutation and non-random mating. Natural selection examples: stabilising (same mean), directional (mean moves), disruptive (two extremes). Evolution evidence includes fossils, homologous organs, industrial melanism in peppered moths, and variations in beak shape in Darwin’s finches. Adaptive radiation and divergent evolution follow from common ancestry.',
      },
    ],
    formulas: [
      { label: 'Monohybrid F₂', expr: '3 : 1  (phenotype)', meaning: 'Genotype ratio = 1 : 2 : 1.' },
      { label: 'Dihybrid F₂', expr: '9 : 3 : 3 : 1', meaning: 'Number of gametes from RrYy = 4.' },
      { label: 'Test Cross', expr: 'Heterozygote × Homozygous recessive → 1 : 1', meaning: 'Used to find unknown genotype.' },
      { label: 'Hardy–Weinberg', expr: 'p² + 2pq + q² = 1,  p + q = 1', meaning: 'Carrier frequency = 2pq.' },
      { label: 'Incomplete Dominance', expr: 'F₂ = 1 : 2 : 1', meaning: 'Both phenotype and genotype ratio same.' },
    ],
    solved: {
      question: 'A recessive trait affects 1 in 10,000 people in a Hardy–Weinberg population. Find the carrier frequency.',
      steps: [
        'q² = 1 / 10,000 = 0.0001, so q = √0.0001 = 0.01.',
        'p = 1 − q = 1 − 0.01 = 0.99.',
        'Carrier frequency = 2pq = 2 × 0.99 × 0.01 = 0.0198.',
        'As a percentage, 0.0198 × 100 = 1.98% ≈ 2%.',
      ],
      answer: 'About 2% of the population are carriers (2pq ≈ 0.0198).',
    },
    tips: [
      'In Hardy–Weinberg numericals, start with q² = frequency of recessive phenotype. Never start with q.',
      'For a dihybrid cross, write gametes (RY, Ry, rY, ry), then place them in a 4 × 4 Punnett square.',
    ],
  },
  {
    id: 'vid-bio-3',
    subject: 'biology',
    unitTitle: 'Reproduction',
    title: 'Double Fertilisation & the 7-Celled Embryo Sac',
    subtitle: 'Gametogenesis, the female gametophyte and why endosperm is triploid.',
    duration: 186,
    scene: 'cells',
    accent: '#34d399',
    accentSoft: 'rgba(52, 211, 153, 0.14)',
    tags: ['Angiosperms', 'Double Fertilisation', 'Embryo Sac'],
    hook: 'Flowering plants do something unique: one pollen grain fertilises two different cells in the same female gametophyte.',
    cues: [
      { at: 0, text: 'In flowering plants, the pollen grain lands on the stigma and grows a pollen tube through the style.' },
      { at: 30, text: 'The mature female gametophyte, or embryo sac, is seven-celled and eight-nucleate.' },
      { at: 62, text: 'It contains three antipodal cells, two synergids, one egg cell, and one large central cell with two polar nuclei.' },
      { at: 96, text: 'The pollen tube enters through a synergid and releases two male gametes.' },
      { at: 128, text: 'One male gamete fuses with the egg to form the diploid zygote. This is syngamy.' },
      { at: 158, text: 'The other male gamete fuses with the two polar nuclei. Triple fusion makes the triploid primary endosperm nucleus, which feeds the embryo.' },
    ],
    sections: [
      {
        heading: 'Microsporogenesis and male gametophyte',
        body: 'The anther has four microsporangia (pollen sacs). Each microspore mother cell undergoes meiosis to form a microspore tetrad. Each microspore develops into a pollen grain: a large vegetative cell and a small generative cell. The pollen grain has two layers: the outer exine made of sporopollenin (highly resistant) and the inner intine made of pectin and cellulose. At the 2-celled stage, pollen is shed in most angiosperms; in some like wheat and rice, it sheds at the 3-celled stage after the generative cell divides. The pollen tube grows through the stigma and style, carrying two male gametes. Pollen viability varies: about 30 minutes in rice and wheat, months in some Rosaceae species.',
      },
      {
        heading: 'Megasporogenesis and the embryo sac',
        body: 'One megaspore mother cell in the nucellus undergoes meiosis to give four megaspores; usually one remains and three degenerate. The functional megaspore undergoes three mitotic divisions to form 8 nuclei. Organisation: 3 antipodals at the chalazal end, 2 synergids and 1 egg cell at the micropylar end (the egg apparatus), and 2 polar nuclei in the large central cell. This is the Polygonum type: 7 cells, 8 nuclei. Synergids have finger-like filiform apparatus that guides the pollen tube. Before fertilisation, the two polar nuclei may fuse to form a diploid secondary nucleus.',
      },
      {
        heading: 'Double fertilisation and post-fertilisation events',
        body: 'Double fertilisation: syngamy (male gamete + egg → 2n zygote) and triple fusion (male gamete + two polar nuclei → 3n primary endosperm nucleus, PEN). The zygote develops into the embryo; the PEN develops into endosperm, which stores food. In some seeds the endosperm is consumed during development (non-albuminous seeds like pea, bean, groundnut); in others it persists (albuminous seeds like wheat, maize, castor). The ovule becomes the seed and the ovary becomes the fruit. Perisperm is residual nucellus (e.g. black pepper, beet). Apomixis is seed formation without fertilisation; polyembryony means more than one embryo in a seed (citrus, coconut). Parthenocarpy is fruit development without fertilisation.',
      },
    ],
    formulas: [
      { label: 'Embryo Sac', expr: '7 cells, 8 nuclei (Polygonum type)', meaning: '3 antipodals + 2 synergids + egg + central cell.' },
      { label: 'Syngamy', expr: 'Male gamete (n) + Egg (n) → Zygote (2n)', meaning: 'Forms the embryo.' },
      { label: 'Triple Fusion', expr: 'Male gamete (n) + 2 polar nuclei (n + n) → PEN (3n)', meaning: 'Forms the endosperm.' },
      { label: 'Ploidy of Parts', expr: 'Endosperm = 3n, Perisperm = 2n, Seed coat = 2n', meaning: 'Perisperm comes from nucellus.' },
    ],
    solved: {
      question: 'How many cells, nuclei and mitotic divisions are needed to form a typical Polygonum-type embryo sac from a functional megaspore?',
      steps: [
        'The functional megaspore is haploid (n) and undergoes 3 mitotic divisions.',
        'Division 1 gives 2 nuclei, division 2 gives 4, division 3 gives 8 nuclei.',
        'These 8 nuclei are arranged into 7 cells (central cell has 2 polar nuclei).',
      ],
      answer: '3 mitotic divisions; result is 7 cells and 8 nuclei.',
    },
    tips: [
      'Remember the order: 3 antipodals at chalazal end, 2 synergids + egg at micropylar end, central cell in the middle.',
      'Double fertilisation is unique to angiosperms. Both fusion events happen in the same embryo sac.',
    ],
  },
  {
    id: 'vid-bio-4',
    subject: 'biology',
    unitTitle: 'Ecology & Environment',
    title: 'Population Growth & Energy Flow in Ecosystems',
    subtitle: 'J-curve vs S-curve, carrying capacity and the 10% law of energy transfer.',
    duration: 180,
    scene: 'graph',
    accent: '#34d399',
    accentSoft: 'rgba(52, 211, 153, 0.14)',
    tags: ['Ecology', 'Population Growth', 'Energy Flow'],
    hook: 'An ecosystem can only support so many organisms. The logistic curve shows what happens when that limit is reached.',
    cues: [
      { at: 0, text: 'Ecology studies how organisms interact with each other and with their environment.' },
      { at: 28, text: 'With unlimited resources, a population grows exponentially. The graph is a J-shaped curve.' },
      { at: 60, text: 'In nature, resources are limited. Growth slows near the carrying capacity K, giving an S-shaped logistic curve.' },
      { at: 94, text: 'The logistic equation is dN over dt equals r N times K minus N over K.' },
      { at: 126, text: 'Energy enters an ecosystem from the Sun. Gross primary productivity minus respiration equals net primary productivity.' },
      { at: 156, text: 'Only about ten percent of energy passes from one trophic level to the next. The rest is lost mainly as heat.' },
    ],
    sections: [
      {
        heading: 'Population growth models',
        body: 'Exponential growth follows dN/dt = rN, giving N = N₀ e^(rt). It is realistic only when food and space are unlimited. J-shaped curves appear during sudden colonisation or after a disaster. Logistic growth follows dN/dt = rN(K − N)/K, giving an S-shaped (sigmoid) curve. Initially growth is slow (lag phase), then fast (exponential phase), then slows as N approaches carrying capacity K and finally levels off. When N = K/2, growth rate is maximum. Carrying capacity depends on food, space, predators and disease. r-strategists (small organisms, many offspring, little parental care) vs K-strategists (large organisms, few offspring, high parental care) reflect these strategies.',
      },
      {
        heading: 'Population interactions',
        body: 'Interactions between species: mutualism (+, +) e.g. lichen, mycorrhiza, fig and wasp; competition (−, −) where both species lose some fitness (Gause’s competitive exclusion principle); parasitism (+, −) e.g. Cuscuta on hedge plants, malaria parasite; predation (+, −) e.g. starfish and mussels; commensalism (+, 0) e.g. orchid on mango tree, barnacles on whale; amensalism (−, 0). Resource partitioning reduces competition among similar species. Predators keep prey populations under control and affect species diversity (keystone species).',
      },
      {
        heading: 'Ecosystem structure, productivity and pyramids',
        body: 'Ecosystem has abiotic and biotic components. Producers (autotrophs), consumers (herbivores, carnivores, decomposers). Primary productivity is rate of biomass production by producers. GPP is total organic matter fixed; NPP = GPP − R (respiration). Only 10% of energy passes to the next trophic level (Lindeman’s 10% law), so food chains rarely have more than 4–5 trophic levels. Ecological pyramids: pyramid of numbers, biomass and energy. Pyramid of energy is always upright. Pyramid of biomass can be inverted in aquatic ecosystems (small phytoplankton biomass supports large zooplankton/fish). Pyramid of numbers can be inverted on a single tree supporting many insects. In a food web, interconnected food chains give stability. Decomposition steps: fragmentation, leaching, catabolism, humification, mineralisation.',
      },
    ],
    formulas: [
      { label: 'Exponential Growth', expr: 'dN/dt = r N  →  N = N₀ e^(r t)', meaning: 'J-shaped curve; unlimited resources.' },
      { label: 'Logistic Growth', expr: 'dN/dt = r N (K − N) / K', meaning: 'S-shaped curve; K = carrying capacity.' },
      { label: 'Net Productivity', expr: 'NPP = GPP − R', meaning: 'Energy available to consumers.' },
      { label: '10% Law', expr: 'Energy to next level = 10% of previous level', meaning: 'Lindeman’s law.' },
      { label: 'Species–Area', expr: 'log S = log C + Z log A', meaning: 'S = species richness, A = area.' },
    ],
    solved: {
      question: 'If the gross primary productivity of an ecosystem is 1000 kcal/m²/year and respiration loss is 400 kcal/m²/year, find NPP. If a herbivore eats only 10% of NPP, how much energy is available to the herbivore?',
      steps: [
        'NPP = GPP − R = 1000 − 400 = 600 kcal/m²/year.',
        'Energy available to herbivores = 10% of NPP = 0.10 × 600 = 60 kcal/m²/year.',
        'If the 10% law continues, energy to secondary consumers = 6 kcal/m²/year.',
      ],
      answer: 'NPP = 600 kcal/m²/year; herbivores get 60 kcal/m²/year.',
    },
    tips: [
      'Energy pyramid is ALWAYS upright. Only biomass and numbers pyramids can be inverted.',
      'In logistic growth, the fastest growth is at N = K/2, not at N = K.',
    ],
  },

  // ============================== MATHEMATICS ==============================
  {
    id: 'vid-math-1',
    subject: 'mathematics',
    unitTitle: 'Applications of Derivatives',
    title: 'Maxima & Minima: The Second Derivative Test',
    subtitle: 'Critical points, test for extrema and real-world optimisation problems.',
    duration: 182,
    scene: 'graph',
    accent: '#a78bfa',
    accentSoft: 'rgba(167, 139, 250, 0.14)',
    tags: ['Derivatives', 'Maxima', 'Minima', 'Calculus'],
    hook: 'A zero derivative means the curve is flat. The second derivative tells you whether that flat spot is a peak or a valley.',
    cues: [
      { at: 0, text: 'To find maximum and minimum values, we first look for points where the derivative is zero.' },
      { at: 30, text: 'Such points are called critical points. At these points, the tangent to the curve is horizontal.' },
      { at: 62, text: 'Now use the second derivative test. If the second derivative is negative, the curve bends down and the point is a local maximum.' },
      { at: 96, text: 'If the second derivative is positive, the curve bends up and the point is a local minimum.' },
      { at: 128, text: 'If the second derivative is zero, the test fails and we use the first derivative sign change.' },
      { at: 156, text: 'For word problems, write the quantity as a function of one variable, then set its derivative to zero.' },
    ],
    sections: [
      {
        heading: 'First and second derivative tests',
        body: 'A function f(x) is increasing where f′(x) > 0 and decreasing where f′(x) < 0. Critical points occur where f′(x) = 0 or f′(x) does not exist. First derivative test: if f′ changes from + to − at c, then c is a local maximum; if from − to +, then c is a local minimum; if no change, it is a point of inflection. Second derivative test: find f″(x). If f″(c) < 0, local maximum; if f″(c) > 0, local minimum; if f″(c) = 0, test fails. For absolute extrema on a closed interval [a, b], check f at all critical points and at the endpoints. On an open interval, check end behaviour.',
      },
      {
        heading: 'Rolle’s and Lagrange’s Mean Value Theorems',
        body: 'Rolle’s theorem: if f is continuous on [a, b], differentiable on (a, b), and f(a) = f(b), then there exists at least one c in (a, b) with f′(c) = 0. Lagrange’s Mean Value Theorem: if f is continuous on [a, b] and differentiable on (a, b), then there exists c in (a, b) with f′(c) = (f(b) − f(a))/(b − a). Geometrically, there is a tangent parallel to the secant joining the endpoints. Applications: estimating values, showing inequalities, and proving increasing/decreasing behaviour. For example, to verify LMVT for f(x) = x² on [2, 4]: (f(4) − f(2))/(4 − 2) = (16 − 4)/2 = 6. Set 2c = 6, so c = 3, which lies in (2, 4).',
      },
      {
        heading: 'Standard optimisation problems',
        body: 'Steps for word problems: (1) identify the quantity to maximise or minimise; (2) draw a diagram and name variables; (3) write a relation from the given data; (4) express the quantity as a function of one variable using the relation; (5) find domain of the variable; (6) differentiate and solve; (7) confirm max/min by sign test; (8) answer in words. Classic ISC problems: maximum area of a rectangle with fixed perimeter; minimum surface area of a cylinder or box with fixed volume; maximum volume of a box cut from square sheet; maximum profit and minimum cost in economics; minimum time to reach a point by boat and walking; maximum area of an isosceles triangle inscribed in a circle.',
      },
    ],
    formulas: [
      { label: 'Critical Point', expr: 'f′(x) = 0  or  f′(x) undefined', meaning: 'Candidates for maxima/minima.' },
      { label: 'Second Derivative Test', expr: 'f″(c) < 0 → Max;  f″(c) > 0 → Min', meaning: 'If f″(c) = 0, test fails.' },
      { label: 'Lagrange MVT', expr: 'f′(c) = (f(b) − f(a)) / (b − a)', meaning: 'c ∈ (a, b).' },
      { label: 'Rolle’s Theorem', expr: 'f(a) = f(b) ⇒ f′(c) = 0', meaning: 'Special case of MVT.' },
    ],
    solved: {
      question: 'Find the dimensions of a rectangle of perimeter 40 cm that encloses maximum area.',
      steps: [
        'Let length = x and breadth = y. Perimeter: 2(x + y) = 40, so y = 20 − x.',
        'Area A = xy = x(20 − x) = 20x − x².',
        'dA/dx = 20 − 2x. Set to zero: 20 − 2x = 0, so x = 10.',
        'd²A/dx² = −2 < 0, so x = 10 gives a maximum.',
        'Then y = 20 − 10 = 10. Maximum area = 100 cm².',
      ],
      answer: 'A square of side 10 cm gives the maximum area, 100 cm².',
    },
    tips: [
      'Always differentiate the quantity you want to optimise, not the constraint equation.',
      'If the second derivative is zero, fall back to the first derivative sign change. Do not stop there.',
    ],
  },
  {
    id: 'vid-math-2',
    subject: 'mathematics',
    unitTitle: 'Integrals & Applications',
    title: 'Definite Integrals: Area Under Curves',
    subtitle: 'King’s property, symmetry tricks and finding area between curves.',
    duration: 188,
    scene: 'area',
    accent: '#a78bfa',
    accentSoft: 'rgba(167, 139, 250, 0.14)',
    tags: ['Definite Integrals', 'Area', 'Symmetry'],
    hook: 'A definite integral is not just algebra. It is a sum of infinitely thin rectangular strips under a curve.',
    cues: [
      { at: 0, text: 'The definite integral of a positive function from a to b gives the area under its curve and above the x-axis.' },
      { at: 30, text: 'To find the area, split the region into thin vertical strips. Each strip has height y equals f of x and tiny width d x.' },
      { at: 62, text: 'If the curve goes below the x-axis, the integral gives a negative value, so take the absolute value for geometric area.' },
      { at: 96, text: 'For area between two curves, subtract the lower curve from the upper curve and integrate.' },
      { at: 128, text: 'Useful shortcuts: integrate symmetric functions from minus a to a. Even functions double the integral from zero to a. Odd functions give zero.' },
      { at: 158, text: 'King’s property says the integral from zero to a of f of x equals the integral of f of a minus x. It simplifies many trigonometric definite integrals.' },
    ],
    sections: [
      {
        heading: 'Fundamental Theorem and basic properties',
        body: 'If F(x) is an antiderivative of f(x), then ∫ₐᵇ f(x) dx = F(b) − F(a). This is the Fundamental Theorem of Calculus. Properties: ∫ₐᵇ f = −∫ᵦᵃ f; ∫ₐᵇ f = ∫ₐᶜ f + ∫꜀ᵇ f; ∫ₐᵇ k f = k ∫ₐᵇ f; ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx (King’s property). Also ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx. If f is even, ∫₋ₐᵃ f(x) dx = 2∫₀ᵃ f(x) dx; if f is odd, ∫₋ₐᵃ f(x) dx = 0. Common applications of King’s property: ∫₀^(π/2) sin x/(sin x + cos x) dx = π/4, and ∫₀^π x/(1 + sin x) dx. For definite integrals, also use substitution and remember to change the limits.',
      },
      {
        heading: 'Area between curves and with the y-axis',
        body: 'Area between y = f(x) (upper) and y = g(x) (lower) from x = a to x = b is A = ∫ₐᵇ [f(x) − g(x)] dx, where you first find intersection points to get a and b. If curves intersect inside the interval, split the integral at intersection points. Area to the left of a curve between y = c and y = d is A = ∫꜀ᵈ x dy (horizontal strips). Area between x = f(y) and x = g(y) is ∫꜀ᵈ [right curve − left curve] dy. Standard results worth memorising: area of circle x² + y² = a² is πa²; area of ellipse x²/a² + y²/b² = 1 is πab; area of parabola y² = 4ax from x = 0 to a is (8/3)a². Sketch the region carefully and shade it in the answer sheet.',
      },
      {
        heading: 'Integration techniques you must master',
        body: 'Standard methods: (1) direct standard forms; (2) substitution — let u = inner function; (3) partial fractions for rational functions; (4) integration by parts using ILATE order (Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential) for choosing u; (5) special form ∫ eˣ[f(x) + f′(x)] dx = eˣ f(x) + C. Trigonometric integrals: use identities like sin²x = (1 − cos 2x)/2, or divide numerator and denominator by cos²x for forms with tan x and sec x. For definite integrals, check for symmetry before integrating. If f(x) + f(a − x) becomes simple, apply King’s property: I = ∫ₐᵇ f, then 2I = ∫ₐᵇ [f(x) + f(a + b − x)] dx.',
      },
    ],
    formulas: [
      { label: 'Area Under Curve', expr: 'A = ∫ₐᵇ y dx = ∫ₐᵇ f(x) dx', meaning: 'y must be positive; otherwise use |∫|.' },
      { label: 'Area Between Curves', expr: 'A = ∫ₐᵇ [f(x) − g(x)] dx', meaning: 'f is the upper curve.' },
      { label: 'King’s Property', expr: '∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx', meaning: 'Most useful on [0, a] and [0, π/2].' },
      { label: 'Even / Odd Rule', expr: 'Even: ∫₋ₐᵃ = 2∫₀ᵃ;  Odd: ∫₋ₐᵃ = 0', meaning: 'Saves time on symmetric limits.' },
      { label: 'Ellipse Area', expr: 'A = π a b', meaning: 'Circle area is πa² when b = a.' },
    ],
    solved: {
      question: 'Find the area of the region bounded by y = x², the x-axis, and the lines x = 0 and x = 3.',
      steps: [
        'Set up: A = ∫₀³ x² dx.',
        'Integrate: ∫ x² dx = x³ / 3.',
        'Apply limits: A = [x³ / 3]₀³ = 27/3 − 0 = 9.',
      ],
      answer: 'Area = 9 square units.',
    },
    tips: [
      'In area questions, always draw a rough sketch. It shows which curve is on top.',
      'For ∫₀^(π/2) sin^n x / (sin^n x + cos^n x) dx, the answer is always π/4.',
    ],
  },
  {
    id: 'vid-math-3',
    subject: 'mathematics',
    unitTitle: 'Vectors & 3D Geometry',
    title: 'Vectors & 3D Geometry: Lines, Planes & Skew Lines',
    subtitle: 'Dot and cross products, plane equations and the shortest distance formula.',
    duration: 190,
    scene: 'vector',
    accent: '#a78bfa',
    accentSoft: 'rgba(167, 139, 250, 0.14)',
    tags: ['Vectors', '3D Geometry', 'Planes', 'Skew Lines'],
    hook: 'Vectors give you two superpowers: dot product measures alignment, and cross product measures area and perpendicular direction.',
    cues: [
      { at: 0, text: 'A vector has both magnitude and direction. In three dimensions, we write it with i, j and k components.' },
      { at: 30, text: 'The dot product of two vectors is a scalar. It is used to find the angle between vectors and the projection of one vector on another.' },
      { at: 64, text: 'The cross product gives a vector perpendicular to both vectors. Its magnitude equals the area of the parallelogram they span.' },
      { at: 98, text: 'A line in 3D is described by a point and a direction vector. A plane is described by a point and its normal vector.' },
      { at: 130, text: 'The angle between a line and a plane uses the normal to the plane. The sine of the angle equals the dot product of line direction and unit normal.' },
      { at: 162, text: 'For skew lines, the shortest distance is the scalar triple product of the difference of point vectors and the cross product of direction vectors, divided by the magnitude of that cross product.' },
    ],
    sections: [
      {
        heading: 'Dot product, cross product and projections',
        body: 'If a = a₁i + a₂j + a₃k and b = b₁i + b₂j + b₃k, then a·b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ. a·b = 0 means perpendicular. Projection of a on b = (a·b)/|b| (scalar) and [(a·b)/|b|²] b (vector). Cross product a × b = |i j k; a₁ a₂ a₃; b₁ b₂ b₃|. |a × b| = |a||b| sin θ, the area of the parallelogram; area of triangle = ½|a × b|. a × b is perpendicular to both a and b. Scalar triple product [a b c] = a·(b × c) gives the volume of the parallelepiped; volume of tetrahedron = (1/6)|[a b c]|. Coplanar vectors satisfy [a b c] = 0.',
      },
      {
        heading: 'Lines and planes in 3D',
        body: 'Line through point a with direction b: r = a + λb; in Cartesian form (x − x₁)/b₁ = (y − y₁)/b₂ = (z − z₁)/b₃. Angle between two lines: cos θ = |b₁·b₂|/(|b₁||b₂|). Plane: general form Ax + By + Cz + D = 0, with normal n = (A, B, C). Point-normal form: (r − a)·n = 0. Plane through three points: use vectors AB and AC, then n = AB × AC. Distance from point (x₀, y₀, z₀) to plane Ax + By + Cz + D = 0 is |Ax₀ + By₀ + Cz₀ + D|/√(A² + B² + C²). Distance between parallel planes is |D₁ − D₂|/√(A² + B² + C²). Angle between planes: cos θ = |n₁·n₂|/(|n₁||n₂|). Line–plane angle: sin θ = |b·n|/(|b||n|).',
      },
      {
        heading: 'Skew lines and standard ISC problems',
        body: 'Two lines in space may intersect, be parallel, or be skew (non-parallel and non-intersecting, and not coplanar). Shortest distance between skew lines r = a₁ + λb₁ and r = a₂ + μb₂ is d = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|. If the lines intersect, this distance is zero. In Cartesian form, if the direction vectors are components, the numerator is the determinant with (x₂ − x₁, y₂ − y₁, z₂ − z₁) in one row. The foot of perpendicular and image of a point in a plane: if P is the point and Q the foot, Q = P − [(Ax₁ + By₁ + Cz₁ + D)/(A² + B² + C²)] n, and the image is 2Q − P. Connects well with matrices and determinants from Section A.',
      },
    ],
    formulas: [
      { label: 'Dot Product', expr: 'a · b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ', meaning: 'Zero for perpendicular vectors.' },
      { label: 'Cross Product Magnitude', expr: '|a × b| = |a||b| sin θ', meaning: 'Area of parallelogram = |a × b|.' },
      { label: 'Line Equation', expr: 'r = a + λ b', meaning: '(x − x₁)/b₁ = (y − y₁)/b₂ = (z − z₁)/b₃.' },
      { label: 'Distance: Point to Plane', expr: 'd = |A x₀ + B y₀ + C z₀ + D| / √(A² + B² + C²)', meaning: 'Use the normal form of the plane.' },
      { label: 'Skew Line Distance', expr: 'd = |(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂|', meaning: 'Zero if the lines intersect.' },
    ],
    solved: {
      question: 'Find the shortest distance between the lines r = (i + 2j + k) + λ(i − j + k) and r = (2i − j − k) + μ(2i + j + 2k).',
      steps: [
        'a₁ = (1, 2, 1), b₁ = (1, −1, 1); a₂ = (2, −1, −1), b₂ = (2, 1, 2).',
        'a₂ − a₁ = (1, −3, −2).',
        'b₁ × b₂ = |i j k; 1 −1 1; 2 1 2| = i(−2 − 1) − j(2 − 2) + k(1 + 2) = (−3, 0, 3).',
        '|b₁ × b₂| = √(9 + 0 + 9) = 3√2.',
        '(a₂ − a₁)·(b₁ × b₂) = (1)(−3) + (−3)(0) + (−2)(3) = −3 − 6 = −9.',
        'd = |−9| / (3√2) = 3/√2 = 3√2/2.',
      ],
      answer: 'Shortest distance = 3/√2 units = (3√2)/2 units.',
    },
    tips: [
      'For line–plane angle, use the plane normal, not the plane itself. sin θ = |b·n|/(|b||n|).',
      'If scalar triple product gives 0 for skew-line formula, the lines are not skew; they intersect or are parallel.',
    ],
  },
  {
    id: 'vid-math-4',
    subject: 'mathematics',
    unitTitle: 'Probability & Bayes’ Theorem',
    title: 'Probability & Bayes’ Theorem: Updating Beliefs',
    subtitle: 'Conditional probability, total probability and posterior probabilities.',
    duration: 178,
    scene: 'probability',
    accent: '#a78bfa',
    accentSoft: 'rgba(167, 139, 250, 0.14)',
    tags: ['Probability', 'Bayes', 'Conditional'],
    hook: 'Bayes’ theorem answers: given what happened, how likely is each possible cause?',
    cues: [
      { at: 0, text: 'Probability measures how likely an event is, from zero for impossible to one for certain.' },
      { at: 28, text: 'Conditional probability is the probability of A given that B has already happened. It equals P of A intersection B over P of B.' },
      { at: 62, text: 'Two events are independent if the occurrence of one does not change the probability of the other. Then P of A intersection B equals P of A times P of B.' },
      { at: 96, text: 'The law of total probability splits the sample space into parts. P of A equals the sum of P of E i times P of A given E i.' },
      { at: 130, text: 'Bayes’ theorem reverses the condition. It gives the posterior probability of a cause E i given the event A, using the total probability in the denominator.' },
      { at: 162, text: 'For a random variable, expected value is the sum of each value times its probability, and variance measures the spread.' },
    ],
    sections: [
      {
        heading: 'Conditional probability and independence',
        body: 'For events A and B with P(B) > 0, P(A|B) = P(A ∩ B)/P(B). Also P(A ∩ B) = P(A|B) P(B) = P(B|A) P(A). Events are independent if P(A ∩ B) = P(A) P(B), equivalently P(A|B) = P(A). Mutually exclusive events satisfy P(A ∩ B) = 0 and are not independent unless one has probability zero. Three events A, B, C are mutually independent if each pair is independent and P(A ∩ B ∩ C) = P(A)P(B)P(C). Typical ISC problems: drawing balls without replacement, cards from a deck, and independent events like a problem solved by two students. For “at least one” events, use 1 − P(none).',
      },
      {
        heading: 'Total probability and Bayes’ theorem',
        body: 'Let E₁, E₂, …, Eₙ be a partition of the sample space: mutually exclusive and exhaustive. Then for any event A, P(A) = Σ P(Eᵢ) P(A|Eᵢ) — the law of total probability. Bayes’ theorem: P(Eᵢ|A) = [P(Eᵢ) P(A|Eᵢ)] / Σ P(Eₖ) P(A|Eₖ). Here P(Eᵢ) is the prior, P(A|Eᵢ) is the likelihood, and P(Eᵢ|A) is the posterior. Standard ISC setup: bags with different red/blue ball counts, factories with known defective rates, or disease testing. Draw a tree diagram: probability of path = product along branches; posterior = probability of the chosen path divided by the sum of paths ending in the outcome. Always verify that the posterior probabilities of all causes sum to 1.',
      },
      {
        heading: 'Random variables, mean and variance',
        body: 'A random variable maps outcomes to real numbers. Its probability distribution lists values xᵢ and probabilities pᵢ with Σpᵢ = 1. Expected value (mean) E(X) = Σ xᵢ pᵢ. E(X²) = Σ xᵢ² pᵢ and variance Var(X) = E(X²) − [E(X)]². Standard deviation σ = √Var(X). For a Bernoulli trial with success probability p, E(X) = p and Var = p(1 − p). For a binomial distribution B(n, p): P(X = r) = ⁿCᵣ pʳ q^(n−r), mean = np, variance = npq. For a probability density function f(x) on [a, b]: ∫ f(x) dx = 1, E(X) = ∫ x f(x) dx, and P(c ≤ X ≤ d) = ∫꜀ᵈ f(x) dx. The distribution function F(x) = P(X ≤ x) is non-decreasing.',
      },
    ],
    formulas: [
      { label: 'Conditional Probability', expr: 'P(A|B) = P(A ∩ B) / P(B)', meaning: 'B must have P(B) > 0.' },
      { label: 'Independence', expr: 'P(A ∩ B) = P(A) · P(B)', meaning: 'Multiplication rule for independent events.' },
      { label: 'Total Probability', expr: 'P(A) = Σ P(Eᵢ) · P(A|Eᵢ)', meaning: 'Eᵢ form a partition of sample space.' },
      { label: 'Bayes’ Theorem', expr: 'P(Eᵢ|A) = P(Eᵢ) P(A|Eᵢ) / Σ P(Eₖ) P(A|Eₖ)', meaning: 'Posterior = prior × likelihood / evidence.' },
      { label: 'Mean & Variance', expr: 'E(X) = Σ xᵢpᵢ,  Var(X) = E(X²) − [E(X)]²', meaning: 'Always non-negative variance.' },
      { label: 'Binomial Distribution', expr: 'P(X = r) = ⁿCᵣ pʳ q^(n−r)', meaning: 'Mean = np, variance = npq.' },
    ],
    solved: {
      question: 'Bag A contains 3 red and 4 blue balls. Bag B contains 5 red and 3 blue balls. A fair coin selects a bag, then one ball is drawn and found to be red. Find the probability it came from Bag A.',
      steps: [
        'P(A) = P(B) = 1/2.',
        'P(Red|A) = 3/7; P(Red|B) = 5/8.',
        'P(Red) = (1/2)(3/7) + (1/2)(5/8) = 3/14 + 5/16 = (24 + 35)/112 = 59/112.',
        'P(A|Red) = [(1/2)(3/7)] / (59/112) = (3/14) × (112/59) = 24/59.',
      ],
      answer: 'P(Bag A | Red) = 24/59 ≈ 0.407.',
    },
    tips: [
      'For Bayes’ problems, draw a tree. It makes the numerator and denominator obvious.',
      'Mutually exclusive does not mean independent. These are different ideas.',
    ],
  },
];

/** Slow, soft narration speed used by the video player. */
export const NARRATION_RATE = 0.66;

/** Estimated playback time of one narration cue (seconds). */
export const cueSeconds = (text: string): number => {
  const words = text.trim().split(/\s+/).length;
  return Math.max(8, words / 1.58 + 1.6);
};

export const lessonTotal = (lesson: AILesson): number =>
  lesson.cues.reduce((sum, c) => sum + cueSeconds(c.text), 0);

/** Split a paragraph into short, subtitle-sized sentences. */
const chunkText = (text: string, maxWords = 36): string[] => {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const sentences =
    clean
      .match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g)
      ?.map((s) => s.trim())
      .filter(Boolean) ?? [clean];
  const chunks: string[] = [];
  let cur = '';
  for (const s of sentences) {
    const next = cur ? `${cur} ${s}` : s;
    if (cur && next.split(/\s+/).length > maxWords) {
      chunks.push(cur);
      cur = s;
    } else {
      cur = next;
    }
  }
  if (cur) chunks.push(cur);
  return chunks;
};

/** Build the full long-form narration script for a lesson. */
export const buildLessonCues = (lesson: BaseLesson, deep: DeepChapter[]): NarrationCue[] => {
  const parts: string[] = [];

  parts.push(`Welcome to this full lesson on ${lesson.title}. ${lesson.subtitle}`);
  parts.push(lesson.hook);

  lesson.sections.forEach((sec, i) => {
    parts.push(`Section ${i + 1}. ${sec.heading}.`);
    parts.push(...chunkText(sec.body));
  });

  deep.forEach((ch, i) => {
    parts.push(`Section ${lesson.sections.length + i + 1}. ${ch.title}.`);
    ch.paragraphs.forEach((p) => parts.push(...chunkText(p)));
  });

  parts.push('Now let us revise every formula you must remember for this chapter.');
  lesson.formulas.forEach((f, i) => {
    parts.push(`Formula ${i + 1}. ${f.label}. ${f.expr}. ${f.meaning}`);
  });

  parts.push(`Let us solve a board-level question step by step. ${lesson.solved.question}`);
  lesson.solved.steps.forEach((s, i) => parts.push(`Step ${i + 1}. ${s}`));
  parts.push(`So the final answer is: ${lesson.solved.answer}`);

  parts.push('Before we finish, here are the examiner tips for this chapter.');
  lesson.tips.forEach((t) => parts.push(t));

  parts.push(
    `That brings us to the end of ${lesson.title}. Rewatch any section from the chapter list, revise the formula sheet, and then try the mixed quiz on AETHERIA.`
  );

  let at = 0;
  const cues: NarrationCue[] = [];
  parts.forEach((text) => {
    cues.push({ at: Math.round(at), text });
    at += cueSeconds(text);
  });
  return cues;
};

const SUBJECT_SEQUENCE: LibrarySubject[] = ['motion', 'chemistry', 'physics', 'biology', 'mathematics'];

/** Order lessons by ISC subject order, then by board unit number. */
const iscLessonRank = (lesson: AILesson, index: number): number =>
  SUBJECT_SEQUENCE.indexOf(lesson.subject) * 1000 + iscUnitOf(lesson.id) * 10 + index / 1000;

export const AI_LESSONS: AILesson[] = BASE_LESSONS.map((base) => {
  const deep = DEEP_CONTENT[base.id] ?? [];
  const sections = [...base.sections, ...deep.map((ch) => ({ heading: ch.title, body: ch.paragraphs.join(' ') }))];
  const cues = buildLessonCues(base, deep);
  const duration = AUDIO_DURATIONS[base.id] ?? Math.round(cues.reduce((sum, c) => sum + cueSeconds(c.text), 0));
  return { ...base, deep, sections, cues, duration };
}).sort((a, b) => iscLessonRank(a, BASE_LESSONS.findIndex((l) => l.id === a.id)) - iscLessonRank(b, BASE_LESSONS.findIndex((l) => l.id === b.id)));

export function getLessonById(id: string): AILesson | undefined {
  return AI_LESSONS.find((l) => l.id === id);
}

export function getLessonsBySubject(subject: LibrarySubject | 'all'): AILesson[] {
  if (subject === 'all') return AI_LESSONS;
  return AI_LESSONS.filter((l) => l.subject === subject);
}
