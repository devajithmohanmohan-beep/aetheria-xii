import type { HubChapter } from '../types';

export const PHY_7: HubChapter = {
  id: 'phy-7',
  subject: 'physics',
  order: 7,
  branch: 'Modern Physics',
  title: 'Dual Nature of Radiation & Matter',
  tagline: 'Photoelectric effect, Einstein’s equation, photons, de Broglie waves and the uncertainty principle.',
  notes: [
    {
      heading: 'The photoelectric effect and its laws',
      points: [
        'The photoelectric effect is the emission of electrons from a metal surface when light of a suitable frequency falls on it. Hertz discovered it; Lenard studied it.',
        'Threshold frequency ν₀: below ν₀ no electrons are emitted, however intense the light. Above ν₀, emission starts at once (within about 10⁻⁹ s).',
        'The photoelectric current (number of electrons per second) is directly proportional to the intensity of incident light, for a fixed frequency above ν₀.',
        'The maximum kinetic energy of photoelectrons increases with the frequency of light and does not depend on intensity. Each metal has its own work function φ₀ = hν₀.',
        'Wave theory fails to explain the threshold frequency and instantaneous emission. Einstein explained both with light quanta (photons) of energy hν.',
      ],
    },
    {
      heading: 'Einstein’s photoelectric equation and stopping potential',
      points: [
        'Einstein’s equation: hν = φ₀ + K_max, where φ₀ = hν₀ is the work function of the metal. K_max = h(ν − ν₀) = ½mv_max².',
        'Stopping potential V₀ is the negative anode potential at which the photocurrent becomes zero: eV₀ = K_max = hν − φ₀.',
        'A graph of stopping potential V₀ against frequency ν is a straight line with slope h/e and intercept −φ₀/e on the V₀ axis. The slope is the same for all metals.',
        'h = 6.63 × 10⁻³⁴ J s; 1 eV = 1.6 × 10⁻¹⁹ J. Work functions of typical metals: caesium 2.14 eV, sodium 2.3 eV, zinc 4.3 eV.',
        'The photon model: a photon has energy E = hν = hc/λ and momentum p = h/λ. Photon flux per second gives intensity; increasing intensity means more photons, not more energy per photon.',
      ],
    },
    {
      heading: 'Matter waves and the de Broglie relation',
      points: [
        'de Broglie proposed that every moving particle has an associated wave with wavelength λ = h/p = h/(mv). This is the dual nature of matter.',
        'For an electron accelerated through a potential difference V: λ = h/√(2meV) ≈ 12.27/√V Å (or 1.227/√V nm). At V = 100 V, λ ≈ 1.23 Å, which is comparable to atomic spacing.',
        'The Davisson–Germer experiment showed diffraction of electrons from a nickel crystal, confirming de Broglie waves. Electron microscopes use this short wavelength to resolve very small objects.',
        'For a macroscopic body the de Broglie wavelength is far too small to detect, which is why we do not see wave behaviour in daily life.',
        'Heisenberg’s uncertainty principle: Δx · Δp ≥ ħ/2 (conceptually ħ/4π). It is a consequence of the wave nature of matter and rules out exact simultaneous position and momentum.',
        'Interference and diffraction of electrons, and the photoelectric effect, together show that light and matter behave as both waves and particles depending on the experiment.',
      ],
    },
    {
      heading: 'Applications and numerical patterns',
      points: [
        'Photocells use the photoelectric effect in automatic street lights, burglar alarms, smoke detectors and television camera tubes.',
        'Solar cells use the photovoltaic effect in a p-n junction, not the photoelectric effect of a metal surface. Do not mix the two.',
        'Typical numerical patterns: find K_max from hν and φ₀; find stopping potential V₀ = K_max/e; find threshold wavelength λ₀ = hc/φ₀; find the de Broglie wavelength of an electron accelerated through V volts.',
        'Convert eV to joule before substituting into equations, and give answers in eV when the data are given in eV. Keep h and c units consistent: hc ≈ 1240 eV nm is a useful shortcut.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Photoelectric equation from energy conservation', lines: ['1. One photon carries energy hν and gives all of it to one electron.', '2. Part of the energy is used to escape from the metal surface: work function φ₀ = hν₀.', '3. The rest appears as maximum kinetic energy: K_max = hν − φ₀.', 'Result: hν = φ₀ + K_max; stopping potential eV₀ = K_max = h(ν − ν₀).'] },
    { kind: 'unit', title: 'SI units and useful values', lines: ['Planck constant h = 6.63 × 10⁻³⁴ J s.', 'Photon energy in eV: E(eV) = 1240 / λ(nm).', 'Electron volt: 1 eV = 1.6 × 10⁻¹⁹ J.', 'de Broglie wavelength: λ = h/√(2meV) = 12.27/√V Å for an electron.', 'Matter-wave relation: λ(nm) = 1.227 / √V for an electron.'] },
    { kind: 'trap', title: 'Common exam traps', lines: ['Intensity controls the number of photoelectrons (current), not their maximum kinetic energy.', 'For emission to occur, the frequency must be above ν₀. Intensity alone can never cause emission below ν₀.', 'Threshold wavelength λ₀ = hc/φ₀; longer wavelength gives lower photon energy. Convert φ₀ from eV to joule before using hc/φ₀.'] },
  ],
  glossary: [
    { term: 'Work function', meaning: 'The minimum energy needed to remove an electron from the surface of a metal; φ₀ = hν₀.' },
    { term: 'Stopping potential', meaning: 'The negative potential applied to the collector that just stops the fastest photoelectrons; eV₀ = K_max.' },
    { term: 'Photon', meaning: 'A quantum of electromagnetic radiation with energy hν and momentum h/λ; it has zero rest mass.' },
    { term: 'de Broglie wavelength', meaning: 'The wavelength associated with a moving particle, λ = h/p.' },
  ],
  examTraps: [
    'Kinetic energy depends on frequency, and current depends on intensity. Do not swap these two statements in a reasoning question.',
    'The slope of the V₀ versus ν graph is h/e, the same for all metals. The intercept on the ν axis gives ν₀, which is different for each metal.',
    'For a given light source, doubling intensity doubles the photon flux. If the frequency is below threshold, doubling intensity still gives zero photocurrent.',
  ],
  lab: {
    title: 'Virtual lab: photoelectric effect — stopping potential and Planck’s constant',
    objective: 'Measure the stopping potential for different wavelengths of light and use the graph of V₀ against frequency to find h/e and the work function.',
    apparatus: ['Photocell with a potassium or caesium cathode', 'Monochromator or LED light sources (violet 405 nm, blue 436 nm, green 546 nm, yellow 578 nm)', 'Variable DC supply (0–5 V) and microammeter', 'Voltmeter and reversing switch', 'Dark box with a shutter'],
    procedure: [
      'Place the photocell in the dark box and shine light of wavelength 436 nm on the cathode with the shutter open.',
      'Apply a small positive anode voltage and record the photocurrent. Increase the light intensity and note that the current rises in proportion.',
      'Reverse the polarity and increase the negative anode voltage until the microammeter reads zero. This is the stopping potential V₀.',
      'Repeat for 405 nm, 546 nm and 578 nm at the same slit width.',
      'Convert each wavelength to frequency (ν = c/λ), plot V₀ against ν and find the slope h/e.',
    ],
    observations: [
      { label: 'λ = 405 nm (violet), V₀', expected: 'about 1.05 V' },
      { label: 'λ = 436 nm (blue), V₀', expected: 'about 0.85 V' },
      { label: 'λ = 546 nm (green), V₀', expected: 'about 0.45 V' },
      { label: 'λ = 578 nm (yellow), V₀', expected: 'about 0.33 V' },
      { label: 'Slope of V₀ vs ν graph', expected: 'h/e ≈ 4.14 × 10⁻¹⁵ V s' },
      { label: 'Intensity doubled at fixed λ', expected: 'Photocurrent doubles; V₀ stays the same' },
    ],
    formulas: [
      { label: 'Einstein equation', expr: 'hν = φ₀ + eV₀' },
      { label: 'Straight-line form', expr: 'V₀ = (h/e)ν − φ₀/e' },
      { label: 'Threshold wavelength', expr: 'λ₀ = hc / φ₀' },
      { label: 'de Broglie wavelength', expr: 'λ = h / √(2meV)' },
    ],
    errorSources: ['Contact potential difference between anode and cathode (about 0.1–0.5 V)', 'Dark current from thermionic emission or leakage', 'Photocurrent from stray light reflected inside the box', 'The cathode surface gets contaminated, changing the work function'],
    safety: ['Do not look directly at the UV or violet LED sources.', 'Keep the voltage supply low and check polarity before switching on.', 'Handle the photocell carefully; the cathode window is fragile.'],
    viva: [
      { q: 'Why is there a minimum frequency below which no electrons are emitted?', a: 'One photon gives all its energy to one electron. If hν is less than the work function φ₀, the electron cannot escape from the metal, however many photons arrive.' },
      { q: 'Why does the photocurrent increase with intensity but the stopping potential does not?', a: 'Higher intensity means more photons per second, so more electrons are ejected (current rises). The energy of each photon, hν, is unchanged, so the maximum kinetic energy and stopping potential stay the same.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'phy7-m1', topic: 'Photoelectric laws', question: 'When the intensity of light above threshold is doubled at fixed frequency, the photoelectric current:', options: ['Stays the same', 'Doubles and K_max doubles', 'Doubles but K_max stays the same', 'Halves'], answer: 2, explanation: 'Intensity ∝ number of photons per second, so the number of photoelectrons and the current double. K_max depends only on frequency, so it stays the same.' },
      { id: 'phy7-m2', topic: 'Threshold frequency', question: 'A metal has work function 2.0 eV. The threshold wavelength for photoemission is closest to:', options: ['1240 nm', '620 nm', '310 nm', '124 nm'], answer: 1, explanation: 'λ₀ = hc/φ₀ = 1240 eV nm / 2.0 eV = 620 nm.' },
      { id: 'phy7-m3', topic: 'de Broglie wavelength', question: 'An electron and a proton have the same kinetic energy. The de Broglie wavelength is longer for:', options: ['The proton', 'The electron', 'Both are equal', 'Cannot be found'], answer: 1, explanation: 'λ = h/p and p = √(2mK). For the same K, the lighter electron has the smaller momentum, so it has the longer wavelength.' },
      { id: 'phy7-m4', topic: 'V₀ versus ν graph', question: 'In a graph of stopping potential V₀ against frequency ν, the slope is:', options: ['h', 'h/e', 'e/h', 'φ₀/e'], answer: 1, explanation: 'eV₀ = hν − φ₀, so V₀ = (h/e)ν − φ₀/e. The slope is h/e and the same for every metal.' },
    ],
    drills: [
      { id: 'phy7-d1', topic: 'Photoelectric numerical', kind: 'numerical', question: 'Light of wavelength 400 nm falls on a metal of work function 2.0 eV. Find the maximum kinetic energy of the photoelectrons in eV.', answer: 'about 1.1 eV', working: 'Photon energy E = 1240/400 = 3.10 eV. K_max = E − φ₀ = 3.10 − 2.00 = 1.10 eV.' },
      { id: 'phy7-d2', topic: 'de Broglie numerical', kind: 'numerical', question: 'Find the de Broglie wavelength of an electron accelerated through 100 V. (h = 6.63 × 10⁻³⁴ J s, m = 9.1 × 10⁻³¹ kg, e = 1.6 × 10⁻¹⁹ C)', answer: 'about 1.23 × 10⁻¹⁰ m (1.23 Å)', working: 'λ = h/√(2meV) = 6.63×10⁻³⁴ / √(2 × 9.1×10⁻³¹ × 1.6×10⁻¹⁹ × 100) = 6.63×10⁻³⁴ / √(2.912×10⁻⁴⁷) = 6.63×10⁻³⁴ / 5.396×10⁻²⁴ = 1.23×10⁻¹⁰ m.' },
      { id: 'phy7-d3', topic: 'Reasoning', kind: 'short', question: 'Why does wave theory fail to explain the threshold frequency?', answer: 'Wave theory says energy is spread over the wavefront and an electron absorbs it gradually. With enough intensity, any frequency should then eject electrons after some time. Experiments show no emission at all below ν₀ and emission at once above it, which only the photon picture explains.' },
    ],
  },
  video: {
    hook: 'Shine red light on a metal: nothing. Shine a faint violet light: electrons jump out at once. One photon, one electron.',
    points: ['Photoelectric laws and Einstein’s equation', 'Stopping potential and graphs', 'de Broglie waves', 'Numericals in eV and nm'],
  },
};
