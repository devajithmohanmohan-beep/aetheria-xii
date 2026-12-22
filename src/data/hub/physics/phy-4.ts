import type { HubChapter } from '../types';

export const PHY_4: HubChapter = {
  id: 'phy-4',
  subject: 'physics',
  order: 4,
  branch: 'Electromagnetism',
  title: 'Electromagnetic Induction & Alternating Currents',
  tagline: 'Faraday’s laws, Lenz’s law, self and mutual inductance, transformers, LCR circuits and resonance.',
  notes: [
    {
      heading: 'Magnetic flux, Faraday’s laws and Lenz’s law',
      points: [
        'Magnetic flux Φ = B·A = BA cos θ, unit weber (Wb). It measures the number of field lines crossing an area.',
        'Faraday’s laws: an EMF is induced only when the flux through a circuit changes. Its magnitude is ε = −N dΦ/dt. The induced current lasts only while the flux changes.',
        'Lenz’s law: the induced EMF opposes the change in flux that produced it. The minus sign in Faraday’s law expresses Lenz’s law, which is a statement of energy conservation.',
        'Motional EMF: a rod of length l moving with speed v perpendicular to a field B gives ε = Bvl. A coil of N turns rotating at angular speed ω in a field gives ε = NBAω sin ωt.',
        'Eddy currents are induced in bulk conductors placed in a changing field. They cause heating losses in transformer cores, which are reduced by using laminated cores, and they are used in induction furnaces, magnetic braking and speedometers.',
      ],
    },
    {
      heading: 'Self-inductance, mutual inductance and transformers',
      points: [
        'Self-inductance L = NΦ/I, unit henry (H). An induced back EMF ε = −L dI/dt opposes the growth or decay of current.',
        'Energy stored in an inductor U = ½LI². For a long solenoid L = μ₀N²A/l = μ₀n²Al, where n = N/l.',
        'Mutual inductance M = N₂Φ₂/I₁. For two coaxial coils, M = μ₀N₁N₂A/l in the ideal case. The emf in the secondary is ε₂ = −M dI₁/dt.',
        'Transformer: ε_s/ε_p = N_s/N_p and I_p/I_s = N_s/N_p (ideal, 100% efficiency). A step-up transformer raises voltage and lowers current; power is unchanged.',
        'Transformer losses: copper loss (I²R in windings), eddy-current loss (reduced by lamination), hysteresis loss (reduced by soft iron core) and flux leakage (reduced by winding coils on the same core).',
      ],
    },
    {
      heading: 'Alternating current: RMS values and reactance',
      points: [
        'AC: current and voltage vary sinusoidally: I = I₀ sin ωt, V = V₀ sin ωt. RMS value I_rms = I₀/√2 and V_rms = V₀/√2; this is the value that gives the same heating effect as a DC of that size.',
        'Average value over a half cycle is (2/π)I₀ and over a full cycle is zero. Form factor = RMS / average = 1.11; peak factor = peak / RMS = √2.',
        'Pure resistor: current and voltage are in phase. Pure inductor: current lags voltage by π/2; inductive reactance X_L = ωL (increases with frequency). Pure capacitor: current leads voltage by π/2; capacitive reactance X_C = 1/(ωC) (decreases with frequency).',
        'Inductor and capacitor have zero average power loss; they are called wattless elements. A choke coil reduces AC with little power loss; a capacitor blocks DC and passes AC.',
        'Phasor diagrams: for R in series with L, V leads I by φ with tan φ = X_L/R. For R with C, V lags I with tan φ = X_C/R.',
      ],
    },
    {
      heading: 'Series LCR circuit, resonance and AC power',
      points: [
        'Series LCR: impedance Z = √[R² + (X_L − X_C)²], current I_rms = V_rms/Z. Phase angle φ: tan φ = (X_L − X_C)/R. V = √(V_R² + (V_L − V_C)²).',
        'Resonance occurs when X_L = X_C, so ω₀ = 1/√(LC) and f₀ = 1/(2π√LC). At resonance Z = R is minimum, current is maximum, and the power factor is 1.',
        'In a series LCR circuit at resonance, V_L = V_C and they are in opposite phase, so their effects cancel. For frequencies below resonance the circuit is capacitive; above resonance it is inductive.',
        'Power in AC: P = V_rms I_rms cos φ, where cos φ = R/Z is the power factor. The power factor is 1 for a resistive circuit, zero for a pure inductor or capacitor, and less than 1 when both R and reactance are present.',
        'Q-factor (sharpness of resonance) = ω₀L/R = (1/R)√(L/C). A higher Q gives a sharper resonance peak and better tuning in radio receivers.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Motional EMF of a rod moving in a field', lines: ['1. In time dt, the rod moves by dx = v dt. The area swept is dA = l dx = lv dt.', '2. Change in flux dΦ = B dA = Blv dt.', '3. Magnitude of induced EMF = dΦ/dt = Blv. Lenz’s law gives the direction of the induced current.'] },
    { kind: 'derivation', title: 'Resonant frequency of a series LCR circuit', lines: ['1. X_L = ωL and X_C = 1/(ωC). Resonance means X_L = X_C, so ω² = 1/(LC).', '2. ω₀ = 1/√(LC), f₀ = 1/(2π√LC).', '3. At resonance Z = R, current I_max = V_rms/R, and V_L = V_C = I_max X_L.'] },
    { kind: 'unit', title: 'SI units and dimensions', lines: ['Inductance L: henry, H = Wb A⁻¹ = V s A⁻¹; dimension [M L² T⁻² A⁻²].', 'Capacitance reactance: ohm, X_C = Ω. Inductive reactance: Ω.', 'ω: rad s⁻¹; f: Hz; Q-factor: dimensionless.', 'Voltage across R, L, C in series: V = √(V_R² + (V_L − V_C)²).'] },
    { kind: 'trap', title: 'Common exam traps', lines: ['In an ideal transformer, voltage and current ratios are inverse. If voltage is stepped up, current is stepped down.', 'RMS values are used in power calculations. Peak values are used for EMF equations. Do not mix them.', 'At resonance in a series LCR circuit, V_L and V_C can each be larger than the source voltage, yet V_L + V_C = 0.'] },
  ],
  glossary: [
    { term: 'Magnetic flux', meaning: 'The product of magnetic field and the area perpendicular to it, Φ = BA cos θ; unit weber.' },
    { term: 'Lenz’s law', meaning: 'The induced current always opposes the change in flux that produces it.' },
    { term: 'Power factor', meaning: 'The ratio R/Z = cos φ in an AC circuit; it measures the fraction of apparent power that does useful work.' },
    { term: 'Impedance', meaning: 'The effective resistance of an AC circuit to current, Z = V_rms/I_rms; unit ohm.' },
  ],
  examTraps: [
    'EMF depends on the rate of change of flux, not on flux itself. A stationary magnet in a coil gives zero EMF.',
    'Inductor: current lags voltage. Capacitor: current leads voltage. Check the letters: ELI the ICE man (in L, E leads I; in C, I leads E).',
    'A step-up transformer is not a source of free energy; it lowers current in the same ratio. Also, a transformer works only with AC, not DC.',
  ],
  lab: {
    title: 'Virtual lab: series LCR circuit — resonance and phase',
    objective: 'Find the resonant frequency of a series LCR circuit and study how the current and phase change with frequency.',
    apparatus: ['Signal generator (50 Hz – 5 kHz)', 'Inductor L = 100 mH', 'Capacitor C = 1 µF', 'Resistor R = 100 Ω', 'Digital oscilloscope / AC voltmeters', 'Connecting wires on a circuit board'],
    procedure: [
      'Connect L, C and R in series with the signal generator. Set the output amplitude to 5 V peak-to-peak.',
      'Start at 100 Hz and measure the RMS voltage across R and across the whole circuit. V_R/R gives the current.',
      'Increase the frequency in steps of 50 Hz near the expected resonance and note where V_R (current) is maximum.',
      'Record the resonance frequency f₀. Also record V_R on either side of resonance (for example 0.5 f₀ and 2 f₀).',
      'Measure the phase difference between the source voltage and V_R with the oscilloscope: negative (capacitive) below resonance, zero at resonance, positive (inductive) above resonance.',
    ],
    observations: [
      { label: 'Expected resonance frequency', expected: 'f₀ = 1/(2π√LC) = 1/(2π√(0.1 × 1×10⁻⁶)) ≈ 503 Hz' },
      { label: 'V_R at 100 Hz', expected: 'Small (capacitive region, X_C large)' },
      { label: 'V_R at resonance', expected: 'Maximum: I_max = V_rms/R' },
      { label: 'V_R at 2 kHz', expected: 'Small (inductive region, X_L large)' },
      { label: 'Q-factor of the circuit', expected: 'Q = (1/R)√(L/C) = (1/100)√(0.1/1×10⁻⁶) = 3.16' },
    ],
    formulas: [
      { label: 'Impedance', expr: 'Z = √[R² + (ωL − 1/ωC)²]' },
      { label: 'Resonant frequency', expr: 'f₀ = 1 / (2π√(LC))' },
      { label: 'Q-factor', expr: 'Q = (1/R)√(L/C) = ω₀L/R = f₀ / (f₂ − f₁)' },
      { label: 'Current at resonance', expr: 'I_max = V_rms / R' },
    ],
    errorSources: ['Coil resistance adds to R and lowers the Q-factor', 'Capacitor value has a tolerance marking, shifting f₀', 'Signal generator output drifts with frequency', 'Stray inductance of connecting leads'],
    safety: ['Keep the signal generator output below 10 V.', 'Switch off the circuit before changing components.', 'Keep the bench dry and avoid touching coil terminals during use.'],
    viva: [
      { q: 'Why is the current maximum at resonance?', a: 'At resonance X_L = X_C, so the reactances cancel. The impedance becomes Z = R, its minimum value, so for the same V_rms the current is maximum.' },
      { q: 'What happens to the resonance frequency if the capacitor is replaced by a smaller one?', a: 'f₀ = 1/(2π√LC), so f₀ rises. A smaller C gives a higher resonant frequency.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'phy4-m1', topic: 'Lenz’s law', question: 'Lenz’s law is a direct consequence of:', options: ['Coulomb’s law', 'Conservation of energy', 'Conservation of charge', 'Newton’s third law'], answer: 1, explanation: 'If the induced current aided the flux change, it would grow without external work. Lenz’s law ensures energy is conserved.' },
      { id: 'phy4-m2', topic: 'Transformer', question: 'An ideal step-up transformer has a turns ratio N_s : N_p = 10 : 1 and an input of 20 V and 2 A. The output is:', options: ['200 V, 0.2 A', '200 V, 20 A', '2 V, 20 A', '20 V, 0.2 A'], answer: 0, explanation: 'V_s = 20 × 10 = 200 V. Current ratio is inverse: I_s = 2/10 = 0.2 A. Input power 40 W equals output power 40 W.' },
      { id: 'phy4-m3', topic: 'Reactance', question: 'The capacitive reactance of a capacitor increases when:', options: ['The frequency increases', 'The capacitance increases', 'The frequency decreases', 'The voltage increases'], answer: 2, explanation: 'X_C = 1/(ωC) = 1/(2πfC). Reactance is inversely proportional to frequency, so it increases when frequency decreases.' },
      { id: 'phy4-m4', topic: 'LCR resonance', question: 'At resonance in a series LCR circuit with R = 50 Ω and V_rms = 100 V, the RMS current is:', options: ['2 A', '0.5 A', '50 A', 'Zero'], answer: 0, explanation: 'At resonance Z = R = 50 Ω, so I_rms = V_rms/R = 100/50 = 2 A. The resonant frequency does not matter for the current value at resonance.' },
    ],
    drills: [
      { id: 'phy4-d1', topic: 'Resonance numerical', kind: 'numerical', question: 'A series LCR circuit has L = 0.10 H and C = 10 µF. Find the resonant frequency.', answer: 'about 159 Hz', working: 'f₀ = 1/(2π√(LC)) = 1/(2π√(0.10 × 10×10⁻⁶)) = 1/(2π√(10⁻⁶)) = 1/(2π × 10⁻³) = 159.2 Hz.' },
      { id: 'phy4-d2', topic: 'Motional EMF numerical', kind: 'numerical', question: 'A metal rod 0.50 m long moves with a speed of 4.0 m s⁻¹ perpendicular to a 0.20 T field. Find the induced EMF.', answer: '0.40 V', working: 'ε = Bvl = 0.20 × 4.0 × 0.50 = 0.40 V.' },
      { id: 'phy4-d3', topic: 'AC power reasoning', kind: 'short', question: 'An AC circuit has V_rms = 220 V, I_rms = 5 A and a power factor of 0.8. Find the average power and explain why it is less than the apparent power.', answer: 'P = V_rms I_rms cos φ = 220 × 5 × 0.8 = 880 W. Apparent power is 220 × 5 = 1100 VA. The difference is the reactive power, which oscillates between the source and the reactive elements; only the in-phase part does useful work in the resistor.' },
    ],
  },
  video: {
    lessonId: 'vid-phy-3',
    hook: 'Tune a radio dial and you pick out one station from thousands. A resonant LCR circuit does exactly that.',
    points: ['Faraday and Lenz laws', 'Self and mutual inductance, transformers', 'RMS values and reactance', 'LCR resonance and power factor'],
  },
};
