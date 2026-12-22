import type { HubChapter } from '../types';

export const PHY_5: HubChapter = {
  id: 'phy-5',
  subject: 'physics',
  order: 5,
  branch: 'Electromagnetism',
  title: 'Electromagnetic Waves',
  tagline: 'Displacement current, Maxwell’s equations, wave properties, energy and the EM spectrum.',
  notes: [
    {
      heading: 'Displacement current and Maxwell’s equations',
      points: [
        'A charging capacitor shows a magnetic field between its plates even though no charge flows there. Maxwell explained it by a displacement current I_d = ε₀ dΦ_E/dt, where Φ_E is the electric flux.',
        'Ampere–Maxwell law: ∮B·dl = μ₀(I + ε₀ dΦ_E/dt). The displacement current makes the current continuous between the plates and completes the symmetry of electromagnetism.',
        'Maxwell’s four equations (in words): (1) electric flux through a closed surface = q/ε₀; (2) magnetic flux through a closed surface = 0; (3) ∮E·dl = −dΦ_B/dt (Faraday); (4) ∮B·dl = μ₀I + μ₀ε₀ dΦ_E/dt (Ampere–Maxwell).',
        'These equations predict that a changing electric field produces a magnetic field and a changing magnetic field produces an electric field. Together they sustain a self-propagating electromagnetic wave.',
      ],
    },
    {
      heading: 'Properties of electromagnetic waves',
      points: [
        'EM waves are transverse: E, B and the direction of propagation are mutually perpendicular. The wave travels along E × B.',
        'In a plane EM wave, E and B oscillate in phase: E = E₀ sin(kx − ωt) and B = B₀ sin(kx − ωt). Their amplitudes are related by E₀/B₀ = c.',
        'Speed in vacuum c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹. In a medium of refractive index n, v = c/n = 1/√(με), and n = √(ε_r μ_r).',
        'EM waves carry energy and momentum. They need no medium, exert radiation pressure, and show reflection, refraction, interference, diffraction and polarisation.',
        'The intensity of a plane wave is I = ½ε₀E₀²c = ½(E₀B₀/μ₀). For a point source radiating power P, I = P/(4πr²); the amplitude falls as 1/r and the intensity as 1/r².',
      ],
    },
    {
      heading: 'Electromagnetic spectrum and uses',
      points: [
        'Increasing frequency and decreasing wavelength: radio waves → microwaves → infrared → visible → ultraviolet → X-rays → gamma rays. All travel at c in vacuum.',
        'Radio waves (about 500 kHz to 1000 MHz) are produced by accelerated charges in antennas and used in radio and TV communication. Microwaves (GHz) are produced by special electronic devices such as klystrons and magnetrons; they are used in radar, microwave ovens and mobile phones.',
        'Infrared (IR) is produced by hot bodies and molecular vibrations. It is used in remote controls, thermal imaging and night vision, and greenhouse gases absorb it to warm the Earth.',
        'Visible light (about 400 nm to 700 nm) is detected by the eye. Ultraviolet (UV) is produced by special lamps and the Sun; it is used in water purification and LASIK surgery but causes sunburn and skin cancer, and is absorbed by the ozone layer.',
        'X-rays are produced when fast electrons strike a metal target. They are used in medical imaging, cancer therapy and crystal structure studies. Gamma rays come from radioactive nuclei and are used in cancer therapy and food irradiation; they are the most penetrating and most damaging.',
      ],
    },
    {
      heading: 'Energy, momentum and radiation pressure',
      points: [
        'Average energy density of an EM wave: u = ½ε₀E₀²? For the total field, the average electric and magnetic energy densities are equal, each ¼ε₀E₀², so total average u = ½ε₀E₀² = ½B₀²/μ₀.',
        'Intensity I = u_avg × c = ½ε₀E₀²c, unit W m⁻². In a laser beam the intensity can be very high because the energy is concentrated in a small area.',
        'Momentum carried per unit energy is p/E = 1/c. When radiation is fully absorbed by a surface, radiation pressure = I/c; when fully reflected, it is 2I/c.',
        'EM waves obey wave properties such as Doppler shift and polarisation. Light pressure is tiny in daily life but matters for comet tails, solar sails and laser cooling of atoms.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Speed of light from Maxwell’s equations', lines: ['1. For a plane EM wave in vacuum: ∂²E/∂x² = μ₀ε₀ ∂²E/∂t².', '2. Compare with the wave equation ∂²y/∂x² = (1/v²) ∂²y/∂t².', '3. So 1/v² = μ₀ε₀, which gives v = 1/√(μ₀ε₀).', '4. Substitute μ₀ = 4π×10⁻⁷ T m A⁻¹ and ε₀ = 8.854×10⁻¹² F m⁻¹: v = 2.998×10⁸ m s⁻¹ ≈ 3×10⁸ m s⁻¹ = c.'] },
    { kind: 'unit', title: 'SI units and dimensions', lines: ['Electric field E: V m⁻¹ = N C⁻¹.', 'Magnetic field B: tesla (T).', 'Speed c: m s⁻¹; 1/√(μ₀ε₀) has the same unit.', 'Intensity: W m⁻²; radiation pressure: N m⁻² = Pa.', 'Photon energy: E = hν = hc/λ; h = 6.63×10⁻³⁴ J s.'] },
    { kind: 'trap', title: 'Common exam traps', lines: ['E and B are in phase in a plane EM wave. Some students think they are 90° out of phase; they are perpendicular in direction, not in phase.', 'In a plane EM wave, E/B = c, so B is tiny compared with E numerically (B = E/3×10⁸ T if E is in V m⁻¹).', 'All EM waves travel at the same speed c in vacuum regardless of frequency. In a medium, speed depends on n.', 'For propagation direction, use E × B, not B × E.'] },
  ],
  glossary: [
    { term: 'Displacement current', meaning: 'A current-like term ε₀ dΦ_E/dt that arises from a changing electric field and produces a magnetic field.' },
    { term: 'Poynting vector', meaning: 'The vector S = (E × B)/μ₀ that gives the direction of energy flow and the intensity of an EM wave.' },
    { term: 'Radiation pressure', meaning: 'Pressure exerted by EM radiation on a surface, equal to I/c for complete absorption and 2I/c for complete reflection.' },
    { term: 'Ozone layer', meaning: 'The Stratospheric ozone layer that absorbs harmful UV radiation from the Sun.' },
  ],
  examTraps: [
    'EM waves are transverse, not longitudinal. Sound is longitudinal; light is transverse.',
    'The speed of light in glass is c/n, not c. Wavelength in glass is λ/n; frequency does not change when light enters a medium.',
    'For a point source, intensity varies as 1/r², but the electric field amplitude varies as 1/r. Do not mix the two.',
  ],
  lab: {
    title: 'Virtual lab: reflection, transmission and polarisation of microwaves',
    objective: 'Show that microwaves are EM waves: they reflect from metal, pass through card, and are blocked by a metal grid at the correct orientation.',
    apparatus: ['Microwave transmitter (about 3 cm wavelength, 10 GHz)', 'Microwave receiver with meter', 'Metal reflecting plate', 'Metal grid (parallel rods with spacing about 1 cm)', 'Cardboard sheet and a glass slab', 'Rotating stand / protractor', 'Metre rule'],
    procedure: [
      'Place the transmitter and receiver about 40 cm apart, facing each other. Record the receiver reading with nothing in between.',
      'Place a metal sheet between them. Note the reading: it drops to almost zero, which shows reflection.',
      'Replace the metal sheet with a card and then a glass slab. Note that microwaves pass through both with little change.',
      'Place the metal grid between them with its rods vertical. Note that the signal passes. Rotate the grid by 90° about the beam axis and note the reading falls to nearly zero.',
      'Rotate the receiver about the beam axis with no grid and record the reading; it stays constant for a linearly polarised wave but falls to zero at 90° if a polariser grid is used.',
    ],
    observations: [
      { label: 'No obstacle between transmitter and receiver', expected: 'Strong reading (reference)' },
      { label: 'Metal plate in the path', expected: 'Reading almost zero (microwaves reflect)' },
      { label: 'Cardboard or glass in the path', expected: 'Reading nearly unchanged (microwaves pass through)' },
      { label: 'Metal grid, rods vertical', expected: 'Signal passes through' },
      { label: 'Metal grid, rods horizontal', expected: 'Signal almost blocked; proves transverse polarisation' },
    ],
    formulas: [
      { label: 'Wave relation', expr: 'c = fλ  →  f = c/λ = (3×10⁸)/(0.03) = 10¹⁰ Hz = 10 GHz' },
      { label: 'Wave speed in medium', expr: 'v = c/n' },
      { label: 'Energy of a photon', expr: 'E = hν = hc/λ' },
    ],
    errorSources: ['Stray reflections from metal benches or apparatus', 'Receiver not aligned with the transmitter', 'Grid spacing too large or too small compared with the wavelength', 'Battery of the transmitter running low'],
    safety: ['Microwave power is low, but do not stand directly in the beam for long periods.', 'Keep the transmitter away from heart pacemakers and mobile phones.', 'Handle glass slabs carefully to avoid breakage.'],
    viva: [
      { q: 'Why does the grid block the signal in one orientation only?', a: 'Microwaves are linearly polarised, with the electric field along one direction. When the rods are parallel to the electric field, electrons in the metal rods are driven along them and the wave is reflected. When the rods are perpendicular, the electrons cannot move along the field, so the wave passes.' },
      { q: 'How does this experiment prove that microwaves are EM waves?', a: 'They show reflection, transmission, polarisation and a speed of 3×10⁸ m s⁻¹, all properties of transverse electromagnetic waves.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'phy5-m1', topic: 'Direction of EM wave', question: 'A plane EM wave travels along +z. If E is along +x, then B is along:', options: ['+x', '−x', '+y', '−y'], answer: 2, explanation: 'Propagation is along E × B. With E along i and B along j, i × j = k (+z). So B is along +y.' },
      { id: 'phy5-m2', topic: 'Speed of EM waves', question: 'In vacuum, the speed of an EM wave depends on:', options: ['Its frequency', 'Its wavelength', 'Its amplitude', 'Neither frequency, wavelength nor amplitude'], answer: 3, explanation: 'All EM waves travel at c = 1/√(μ₀ε₀) in vacuum. Frequency and wavelength are linked by c = fλ, but the speed is constant.' },
      { id: 'phy5-m3', topic: 'EM spectrum', question: 'Which EM radiation is used in remote controls and night-vision goggles?', options: ['Microwaves', 'Infrared', 'Ultraviolet', 'X-rays'], answer: 1, explanation: 'Infrared is emitted by hot objects and is used in remote controls and thermal imaging. It is felt as heat.' },
      { id: 'phy5-m4', topic: 'Energy and intensity', question: 'For a point source radiating power P, the intensity at distance r is proportional to:', options: ['r²', '1/r', '1/r²', '1/r³'], answer: 2, explanation: 'Energy spreads over a sphere of area 4πr², so I = P/(4πr²). Intensity obeys an inverse-square law.' },
    ],
    drills: [
      { id: 'phy5-d1', topic: 'Photon energy numerical', kind: 'numerical', question: 'Find the energy of a photon of wavelength 600 nm. (h = 6.63 × 10⁻³⁴ J s, c = 3 × 10⁸ m s⁻¹)', answer: '3.3 × 10⁻¹⁹ J (about 2.1 eV)', working: 'E = hc/λ = (6.63×10⁻³⁴ × 3×10⁸)/(600×10⁻⁹) = 1.989×10⁻²⁵ / 6×10⁻⁷ = 3.315×10⁻¹⁹ J. In eV: 3.315×10⁻¹⁹ / 1.6×10⁻¹⁹ ≈ 2.07 eV.' },
      { id: 'phy5-d2', topic: 'Displacement current numerical', kind: 'numerical', question: 'The electric flux through a capacitor changes at 2.0 × 10¹¹ N m² C⁻¹ s⁻¹. Find the displacement current. (ε₀ = 8.854 × 10⁻¹² F m⁻¹)', answer: 'about 1.77 A', working: 'I_d = ε₀ dΦ_E/dt = 8.854×10⁻¹² × 2.0×10¹¹ = 1.77 A.' },
      { id: 'phy5-d3', topic: 'Radiation reasoning', kind: 'short', question: 'A radio wave and green light have the same amplitude in vacuum. Which carries more energy per photon? Which has the longer wavelength?', answer: 'Green light has a much higher frequency, so its photon carries more energy (E = hν). The radio wave has the much longer wavelength (λ = c/f) and lower photon energy.' },
    ],
  },
  video: {
    lessonId: 'vid-phy-1',
    hook: 'Light from the Sun crosses 150 million kilometres of empty space. No medium is needed, because the wave is made of electric and magnetic fields.',
    points: ['Displacement current and Maxwell’s equations', 'E ⊥ B ⊥ propagation', 'c = 1/√(μ₀ε₀) and the EM spectrum', 'Intensity and radiation pressure'],
  },
};
