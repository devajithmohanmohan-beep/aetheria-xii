import type { HubChapter } from '../types';

export const PHY_2: HubChapter = {
  id: 'phy-2',
  subject: 'physics',
  order: 2,
  branch: 'Mechanics & Fields',
  title: 'Current Electricity',
  tagline: 'Drift velocity, resistivity, EMF and internal resistance, Kirchhoff’s laws, Wheatstone bridge and potentiometer.',
  notes: [
    {
      heading: 'Electric current and drift velocity',
      points: [
        'Electric current I = dq/dt, unit ampere (A). Conventional current flows from + to − in the external circuit; electrons drift from − to +.',
        'Drift velocity v_d is the average velocity gained by free electrons opposite to the field. It is small, about 10⁻⁴ m s⁻¹, yet the current starts almost at once because the field is set up at nearly the speed of light.',
        'Current and drift velocity: I = n A e v_d, where n is the free-electron density, A is the cross-sectional area and e = 1.6 × 10⁻¹⁹ C. So v_d = I / (nAe).',
        'Current density J = I/A = nev_d, unit A m⁻². Ohm’s law: V = IR, valid for metallic conductors at constant temperature. Resistance R = ρl/A.',
      ],
    },
    {
      heading: 'Resistivity, temperature and cells',
      points: [
        'Resistivity ρ = RA/l, unit Ω m. It depends on the material and temperature, not on the size of the conductor. Conductivity σ = 1/ρ.',
        'For metals, ρ increases with temperature because lattice vibrations increase and hinder electron drift. For semiconductors, ρ decreases with temperature because more charge carriers are freed.',
        'EMF (ε) is the work per unit charge done by the cell. Terminal voltage V = ε − Ir, where r is the internal resistance. When the cell is charged, V = ε + Ir.',
        'Cells in series: ε_eq = ε₁ + ε₂ + … and r_eq = r₁ + r₂ + …. Cells in parallel: ε_eq = (ε₁/r₁ + ε₂/r₂) / (1/r₁ + 1/r₂). Identical cells in parallel: ε_eq = ε, r_eq = r/n.',
        'Maximum power transfer to an external resistor occurs when R = r. The efficiency at this point is only 50%, because half the power is dissipated inside the cell.',
      ],
    },
    {
      heading: 'Kirchhoff’s laws and Wheatstone bridge',
      points: [
        'Junction rule (KCL): the algebraic sum of currents at any junction is zero, because charge is conserved. Sum of currents entering = sum leaving.',
        'Loop rule (KVL): around any closed loop, the algebraic sum of potential changes is zero, because electric field is conservative. Sign convention: IR is negative along the current direction; a battery from − to + is positive.',
        'Wheatstone bridge: four resistors P, Q, R and S in the four arms. At balance, no current flows through the galvanometer and P/Q = R/S.',
        'Metre bridge: a practical Wheatstone bridge with a uniform resistance wire of length 1 m. With R in the left gap and S in the right gap, balance gives R/S = l/(100 − l), where l is the balance length measured from R.',
        'Potentiometer: compares EMFs because at balance no current is drawn from the cell. E₁/E₂ = l₁/l₂. It also measures internal resistance: r = R(l₁ − l₂)/l₂.',
      ],
    },
    {
      heading: 'Heating effect of current and power',
      points: [
        'Joule’s heating: H = I²Rt = VIt = (V²/R)t, in joule. In a resistor, electrical energy is converted to heat.',
        'Electric power P = VI = I²R = V²/R, unit watt (W). Commercial electrical energy is measured in kilowatt-hour: 1 kWh = 3.6 × 10⁶ J.',
        'Resistors in series carry the same current; the largest resistor dissipates the most heat (P = I²R). Resistors in parallel have the same voltage; the smallest resistor dissipates the most power (P = V²/R).',
        'A bulb rated (100 W, 220 V) has resistance R = V²/P = 484 Ω. If it is run at a lower voltage, its actual power falls as V²; the resistance at the lower temperature is also slightly different, but ISC assumes the rated resistance unless told otherwise.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Relation I = nAev_d', lines: ['1. Consider a conductor of area A. In time Δt, electrons move a distance v_d Δt.', '2. Volume swept = A v_d Δt. Number of electrons = n A v_d Δt.', '3. Charge crossing the section = n A v_d Δt × e. Divide by Δt.', 'Result: I = n A e v_d.'] },
    { kind: 'derivation', title: 'Wheatstone bridge balance condition', lines: ['1. At balance, I_g = 0, so the current through P and Q is the same (I₁), and through R and S is the same (I₂).', '2. V_B = V_D means the potential drop across P equals that across R: I₁P = I₂R.', '3. The drop across Q equals that across S: I₁Q = I₂S.', '4. Divide: P/Q = R/S.'] },
    { kind: 'unit', title: 'SI units and dimensions', lines: ['Resistance: ohm, Ω = V A⁻¹; dimension [M L² T⁻³ A⁻²].', 'Resistivity: Ω m; dimension [M L³ T⁻³ A⁻²].', 'Conductance: siemens, S = Ω⁻¹.', 'EMF: volt, V = W A⁻¹ = J C⁻¹.', 'RC time constant: Ω × F = second.'] },
    { kind: 'trap', title: 'Common exam traps', lines: ['EMF is not the voltmeter reading when current flows. V = ε − Ir; a voltmeter across the cell reads the terminal voltage.', 'Use R/S = l/(100 − l) only when R is in the left gap and S in the right gap. Always label the gaps before substituting.', 'For bulbs in parallel, use the rated voltage to find resistance, then add resistances as 1/R = 1/R₁ + 1/R₂.'] },
  ],
  glossary: [
    { term: 'Drift velocity', meaning: 'The average velocity of free electrons along a conductor opposite to the electric field.' },
    { term: 'Internal resistance', meaning: 'The resistance offered by a cell’s electrolyte and electrodes to current flow inside the cell.' },
    { term: 'Balanced bridge', meaning: 'A Wheatstone bridge condition in which the galvanometer shows no current, so P/Q = R/S.' },
    { term: 'Potentiometer', meaning: 'An instrument that measures potential difference by balancing it against the potential drop along a uniform wire, drawing no current at balance.' },
  ],
  examTraps: [
    'Terminal voltage is ε − Ir for a discharging cell and ε + Ir for a charging cell. Watch the direction of current.',
    'Resistivity depends on material and temperature only. Ignore the length and area of a particular wire.',
    'When a cell is short-circuited, R = 0 and I = ε/r. The terminal voltage is zero.',
  ],
  lab: {
    title: 'Virtual lab: metre bridge — resistance and specific resistance of a wire',
    objective: 'Find the resistance of a given coil using a metre bridge and calculate the specific resistance of the wire material.',
    apparatus: ['Metre bridge with a uniform 1 m wire', 'Resistance box', 'Unknown resistance coil (or wire sample)', 'Galvanometer and jockey', 'DC cell (2 V) and key', 'Screw gauge for wire diameter', 'Connecting wires'],
    procedure: [
      'Connect the unknown resistance in the left gap and the resistance box in the right gap. Insert the key and check connections.',
      'Set R = 2 Ω in the resistance box. Touch the jockey along the metre wire and find the balance point where the galvanometer shows zero deflection.',
      'Record the balancing length l (in cm). Repeat for R = 3 Ω, 4 Ω and 5 Ω.',
      'Calculate the unknown resistance S from S = R(100 − l)/l for each reading and take the mean.',
      'Measure the diameter of the wire with a screw gauge at several places. Compute ρ = S × A / L using the length of the wire sample.',
    ],
    observations: [
      { label: 'R = 2 Ω, balance length l', expected: 'about 33.3 cm' },
      { label: 'R = 3 Ω, balance length l', expected: 'about 42.9 cm' },
      { label: 'R = 4 Ω, balance length l', expected: 'about 50.0 cm' },
      { label: 'R = 5 Ω, balance length l', expected: 'about 55.6 cm' },
      { label: 'Calculated unknown resistance S', expected: 'about 4.0 Ω in every trial' },
      { label: 'Wire diameter, d', expected: '0.50 mm → r = 0.25 mm = 2.5 × 10⁻⁴ m' },
    ],
    formulas: [
      { label: 'Balance condition', expr: 'R / S = l / (100 − l)  →  S = R(100 − l) / l' },
      { label: 'Resistance and resistivity', expr: 'S = ρ L / A,  A = πr²  →  ρ = S πr² / L' },
      { label: 'Error condition', expr: 'Balance point near the middle (about 50 cm) gives the smallest percentage error' },
    ],
    errorSources: ['End correction in the metre wire not accounted for', 'Heating of the wire changes its resistance during the experiment', 'Balance point too close to one end gives a large percentage error', 'Loose contacts at the gaps'],
    safety: ['Do not pass current for a long time; it heats the bridge wire and changes resistance.', 'Keep the cell voltage low and switch off the key after each reading.', 'Handle the jockey carefully to avoid scratching the wire.'],
    viva: [
      { q: 'Why is the metre bridge called a practical form of Wheatstone bridge?', a: 'The two ratio arms are replaced by the two parts of a uniform wire. Since the resistance of a wire is proportional to its length, the ratio R/S = l/(100 − l) at balance.' },
      { q: 'Why should the balance point be near the middle of the wire?', a: 'The percentage error in length is smallest near the middle, and the sensitivity of the bridge is greatest when all four resistances are of the same order.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'phy2-m1', topic: 'Drift velocity', question: 'When the current through a metallic conductor is doubled at constant temperature, the drift velocity becomes:', options: ['Half', 'Double', 'Four times', 'Unchanged'], answer: 1, explanation: 'v_d = I/(nAe). All other factors stay constant, so v_d is directly proportional to I.' },
      { id: 'phy2-m2', topic: 'Terminal voltage', question: 'A cell of EMF 2.0 V and internal resistance 0.5 Ω carries a current of 1.0 A. Its terminal voltage is:', options: ['2.0 V', '1.5 V', '2.5 V', '0.5 V'], answer: 1, explanation: 'V = ε − Ir = 2.0 − 1.0 × 0.5 = 1.5 V. The lost volts Ir are inside the cell.' },
      { id: 'phy2-m3', topic: 'Wheatstone bridge', question: 'In a balanced Wheatstone bridge, P = 4 Ω and Q = 6 Ω. If R = 10 Ω, then S is:', options: ['6.67 Ω', '15 Ω', '2.4 Ω', '24 Ω'], answer: 1, explanation: 'P/Q = R/S, so S = QR/P = 6 × 10 / 4 = 15 Ω.' },
      { id: 'phy2-m4', topic: 'Power', question: 'Two resistors, 2 Ω and 4 Ω, are connected in parallel across a 6 V battery. Which resistor dissipates more power?', options: ['4 Ω', '2 Ω', 'Both equally', 'Cannot be found'], answer: 1, explanation: 'In parallel, V is the same. P = V²/R, so the smaller resistor dissipates more power: P(2Ω) = 36/2 = 18 W and P(4Ω) = 9 W.' },
    ],
    drills: [
      { id: 'phy2-d1', topic: 'Resistivity numerical', kind: 'numerical', question: 'A wire of length 2.0 m and radius 0.25 mm has a resistance of 4.0 Ω. Find its resistivity.', answer: '3.93 × 10⁻⁷ Ω m', working: 'A = πr² = π × (2.5×10⁻⁴)² = 1.963×10⁻⁷ m². ρ = RA/L = 4.0 × 1.963×10⁻⁷ / 2.0 = 3.93×10⁻⁷ Ω m.' },
      { id: 'phy2-d2', topic: 'Cells numerical', kind: 'numerical', question: 'Two cells of EMF 2.0 V and 1.5 V, each of internal resistance 0.5 Ω, are connected in parallel. Find the equivalent EMF.', answer: '1.75 V', working: 'ε_eq = (ε₁/r₁ + ε₂/r₂)/(1/r₁ + 1/r₂) = (2/0.5 + 1.5/0.5)/(1/0.5 + 1/0.5) = (4 + 3)/4 = 1.75 V. The equivalent internal resistance is 0.25 Ω.' },
      { id: 'phy2-d3', topic: 'Potentiometer reasoning', kind: 'short', question: 'Why is a potentiometer a better instrument than a voltmeter for measuring EMF?', answer: 'At balance the potentiometer draws no current from the cell, so it measures the true EMF. A voltmeter draws a small current and reads the terminal voltage, which is lower than the EMF by Ir.' },
    ],
  },
  video: {
    hook: 'A torch bulb glows millions of times more slowly than light if you watch one electron. Drift velocity is tiny, yet the bulb lights at once.',
    points: ['I = nAev_d and resistivity', 'EMF, internal resistance and cells', 'Kirchhoff’s laws and Wheatstone bridge', 'Metre bridge and potentiometer numericals'],
  },
};
