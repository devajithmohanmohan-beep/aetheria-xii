export type SubjectId = 'physics' | 'chemistry' | 'mathematics' | 'biology';

export type WeightTier = 'Highest' | 'Very High' | 'High' | 'High Yield' | 'Quick Score';

export interface ChapterFormula {
  label: string;
  expr: string;
}

export interface ChapterUnit {
  id: string;
  order: number;
  title: string;
  section?: string;
  marks: number;
  weightLabel: string;
  tier: WeightTier;
  summary: string;
  subtopics: string[];
  formulas: ChapterFormula[];
  examTips: string[];
}

export interface SubjectMeta {
  id: SubjectId;
  order: number;
  name: string;
  shortName: string;
  tagline: string;
  labTitle: string;
  labSubtitle: string;
  theoryMarks: number;
  practicalMarks: number;
  practicalLabel: string;
  accent: string;
  accentSoft: string;
  glow: string;
  gradient: string;
  orbitRadius: number;
  orbitSpeed: number;
  orbitAngleOffset: number;
  units: ChapterUnit[];
}

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'chemistry',
    order: 1,
    name: 'Chemistry',
    shortName: 'CHM',
    tagline: 'Molecular Geometry, Kinetics, Electrochemistry & Organic Synthesis',
    labTitle: 'Molecular Geometry Studio',
    labSubtitle: 'Inspect VSEPR shapes, real bond angles, hybridization, and delocalized aromatic rings in 3D.',
    theoryMarks: 70,
    practicalMarks: 30,
    practicalLabel: 'Practical + Project',
    accent: '#fbbf24',
    accentSoft: 'rgba(251, 191, 36, 0.14)',
    glow: 'rgba(251, 191, 36, 0.42)',
    gradient: 'linear-gradient(135deg, #fbbf24 0%, #f97316 100%)',
    orbitRadius: 5.4,
    orbitSpeed: 0.34,
    orbitAngleOffset: 0.25,
    units: [
      {
        id: 'chm-1',
        order: 1,
        title: 'Solutions',
        marks: 7,
        weightLabel: '~7 marks',
        tier: 'High',
        summary: 'Concentration units, Raoult’s law, ideal vs non-ideal azeotropes, colligative properties, and abnormal molar mass with van ’t Hoff factor.',
        subtopics: [
          'Molarity, Molality & Mole Fraction',
          'Raoult’s Law & Positive / Negative Deviations',
          'Elevation in Boiling Point & Depression in Freezing',
          'Osmotic Pressure & Reverse Osmosis',
          'van ’t Hoff Factor (i) for Association / Dissociation',
        ],
        formulas: [
          { label: 'Raoult’s Law', expr: 'P_total = P₁°χ₁ + P₂°χ₂' },
          { label: 'Freezing Point', expr: 'ΔT_f = i · K_f · m' },
          { label: 'Osmotic Pressure', expr: 'π = i · C · R · T' },
        ],
        examTips: [
          'Never forget the van ’t Hoff factor (i) when solving electrolyte colligative numericals.',
        ],
      },
      {
        id: 'chm-2',
        order: 2,
        title: 'Electrochemistry',
        marks: 9,
        weightLabel: '~9 marks',
        tier: 'Very High',
        summary: 'Galvanic cells, Nernst equation, Gibbs energy connection, Kohlrausch’s law, Faraday’s laws of electrolysis, and fuel cells.',
        subtopics: [
          'Standard Electrode Potential & Electrochemical Series',
          'Nernst Equation & Equilibrium Constant K_c',
          'Molar Conductivity & Kohlrausch’s Law',
          'Faraday’s First & Second Laws of Electrolysis',
          'Lead Storage Battery & H₂–O₂ Fuel Cell',
        ],
        formulas: [
          { label: 'Nernst (298 K)', expr: 'E = E° − (0.0591 / n) log Q' },
          { label: 'Gibbs Relation', expr: 'ΔG° = −n F E°_cell' },
          { label: 'Molar Cond.', expr: 'Λ_m = (κ × 1000) / M' },
          { label: 'Faraday Law', expr: 'm = (M · I · t) / (n · F)' },
        ],
        examTips: [
          'Guaranteed numerical from Nernst equation or Faraday’s law; always balance electrons n carefully.',
        ],
      },
      {
        id: 'chm-3',
        order: 3,
        title: 'Chemical Kinetics',
        marks: 7,
        weightLabel: '~7 marks',
        tier: 'High',
        summary: 'Rate laws, order vs molecularity, integrated rate equations for zero and first order, half-life, and Arrhenius activation energy.',
        subtopics: [
          'Average vs Instantaneous Rate & Order',
          'Zero-Order & First-Order Integrated Laws',
          'Half-Life Independence for First Order',
          'Pseudo-First-Order Reactions (Ester Hydrolysis)',
          'Arrhenius Equation & Catalyst Effect',
        ],
        formulas: [
          { label: 'First Order k', expr: 'k = (2.303 / t) log([A]₀ / [A])' },
          { label: 'First Order t½', expr: 't½ = 0.693 / k' },
          { label: 'Arrhenius Eq.', expr: 'log(k₂/k₁) = (E_a / 2.303R)(1/T₁ − 1/T₂)' },
        ],
        examTips: [
          'Remember units of rate constant k depend on order n: (mol L⁻¹)^(1−n) s⁻¹.',
        ],
      },
      {
        id: 'chm-4',
        order: 4,
        title: 'd- and f-Block Elements',
        marks: 7,
        weightLabel: '~7 marks',
        tier: 'High',
        summary: 'Electronic configurations, variable oxidation states, coloured ions, catalytic action, KMnO₄/K₂Cr₂O₇ preparations, and lanthanoid contraction.',
        subtopics: [
          'Abnormal Configs of Cr (3d⁵4s¹) & Cu (3d¹⁰4s¹)',
          'Magnetic Moment (Spin-Only Formula)',
          'Preparation & Oxidising Reactions of KMnO₄ / K₂Cr₂O₇',
          'Lanthanoid Contraction & Its Consequences',
        ],
        formulas: [
          { label: 'Spin-Only Moment', expr: 'μ = √(n(n + 2))  BM' },
          { label: 'Dichromate (Acid)', expr: 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O' },
        ],
        examTips: [
          'Reasoning questions dominate: why Zn/Cd/Hg are non-transition, why Zr ≈ Hf in size.',
        ],
      },
      {
        id: 'chm-5',
        order: 5,
        title: 'Coordination Compounds',
        marks: 7,
        weightLabel: '~7 marks',
        tier: 'High Yield',
        summary: 'IUPAC nomenclature, Werner’s theory, geometrical & optical isomerism, Valence Bond Theory (VBT), and Crystal Field Theory (CFT).',
        subtopics: [
          'Ligands, Chelation & IUPAC Naming Rules',
          'Structural & Stereoisomerism (cis-trans, optical)',
          'VBT Hybridization (d²sp³ vs sp³d² / dsp²)',
          'CFT Splitting in Octahedral & Tetrahedral Fields',
        ],
        formulas: [
          { label: 'CFT Pairing', expr: 'Δ₀ > P → Low-spin,  Δ₀ < P → High-spin' },
          { label: 'Tetrahedral Gap', expr: 'Δ_t ≈ (4/9) Δ₀' },
        ],
        examTips: [
          'Explore SF₆ (octahedral) in the 3D Molecule Studio to visualize 90° bond angles & d²sp³ geometry.',
        ],
      },
      {
        id: 'chm-6',
        order: 6,
        title: 'Haloalkanes & Haloarenes',
        marks: 6,
        weightLabel: '~6 marks',
        tier: 'High',
        summary: 'Sₙ1 vs Sₙ2 nucleophilic substitution mechanisms, chirality & Walden inversion, β-elimination (Saytzeff rule), and low reactivity of aryl halides.',
        subtopics: [
          'Sₙ1 (Carbocation, Racemisation) vs Sₙ2 (Inversion)',
          'Optical Activity & Enantiomers',
          'Dehydrohalogenation & Grignard Reagent',
          'Resonance Stabilization in Haloarenes',
        ],
        formulas: [
          { label: 'Sₙ1 Rate', expr: 'Rate = k[RX]  (3° > 2° > 1°)' },
          { label: 'Sₙ2 Rate', expr: 'Rate = k[RX][Nu⁻]  (1° > 2° > 3°)' },
        ],
        examTips: [
          'Know named reactions cold: Finkelstein, Swarts, Wurtz, Sandmeyer, and Wurtz-Fittig.',
        ],
      },
      {
        id: 'chm-7',
        order: 7,
        title: 'Alcohols, Phenols & Ethers',
        marks: 6,
        weightLabel: '~6 marks',
        tier: 'High',
        summary: 'Acid-catalysed dehydration mechanism, acidity of phenols, Reimer-Tiemann & Kolbe reactions, Lucas test, and Williamson ether synthesis.',
        subtopics: [
          'Acidity Comparison: Alcohols vs Phenols',
          'Lucas Test (1°, 2°, 3° Alcohols)',
          'Kolbe’s & Reimer-Tiemann Reactions',
          'Williamson Synthesis & HI Cleavage of Ethers',
        ],
        formulas: [
          { label: 'Dehydration Order', expr: '3° > 2° > 1°  (E1 carbocation)' },
          { label: 'Williamson Rule', expr: 'R-ONa + 1° R′-X → R-O-R′ + NaX' },
        ],
        examTips: [
          'Never use a 3° alkyl halide in Williamson synthesis—it undergoes elimination to form an alkene.',
        ],
      },
      {
        id: 'chm-8',
        order: 8,
        title: 'Aldehydes, Ketones & Carboxylic Acids',
        marks: 8,
        weightLabel: '~8 marks',
        tier: 'Very High',
        summary: 'Nucleophilic addition at carbonyl carbon, Aldol & Cannizzaro reactions, Tollens’/Fehling’s/Iodoform tests, and acidity of substituted carboxylic acids.',
        subtopics: [
          'Nucleophilic Addition Reactivity Order',
          'Aldol Condensation vs Cannizzaro Reaction',
          'Distinguishing Tests: Tollens’, Fehling’s, Iodoform',
          'HVZ Reaction & Effect of EWG/EDG on Acidity',
        ],
        formulas: [
          { label: 'Reactivity', expr: 'HCHO > RCHO > RCOR' },
          { label: 'Iodoform Group', expr: 'CH₃-CO- or CH₃-CH(OH)- required' },
        ],
        examTips: [
          'Top organic chapter for road-map conversions (A → B → C) and chemical distinction tests.',
        ],
      },
      {
        id: 'chm-9',
        order: 9,
        title: 'Organic Compounds Containing Nitrogen',
        marks: 6,
        weightLabel: '~6 marks',
        tier: 'High Yield',
        summary: 'Basic strength of amines in gas vs aqueous phase, Gabriel phthalimide synthesis, Hoffmann bromamide, Hinsberg test, and diazonium salts.',
        subtopics: [
          'Basicity Order (Methyl vs Ethyl Amines in H₂O)',
          'Hoffmann Bromamide Degradation (Step-down)',
          'Carbylamine Test & Hinsberg Separation',
          'Diazonium Salt Coupling & Synthetic Routes',
        ],
        formulas: [
          { label: 'Aqueous Basicity (Me)', expr: '2° > 1° > 3° > NH₃' },
          { label: 'Aqueous Basicity (Et)', expr: '2° > 3° > 1° > NH₃' },
        ],
        examTips: [
          'Hoffmann bromamide drops one carbon atom—invaluable in multi-step organic conversions.',
        ],
      },
      {
        id: 'chm-10',
        order: 10,
        title: 'Biomolecules',
        marks: 7,
        weightLabel: '~7 marks',
        tier: 'High Yield',
        summary: 'Glucose cyclic structure & evidence reactions, disaccharides, zwitterion & peptide bonds in proteins, vitamins, and DNA/RNA nucleotides.',
        subtopics: [
          'Open-chain vs Cyclic Structure of D-Glucose',
          'Reducing vs Non-reducing Sugars (Sucrose!)',
          'Amino Acids, Zwitterion & Protein Denaturation',
          'DNA vs RNA Sugar & Base Differences',
        ],
        formulas: [
          { label: 'Sucrose', expr: 'α-D-Glucose + β-D-Fructose (Non-reducing)' },
          { label: 'Purines / Pyrimidines', expr: 'A,G  /  C, T (DNA), U (RNA)' },
        ],
        examTips: [
          'Pairs naturally with the Biology 3D Double Helix Lab—know phosphodiester vs glycosidic vs peptide bonds.',
        ],
      },
    ],
  },
  {
    id: 'physics',
    order: 2,
    name: 'Physics',
    shortName: 'PHY',
    tagline: 'Fields, Waves, Optics & Quantum Motion',
    labTitle: 'Electromagnetic & Quantum Lab',
    labSubtitle: 'Live 3D EM wave propagation, helical Lorentz motion, and quantized Bohr shells.',
    theoryMarks: 70,
    practicalMarks: 30,
    practicalLabel: 'Practical + Project',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    glow: 'rgba(56, 189, 248, 0.45)',
    gradient: 'linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)',
    orbitRadius: 6.4,
    orbitSpeed: 0.25,
    orbitAngleOffset: 1.85,
    units: [
      {
        id: 'phy-1',
        order: 1,
        title: 'Electrostatics',
        marks: 9,
        weightLabel: '~9 marks',
        tier: 'High',
        summary: 'Charge quantization, Coulomb force, Gauss law applications, electric potential, dipoles, and dielectrics in capacitors.',
        subtopics: [
          'Coulomb’s Law & Superposition Principle',
          'Electric Field & Dipole (Axial / Equatorial)',
          'Gauss’s Law (Wire, Plane Sheet, Shell)',
          'Electric Potential & Equipotential Surfaces',
          'Parallel Plate Capacitors & Energy Density',
        ],
        formulas: [
          { label: 'Coulomb Force', expr: 'F = (1 / 4πε₀) · |q₁q₂| / r²' },
          { label: 'Gauss Law', expr: '∮ E · dA = q_enc / ε₀' },
          { label: 'Dipole Torque', expr: 'τ = p × E  (U = −p · E)' },
          { label: 'Capacitor Energy', expr: 'U = ½CV² = Q² / 2C' },
        ],
        examTips: [
          'Expect a 3–5 mark derivation on Gauss’s law or equatorial electric field of a dipole.',
          'Practice dielectric slab partially inserted between parallel plates.',
        ],
      },
      {
        id: 'phy-2',
        order: 2,
        title: 'Current Electricity',
        marks: 8,
        weightLabel: '~8 marks',
        tier: 'High',
        summary: 'Drift velocity, Ohm’s law in vector form, Kirchhoff’s laws, Wheatstone bridge, meter bridge, and potentiometer.',
        subtopics: [
          'Drift Velocity & Mobility Relation',
          'Temperature Dependence of Resistivity',
          'Cells in Series & Parallel (Internal Resistance)',
          'Kirchhoff’s KCL & KVL Circuit Loops',
          'Wheatstone Bridge & Potentiometer Comparison',
        ],
        formulas: [
          { label: 'Drift Current', expr: 'I = n · e · A · v_d' },
          { label: 'Terminal Voltage', expr: 'V = E − I·r' },
          { label: 'Balanced Bridge', expr: 'P / Q = R / S' },
          { label: 'Potentiometer', expr: 'E₁ / E₂ = l₁ / l₂' },
        ],
        examTips: [
          'Kirchhoff’s loop numericals are near-guaranteed in Section C.',
          'Know why potentiometer is preferred over a voltmeter for measuring EMF.',
        ],
      },
      {
        id: 'phy-3',
        order: 3,
        title: 'Magnetic Effects of Current & Magnetism',
        marks: 9,
        weightLabel: '~9 marks',
        tier: 'High',
        summary: 'Biot-Savart and Ampère’s circuital law, Lorentz force, helical particle trajectories, moving-coil galvanometer, and magnetic materials.',
        subtopics: [
          'Biot-Savart Law (Circular Loop Axis)',
          'Ampère’s Circuital Law (Solenoid & Toroid)',
          'Lorentz Force & Helical Motion in B-field',
          'Torque on Current Loop & Galvanometer Conversion',
          'Dia-, Para- and Ferromagnetic Susceptibility',
        ],
        formulas: [
          { label: 'Lorentz Force', expr: 'F = q(E + v × B)' },
          { label: 'Helical Radius', expr: 'r = (m v sinθ) / (q B)' },
          { label: 'Solenoid Field', expr: 'B = μ₀ n I' },
          { label: 'Shunt Resistance', expr: 'S = (I_g · G) / (I − I_g)' },
        ],
        examTips: [
          'Try Mode B (Lorentz Helix) in the 3D Lab to visualize how θ changes pitch & radius.',
          'Memorize conversions of galvanometer to ammeter (shunt in parallel) and voltmeter (high R in series).',
        ],
      },
      {
        id: 'phy-4',
        order: 4,
        title: 'Electromagnetic Induction & Alternating Currents',
        marks: 8,
        weightLabel: '~8 marks',
        tier: 'Very High',
        summary: 'Faraday’s & Lenz’s laws, self and mutual inductance, LCR resonance, phasor diagrams, power factor, and ideal transformers.',
        subtopics: [
          'Faraday’s Law & Lenz’s Law (Energy Conservation)',
          'Motional EMF & Eddy Currents',
          'Self & Mutual Induction (Coaxial Solenoids)',
          'Series LCR Circuit, Impedance & Q-Factor',
          'AC Generator & Step-up / Step-down Transformers',
        ],
        formulas: [
          { label: 'Faraday Law', expr: 'ε = −N (dΦ_B / dt)' },
          { label: 'LCR Impedance', expr: 'Z = √(R² + (X_L − X_C)²)' },
          { label: 'Resonant Freq.', expr: 'ω₀ = 1 / √(L C)' },
          { label: 'Avg AC Power', expr: 'P_avg = V_rms · I_rms · cosφ' },
        ],
        examTips: [
          'Phasor diagrams for LCR circuits and transformer energy-loss causes carry reliable marks.',
          'Check whether given voltage is peak (V₀) or RMS (V₀/√2) before solving.',
        ],
      },
      {
        id: 'phy-5',
        order: 5,
        title: 'Electromagnetic Waves',
        marks: 3,
        weightLabel: '~3 marks',
        tier: 'Quick Score',
        summary: 'Maxwell’s displacement current, transverse nature of EM waves, Poynting direction, and electromagnetic spectrum applications.',
        subtopics: [
          'Displacement Current & Ampère-Maxwell Law',
          'Transverse Orthogonality (E ⊥ B ⊥ k)',
          'Relation Between c, μ₀, ε₀, E₀ and B₀',
          'EM Spectrum Order & Practical Uses',
        ],
        formulas: [
          { label: 'Wave Speed', expr: 'c = 1 / √(μ₀ε₀) = E₀ / B₀' },
          { label: 'Disp. Current', expr: 'I_d = ε₀ (dΦ_E / dt)' },
          { label: 'Energy Density', expr: 'u = ½ε₀E² + B² / (2μ₀)' },
        ],
        examTips: [
          'Play with Mode A in the 3D Lab: E and B always peak simultaneously and stay perpendicular.',
          'Learn wavelength/frequency ranges and one use each for Gamma through Radio waves.',
        ],
      },
      {
        id: 'phy-6',
        order: 6,
        title: 'Optics (Ray & Wave Optics)',
        marks: 14,
        weightLabel: '~14 marks',
        tier: 'Highest',
        summary: 'Highest-weightage Physics unit covering spherical mirrors, refraction, lens maker’s formula, prisms, optical instruments, Huygens’ principle, interference, and diffraction.',
        subtopics: [
          'Total Internal Reflection & Optical Fibres',
          'Lens Maker’s Formula & Thin Lens Combinations',
          'Prism Minimum Deviation & Dispersion',
          'Compound Microscope & Astronomical Telescope',
          'Young’s Double Slit (YDSE) & Single-Slit Diffraction',
        ],
        formulas: [
          { label: 'Lens Maker', expr: '1/f = (μ − 1)(1/R₁ − 1/R₂)' },
          { label: 'Prism Index', expr: 'μ = sin((A+δ_m)/2) / sin(A/2)' },
          { label: 'Fringe Width', expr: 'β = (λ D) / d' },
          { label: 'Diffraction Min', expr: 'a sinθ = n λ  (n = ±1, ±2…)' },
        ],
        examTips: [
          'Master ray diagrams with arrow directions for microscope & telescope at normal adjustment.',
          'Single-slit diffraction central maximum width is 2λD/a (double the secondary maxima).',
        ],
      },
      {
        id: 'phy-7',
        order: 7,
        title: 'Dual Nature of Radiation & Matter',
        marks: 4,
        weightLabel: '~4 marks',
        tier: 'High Yield',
        summary: 'Photoelectric effect, Einstein’s equation, stopping potential, work function graphs, and de Broglie matter waves.',
        subtopics: [
          'Threshold Frequency & Stopping Potential',
          'Einstein’s Photoelectric Equation',
          'Intensity vs Frequency Characteristic Graphs',
          'de Broglie Wavelength of Accelerated Electrons',
        ],
        formulas: [
          { label: 'Einstein Eq.', expr: 'hν = Φ₀ + K_max = Φ₀ + eV₀' },
          { label: 'de Broglie λ', expr: 'λ = h / p = h / √(2m q V)' },
          { label: 'Electron Shortcut', expr: 'λ ≈ 12.27 / √V  Å' },
        ],
        examTips: [
          'Be ready to sketch V₀ vs ν graph: slope = h/e, x-intercept = ν₀, y-intercept = −Φ₀/e.',
        ],
      },
      {
        id: 'phy-8',
        order: 8,
        title: 'Atoms & Nuclei',
        marks: 6,
        weightLabel: '~6 marks',
        tier: 'High Yield',
        summary: 'Rutherford scattering, Bohr’s atomic model, hydrogen spectral series, binding energy per nucleon curve, fission, and fusion.',
        subtopics: [
          'Bohr Postulates, Radius & Energy Levels',
          'Hydrogen Spectrum (Lyman, Balmer, Paschen)',
          'Mass Defect & Binding Energy Curve',
          'Nuclear Fission & Thermonuclear Fusion',
        ],
        formulas: [
          { label: 'Bohr Energy', expr: 'E_n = −13.6 / n²  eV' },
          { label: 'Rydberg Eq.', expr: '1/λ = R(1/n₁² − 1/n₂²)' },
          { label: 'Nuclear Radius', expr: 'R = R₀ · A^(1/3)' },
          { label: 'Mass-Energy', expr: '1 u ≈ 931.5 MeV' },
        ],
        examTips: [
          'Switch to Mode C (Bohr Atom) in the 3D Lab to observe photon transitions across shells n=1..4.',
          'Draw the binding energy per nucleon vs mass number curve clearly showing the Fe-56 peak.',
        ],
      },
      {
        id: 'phy-9',
        order: 9,
        title: 'Electronic Devices',
        marks: 7,
        weightLabel: '~7 marks',
        tier: 'High',
        summary: 'Energy bands in solids, intrinsic & extrinsic semiconductors, p-n junction diode characteristics, rectifiers, LEDs, photodiodes, and solar cells.',
        subtopics: [
          'Conductors, Semiconductors & Insulators (Bands)',
          'n-Type vs p-Type Doping & Majority Carriers',
          'p-n Junction Forward / Reverse Bias V-I Curve',
          'Half-Wave & Full-Wave Bridge Rectifiers',
          'Zener, LED, Photodiode & Solar Cell Modes',
        ],
        formulas: [
          { label: 'Mass Action Law', expr: 'n_e · n_h = n_i²' },
          { label: 'Rectifier Ripple', expr: 'f_full = 2 f_in,  f_half = f_in' },
          { label: 'Band Gap (Si/Ge)', expr: 'E_g(Si) ≈ 1.1 eV, E_g(Ge) ≈ 0.7 eV' },
        ],
        examTips: [
          'Full-wave rectifier circuit + input/output waveform diagrams are high-frequency 3–5 mark questions.',
          'Clearly state why photodiode operates in reverse bias while LED operates in forward bias.',
        ],
      },
    ],
  },
  {
    id: 'biology',
    order: 3,
    name: 'Biology',
    shortName: 'BIO',
    tagline: 'Genetics, Double Helix, Reproduction, Biotech & Ecology',
    labTitle: 'DNA Double Helix & Replication Lab',
    labSubtitle: 'Real-time Watson-Crick B-DNA with base-pair color coding, twist controls, and replication-fork unwinding.',
    theoryMarks: 70,
    practicalMarks: 30,
    practicalLabel: 'Practical + Project',
    accent: '#34d399',
    accentSoft: 'rgba(52, 211, 153, 0.14)',
    glow: 'rgba(52, 211, 153, 0.42)',
    gradient: 'linear-gradient(135deg, #34d399 0%, #06b6d4 100%)',
    orbitRadius: 7.4,
    orbitSpeed: 0.19,
    orbitAngleOffset: 3.4,
    units: [
      {
        id: 'bio-1',
        order: 1,
        title: 'Reproduction',
        marks: 16,
        weightLabel: '~16 marks',
        tier: 'Very High',
        summary: 'Angiosperm gametogenesis & double fertilization, human gametogenesis, menstrual cycle hormones, embryonic development, and reproductive health.',
        subtopics: [
          'Microsporogenesis & Megasporogenesis (7-celled Embryo Sac)',
          'Double Fertilization & Triple Fusion',
          'Spermatogenesis vs Oogenesis',
          'Menstrual Cycle (FSH, LH, Estrogen, Progesterone)',
          'Contraception & ART (IVF, ZIFT, GIFT)',
        ],
        formulas: [
          { label: 'Embryo Sac', expr: '7 cells, 8 nuclei (Polygonum type)' },
          { label: 'Endosperm Ploidy', expr: 'PEN = 3n (Triple Fusion)' },
          { label: 'LH Surge', expr: 'Day 14 triggers Ovulation' },
        ],
        examTips: [
          'Practice labelled diagrams of T.S. of anther, mature embryo sac, and Graafian follicle.',
        ],
      },
      {
        id: 'bio-2',
        order: 2,
        title: 'Genetics & Evolution',
        marks: 18,
        weightLabel: '~18 marks',
        tier: 'Highest',
        summary: 'Highest-weightage Biology unit: Mendelian crosses, linkage, pedigree charts, DNA replication, transcription, lac operon, genetic code, and Hardy-Weinberg equilibrium.',
        subtopics: [
          'Mendelian Ratios, Incomplete Dominance & Pedigree',
          'Watson-Crick DNA, Meselson-Stahl Experiment',
          'Semi-Conservative Replication & Central Dogma',
          'Lac Operon Regulation & Human Genome Project',
          'Hardy-Weinberg Law & Natural Selection Types',
        ],
        formulas: [
          { label: 'Chargaff’s Rule', expr: '[A] = [T],  [G] = [C],  (A+G)/(T+C) = 1' },
          { label: 'Hardy-Weinberg', expr: 'p² + 2pq + q² = 1  (p + q = 1)' },
          { label: 'Dihybrid Ratio', expr: '9 : 3 : 3 : 1  (Test cross 1:1:1:1)' },
        ],
        examTips: [
          'Drag the "Unwind Fork" slider in the 3D DNA Lab to visualize helicase separating the A–T (2 H-bonds) and G–C (3 H-bonds) rungs!',
          'Know exact steps of leading vs lagging strand (Okazaki fragments) replication.',
        ],
      },
      {
        id: 'bio-3',
        order: 3,
        title: 'Biology & Human Welfare',
        marks: 14,
        weightLabel: '~14 marks',
        tier: 'High',
        summary: 'Human pathogens, innate vs acquired immunity, antibody structure (H₂L₂), vaccination, cancer, AIDS, and beneficial microbes in industry & sewage treatment.',
        subtopics: [
          'Typhoid, Malaria (Plasmodium Cycle), Amoebiasis',
          'Innate Barriers & Active vs Passive Immunity',
          'Antibody Structure (H₂L₂) & ELISA / HIV',
          'Microbes in Sewage Treatment (BOD) & Biogas',
        ],
        formulas: [
          { label: 'BOD Rule', expr: 'Higher BOD ⇒ Higher Organic Pollution' },
          { label: 'Antibody', expr: '2 Heavy + 2 Light Chains (Disulphide Bonds)' },
        ],
        examTips: [
          'Compare active vs passive immunity and primary vs secondary sewage treatment in crisp tabular form.',
        ],
      },
      {
        id: 'bio-4',
        order: 4,
        title: 'Biotechnology & Its Applications',
        marks: 10,
        weightLabel: '~10 marks',
        tier: 'High Yield',
        summary: 'Restriction endonucleases, palindromic sequences, cloning vectors (pBR322), PCR cycles, gel electrophoresis, Bt cotton, and recombinant insulin.',
        subtopics: [
          'Restriction Enzymes & Sticky vs Blunt Ends',
          'pBR322 Vector Features (ori, rop, ampᴿ, tetᴿ)',
          'PCR Steps (Denaturation, Annealing, Extension)',
          'RNA Interference (RNAi) & Humulin Insulin',
        ],
        formulas: [
          { label: 'EcoRI Site', expr: '5′-GAATTC-3′  /  3′-CTTAAG-5′' },
          { label: 'PCR Growth', expr: 'Copies after n cycles = 2ⁿ' },
        ],
        examTips: [
          'Taq polymerase (from Thermus aquaticus) resists denaturation at 94°C—frequently tested 1–2 mark fact.',
        ],
      },
      {
        id: 'bio-5',
        order: 5,
        title: 'Ecology & Environment',
        marks: 12,
        weightLabel: '~12 marks',
        tier: 'High',
        summary: 'Population interactions, logistic vs exponential growth, ecological pyramids, energy flow (10% law), biodiversity hotspots, and conservation strategies.',
        subtopics: [
          'Exponential (J) vs Logistic (S) Growth Curves',
          'Mutualism, Commensalism, Parasitism, Competition',
          'GPP, NPP & Lindeman’s 10% Energy Law',
          'Species-Area Relationship & In-situ vs Ex-situ',
        ],
        formulas: [
          { label: 'Productivity', expr: 'NPP = GPP − R' },
          { label: 'Logistic Growth', expr: 'dN/dt = rN((K − N) / K)' },
          { label: 'Species-Area', expr: 'log S = log C + Z log A' },
        ],
        examTips: [
          'Remember: pyramid of energy is ALWAYS upright; pyramid of biomass in sea can be inverted.',
        ],
      },
    ],
  },
  {
    id: 'mathematics',
    order: 4,
    name: 'Mathematics',
    shortName: 'MTH',
    tagline: 'Calculus, Matrices, Probability, Vectors & 3D Surfaces',
    labTitle: '3D Surfaces & Topology Lab',
    labSubtitle: 'Morph real parametric surfaces, saddle extrema, wave interference z = sin(r)/r, and torus knots.',
    theoryMarks: 80,
    practicalMarks: 20,
    practicalLabel: 'Internal Project',
    accent: '#a78bfa',
    accentSoft: 'rgba(167, 139, 250, 0.14)',
    glow: 'rgba(167, 139, 250, 0.44)',
    gradient: 'linear-gradient(135deg, #a78bfa 0%, #6366f1 100%)',
    orbitRadius: 8.3,
    orbitSpeed: 0.145,
    orbitAngleOffset: 5.0,
    units: [
      {
        id: 'mth-1',
        order: 1,
        section: 'Section A',
        title: 'Relations & Functions',
        marks: 10,
        weightLabel: '~10 marks',
        tier: 'High',
        summary: 'Equivalence relations (reflexive, symmetric, transitive), one-one & onto functions, invertibility, and binary operations.',
        subtopics: [
          'Equivalence Relations & Equivalence Classes',
          'Injective (One-One) & Surjective (Onto) Proofs',
          'Composition of Functions (f∘g) & Inverse',
          'Identity & Inverse in Binary Operations',
        ],
        formulas: [
          { label: 'Invertible iff', expr: 'f is Bijective (1–1 and Onto)' },
          { label: 'Inverse of Comp.', expr: '(g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹' },
        ],
        examTips: [
          'Always specify the domain and codomain clearly when proving a function is onto.',
        ],
      },
      {
        id: 'mth-2',
        order: 2,
        section: 'Section A',
        title: 'Inverse Trigonometric Functions',
        marks: 6,
        weightLabel: '~6 marks',
        tier: 'High Yield',
        summary: 'Principal value branches, domain/range restrictions, complementary identities, and inverse tangent simplification.',
        subtopics: [
          'Principal Value Branches for All 6 Functions',
          'Negative Argument Identities',
          'sum/difference of tan⁻¹x and tan⁻¹y',
          'Trigonometric Substitutions for Simplification',
        ],
        formulas: [
          { label: 'Sum Formula', expr: 'tan⁻¹x + tan⁻¹y = tan⁻¹((x+y)/(1−xy)),  xy<1' },
          { label: 'Complementary', expr: 'sin⁻¹x + cos⁻¹x = π/2' },
        ],
        examTips: [
          'Check the condition xy < 1 vs xy > 1 before applying tan⁻¹ addition formulas.',
        ],
      },
      {
        id: 'mth-3',
        order: 3,
        section: 'Section A',
        title: 'Matrices & Determinants',
        marks: 12,
        weightLabel: '~12 marks',
        tier: 'Very High',
        summary: 'Symmetric/skew-symmetric decomposition, properties of determinants, adjoint & matrix inverse, and Martin’s rule for linear systems.',
        subtopics: [
          'Symmetric + Skew-Symmetric Matrix Split',
          'Row / Column Determinant Properties',
          'Adjoint, Cofactor & Inverse Properties',
          'Solving 3×3 Linear Systems via A⁻¹B',
        ],
        formulas: [
          { label: 'Matrix Inverse', expr: 'A⁻¹ = adj(A) / |A|,   |A| ≠ 0' },
          { label: 'Adj Determinant', expr: '|adj(A)| = |A|^(n−1)' },
          { label: 'Linear System', expr: 'AX = B  ⇒  X = A⁻¹B' },
        ],
        examTips: [
          'A 6-mark Martin’s rule system question is practically guaranteed—verify your x, y, z in the original equations.',
        ],
      },
      {
        id: 'mth-4',
        order: 4,
        section: 'Section A',
        title: 'Continuity, Differentiability & Applications',
        marks: 14,
        weightLabel: '~14 marks',
        tier: 'Highest',
        summary: 'LHL/RHL continuity, chain/implicit/logarithmic/parametric derivatives, second-order ODE proofs, tangents/normals, rate measures, and maxima/minima.',
        subtopics: [
          'Continuity & Differentiability at Boundary Points',
          'Logarithmic & Parametric Differentiation',
          'Rolle’s & Lagrange’s Mean Value Theorem',
          'Increasing / Decreasing Intervals & Critical Points',
          'Word Problems on Maxima & Minima (3D Solids)',
        ],
        formulas: [
          { label: 'Parametric d²y', expr: 'd²y/dx² = [d/dt(dy/dx)] / (dx/dt)' },
          { label: '2nd Deriv. Test', expr: 'f″(c) < 0 → Local Max,  > 0 → Min' },
        ],
        examTips: [
          'Visualize the Saddle Surface in the 3D Math Lab to see why f′=0 alone doesn’t guarantee an extremum.',
        ],
      },
      {
        id: 'mth-5',
        order: 5,
        section: 'Section A',
        title: 'Integrals & Applications',
        marks: 14,
        weightLabel: '~14 marks',
        tier: 'Highest',
        summary: 'Indefinite techniques (substitution, partial fractions, by parts), King’s property for definite integrals, and area under curves.',
        subtopics: [
          'Integration by Substitution & Standard Forms',
          'Partial Fractions & Integration by Parts (ILATE)',
          'Special Form: ∫ eˣ[f(x) + f′(x)] dx',
          'Definite Integral Symmetry (King’s Property)',
        ],
        formulas: [
          { label: 'By Parts', expr: '∫ u v dx = u ∫ v dx − ∫(u′ ∫ v dx) dx' },
          { label: 'King’s Property', expr: '∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx' },
          { label: 'Exp Shortcut', expr: '∫ eˣ[f(x)+f′(x)]dx = eˣf(x) + C' },
        ],
        examTips: [
          'Always check if f(x) + f(a − x) simplifies a trigonometric definite integral to a constant.',
        ],
      },
      {
        id: 'mth-6',
        order: 6,
        section: 'Section A',
        title: 'Differential Equations',
        marks: 8,
        weightLabel: '~8 marks',
        tier: 'High',
        summary: 'Order and degree, variable separable form, homogeneous substitution y = vx, and linear first-order differential equations.',
        subtopics: [
          'Order vs Degree (Polynomial in Derivatives)',
          'Variable Separable Solutions',
          'Homogeneous DE (y = vx or x = vy)',
          'Linear DE via Integrating Factor (IF)',
        ],
        formulas: [
          { label: 'Linear DE', expr: 'dy/dx + Py = Q' },
          { label: 'Integrating Factor', expr: 'IF = e^(∫ P dx)' },
          { label: 'General Solution', expr: 'y · (IF) = ∫ Q · (IF) dx + C' },
        ],
        examTips: [
          'Always keep the constant of integration +C and substitute initial conditions only at the end.',
        ],
      },
      {
        id: 'mth-7',
        order: 7,
        section: 'Section A',
        title: 'Probability & Bayes’ Theorem',
        marks: 10,
        weightLabel: '~10 marks',
        tier: 'Very High',
        summary: 'Conditional probability, multiplication law, independent events, total probability theorem, Bayes’ theorem, and probability distributions.',
        subtopics: [
          'Conditional Probability & Independence Tests',
          'Law of Total Probability',
          'Bayes’ Theorem (Posterior Probability)',
          'Random Variable Mean & Variance',
        ],
        formulas: [
          { label: 'Conditional', expr: 'P(A|B) = P(A ∩ B) / P(B)' },
          { label: 'Bayes’ Theorem', expr: 'P(Eᵢ|A) = [P(Eᵢ)P(A|Eᵢ)] / Σ P(E_k)P(A|E_k)' },
          { label: 'Expectation', expr: 'E(X) = Σ xᵢ pᵢ' },
        ],
        examTips: [
          'Draw a quick probability tree for Bayes’ problems—it prevents missing a partition branch.',
        ],
      },
      {
        id: 'mth-8',
        order: 8,
        section: 'Section B',
        title: 'Vectors, 3D Geometry & Area',
        marks: 15,
        weightLabel: 'Sec B · 15m',
        tier: 'Very High',
        summary: 'Dot and cross products, scalar triple product, 3D lines (skew distance), planes, line-plane angles, and area bounded by curves.',
        subtopics: [
          'Dot / Cross Product & Projection Vectors',
          'Shortest Distance Between Skew Lines',
          'Plane Equation Through 3 Points / Intersection',
          'Area Between Parabolas, Circles & Lines',
        ],
        formulas: [
          { label: 'Skew Distance', expr: 'd = |(a₂−a₁)·(b₁×b₂)| / |b₁×b₂|' },
          { label: 'Point to Plane', expr: 'd = |Ax₀+By₀+Cz₀+D| / √(A²+B²+C²)' },
        ],
        examTips: [
          'Section B is chosen by most PCM students; sketch shaded regions neatly for area questions.',
        ],
      },
      {
        id: 'mth-9',
        order: 9,
        section: 'Section C',
        title: 'Application of Calculus, Regression & LPP',
        marks: 15,
        weightLabel: 'Sec C · 15m',
        tier: 'Quick Score',
        summary: 'Optional Commerce-friendly alternative: cost/revenue/profit calculus, regression lines (b_yx, b_xy), and graphical Linear Programming.',
        subtopics: [
          'Marginal Cost, Revenue & Break-Even Analysis',
          'Regression Coefficients & Correlation r',
          'Feasible Region & Corner-Point Method (LPP)',
        ],
        formulas: [
          { label: 'Correlation', expr: 'r = ±√(b_yx · b_xy)  (same sign!)' },
          { label: 'Marginal Cost', expr: 'MC = dC / dx' },
        ],
        examTips: [
          'Choose either Section B or Section C consistently inside the board exam paper.',
        ],
      },
    ],
  },
];

export const TIER_SCORE: Record<WeightTier, number> = {
  Highest: 5,
  'Very High': 4,
  High: 3,
  'High Yield': 2,
  'Quick Score': 1,
};

export function getSubjectById(id: SubjectId): SubjectMeta {
  return SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
}
