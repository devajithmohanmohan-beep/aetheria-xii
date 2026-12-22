/* Physics question generators — numerical answers are computed from SI data given in each stem. */
import { ChapterGen, Rng, facts, fmtNum, type Tier, type FactRow } from './core';

const nm = (g: ChapterGen, topic: string, q: string, v: number, ex: string, unit = '', tier: Tier = 'application'): boolean =>
  g.numerical(topic, q, v, ex, { unit, tier });
const mm = (g: ChapterGen, topic: string, q: string, correct: string, wrong: string[], ex: string, tier: Tier = 'board'): boolean =>
  g.mcq(topic, q, correct, wrong, ex, { tier });
const k = 9e9, e0 = 8.854e-12, e = 1.6e-19, me = 9.11e-31, h = 6.626e-34;

export const PHYSICS_GEN: Record<string, (g: ChapterGen, rng: Rng) => void> = {
  'phy-1': (g, rng) => {
    for (let i = 0; i < 40; i++) {
      const q1 = rng.int(1, 9), q2 = rng.int(1, 9), r = rng.int(1, 5) / 10;
      nm(g, 'Coulomb’s law', `Two point charges of ${q1} μC and ${q2} μC are placed ${r} m apart in vacuum. Find the force between them.`, (k * q1 * 1e-6 * q2 * 1e-6) / (r * r), `F = kq₁q₂/r² = 9×10⁹×${q1}×10⁻⁶×${q2}×10⁻⁶/${r}² = ${fmtNum((k * q1 * 1e-6 * q2 * 1e-6) / (r * r), 4)} N.`, 'N', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const Q = rng.int(1, 9), r = rng.int(1, 6) / 10;
      nm(g, 'Electric field', `Find the electric field at ${r} m from a point charge of ${Q} μC.`, (k * Q * 1e-6) / (r * r), `E = kQ/r² = 9×10⁹×${Q}×10⁻⁶/${r}² = ${fmtNum((k * Q * 1e-6) / (r * r), 4)} N/C.`, 'N/C', 'application');
      nm(g, 'Electric potential', `Find the electric potential at ${r} m from a point charge of ${Q} nC.`, (k * Q * 1e-9) / r, `V = kQ/r = 9×10⁹×${Q}×10⁻⁹/${r} = ${fmtNum((k * Q * 1e-9) / r, 4)} V.`, 'V', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const A = rng.int(1, 9), d = rng.int(1, 8);
      nm(g, 'Parallel-plate capacitor', `A parallel-plate capacitor has plate area ${A} × 10⁻² m² and plate separation ${d} mm. Find its capacitance in pF.`, (e0 * A * 1e-2) / (d * 1e-3) * 1e12, `C = ε₀A/d = 8.854×10⁻¹²×${A}×10⁻²/${d}×10⁻³ = ${fmtNum((e0 * A * 1e-2) / (d * 1e-3) * 1e12, 3)} pF.`, 'pF', 'application');
      const C = rng.int(1, 9), V = rng.int(2, 12);
      nm(g, 'Energy stored in a capacitor', `A ${C} μF capacitor is charged to ${V} V. Find the energy stored.`, 0.5 * C * 1e-6 * V * V * 1e6, `U = ½CV² = ½×${C}×10⁻⁶×${V}² = ${fmtNum(0.5 * C * 1e-6 * V * V * 1e6, 4)} μJ.`, 'μJ', 'application');
      nm(g, 'Charge on a capacitor', `A ${C} μF capacitor is connected to ${V} V. Find the charge on it.`, C * V, `Q = CV = ${C}×${V} = ${C * V} μC.`, 'μC', 'application');
    }
    for (let i = 0; i < 34; i++) {
      const a = rng.int(2, 8), b = rng.int(2, 8);
      const series = (a * b) / (a + b);
      nm(g, 'Capacitors in series', `Capacitors of ${a} μF and ${b} μF are connected in series. Find the equivalent capacitance.`, series, `1/C = 1/${a} + 1/${b}, so C = ${a}×${b}/${a + b} = ${fmtNum(series, 3)} μF.`, 'μF', 'application');
      nm(g, 'Capacitors in parallel', `Capacitors of ${a} μF and ${b} μF are connected in parallel. Find the equivalent capacitance.`, a + b, `C = C₁ + C₂ = ${a} + ${b} = ${a + b} μF.`, 'μF', 'application');
    }
    for (let i = 0; i < 34; i++) {
      const q = rng.int(1, 9), d = rng.int(1, 9) / 100;
      const p = q * 1e-6 * d;
      nm(g, 'Electric dipole', `An electric dipole has charges ±${q} μC separated by ${fmtNum(d * 100)} cm. Find its dipole moment.`, p, `p = q × 2a = ${q}×10⁻⁶ × ${d} m = ${p.toExponential(3)} C m.`, 'C m', 'application');
    }
    const theory: [string, string, string[]][] = [
      ['Electric field inside a charged conductor in electrostatic equilibrium', 'zero', ['σ/ε₀', 'uniform and nonzero', 'σ/(2ε₀)']],
      ['Electric flux through a closed surface enclosing charge q', 'q/ε₀', ['q/(2ε₀)', '2q/ε₀', 'zero']],
      ['Electric field due to an infinite charged sheet with surface charge density σ', 'σ/(2ε₀)', ['σ/ε₀', 'σ/ε₀²', 'zero']],
      ['Electric field just outside a charged conductor', 'σ/ε₀', ['σ/(2ε₀)', 'zero', 'σ/2']],
      ['Work done in moving a charge along an equipotential surface', 'zero', ['qV', 'maximum', 'negative always']],
      ['Force between two point charges when the distance is doubled', 'becomes one-fourth', ['becomes half', 'doubles', 'becomes four times']],
      ['Gauss’s law is valid for', 'any closed surface in electrostatics', ['only spherical surfaces', 'only conductors', 'only point charges']],
      ['Electric potential energy of a system of two like charges is', 'positive', ['negative', 'zero always', 'depends only on distance']],
    ];
    theory.forEach((r) => mm(g, 'Electrostatics concepts', `The ${r[0]} is:`, r[1], r[2], `Standard result: ${r[1]}.`, 'foundation'));
    for (let i = 0; i < 34; i++) {
      const x = rng.int(1, 6), y = rng.int(1, 6), z = rng.int(1, 6);
      nm(g, 'Electric field components', `An electric field is E = ${x}i + ${y}j + ${z}k N/C. Find its magnitude.`, Math.hypot(x, y, z), `|E| = √(${x}² + ${y}² + ${z}²) = ${fmtNum(Math.hypot(x, y, z), 3)} N/C.`, 'N/C', 'application');
      nm(g, 'Work done by electric field', `A charge of ${x} μC moves between two points with potential difference ${y} V. Find the work done by the field.`, x * y, `W = qΔV = ${x}×10⁻⁶ × ${y} = ${x * y} μJ.`, 'μJ', 'application');
    }
  },

  'phy-2': (g, rng) => {
    for (let i = 0; i < 40; i++) {
      const I = rng.int(1, 8), R = rng.int(2, 20);
      nm(g, 'Ohm’s law', `A current of ${I} A flows through a ${R} Ω resistor. Find the potential difference across it.`, I * R, `V = IR = ${I}×${R} = ${I * R} V.`, 'V', 'application');
      nm(g, 'Electric power', `A current of ${I} A flows through a ${R} Ω resistor. Find the power dissipated.`, I * I * R, `P = I²R = ${I}²×${R} = ${I * I * R} W.`, 'W', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const V = rng.int(5, 24), R = rng.int(2, 12);
      nm(g, 'Electric power', `A ${R} Ω resistor is connected across ${V} V. Find the power dissipated.`, (V * V) / R, `P = V²/R = ${V}²/${R} = ${fmtNum((V * V) / R, 3)} W.`, 'W', 'application');
      nm(g, 'Ohm’s law', `A ${R} Ω resistor is connected across ${V} V. Find the current.`, V / R, `I = V/R = ${V}/${R} = ${fmtNum(V / R, 3)} A.`, 'A', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const rho = rng.int(1, 5), L = rng.int(1, 8), A = rng.int(1, 5) * 1e-6;
      nm(g, 'Resistivity', `A wire of length ${L} m and cross-sectional area ${fmtNum(A * 1e6)} mm² has resistivity ${rho} × 10⁻⁸ Ω m. Find its resistance.`, (rho * 1e-8 * L) / A, `R = ρL/A = ${rho}×10⁻⁸×${L}/${A} = ${fmtNum((rho * 1e-8 * L) / A, 4)} Ω.`, 'Ω', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const r1 = rng.int(2, 12), r2 = rng.int(2, 12), r3 = rng.int(2, 12);
      const par = 1 / (1 / r1 + 1 / r2 + 1 / r3);
      nm(g, 'Resistors in parallel', `Resistors of ${r1} Ω, ${r2} Ω and ${r3} Ω are connected in parallel. Find the equivalent resistance.`, par, `1/R = 1/${r1} + 1/${r2} + 1/${r3}, so R = ${fmtNum(par, 3)} Ω.`, 'Ω', 'application');
      const rp = (r1 * r2) / (r1 + r2);
      nm(g, 'Resistors in series', `Resistors of ${r1} Ω and ${r2} Ω are in parallel, and the pair is in series with ${r3} Ω. Find the total resistance.`, rp + r3, `Parallel pair = ${r1}×${r2}/(${r1}+${r2}) = ${fmtNum(rp, 3)} Ω. Total = ${fmtNum(rp, 3)} + ${r3} = ${fmtNum(rp + r3, 3)} Ω.`, 'Ω', 'hots');
    }
    for (let i = 0; i < 40; i++) {
      const E = rng.int(2, 12), r = rng.int(1, 3) / 10, R = rng.int(2, 12);
      const I = E / (R + r);
      nm(g, 'Internal resistance', `A cell of EMF ${E} V and internal resistance ${r} Ω is connected to a ${R} Ω resistor. Find the current.`, I, `I = E/(R + r) = ${E}/(${R} + ${r}) = ${fmtNum(I, 4)} A.`, 'A', 'application');
      nm(g, 'Internal resistance', `A cell of EMF ${E} V and internal resistance ${r} Ω is connected to a ${R} Ω resistor. Find the terminal potential difference.`, I * R, `V = IR = ${fmtNum(I, 4)}×${R} = ${fmtNum(I * R, 3)} V.`, 'V', 'application');
    }
    const theory: [string, string, string[]][] = [
      ['Drift velocity of electrons in a conductor when current is doubled', 'doubles', ['halves', 'becomes four times', 'does not change']],
      ['Resistance of a wire when its length is doubled (same material and area)', 'doubles', ['halves', 'becomes four times', 'does not change']],
      ['Resistance of a wire when its diameter is doubled (same length)', 'becomes one-fourth', ['doubles', 'becomes half', 'becomes four times']],
      ['The temperature coefficient of resistance of a semiconductor is', 'negative', ['positive', 'zero', 'infinite']],
      ['Kirchhoff’s current rule is based on conservation of', 'charge', ['energy', 'momentum', 'mass']],
      ['Kirchhoff’s voltage rule is based on conservation of', 'energy', ['charge', 'momentum', 'mass']],
      ['A Wheatstone bridge is balanced when', 'P/Q = R/S', ['P/R = S/Q', 'PQ = RS', 'P + Q = R + S']],
      ['A shunt resistance connected to a galvanometer', 'increases its range as an ammeter', ['increases its range as a voltmeter', 'does not change the range', 'decreases its sensitivity to zero']],
      ['A high resistance in series with a galvanometer converts it into a', 'voltmeter', ['ammeter', 'ohmmeter', 'potentiometer']],
      ['A potentiometer measures EMF without drawing current because', 'at balance no current flows through the cell', ['its wire has zero resistance', 'the cell has zero internal resistance', 'it uses an AC source']],
    ];
    theory.forEach((r) => mm(g, 'Current electricity concepts', `The ${r[0]}:`, r[1], r[2], `Standard result: ${r[1]}.`, 'foundation'));
    for (let i = 0; i < 34; i++) {
      const P = rng.int(1, 10) * 100, t = rng.int(1, 6), rate = rng.int(2, 9);
      nm(g, 'Electrical energy', `An appliance of ${P} W runs for ${t} hours. Find the energy used in kWh.`, (P * t) / 1000, `Energy = ${P} W × ${t} h = ${fmtNum((P * t) / 1000, 3)} kWh.`, 'kWh', 'application');
      nm(g, 'Cost of electricity', `An appliance uses ${t} kWh of energy at ₹${rate} per kWh. Find the cost.`, t * rate, `Cost = ${t} × ${rate} = ${t * rate} rupees.`, '₹', 'application');
    }
    for (let i = 0; i < 34; i++) {
      const I = rng.int(1, 9), n = rng.int(1, 5) * 1e28, A = rng.int(1, 4) * 1e-6;
      const vd = I / (n * e * A);
      if (vd > 1e-6) {
        nm(g, 'Drift velocity', `A current of ${I} A flows in a conductor with free electron density ${n.toExponential(0)} m⁻³ and area ${fmtNum(A * 1e6)} mm². Find the drift velocity.`, vd, `I = neAv_d, so v_d = I/(neA) = ${I}/(${n.toExponential(0)}×1.6×10⁻¹⁹×${A}) = ${vd.toExponential(3)} m/s.`, 'm/s', 'hots');
      }
    }
    for (let i = 0; i < 8; i++) {
      const P = rng.int(1, 6), Q = rng.int(1, 6), R = rng.int(1, 8);
      const S = (Q * R) / P;
      nm(g, 'Wheatstone bridge', `In a balanced Wheatstone bridge P/Q = R/S with P = ${P} Ω, Q = ${Q} Ω and R = ${R} Ω. Find S.`, S, `P/Q = R/S gives S = QR/P = ${Q}×${R}/${P} = ${fmtNum(S, 3)} Ω.`, 'Ω', 'application');
      const E = rng.int(2, 10), Rg = rng.int(1, 5), n = rng.int(1, 4);
      nm(g, 'Galvanometer conversion', `A galvanometer of resistance ${Rg} Ω gives full-scale deflection for ${E} mA. Find the shunt needed to convert it into an ammeter of range ${E * (n + 1)} mA.`, Rg / n, `Shunt S = I_g R_g/(I − I_g) = R_g/n = ${Rg}/${n} = ${fmtNum(Rg / n, 3)} Ω.`, 'Ω', 'hots');
    }
  },

  'phy-3': (g, rng) => {
    for (let i = 0; i < 40; i++) {
      const q = rng.int(1, 5), v = rng.int(1, 9) * 10, B = rng.int(1, 9) / 10;
      const F = q * 1e-6 * v * B;
      nm(g, 'Force on a moving charge', `A charge of ${q} μC moves with speed ${v} m/s perpendicular to a magnetic field of ${B} T. Find the magnetic force on it.`, F, `F = qvB sin 90° = ${q}×10⁻⁶×${v}×${B} = ${F.toExponential(3)} N.`, 'N', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const I = rng.int(1, 9), L = rng.int(1, 9) / 10, B = rng.int(2, 9) / 10;
      nm(g, 'Force on a current-carrying wire', `A wire of length ${L} m carries ${I} A perpendicular to a magnetic field of ${B} T. Find the force on it.`, B * I * L, `F = BIL = ${B}×${I}×${L} = ${fmtNum(B * I * L, 3)} N.`, 'N', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const I = rng.int(1, 9), r = rng.int(1, 9) / 100;
      nm(g, 'Magnetic field of a straight wire', `Find the magnetic field at ${fmtNum(r * 100)} cm from a long straight wire carrying ${I} A.`, (2e-7 * I) / r, `B = μ₀I/(2πr) = 2×10⁻⁷×${I}/${r} = ${((2e-7 * I) / r).toExponential(3)} T.`, 'T', 'application');
      nm(g, 'Magnetic field at the centre of a loop', `Find the magnetic field at the centre of a circular loop of radius ${fmtNum(r * 100)} cm carrying ${I} A.`, (2e-7 * Math.PI * I) / r, `B = μ₀I/(2R) = 2π×10⁻⁷×${I}/${r} = ${((2e-7 * Math.PI * I) / r).toExponential(3)} T.`, 'T', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const N = rng.int(1, 5) * 100, I = rng.int(1, 5), A = rng.int(1, 9) / 100, B = rng.int(1, 9) / 10, th = rng.pick([30, 60, 90]);
      nm(g, 'Torque on a current loop', `A coil of ${N} turns and area ${A} m² carries ${I} A in a field of ${B} T. The normal makes ${th}° with the field. Find the torque.`, N * I * A * B * Math.sin((th * Math.PI) / 180), `τ = NIAB sin θ = ${N}×${I}×${A}×${B}×sin ${th}° = ${fmtNum(N * I * A * B * Math.sin((th * Math.PI) / 180), 4)} N m.`, 'N m', 'hots');
    }
    for (let i = 0; i < 40; i++) {
      const n = rng.int(5, 20) * 100, I = rng.int(1, 6);
      nm(g, 'Solenoid', `A solenoid with ${n} turns per metre carries ${I} A. Find the magnetic field inside it.`, 4e-7 * Math.PI * n * I, `B = μ₀nI = 4π×10⁻⁷×${n}×${I} = ${(4e-7 * Math.PI * n * I).toExponential(3)} T.`, 'T', 'application');
    }
    for (let i = 0; i < 34; i++) {
      const m = rng.int(1, 9) * 1e-27, v = rng.int(1, 9) * 1e5, q = rng.pick([1, 2]) * 1.6e-19, B = rng.int(1, 5) / 10;
      nm(g, 'Radius of a charged particle path', `A particle of mass ${m.toExponential(1)} kg and charge ${q.toExponential(1)} C moves at ${v.toExponential(1)} m/s perpendicular to a ${B} T field. Find the radius of its circular path.`, (m * v) / (q * B), `r = mv/(qB) = ${m.toExponential(1)}×${v.toExponential(1)}/(${q.toExponential(1)}×${B}) = ${fmtNum((m * v) / (q * B), 4)} m.`, 'm', 'hots');
      const I1 = rng.int(1, 9), I2 = rng.int(1, 9), d = rng.int(1, 9) / 100;
      nm(g, 'Force between parallel currents', `Two long parallel wires ${fmtNum(d * 100)} cm apart carry ${I1} A and ${I2} A in the same direction. Find the force per unit length.`, (2e-7 * I1 * I2) / d, `F/L = μ₀I₁I₂/(2πd) = 2×10⁻⁷×${I1}×${I2}/${d} = ${((2e-7 * I1 * I2) / d).toExponential(3)} N/m.`, 'N/m', 'hots');
    }
    for (let i = 0; i < 34; i++) {
      const N = rng.int(2, 10) * 10, I = rng.int(1, 5), A = rng.int(1, 9) / 100;
      nm(g, 'Magnetic dipole moment', `A coil of ${N} turns and area ${A} m² carries ${I} A. Find its magnetic moment.`, N * I * A, `M = NIA = ${N}×${I}×${A} = ${fmtNum(N * I * A, 3)} A m².`, 'A m²', 'application');
    }
    const theory: [string, string, string[]][] = [
      ['Magnetic field lines inside a long current-carrying solenoid', 'are uniform and parallel to the axis', ['form circles around the axis', 'are zero', 'run radially outward']],
      ['The magnetic force on a charged particle moving parallel to a magnetic field', 'is zero', ['is qvB', 'is maximum', 'is perpendicular to v']],
      ['A moving charge produces', 'both electric and magnetic fields', ['only an electric field', 'only a magnetic field', 'neither field']],
      ['Angle of dip at the magnetic poles', '90°', ['0°', '45°', '60°']],
      ['Angle of dip at the magnetic equator', '0°', ['90°', '45°', '30°']],
      ['Magnetic susceptibility of a diamagnetic material is', 'small and negative', ['small and positive', 'large and positive', 'zero always']],
      ['Curie’s law states that magnetic susceptibility is proportional to', '1/T', ['T', 'T²', '1/T²']],
      ['A ferromagnetic material above its Curie temperature becomes', 'paramagnetic', ['diamagnetic', 'superconducting', 'non-magnetic']],
      ['The SI unit of magnetic flux is', 'weber', ['tesla', 'henry', 'gauss']],
      ['Earth’s magnetic field is roughly', '4 × 10⁻⁵ T', ['4 × 10⁻² T', '4 T', '4 × 10⁻⁸ T']],
      ['A torque on a current loop is maximum when the plane of the loop is', 'parallel to the magnetic field', ['perpendicular to the magnetic field', 'at 45° to the field', 'along the field normal']],
      ['The magnetic field inside a toroid is', 'confined to the core', ['zero everywhere', 'uniform outside', 'infinite']],
    ];
    theory.forEach((r) => mm(g, 'Magnetism concepts', `The ${r[0]}:`, r[1], r[2], `Standard result: ${r[1]}.`, 'foundation'));
  },

  'phy-4': (g, rng) => {
    for (let i = 0; i < 40; i++) {
      const N = rng.int(1, 9) * 10, A = rng.int(1, 5) / 100, dB = rng.int(1, 8) / 10, dt = rng.int(1, 5) / 10;
      const emf = (N * A * dB) / dt;
      nm(g, 'Faraday’s law', `A coil of ${N} turns and area ${A} m² experiences a change in magnetic field of ${dB} T in ${dt} s. Find the induced EMF.`, emf, `|ε| = N A ΔB/Δt = ${N}×${A}×${dB}/${dt} = ${fmtNum(emf, 3)} V.`, 'V', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const B = rng.int(1, 9) / 10, L = rng.int(1, 9) / 10, v = rng.int(1, 9);
      const emf = B * L * v;
      nm(g, 'Motional EMF', `A rod of length ${L} m moves with speed ${v} m/s perpendicular to a ${B} T field. Find the induced EMF.`, emf, `ε = BLv = ${B}×${L}×${v} = ${fmtNum(emf, 3)} V.`, 'V', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const L = rng.int(1, 9) / 10, I = rng.int(1, 9);
      nm(g, 'Energy stored in an inductor', `An inductor of ${L} H carries a current of ${I} A. Find the energy stored.`, 0.5 * L * I * I, `U = ½LI² = ½×${L}×${I}² = ${fmtNum(0.5 * L * I * I, 3)} J.`, 'J', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const f = rng.int(1, 9) * 10, I0 = rng.int(2, 10), V0 = rng.int(2, 12) * 10;
      nm(g, 'RMS values', `An alternating current has peak value ${I0} A and frequency ${f} Hz. Find its RMS value.`, I0 / Math.SQRT2, `I_rms = I₀/√2 = ${I0}/1.414 = ${fmtNum(I0 / Math.SQRT2, 3)} A.`, 'A', 'application');
      nm(g, 'RMS values', `An alternating voltage has peak value ${V0} V. Find its RMS value.`, V0 / Math.SQRT2, `V_rms = V₀/√2 = ${V0}/1.414 = ${fmtNum(V0 / Math.SQRT2, 3)} V.`, 'V', 'application');
      nm(g, 'Angular frequency', `An alternating current has frequency ${f} Hz. Find its angular frequency.`, 2 * Math.PI * f, `ω = 2πf = 2π×${f} = ${fmtNum(2 * Math.PI * f, 3)} rad/s.`, 'rad/s', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const f = rng.int(1, 9) * 10, L = rng.int(1, 9) / 10, C = rng.int(1, 9) * 10;
      const XL = 2 * Math.PI * f * L;
      const XC = 1 / (2 * Math.PI * f * C * 1e-6);
      nm(g, 'Inductive reactance', `Find the inductive reactance of a ${L} H inductor at ${f} Hz.`, XL, `X_L = 2πfL = 2π×${f}×${L} = ${fmtNum(XL, 3)} Ω.`, 'Ω', 'application');
      nm(g, 'Capacitive reactance', `Find the capacitive reactance of a ${C} μF capacitor at ${f} Hz.`, XC, `X_C = 1/(2πfC) = 1/(2π×${f}×${C}×10⁻⁶) = ${fmtNum(XC, 3)} Ω.`, 'Ω', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const R = rng.int(3, 12), XL = rng.int(4, 16), XC = rng.int(1, 15);
      const Z = Math.hypot(R, XL - XC);
      nm(g, 'LCR impedance', `A series LCR circuit has R = ${R} Ω, X_L = ${XL} Ω and X_C = ${XC} Ω. Find the impedance.`, Z, `Z = √(R² + (X_L − X_C)²) = √(${R}² + ${XL - XC}²) = ${fmtNum(Z, 3)} Ω.`, 'Ω', 'application');
      nm(g, 'Power factor', `A series LCR circuit has R = ${R} Ω, X_L = ${XL} Ω and X_C = ${XC} Ω. Find the power factor.`, R / Z, `cos φ = R/Z = ${R}/${fmtNum(Z, 3)} = ${fmtNum(R / Z, 4)}.`, '', 'hots');
    }
    for (let i = 0; i < 40; i++) {
      const L = rng.int(1, 9) * 10, C = rng.int(1, 9) * 10;
      const fr = 1 / (2 * Math.PI * Math.sqrt((L * 1e-3) * (C * 1e-6)));
      nm(g, 'Resonant frequency', `A series LCR circuit has L = ${L} mH and C = ${C} μF. Find the resonant frequency.`, fr, `f = 1/(2π√(LC)) = 1/(2π√(${L}×10⁻³×${C}×10⁻⁶)) = ${fmtNum(fr, 2)} Hz.`, 'Hz', 'hots');
    }
    const theory: [string, string, string[]][] = [
      ['Lenz’s law is a consequence of conservation of', 'energy', ['charge', 'momentum', 'mass']],
      ['The induced EMF in a coil depends on', 'the rate of change of magnetic flux', ['the total flux only', 'the resistance of the coil only', 'the area only']],
      ['In a pure inductor, the current', 'lags the voltage by 90°', ['leads the voltage by 90°', 'is in phase with the voltage', 'leads the voltage by 45°']],
      ['In a pure capacitor, the current', 'leads the voltage by 90°', ['lags the voltage by 90°', 'is in phase with the voltage', 'lags by 45°']],
      ['At resonance in a series LCR circuit, the impedance is', 'minimum and equal to R', ['maximum and equal to R', 'zero', 'infinite']],
      ['The average power in a pure inductor over one AC cycle is', 'zero', ['Vrms Irms', 'Vrms Irms/2', 'maximum']],
      ['A transformer works on the principle of', 'mutual induction', ['self induction', 'electrostatic induction', 'the photoelectric effect']],
      ['In a step-up transformer', 'voltage increases and current decreases', ['voltage and current both increase', 'voltage decreases and current increases', 'voltage and current both decrease']],
      ['Eddy currents are reduced in a transformer core by', 'using laminated sheets', ['using thick solid iron', 'increasing the frequency', 'using DC']],
      ['The SI unit of self-inductance is', 'henry', ['farad', 'tesla', 'ohm']],
    ];
    theory.forEach((r) => mm(g, 'EMI and AC concepts', `The ${r[0]}:`, r[1], r[2], `Standard result: ${r[1]}.`, 'foundation'));
  },

  'phy-5': (g, rng) => {
    const rows: FactRow[] = [
      ['Displacement current', 'Maxwell’s theory', 'Maxwell proposed displacement current to account for the changing electric field between capacitor plates so that current remains continuous.', 'It is a steady conduction current in a wire.', 'It exists only in a vacuum.', 'It is caused by a magnetic monopole.'],
      ['Speed of electromagnetic waves in vacuum', 'EM waves', 'c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s in vacuum.', 'c depends on the amplitude of the wave.', 'c = √(μ₀ε₀).', 'c is zero in vacuum.'],
      ['Transverse nature of EM waves', 'EM waves', 'In an electromagnetic wave, E and B are perpendicular to each other and to the direction of propagation.', 'E and B are parallel to each other.', 'E and B are longitudinal.', 'Only the electric field oscillates.'],
      ['Ratio E₀/B₀ in an EM wave', 'EM waves', 'The ratio of the electric-field amplitude to the magnetic-field amplitude equals the speed of light, c.', 'It equals 1 in vacuum.', 'It equals ε₀/μ₀.', 'It equals the wavelength.'],
      ['Energy density of an EM wave', 'EM waves', 'The electric and magnetic fields carry equal average energy density; the total is proportional to the square of the field amplitude.', 'All the energy is stored in the magnetic field.', 'All the energy is stored in the electric field.', 'The energy density is independent of amplitude.'],
      ['Radiation pressure', 'EM waves', 'Electromagnetic waves exert pressure equal to the energy density for total absorption, and twice that for total reflection.', 'EM waves never exert pressure.', 'Radiation pressure is always zero on earth.', 'Radiation pressure depends only on wavelength.'],
      ['Momentum of a photon', 'EM waves', 'A photon of energy E carries momentum p = E/c.', 'A photon has zero momentum.', 'A photon has momentum E × c.', 'A photon has momentum h/c.'],
      ['Radio waves', 'Electromagnetic spectrum', 'Radio waves are produced by accelerated charges in conducting wires and have wavelengths from about 0.1 m to kilometres.', 'Radio waves are produced by nuclear transitions.', 'Radio waves have the shortest wavelength in the spectrum.', 'Radio waves are longitudinal.'],
      ['Microwaves', 'Electromagnetic spectrum', 'Microwaves have wavelengths of about 1 mm to 0.3 m and are used in radar and microwave ovens.', 'Microwaves have wavelengths near 1 nm.', 'Microwaves are produced by radioactive decay.', 'Microwaves have longer wavelength than radio waves.'],
      ['Infrared radiation', 'Electromagnetic spectrum', 'Infrared waves have wavelengths from about 700 nm to 1 mm and are detected by bolometers.', 'Infrared waves are detected only by the human eye.', 'Infrared waves have the shortest wavelength.', 'Infrared waves are used for medical X-ray imaging.'],
      ['Visible light', 'Electromagnetic spectrum', 'Visible light spans wavelengths of about 400 nm to 700 nm.', 'Visible light spans wavelengths of about 1 mm to 1 m.', 'Visible light is longitudinal.', 'Visible light has wavelength between 0.1 nm and 1 nm.'],
      ['Ultraviolet radiation', 'Electromagnetic spectrum', 'Ultraviolet radiation has wavelengths of about 400 nm to 0.6 nm and is absorbed by the ozone layer.', 'Ultraviolet radiation has the longest wavelength in the spectrum.', 'Ultraviolet radiation is produced by slow-moving charges.', 'Ultraviolet radiation is harmless to living tissue.'],
      ['X-rays', 'Electromagnetic spectrum', 'X-rays have wavelengths of about 1 nm to 10⁻³ nm and are produced when high-energy electrons hit a metal target.', 'X-rays have the longest wavelength in the spectrum.', 'X-rays are produced by nuclear fusion.', 'X-rays are used mainly for radio broadcasting.'],
      ['Gamma rays', 'Electromagnetic spectrum', 'Gamma rays have the shortest wavelengths (below about 10⁻¹⁰ m) and are produced by nuclear transitions.', 'Gamma rays have the longest wavelength in the spectrum.', 'Gamma rays are produced by slow electron currents.', 'Gamma rays can be deflected easily by an electric field.'],
      ['Ozone layer', 'Atmosphere', 'The ozone layer absorbs most of the Sun’s ultraviolet radiation and protects living organisms.', 'The ozone layer absorbs radio waves.', 'The ozone layer reflects all visible light.', 'The ozone layer is found at the earth’s core.'],
      ['Greenhouse effect', 'Atmosphere', 'Greenhouse gases absorb infrared radiation emitted by the earth and warm the atmosphere.', 'Greenhouse gases absorb only radio waves.', 'Greenhouse gases cool the atmosphere by reflection.', 'Greenhouse gases block visible light completely.'],
      ['Polarisation of EM waves', 'EM waves', 'Electromagnetic waves are transverse, so they can be polarised.', 'Electromagnetic waves are longitudinal, so they cannot be polarised.', 'Polarisation proves EM waves are sound waves.', 'Only gamma rays can be polarised.'],
      ['Source of electromagnetic waves', 'EM waves', 'An oscillating electric charge generates electromagnetic waves.', 'A stationary charge generates electromagnetic waves.', 'A steady current generates electromagnetic waves.', 'A permanent magnet alone generates electromagnetic waves.'],
      ['Direction of propagation', 'EM waves', 'The direction of propagation of an EM wave is along E × B.', 'The direction of propagation is along E.', 'The direction of propagation is along B.', 'The direction of propagation is opposite to E × B.'],
      ['Rayleigh’s criterion', 'Communication context', 'A radio wave is reflected by the ionosphere and can travel beyond the horizon.', 'A radio wave is refracted by the ionosphere to reach the ground.', 'Radio waves cannot travel beyond the horizon in any case.', 'Radio waves travel only along the earth’s surface always.'],
    ];
    facts(g, rows, 'Electromagnetic waves:');
    for (let i = 0; i < 40; i++) {
      const lam = rng.pick([0.1, 0.5, 1, 2, 3, 5, 10, 20, 30]);
      nm(g, 'Wave relation', `Find the frequency of an electromagnetic wave of wavelength ${lam} m.`, 3e8 / lam, `f = c/λ = 3×10⁸/${lam} = ${fmtNum(3e8 / lam, 2)} Hz.`, 'Hz', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const E0 = rng.int(1, 9) * 10;
      nm(g, 'Field ratio', `An electromagnetic wave has electric-field amplitude ${E0} V/m. Find its magnetic-field amplitude.`, E0 / 3e8, `B₀ = E₀/c = ${E0}/3×10⁸ = ${(E0 / 3e8).toExponential(3)} T.`, 'T', 'application');
    }
    for (let i = 0; i < 34; i++) {
      const P = rng.int(1, 9) * 100, r = rng.int(1, 9) * 10;
      nm(g, 'Intensity', `A point source radiates ${P} W uniformly in all directions. Find the intensity at ${r} m.`, P / (4 * Math.PI * r * r), `I = P/(4πr²) = ${P}/(4π×${r}²) = ${fmtNum(P / (4 * Math.PI * r * r), 4)} W/m².`, 'W/m²', 'hots');
    }
    for (let i = 0; i < 8; i++) {
      const E = rng.int(1, 9) * 100;
      nm(g, 'Photon momentum', `An EM pulse carries energy ${E} J. Find its momentum if it is fully absorbed.`, E / 3e8, `p = E/c = ${E}/3×10⁸ = ${(E / 3e8).toExponential(3)} kg m/s.`, 'kg m/s', 'application');
    }
    void me; void e;
  },

  'phy-6': (g, rng) => {
    for (let i = 0; i < 40; i++) {
      const u = rng.int(1, 6) * 5, f = rng.int(1, 4) * 5;
      const inv = 1 / f - 1 / u;
      if (Math.abs(inv) < 1e-6) continue;
      const v = 1 / inv;
      nm(g, 'Mirror formula', `An object is placed ${u} cm in front of a concave mirror of focal length ${f} cm. Find the image distance (positive = real image).`, v, `1/f = 1/v + 1/u gives 1/v = 1/${f} − 1/${u}, so v = ${fmtNum(v, 3)} cm.`, 'cm', 'application');
      nm(g, 'Magnification (mirror)', `An object is placed ${u} cm in front of a concave mirror of focal length ${f} cm. Find the magnitude of magnification.`, Math.abs(v / u), `m = −v/u; |m| = |${fmtNum(v, 3)}/${u}| = ${fmtNum(Math.abs(v / u), 3)}.`, '', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const u = rng.int(1, 6) * 5, f = rng.int(1, 4) * 5;
      const inv = 1 / f + 1 / u;
      const v = 1 / inv;
      nm(g, 'Lens formula', `An object is placed ${u} cm from a convex lens of focal length ${f} cm. Find the image distance.`, v, `1/f = 1/v − 1/u gives 1/v = 1/${f} + 1/${u}, so v = ${fmtNum(v, 3)} cm.`, 'cm', 'application');
    }
    for (let i = 0; i < 34; i++) {
      const f1 = rng.int(1, 5) * 10, f2 = rng.int(1, 5) * 20;
      nm(g, 'Lens power', `Find the power of a convex lens of focal length ${f1} cm.`, 100 / f1, `P = 1/f(m) = 100/${f1} = ${fmtNum(100 / f1, 3)} D.`, 'D', 'application');
      nm(g, 'Combination of lenses', `Two thin lenses of power +${fmtNum(100 / f1, 2)} D and −${fmtNum(100 / f2, 2)} D are placed in contact. Find the power of the combination.`, 100 / f1 - 100 / f2, `P = P₁ + P₂ = ${fmtNum(100 / f1, 2)} + (−${fmtNum(100 / f2, 2)}) = ${fmtNum(100 / f1 - 100 / f2, 3)} D.`, 'D', 'hots');
    }
    for (let i = 0; i < 40; i++) {
      const n = rng.pick([1.33, 1.4, 1.5, 1.6, 1.8, 2.0]);
      nm(g, 'Critical angle', `Find the critical angle for a medium of refractive index ${n} with respect to air (in degrees, 2 decimal places).`, (Math.asin(1 / n) * 180) / Math.PI, `sin C = 1/n = 1/${n}; C = ${fmtNum((Math.asin(1 / n) * 180) / Math.PI, 2)}°.`, '°', 'application');
      nm(g, 'Brewster’s law', `Find the polarising angle for a medium of refractive index ${n} (in degrees, 2 decimal places).`, (Math.atan(n) * 180) / Math.PI, `tan θ_p = n = ${n}; θ_p = ${fmtNum((Math.atan(n) * 180) / Math.PI, 2)}°.`, '°', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const lam = rng.int(4, 7) * 100, D = rng.int(1, 3), d = rng.int(1, 5) / 10;
      const beta = (lam * 1e-9 * D) / (d * 1e-3);
      nm(g, 'Young’s double slit', `In Young’s double-slit experiment, λ = ${lam} nm, slit separation d = ${d} mm and screen distance D = ${D} m. Find the fringe width.`, beta, `β = λD/d = ${lam}×10⁻⁹×${D}/${d}×10⁻³ = ${beta.toExponential(3)} m.`, 'm', 'application');
    }
    for (let i = 0; i < 34; i++) {
      const n = rng.pick([1.5, 1.6, 1.4, 1.8]);
      const th = rng.int(15, 60);
      const r = (Math.asin(Math.sin((th * Math.PI) / 180) / n) * 180) / Math.PI;
      nm(g, 'Snell’s law', `Light passes from air into a medium of refractive index ${n} at an angle of incidence ${th}°. Find the angle of refraction (degrees, 2 decimal places).`, r, `n₁ sin i = n₂ sin r gives sin r = sin ${th}°/${n}; r = ${fmtNum(r, 2)}°.`, '°', 'application');
    }
    const theory: [string, string, string[]][] = [
      ['Total internal reflection occurs when light travels from', 'a denser to a rarer medium at an angle greater than the critical angle', ['a rarer to a denser medium at any angle', 'a denser to a rarer medium at any angle', 'any medium at 0° incidence']],
      ['A convex mirror always forms an image that is', 'virtual, erect and diminished', ['real, inverted and magnified', 'real, erect and diminished', 'virtual, inverted and magnified']],
      ['A concave lens always forms an image that is', 'virtual, erect and diminished', ['real, inverted and magnified', 'real, erect and diminished', 'virtual, inverted and magnified']],
      ['The refractive index of a medium depends on', 'the wavelength of light', ['the intensity of light only', 'the area of the surface', 'the mass of the medium']],
      ['Myopia is corrected by using a', 'concave lens', ['convex lens', 'cylindrical lens', 'bifocal lens']],
      ['Hypermetropia is corrected by using a', 'convex lens', ['concave lens', 'cylindrical lens', 'plane glass plate']],
      ['In a prism, the angle of deviation is minimum when', 'the ray passes symmetrically and i = e', ['the angle of incidence is zero', 'the prism is in air only', 'i = 90°']],
      ['The focal length of a plane mirror is', 'infinite', ['zero', 'negative', 'equal to the object distance']],
      ['The colour of light with the longest wavelength in the visible spectrum is', 'red', ['violet', 'green', 'blue']],
      ['The power of a lens is measured in', 'dioptre', ['watt', 'candela', 'joule']],
    ];
    theory.forEach((r) => mm(g, 'Ray optics concepts', `The ${r[0]}:`, r[1], r[2], `Standard result: ${r[1]}.`, 'foundation'));
    void e; void me;
  },

  'phy-7': (g, rng) => {
    const HC = 1240;
    for (let i = 0; i < 40; i++) {
      const lam = rng.pick([200, 250, 300, 400, 450, 500, 600, 620, 800]);
      nm(g, 'Photon energy', `Find the energy of a photon of wavelength ${lam} nm in eV.`, HC / lam, `E = hc/λ = 1240/${lam} eV = ${fmtNum(HC / lam, 3)} eV.`, 'eV', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const lam = rng.pick([200, 250, 300, 400, 500, 600]);
      const phi = rng.pick([1.5, 2.0, 2.2, 2.5, 3.0, 3.2]);
      const K = HC / lam - phi;
      if (K <= 0) continue;
      nm(g, 'Photoelectric equation', `Light of wavelength ${lam} nm falls on a metal of work function ${phi} eV. Find the maximum kinetic energy of the emitted electrons.`, K, `K_max = hc/λ − φ = 1240/${lam} − ${phi} = ${fmtNum(K, 3)} eV.`, 'eV', 'hots');
      nm(g, 'Stopping potential', `Light of wavelength ${lam} nm falls on a metal of work function ${phi} eV. Find the stopping potential.`, K, `eV₀ = K_max = ${fmtNum(K, 3)} eV, so V₀ = ${fmtNum(K, 3)} V.`, 'V', 'hots');
    }
    for (let i = 0; i < 40; i++) {
      const phi = rng.pick([1.5, 2.0, 2.5, 3.0, 4.0, 4.5]);
      nm(g, 'Threshold wavelength', `Find the threshold wavelength for a metal of work function ${phi} eV (in nm).`, HC / phi, `λ₀ = hc/φ = 1240/${phi} = ${fmtNum(HC / phi, 2)} nm.`, 'nm', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const V = rng.pick([25, 50, 100, 225, 400, 900, 625, 1600]);
      nm(g, 'De Broglie wavelength (electron)', `Find the de Broglie wavelength of an electron accelerated through ${V} V (in Å, 3 decimal places).`, 12.27 / Math.sqrt(V), `λ = 12.27/√V Å = 12.27/√${V} = ${fmtNum(12.27 / Math.sqrt(V), 3)} Å.`, 'Å', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const m = rng.int(1, 9), v = rng.int(1, 9) * 100;
      nm(g, 'De Broglie wavelength (particle)', `Find the de Broglie wavelength of a particle of mass ${m} g moving at ${v} m/s.`, h / ((m * 1e-3) * v), `λ = h/(mv) = 6.626×10⁻³⁴/(${m}×10⁻³×${v}) = ${(h / ((m * 1e-3) * v)).toExponential(3)} m.`, 'm', 'hots');
    }
    const theory: [string, string, string[]][] = [
      ['The photoelectric effect shows that light behaves as', 'a stream of particles (photons)', ['a continuous wave only', 'a longitudinal wave', 'a magnetic field']],
      ['Photoelectric emission occurs only when the incident light has', 'frequency above the threshold frequency', ['intensity above a threshold only', 'wavelength above a threshold only', 'any frequency']],
      ['The stopping potential depends on', 'the frequency of incident light', ['the intensity of incident light', 'the area of the metal', 'the distance of the source']],
      ['The photoelectric current is proportional to', 'the intensity of incident light', ['the frequency of incident light', 'the stopping potential', 'the work function']],
      ['The work function of a metal is', 'the minimum energy needed to free an electron from the surface', ['the maximum kinetic energy of a photoelectron', 'the energy of a photon of visible light', 'the binding energy of the nucleus']],
      ['The slope of the graph of maximum kinetic energy against frequency is', 'Planck’s constant h', ['the work function', 'the stopping potential', 'the charge of an electron']],
      ['The threshold frequency depends on', 'the nature of the metal', ['the intensity of light', 'the area of the metal', 'the time of exposure']],
      ['The de Broglie wavelength of a particle is inversely proportional to its', 'momentum', ['charge', 'energy only', 'volume']],
      ['An electron microscope works because electrons', 'have a much shorter de Broglie wavelength than visible light', ['have a larger charge than photons', 'travel faster than light', 'have no wave nature']],
      ['The momentum of a photon of wavelength λ is', 'h/λ', ['hλ', 'h/λ²', 'hc/λ']],
    ];
    theory.forEach((r) => mm(g, 'Dual nature concepts', `The ${r[0]}:`, r[1], r[2], `Standard result: ${r[1]}.`, 'foundation'));
    for (let i = 0; i < 30; i++) {
      const P = rng.int(1, 9) * 10, lam = rng.pick([200, 300, 400, 500, 600, 800]);
      const E = (6.626e-34 * 3e8) / (lam * 1e-9);
      const n = P / E;
      nm(g, 'Number of photons', `A source of power ${P} W emits light of wavelength ${lam} nm. Find the number of photons emitted per second, in units of 10¹⁸ photons/s (2 decimal places).`, n / 1e18, `E = hc/λ = ${E.toExponential(3)} J. n = P/E = ${P}/${E.toExponential(3)} = ${fmtNum(n / 1e18, 2)} × 10¹⁸ photons/s.`, '×10¹⁸ photons/s', 'hots');
    }
  },

  'phy-8': (g, rng) => {
    for (let i = 0; i < 40; i++) {
      const n = rng.int(1, 6);
      nm(g, 'Bohr energy levels', `Find the energy of the electron in the n = ${n} state of a hydrogen atom (in eV, 3 decimal places).`, -13.6 / (n * n), `E_n = −13.6/n² = −13.6/${n}² = ${fmtNum(-13.6 / (n * n), 3)} eV.`, 'eV', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const n1 = rng.int(1, 3), n2 = rng.int(n1 + 1, 5);
      const E = 13.6 * (1 / (n1 * n1) - 1 / (n2 * n2));
      const lam = 1240 / E;
      nm(g, 'Hydrogen spectral lines', `Find the photon energy for a transition from n = ${n2} to n = ${n1} in hydrogen (in eV, 3 decimal places).`, E, `ΔE = 13.6(1/${n1}² − 1/${n2}²) eV = ${fmtNum(E, 3)} eV.`, 'eV', 'hots');
      nm(g, 'Hydrogen spectral lines', `Find the wavelength of the photon emitted in the transition n = ${n2} → n = ${n1} in hydrogen (in nm, 2 decimal places).`, lam, `λ = 1240/ΔE nm = 1240/${fmtNum(E, 3)} = ${fmtNum(lam, 2)} nm.`, 'nm', 'hots');
    }
    for (let i = 0; i < 34; i++) {
      const n = rng.int(2, 7);
      nm(g, 'Number of spectral lines', `An electron in hydrogen jumps from n = ${n} to the ground state. Find the maximum number of spectral lines emitted.`, (n * (n - 1)) / 2, `Maximum lines = n(n − 1)/2 = ${n}×${n - 1}/2 = ${(n * (n - 1)) / 2}.`, '', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const T = rng.pick([2, 4, 5, 8, 10, 20, 30]);
      const t = T * rng.int(1, 4);
      const frac = 0.5 ** (t / T);
      nm(g, 'Radioactive decay', `A radioactive sample has half-life ${T} years. Find the fraction remaining after ${t} years (4 decimal places).`, frac, `N/N₀ = (1/2)^(t/T) = (1/2)^(${t}/${T}) = ${fmtNum(frac, 4)}.`, '', 'application');
    }
    for (let i = 0; i < 40; i++) {
      const A = rng.int(1, 9) * 10, R0 = rng.pick([1, 1.2, 1.3]);
      nm(g, 'Nuclear radius', `Find the radius of a nucleus with mass number ${A} fm (take R₀ = ${R0} fm, 3 decimal places).`, R0 * A ** (1 / 3), `R = R₀A^(1/3) = ${R0}×${A}^(1/3) = ${fmtNum(R0 * A ** (1 / 3), 3)} fm.`, 'fm', 'application');
    }
    for (let i = 0; i < 34; i++) {
      const defect = rng.int(1, 9) / 100;
      nm(g, 'Mass defect and binding energy', `A nucleus has a mass defect of ${defect} u. Find its binding energy in MeV (take 1 u = 931.5 MeV, 2 decimal places).`, defect * 931.5, `BE = Δm × 931.5 = ${defect}×931.5 = ${fmtNum(defect * 931.5, 2)} MeV.`, 'MeV', 'application');
    }
    const theory: [string, string, string[]][] = [
      ['In a Bohr atom, angular momentum of the electron is quantised as', 'nh/2π', ['nh', 'nh/π', 'h/2π only for n = 1']],
      ['The radius of the nth Bohr orbit of hydrogen is proportional to', 'n²', ['n', '1/n', '1/n²']],
      ['The Balmer series of hydrogen lies in the', 'visible region', ['ultraviolet region', 'infrared region', 'X-ray region']],
      ['The Lyman series of hydrogen lies in the', 'ultraviolet region', ['visible region', 'infrared region', 'microwave region']],
      ['In alpha decay, the atomic number decreases by', '2', ['1', '4', '0']],
      ['In beta-minus decay, the atomic number', 'increases by 1', ['decreases by 1', 'decreases by 2', 'stays the same']],
      ['In gamma emission, the atomic number and mass number', 'both stay the same', ['both change', 'only mass number changes', 'only atomic number changes']],
      ['The nuclear force is', 'short range and charge independent', ['long range and charge dependent', 'purely electrostatic', 'always repulsive']],
      ['The SI unit of radioactivity is', 'becquerel', ['curie', 'roentgen', 'gray']],
      ['The half-life of a radioactive substance is the time in which', 'half of the nuclei present decay', ['all nuclei decay', 'one nucleus decays', 'the mass doubles']],
      ['Fusion reactions in the Sun produce energy mainly by', 'combining hydrogen nuclei into helium', ['splitting uranium nuclei', 'beta decay of carbon', 'chemical burning of hydrogen']],
      ['The energy equivalent of 1 u of mass is about', '931.5 MeV', ['9.1 MeV', '93.15 MeV', '9315 MeV']],
    ];
    theory.forEach((r) => mm(g, 'Atoms and nuclei concepts', `The ${r[0]}:`, r[1], r[2], `Standard result: ${r[1]}.`, 'foundation'));
    for (let i = 0; i < 34; i++) {
      const T = rng.pick([2, 4, 5, 8, 10, 20, 30, 50]), N = rng.int(1, 9) * 1e20;
      const lambda = Math.LN2 / T;
      nm(g, 'Radioactive decay law', `A radioactive sample has half-life ${T} years. Find its decay constant in year⁻¹ (4 decimal places).`, lambda, `λ = 0.693/T = 0.693/${T} = ${fmtNum(lambda, 4)} year⁻¹.`, 'year⁻¹', 'application');
      nm(g, 'Activity', `A radioactive sample has decay constant ${fmtNum(lambda, 4)} year⁻¹ and contains ${N.toExponential(0)} nuclei. Find its activity in units of 10¹⁸ decays per year (2 decimal places).`, (lambda * N) / 1e18, `A = λN = ${fmtNum(lambda, 4)}×${N.toExponential(0)} = ${fmtNum((lambda * N) / 1e18, 2)} × 10¹⁸ decays per year.`, '×10¹⁸ year⁻¹', 'hots');
      const n = rng.int(1, 6);
      nm(g, 'Bohr orbit radius', `Find the radius of the n = ${n} Bohr orbit of hydrogen in Å (take r₁ = 0.529 Å, 3 decimal places).`, 0.529 * n * n, `r_n = 0.529 n² Å = 0.529×${n}² = ${fmtNum(0.529 * n * n, 3)} Å.`, 'Å', 'application');
    }
    void k; void e0;
  },

  'phy-9': (g, rng) => {
    const rows: FactRow[] = [
      ['Intrinsic semiconductor', 'Semiconductors', 'A pure semiconductor such as silicon or germanium in which electrons and holes are the only charge carriers.', 'A semiconductor doped with a pentavalent impurity.', 'A material with zero energy gap.', 'A metal with very high conductivity.'],
      ['n-type semiconductor', 'Semiconductors', 'A semiconductor doped with a pentavalent impurity such as phosphorus, where electrons are the majority carriers.', 'A semiconductor doped with a trivalent impurity such as boron.', 'A semiconductor with holes as majority carriers.', 'An insulator with no free carriers.'],
      ['p-type semiconductor', 'Semiconductors', 'A semiconductor doped with a trivalent impurity such as boron, where holes are the majority carriers.', 'A semiconductor doped with a pentavalent impurity.', 'A semiconductor with electrons as majority carriers.', 'A pure semiconductor with no doping.'],
      ['Energy gap of silicon', 'Semiconductors', 'Silicon has a forbidden energy gap of about 1.1 eV at room temperature.', 'Silicon has an energy gap of about 3.0 eV.', 'Silicon has zero energy gap.', 'Silicon has an energy gap of about 0.1 eV.'],
      ['Energy gap of germanium', 'Semiconductors', 'Germanium has a forbidden energy gap of about 0.7 eV at room temperature.', 'Germanium has an energy gap of about 1.1 eV.', 'Germanium has zero energy gap.', 'Germanium has an energy gap of about 5 eV.'],
      ['Depletion region', 'p-n junction', 'The region near a p-n junction that has no mobile charge carriers because electrons and holes have recombined.', 'The region where conduction is maximum.', 'A heavily doped region with many free electrons.', 'The metal contact of a diode.'],
      ['Forward bias of a p-n junction', 'p-n junction', 'The p-side is connected to the positive terminal of the battery, which narrows the depletion layer and allows large current.', 'The p-side is connected to the negative terminal of the battery.', 'The depletion layer widens and current is almost zero.', 'Only the electrons move, not the holes.'],
      ['Reverse bias of a p-n junction', 'p-n junction', 'The p-side is connected to the negative terminal of the battery, which widens the depletion layer and allows only a small leakage current.', 'The p-side is connected to the positive terminal of the battery.', 'A large current flows immediately.', 'The diode resistance becomes very small.'],
      ['Breakdown voltage of a Zener diode', 'p-n junction', 'The voltage at which a Zener diode starts conducting heavily in the reverse direction, used for voltage regulation.', 'The voltage at which it conducts in the forward direction only.', 'The voltage at which the diode emits light.', 'The voltage at which the diode stops conducting in forward bias.'],
      ['Half-wave rectifier', 'Rectifiers', 'A rectifier that uses one diode and conducts during one half of the AC cycle.', 'A rectifier that uses four diodes and conducts during both half cycles.', 'A circuit that changes AC to higher AC voltage.', 'A circuit that stores charge permanently.'],
      ['Full-wave rectifier', 'Rectifiers', 'A rectifier that conducts during both halves of the AC cycle, with a ripple frequency twice the input frequency.', 'A rectifier that conducts during only one half cycle.', 'A rectifier with ripple frequency equal to the input frequency.', 'A circuit that needs a Zener diode only.'],
      ['Ripple factor', 'Rectifiers', 'The ratio of the RMS value of the AC component to the DC component of the rectifier output.', 'The ratio of peak voltage to RMS voltage.', 'The ratio of output power to input power.', 'The ratio of DC output to input frequency.'],
      ['Rectifier efficiency', 'Rectifiers', 'The ratio of DC output power to AC input power, expressed as a percentage.', 'The ratio of AC input power to DC output power.', 'The ratio of output voltage to input current.', 'The ratio of ripple voltage to DC voltage.'],
      ['Photodiode', 'Optoelectronic devices', 'A p-n junction photocell used in reverse bias to detect optical signals by measuring the photocurrent.', 'A diode used in forward bias for voltage regulation.', 'A device that emits light when reverse biased.', 'A diode with no depletion region.'],
      ['Light-emitting diode (LED)', 'Optoelectronic devices', 'A heavily doped p-n junction that emits light when forward biased through recombination of electrons and holes.', 'A diode that works only in reverse bias.', 'A device that converts light into current.', 'A diode that only emits X-rays.'],
      ['Solar cell', 'Optoelectronic devices', 'A p-n junction device that converts light energy into electrical energy by the photovoltaic effect.', 'A device that converts heat into electricity through a thermocouple.', 'A device that stores electricity in a chemical form.', 'A device that converts electricity into light.'],
      ['Transistor current relation', 'Transistors', 'For a transistor, I_E = I_B + I_C.', 'For a transistor, I_B = I_E + I_C.', 'For a transistor, I_C = I_E + I_B.', 'For a transistor, I_E = I_B = I_C.'],
      ['Current gain alpha (α)', 'Transistors', 'The ratio of collector current to emitter current, I_C/I_E, in the common-base configuration.', 'The ratio of collector current to base current in the common-emitter configuration.', 'The ratio of emitter current to collector current.', 'The ratio of base current to emitter current.'],
      ['Current gain beta (β)', 'Transistors', 'The ratio of collector current to base current, I_C/I_B, in the common-emitter configuration.', 'The ratio of collector current to emitter current.', 'The ratio of emitter current to base current.', 'The ratio of base current to collector current.'],
      ['Relation between alpha and beta', 'Transistors', 'β = α/(1 − α).', 'β = α/(1 + α).', 'β = (1 − α)/α.', 'β = 1/α.'],
      ['Transistor as an amplifier', 'Transistors', 'A transistor works as an amplifier when its base-emitter junction is forward biased and its collector-base junction is reverse biased.', 'Both junctions are forward biased.', 'Both junctions are reverse biased.', 'The collector-emitter junction is forward biased and base is open.'],
      ['Common-emitter configuration', 'Transistors', 'The emitter is common to input and output, and the input is applied between base and emitter.', 'The base is common to input and output.', 'The collector is common to input and output.', 'No terminal is common.'],
      ['AND gate', 'Logic gates', 'A logic gate whose output is high only when all inputs are high.', 'A logic gate whose output is high when at least one input is high.', 'A logic gate whose output is the inverse of the input.', 'A gate whose output is always high.'],
      ['OR gate', 'Logic gates', 'A logic gate whose output is high when at least one input is high.', 'A logic gate whose output is high only when all inputs are high.', 'A logic gate that inverts the input.', 'A gate whose output is always low.'],
      ['NOT gate', 'Logic gates', 'A logic gate with one input whose output is the inverse of the input.', 'A gate with two inputs whose output is high only when both are high.', 'A gate whose output equals the input.', 'A gate whose output is always high.'],
      ['NAND gate', 'Logic gates', 'An AND gate followed by a NOT gate; its output is low only when all inputs are high.', 'An OR gate followed by a NOT gate.', 'A gate whose output is always low.', 'A gate that outputs the XOR of inputs.'],
      ['NOR gate', 'Logic gates', 'An OR gate followed by a NOT gate; its output is high only when all inputs are low.', 'An AND gate followed by a NOT gate.', 'A gate whose output is always high.', 'A gate that outputs the XNOR of inputs.'],
      ['XOR gate', 'Logic gates', 'A gate whose output is high when the inputs are different.', 'A gate whose output is high when the inputs are the same.', 'A gate whose output is always low.', 'A gate that inverts one input only.'],
      ['Zener diode as a voltage regulator', 'p-n junction', 'A Zener diode is connected in reverse bias in parallel with the load to keep the output voltage constant.', 'A Zener diode is connected in forward bias in series with the load.', 'A Zener diode is used only in rectifiers.', 'A Zener diode has no breakdown region.'],
      ['Conductivity of a semiconductor with temperature', 'Semiconductors', 'The conductivity of a semiconductor increases with temperature because more electron-hole pairs are generated.', 'The conductivity of a semiconductor decreases with temperature.', 'The conductivity of a semiconductor does not change with temperature.', 'A semiconductor becomes an insulator at high temperature.'],
    ];
    facts(g, rows, 'Electronic devices:');
    for (let i = 0; i < 40; i++) {
      const IB = rng.int(1, 9) * 10, IC = rng.int(1, 9) * 10;
      nm(g, 'Transistor gains', `In a transistor, the base current is ${IB} μA and the collector current is ${IC} μA. Find the current gain β.`, IC / IB, `β = I_C/I_B = ${IC}/${IB} = ${fmtNum(IC / IB, 3)}.`, '', 'application');
      nm(g, 'Transistor gains', `In a transistor, the base current is ${IB} μA and the collector current is ${IC} μA. Find the emitter current in μA.`, IB + IC, `I_E = I_B + I_C = ${IB} + ${IC} = ${IB + IC} μA.`, 'μA', 'application');
      nm(g, 'Transistor gains', `In a transistor, the base current is ${IB} μA and the collector current is ${IC} μA. Find α = I_C/I_E (4 decimal places).`, IC / (IB + IC), `α = I_C/(I_B + I_C) = ${IC}/${IB + IC} = ${fmtNum(IC / (IB + IC), 4)}.`, '', 'application');
    }
    for (let i = 0; i < 34; i++) {
      const IB = rng.int(1, 9) * 10, beta = rng.int(20, 100);
      nm(g, 'Transistor gains', `A transistor has β = ${beta} and base current ${IB} μA. Find the collector current in μA.`, beta * IB, `I_C = βI_B = ${beta}×${IB} = ${beta * IB} μA.`, 'μA', 'application');
      nm(g, 'Transistor gains', `A transistor has β = ${beta} and base current ${IB} μA. Find the emitter current in μA.`, (beta + 1) * IB, `I_E = I_B + I_C = (β + 1)I_B = ${beta + 1}×${IB} = ${(beta + 1) * IB} μA.`, 'μA', 'hots');
    }
    const gates: [string, string, string[]][] = [
      ['a two-input AND gate with inputs 1 and 1', '1', ['0', 'undefined', 'alternates']],
      ['a two-input AND gate with inputs 1 and 0', '0', ['1', 'undefined', 'alternates']],
      ['a two-input OR gate with inputs 0 and 1', '1', ['0', 'undefined', 'alternates']],
      ['a two-input OR gate with inputs 0 and 0', '0', ['1', 'undefined', 'alternates']],
      ['a NOT gate with input 0', '1', ['0', 'undefined', 'alternates']],
      ['a two-input NAND gate with inputs 1 and 1', '0', ['1', 'undefined', 'alternates']],
      ['a two-input NOR gate with inputs 0 and 0', '1', ['0', 'undefined', 'alternates']],
      ['a two-input XOR gate with inputs 1 and 1', '0', ['1', 'undefined', 'alternates']],
      ['a two-input XOR gate with inputs 1 and 0', '1', ['0', 'undefined', 'alternates']],
      ['a two-input XNOR gate with inputs 0 and 1', '0', ['1', 'undefined', 'alternates']],
    ];
    gates.forEach((r) => mm(g, 'Logic gates', `The output of ${r[0]} is:`, r[1], r[2], `Apply the truth table of the gate. The output is ${r[1]}.`, 'application'));
  },
};
