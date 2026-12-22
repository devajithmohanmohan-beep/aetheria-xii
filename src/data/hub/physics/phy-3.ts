import type { HubChapter } from '../types';

export const PHY_3: HubChapter = {
  id: 'phy-3',
  subject: 'physics',
  order: 3,
  branch: 'Mechanics & Fields',
  title: 'Magnetic Effects of Current & Magnetism',
  tagline: 'Biot–Savart law, Ampere’s law, moving charges, galvanometer, matter magnetism and hysteresis.',
  notes: [
    {
      heading: 'Magnetic field due to currents',
      points: [
        'Biot–Savart law: dB = (μ₀ / 4π) × I dl sin θ / r². μ₀ = 4π × 10⁻⁷ T m A⁻¹. The direction is given by the right-hand rule.',
        'Long straight wire: B = μ₀I / (2πr). The field lines are concentric circles around the wire.',
        'Circular loop of N turns at the centre: B = μ₀NI / (2R); on the axis at distance x: B = μ₀NIR² / [2(R² + x²)^(3/2)].',
        'Solenoid: B = μ₀nI inside, independent of position; near the end B = μ₀nI/2. Toroid: B = μ₀NI / (2πr) inside the core.',
        'Ampere’s circuital law: ∮B·dl = μ₀I_enclosed. It is used to find the field of symmetric current distributions.',
      ],
    },
    {
      heading: 'Force on moving charges and currents',
      points: [
        'Lorentz force on a charge: F = q(v × B), magnitude F = qvB sin θ. It is always perpendicular to velocity, so it does no work and the speed stays constant.',
        'Circular path in a uniform perpendicular field: qvB = mv²/r → r = mv / (qB). Period T = 2πm / (qB), independent of speed. Cyclotron frequency f = qB / (2πm).',
        'If v has a component parallel to B, the charge moves in a helix. If v is parallel to B, the force is zero and the path is straight.',
        'Force on a current-carrying wire: F = BIL sin θ (vector form I(L × B)). Two parallel wires: F/L = μ₀I₁I₂ / (2πd), attractive when currents are parallel, repulsive when anti-parallel. This defines the ampere.',
        'Torque on a current loop: τ = NIAB sin θ = mB sin θ, where magnetic moment m = NIA. The torque is maximum when the coil plane is parallel to B.',
      ],
    },
    {
      heading: 'Moving coil galvanometer and its conversions',
      points: [
        'A moving coil galvanometer has current sensitivity I_s = NAB/k and voltage sensitivity V_s = NAB/(kR). A radial field and a soft-iron core make the field uniform and torque independent of coil position.',
        'Shunt S for an ammeter: S = I_g G / (I − I_g). The shunt is a low resistance in parallel and carries most of the current.',
        'Series resistance R for a voltmeter: R = V / I_g − G. The high series resistance limits the current and allows a larger voltage to be measured.',
        'An ideal ammeter has zero resistance; an ideal voltmeter has infinite resistance. A real ammeter is connected in series, and a real voltmeter in parallel.',
      ],
    },
    {
      heading: 'Magnetism of matter and hysteresis',
      points: [
        'Magnetic dipole moment of a bar magnet m = m_p × 2l, unit A m². Axial field of a short magnet = μ₀(2m) / (4πr³); equatorial field = μ₀m / (4πr³).',
        'Gauss’s law for magnetism: ∮B·dA = 0. There are no magnetic monopoles; field lines are closed loops.',
        'Diamagnetic (χ small negative), paramagnetic (χ small positive, falls as 1/T by Curie’s law) and ferromagnetic (χ large positive, domains align) materials are classified by susceptibility χ = M/H.',
        'Ferromagnetic materials show hysteresis. Retentivity is the residual B when H = 0; coercivity is the reverse H needed to make B = 0. Soft iron (narrow loop) is used for electromagnets and transformers; steel (wide loop) for permanent magnets.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'B at the centre of a circular loop (Biot–Savart law)', lines: ['1. Take an element dl at the centre angle: every element is perpendicular to the radius, so sin θ = 1.', '2. dB = (μ₀/4π) × I dl / R².', '3. Integrate around the loop: ∫dl = 2πR, so B = (μ₀/4π) × I(2πR)/R².', 'Result: B = μ₀I / (2R). For N turns, B = μ₀NI / (2R).'] },
    { kind: 'derivation', title: 'Force between two parallel current-carrying wires', lines: ['1. Wire 1 creates a field at wire 2: B₁ = μ₀I₁ / (2πd).', '2. Force on length L of wire 2: F = B₁ I₂ L.', '3. F/L = μ₀I₁I₂ / (2πd). Same-direction currents attract; opposite directions repel.'] },
    { kind: 'unit', title: 'SI units and dimensions', lines: ['Magnetic field B: tesla (T) = N A⁻¹ m⁻¹ = Wb m⁻²; dimension [M T⁻² A⁻¹].', 'Magnetic flux: weber (Wb) = T m²; dimension [M L² T⁻² A⁻¹].', 'μ₀: 4π × 10⁻⁷ T m A⁻¹.', 'Magnetic moment: A m² (or J T⁻¹).'] },
    { kind: 'trap', title: 'Common exam traps', lines: ['The magnetic force does no work. A charged particle in a magnetic field keeps constant kinetic energy.', 'For a charge with v parallel to B, the force is zero; the path is a straight line, not a helix.', 'The torque on a current loop depends on the angle between the normal to the loop and B, not the angle with the plane.'] },
  ],
  glossary: [
    { term: 'Ampere', meaning: 'The current that, in two long parallel wires 1 m apart, produces a force of 2 × 10⁻⁷ N per metre of length.' },
    { term: 'Hysteresis', meaning: 'The lag of magnetic induction B behind the magnetising field H when a ferromagnetic material is magnetised and demagnetised.' },
    { term: 'Susceptibility', meaning: 'The ratio χ = M/H, which measures how strongly a material is magnetised by a field.' },
    { term: 'Cyclotron', meaning: 'A particle accelerator that uses a perpendicular magnetic field to bend charged particles into circular paths and an alternating voltage to accelerate them.' },
  ],
  examTraps: [
    'Use r = mv/(qB) only when v is perpendicular to B. If v is along B, the radius is not defined and the force is zero.',
    'For an ammeter, the shunt goes in parallel and is small. For a voltmeter, the series resistance is large. Do not swap the formulas.',
    'B = μ₀nI uses n = turns per metre. If N turns are wound over length L, use n = N/L.',
  ],
  lab: {
    title: 'Virtual lab: conversion of a galvanometer into an ammeter and a voltmeter',
    objective: 'Find the resistance of a galvanometer, then calculate and verify the shunt for a 0–3 A ammeter and the series resistance for a 0–3 V voltmeter.',
    apparatus: ['Moving coil galvanometer (30 divisions, full scale 30 mA, G ≈ 10 Ω)', 'Resistance box and high resistance box', 'DC cell (2 V) and rheostat', 'Ammeter and voltmeter for checking', 'Connecting wires and keys'],
    procedure: [
      'Connect the galvanometer in series with a high resistance box and a 2 V cell. Adjust the resistance until the galvanometer shows full-scale deflection (30 divisions).',
      'Record the current I_g at full scale. Calculate G by the half-deflection method? Use the given G or find it from the voltage drop: G ≈ V/I_g with a known series resistance.',
      'For an ammeter of range I = 3 A, compute the shunt S = I_g G / (I − I_g) and set the resistance box to S in parallel with the galvanometer.',
      'Pass a known current from a standard ammeter through the converted meter and verify the deflection.',
      'For a voltmeter of range V = 3 V, compute R = V/I_g − G. Connect R in series with the galvanometer and check the reading against a standard voltmeter.',
    ],
    observations: [
      { label: 'Galvanometer full-scale current I_g', expected: '30 mA = 0.030 A' },
      { label: 'Galvanometer resistance G', expected: 'about 10 Ω' },
      { label: 'Shunt for 0–3 A ammeter', expected: 'S = 0.030 × 10 / (3 − 0.030) = 0.101 Ω' },
      { label: 'Series resistance for 0–3 V voltmeter', expected: 'R = 3/0.030 − 10 = 90 Ω' },
      { label: 'Converted ammeter reading vs standard', expected: 'Nearly equal; converted reading slightly below at full scale' },
    ],
    formulas: [
      { label: 'Shunt', expr: 'S = I_g G / (I − I_g)  (parallel, low resistance)' },
      { label: 'Series resistance', expr: 'R = V / I_g − G  (series, high resistance)' },
      { label: 'Galvanometer sensitivity', expr: 'I_s = NAB/k,  V_s = NAB/(kR)' },
    ],
    errorSources: ['Resistance box contacts add a small series resistance', 'Galvanometer not exactly at full scale before computing S', 'Heating shifts the coil resistance', 'Zero error of the galvanometer not adjusted'],
    safety: ['Keep currents below 3 A to avoid heating the shunt and coil.', 'Switch off the circuit while changing resistance box plugs.', 'Do not connect the ammeter across the cell directly.'],
    viva: [
      { q: 'Why is a shunt made of low resistance?', a: 'The shunt must carry almost the entire current I − I_g while passing only a small current through the galvanometer. A low resistance in parallel achieves this and keeps the total meter resistance low.' },
      { q: 'Why is a high resistance connected in series to make a voltmeter?', a: 'The high resistance limits the current through the galvanometer to I_g even when the full voltage V is applied. It also makes the meter draw very little current from the circuit.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'phy3-m1', topic: 'Moving charge in a field', question: 'A proton enters a uniform magnetic field with its velocity parallel to B. Its path is:', options: ['A circle', 'A helix', 'A straight line', 'A parabola'], answer: 2, explanation: 'F = qvB sin θ. When v is parallel to B, θ = 0 and sin θ = 0, so the force is zero. The proton moves in a straight line.' },
      { id: 'phy3-m2', topic: 'Solenoid', question: 'The magnetic field inside a long solenoid with n turns per metre carrying current I is:', options: ['μ₀nI', 'μ₀nI/2', 'μ₀I/(2πr)', 'μ₀NI/(2R)'], answer: 0, explanation: 'Applying Ampere’s law to a rectangular loop gives B = μ₀nI inside, uniform and independent of distance from the axis.' },
      { id: 'phy3-m3', topic: 'Galvanometer conversion', question: 'To convert a galvanometer of resistance G into a voltmeter of range V, the series resistance required is:', options: ['I_g G / (V − I_g G)', 'V/I_g − G', 'V/I_g + G', 'I_g G / V'], answer: 1, explanation: 'The full-scale current I_g must flow through total resistance V/I_g. So the series resistance is V/I_g − G.' },
      { id: 'phy3-m4', topic: 'Magnetism of matter', question: 'A ferromagnetic substance becomes paramagnetic above its Curie temperature because:', options: ['Its domains align more strongly', 'Thermal agitation destroys domain alignment', 'It loses all electrons', 'Its susceptibility becomes negative'], answer: 1, explanation: 'Above the Curie temperature, thermal energy overcomes the exchange interaction that keeps domains aligned. The material then behaves as a paramagnet.' },
    ],
    drills: [
      { id: 'phy3-d1', topic: 'Circular motion numerical', kind: 'numerical', question: 'An electron (m = 9.1 × 10⁻³¹ kg, q = 1.6 × 10⁻¹⁹ C) moves at 2 × 10⁶ m s⁻¹ perpendicular to a 0.5 T field. Find the radius of its path.', answer: '2.28 × 10⁻⁵ m', working: 'r = mv/(qB) = (9.1×10⁻³¹ × 2×10⁶) / (1.6×10⁻¹⁹ × 0.5) = 1.82×10⁻²⁴ / 8.0×10⁻²⁰ = 2.275×10⁻⁵ m.' },
      { id: 'phy3-d2', topic: 'Parallel wires numerical', kind: 'numerical', question: 'Two long straight wires carry 5 A and 10 A in the same direction and are 20 cm apart. Find the force per metre on each wire.', answer: '5.0 × 10⁻⁵ N m⁻¹, attractive', working: 'F/L = μ₀I₁I₂/(2πd) = (4π×10⁻⁷ × 5 × 10)/(2π × 0.20) = (2×10⁻⁷ × 50)/0.20 = 5.0×10⁻⁵ N m⁻¹. Same direction currents attract.' },
      { id: 'phy3-d3', topic: 'Torque on a coil', kind: 'short', question: 'A coil of 100 turns and area 0.02 m² carries 2 A in a field of 0.5 T. Find the maximum torque on it.', answer: '2.0 N m', working: 'm = NIA = 100 × 2 × 0.02 = 4.0 A m². Maximum torque τ = mB = 4.0 × 0.5 = 2.0 N m, when the coil plane is parallel to B (normal perpendicular to B).' },
    ],
  },
  video: {
    hook: 'A beam of electrons bends into a perfect circle inside a magnetic field. The same physics steers particles in a cyclotron.',
    points: ['Biot–Savart law and Ampere’s law', 'Force on charges and currents', 'Galvanometer to ammeter and voltmeter', 'Hysteresis and magnetic materials'],
  },
};
