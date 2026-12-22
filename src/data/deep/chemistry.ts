import type { DeepChapter } from '../library';

export const DEEP_CHEMISTRY: Record<string, DeepChapter[]> = {
  'vid-chem-1': [
    {
      title: 'Electron pairs, Lewis structures and counting regions',
      paragraphs: [
        'VSEPR theory begins with a correct Lewis structure. First count the total valence electrons of all atoms, remembering to subtract charge for a cation and add charge for an anion. Then join atoms with single bonds, complete octets for terminal atoms, and place any leftover electrons as lone pairs on the central atom. Finally check the formal charge to choose the most stable structure.',
        'The central idea of VSEPR is simple. Electron pairs around a central atom repel each other because they are all negatively charged. To minimise repulsion, they spread out in three-dimensional space as far apart as possible. The shape of the electron pairs is called the electron-pair geometry. The shape formed by the atoms alone is called the molecular geometry or molecular shape.',
        'To predict shapes we use the steric number. The steric number is the number of sigma bonds attached to the central atom plus the number of lone pairs on the central atom. A double bond or triple bond counts as one electron region, not two. This is a very common mistake. For example, in carbon dioxide the two double bonds count as two regions, giving a steric number of two.',
        'For a polyatomic ion or molecule, draw the structure first, find the steric number, then decide the electron geometry. After that, remove the lone pairs from the shape name. Lone pairs still occupy space and still push the bond angles, so they must never be ignored while counting regions. They simply are not visible in the final molecular shape.',
      ],
    },
    {
      title: 'Shapes with steric number two, three and four',
      paragraphs: [
        'Steric number two gives sp hybridisation and a linear geometry with a bond angle of one hundred eighty degrees. The classic example is beryllium chloride, BeCl two, and carbon dioxide, CO two. Both have two bonding regions and no lone pairs on the central atom. If a molecule has steric number two with one lone pair, we do not see this in normal ISC examples, because this arrangement is rare.',
        'Steric number three gives sp two hybridisation and a trigonal planar electron geometry with bond angles of one hundred twenty degrees. Boron trifluoride, BF three, is the standard example: three bonds and zero lone pairs on boron. Boron has only six electrons around it, which is an exception to the octet rule. Another example is the carbonate ion, CO three two minus.',
        'Steric number four gives sp three hybridisation and a tetrahedral electron geometry with bond angles of one hundred nine and a half degrees. Methane, CH four, is a perfect tetrahedron because carbon has four bonds and no lone pairs. The four hydrogen atoms sit at the corners of a tetrahedron, and each H-C-H angle is one hundred nine and a half degrees.',
        'When lone pairs appear at steric number four, the shape changes. Ammonia, NH three, has three bonds and one lone pair, so its shape is trigonal pyramidal and the bond angle falls to about one hundred seven degrees. Water, H two O, has two bonds and two lone pairs, so its shape is bent or V-shaped and the angle falls further to about one hundred four point five degrees. In each case, the lone pair repels the bonding pairs more strongly.',
      ],
    },
    {
      title: 'Steric number five and six: expanded octets',
      paragraphs: [
        'Atoms in period three and beyond can expand their octet using d orbitals. Phosphorus pentachloride, PCl five, has five bonding regions and no lone pairs. Its electron geometry is trigonal bipyramidal with sp three d hybridisation. The three equatorial bonds are at one hundred twenty degrees in a plane, and the two axial bonds are at ninety degrees to that plane. The axial bonds are slightly longer because they suffer more repulsion.',
        'When lone pairs are present in a trigonal bipyramidal arrangement, they always occupy equatorial positions. This reduces repulsion because an equatorial position has only two neighbours at ninety degrees, while an axial position has three. Sulfur tetrafluoride, SF four, has four bonds and one lone pair, giving a see-saw shape. Chlorine trifluoride, ClF three, has three bonds and two lone pairs, giving a T-shape.',
        'Steric number six gives sp three d two hybridisation and an octahedral electron geometry with ninety degree bond angles. Sulfur hexafluoride, SF six, has six bonds and no lone pairs, so it is a perfect octahedron. Its six fluorine atoms are equivalent and the molecule is non-polar because the bond dipoles cancel by symmetry.',
        'With lone pairs at steric number six, the shape changes in a predictable way. One lone pair gives square pyramidal, as in BrF five or IF five. Two lone pairs go opposite each other, trans, to minimise repulsion, giving square planar, as in XeF four. Three lone pairs would give T-shaped, but that is rare. In XeF four, the lone pairs sit above and below the plane, so the four fluorine atoms form a flat square with ninety degree angles.',
      ],
    },
    {
      title: 'Hybridisation, sigma bonds and pi bonds',
      paragraphs: [
        'Hybridisation is the mixing of atomic orbitals of similar energy to form a new set of equivalent hybrid orbitals. The number of hybrid orbitals equals the steric number. Thus steric number two gives sp, three gives sp two, four gives sp three, five gives sp three d, and six gives sp three d two. Hybrid orbitals form sigma bonds or hold lone pairs.',
        'A sigma bond is formed by head-on overlap of orbitals along the line joining the nuclei. It is strong and allows free rotation. A pi bond is formed by sideways overlap of unhybridised p orbitals above and below the bond axis. It is weaker and does not allow rotation. A double bond is one sigma plus one pi bond, and a triple bond is one sigma plus two pi bonds.',
        'Hybridisation explains bond angles and molecular shapes, but it also connects to bonding properties. More s character in a hybrid orbital means the electrons are held closer to the nucleus, so the bond is shorter and stronger. Therefore an sp carbon-hydrogen bond is shorter and stronger than an sp three carbon-hydrogen bond. This explains why ethyne is more acidic than ethene, which is more acidic than ethane.',
        'Bond angles can also be explained by electronegativity. When the terminal atoms are more electronegative, the bonding electron pairs are pulled away from the central atom. This reduces repulsion between bonding pairs near the central atom, so the angle between them decreases. This is why the H-N-H angle in ammonia is one hundred seven degrees, while the F-N-F angle in nitrogen trifluoride is only about one hundred two degrees.',
      ],
    },
    {
      title: 'Reasoning questions on bond angles and shapes',
      paragraphs: [
        'ISC papers love comparison questions. Compare water, ammonia and methane. All three have steric number four and sp three hybridisation. The number of lone pairs is two, one and zero respectively. Since lone pair-bond pair repulsion is stronger than bond pair-bond pair repulsion, the bond angles are in the order water, one hundred four point five degrees, less than ammonia, one hundred seven degrees, less than methane, one hundred nine and a half degrees.',
        'Another common comparison is carbon dioxide and sulfur dioxide. Carbon dioxide has steric number two and is linear with a one hundred eighty degree angle. Sulfur dioxide has a lone pair on sulfur, so its steric number is three, giving a bent shape with an angle slightly less than one hundred twenty degrees, about one hundred nineteen degrees. Do not call sulfur dioxide linear just because it has two oxygen atoms.',
        'Compare boron trifluoride and ammonia. Both have three atoms attached to the central atom, but boron trifluoride has no lone pair, so it is trigonal planar with one hundred twenty degree angles and is non-polar. Ammonia has one lone pair, so it is trigonal pyramidal with about one hundred seven degrees and is polar. The lone pair makes all the difference in both shape and dipole moment.',
        'For shape prediction questions, show your working in five short lines. First, state the number of valence electrons. Second, count sigma bonds and lone pairs. Third, give the steric number and hybridisation. Fourth, name the electron geometry and the molecular shape. Fifth, give the bond angle and state whether the molecule is polar. This structured answer earns full marks even if the final shape is slightly wrong.',
      ],
    },
    {
      title: 'ISC practice, exceptions and common mistakes',
      paragraphs: [
        'Practice drawing these standard species until you can recall them instantly: BeCl two linear, BF three trigonal planar, CH four tetrahedral, NH three pyramidal, H two O bent, PCl five trigonal bipyramidal, SF four see-saw, ClF three T-shaped, XeF two linear, XeF four square planar, BrF five square pyramidal, SF six octahedral, and CO two linear. Also know the hybridisation of each: sp, sp two, sp three, sp three d, and sp three d two.',
        'Common mistakes are easy to fix. Do not count a double bond as two regions. Do not forget lone pairs when finding the steric number. Do not use the electron geometry name as the molecular shape when lone pairs are present. Do not write d hybridisation for nitrogen or oxygen, because they are in period two and have no d orbitals. Do not state bond angles as exact values for distorted shapes; use words like about or approximately.',
        'Some exceptions to remember: the bond angle in hydrogen sulfide is about ninety-two degrees, much smaller than water, because sulfur is larger and less electronegative, so orbital overlap is poor. Phosphorus trifluoride has an angle of about ninety-seven degrees, smaller than ammonia, because fluorine is highly electronegative. Xenon compounds are important for ISC: XeF two is linear, XeF four is square planar, and XeF six is distorted octahedral.',
        'A model answer for XeF four: xenon has eight valence electrons, four go to bonds with fluorine, leaving four electrons as two lone pairs. Steric number is six, so hybridisation is sp three d two and electron geometry is octahedral. The two lone pairs occupy trans positions to minimise repulsion, so the shape is square planar with ninety degree bond angles. Write this sequence clearly and you will score full marks.',
      ],
    },
  ],

  'vid-chem-2': [
    {
      title: 'Redox reactions and electrode potential',
      paragraphs: [
        'Electrochemistry is built on redox reactions. Oxidation is loss of electrons and reduction is gain of electrons. A substance that loses electrons is oxidised and acts as a reducing agent. A substance that gains electrons is reduced and acts as an oxidising agent. These two processes always occur together, because the electrons lost by one species are gained by another.',
        'When a strip of zinc is placed in copper sulfate solution, zinc atoms lose electrons and become zinc ions, while copper ions gain electrons and deposit as copper metal. The blue colour of the solution fades and the zinc strip becomes coated with reddish copper. The overall reaction is zinc plus copper two plus gives zinc two plus plus copper. Electrons are transferred directly at the metal surface, producing heat instead of useful electrical work.',
        'To get electricity, we separate the oxidation and reduction into two half-cells connected by a wire and a salt bridge. Each half-cell has an electrode dipped in a solution of its ions. The tendency of an electrode to lose or gain electrons is called its electrode potential. It cannot be measured alone, so we measure it relative to a reference electrode.',
        'The standard reference electrode is the standard hydrogen electrode, or SHE. It consists of platinum black in one molar hydrogen ion solution with hydrogen gas at one bar and 298 kelvin. Its potential is taken as exactly zero volts. Standard electrode potentials are measured under standard conditions: one molar concentration for solutions, one bar pressure for gases, and 298 kelvin. All standard potentials are written as reduction potentials by IUPAC convention.',
      ],
    },
    {
      title: 'Cell notation and calculating standard EMF',
      paragraphs: [
        'A galvanic cell is written in a special shorthand. By convention, the anode, where oxidation occurs, is written on the left, and the cathode, where reduction occurs, is written on the right. A single vertical line marks a phase boundary between metal and solution, and a double vertical line marks the salt bridge. The Daniell cell is written as zinc solid, zinc two plus aqueous, double line, copper two plus aqueous, copper solid.',
        'For a galvanic cell, the standard cell potential is E naught cell = E naught cathode minus E naught anode. Both values are reduction potentials taken from the electrochemical series. A positive cell potential means the cell reaction is spontaneous as written. A negative cell potential means the reaction is non-spontaneous in that direction, so the reverse reaction would occur.',
        'Let us apply this to the zinc-copper cell. The standard reduction potential of copper two plus to copper is plus 0.34 volts. The standard reduction potential of zinc two plus to zinc is minus 0.76 volts. Since copper has the higher reduction potential, copper is the cathode and zinc is the anode. So E naught cell = 0.34 minus minus 0.76 = plus 1.10 volts. This positive value tells us the cell works spontaneously.',
        'The electrochemical series arranges electrodes in order of decreasing reduction potential. Species at the top, like fluorine and permanganate, are strong oxidising agents. Species at the bottom, like lithium and potassium, are strong reducing agents. A metal higher in the activity series can displace a metal below it from its salt solution. This is why zinc displaces copper but copper cannot displace zinc.',
      ],
    },
    {
      title: 'The Nernst equation in depth',
      paragraphs: [
        'The standard cell potential applies only when all concentrations are one molar and all gases are at one bar. Real cells rarely work under standard conditions. As the reaction proceeds, reactant concentrations fall and product concentrations rise. This reduces the driving force, so the cell voltage drops. The Nernst equation tells us exactly how the voltage depends on concentrations.',
        'From thermodynamics, the free energy change of reaction is delta G = delta G naught plus R T natural log of Q, where Q is the reaction quotient. Also delta G = minus n F E and delta G naught = minus n F E naught. Combining these gives E = E naught minus R T over n F times natural log of Q. Converting natural log to base ten gives the form you use at 298 kelvin: E = E naught minus 0.0591 over n times log of Q.',
        'The reaction quotient Q is written as products over reactants, with each concentration raised to the power of its stoichiometric coefficient. Pure solids and pure liquids are omitted, because their activity is one. For example, in the reaction zinc solid plus copper two plus gives zinc two plus plus copper solid, Q equals concentration of zinc two plus divided by concentration of copper two plus. The solids do not appear in Q.',
        'Concentration cells are a favourite application. Take two copper electrodes in copper sulfate solutions of different concentrations, for example 0.1 molar and 0.01 molar. The standard cell potential is zero because both electrodes are the same. But the Nernst equation gives E = 0 minus 0.0591 over two times log of 0.01 over 0.1, which equals plus 0.0295 volts. The more concentrated half-cell acts as the cathode. So a cell can work using only a concentration difference.',
      ],
    },
    {
      title: 'Equilibrium constant, Gibbs energy and cell applications',
      paragraphs: [
        'When a cell is fully discharged, its potential becomes zero and the reaction reaches chemical equilibrium. Put E = 0 in the Nernst equation. Then E naught = 0.0591 over n times log K, so log K = n E naught over 0.0591 at 298 kelvin. This links electrical measurements directly to the equilibrium constant. A large positive E naught means a large equilibrium constant, meaning the reaction goes almost to completion.',
        'The standard Gibbs energy change is delta G naught = minus n F E naught cell, where n is the number of moles of electrons transferred and F is 96500 coulombs per mole. For a spontaneous cell, E naught is positive, so delta G naught is negative. This confirms that electrical work comes from the decrease in free energy. If E naught is negative, delta G naught is positive and the reaction is non-spontaneous under standard conditions.',
        'Real cells store chemical energy for practical use. The lead storage battery uses lead as anode and lead dioxide as cathode in sulfuric acid. On discharge both electrodes become lead sulfate. It is rechargeable because the reactions can be reversed by an external supply. The dry cell uses zinc and manganese dioxide. The hydrogen-oxygen fuel cell produces electricity with water as the only product, which is why it is called a clean fuel cell.',
        'A galvanic cell has practical limitations too. Over time, ions build up near the electrodes and slow the reaction. The salt bridge prevents this charge build-up by allowing ions to move and maintain electrical neutrality. If the salt bridge is removed, the circuit is broken and no current flows. Also, the cell potential decreases as reactants are consumed, which is why batteries run down with use.',
      ],
    },
    {
      title: 'Electrolysis, Faradays laws and conductivity',
      paragraphs: [
        'In electrolysis, an external source of electricity drives a non-spontaneous reaction. The cell is called an electrolytic cell. The anode is positive and oxidation still occurs there. The cathode is negative and reduction occurs there. Note the sign difference from a galvanic cell, where the anode is negative. This sign confusion is a common exam mistake, so memorise it carefully: anode is always oxidation, but its sign depends on the type of cell.',
        'Faraday\'s first law says the mass of substance deposited or liberated at an electrode is proportional to the charge passed. The charge is Q = I t, where I is current in amperes and t is time in seconds. One mole of electrons carries 96500 coulombs. Faraday\'s second law says the mass deposited by the same charge is proportional to the equivalent mass of the substance, that is, molar mass divided by n, where n is the number of electrons per formula unit.',
        'The combined formula for mass deposited is m = M times I times t divided by n times F. For example, in electrolysis of copper sulfate, copper two ions need two electrons, so n = 2. If a current of one ampere passes for 965 seconds, the charge is 965 coulombs, which is 0.01 mole of electrons. This deposits 0.005 mole of copper, which is about 0.318 grams. Always check n from the ion charge.',
        'Molar conductivity is the conducting power of all the ions produced by one mole of electrolyte in solution. It is given by lambda m = kappa times 1000 divided by M, where kappa is conductivity and M is molar concentration. Limiting molar conductivity at infinite dilution is found from Kohlrausch\'s law: the limiting molar conductivity of an electrolyte equals the sum of the limiting ionic conductivities of its ions. This law helps us find the limiting molar conductivity of weak electrolytes, which cannot be measured directly.',
      ],
    },
    {
      title: 'ISC exam focus: numericals, traps and quick revision',
      paragraphs: [
        'For numericals, write the cell reaction first and count the electrons transferred n carefully. For the zinc-copper cell, n equals two. For a cell with silver, n often equals one. Then write the Nernst equation with the right sign. If products are in the numerator of Q, increasing product concentration decreases E. If reactant concentration increases, Q becomes smaller and E increases. This directional check prevents sign errors.',
        'Typical mistakes include including solids and liquids in Q, using natural log instead of log base ten at 298 kelvin, forgetting to mulitply by 96500 in the Gibbs energy formula, and using E naught cell formula with wrong signs. Write E naught cathode minus E naught anode, not the reverse. Also remember that a positive E naught cell means a spontaneous reaction and a negative delta G naught.',
        'For Faraday questions, convert time to seconds, current to amperes, and then use m = M I t over n F. A typical question asks for the time needed to deposit a given mass, or the volume of gas liberated at the electrodes. For gas volumes, use Avogadro\'s law: one mole of any gas at standard temperature and pressure occupies 22.4 litres, and 2 moles of electrons give 1 mole of hydrogen gas.',
        'Keep a short revision list ready. E naught cell = E naught cathode minus E naught anode. E = E naught minus 0.0591 over n times log Q at 298 kelvin. delta G naught = minus n F E naught. log K = n E naught over 0.0591. m = M I t over n F. F = 96500 coulombs per mole. lambda m = kappa times 1000 over M. These seven relations cover almost every ISC numerical in this chapter.',
        'For reasoning questions, practise explaining why the salt bridge is needed, why the anode is negative in a galvanic cell, why a concentration cell has a non-zero potential, and why standard potentials are measured relative to the standard hydrogen electrode. Short clear sentences with the correct technical terms will earn full marks.',
      ],
    },
  ],
  'vid-chem-3': [
    {
      title: 'Rate of reaction, rate law and order',
      paragraphs: [
        'Chemical kinetics studies the speed of reactions and the factors that control it. The rate of a reaction is the change in concentration of a reactant or product per unit time. For a reaction where a moles of A react, rate = minus one over a times d of A by d t. The negative sign appears because reactant concentration decreases with time. Rate always has units of concentration per time, such as mole per litre per second.',
        'Average rate is measured over a finite time interval, while instantaneous rate is the slope of the concentration-time graph at a particular instant. As the reaction proceeds, reactant concentration falls, so the rate usually decreases with time. The rate at the very beginning, when concentrations are known, is called the initial rate. Initial rates are useful because the reverse reaction is negligible at the start.',
        'The rate law is an experimentally determined equation: rate = k times concentration of A raised to x times concentration of B raised to y. The powers x and y are called the orders with respect to A and B. Their sum is the overall order. The constant k is the rate constant, and its units depend on the overall order. For zero order, units are mole per litre per second; for first order, per second; for second order, litre per mole per second.',
        'A very important point: the powers in the rate law are not taken from the balanced chemical equation. They must be found by experiment. For example, the reaction of hydrogen with bromine has a complex rate law involving a square root of hydrogen concentration. Molecularity, on the other hand, is a theoretical count of the number of molecules taking part in an elementary step. Molecularity is always a small whole number and applies only to an elementary step, not to the overall balanced reaction.',
      ],
    },
    {
      title: 'Zero order and first order integrated rate laws',
      paragraphs: [
        'For a zero order reaction, rate = k, so concentration falls at a constant rate. Integrating gives concentration of A at time t equals initial concentration minus k t. A graph of concentration against time is a straight line with slope minus k. The half-life is the initial concentration divided by two k. Notice that half-life changes with initial concentration for zero order reactions.',
        'For a first order reaction, rate = k times concentration of A. Separating variables and integrating gives natural log of initial concentration over remaining concentration equals k t. Converting to base ten gives k = 2.303 over t times log of initial concentration over remaining concentration. A graph of log of concentration against time is a straight line with slope minus k over 2.303. A graph of natural log of concentration against time has slope minus k.',
        'Setting remaining concentration equal to half of the initial value gives the half-life: t half = 0.693 over k. This is constant and does not depend on initial concentration. That is why radioactive decay, which is first order, has a fixed half-life. For n half-lives, the fraction remaining is one by two raised to the power n. After one half-life 50 percent remains, after two 25 percent, after three 12.5 percent, and after four 6.25 percent.',
        'Examples of first order reactions include radioactive decay, decomposition of hydrogen peroxide, hydrolysis of sucrose in acid solution, and the conversion of cyclopropane to propene. A pseudo first order reaction is one that is really higher order but behaves as first order because one reactant is present in large excess. Acid hydrolysis of an ester in water is the classic example: water concentration hardly changes, so the rate depends only on the ester concentration.',
      ],
    },
    {
      title: 'Determining order by experiment',
      paragraphs: [
        'The order of a reaction can be found in several ways. The graphical method is the most reliable. Plot concentration against time, log concentration against time, and one over concentration against time. Which plot gives a straight line tells you the order. Concentration against time linear means zero order, log concentration linear means first order, and one over concentration linear means second order.',
        'The half-life method compares half-lives at different initial concentrations. If half-life is constant, the reaction is first order. If half-life doubles when initial concentration doubles, the reaction is zero order, because t half is proportional to initial concentration for zero order. If half-life halves when concentration doubles, the reaction is second order. In general, if half-life is proportional to initial concentration raised to one minus n, the order is n.',
        'The initial rate method uses experiments with different starting concentrations. If doubling the concentration of A doubles the initial rate, the order with respect to A is one. If doubling the concentration makes the rate four times larger, the order is two. If there is no change in rate, the order is zero. This method works well when the rate law has the form rate = k times A to the x times B to the y, and each reactant is varied one at a time.',
        'The integrated method uses one experiment and substitutes values into the integrated rate equation. If the same k value is obtained with data from different times, the assumed order is correct. In numerical problems, always check the units of k first. If the units are per second, the reaction is first order. This single check can save a lot of time in multiple choice questions.',
      ],
    },
    {
      title: 'Collision theory, temperature and the Arrhenius equation',
      paragraphs: [
        'Collision theory explains rates at the molecular level. Molecules react only when they collide with enough energy to break old bonds and with proper orientation. The minimum energy needed for an effective collision is called the threshold energy or activation energy. The fraction of molecules with energy above the activation energy increases rapidly with temperature, which is why reactions speed up when heated.',
        'The Arrhenius equation links the rate constant to temperature: k = A times e raised to minus E a over R T. Here A is the frequency factor, related to the number and orientation of collisions. E a is the activation energy in joules per mole, R is the gas constant 8.314 joules per mole per kelvin, and T is the absolute temperature. Taking logarithms gives log k = log A minus E a over 2.303 R T. A graph of log k against one over T is a straight line with slope minus E a over 2.303 R.',
        'For two different temperatures, log of k two over k one equals E a over 2.303 R times one over T one minus one over T two. A useful rough rule says that near room temperature, the rate doubles for every ten kelvin rise in temperature. But this is only an approximation; always use the Arrhenius equation when activation energy is given. Remember that temperature increases the rate constant, not the concentration. Equilibrium position may shift slightly, but the main effect is faster attainment of equilibrium.',
        'A catalyst increases the rate by providing an alternative path with lower activation energy. It does not change the activation energy of the uncatalysed path, does not change enthalpy change of reaction, and does not change the equilibrium constant. A catalyst is consumed and regenerated in the mechanism, so its mass and chemical nature are unchanged at the end. Enzymes are biological catalysts that are highly specific and work under mild conditions.',
      ],
    },
    {
      title: 'Graphs, units and temperature effects in questions',
      paragraphs: [
        'Graph questions are common in ISC kinetics. For a zero order reaction, the concentration-time graph is a straight line sloping downward. For a first order reaction, the concentration-time graph is an exponential decay curve, while the natural log graph is a straight line sloping downward. For a second order reaction, the graph of one over concentration against time is a straight line sloping upward. Read the axes carefully before naming the order.',
        'From the slope of the first order log graph, the rate constant is minus slope times 2.303. From the slope of the natural log graph, the rate constant is minus slope directly. From the Arrhenius graph, the activation energy is minus slope times 2.303 R. These three slope relations are worth memorising, because they let you answer graph questions quickly without deriving anything.',
        'Temperature questions often ask why a reaction speeds up. Give two reasons: more molecules have energy greater than the activation energy, and collision frequency increases slightly. The first reason is by far the more important. Also remember that a catalyst lowers activation energy and therefore increases the fraction of molecules that can react, without raising the temperature.',
        'For numericals, first identify the order from the data or the units of k. Then choose the correct integrated rate law. For first order, use the half-life method when possible because it is faster. For zero order, use concentration equals initial minus k t. Keep all concentrations in the same units, because the rate constant depends on those units.',
      ],
    },
    {
      title: 'ISC exam focus: solved patterns and traps',
      paragraphs: [
        'A typical board numerical says: a first order reaction is 50 percent complete in 10 minutes. What fraction remains after 40 minutes? The quick solution finds the number of half-lives: 40 divided by 10 equals 4. Remaining fraction equals one by two raised to the power four, which is one sixteenth, or 6.25 percent. This method works whenever the time is a simple multiple of half-life.',
        'Another pattern asks for the time to complete a certain percentage. For a first order reaction, use k = 2.303 over t times log of initial over remaining. For example, if 90 percent reacts, remaining is 10 percent, so initial over remaining is 10, and t = 2.303 over k times log 10, which is 2.303 over k. Time for 99.9 percent completion is 6.909 over k. Notice how slowly the last small fraction reacts.',
        'Typical traps include using log base ten and natural log interchangeably, forgetting to convert minutes to seconds when k is in per second, and assuming half-life is constant for every reaction. Also, if k is given in mole per litre per second, the reaction is zero order, not first order. If a question says concentration doubles four times in a certain time, be careful to read whether it is a doubling time, which is a different concept.',
        'For Arrhenius numericals, convert activation energy from kilojoules to joules, and temperatures to kelvin by adding 273. Then use the two-temperature formula carefully with T one in the denominator of the first bracket. A useful check: if T two is greater than T one, the bracket is positive, so k two is greater than k one. If your answer gives the opposite, check the sign of the bracket.',
        'Finally, write definitions in exact words. Order is the sum of powers of concentration terms in the experimental rate law. Molecularity is the number of reacting species taking part in an elementary step. Half-life is the time in which half of the reactant is consumed. Rate constant is the rate of reaction when all reactant concentrations are unity. Clear definitions earn easy marks.',
      ],
    },
  ],

  'vid-chem-4': [
    {
      title: 'Haloalkanes: classification, naming and physical properties',
      paragraphs: [
        'Haloalkanes are compounds in which one or more hydrogen atoms of an alkane are replaced by halogen atoms. If the halogen is attached to an sp three hybridised carbon, the compound is a haloalkane. If it is attached to an sp two carbon of an aromatic ring, the compound is a haloarene. This difference is very important, because haloarenes are much less reactive towards nucleophilic substitution.',
        'Haloalkanes are classified as primary, secondary or tertiary depending on the number of carbon atoms attached to the carbon that carries the halogen. In IUPAC naming, the halogen is treated as a prefix, for example chloro, bromo or iodo, and the longest carbon chain is numbered to give the halogen the lowest possible locant. Common names use alkyl halide names such as ethyl bromide for bromoethane and isopropyl chloride for 2-chloropropane.',
        'Physical properties follow simple trends. Haloalkanes are heavier than the corresponding alkanes because halogens have higher atomic mass. Boiling points increase with molecular mass and with the size of the halogen, so iodo derivatives have the highest boiling points. Boiling points also follow the order primary, then secondary, then tertiary for isomers, because branching reduces surface contact and van der Waals forces. Haloalkanes are only slightly soluble in water but dissolve well in organic solvents.',
        'The carbon-halogen bond is polar because halogens are more electronegative than carbon. This makes the carbon atom electron-poor, or electrophilic, and allows nucleophiles to attack it. The bond strength decreases in the order carbon-fluorine, carbon-chlorine, carbon-bromine, carbon-iodine. Therefore reactivity towards nucleophilic substitution increases in the same order, with iodides the most reactive and fluorides the least. The carbon-fluorine bond is too strong to break easily, even though it is the most polar.',
      ],
    },
    {
      title: 'SN2 mechanism: one step, backside attack, inversion',
      paragraphs: [
        'The SN2 mechanism is a concerted, one-step nucleophilic substitution. The nucleophile attacks the carbon from the side opposite to the leaving group, while the leaving group departs at the same time. The carbon passes through a transition state in which it is bonded partially to both the incoming nucleophile and the outgoing halogen. In the transition state, the carbon atom is approximately sp two hybridised and planar.',
        'Because the nucleophile attacks from the back, the configuration at a chiral carbon is inverted. This is called Walden inversion. It is like turning an umbrella inside out in a gust of wind. If the starting material is the S enantiomer, the SN2 product is mainly the R enantiomer, provided the priority order of groups does not change. In the exam, always state that SN2 gives inversion of configuration with one hundred percent stereochemical purity in the ideal case.',
        'The rate law for SN2 is rate = k times concentration of alkyl halide times concentration of nucleophile. It is a second order reaction, first order with respect to each reactant. This is why SN2 is called bimolecular. The two species collide in the rate-determining step, so both concentrations affect the rate.',
        'SN2 prefers primary halides because the backside approach is not blocked by other groups. Steric crowding slows the reaction sharply. The reactivity order is methyl greater than primary greater than secondary greater than tertiary. Tertiary halides show essentially no SN2 because the three alkyl groups block the backside path. Polar aprotic solvents such as acetone, dimethyl sulfoxide and dimethylformamide speed up SN2 by dissolving the nucleophile without hydrogen bonding to it, leaving it more free and reactive.',
      ],
    },
    {
      title: 'SN1 mechanism: carbocation, racemisation and rearrangement',
      paragraphs: [
        'The SN1 mechanism is a two-step process. In the slow first step, the carbon-halogen bond breaks heterolytically to form a carbocation and a halide ion. This is the rate-determining step. In the fast second step, the nucleophile attacks the planar carbocation. Because step one involves only the haloalkane, the rate law is rate = k times concentration of alkyl halide, first order overall. That is why the mechanism is called unimolecular.',
        'The carbocation intermediate is planar with an empty p orbital. The nucleophile can attack from either face with equal probability. Starting from a single enantiomer, the product is a racemic mixture of both enantiomers. This is the stereochemical signature of SN1, in contrast to the inversion seen in SN2. The degree of racemisation may be slightly incomplete if some ion pairing occurs, but for ISC purposes, write racemic mixture.',
        'SN1 is favoured by tertiary halides because tertiary carbocations are stabilised by hyperconjugation and inductive effects from three alkyl groups. The stability order is tertiary greater than secondary greater than primary greater than methyl. Secondary halides can go by either path depending on conditions. Polar protic solvents such as water, ethanol and formic acid stabilise the carbocation through solvation and hydrogen bonding, so they favour SN1.',
        'Carbocations can rearrange to become more stable. A secondary carbocation next to a tertiary centre may undergo a hydride shift, in which a hydrogen atom with its electron pair moves across, turning it into a tertiary carbocation. Methyl shifts can also occur. When the rearranged carbocation is attacked by the nucleophile, the product may have a different carbon skeleton than expected from simple substitution. This rearrangement is strong evidence for a carbocation intermediate. In SN2, no such rearrangement occurs because there is no free carbocation.',
      ],
    },
    {
      title: 'Elimination reactions E1 and E2: competition and conditions',
      paragraphs: [
        'Haloalkanes can also undergo elimination, in which the halogen and a hydrogen atom on the adjacent carbon are removed to form an alkene. Elimination is promoted by a strong base and by heating. In alcoholic potassium hydroxide, elimination competes with substitution. Aqueous potassium hydroxide favours substitution, while alcoholic potassium hydroxide favours elimination. This is a classic ISC reasoning question.',
        'In the E2 mechanism, the base removes a beta hydrogen while the halogen leaves, all in one concerted step. The rate law is second order: rate = k times alkyl halide times base. E2 prefers tertiary and secondary halides, and it needs an anti-periplanar arrangement of the departing hydrogen and halogen. Primary halides can also undergo E2 with bulky bases, but substitution is usually the main path.',
        'The E1 mechanism is a two-step process like SN1. First a carbocation forms slowly, then a base removes a beta proton to give the alkene. The rate depends only on the halide concentration, so it is first order. E1 occurs with tertiary halides in polar protic solvents without strong base, and it is favoured by heat. Tertiary butyl bromide in aqueous ethanol gives a mixture of substitution and E1 products.',
        'When an alkene can form in more than one way, the more substituted alkene is usually the major product. This is known as Saytzeff or Zaitsev rule. For example, dehydrohalogenation of 2-bromobutane gives mainly but-2-ene rather than but-1-ene. If a bulky base such as potassium tertiary butoxide is used, the less substituted terminal alkene may be favoured, which is called the Hofmann product. Understanding both rules helps in prediction questions.',
      ],
    },
    {
      title: 'Named reactions, haloarenes and preparation methods',
      paragraphs: [
        'Several named reactions are important for ISC. Finkelstein reaction converts a chloro or bromo alkane to an iodo alkane by heating with sodium iodide in dry acetone. Sodium chloride or bromide precipitates out, which pushes the equilibrium forward. Swarts reaction converts a chloroalkane to a fluoroalkane using silver fluoride or mercury fluoride. Wurtz reaction couples two haloalkanes using sodium in dry ether to form a higher alkane.',
        'Wurtz-Fittig reaction joins an aryl halide with an alkyl halide using sodium in dry ether to give an alkylbenzene. Sandmeyer reaction converts a diazonium salt into an aryl chloride or bromide using copper one chloride or copper one bromide. These reactions are important for preparing specific halides and aromatic compounds. Also remember the preparation of haloalkanes from alcohols using hydrogen halides, phosphorus halides such as PCl five, PCl three, and thionyl chloride. Thionyl chloride is preferred because the other products are gases that escape, giving a pure product.',
        'Haloarenes such as chlorobenzene are much less reactive toward nucleophilic substitution than haloalkanes. There are three reasons. First, the carbon-halogen bond has partial double bond character because lone pairs on the halogen take part in resonance with the aromatic ring, making the bond shorter and stronger. Second, the sp two carbon is more electronegative and holds the bond more tightly. Third, backside attack is blocked by the ring, and the approach of a nucleophile is hindered by the electron cloud of the ring.',
        'Haloarenes can undergo nucleophilic aromatic substitution if the ring has strong electron-withdrawing groups such as nitro groups at ortho and para positions. These groups stabilise the negatively charged intermediate called the Meisenheimer complex. Examples include the conversion of 2,4-dinitrochlorobenzene to 2,4-dinitrophenol with aqueous alkali under mild conditions. Chlorobenzene itself needs very harsh conditions, such as sodium hydroxide at about 623 kelvin and high pressure, which is why the difference matters in exams.',
      ],
    },
    {
      title: 'ISC exam focus: decision tables, mechanisms and traps',
      paragraphs: [
        'For prediction questions, use a simple decision table. Strong nucleophile with primary or methyl halide gives SN2 with inversion. Weak nucleophile such as water or alcohol with tertiary halide gives SN1 with racemisation. Strong base such as alcoholic potassium hydroxide with heat gives E2, and tertiary halide gives mainly alkene. Secondary halides may give mixtures, so read the reaction conditions carefully: aqueous means substitution, alcoholic means elimination.',
        'Mechanism questions ask you to draw curved arrows showing electron movement. For SN2, draw the nucleophile attacking the carbon and the carbon-halogen bond breaking at the same time. For SN1, draw the carbon-halogen bond breaking first to form a carbocation, then the nucleophile attacking. For E2, draw the base removing the beta hydrogen while the halogen leaves. Label the rate-determining step in SN1 and E1 clearly.',
        'Common traps include calling SN1 racemisation complete when there is partial inversion, forgetting that tertiary halides do not undergo SN2, and mixing up the reactivity order of halides. Remember reactivity of carbon-halogen bond: carbon-iodine is easiest to break, so iodoalkanes are most reactive towards SN1 and SN2. But in elimination, the order can differ because the transition state has some carbanion character.',
        'For the Lucas test, tertiary alcohols react immediately with concentrated hydrochloric acid and zinc chloride to give the cloudy alkyl chloride. Secondary alcohols react in about five minutes, and primary alcohols react only on heating. This test is based on carbocation stability, which mirrors SN1. The Lucas test is often asked as a distinguishing test, so remember the time order clearly.',
        'Finally, keep these key lines ready. SN2 proceeds with inversion and is second order. SN1 proceeds through a planar carbocation, is first order and gives racemisation. E2 is second order and follows Saytzeff rule with normal bases. E1 is first order and goes through carbocation. Aqueous alkali favours substitution and alcoholic alkali favours elimination.',
      ],
    },
  ],
  // DEEP_CHEM_MORE
};
