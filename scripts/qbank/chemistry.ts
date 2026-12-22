/* Chemistry question generators — numerical items are computed from the stated data; fact items are curated. */
import { ChapterGen, Rng, facts, fmtNum, type Tier, type FactRow } from './core';

const nm = (g: ChapterGen, topic: string, q: string, v: number, ex: string, unit = '', tier: Tier = 'application'): boolean =>
  g.numerical(topic, q, v, ex, { unit, tier });
const mm = (g: ChapterGen, topic: string, q: string, correct: string, wrong: string[], ex: string, tier: Tier = 'board'): boolean =>
  g.mcq(topic, q, correct, wrong, ex, { tier });

export const CHEMISTRY_GEN: Record<string, (g: ChapterGen, rng: Rng) => void> = {
  'chm-1': (g, rng) => {
    for (let i = 0; i < 44; i++) {
      const mass = rng.int(2, 18), M = rng.pick([40, 58.5, 60, 98, 100, 180]), V = rng.int(1, 5) / 2;
      const moles = mass / M;
      nm(g, 'Molarity', `Dissolve ${mass} g of a solute of molar mass ${M} g/mol in enough water to make ${V} L of solution. Find the molarity.`, moles / V, `n = ${mass}/${M} = ${fmtNum(moles, 4)} mol. M = n/V = ${fmtNum(moles, 4)}/${V} = ${fmtNum(moles / V, 4)} mol/L.`, 'mol/L', 'application');
    }
    for (let i = 0; i < 44; i++) {
      const mass = rng.int(2, 20), M = rng.pick([40, 60, 98, 180]), kg = rng.int(1, 10) / 10;
      const m = mass / M / kg;
      nm(g, 'Molality', `Dissolve ${mass} g of a solute of molar mass ${M} g/mol in ${kg} kg of solvent. Find the molality.`, m, `n = ${mass}/${M} = ${fmtNum(mass / M, 4)} mol. Molality = n/mass of solvent = ${fmtNum(mass / M, 4)}/${kg} = ${fmtNum(m, 4)} mol/kg.`, 'mol/kg', 'application');
    }
    for (let i = 0; i < 44; i++) {
      const n1 = rng.int(1, 5), n2 = rng.int(2, 9);
      nm(g, 'Mole fraction', `A mixture contains ${n1} mol of solute and ${n2} mol of solvent. Find the mole fraction of the solute.`, n1 / (n1 + n2), `x_solute = n₁/(n₁ + n₂) = ${n1}/${n1 + n2} = ${fmtNum(n1 / (n1 + n2), 4)}.`, '', 'application');
      nm(g, 'Raoult’s law', `The vapour pressure of a pure solvent is ${n2 * 10} mm Hg. A non-volatile solute has mole fraction ${fmtNum(n1 / (n1 + n2), 3)}. Find the vapour pressure of the solution.`, n2 * 10 * (1 - n1 / (n1 + n2)), `p = p°x_solvent = ${n2 * 10} × ${fmtNum(1 - n1 / (n1 + n2), 3)} = ${fmtNum(n2 * 10 * (1 - n1 / (n1 + n2)), 2)} mm Hg.`, 'mm Hg', 'application');
    }
    for (let i = 0; i < 44; i++) {
      const w = rng.int(2, 12), M = rng.pick([60, 100, 180]), kg = rng.int(1, 5) / 10, i_ = rng.pick([1, 2, 3]);
      const m = w / M / kg;
      const dTb = i_ * 0.512 * m;
      nm(g, 'Elevation of boiling point', `${w} g of a solute (molar mass ${M} g/mol, van’t Hoff factor ${i_}) is dissolved in ${kg} kg of water. Find the boiling point elevation.`, dTb, `m = ${fmtNum(m, 4)} mol/kg. ΔT_b = iK_bm = ${i_}×0.512×${fmtNum(m, 4)} = ${fmtNum(dTb, 4)} K.`, 'K', 'application');
      nm(g, 'Depression of freezing point', `${w} g of a solute (molar mass ${M} g/mol, van’t Hoff factor ${i_}) is dissolved in ${kg} kg of water. Find the freezing point depression.`, i_ * 1.86 * m, `m = ${fmtNum(m, 4)} mol/kg. ΔT_f = iK_fm = ${i_}×1.86×${fmtNum(m, 4)} = ${fmtNum(i_ * 1.86 * m, 4)} K.`, 'K', 'application');
    }
    for (let i = 0; i < 44; i++) {
      const C = rng.int(1, 9) / 10, T = rng.int(27, 57), i_ = rng.pick([1, 2, 3]);
      const pi = i_ * C * 0.0821 * (T + 273);
      nm(g, 'Osmotic pressure', `A solution has concentration ${C} mol/L and van’t Hoff factor ${i_} at ${T} °C. Find its osmotic pressure.`, pi, `π = iCRT = ${i_}×${C}×0.0821×${T + 273} = ${fmtNum(pi, 3)} atm.`, 'atm', 'application');
    }
    for (let i = 0; i < 44; i++) {
      const mg_ = rng.int(1, 9), kg = rng.int(1, 4);
      nm(g, 'Concentration units', `A solution contains ${mg_} mg of solute in ${kg} kg of solution. Find the concentration in ppm.`, mg_ / kg, `ppm = mass of solute/mass of solution × 10⁶ = ${mg_}×10⁻³/${kg} × 10⁶ = ${mg_ / kg} ppm.`, 'ppm', 'application');
    }
    const theory: [string, string, string[]][] = [
      ['Molarity changes with temperature because', 'the volume of the solution changes with temperature', ['the number of moles changes', 'the molar mass changes', 'the solute evaporates']],
      ['Molality does not change with temperature because', 'it uses the mass of solvent, which does not change with temperature', ['it uses the volume of solution', 'it uses the number of moles of solvent', 'it depends on temperature only']],
      ['A solution showing positive deviation from Raoult’s law has', 'weaker A–B interactions than A–A and B–B interactions', ['stronger A–B interactions than A–A and B–B interactions', 'ideal behaviour', 'no vapour pressure']],
      ['A solution showing negative deviation from Raoult’s law forms', 'a maximum-boiling azeotrope', ['a minimum-boiling azeotrope', 'no azeotrope', 'two separate layers']],
      ['A minimum-boiling azeotrope is formed by a solution showing', 'positive deviation from Raoult’s law', ['negative deviation from Raoult’s law', 'ideal behaviour', 'no deviation']],
      ['A 0.1 m aqueous solution of NaCl boils at a higher temperature than 0.1 m glucose because', 'NaCl dissociates into two ions, so i > 1', ['glucose dissociates into two ions', 'NaCl has a larger molar mass', 'glucose has a smaller van’t Hoff factor than zero']],
      ['The van’t Hoff factor for K₂SO₄ in dilute solution is about', '3', ['1', '2', '4']],
      ['The colligative property used to determine the molar mass of a protein is', 'osmotic pressure', ['boiling point elevation for dilute aqueous solutions', 'relative lowering of vapour pressure at high temperature', 'freezing point depression with a volatile solute']],
      ['Osmotic pressure is preferred for molar mass of macromolecules because', 'it is measurable at room temperature and gives large values for dilute solutions', ['it needs a very concentrated solution', 'it changes the protein structure at once', 'it is independent of concentration']],
      ['Henry’s law states that the partial pressure of a gas is proportional to', 'its mole fraction in the solution', ['its molar mass', 'the volume of the container', 'the temperature only']],
    ];
    theory.forEach((r) => mm(g, 'Solutions concepts', `The ${r[0]}:`, r[1], r[2], `Standard result: ${r[1]}.`, 'foundation'));
  },

  'chm-2': (g, rng) => {
    for (let i = 0; i < 44; i++) {
      const ec = rng.pick([0.34, 0.8, 1.1, 0.76]);
      const ea = rng.pick([-0.44, -0.76, -0.25, -0.13]);
      nm(g, 'Cell potential', `For a cell, E°(cathode) = ${ec} V and E°(anode) = ${ea} V. Find E°cell.`, ec - ea, `E°cell = E°cathode − E°anode = ${ec} − (${ea}) = ${fmtNum(ec - ea, 2)} V.`, 'V', 'application');
    }
    for (let i = 0; i < 44; i++) {
      const E0 = rng.pick([0.76, 1.1, 0.34, 1.2]), n = rng.pick([1, 2]), Q = rng.pick([10, 100, 0.1, 1000]);
      const E = E0 - (0.0591 / n) * Math.log10(Q);
      nm(g, 'Nernst equation', `A cell has E° = ${E0} V and n = ${n}. At 298 K, the reaction quotient Q = ${Q}. Find the cell potential E.`, E, `E = E° − (0.0591/n)log Q = ${E0} − (0.0591/${n})×log ${Q} = ${fmtNum(E, 4)} V.`, 'V', 'hots');
    }
    for (let i = 0; i < 44; i++) {
      const E0 = rng.pick([0.34, 0.59, 0.76, 0.8, 1.1]), n = rng.pick([1, 2]);
      const logK = (n * E0) / 0.0591;
      nm(g, 'Equilibrium constant from EMF', `A cell has E°cell = ${E0} V and n = ${n} at 298 K. Find log₁₀ Kc.`, logK, `At equilibrium E° = (0.0591/n) log K_c, so log K_c = nE°/0.0591 = ${n}×${E0}/0.0591 = ${fmtNum(logK, 3)}.`, '', 'hots');
    }
    for (let i = 0; i < 44; i++) {
      const n = rng.pick([1, 2, 3]), E0 = rng.pick([0.34, 0.59, 0.76, 1.1, 1.5]);
      nm(g, 'Gibbs energy and EMF', `A cell has E°cell = ${E0} V and n = ${n} (F = 96500 C/mol). Find ΔG° in kJ/mol.`, (-n * 96500 * E0) / 1000, `ΔG° = −nFE° = −${n}×96500×${E0} = −${fmtNum((n * 96500 * E0) / 1000, 2)} kJ/mol.`, 'kJ/mol', 'application');
    }
    for (let i = 0; i < 44; i++) {
      const I = rng.int(1, 9), t = rng.int(1, 9) * 600, M = rng.pick([63.5, 108, 27, 56]), n = rng.pick([1, 2, 3]);
      const m = (M * I * t) / (n * 96500);
      nm(g, 'Faraday’s laws of electrolysis', `A current of ${I} A flows for ${t} s through a salt of a metal of molar mass ${M} g/mol (n = ${n}). Find the mass deposited.`, m, `m = MIt/(nF) = ${M}×${I}×${t}/(${n}×96500) = ${fmtNum(m, 4)} g.`, 'g', 'hots');
    }
    for (let i = 0; i < 44; i++) {
      const I = rng.int(1, 9), t = rng.int(1, 9) * 100;
      nm(g, 'Charge and moles of electrons', `A current of ${I} A flows for ${t} s. Find the charge passed.`, I * t, `Q = It = ${I}×${t} = ${I * t} C.`, 'C', 'application');
      nm(g, 'Charge and moles of electrons', `A current of ${I} A flows for ${t} s. Find the moles of electrons passed (F = 96500 C/mol, 5 decimal places).`, (I * t) / 96500, `n(e⁻) = Q/F = ${I * t}/96500 = ${fmtNum((I * t) / 96500, 5)} mol.`, 'mol', 'hots');
    }
    for (let i = 0; i < 44; i++) {
      const kappa = rng.int(1, 9) * 1e-2, M = rng.int(1, 9) * 10;
      nm(g, 'Molar conductivity', `A solution has conductivity ${fmtNum(kappa * 100)} × 10⁻² S/cm and concentration ${M} × 10⁻³ mol/L. Find its molar conductivity in S cm²/mol.`, (kappa * 1000) / M, `Λm = κ×1000/M = ${fmtNum(kappa, 4)}×1000/${M} = ${fmtNum((kappa * 1000) / M, 3)} S cm²/mol.`, 'S cm²/mol', 'hots');
    }
    const theory: [string, string, string[]][] = [
      ['In a galvanic cell, oxidation occurs at the', 'anode', ['cathode', 'salt bridge', 'voltmeter']],
      ['In an electrolytic cell, reduction occurs at the', 'cathode', ['anode', 'salt bridge', 'power source']],
      ['E°cell is an intensive property because', 'it does not depend on the amount of substance', ['it depends on the number of electrons', 'it is measured in joules', 'it changes when the equation is multiplied by 2']],
      ['If the cell reaction is multiplied by 2, ΔG°', 'doubles', ['halves', 'stays the same', 'becomes zero']],
      ['The salt bridge in a galvanic cell', 'maintains electrical neutrality and completes the circuit', ['carries electrons between the electrodes', 'increases the EMF above E°', 'prevents the flow of ions']],
      ['For a spontaneous cell reaction, ΔG is', 'negative', ['positive', 'zero always', 'infinite']],
      ['The SI unit of conductivity is', 'S/m', ['Ω m', 'S m²/mol', 'C/mol']],
      ['Molar conductivity increases on dilution because', 'the degree of dissociation and the volume per mole increase', ['the number of ions decreases', 'the conductivity decreases', 'the temperature falls']],
      ['A cell with E°cell > 0 has Kc', 'greater than 1', ['less than 1', 'equal to 1', 'zero']],
      ['Hydrogen gas is liberated at the cathode during electrolysis of water because', 'H⁺ or water is reduced at the cathode', ['OH⁻ is oxidised there', 'the cathode is positively charged', 'hydrogen is an oxidising agent']],
    ];
    theory.forEach((r) => mm(g, 'Electrochemistry concepts', `The ${r[0]}:`, r[1], r[2], `Standard result: ${r[1]}.`, 'foundation'));
  },

  'chm-3': (g, rng) => {
    for (let i = 0; i < 44; i++) {
      const k = rng.int(1, 9) / 1000, t = rng.int(1, 9) * 100;
      nm(g, 'First order half-life', `A first-order reaction has rate constant k = ${k} s⁻¹. Find its half-life (2 decimal places).`, 0.693 / k, `t½ = 0.693/k = 0.693/${k} = ${fmtNum(0.693 / k, 2)} s.`, 's', 'application');
      const a = rng.int(2, 9), remaining = rng.int(1, a - 1);
      nm(g, 'First order integrated rate law', `For a first-order reaction, the initial concentration is ${a} mol/L and after time t it is ${remaining} mol/L. Find the value of kt used in the integrated equation (2 decimal places).`, 2.303 * Math.log10(a / remaining), `kt = 2.303 log([A]₀/[A]) = 2.303 log(${a}/${remaining}) = ${fmtNum(2.303 * Math.log10(a / remaining), 3)}.`, '', 'hots');
    }
    for (let i = 0; i < 44; i++) {
      const k = rng.int(1, 9) / 100, a = rng.int(1, 9);
      nm(g, 'Zero order kinetics', `A zero-order reaction has k = ${k} mol L⁻¹ s⁻¹ and initial concentration ${a} mol/L. Find the time for complete reaction.`, a / k, `For zero order, [A] = [A]₀ − kt. At completion [A] = 0, so t = [A]₀/k = ${a}/${k} = ${fmtNum(a / k, 2)} s.`, 's', 'application');
      nm(g, 'Second order half-life', `A second-order reaction has k = ${k} L mol⁻¹ s⁻¹ and initial concentration ${a} mol/L. Find the half-life.`, 1 / (k * a), `For second order, t½ = 1/(k[A]₀) = 1/(${k}×${a}) = ${fmtNum(1 / (k * a), 2)} s.`, 's', 'hots');
    }
    for (let i = 0; i < 44; i++) {
      const k1 = rng.int(1, 9) * 1e-3, k2 = k1 * rng.int(2, 8), T1 = rng.int(300, 320), T2 = T1 + rng.int(10, 20);
      const Ea = (2.303 * 8.314 * Math.log10(k2 / k1)) / (1 / T1 - 1 / T2);
      nm(g, 'Arrhenius equation', `For a reaction, k₁ = ${k1.toExponential(1)} s⁻¹ at ${T1} K and k₂ = ${k2.toExponential(1)} s⁻¹ at ${T2} K. Find the activation energy in kJ/mol (2 decimal places).`, Ea / 1000, `log(k₂/k₁) = Ea/(2.303R)(1/T₁ − 1/T₂). Ea = 2.303×8.314×log(${fmtNum(k2 / k1, 2)})/(1/${T1} − 1/${T2}) = ${fmtNum(Ea / 1000, 2)} kJ/mol.`, 'kJ/mol', 'hots');
    }
    for (let i = 0; i < 44; i++) {
      const Ea = rng.int(40, 120), T = rng.int(300, 400);
      const f = Math.exp(-(Ea * 1000) / (8.314 * T));
      nm(g, 'Arrhenius fraction', `A reaction has activation energy ${Ea} kJ/mol at ${T} K. Find the fraction of collisions with energy above Ea, exp(−Ea/RT) (6 decimal places).`, f, `e^(−Ea/RT) = exp(−${Ea * 1000}/(8.314×${T})) = ${fmtNum(f, 6)}.`, '', 'hots');
    }
    for (let i = 0; i < 44; i++) {
      const n = rng.pick([1, 2, 3]), rate = rng.int(2, 9), conc = rng.int(1, 5);
      nm(g, 'Rate law', `For a reaction, rate = k[A]^${n} with k = ${rate} and [A] = ${conc} mol/L. Find the rate.`, rate * conc ** n, `Rate = ${rate}×${conc}^${n} = ${rate * conc ** n} mol L⁻¹ s⁻¹.`, 'mol L⁻¹ s⁻¹', 'application');
    }
    const theory: [string, string, string[]][] = [
      ['The unit of the rate constant for a first-order reaction is', 's⁻¹', ['mol L⁻¹ s⁻¹', 'L mol⁻¹ s⁻¹', 'mol² L⁻² s⁻¹']],
      ['The unit of the rate constant for a zero-order reaction is', 'mol L⁻¹ s⁻¹', ['s⁻¹', 'L mol⁻¹ s⁻¹', 'L² mol⁻² s⁻¹']],
      ['The unit of the rate constant for a second-order reaction is', 'L mol⁻¹ s⁻¹', ['s⁻¹', 'mol L⁻¹ s⁻¹', 'mol² L⁻¹ s⁻¹']],
      ['Order of a reaction is determined by', 'experiment', ['the balanced chemical equation always', 'the molecularity', 'the temperature only']],
      ['Molecularity of a reaction is', 'the number of reactant molecules taking part in an elementary step', ['the sum of powers in the rate law always', 'always equal to the order', 'always zero']],
      ['The half-life of a first-order reaction is', 'independent of the initial concentration', ['proportional to the initial concentration', 'inversely proportional to the initial concentration', 'proportional to the square of concentration']],
      ['The rate of a reaction generally increases with temperature because', 'the fraction of molecules with energy above Ea increases', ['the activation energy increases', 'the concentration decreases', 'the collision frequency becomes zero']],
      ['A catalyst increases the rate of a reaction by', 'lowering the activation energy', ['increasing the activation energy', 'changing the enthalpy of reaction', 'increasing the equilibrium constant']],
      ['For a first-order reaction, a plot of ln[A] against time is', 'a straight line with negative slope', ['a straight line with positive slope', 'a parabola', 'a horizontal line']],
      ['The rate of a zero-order reaction', 'is independent of the concentration of the reactant', ['doubles when concentration doubles', 'is proportional to [A]²', 'becomes zero when concentration is high']],
    ];
    theory.forEach((r) => mm(g, 'Kinetics concepts', `The ${r[0]}:`, r[1], r[2], `Standard result: ${r[1]}.`, 'foundation'));
  },

  'chm-4': (g, rng) => {
    const rows: FactRow[] = [
      ['Transition elements', 'd-block', 'Elements of the d-block that have partially filled d orbitals in their atoms or common ions and show typical metallic and variable oxidation-state behaviour.', 'Elements of the s-block that form only ionic compounds.', 'Elements of the p-block with completely filled d orbitals.', 'Only the lanthanoids.'],
      ['Lanthanoid contraction', 'f-block', 'The steady decrease in atomic and ionic radii across the lanthanoid series due to poor shielding by 4f electrons.', 'The increase in radius across the actinoids.', 'The decrease in radius across the p-block.', 'The increase in radius from Sc to Zn.'],
      ['Mischmetal', 'f-block', 'An alloy of rare-earth elements (about 95% lanthanoids) used in cigarette lighters and flame-throwing devices.', 'A compound of iron and chromium.', 'A platinum-group catalyst.', 'A pure lanthanoid metal.'],
      ['Cerium(IV)', 'f-block', 'Ce⁴⁺ is a strong oxidising agent and readily changes to the stable Ce³⁺ state in solution.', 'Ce⁴⁺ is a strong reducing agent.', 'Cerium shows only the +2 state.', 'Cerium does not form +4 ions.'],
      ['Potassium permanganate in acid', 'd-block compounds', 'Acidified KMnO₄ acts as a strong oxidising agent and Mn(VII) is reduced to Mn²⁺ (colourless).', 'Acidified KMnO₄ is reduced to MnO₂ (brown) only.', 'KMnO₄ is a reducing agent in acid.', 'KMnO₄ does not change colour in acid.'],
      ['Potassium dichromate in acid', 'd-block compounds', 'Acidified K₂Cr₂O₇ is a strong oxidising agent and Cr(VI) is reduced to Cr³⁺ (green).', 'Cr(VI) is reduced to Cr²⁺ (blue) only.', 'K₂Cr₂O₇ is a reducing agent in acid.', 'The colour changes from green to orange.'],
      ['Interstitial compounds', 'd-block', 'Compounds formed when small atoms such as H, C or N occupy interstitial sites in a metal lattice; they are hard and retain metallic conductivity.', 'Compounds formed by ions occupying lattice points only.', 'Compounds that are always soft and non-conducting.', 'Compounds of only noble gases.'],
      ['Alloy formation by transition metals', 'd-block', 'Transition metals form alloys readily because their atomic radii are similar and metallic bonding allows atoms of different metals to replace one another.', 'Transition metals cannot form alloys.', 'Alloys form only when radii differ widely.', 'Alloys contain only non-metals.'],
      ['Colour of transition-metal ions', 'd-block', 'The colour arises from d–d electronic transitions between split d orbitals in a partly filled d subshell.', 'It arises from s–s transitions in filled s orbitals.', 'It is due to completely empty d orbitals.', 'It appears only in d⁰ ions.'],
      ['Paramagnetism of transition-metal ions', 'd-block', 'It arises from the presence of unpaired d electrons in the ion.', 'It arises from completely paired electrons.', 'It appears only in d¹⁰ ions.', 'It is due to paired s electrons.'],
      ['Zinc as a transition element', 'd-block', 'Zinc is not a typical transition metal because Zn²⁺ has a completely filled 3d¹⁰ configuration.', 'Zinc is the most typical transition metal.', 'Zinc shows variable oxidation states up to +6.', 'Zinc ions are strongly coloured.'],
      ['Chromium oxidation states', 'd-block', 'Chromium shows oxidation states from +2 to +6; the most stable are +3 and +6.', 'Chromium shows only +2 and +3.', 'Chromium does not form Cr(VI) compounds.', 'Chromium shows only the zero oxidation state.'],
      ['Actinoid oxidation states', 'f-block', 'The actinoids show a wider range of oxidation states than the lanthanoids, with +3 being common but +4, +5 and +6 also important.', 'The actinoids show only the +3 oxidation state.', 'The actinoids show only the +2 state.', 'The actinoids show no +3 state.'],
      ['Lanthanoids in +3 state', 'f-block', 'Most lanthanoids form the +3 ion, with partly filled 4f orbitals that are shielded from the environment.', 'Most lanthanoids form only +2 ions.', 'Lanthanoid +3 ions have completely filled 4f orbitals always.', 'Lanthanoids do not form +3 ions.'],
      ['Lanthanoid series general electronic configuration', 'f-block', 'The lanthanoids have the general configuration [Xe] 4f¹⁻¹⁴ 5d⁰⁻¹ 6s².', '[Xe] 3d¹⁻¹⁰ 4s².', '[Ar] 4s² 3d¹⁰.', '[Xe] 5f¹⁻¹⁴ 6d⁰⁻¹ 7s² always.'],
      ['Ionisation enthalpy across the 3d series', 'd-block', 'It increases overall from Sc to Zn, with irregular variations because of changes in shielding and exchange energy.', 'It decreases steadily from Sc to Zn.', 'It is zero for all 3d elements.', 'It is the same for every 3d element.'],
      ['Scandium(Sc)', 'd-block', 'Scandium is a d-block element but its +3 ion has a noble-gas d⁰ configuration, so it is often not counted as a typical transition metal.', 'Scandium has a partly filled d subshell in Sc³⁺.', 'Scandium is an f-block element.', 'Scandium shows only the +2 state.'],
      ['Catalytic activity of transition metals', 'd-block', 'Transition metals are good catalysts because they show variable oxidation states and provide surfaces for adsorption.', 'Transition metals are poor catalysts because they have filled d orbitals.', 'Transition metals cannot adsorb gases.', 'Transition metals show only one oxidation state.'],
    ];
    facts(g, rows, 'd- and f-block:');
    const confs: [string, number, string][] = [
      ['d¹', 1, 'One unpaired electron gives μ = √(1×3) = 1.73 BM.'],
      ['d²', 2, 'Two unpaired electrons give μ = √(2×4) = 2.83 BM.'],
      ['d³', 3, 'Three unpaired electrons give μ = √(3×5) = 3.87 BM.'],
      ['d⁴', 4, 'Four unpaired electrons give μ = √(4×6) = 4.90 BM.'],
      ['d⁵', 5, 'Five unpaired electrons give μ = √(5×7) = 5.92 BM.'],
      ['d⁶', 4, 'High-spin d⁶ has four unpaired electrons (after pairing one pair): μ = √(4×6) = 4.90 BM.'],
    ];
    confs.forEach((r) => {
      for (let i = 0; i < 2; i++) {
        nm(g, 'Magnetic moment', `Find the spin-only magnetic moment for ${r[0]} in Bohr magnetons (2 decimal places).`, Math.sqrt(r[1] * (r[1] + 2)), r[2], 'BM', 'application');
      }
    });
    const ox: [string, string, string[]][] = [
      ['KMnO₄', '+7', ['+6', '+4', '+2']],
      ['K₂Cr₂O₇', '+6', ['+7', '+3', '+2']],
      ['CrO₃', '+6', ['+3', '+2', '+4']],
      ['MnO₂', '+4', ['+2', '+7', '+6']],
      ['Fe₂O₃', '+3', ['+2', '+4', '+6']],
      ['K₂CrO₄', '+6', ['+7', '+3', '+2']],
      ['Na₂Cr₂O₇', '+6', ['+3', '+7', '+2']],
      ['MnO₄²⁻', '+6', ['+7', '+4', '+2']],
    ];
    ox.forEach((r) => mm(g, 'Oxidation states', `The oxidation state of the transition metal in ${r[0]} is:`, r[1], r[2], `Assign the usual oxidation states to O (−2), K (+1), Na (+1) and balance the charge to get ${r[1]}.`, 'application'));
  },

  'chm-5': (g, rng) => {
    const rows: FactRow[] = [
      ['Ligand', 'Coordination compounds', 'A species that donates one or more electron pairs to a central metal ion to form a coordinate bond.', 'A central metal ion that accepts electron pairs.', 'A species that always carries a positive charge.', 'The water of crystallisation in a salt.'],
      ['Coordination number', 'Coordination compounds', 'The number of donor atoms directly bonded to the central metal ion in a complex.', 'The total number of ligands in the whole compound.', 'The oxidation state of the metal.', 'The number of isomer forms.'],
      ['Chelate ligand', 'Coordination compounds', 'A polydentate ligand that forms a ring of atoms with the central metal ion, such as ethylenediamine.', 'A monodentate ligand such as Cl⁻.', 'A ligand that cannot bind the metal at two points.', 'A neutral molecule that only accepts electrons.'],
      ['Ambidentate ligand', 'Coordination compounds', 'A ligand that can bind through either of two different donor atoms, such as NO₂⁻ or SCN⁻.', 'A ligand that binds only through one fixed atom.', 'A ligand with six donor atoms.', 'A ligand that cannot coordinate.'],
      ['Homoleptic complex', 'Coordination compounds', 'A complex in which all ligands are identical, such as [Co(NH₃)₆]³⁺.', 'A complex with two or more different types of ligands.', 'A complex with no ligand.', 'A complex with only water ligands always.'],
      ['Heteroleptic complex', 'Coordination compounds', 'A complex that contains more than one kind of ligand, such as [Co(NH₃)₄Cl₂]⁺.', 'A complex with all identical ligands.', 'A complex with only one metal ion and no ligands.', 'A complex with zero charge always.'],
      ['Spectrochemical series', 'Coordination compounds', 'The arrangement of ligands in order of increasing field strength, such as I⁻ < Br⁻ < Cl⁻ < F⁻ < H₂O < NH₃ < CN⁻ < CO.', 'The order of increasing oxidation states of metals.', 'The order of boiling points of complexes.', 'The order of atomic radii of metals.'],
      ['Crystal field splitting (Δ₀)', 'Coordination compounds', 'The energy gap between the split t₂g and eg sets of d orbitals in an octahedral crystal field.', 'The energy released on forming a complex.', 'The difference between two oxidation states.', 'The energy of a photon emitted by the metal ion only.'],
      ['Low-spin complex', 'Coordination compounds', 'A complex in which Δ₀ is large compared with pairing energy, so electrons pair in t₂g before occupying eg.', 'A complex in which Δ₀ is very small.', 'A complex with only eg electrons.', 'A complex with no d electrons.'],
      ['High-spin complex', 'Coordination compounds', 'A complex in which Δ₀ is small compared with pairing energy, so electrons occupy eg before pairing in t₂g.', 'A complex with a large Δ₀.', 'A complex with only paired electrons.', 'A complex with no magnetic moment.'],
      ['Werner’s primary valence', 'Coordination compounds', 'The oxidation state of the central metal, satisfied by negative ions.', 'The number of coordinate bonds in the complex.', 'The number of ligand rings.', 'The number of water molecules in the lattice.'],
      ['Werner’s secondary valence', 'Coordination compounds', 'The coordination number of the metal, satisfied by ligands in fixed geometric directions.', 'The positive oxidation number of the metal.', 'The number of free ions in solution.', 'The number of colour bands in the spectrum.'],
      ['Ionisation isomerism', 'Coordination compounds', 'Isomerism in which the counter ion and a ligand exchange places, as in [Co(NH₃)₅SO₄]Br and [Co(NH₃)₅Br]SO₄.', 'Isomerism from different spatial arrangement around the metal.', 'Isomerism from ligand binding through different donor atoms.', 'Isomerism from optical activity only.'],
      ['Linkage isomerism', 'Coordination compounds', 'Isomerism shown by ambidentate ligands that can bind through different donor atoms, such as NO₂⁻ and ONO⁻.', 'Isomerism from exchange of counter ion and ligand.', 'Isomerism from mirror images.', 'Isomerism from different coordination numbers.'],
      ['Geometrical isomerism', 'Coordination compounds', 'Isomerism in which ligands occupy different positions, such as cis and trans forms of [Pt(NH₃)₂Cl₂].', 'Isomerism from ligand exchange with the counter ion.', 'Isomerism from ambidentate ligands only.', 'Isomerism from the spin state only.'],
      ['Optical isomerism', 'Coordination compounds', 'Isomerism in which a complex and its mirror image are non-superimposable, as in [Co(en)₃]³⁺.', 'Isomerism from cis and trans positions.', 'Isomerism from exchange of counter ions.', 'Isomerism from different oxidation states.'],
      ['VBT hybridisation of [Ni(CN)₄]²⁻', 'Coordination compounds', 'It is square planar with dsp² hybridisation of Ni(II), and it is diamagnetic.', 'It is tetrahedral with sp³ hybridisation and paramagnetic.', 'It is octahedral with sp³d² hybridisation.', 'It is linear with sp hybridisation.'],
      ['Geometry of a 6-coordinate complex', 'Coordination compounds', 'A coordination number of 6 usually gives octahedral geometry.', 'A coordination number of 6 usually gives tetrahedral geometry.', 'A coordination number of 6 usually gives square planar geometry.', 'A coordination number of 6 usually gives linear geometry.'],
    ];
    facts(g, rows, 'Coordination compounds:');
    const ox: [string, string, string[]][] = [
      ['[Fe(CN)₆]³⁻', '+3', ['+2', '+6', '+1']],
      ['[Fe(CN)₆]⁴⁻', '+2', ['+3', '+4', '+6']],
      ['[Cu(NH₃)₄]²⁺', '+2', ['+1', '+4', '+3']],
      ['[Co(NH₃)₆]³⁺', '+3', ['+6', '+2', '+1']],
      ['[Ni(CO)₄]', '0', ['+4', '+2', '−4']],
      ['[Pt(NH₃)₂Cl₂]', '+2', ['+4', '+1', '0']],
      ['[Ni(CN)₄]²⁻', '+2', ['+4', '0', '+3']],
      ['[Cr(H₂O)₆]³⁺', '+3', ['+6', '+2', '0']],
    ];
    ox.forEach((r) => mm(g, 'Oxidation state in complexes', `The oxidation state of the metal in ${r[0]} is:`, r[1], r[2], `Balance the ligand charges and the overall charge to find ${r[1]}.`, 'application'));
    for (let i = 0; i < 44; i++) {
      const n = rng.int(1, 5);
      nm(g, 'Magnetic moment of complexes', `A complex ion has ${n} unpaired d electrons. Find its spin-only magnetic moment in BM (2 decimal places).`, Math.sqrt(n * (n + 2)), `μ = √(n(n + 2)) = √(${n}×${n + 2}) = ${fmtNum(Math.sqrt(n * (n + 2)), 2)} BM.`, 'BM', 'hots');
    }
    const geom: [string, string, string[]][] = [
      ['[Co(NH₃)₆]³⁺', 'octahedral', ['tetrahedral', 'square planar', 'linear']],
      ['[Ni(CO)₄]', 'tetrahedral', ['square planar', 'octahedral', 'linear']],
      ['[Ni(CN)₄]²⁻', 'square planar', ['tetrahedral', 'octahedral', 'trigonal bipyramidal']],
      ['[Ag(NH₃)₂]⁺', 'linear', ['octahedral', 'tetrahedral', 'square planar']],
    ];
    geom.forEach((r) => mm(g, 'Geometry', `The geometry of ${r[0]} is:`, r[1], r[2], `Count the coordination number and use the crystal-field/VBT guide: ${r[0]} is ${r[1]}.`, 'application'));
  },

  'chm-6': (g) => {
    const rows: FactRow[] = [
      ['SN1 reaction', 'Haloalkanes', 'A nucleophilic substitution that proceeds through a carbocation intermediate and is favoured by tertiary halides and polar protic solvents.', 'A one-step substitution with a transition state and inversion only.', 'A reaction that proceeds through a carbanion intermediate.', 'A substitution favoured by primary halides and strong bases.'],
      ['SN2 reaction', 'Haloalkanes', 'A one-step nucleophilic substitution in which the nucleophile attacks from the back side and inverts the configuration.', 'A two-step reaction through a carbocation.', 'A reaction that gives retention of configuration only.', 'A reaction that is fastest for tertiary halides.'],
      ['Order of SN1 reactivity', 'Haloalkanes', 'Tertiary > secondary > primary > methyl halides because carbocation stability decreases in that order.', 'Methyl > primary > secondary > tertiary halides.', 'Primary > tertiary > secondary halides.', 'All alkyl halides react at the same rate.'],
      ['Order of SN2 reactivity', 'Haloalkanes', 'Methyl > primary > secondary > tertiary halides because steric hindrance increases in that order.', 'Tertiary > secondary > primary > methyl halides.', 'Primary > methyl > tertiary halides.', 'All alkyl halides react at the same rate.'],
      ['Wurtz reaction', 'Haloalkanes', 'Two molecules of an alkyl halide react with sodium in dry ether to give a higher symmetrical alkane.', 'An alkyl halide reacts with aqueous NaOH to give an alcohol.', 'An alkyl halide reacts with KOH in ethanol to give an alkene.', 'An alkyl halide reacts with Mg in dry ether to give a Grignard reagent.'],
      ['Wurtz–Fittig reaction', 'Haloalkanes', 'An aryl halide reacts with an alkyl halide and sodium in dry ether to give an alkylbenzene.', 'Two aryl halides react with sodium to give biphenyl.', 'An aryl halide reacts with chlorine in sunlight.', 'An alkyl halide reacts with NaOH to give an ether.'],
      ['Finkelstein reaction', 'Haloalkanes', 'An alkyl chloride or bromide is converted to the alkyl iodide by heating with acetone and NaI.', 'An alkyl halide is converted to an alcohol using aqueous NaOH.', 'An alkyl halide is converted to an alkene using alcoholic KOH.', 'An aryl halide is converted to phenol.'],
      ['Swarts reaction', 'Haloalkanes', 'An alkyl chloride is converted to the alkyl fluoride by heating with a metal fluoride such as Hg₂F₂.', 'An alkyl fluoride is converted to an alkyl iodide.', 'An alkyl halide is converted to a nitrile using KCN.', 'An alkyl halide is converted to an amine using NH₃.'],
      ['Alkaline hydrolysis of haloalkanes', 'Haloalkanes', 'Heating an alkyl halide with aqueous KOH gives the corresponding alcohol by nucleophilic substitution.', 'Heating with alcoholic KOH gives an alcohol.', 'Heating with KCN gives an alcohol.', 'Heating with dry ether gives an alcohol.'],
      ['Dehydrohalogenation of haloalkanes', 'Haloalkanes', 'Heating an alkyl halide with alcoholic KOH eliminates HX and gives an alkene; Saytzeff’s rule predicts the major alkene.', 'Heating with aqueous KOH gives an alkene.', 'Heating with NaI in acetone gives an alkene.', 'Heating with Mg in ether gives an alkene.'],
      ['Saytzeff’s rule', 'Haloalkanes', 'In dehydrohalogenation, the more substituted (more stable) alkene is formed as the major product.', 'The least substituted alkene is always the major product.', 'The major product is always the cis alkene.', 'Dehydrohalogenation gives no alkene.'],
      ['Markovnikov’s rule', 'Haloalkanes', 'In addition of HX to an unsymmetrical alkene, the hydrogen attaches to the carbon with more hydrogen atoms and X to the more substituted carbon.', 'Hydrogen attaches to the more substituted carbon.', 'The addition gives only the anti-Markovnikov product in all cases.', 'HX does not add to alkenes.'],
      ['Anti-Markovnikov addition (peroxide effect)', 'Haloalkanes', 'In the presence of peroxide, HBr adds to an unsymmetrical alkene so that Br attaches to the less substituted carbon through a free-radical mechanism.', 'HBr adds to give the Markovnikov product with peroxide.', 'HCl shows a strong peroxide effect.', 'The peroxide effect is an ionic mechanism.'],
      ['Grignard reagent formation', 'Haloalkanes', 'An alkyl halide reacts with magnesium in dry ether to form an alkylmagnesium halide (Grignard reagent).', 'An alkyl halide reacts with magnesium in water to form an alcohol.', 'An alkyl halide reacts with magnesium in ethanol to form an alkane.', 'An aryl halide never forms a Grignard reagent.'],
      ['Aryl halides and nucleophilic substitution', 'Haloarenes', 'Aryl halides are much less reactive than alkyl halides towards nucleophilic substitution because of partial double-bond character of the C–X bond and sp² hybridisation.', 'Aryl halides are more reactive than tertiary alkyl halides.', 'Aryl halides undergo SN2 reactions very easily.', 'The C–Cl bond in chlorobenzene is longer and weaker than in CH₃Cl.'],
      ['Chlorobenzene with NaOH at high temperature', 'Haloarenes', 'Chlorobenzene with NaOH at 623 K under high pressure gives sodium phenoxide, which on acidification gives phenol.', 'Chlorobenzene with NaOH at room temperature gives phenol at once.', 'Chlorobenzene does not react with NaOH under any condition.', 'Chlorobenzene with NaOH gives benzene directly.'],
      ['Dichloromethane (CH₂Cl₂)', 'Haloalkanes', 'Dichloromethane is used as a solvent and propellant, and as a starting material for the manufacture of many compounds.', 'Dichloromethane is used as an anaesthetic in modern surgery.', 'Dichloromethane is used mainly as a refrigerant and is non-toxic.', 'Dichloromethane is an ionic compound.'],
      ['DDT', 'Environmental effects', 'DDT is a persistent organochlorine pesticide that accumulates in the food chain and causes environmental harm.', 'DDT is a harmless biodegradable pesticide.', 'DDT is an organometallic compound.', 'DDT is used mainly as a fuel additive.'],
      ['Freons', 'Environmental effects', 'Chlorofluorocarbons such as CCl₂F₂ are stable, non-flammable refrigerants that damage the ozone layer.', 'Freons are biodegradable and safe for the ozone layer.', 'Freons are organometallic compounds.', 'Freons are used as fire extinguishers only.'],
      ['Chirality and optical activity of haloalkanes', 'Haloalkanes', 'A haloalkane with a carbon bearing four different groups is chiral and rotates the plane of polarised light.', 'Every alkyl halide is chiral.', 'A chiral molecule is always superimposable on its mirror image.', 'A carbon with two identical groups is a chiral centre.'],
      ['IUPAC name of CH₃CH₂CH₂Cl', 'Haloalkanes', '1-Chloropropane.', '2-Chloropropane.', 'Propyl chloride is not a valid common name.', '3-Chloropropane.'],
      ['IUPAC name of CH₃CHClCH₂CH₃', 'Haloalkanes', '2-Chlorobutane.', '1-Chlorobutane.', '3-Chlorobutane.', '2-Chloropropane.'],
      ['Tertiary alkyl halide hydrolysis rate', 'Haloalkanes', 'tert-Butyl chloride hydrolyses much faster than n-butyl chloride with aqueous KOH because it forms a stable tertiary carbocation via SN1.', 'n-Butyl chloride hydrolyses faster because it has less steric hindrance.', 'Both hydrolyse at exactly the same rate.', 'tert-Butyl chloride does not hydrolyse at all.'],
    ];
    facts(g, rows, 'Haloalkanes and haloarenes:');
  },

  'chm-7': (g) => {
    const rows: FactRow[] = [
      ['Lucas test', 'Alcohols', 'Primary and secondary alcohols react slowly with Lucas reagent, while tertiary alcohols give turbidity at once at room temperature.', 'Primary alcohols give turbidity at once.', 'Tertiary alcohols give no reaction at all.', 'The test uses aqueous NaOH and iodine.'],
      ['Dehydration of alcohols with concentrated H₂SO₄', 'Alcohols', 'Ethanol heated with concentrated H₂SO₄ at 443 K gives ethene by elimination.', 'Ethanol with concentrated H₂SO₄ at 413 K gives ethene only.', 'Dehydration of ethanol gives ethyne.', 'Dehydration of alcohols is a nucleophilic substitution.'],
      ['Dehydration of alcohols to ether', 'Alcohols', 'Ethanol heated with concentrated H₂SO₄ at 413 K gives diethyl ether by intermolecular dehydration.', 'Ethanol with concentrated H₂SO₄ at 413 K gives ethene.', 'Treating ethanol with H₂SO₄ gives an aldehyde.', 'Diethyl ether is an addition product.'],
      ['Oxidation of primary alcohols', 'Alcohols', 'Primary alcohols are oxidised by acidified K₂Cr₂O₇ first to aldehydes and then to carboxylic acids.', 'Primary alcohols are oxidised to ketones only.', 'Primary alcohols are not oxidised by K₂Cr₂O₇.', 'Primary alcohols are oxidised to ethene.'],
      ['Oxidation of secondary alcohols', 'Alcohols', 'Secondary alcohols are oxidised by acidified K₂Cr₂O₇ to ketones.', 'Secondary alcohols are oxidised to aldehydes only.', 'Secondary alcohols give carboxylic acids only.', 'Secondary alcohols are not oxidised.'],
      ['Oxidation of tertiary alcohols', 'Alcohols', 'Tertiary alcohols are resistant to oxidation under mild conditions because the carbon bearing OH has no hydrogen atom.', 'Tertiary alcohols are oxidised to ketones at once.', 'Tertiary alcohols are oxidised to aldehydes.', 'Tertiary alcohols are oxidised to carboxylic acids.'],
      ['Dehydrogenation of alcohol over copper', 'Alcohols', 'Passing ethanol vapour over heated copper at 573 K gives acetaldehyde by dehydrogenation.', 'Ethanol over heated copper gives ethene only.', 'Ethanol over heated copper gives acetone.', 'Ethanol over heated copper gives ethanoic acid.'],
      ['Reaction of alcohol with sodium', 'Alcohols', 'Ethanol reacts with sodium metal to liberate hydrogen gas and form sodium ethoxide.', 'Ethanol reacts with sodium to give sodium ethanoate and hydrogen.', 'Ethanol does not react with sodium.', 'Ethanol reacts with sodium to give ethane.'],
      ['Reaction of alcohol with carboxylic acid', 'Alcohols', 'An alcohol reacts with a carboxylic acid in the presence of concentrated H₂SO₄ to give an ester (esterification).', 'An alcohol with a carboxylic acid gives an amide.', 'An alcohol with a carboxylic acid gives an ether.', 'An alcohol with a carboxylic acid gives an alkene.'],
      ['Reaction of alcohol with PCl₃ or SOCl₂', 'Alcohols', 'Ethanol with PCl₃ gives ethyl chloride; SOCl₂ also converts alcohols to alkyl chlorides.', 'Ethanol with PCl₃ gives ethyl ethanoate.', 'SOCl₂ converts ethanol to ethene directly.', 'PCl₃ converts alcohols to aldehydes.'],
      ['Reaction of alcohol with HBr', 'Alcohols', 'Ethanol heated with HBr gives ethyl bromide by substitution of the OH group.', 'Ethanol with HBr gives ethene as the only product.', 'Ethanol with HBr gives bromoethane by addition.', 'Ethanol does not react with HBr.'],
      ['Acidity of phenols', 'Phenols', 'Phenols are more acidic than alcohols because the phenoxide ion is stabilised by resonance.', 'Phenols are less acidic than alcohols.', 'Phenols are equally acidic as ethanol.', 'Phenoxide is less stable than ethoxide.'],
      ['Phenol with aqueous NaOH', 'Phenols', 'Phenol reacts with aqueous NaOH to give sodium phenoxide and water, while alcohols do not react with aqueous NaOH.', 'Phenol does not react with aqueous NaOH.', 'Phenol reacts with NaOH to give benzene.', 'Phenol gives sodium phenoxide only with sodium metal.'],
      ['Phenol with Na₂CO₃', 'Phenols', 'Phenol reacts with Na₂CO₃ to give sodium phenoxide and NaHCO₃.', 'Phenol does not react with Na₂CO₃.', 'Phenol reacts with Na₂CO₃ to give CO₂ and phenoxide.', 'Phenol reacts with Na₂CO₃ to give benzene.'],
      ['Phenol with neutral FeCl₃', 'Phenols', 'Phenols give a violet colour with neutral FeCl₃ solution, used as a test for phenols.', 'Phenols give a green colour with FeCl₃ always.', 'Phenols give no colour with FeCl₃.', 'Alcohols give a violet colour with FeCl₃.'],
      ['Reimer–Tiemann reaction', 'Phenols', 'Phenol reacts with CHCl₃ and aqueous NaOH, followed by acidification, to give salicylaldehyde.', 'Phenol with CHCl₃ and NaOH gives benzoic acid.', 'Phenol with CO₂ and NaOH gives salicylaldehyde.', 'Phenol with CHCl₃ gives anisole.'],
      ['Kolbe’s reaction', 'Phenols', 'Sodium phenoxide reacts with CO₂ under pressure (followed by acidification) to give salicylic acid.', 'Sodium phenoxide with CO₂ gives salicylaldehyde.', 'Phenol with CO₂ gives benzene.', 'Salicylic acid is made from phenol and CHCl₃.'],
      ['Williamson ether synthesis', 'Ethers', 'An alkyl halide reacts with a sodium alkoxide (or phenoxide) to give an ether by an SN2 pathway.', 'An alkyl halide reacts with an alcohol alone to give an ether.', 'A phenol reacts with NaOH to give an ether directly.', 'Two alcohols react with sodium to give an ether.'],
      ['Cleavage of ethers with HI', 'Ethers', 'Anisole with HI gives phenol and methyl iodide because the O–CH₃ bond is cleaved when the aryl–O bond is strong.', 'Anisole with HI gives iodobenzene and methanol.', 'Anisole does not react with HI.', 'Anisole with HI gives ethanol and iodobenzene.'],
      ['Ethers as Lewis bases', 'Ethers', 'Ethers are Lewis bases because the oxygen atom has two lone pairs and can donate one to form an oxonium ion with acids.', 'Ethers are Lewis acids.', 'Ethers cannot donate electrons.', 'Ethers have no lone pairs on oxygen.'],
      ['Relative boiling points of alcohols and ethers', 'Alcohols and ethers', 'Alcohols have higher boiling points than isomeric ethers because alcohols form intermolecular hydrogen bonds.', 'Ethers have higher boiling points than isomeric alcohols.', 'Alcohols and ethers have equal boiling points always.', 'Neither alcohols nor ethers form hydrogen bonds.'],
      ['Industrial preparation of ethanol by hydration of ethene', 'Alcohols', 'Ethene is hydrated with steam over a phosphoric acid catalyst at about 573 K and 65 atm to give ethanol.', 'Ethene with steam gives ethanal directly.', 'Ethene with water gives diethyl ether.', 'Ethene with steam gives ethanoic acid.'],
      ['Denatured alcohol', 'Alcohols', 'Ethanol made unfit for drinking by adding small amounts of methanol and other toxic substances is called denatured alcohol.', 'Ethanol with water added is denatured alcohol.', 'Denatured alcohol is pure ethanol.', 'Denatured alcohol is used as a medicine.'],
    ];
    facts(g, rows, 'Alcohols, phenols and ethers:');
  },

  'chm-8': (g) => {
    const rows: FactRow[] = [
      ['Aldehyde vs ketone identification', 'Aldehydes and ketones', 'Aldehydes have a carbonyl group bonded to at least one hydrogen, while ketones have the carbonyl bonded to two carbon groups.', 'Ketones have a carbonyl bonded to at least one hydrogen.', 'Both aldehydes and ketones always have a carbonyl bonded to two hydrogens.', 'Aldehydes have no carbonyl group.'],
      ['Tollens’ test', 'Aldehydes and ketones', 'Aldehydes give a silver mirror with ammoniacal silver nitrate (Tollens’ reagent), while ketones do not.', 'Ketones give a silver mirror with Tollens’ reagent.', 'Aldehydes give no reaction with Tollens’ reagent.', 'Tollens’ reagent is Fehling’s solution.'],
      ['Fehling’s test', 'Aldehydes and ketones', 'Aliphatic aldehydes give a reddish-brown precipitate of Cu₂O with Fehling’s solution, while ketones do not.', 'Ketones give a red precipitate with Fehling’s solution.', 'Fehling’s test uses ammoniacal silver nitrate.', 'Fehling’s solution gives a silver mirror.'],
      ['Iodoform test', 'Aldehydes and ketones', 'Compounds with a CH₃CO– group (or CH₃CH(OH)– group) give a yellow precipitate of CHI₃ with iodine and NaOH.', 'All aldehydes and ketones give a yellow precipitate with iodine.', 'Only form aldehyde gives the iodoform test.', 'The iodoform test gives a red precipitate.'],
      ['Schiff’s reagent', 'Aldehydes and ketones', 'Aldehydes give a pink colour with Schiff’s reagent, while ketones do not.', 'Ketones give a pink colour with Schiff’s reagent.', 'Schiff’s reagent reacts with all alcohols.', 'Schiff’s reagent gives a silver mirror.'],
      ['Nucleophilic addition to carbonyl', 'Aldehydes and ketones', 'The carbon of the carbonyl group is electrophilic, so nucleophiles add to it; aldehydes are more reactive than ketones because of lower steric hindrance and less electron donation.', 'The carbonyl carbon is nucleophilic.', 'Ketones are always more reactive than aldehydes.', 'Nucleophiles attack the oxygen atom of the carbonyl group.'],
      ['Reactivity order of carbonyl compounds', 'Aldehydes and ketones', 'HCHO > CH₃CHO > other aldehydes > ketones, because alkyl groups donate electrons and increase steric hindrance.', 'Ketones > aldehydes > formaldehyde.', 'All carbonyl compounds are equally reactive.', 'Formaldehyde is the least reactive carbonyl compound.'],
      ['Aldol condensation', 'Aldehydes and ketones', 'Aldehydes or ketones with α-hydrogen atoms react with dilute NaOH to form β-hydroxy aldehydes or ketones, which on heating lose water to give α,β-unsaturated carbonyl compounds.', 'Aldehydes without α-hydrogen atoms undergo aldol condensation.', 'Aldol condensation uses concentrated H₂SO₄ only.', 'Aldol condensation gives only carboxylic acids.'],
      ['Cannizzaro reaction', 'Aldehydes and ketones', 'Aldehydes without α-hydrogen atoms undergo disproportionation with concentrated NaOH to give an alcohol and a carboxylate salt.', 'Aldehydes with α-hydrogen atoms undergo the Cannizzaro reaction.', 'The Cannizzaro reaction gives only alkenes.', 'Cannizzaro reaction needs no base.'],
      ['Clemmensen reduction', 'Aldehydes and ketones', 'Carbonyl compounds are reduced to alkanes with zinc amalgam and concentrated HCl.', 'Carbonyl compounds are reduced to alcohols with Zn/HCl.', 'Clemmensen reduction converts aldehydes to carboxylic acids.', 'Clemmensen reduction uses LiAlH₄.'],
      ['Wolff–Kishner reduction', 'Aldehydes and ketones', 'Carbonyl compounds are reduced to alkanes using hydrazine and KOH in diethylene glycol.', 'Carbonyl compounds are reduced to alcohols using hydrazine.', 'Wolff–Kishner reduction gives alkenes.', 'Wolff–Kishner reduction uses NaBH₄.'],
      ['Reduction of carbonyl compounds with NaBH₄', 'Aldehydes and ketones', 'NaBH₄ reduces aldehydes and ketones to alcohols; it does not reduce esters, acids or amides easily.', 'NaBH₄ reduces carboxylic acids to alcohols easily.', 'NaBH₄ oxidises aldehydes to acids.', 'NaBH₄ does not reduce aldehydes.'],
      ['Reduction of carbonyl compounds with LiAlH₄', 'Aldehydes and ketones', 'LiAlH₄ reduces aldehydes, ketones, carboxylic acids, esters and amides to alcohols or amines.', 'LiAlH₄ reduces only ketones.', 'LiAlH₄ oxidises alcohols to acids.', 'LiAlH₄ is a mild oxidising agent.'],
      ['Haloform reaction', 'Aldehydes and ketones', 'Methyl ketones react with halogen in alkaline medium to give a haloform (CHX₃) and the salt of a carboxylic acid.', 'All ketones give the haloform reaction.', 'Haloform reaction gives only carboxylic acids and water.', 'Haloform reaction needs an acid catalyst only.'],
      ['Acidity of carboxylic acids', 'Carboxylic acids', 'Carboxylic acids are acidic because the carboxylate ion is resonance-stabilised, with the negative charge shared over two oxygen atoms.', 'Carboxylic acids are weaker acids than alcohols.', 'The carboxylate ion is not resonance-stabilised.', 'Carboxylic acids are not acidic at all.'],
      ['Carboxylic acid with NaHCO₃', 'Carboxylic acids', 'Carboxylic acids react with NaHCO₃ to release CO₂ gas, while phenols do not.', 'Phenols release CO₂ with NaHCO₃ faster than acids.', 'Carboxylic acids do not react with NaHCO₃.', 'Carboxylic acids with NaHCO₃ give only water.'],
      ['HVZ reaction', 'Carboxylic acids', 'Carboxylic acids with α-hydrogens react with Cl₂ or Br₂ in the presence of red phosphorus to give α-halo acids.', 'Carboxylic acids react with halogens to give only acyl halides.', 'HVZ reaction gives β-halo acids.', 'HVZ reaction needs a strong base.'],
      ['Hell–Volhard–Zelinsky reaction product', 'Carboxylic acids', 'Acetic acid with Br₂ and red phosphorus gives bromoacetic acid.', 'Acetic acid with Br₂ and red phosphorus gives bromoethane.', 'Acetic acid with Br₂ gives oxalic acid.', 'Acetic acid does not react with Br₂ and red phosphorus.'],
      ['Esterification', 'Carboxylic acids', 'A carboxylic acid reacts with an alcohol in the presence of concentrated H₂SO₄ to give an ester with a fruity smell.', 'A carboxylic acid with an alcohol gives an amide.', 'Esterification needs aqueous NaOH.', 'Esters are formed from two carboxylic acids.'],
      ['Saponification', 'Carboxylic acids', 'An ester is hydrolysed with aqueous NaOH to give a carboxylate salt and an alcohol.', 'An ester with NaOH gives a carboxylic acid and water only.', 'Saponification gives only alkenes.', 'Saponification is an addition reaction.'],
      ['Decarboxylation of sodium carboxylate', 'Carboxylic acids', 'Sodium ethanoate heated with soda lime gives methane.', 'Sodium ethanoate with soda lime gives ethane.', 'Sodium ethanoate with soda lime gives ethene.', 'Sodium ethanoate with soda lime gives ethanol.'],
      ['Formic acid reducing nature', 'Carboxylic acids', 'Formic acid (HCOOH) acts as a reducing agent and gives a silver mirror with Tollens’ reagent.', 'Formic acid does not reduce Tollens’ reagent.', 'All carboxylic acids give a silver mirror with Tollens’ reagent.', 'Formic acid is not an acid.'],
      ['IUPAC name of CH₃COCH₂CH₃', 'Aldehydes and ketones', 'Butan-2-one.', 'Butanal.', 'Butan-1-one.', '2-Methylpropanal.'],
    ];
    facts(g, rows, 'Aldehydes, ketones and carboxylic acids:');
  },

  'chm-9': (g) => {
    const rows: FactRow[] = [
      ['Hinsberg’s test', 'Amines', 'Primary amines form a sulphonamide with benzenesulphonyl chloride that is soluble in alkali; secondary amines form an insoluble sulphonamide; tertiary amines do not react.', 'Tertiary amines give a soluble sulphonamide with Hinsberg’s reagent.', 'Primary amines give no reaction with Hinsberg’s reagent.', 'The test uses acetyl chloride and NaOH only.'],
      ['Basic strength of amines in water', 'Amines', 'Secondary amines are the most basic in water, followed by primary and then tertiary amines, because of the balance between inductive effect and solvation.', 'Tertiary amines are always the most basic in water.', 'Ammonia is more basic than all alkylamines.', 'Aromatic amines are stronger bases than aliphatic amines in water.'],
      ['Basic strength in gas phase', 'Amines', 'In the gas phase, tertiary amines are the most basic because the inductive effect of three alkyl groups stabilises the cation most.', 'In the gas phase, primary amines are the most basic.', 'In the gas phase, ammonia is the most basic.', 'In the gas phase, all amines have equal basicity.'],
      ['Aniline is a weaker base than ammonia because', 'Amines', 'The lone pair on nitrogen is delocalised into the benzene ring by resonance, so it is less available for protonation.', 'Aniline has a more electron-donating ring than methyl.', 'Aniline has no lone pair on nitrogen.', 'Aniline is protonated on the ring carbon only.'],
      ['Reaction of aniline with HCl', 'Amines', 'Aniline reacts with HCl to form anilinium chloride, showing its basic nature.', 'Aniline does not react with HCl.', 'Aniline with HCl gives chlorobenzene.', 'Aniline with HCl gives nitrobenzene.'],
      ['Schmidt reaction', 'Amines', 'Carboxylic acids react with hydrazoic acid (HN₃) in concentrated H₂SO₄ to give amines with one carbon less.', 'Carboxylic acids react with HN₃ to give amines with one carbon more.', 'The Schmidt reaction gives amides only.', 'The Schmidt reaction needs NaOH only.'],
      ['Hofmann bromamide reaction', 'Amines', 'An amide reacts with Br₂ and alkali to give a primary amine with one carbon less than the amide.', 'An amide reacts with Br₂ and alkali to give an amine with one more carbon.', 'The reaction gives a secondary amine.', 'The reaction gives a nitrile.'],
      ['Reduction of nitrobenzene with Sn/HCl', 'Amines', 'Nitrobenzene reduces with tin and HCl to give aniline.', 'Nitrobenzene reduces to give nitrosobenzene only.', 'Nitrobenzene reduces with Sn/HCl to give benzene.', 'Nitrobenzene does not reduce with Sn/HCl.'],
      ['Reduction of nitrobenzene with Fe/HCl or Zn/HCl', 'Amines', 'Nitrobenzene is reduced to aniline by iron or zinc and HCl.', 'Nitrobenzene reduces to nitrosobenzene with Fe/HCl.', 'Nitrobenzene reduces to phenol with Fe/HCl.', 'Nitrobenzene does not react with Fe/HCl.'],
      ['Gabriel phthalimide synthesis', 'Amines', 'Phthalimide treated with KOH, then an alkyl halide, then hydrolysed gives a pure primary aliphatic amine and phthalic acid.', 'Gabriel synthesis gives aromatic amines directly.', 'Gabriel synthesis gives secondary amines only.', 'Gabriel synthesis needs no alkyl halide.'],
      ['Diazotisation of aniline', 'Diazonium salts', 'Aniline reacts with NaNO₂ and HCl at 0–5 °C to form benzenediazonium chloride.', 'Aniline reacts with NaNO₂ at 100 °C to form benzenediazonium chloride.', 'Diazotisation needs NaOH at room temperature.', 'Diazotisation gives phenol directly.'],
      ['Coupling reaction of diazonium salt', 'Diazonium salts', 'Benzenediazonium chloride reacts with phenol or aniline in a weakly alkaline or acidic medium to form an azo dye.', 'Benzenediazonium chloride reacts with benzene to give an azo dye.', 'Coupling gives only chlorobenzene.', 'Coupling needs strong acid and high temperature.'],
      ['Sandmeyer reaction', 'Diazonium salts', 'Benzenediazonium chloride with Cu₂Cl₂/HCl gives chlorobenzene; with Cu₂Br₂/HBr it gives bromobenzene.', 'Benzenediazonium chloride with Cu₂Cl₂ gives phenol directly.', 'Sandmeyer reaction uses sodium metal.', 'Sandmeyer reaction gives only benzene.'],
      ['Gattermann reaction', 'Diazonium salts', 'Benzenediazonium chloride with copper powder and HCl gives chlorobenzene.', 'Benzenediazonium chloride with copper powder gives phenol.', 'Gattermann reaction gives only bromobenzene.', 'Gattermann reaction uses AgNO₂.'],
      ['Diazonium salt with H₃PO₂', 'Diazonium salts', 'Benzenediazonium chloride is reduced to benzene by hypophosphorous acid.', 'Benzenediazonium chloride with H₃PO₂ gives phenol.', 'Benzenediazonium chloride with H₃PO₂ gives chlorobenzene.', 'Benzenediazonium chloride does not react with H₃PO₂.'],
      ['Carbylamine test', 'Amines', 'Primary amines heated with chloroform and alcoholic KOH give alkyl isocyanides with a foul smell.', 'All amines give the carbylamine test.', 'The carbylamine test uses only aqueous KOH.', 'The carbylamine test gives a sweet-smelling product.'],
      ['Reaction of amines with nitrous acid', 'Amines', 'Aliphatic primary amines react with HONO to give unstable diazonium salts that release N₂ and give alcohols; aromatic primary amines form stable diazonium salts at 0–5 °C.', 'Aromatic primary amines do not react with HONO.', 'All primary amines give stable diazonium salts at 0 °C.', 'Secondary amines give diazonium salts.'],
      ['Hofmann elimination', 'Amines', 'Quaternary ammonium salts on heating with strong alkali undergo elimination to give alkenes, with the less substituted alkene usually favoured.', 'Quaternary ammonium salts give only alcohols on heating with alkali.', 'Hofmann elimination gives the most substituted alkene always.', 'Quaternary ammonium salts do not react with alkali.'],
      ['Reaction of amines with acid chlorides', 'Amines', 'Primary and secondary amines react with acetyl chloride to form amides by nucleophilic acyl substitution; tertiary amines do not react this way.', 'Tertiary amines react with acetyl chloride to form amides.', 'Primary amines do not react with acetyl chloride.', 'Amines react with acetyl chloride to give nitriles.'],
      ['IUPAC name of CH₃CH₂NH₂', 'Amines', 'Ethanamine.', 'Ethylamine is the IUPAC name.', 'Ethanal.', 'Nitroethane.'],
      ['IUPAC name of C₆H₅NH₂', 'Amines', 'Aniline (benzenamine).', 'Benzylamine.', 'Nitrobenzene.', 'Phenol.'],
      ['IUPAC name of CH₃CONH₂', 'Amides', 'Ethanamide.', 'Ethanoic acid.', 'Ethanamine.', 'Acetaldehyde.'],
      ['Role of diazonium salt in azo dyes', 'Diazonium salts', 'Benzenediazonium chloride acts as an electrophile in the coupling reaction with phenol or aniline to form an orange azo dye.', 'Benzenediazonium chloride acts as a nucleophile in coupling.', 'Benzenediazonium chloride cannot form dyes.', 'Coupling produces a colourless compound only.'],
    ];
    facts(g, rows, 'Organic nitrogen compounds:');
  },

  'chm-10': (g) => {
    const rows: FactRow[] = [
      ['Carbohydrate classification', 'Biomolecules', 'Carbohydrates are polyhydroxy aldehydes or ketones (or compounds that give them on hydrolysis); they are classified as monosaccharides, oligosaccharides and polysaccharides.', 'Carbohydrates are polyhydroxy esters of long-chain acids.', 'Carbohydrates contain only a single hydroxyl group.', 'Carbohydrates are nitrogen-containing bases.'],
      ['Glucose structure', 'Biomolecules', 'Glucose is an aldohexose with the molecular formula C₆H₁₂O₆ and forms a six-membered pyranose ring.', 'Glucose is a ketohexose with a furanose ring only.', 'Glucose is a pentose with the formula C₅H₁₀O₅.', 'Glucose is a disaccharide.'],
      ['Sucrose', 'Biomolecules', 'Sucrose is a disaccharide of α-D-glucose and β-D-fructose linked through their anomeric carbons; it is non-reducing.', 'Sucrose is a reducing sugar.', 'Sucrose is made of two glucose units.', 'Sucrose is a monosaccharide.'],
      ['Maltose', 'Biomolecules', 'Maltose is a reducing disaccharide formed from two α-D-glucose units linked by an α-1,4-glycosidic bond.', 'Maltose is a non-reducing sugar.', 'Maltose is made of glucose and fructose.', 'Maltose has no glycosidic bond.'],
      ['Lactose', 'Biomolecules', 'Lactose is a disaccharide of β-D-galactose and β-D-glucose found in milk; it is a reducing sugar.', 'Lactose is a non-reducing disaccharide of two glucose units.', 'Lactose is found mainly in cane sugar.', 'Lactose is a polysaccharide.'],
      ['Starch', 'Biomolecules', 'Starch is a polymer of α-D-glucose stored by plants and made of amylose (linear) and amylopectin (branched) chains.', 'Starch is a polymer of β-D-glucose found in animals.', 'Starch is a disaccharide of glucose and fructose.', 'Starch is stored in animal liver.'],
      ['Cellulose', 'Biomolecules', 'Cellulose is a straight-chain polymer of β-D-glucose that forms plant cell walls and is not digested by humans.', 'Cellulose is a polymer of α-D-glucose that humans digest easily.', 'Cellulose is stored in animal liver.', 'Cellulose is a disaccharide.'],
      ['Glycogen', 'Biomolecules', 'Glycogen is a branched polymer of α-D-glucose stored in animals and is called animal starch.', 'Glycogen is a polymer of β-D-glucose found in plants.', 'Glycogen is a monosaccharide.', 'Glycogen is found mainly in plant cell walls.'],
      ['Reducing sugars', 'Biomolecules', 'A carbohydrate with a free aldehyde or ketone group (or a hemiacetal that can open) reduces Tollens’ reagent and Fehling’s solution.', 'All disaccharides are non-reducing sugars.', 'Only polysaccharides are reducing sugars.', 'Reducing sugars have no free anomeric carbon.'],
      ['Denaturation of proteins', 'Biomolecules', 'Denaturation destroys the secondary and tertiary structure of a protein (hydrogen bonds and other non-covalent interactions), while the primary structure stays intact.', 'Denaturation breaks all peptide bonds.', 'Denaturation changes only the primary structure.', 'Denaturation has no effect on the protein structure.'],
      ['Peptide bond', 'Biomolecules', 'The amide link –CO–NH– formed between the carboxyl group of one amino acid and the amino group of another.', 'An ester link between two amino acids.', 'A glycosidic link between two monosaccharides.', 'A hydrogen bond between two amino acid side chains.'],
      ['Essential amino acids', 'Biomolecules', 'Amino acids that the human body cannot synthesise and must obtain from diet.', 'Amino acids that the body synthesises in large amounts.', 'Only the simplest amino acid glycine.', 'Amino acids that are not part of proteins.'],
      ['Zwitterion', 'Biomolecules', 'A dipolar ion formed by an amino acid in which the amino group is protonated and the carboxyl group is deprotonated.', 'A neutral molecule with no charged groups.', 'An amino acid with a positively charged carboxyl group.', 'A protein with quaternary structure only.'],
      ['Enzyme action', 'Biomolecules', 'Enzymes are biological catalysts, mostly proteins, that lower the activation energy of a reaction and are highly specific.', 'Enzymes are inorganic catalysts that increase activation energy.', 'Enzymes are not specific to their substrates.', 'Enzymes are consumed in the reaction.'],
      ['Vitamins A and D', 'Biomolecules', 'Vitamin A is fat-soluble and its deficiency causes night blindness; vitamin D is fat-soluble and deficiency causes rickets.', 'Vitamin A is water-soluble and its deficiency causes scurvy.', 'Vitamin D is water-soluble and its deficiency causes night blindness.', 'Both vitamins are water-soluble.'],
      ['Vitamin C (ascorbic acid)', 'Biomolecules', 'Vitamin C is water-soluble and its deficiency causes scurvy.', 'Vitamin C is fat-soluble and its deficiency causes rickets.', 'Vitamin C deficiency causes night blindness.', 'Vitamin C deficiency causes beri-beri.'],
      ['Vitamin B₁ (thiamine)', 'Biomolecules', 'Vitamin B₁ is water-soluble and its deficiency causes beri-beri.', 'Vitamin B₁ is fat-soluble and its deficiency causes scurvy.', 'Vitamin B₁ deficiency causes rickets.', 'Vitamin B₁ deficiency causes night blindness.'],
      ['Nucleic acids', 'Biomolecules', 'DNA and RNA are polymers of nucleotides; DNA contains deoxyribose and stores genetic information, while RNA contains ribose and helps in protein synthesis.', 'DNA contains ribose and RNA contains deoxyribose.', 'DNA is a polymer of amino acids.', 'RNA is a double helix with thymine always.'],
      ['DNA base pairing', 'Biomolecules', 'In DNA, adenine pairs with thymine by two hydrogen bonds and guanine pairs with cytosine by three hydrogen bonds.', 'Adenine pairs with guanine by two hydrogen bonds.', 'Adenine pairs with uracil in DNA.', 'Guaniine pairs with thymine by three hydrogen bonds.'],
      ['DNA charge', 'Biomolecules', 'Each nucleotide has a phosphate group, so DNA carries a negative charge and migrates towards the anode during electrophoresis.', 'DNA is positively charged and migrates to the cathode.', 'DNA has no charge.', 'DNA is neutral because the bases are uncharged.'],
      ['RNA types', 'Biomolecules', 'mRNA carries the genetic message from DNA, tRNA carries amino acids to the ribosome, and rRNA is part of the ribosome.', 'mRNA carries amino acids to the ribosome.', 'tRNA stores genetic information in the nucleus.', 'rRNA carries the message from DNA to the cytoplasm.'],
      ['Hydrolysis of sucrose', 'Biomolecules', 'Sucrose hydrolyses to glucose and fructose (invert sugar) and is called invert sugar because the sign of optical rotation changes.', 'Sucrose hydrolysis gives two glucose molecules.', 'Sucrose hydrolysis gives maltose.', 'Sucrose does not hydrolyse.'],
    ];
    facts(g, rows, 'Biomolecules:');
  },
};
