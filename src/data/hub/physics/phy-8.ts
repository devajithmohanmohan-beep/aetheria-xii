import type { HubChapter } from '../types';

export const PHY_8: HubChapter = {
  id: 'phy-8',
  subject: 'physics',
  order: 8,
  branch: 'Modern Physics',
  title: 'Atoms & Nuclei',
  tagline: 'Rutherford and Bohr models, spectra, nuclear binding energy, radioactivity and nuclear energy.',
  notes: [
    {
      heading: 'Rutherford’s model and Bohr’s postulates',
      points: [
        'Rutherford’s α-scattering experiment showed that the atom is mostly empty space with a tiny, dense, positively charged nucleus. It could not explain the stability of the atom or its line spectrum.',
        'Bohr’s postulates: electrons revolve in certain stationary orbits without radiating energy; angular momentum is quantised, mvr = nh/2π; radiation is emitted or absorbed when an electron jumps between orbits, hν = E₂ − E₁.',
        'For hydrogen-like atoms: radius r_n = 0.53 n²/Z Å and energy E_n = −13.6 Z²/n² eV. The ground state of hydrogen is −13.6 eV, so its ionisation energy is 13.6 eV.',
        'Kinetic energy is half the magnitude of potential energy in a Bohr orbit: KE = −E, PE = 2E. Total energy is negative for bound electrons.',
        'de Broglie explained the quantisation condition: a stable orbit contains a whole number of electron wavelengths, 2πr = nλ.',
      ],
    },
    {
      heading: 'Hydrogen spectrum and spectral series',
      points: [
        'When an electron falls from a higher orbit n₂ to a lower orbit n₁, a photon is emitted with energy hν = 13.6(1/n₁² − 1/n₂²) eV for hydrogen.',
        'Rydberg formula: 1/λ = R(1/n₁² − 1/n₂²), with R = 1.097 × 10⁷ m⁻¹. For hydrogen-like ions, multiply by Z².',
        'Series: Lyman (n₁ = 1, ultraviolet), Balmer (n₁ = 2, visible), Paschen (n₁ = 3, infrared), Brackett (n₁ = 4), Pfund (n₁ = 5).',
        'The first line of the Balmer series (n = 3 → 2) is the Hα line at about 656 nm in the red. The series limit is the shortest wavelength in the series, when n₂ = ∞.',
        'The shortest wavelength of the Lyman series is 1/(R) ≈ 91.2 nm; the longest is from n = 2 → 1, about 121.6 nm.',
      ],
    },
    {
      heading: 'The nucleus, mass defect and binding energy',
      points: [
        'The nucleus contains protons and neutrons (nucleons). Atomic mass unit 1 u = 1.66 × 10⁻²⁷ kg; its energy equivalent is 931.5 MeV. Nuclear radius R = R₀A^(1/3), with R₀ = 1.2 × 10⁻¹⁵ m. Nuclear density is nearly constant, about 2.3 × 10¹⁷ kg m⁻³.',
        'Mass defect Δm = [Z m_p + (A − Z) m_n] − M_nucleus. The nucleons lose mass when they bind together; this lost mass appears as binding energy BE = Δm c².',
        'Binding energy per nucleon BE/A is a measure of nuclear stability. It rises to about 8.8 MeV for ⁵⁶Fe and then falls for heavier nuclei.',
        'Fusion of light nuclei (below Fe) and fission of heavy nuclei (above Fe) both release energy because both move the products towards higher BE/A.',
        'Isotopes have the same Z but different A; isobars have the same A; isotones have the same number of neutrons. Nuclear forces are short-range, charge-independent and strongly attractive.',
      ],
    },
    {
      heading: 'Radioactivity, decay law and nuclear energy',
      points: [
        'Radioactive decay is spontaneous. α particles are helium nuclei (⁴₂He), β⁻ particles are electrons from the nucleus (a neutron turns into a proton), β⁺ are positrons, and γ rays are high-energy photons.',
        'α decay: A falls by 4 and Z by 2. β⁻ decay: A stays the same and Z rises by 1. γ emission changes neither A nor Z; it only releases energy from an excited nucleus.',
        'Decay law: N = N₀ e^(−λt), where λ is the decay constant. Activity A = λN, unit becquerel (Bq); 1 curie = 3.7 × 10¹⁰ Bq. Half-life t½ = 0.693/λ and mean life τ = 1/λ.',
        'After n half-lives, the fraction remaining is (1/2)ⁿ and the fraction decayed is 1 − (1/2)ⁿ. Carbon-14 dating uses the 5730-year half-life of ¹⁴C.',
        'Nuclear fission: a slow neutron splits ²³⁵U into fragments such as ¹⁴¹Ba and ⁹²Kr, releasing about 200 MeV and 2–3 neutrons, which can start a chain reaction. A moderator slows neutrons; control rods absorb them.',
        'Nuclear fusion: in the Sun, 4 protons fuse into a helium nucleus with the release of about 26.7 MeV. Fusion needs very high temperature and density to overcome Coulomb repulsion. It is cleaner but harder to control than fission.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Bohr radius and energy of the hydrogen atom', lines: ['1. Coulomb force provides the centripetal force: (1/4πε₀)(Ze²/r²) = mv²/r → mv² = Ze²/(4πε₀r).', '2. Quantisation: mvr = nh/2π → v = nh/(2πmr).', '3. Substitute: r_n = (ε₀h²/πme²Z) × n² = 0.53 n²/Z Å for Z = 1.', '4. Total energy E = KE + PE = −Ze²/(8πε₀r) = −13.6 Z²/n² eV.'] },
    { kind: 'derivation', title: 'Radioactive decay law', lines: ['1. Rate of decay is proportional to the number present: dN/dt = −λN.', '2. Integrate: ln(N/N₀) = −λt → N = N₀ e^(−λt).', '3. Put N = N₀/2: t½ = ln 2 / λ = 0.693/λ.'] },
    { kind: 'unit', title: 'SI units and useful values', lines: ['1 u = 1.66 × 10⁻²⁷ kg; energy equivalent 931.5 MeV.', '1 eV = 1.6 × 10⁻¹⁹ J; 1 MeV = 1.6 × 10⁻¹³ J.', 'Nuclear radius: R = 1.2 × 10⁻¹⁵ A^(1/3) m.', 'Activity: becquerel, Bq = one decay per second; 1 Ci = 3.7 × 10¹⁰ Bq.', 'Rydberg constant R = 1.097 × 10⁷ m⁻¹.'] },
    { kind: 'trap', title: 'Common exam traps', lines: ['In β⁻ decay, the electron comes from the nucleus, not from the electron cloud. A neutron changes into a proton plus an electron and an antineutrino.', 'Mass defect uses the mass of the neutral atoms or the bare nucleus consistently. Use atomic masses with the hydrogen atom mass for a clean calculation.', 'After 3 half-lives, 1/8 remains and 7/8 has decayed. Read the question carefully: it may ask for the fraction remaining or the fraction decayed.'] },
  ],
  glossary: [
    { term: 'Binding energy per nucleon', meaning: 'The total binding energy of a nucleus divided by its mass number; a measure of nuclear stability.' },
    { term: 'Half-life', meaning: 'The time in which half of the radioactive nuclei in a sample decay.' },
    { term: 'Moderator', meaning: 'A material (heavy water, graphite) that slows fast neutrons in a reactor without absorbing many of them.' },
    { term: 'Nuclear fission', meaning: 'The splitting of a heavy nucleus into lighter nuclei with the release of energy and neutrons.' },
  ],
  examTraps: [
    'Energy level of hydrogen: E_n = −13.6/n² eV. The second orbit is −3.4 eV, not +3.4 eV. Energy is released when the electron falls to a lower level.',
    'α decay reduces the mass number by 4 and atomic number by 2. Use the numbers in decay equations to check your answer.',
    'In fusion and fission, look for the BE/A curve: energy is released only when the products have a higher binding energy per nucleon than the reactants.',
  ],
  lab: {
    title: 'Virtual lab: half-life of a radioactive source with a Geiger–Müller counter',
    objective: 'Measure the count rate of a short-lived source over time, subtract background, and find the half-life from the decay curve.',
    apparatus: ['Geiger–Müller tube and counter', 'Radioactive source (protactinium-234 generator or a school-approved sealed source)', 'Stopwatch and lead shielding', 'Tongs and a source tray', 'Graph paper or spreadsheet for the decay curve'],
    procedure: [
      'Measure the background count rate with no source nearby for 2 minutes. Record it.',
      'Bring the source to a fixed position below the GM tube, using tongs. Start the stopwatch and record counts in 30-second intervals for 5 minutes.',
      'Subtract the background count rate from each reading to get the corrected count rate.',
      'Plot corrected count rate against time (or log of count rate against time).',
      'Find the time for the count rate to fall to half its initial value. Repeat the half-life check on the graph.',
    ],
    observations: [
      { label: 'Background count rate', expected: 'about 0.3–0.5 counts per second' },
      { label: 'Initial corrected count rate', expected: 'depends on source distance; record value' },
      { label: 'Time for count rate to halve', expected: 'for the Pa-234 generator, about 1.17 minutes (70 s)' },
      { label: 'Log(count rate) vs time graph', expected: 'A straight line with negative slope −λ' },
    ],
    formulas: [
      { label: 'Decay law', expr: 'N = N₀ e^(−λt),  A = A₀ e^(−λt)' },
      { label: 'Half-life', expr: 't½ = 0.693 / λ' },
      { label: 'Log graph', expr: 'log₁₀A = log₁₀A₀ − (λ/2.303)t' },
    ],
    errorSources: ['Background counts not subtracted or measured for too short a time', 'Distance between source and tube changing during the experiment', 'Dead time of the GM counter at high count rates', 'Statistical fluctuations in random decay (use longer counting intervals)'],
    safety: ['Use tongs to handle the source. Never touch it with bare hands.', 'Maximise distance from the source, minimise exposure time, and use lead shielding.', 'Do not eat or drink in the laboratory; wash hands after the experiment.'],
    viva: [
      { q: 'Why is the decay curve exponential?', a: 'The rate of decay is proportional to the number of undecayed nuclei present. As the number falls, the rate falls in the same proportion, so the graph is an exponential decay.' },
      { q: 'Why must background count be subtracted?', a: 'Cosmic rays and natural radioactivity also trigger the counter. Subtracting the background leaves only the counts from the source, which is essential for a correct decay curve.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'phy8-m1', topic: 'Bohr model', question: 'The energy of an electron in the second orbit of a hydrogen atom is:', options: ['−13.6 eV', '−3.4 eV', '−1.51 eV', '−0.85 eV'], answer: 1, explanation: 'E_n = −13.6/n² eV. For n = 2: E₂ = −13.6/4 = −3.4 eV.' },
      { id: 'phy8-m2', topic: 'Spectral series', question: 'The Balmer series of hydrogen lies in which region?', options: ['Ultraviolet', 'Visible', 'Infrared', 'X-ray'], answer: 1, explanation: 'Balmer lines come from transitions to n = 2 (Hα at 656 nm is red). They lie mostly in the visible region; the series limit is near 365 nm in the UV.' },
      { id: 'phy8-m3', topic: 'Radioactive decay', question: 'A radioactive sample has a half-life of 8 days. What fraction remains after 24 days?', options: ['1/3', '1/6', '1/8', '1/24'], answer: 2, explanation: '24 days is three half-lives. Fraction left = (1/2)³ = 1/8.' },
      { id: 'phy8-m4', topic: 'Fission and fusion', question: 'Energy is released in nuclear fusion because:', options: ['Mass number increases', 'Binding energy per nucleon of the product is higher than that of the reactants', 'Electrons are lost', 'The nucleus becomes unstable'], answer: 1, explanation: 'Light nuclei fuse into a heavier nucleus with a higher BE/A, closer to the peak near Fe-56. The increase in binding energy appears as released energy.' },
    ],
    drills: [
      { id: 'phy8-d1', topic: 'Bohr numerical', kind: 'numerical', question: 'Find the wavelength of the photon emitted when a hydrogen atom goes from n = 3 to n = 2. (R = 1.097 × 10⁷ m⁻¹)', answer: 'about 656 nm', working: '1/λ = R(1/2² − 1/3²) = 1.097×10⁷ × (1/4 − 1/9) = 1.097×10⁷ × 5/36 = 1.524×10⁶ m⁻¹. λ = 1/1.524×10⁶ = 6.56×10⁻⁷ m = 656 nm.' },
      { id: 'phy8-d2', topic: 'Binding energy numerical', kind: 'numerical', question: 'The mass defect of a nucleus is 0.20 u. Find its binding energy in MeV. (1 u = 931.5 MeV)', answer: 'about 186.3 MeV', working: 'BE = Δm × 931.5 MeV/u = 0.20 × 931.5 = 186.3 MeV.' },
      { id: 'phy8-d3', topic: 'Decay numerical', kind: 'numerical', question: 'A sample has a half-life of 10 minutes. What percentage of the initial activity remains after 40 minutes?', answer: '6.25%', working: '40 minutes = 4 half-lives. Remaining fraction = (1/2)⁴ = 1/16 = 0.0625 = 6.25%.' },
    ],
  },
  video: {
    lessonId: 'vid-phy-4',
    hook: 'A tiny nucleus holds more than 99.9% of an atom’s mass. Squeeze or split nuclei and you unlock millions of times more energy than any chemical reaction.',
    points: ['Bohr model and hydrogen spectrum', 'Mass defect and binding energy', 'Radioactivity and the decay law', 'Fission and fusion'],
  },
};
