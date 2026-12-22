import type { HubChapter } from '../types';

export const PHY_1: HubChapter = {
  id: 'phy-1',
  subject: 'physics',
  order: 1,
  branch: 'Mechanics & Fields',
  title: 'Electrostatics',
  tagline: 'Coulomb’s law, electric field, Gauss’s law, potential, dipoles and capacitors.',
  notes: [
    {
      heading: 'Coulomb’s law and the electric field',
      points: [
        'Coulomb’s law: F = (1 / 4πε₀) × q₁q₂ / r², with 1/4πε₀ = 9 × 10⁹ N m² C⁻² and ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻². The force acts along the line joining the charges and is attractive for unlike charges.',
        'Electric field E = F/q₀, a vector directed from positive to negative charge. The field of a point charge is E = q / (4πε₀r²), and fields from several charges add by vector superposition.',
        'Electric field lines start on positive charges and end on negative charges. They never cross, because the field has only one direction at a point. Their density shows the field strength.',
        'Electric flux φ = ∫E·dA = EA cos θ. Flux is measured in N m² C⁻¹. For a closed surface, θ is measured with the outward normal.',
      ],
    },
    {
      heading: 'Gauss’s law and its applications',
      points: [
        'Gauss’s law: the total flux through a closed surface equals q_enclosed / ε₀. It follows from Coulomb’s law and the inverse-square dependence.',
        'Infinite uniformly charged wire: E = λ / (2πε₀r), directed radially. The Gaussian surface is a cylinder of radius r and length L.',
        'Infinite charged plane sheet: E = σ / (2ε₀), independent of distance. For a charged conductor, the field just outside is E = σ / ε₀ because the charge lies on one face only.',
        'Inside a conductor in equilibrium the electric field is zero and all excess charge lies on the outer surface. A hollow conductor shields its interior from outside fields (electrostatic shielding).',
        'Uniformly charged spherical shell: E = 0 inside; E = q / (4πε₀r²) outside, as if all charge were at the centre.',
      ],
    },
    {
      heading: 'Electric potential and dipoles',
      points: [
        'Potential at a point is V = W/q₀, the work per unit positive charge brought from infinity. V = q / (4πε₀r) for a point charge; V = Σqᵢ/(4πε₀rᵢ) for a system.',
        'Potential is a scalar, so potentials add algebraically. The electric field is the negative gradient of potential: E = −dV/dr. Zero field does not always mean zero potential.',
        'Electric dipole moment p = q × 2a, directed from −q to +q, unit C m. For short distances, axial field E = 2kp/r³ and equatorial field E = kp/r³; both fall as 1/r³, faster than a point charge.',
        'Torque on a dipole in a uniform field: τ = pE sin θ. Potential energy U = −pE cos θ. A dipole in a non-uniform field also feels a net force.',
        'Work done by an external agent in moving a charge: W = q(V_B − V_A), and for a dipole rotating from θ₁ to θ₂ in a field, W = pE(cos θ₁ − cos θ₂).',
      ],
    },
    {
      heading: 'Capacitance, capacitors and energy storage',
      points: [
        'Capacitance C = Q/V, unit farad (F), where 1 F = 1 C V⁻¹. It depends only on geometry and the medium, not on Q or V.',
        'Parallel-plate capacitor: C₀ = ε₀A/d. With a dielectric of constant K filling the gap, C = Kε₀A/d = KC₀.',
        'Series: 1/C = Σ1/Cᵢ; the charge is the same on each capacitor and the voltages add. Parallel: C = ΣCᵢ; the voltage is the same across each and the charges add.',
        'Energy stored U = ½CV² = ½QV = Q²/(2C). Energy density in the field u = ½ε₀E², and with a dielectric u = ½Kε₀E².',
        'Battery connected: V stays constant, so Q = CV and U = ½CV² increase by K when a dielectric is inserted. Battery disconnected: Q stays constant, so V = Q/C falls by K and U = Q²/2C falls by K.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Field of an infinite charged sheet (Gauss’s law)', lines: ['1. Choose a cylindrical Gaussian surface of cross-section A through the sheet.', '2. Flux = E·A (one face) + E·A (other face) = 2EA; curved side gives zero because E is parallel to it.', '3. Charge enclosed = σA. By Gauss’s law 2EA = σA/ε₀.', 'Result: E = σ / (2ε₀), independent of the distance from the sheet.'] },
    { kind: 'derivation', title: 'Energy stored in a capacitor', lines: ['1. Work to move a small charge dq onto a capacitor at potential V = q/C is dW = V dq = (q/C) dq.', '2. Integrate from 0 to Q: W = Q²/(2C).', '3. With Q = CV: U = ½CV² = ½QV.'] },
    { kind: 'unit', title: 'SI units and dimensions', lines: ['Electric field E: N C⁻¹ or V m⁻¹; dimension [M L T⁻³ A⁻¹].', 'Potential V: volt, 1 V = 1 J C⁻¹; dimension [M L² T⁻³ A⁻¹].', 'Capacitance: farad, F = C V⁻¹; dimension [M⁻¹ L⁻² T⁴ A²].', 'ε₀: C² N⁻¹ m⁻² = F m⁻¹.'] },
    { kind: 'trap', title: 'Common exam traps', lines: ['Field between two oppositely charged parallel sheets is σ/ε₀ (sum), not σ/2ε₀ (one sheet).', 'At the centre of a dipole field, do not use the axial formula. Equatorial and axial fields point in opposite directions relative to p.', 'For a dielectric slab partially filling a capacitor, treat the system as two capacitors in series.'] },
  ],
  glossary: [
    { term: 'Electric flux', meaning: 'The dot product of electric field and area, integrated over a surface; SI unit N m² C⁻¹.' },
    { term: 'Equipotential surface', meaning: 'A surface on which every point has the same potential; the field is always perpendicular to it.' },
    { term: 'Dielectric constant', meaning: 'The ratio K = C/C₀ of the capacitance with a medium to the capacitance in vacuum.' },
    { term: 'Electrostatic shielding', meaning: 'Zero field inside a closed conductor because free charges arrange to cancel the external field.' },
  ],
  examTraps: [
    'Convert µC to C and cm to m before you substitute. Many numerical answers fail only on units.',
    'Potential is scalar: add with signs, not by vector resolution.',
    'When a dielectric is inserted with the battery disconnected, charge stays constant and the field inside falls. Do not keep V constant.',
  ],
  lab: {
    title: 'Virtual lab: parallel-plate capacitor — area, separation and dielectric',
    objective: 'Study how the capacitance of a parallel-plate capacitor depends on plate area, plate separation and the dielectric between the plates.',
    apparatus: ['Two metal plates on an insulating stand', 'Electrometer (or digital capacitance meter)', 'Microscope slide and micrometer screw gauge', 'Perspex and mica sheets (dielectrics)', 'DC supply (100 V)', 'Discharging rod with a high-resistance resistor', 'Connecting wires'],
    procedure: [
      'Set the plate separation d = 2.0 mm and measure the capacitance C₀ with an air gap.',
      'Increase the separation to 4.0 mm and then 6.0 mm. Record C for each value. Keep the area fixed.',
      'Reset d = 2.0 mm and reduce the effective overlapping area by sliding one plate. Record C for half area and quarter area.',
      'Insert a Perspex sheet of thickness 2.0 mm to fill the gap and record C. Repeat with mica.',
      'Plot C against 1/d and find the slope. Compute K for each dielectric as C/C₀.',
    ],
    observations: [
      { label: 'Area A = 0.020 m², d = 2.0 mm', expected: 'C₀ ≈ 88 pF' },
      { label: 'd = 4.0 mm (same area)', expected: 'C halves to about 44 pF' },
      { label: 'd = 6.0 mm (same area)', expected: 'C ≈ 29 pF' },
      { label: 'Half the area, d = 2.0 mm', expected: 'C halves to about 44 pF' },
      { label: 'Perspex slab fills the gap', expected: 'C rises by K ≈ 3, about 265 pF' },
      { label: 'Mica slab fills the gap', expected: 'C rises by K ≈ 6–8' },
    ],
    formulas: [
      { label: 'Air capacitor', expr: 'C₀ = ε₀A / d,  ε₀ = 8.854 × 10⁻¹² F m⁻¹' },
      { label: 'With dielectric', expr: 'C = K ε₀ A / d = K C₀' },
      { label: 'Charge and energy', expr: 'Q = CV,  U = ½CV²' },
    ],
    errorSources: ['Parallax in measuring plate separation', 'Fringing field at plate edges makes measured C larger than the formula', 'Plates not parallel', 'Dielectric slab not filling the gap fully'],
    safety: ['Charge the plates to at most 100 V and discharge them through the resistor before touching.', 'Do not touch the plates and the supply at the same time.', 'Handle glass and mica sheets by the edges to avoid cuts.'],
    viva: [
      { q: 'Why does capacitance increase when a dielectric is inserted?', a: 'The dielectric polarises. Its induced charges reduce the net field inside for the same free charge, so the potential difference falls. Since C = Q/V and V falls, C rises by K.' },
      { q: 'What happens to the charge if the battery stays connected while the plates are pulled apart?', a: 'V stays constant and C falls with increasing d. Since Q = CV, the charge on the plates falls. The extra charge returns to the battery.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'phy1-m1', topic: 'Gauss’s law', question: 'The electric field due to an infinite uniformly charged plane sheet with surface charge density σ is:', options: ['σ / (2ε₀)', 'σ / ε₀', 'σr / ε₀', '2σ / ε₀'], answer: 0, explanation: 'Flux passes through both faces of a cylindrical Gaussian surface: 2EA = σA/ε₀, so E = σ/(2ε₀). It is independent of distance.' },
      { id: 'phy1-m2', topic: 'Dipole field', question: 'At a large distance r, the electric field of a short dipole falls as:', options: ['1/r', '1/r²', '1/r³', '1/r⁴'], answer: 2, explanation: 'The dipole field is E = 2kp/r³ (axial) or kp/r³ (equatorial), so it falls as 1/r³, faster than the point-charge field.' },
      { id: 'phy1-m3', topic: 'Capacitors in series', question: 'Two capacitors of 2 µF and 4 µF are connected in series. The equivalent capacitance is:', options: ['6 µF', '2 µF', '1.33 µF', '8 µF'], answer: 2, explanation: '1/C = 1/2 + 1/4 = 3/4, so C = 4/3 = 1.33 µF. Series capacitance is always less than the smallest capacitor.' },
      { id: 'phy1-m4', topic: 'Dielectric with battery disconnected', question: 'A charged capacitor is disconnected from the battery and a dielectric of constant K is inserted. Then:', options: ['Q and V both stay constant', 'Q stays constant and V falls by K', 'V stays constant and Q rises by K', 'Q falls and V rises by K'], answer: 1, explanation: 'The disconnected plates keep the same charge. Inserting the dielectric increases C by K, so V = Q/C falls by K. Energy U = Q²/2C also falls by K.' },
    ],
    drills: [
      { id: 'phy1-d1', topic: 'Coulomb’s law numerical', kind: 'numerical', question: 'Two charges of +2 µC and −3 µC are 30 cm apart in air. Find the magnitude of the force between them.', answer: '0.60 N (attractive)', working: 'F = k q₁q₂ / r² = 9×10⁹ × (2×10⁻⁶)(3×10⁻⁶) / (0.30)² = 9×10⁹ × 6×10⁻¹² / 0.09 = 0.06/0.09 × 9 = 0.60 N.' },
      { id: 'phy1-d2', topic: 'Capacitor energy', kind: 'numerical', question: 'A 5 µF capacitor is charged to 200 V. Find the charge and the energy stored.', answer: 'Q = 1.0 × 10⁻³ C (1 mC); U = 0.10 J', working: 'Q = CV = 5×10⁻⁶ × 200 = 1.0×10⁻³ C. U = ½CV² = ½ × 5×10⁻⁶ × (200)² = 0.5 × 5×10⁻⁶ × 4×10⁴ = 0.10 J.' },
      { id: 'phy1-d3', topic: 'Gauss’s law reasoning', kind: 'short', question: 'A point charge +q is placed at the centre of a hollow conducting sphere. What is the charge on the inner and outer surfaces?', answer: 'The inner surface gets −q to make the field inside the conductor zero. The outer surface gets +q to conserve charge. Outside the sphere the field is q/(4πε₀r²).' },
    ],
  },
  video: {
    hook: 'Touch a metal door handle after walking on a carpet and you feel a spark. That spark is a few thousand volts of static charge finding a path to the ground.',
    points: ['Coulomb’s law and field superposition', 'Gauss’s law applications', 'Dipole fields and torque', 'Capacitors with dielectrics: two battery cases'],
  },
};
