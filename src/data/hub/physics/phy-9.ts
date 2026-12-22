import type { HubChapter } from '../types';

export const PHY_9: HubChapter = {
  id: 'phy-9',
  subject: 'physics',
  order: 9,
  branch: 'Modern Physics',
  title: 'Electronic Devices',
  tagline: 'Semiconductors, p-n junction diode, rectifiers, Zener regulator, LED, photodiode and solar cell.',
  notes: [
    {
      heading: 'Energy bands and semiconductors',
      points: [
        'In solids, atomic energy levels merge into bands. The valence band is the highest filled band; the conduction band lies above it. The energy gap E_g separates them.',
        'In conductors the bands overlap (E_g ≈ 0). In insulators E_g is large (more than about 3 eV), so electrons cannot cross at room temperature. In semiconductors E_g is small: about 1.1 eV for silicon and 0.72 eV for germanium.',
        'Intrinsic semiconductors are pure. Thermal energy frees electron–hole pairs, so conductivity rises with temperature. Extrinsic semiconductors are doped with pentavalent (P, As) donors for n-type or trivalent (B, Al, In) acceptors for p-type.',
        'In n-type semiconductors electrons are the majority carriers and holes the minority carriers. In p-type, holes are the majority carriers. Both types are electrically neutral overall.',
        'Conductivity σ = e(n_e μ_e + n_h μ_h). Doping by even one part in 10⁶ raises conductivity by a large factor.',
      ],
    },
    {
      heading: 'p-n junction and diode characteristics',
      points: [
        'When a p-n junction forms, electrons diffuse from n to p and holes from p to n. They recombine near the junction and leave a depletion region with no mobile carriers and a built-in potential barrier (about 0.7 V for Si, 0.3 V for Ge).',
        'Forward bias: p side to positive terminal. The barrier lowers, the depletion layer narrows, and current flows in mA, rising sharply after the knee (cut-in) voltage.',
        'Reverse bias: p side to negative terminal. The barrier rises, the depletion layer widens, and only a tiny reverse saturation current (μA in Ge, nA in Si) flows due to minority carriers. It increases slightly with temperature and light.',
        'The diode is a unidirectional device: it conducts in forward bias only, so it acts as a one-way valve in rectifier circuits.',
        'Dynamic resistance r_d = ΔV/ΔI, found from the slope of the V–I characteristic in forward bias.',
      ],
    },
    {
      heading: 'Rectifiers and the Zener diode',
      points: [
        'Half-wave rectifier: one diode. Output is zero in one half cycle. Output frequency equals input frequency. Ripple factor 1.21, maximum efficiency 40.6%.',
        'Full-wave rectifier: two diodes with centre-tapped transformer, or four in a bridge. Both half cycles are rectified, so output frequency is twice the input frequency. Ripple factor 0.48, maximum efficiency 81.2%.',
        'A capacitor filter across the load smooths the pulsating DC: it charges at the peaks and discharges through the load between peaks, reducing the ripple. Larger C and larger load resistance give smaller ripple.',
        'Zener diode works reliably in reverse breakdown at a sharp Zener voltage V_z. In a voltage regulator, the series resistance R_s absorbs the voltage change: V_out = V_z = V_in − I R_s, with I = I_z + I_L.',
        'Ripple factor r = (RMS value of AC component of output) / (DC value of output). Filtering reduces r below the unfiltered value.',
      ],
    },
    {
      heading: 'LED, photodiode and solar cell',
      points: [
        'LED: a heavily doped p-n junction in forward bias. Electrons and holes recombine and release energy as photons. The colour depends on E_g: E = hc/λ. GaAs and GaAsP are common materials. LEDs are compact, efficient and need little power.',
        'LED in reverse bias does not glow, and photodiodes work in reverse bias. In a photodiode the reverse current rises with illumination because photon energy creates extra electron–hole pairs.',
        'Solar cell: a p-n junction (large area, thin upper layer) with no external bias. Incident light generates electron–hole pairs, the junction field separates them, and a photovoltage appears. Parameters: open-circuit voltage V_oc, short-circuit current I_sc and fill factor (the closeness of the V–I curve to a rectangle).',
        'A solar cell has no external battery. A photodiode needs reverse bias. An LED needs forward bias. Remember which condition applies to each device.',
        'Zener diode is used as a voltage regulator; LED for indicators and lighting; photodiode for light detection and optical communication; solar cell for converting sunlight to electricity.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Ripple and efficiency of a full-wave rectifier', lines: ['1. In a full-wave rectifier, both half cycles appear at the load with the same polarity, so the output frequency is 2f.', '2. Average DC current I_dc = 2I_m/π; RMS current I_rms = I_m/√2.', '3. Ripple factor r = √[(I_rms/I_dc)² − 1] = √[(π/2√2)² − 1] = 0.482.', '4. Maximum efficiency η = 0.811 (81.2%); for half-wave it is 0.406 (40.6%).'] },
    { kind: 'derivation', title: 'Zener diode as a voltage regulator', lines: ['1. The Zener diode is connected in reverse bias across the load, in series with a resistance R_s.', '2. The unregulated input V_in supplies current I = I_L + I_z through R_s.', '3. Since the Zener holds V_z almost constant, any change in V_in is absorbed by R_s: V_in − V_z = I R_s.', '4. Choose R_s so that I_z stays between the knee current and the maximum rated current when I_L varies.'] },
    { kind: 'unit', title: 'SI units and useful values', lines: ['Energy gap: silicon 1.1 eV, germanium 0.72 eV; 1 eV = 1.6 × 10⁻¹⁹ J.', 'Knee voltage: Si ≈ 0.7 V, Ge ≈ 0.3 V.', 'Dynamic resistance: ΔV/ΔI in ohm.', 'Rectifier efficiency and ripple factor: dimensionless.', 'Photodiode current: μA; solar cell voltage: 0.5–0.7 V per cell.'] },
    { kind: 'trap', title: 'Common exam traps', lines: ['Half-wave rectifier output frequency = input frequency (50 Hz → 50 Hz). Full-wave = 2f (50 Hz → 100 Hz).', 'For a Zener regulator, the diode is in reverse bias. Do not draw it forward biased.', 'Do not call the solar cell a photodiode with reverse bias. A solar cell works with no external supply (photovoltaic effect).'] },
  ],
  glossary: [
    { term: 'Depletion region', meaning: 'The region near a p-n junction that lacks mobile charge carriers because electrons and holes have recombined.' },
    { term: 'Knee voltage', meaning: 'The forward voltage at which the diode current begins to rise rapidly (about 0.7 V for silicon).' },
    { term: 'Ripple factor', meaning: 'The ratio of the RMS AC component of a rectifier output to its DC component; a measure of how smooth the output is.' },
    { term: 'Zener breakdown', meaning: 'A sharp increase in reverse current at a well-defined reverse voltage in a heavily doped p-n junction.' },
  ],
  examTraps: [
    'Doping does not make a semiconductor negatively or positively charged. It only changes which carrier type is in the majority.',
    'Reverse saturation current is carried by minority carriers and is almost independent of voltage. It depends strongly on temperature.',
    'Diode in series with an AC source blocks half the cycle. If the oscilloscope shows the DC level shifted, remember the diode drop of 0.7 V (Si).',
  ],
  lab: {
    title: 'Virtual lab: p-n junction diode characteristics and Zener voltage regulator',
    objective: 'Plot the forward and reverse V–I characteristics of a silicon diode under reverse bias and study voltage regulation with a 6.2 V Zener diode.',
    apparatus: ['Virtual circuit board with silicon diode (1N4007)', 'Zener diode (6.2 V)', 'DC power supplies (0–10 V and 0–15 V)', 'Voltmeter and milliammeter/microammeter', 'Series resistance (1 kΩ, 330 Ω)', 'Rheostat and load resistance (1 kΩ)'],
    procedure: [
      'Forward bias: connect the diode in series with a 1 kΩ resistor and a variable DC supply. Increase the voltage from 0 to 1 V in steps of 0.1 V and record the diode voltage and current.',
      'Reverse bias: reverse the diode connections and increase the voltage up to 10 V. Record the microammeter current at each step.',
      'Plot both characteristics on one graph. Find the knee voltage from the forward curve and the reverse saturation current from the flat reverse region.',
      'For the Zener regulator, connect a 6.2 V Zener in reverse bias with a 330 Ω series resistor and a load resistance of 1 kΩ. Set the input to 10 V.',
      'Vary the input between 8 V and 14 V and measure the load voltage each time. Then vary the load resistance and note how V_load stays near 6.2 V.',
    ],
    observations: [
      { label: 'Diode knee voltage (Si)', expected: 'about 0.7 V' },
      { label: 'Forward current at 0.8 V', expected: 'several mA (limited by the 1 kΩ resistor)' },
      { label: 'Reverse saturation current', expected: 'a few nA to μA at room temperature' },
      { label: 'Zener voltage with V_in = 10 V', expected: 'about 6.2 V across the load' },
      { label: 'Zener voltage with V_in raised to 14 V', expected: 'still about 6.2 V; extra voltage dropped across R_s' },
    ],
    formulas: [
      { label: 'Dynamic resistance', expr: 'r_d = ΔV_d / ΔI_d  (from the forward characteristic)' },
      { label: 'Zener regulator', expr: 'V_in − V_z = (I_z + I_L) R_s' },
      { label: 'Ripple factor', expr: 'r = I_ac(rms) / I_dc' },
      { label: 'Photon energy from LED', expr: 'λ = hc / E_g' },
    ],
    errorSources: ['Meter loading and wrong range selection', 'Diode heats up at high forward current and shifts the curve', 'Supply voltage not stable during readings', 'Reversed meter polarity gives negative readings'],
    safety: ['Do not exceed the rated forward current of the diode; always use the series resistor.', 'Check polarity before switching on; reverse supply can damage the electrolytic capacitor if used.', 'Keep the supply voltage within the rated range and switch off between steps.'],
    viva: [
      { q: 'Why is the reverse current of a silicon diode much smaller than that of a germanium diode?', a: 'Silicon has a larger energy gap, so fewer electron–hole pairs are generated thermally at room temperature. The minority carrier concentration is much lower, so the reverse saturation current is smaller.' },
      { q: 'Why is the Zener diode connected in reverse bias in a voltage regulator?', a: 'The Zener breakdown is sharp and occurs at a fixed reverse voltage V_z. In reverse bias, the voltage across the diode stays nearly constant while the current through it changes, so it regulates the load voltage.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'phy9-m1', topic: 'Semiconductors', question: 'Doping silicon with phosphorus produces:', options: ['p-type semiconductor', 'n-type semiconductor', 'An insulator', 'An intrinsic semiconductor'], answer: 1, explanation: 'Phosphorus is pentavalent. Four electrons form bonds with silicon; the fifth is free for conduction, so electrons are the majority carriers: n-type.' },
      { id: 'phy9-m2', topic: 'Rectifiers', question: 'The output frequency of a full-wave rectifier fed with 50 Hz AC is:', options: ['25 Hz', '50 Hz', '100 Hz', '150 Hz'], answer: 2, explanation: 'Both half cycles are rectified, so one output pulse appears per half cycle. The output frequency is 2 × 50 = 100 Hz.' },
      { id: 'phy9-m3', topic: 'Zener diode', question: 'A Zener diode used as a voltage regulator is always connected in:', options: ['Forward bias', 'Reverse bias beyond breakdown', 'Series with the load only', 'With no resistor'], answer: 1, explanation: 'The Zener works in reverse breakdown, where its voltage stays almost constant at V_z even when the current changes.' },
      { id: 'phy9-m4', topic: 'Solar cell', question: 'A solar cell differs from a photodiode because a solar cell:', options: ['Needs a reverse bias supply', 'Works with no external supply and generates voltage from light', 'Works only in forward bias', 'Converts heat directly into electricity'], answer: 1, explanation: 'A solar cell is a large-area p-n junction that works in the photovoltaic mode with no external bias. The junction field separates light-generated carriers and gives a voltage.' },
    ],
    drills: [
      { id: 'phy9-d1', topic: 'Rectifier numerical', kind: 'numerical', question: 'In a full-wave rectifier the peak load current is 10 mA. Find the RMS and average (DC) currents.', answer: 'I_rms = 7.07 mA; I_dc = 6.37 mA', working: 'I_rms = I_m/√2 = 10/1.414 = 7.07 mA. I_dc = 2I_m/π = 20/3.142 = 6.37 mA. Check ripple factor r = √[(7.07/6.37)² − 1] = 0.48.' },
      { id: 'phy9-d2', topic: 'Zener regulator numerical', kind: 'numerical', question: 'A 6.0 V Zener diode with a 120 Ω series resistor supplies a 400 Ω load from a 12 V input. Find the Zener current.', answer: 'about 35 mA', working: 'Load current I_L = V_z/R_L = 6.0/400 = 15 mA. Current through R_s: I = (V_in − V_z)/R_s = (12 − 6)/120 = 50 mA. Zener current I_z = I − I_L = 50 − 15 = 35 mA.' },
      { id: 'phy9-d3', topic: 'LED reasoning', kind: 'short', question: 'Why does an LED made of GaAs (E_g ≈ 1.4 eV) emit in the infrared?', answer: 'When an electron recombines across the gap, it emits a photon of energy about E_g = 1.4 eV. λ = hc/E_g = 1240/1.4 ≈ 886 nm, which lies in the near infrared. To get visible light, E_g must be about 1.8–3.1 eV.' },
    ],
  },
  video: {
    hook: 'A tiny slice of silicon blocks current one way and passes it the other. That one-way valve turns AC into the DC that charges your phone.',
    points: ['Semiconductors and doping', 'p-n junction and diode V–I curve', 'Half-wave and full-wave rectifiers', 'Zener regulator, LED and solar cell'],
  },
};
