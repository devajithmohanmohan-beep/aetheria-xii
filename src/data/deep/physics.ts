import type { DeepChapter } from '../library';

export const DEEP_PHYSICS: Record<string, DeepChapter[]> = {
  'vid-phy-1': [
    {
      title: 'Maxwell\'s equations as physical ideas',
      paragraphs: [
        'Electromagnetism rests on four equations known as Maxwell\'s equations. You do not need to memorise their integral forms at ISC level, but you must understand the ideas behind them. The first idea is Gauss\'s law for electricity: electric field lines start on positive charges and end on negative charges. The total electric flux through a closed surface is charge enclosed divided by epsilon naught.',
        'The second idea is Gauss\'s law for magnetism: there are no magnetic monopoles. Magnetic field lines always form closed loops, so the net magnetic flux through any closed surface is zero. The third idea is Faraday\'s law of induction: a changing magnetic flux produces an induced electric field. This field is non-conservative, and it drives the induced current in a coil.',
        'The fourth idea is the Ampere-Maxwell law. Ampere explained how a current produces a magnetic field. Maxwell noticed that in a charging capacitor, the wire carries current but the gap carries none, yet a magnetic field exists in the gap. He proposed that a changing electric flux also acts as a current and produces a magnetic field.',
        'This addition is called the displacement current. Its magnitude is epsilon naught times the rate of change of electric flux. With this term, electricity and magnetism are fully symmetric. A changing electric field produces a magnetic field, and a changing magnetic field produces an electric field. In empty space, the two fields can sustain each other forever, moving forward as an electromagnetic wave.',
      ],
    },
    {
      title: 'Properties of electromagnetic waves',
      paragraphs: [
        'An electromagnetic wave is a transverse wave. The electric field vector, the magnetic field vector and the direction of propagation are mutually perpendicular. If the electric field oscillates along the y-axis and the magnetic field along the z-axis, the wave travels along the x-axis. This is described by saying E cross B gives the direction of propagation, using the right-hand rule.',
        'In a vacuum, the electric and magnetic fields oscillate in phase. When the electric field reaches its maximum, the magnetic field also reaches its maximum. This is different from the energy sharing in a mechanical wave; here both fields peak together. The ratio of peak electric field to peak magnetic field equals the speed of light: E naught over B naught equals c.',
        'Electromagnetic waves need no medium. They can travel through vacuum at the speed c, about three times ten to the eighth metres per second. In a material medium, the speed is lower: v = c / n, where n is the refractive index of the medium. The frequency is fixed by the source and does not change on entering a medium. The wavelength changes and equals lambda naught divided by n.',
        'Electromagnetic waves carry energy and momentum. The energy density is shared equally between electric and magnetic fields. The intensity of a plane wave in vacuum is given by I = epsilon naught c E rms squared, or half epsilon naught c E naught squared. Because the wave carries momentum, it exerts radiation pressure. This pressure is very small for ordinary light, but it is important for solar sails and for the tails of comets.',
      ],
    },
    {
      title: 'Speed of light and field relations',
      paragraphs: [
        'Maxwell\'s equations in vacuum give a wave equation for both the electric field and the magnetic field. The wave speed that appears in the equation is c = 1 divided by the square root of mu naught times epsilon naught. Here mu naught is the permeability of free space, equal to four pi times ten to the minus seven tesla metre per ampere. Epsilon naught is the permittivity of free space, about 8.85 times ten to the minus twelve farad per metre.',
        'Putting the numbers in gives a speed of about three times ten to the eighth metres per second. This agreed with the measured speed of light and led Maxwell to conclude that light itself is an electromagnetic wave. It was a great unification of optics and electromagnetism. Later, Hertz produced electromagnetic waves in the laboratory and confirmed the prediction.',
        'The relation between the peak fields follows from energy or from the wave equation: E naught = c B naught. This means the electric field amplitude is numerically much larger than the magnetic field amplitude, because c is huge. For example, an electric field amplitude of three hundred volts per metre corresponds to a magnetic field amplitude of one microtesla.',
        'Numericals usually combine c = f lambda, E naught = c B naught, and the wave equation. A typical question gives frequency and asks for wavelength and peak magnetic field. Another gives intensity and asks for peak electric field using I = half epsilon naught c E naught squared. Keep units in SI: frequency in hertz, wavelength in metres, electric field in volts per metre, and magnetic field in tesla.',
      ],
    },
    {
      title: 'The electromagnetic spectrum in detail',
      paragraphs: [
        'The electromagnetic spectrum is the complete range of electromagnetic waves arranged by frequency or wavelength. From shortest wavelength to longest wavelength, the order is gamma rays, X-rays, ultraviolet rays, visible light, infrared rays, microwaves, and radio waves. Since c = f lambda, frequency is inversely proportional to wavelength. So gamma rays have the highest frequency and energy, and radio waves have the lowest.',
        'Gamma rays are produced by nuclear transitions and radioactive decay. They are used in cancer therapy and sterilising medical equipment. X-rays are produced when fast electrons strike a metal target. They are used in radiography and crystal structure studies. Ultraviolet rays come from the Sun and arc lamps. They are used for sterilisation and vitamin D synthesis, but excess exposure causes skin cancer and cataracts.',
        'Visible light ranges from about four hundred nanometres at the violet end to about seven hundred nanometres at the red end. It is used for vision and photosynthesis. Infrared radiation is emitted by warm objects and is used in remote controls and night vision. Microwaves are used in radar, satellite communication and microwave ovens, where they resonate with water molecules. Radio waves are used for broadcasting and mobile communication.',
        'Physics questions often ask why greenhouse gases warm the Earth. The answer is that the atmosphere is transparent to incoming visible light but absorbs outgoing infrared radiation and re-emits some of it back towards the surface. Another common question asks which wave has greater speed in vacuum. The answer is all electromagnetic waves have the same speed c in vacuum, regardless of frequency.',
      ],
    },
    {
      title: 'Intensity, momentum and radiation pressure',
      paragraphs: [
        'Intensity is the energy passing per unit area per unit time. For a point source radiating power P equally in all directions, the intensity at distance r is I = P / 4 pi r squared. This inverse square law applies to light from a small lamp or the Sun, assuming no absorption. The amplitude of the electric field therefore decreases as one over r.',
        'For a plane electromagnetic wave in vacuum, the average electric energy density is one quarter epsilon naught E naught squared. The average magnetic energy density is equal to it. So the total average energy density is half epsilon naught E naught squared. Multiplying by the speed c gives intensity: I = half epsilon naught c E naught squared. Sometimes the RMS field is used, giving I = epsilon naught c E rms squared.',
        'Electromagnetic waves carry linear momentum with magnitude U over c, where U is the energy carried. When radiation strikes a surface, this momentum transfer produces a force. The radiation pressure on a perfectly absorbing surface is I over c, and on a perfectly reflecting surface it is two I over c. For sunlight, the intensity near Earth is about 1360 watts per square metre, called the solar constant.',
        'In numericals, keep the factor of two clear for reflection. A solar sail works best when it is highly reflective, because the reflected photons transfer twice the momentum. The force on a sail of area A is two times intensity times area divided by c. This force is tiny but continuous, so over long times it can accelerate a spacecraft significantly.',
      ],
    },
    {
      title: 'ISC exam focus: common questions and traps',
      paragraphs: [
        'Common numericals ask for wavelength from frequency, frequency from wavelength, peak magnetic field from peak electric field, and intensity from peak electric field. For example, if E naught is six hundred volts per metre, then B naught equals E naught over c, which equals two times ten to the minus six tesla. If the frequency is given, find wavelength by lambda equals c over f, then decide which part of the spectrum it belongs to.',
        'Direction questions use the right-hand rule. If E is along i and B is along j, then E cross B is along k, so the wave travels along k. If the question says the wave travels along minus k, reverse one of the fields. Remember that the direction of propagation is the direction of E cross B, not B cross E. This is a common one-mark trap.',
        'Reasoning questions ask about phase, transverse nature and medium dependence. The fields are in phase in vacuum. The wave is transverse because both fields are perpendicular to the direction of travel. In a medium, frequency stays the same while speed and wavelength decrease. Also remember that electromagnetic waves can be polarised, which shows their transverse nature, while longitudinal sound waves cannot be polarised.',
        'Another trap is to confuse the peak value and RMS value. The relation E naught = c B naught uses peak values, while the intensity formula I = epsilon naught c E rms squared uses RMS values. If you mix them, you will be off by a factor of two. Also, the displacement current is not a flow of charge. It is a changing electric flux that acts like a current in producing a magnetic field.',
        'Keep a short list of values: c equals three times ten to the eighth metres per second, mu naught equals four pi times ten to the minus seven, epsilon naught equals 8.85 times ten to the minus twelve, solar constant equals 1360 watts per square metre, visible range is four hundred to seven hundred nanometres, and one nanometre equals ten to the minus nine metres. These values save time and avoid unit mistakes.',
      ],
    },
  ],

  'vid-phy-2': [
    {
      title: 'Wavefronts, coherence and the idea of interference',
      paragraphs: [
        'Light behaves as a wave, and wave optics explains phenomena that ray optics cannot. Interference is the modification of intensity produced by the superposition of two or more waves. For a stable interference pattern, the sources must be coherent. Two sources are coherent if they have the same frequency and a constant phase difference that does not change with time.',
        'Ordinary light sources such as bulbs emit light in random short bursts from many atoms. So two separate bulbs cannot produce a stable interference pattern, because their phase difference changes rapidly and randomly. To get coherence, we use a single source and split its light into two parts. Young\'s double-slit experiment does exactly this: light first passes through one slit, then through two slits, so the two slits act as coherent secondary sources.',
        'According to Huygens\' principle, every point on a wavefront acts as a source of secondary wavelets. The common tangent to these wavelets gives the new wavefront. Each slit therefore sends out cylindrical or spherical wavelets. These wavelets overlap on the screen and their amplitudes add according to the principle of superposition.',
        'At a point where crest meets crest, the waves interfere constructively and the intensity is maximum. This gives a bright fringe. Where crest meets trough, they interfere destructively and the intensity is minimum, giving a dark fringe. For two identical waves of intensity I naught, the resultant intensity at a phase difference phi is I = 4 I naught cos squared of phi over two. The maximum is four times a single wave\'s intensity, showing that energy is redistributed, not created.',
      ],
    },
    {
      title: 'Young\'s double-slit experiment: full derivation',
      paragraphs: [
        'Consider two slits S one and S two separated by distance d. A screen is placed at distance D from the slits, with D much larger than d. Take a point P on the screen at distance x from the central point O. The path from S one to P is slightly shorter than the path from S two to P. The path difference delta is approximately d sin theta, and for small angles sin theta is approximately theta equals x over D, so delta = x d over D.',
        'For bright fringes, the path difference must be a whole number of wavelengths: delta = n lambda, where n is zero, one, two and so on. Substituting gives x = n lambda D over d. For dark fringes, the path difference must be an odd multiple of half a wavelength: delta = two n minus one times lambda over two, where n is one, two, three and so on. The central fringe at x = 0 is always bright because the path difference is zero.',
        'The distance between two consecutive bright fringes is called fringe width beta. It is beta = x n plus one minus x n equals lambda D over d. The same formula holds for dark fringes. Note that the fringe width is uniform on the screen for small angles. All bright fringes have equal intensity in the ideal case with equal slit widths, and all dark fringes have zero intensity.',
        'The derivation assumes monochromatic light, equal slit widths, coherent sources, and small angles. If white light is used, different wavelengths give different fringe widths, so the central fringe is white and the nearby fringes are coloured, with red on the outside and violet on the inside. The central white fringe is a direct consequence of zero path difference for all wavelengths.',
      ],
    },
    {
      title: 'Changes in the pattern: medium, sheet, slit width and intensity',
      paragraphs: [
        'Many exam questions ask what happens to the fringe pattern when something changes. The key formula beta = lambda D over d gives the answer quickly. If D increases, fringes become wider. If d increases, fringes become narrower. If the whole apparatus is placed in a liquid of refractive index n, the wavelength becomes lambda over n, so the fringe width becomes beta over n. The frequency and colour do not change.',
        'If one slit is covered with a thin transparent sheet of thickness t and refractive index n, the light passing through that slit travels an extra optical path of n minus one times t. This introduces an additional path difference, and the whole pattern shifts towards the side of the covered slit. The shift is given by beta times n minus one times t divided by lambda. If t is increased, the shift increases.',
        'If the source slit is made wider or the two slits have unequal widths, the contrast of the fringes decreases. The bright fringes become less bright and the dark fringes are no longer completely dark. The fringe width does not change, only the contrast. If one slit is closed completely, interference disappears and the screen shows a single-slit diffraction pattern with a broad central maximum.',
        'What happens if the experiment is done in water? The wavelength of light in water is smaller, so fringe width decreases. What happens if the distance between slits and screen is halved? Fringe width halves. What happens if red light is replaced by blue light? Blue has smaller wavelength, so fringe width decreases. These qualitative questions are very common in ISC, and each can be answered in one line using the proportionality beta proportional to lambda and D, and inversely proportional to d.',
      ],
    },
    {
      title: 'Diffraction at a single slit and the diffraction grating',
      paragraphs: [
        'Diffraction is the bending of light around the edges of obstacles or through narrow openings. It becomes noticeable when the size of the opening is comparable to the wavelength of light. In single-slit diffraction, plane waves fall on a slit of width a. The pattern on the screen has a broad central maximum, with alternating dark and bright bands on both sides.',
        'The condition for dark fringes, or minima, is a sin theta = n lambda, where n is one, two, three and so on. Notice that the central point theta equals zero is a maximum, not a minimum. The central maximum is twice as wide as the secondary maxima. The intensity of the secondary maxima falls off rapidly with distance from the centre. For small angles, the linear width of the central maximum on a screen at distance D is two lambda D over a.',
        'A diffraction grating consists of a large number of parallel slits of equal width, separated by a regular distance d. Principal maxima occur when d sin theta = n lambda. The maxima are very sharp and bright because many slits contribute constructively. Grating is used in spectrometers to measure wavelength accurately. The resolving power of a grating increases with the number of lines and with the order n.',
        'Diffraction also limits the resolution of optical instruments such as telescopes and microscopes. The Rayleigh criterion states that two point sources are just resolved when the central maximum of the diffraction pattern of one source falls on the first minimum of the other. The minimum angular separation is theta = 1.22 lambda over D, where D is the aperture diameter. This is why large telescope mirrors give sharper images, and why electron microscopes can see much smaller objects than optical microscopes.',
      ],
    },
    {
      title: 'Polarisation and the transverse nature of light',
      paragraphs: [
        'Interference and diffraction show that light is a wave, but they do not tell us whether the wave is transverse or longitudinal. Polarisation does. A transverse wave can oscillate in different directions perpendicular to the direction of travel. Ordinary light from a bulb has electric field oscillations in all directions, so it is unpolarised. If we can restrict the oscillations to one plane, the light is plane polarised.',
        'Polarisation can be achieved by passing unpolarised light through a polaroid sheet, which is a material containing long-chain molecules aligned in one direction. The sheet transmits only the component of the electric field along its transmission axis, absorbing the perpendicular component. If a second polaroid is placed in the path, the intensity transmitted depends on the angle theta between the two transmission axes, according to Malus\' law: I = I naught cos squared theta.',
        'If the two polaroids are crossed, with their axes perpendicular, theta is ninety degrees and no light passes through. If they are parallel, theta is zero and all the light passes through. Reflected light from a smooth surface such as water or glass is partially polarised. At a particular angle called the Brewster angle, the reflected light is completely plane polarised. Brewster\'s law gives tan of the polarising angle equals the refractive index of the reflecting medium.',
        'Polarisation has many practical applications. Polaroid sunglasses reduce glare from horizontal surfaces by blocking horizontally polarised light. Polarisation is used in liquid crystal displays and in stress analysis of transparent materials. Because sound waves in air are longitudinal, they cannot be polarised. The existence of polarisation is therefore clear evidence that light is a transverse wave.',
      ],
    },
    {
      title: 'ISC exam focus: numericals, ratios and common errors',
      paragraphs: [
        'The most common numerical in this chapter uses beta = lambda D over d. A typical question gives wavelength in nanometres, slit separation in millimetres, and screen distance in metres. Convert everything to SI before substituting. For example, lambda six hundred nanometres is six times ten to the minus seven metres, and d zero point two millimetres is two times ten to the minus four metres. Then beta is three millimetres when D is one metre.',
        'Questions also ask for intensity at a point on the screen. Use I = 4 I naught cos squared of phi over two, where phi = 2 pi delta over lambda. If the path difference is lambda over four, the phase difference is pi over two, so I = 4 I naught cos squared of pi over four, which equals 2 I naught. Remember that the intensity at the centre is 4 I naught, not I naught.',
        'Common mistakes include using the dark fringe formula n lambda over two for every n. For dark fringes, the path difference is an odd multiple of lambda over two: lambda over two, three lambda over two, five lambda over two. So write two n minus one times lambda over two, with n starting from one. Another mistake is to say fringe width changes when the intensity changes; it does not.',
        'For single slit diffraction, do not confuse the formula a sin theta = n lambda with the double slit bright fringe condition. In double slit, d sin theta = n lambda gives bright fringes. In single slit, a sin theta = n lambda gives dark fringes. Here a is the slit width, not the slit separation. For a grating, d sin theta = n lambda gives bright principal maxima, where d is the distance between adjacent slits.',
        'Keep the key proportionalities ready for reasoning questions: beta is directly proportional to wavelength, directly proportional to screen distance, inversely proportional to slit separation, and inversely proportional to refractive index of the medium. Intensity ratio between bright and dark fringes is four to one for equal sources. Energy is redistributed from dark regions to bright regions, so total energy is conserved.',
      ],
    },
  ],
  'vid-phy-3': [
    {
      title: 'Alternating current, phasors and pure R, L, C circuits',
      paragraphs: [
        'Alternating current changes its direction periodically. In India, the domestic supply has frequency 50 hertz and voltage about 220 volts RMS. The instantaneous voltage is V = V naught sin omega t, where V naught is the peak value and omega = 2 pi f is the angular frequency. The RMS value is V rms = V naught over square root of two. For domestic supply, V rms is 220 volts, so the peak value is about 311 volts.',
        'In a pure resistor, current and voltage are in phase. The resistor obeys Ohm\'s law at every instant, so I naught = V naught over R. Average power over a full cycle is P = V rms I rms = I rms squared R. In a pure inductor, the voltage leads the current by ninety degrees. The inductive reactance is X L = omega L, and it increases with frequency. In a pure capacitor, the voltage lags the current by ninety degrees, and the capacitive reactance is X C = 1 over omega C, which decreases with frequency.',
        'In a pure inductor or pure capacitor, the average power over a complete cycle is zero. Energy is stored in the magnetic field of the inductor or the electric field of the capacitor during one quarter cycle, and returned to the source in the next quarter cycle. Such a current is called wattless current. This is why the power factor is zero for a purely reactive circuit.',
        'Phasors make AC calculations easy. A phasor is a rotating vector whose length represents the peak value and whose angle with a reference axis represents the phase. In a series circuit, current is taken as the reference phasor. The voltage across the resistor is drawn along the current, the voltage across the inductor is drawn ninety degrees ahead, and the voltage across the capacitor is drawn ninety degrees behind. These phasors are added vectorially, not as ordinary numbers.',
      ],
    },
    {
      title: 'Series LCR circuit: impedance, phase and power',
      paragraphs: [
        'In a series LCR circuit, the same current flows through R, L and C. The resultant voltage is the vector sum of V R, V L and V C. Since V L and V C are opposite in direction, they partially cancel. The net reactive voltage is V L minus V C. The total voltage phasor has magnitude V = square root of V R squared plus V L minus V C squared. Dividing by the current gives the impedance: Z = square root of R squared plus X L minus X C squared.',
        'The phase angle between total voltage and current is given by tan phi = X L minus X C over R. If X L is greater than X C, the circuit is inductive and current lags voltage. If X C is greater than X L, the circuit is capacitive and current leads voltage. If they are equal, the circuit is purely resistive and current is in phase with voltage. The RMS current is I rms = V rms over Z.',
        'Average power in a series LCR circuit is P = V rms I rms cos phi, where cos phi is the power factor. It is also equal to I rms squared R, because only the resistor dissipates energy. The power factor can be between zero and one. A low power factor means a large current flows for a given power, causing more transmission losses, which is why electricity companies prefer power factor close to one.',
        'The phasor diagram for a series LCR circuit is a right-angled triangle. The horizontal side is V R, the vertical side is V L minus V C, and the hypotenuse is the total voltage V. The angle between V and V R is the phase angle phi. A useful way to remember the formulas is to treat impedance as the hypotenuse of a right triangle with base R and height X L minus X C. Then Z comes from Pythagoras and tan phi comes from height over base.',
      ],
    },
    {
      title: 'Resonance, Q-factor and applications',
      paragraphs: [
        'Resonance in a series LCR circuit occurs when the inductive reactance equals the capacitive reactance: omega L = 1 over omega C. Solving gives omega naught = 1 over the square root of L C, and the resonant frequency f naught = 1 over 2 pi times the square root of L C. At resonance, the reactive parts cancel, so impedance is minimum and equals R. The current is therefore maximum and equals V rms over R. The power factor is one, and the circuit behaves like a pure resistor.',
        'The sharpness of resonance is measured by the quality factor, or Q factor. It is defined as Q = omega naught L over R, which also equals 1 over omega naught C R, and also equals one over R times the square root of L over C. A high Q means less damping and a sharper resonance peak. In a graph of current against frequency, the peak is taller and narrower for higher Q. The bandwidth is f naught over Q.',
        'Resonance is used in radio and television tuning. The antenna circuit has a variable capacitor, and changing its capacitance changes the resonant frequency so that only the desired station frequency gives a large current. Other applications include band-pass filters, induction furnaces and magnetic resonance imaging. Resonance can be harmful too, for example when vibrations in a machine match a natural frequency of a structure.',
        'A common numerical asks for the resonant frequency of an LCR circuit, or the impedance at resonance. Always start by writing Z = R at resonance. Then the current is V over R. If the question asks for the frequency, use f naught = 1 over 2 pi square root of L C. Remember to convert microfarads to farads and millihenrys to henrys before substituting. This single unit step prevents most errors.',
      ],
    },
    {
      title: 'Transformers and power transmission',
      paragraphs: [
        'A transformer changes the voltage of an alternating supply using mutual induction. It has two coils wound on a soft iron core. The primary coil is connected to the AC source, and the secondary coil supplies the output. An alternating current in the primary produces a changing magnetic flux in the core. This changing flux links the secondary coil and induces an alternating EMF in it.',
        'For an ideal transformer, the induced EMF per turn is the same in both coils, so V s over V p = N s over N p, where N is the number of turns. If the secondary has more turns than the primary, it is a step-up transformer; if fewer, it is a step-down transformer. In an ideal transformer, power is conserved: V p I p = V s I s. So stepping up the voltage steps down the current in the same ratio.',
        'Real transformers have losses. Copper loss occurs due to resistance of the windings. Iron loss occurs due to eddy currents and hysteresis in the core. Eddy currents are reduced by using a laminated core. Flux leakage reduces the coupling between the coils. Hysteresis loss is reduced by choosing a core material with a narrow hysteresis loop, such as soft iron. Transformers work only with alternating current, because direct current gives no changing flux.',
        'Transformers are used in power transmission. Power is transmitted at high voltage and low current to reduce resistive losses in the transmission lines, since the heat loss is I squared R. The voltage is stepped up at the power station and stepped down near the consumer. This is why long-distance transmission lines operate at hundreds of kilovolts. Remember that transformers do not create energy; they only change voltage and current levels.',
      ],
    },
    {
      title: 'LC oscillations and AC through combinations',
      paragraphs: [
        'A capacitor charged and then connected across an inductor forms an LC circuit. Energy oscillates between the electric field of the capacitor and the magnetic field of the inductor. The frequency of oscillation is f = 1 over 2 pi times the square root of L C. This is the same resonant frequency that appears in the series LCR circuit. In real circuits, resistance damps the oscillation and the energy eventually becomes heat.',
        'When a resistor and capacitor are connected in series to an AC source, the impedance is Z = square root of R squared plus X C squared, and the current leads the voltage by a phase angle phi with tan phi = X C over R. For a resistor and inductor in series, Z = square root of R squared plus X L squared, and current lags voltage with tan phi = X L over R. These are special cases of the general LCR formula with one reactance set to zero.',
        'In a parallel LCR circuit, the current through each branch is different, and at resonance the net current from the source is minimum while the circulating current between L and C can be large. This is called current resonance or acceptor circuit in some textbooks. For ISC, the series LCR circuit is the main focus, but understanding the parallel case helps in objective questions and in understanding radio tuning circuits.',
        'A useful check for AC circuits is to remember which element leads and which lags. The mnemonic is CIVIL: in a capacitor, current leads voltage; in an inductor, voltage leads current. For a resistor, they are in phase. Write this on rough work at the start of the paper and check every phasor diagram against it.',
      ],
    },
    {
      title: 'ISC exam focus: numericals, graphs and common errors',
      paragraphs: [
        'A typical numerical gives R, L, C, supply voltage and frequency, and asks for impedance, current, phase angle and power factor. Follow a fixed sequence: find omega = 2 pi f, then X L = omega L, then X C = 1 over omega C, then Z = square root of R squared plus X L minus X C squared, then I rms = V rms over Z, then cos phi = R over Z, and finally P = V rms I rms cos phi. Each step is worth marks, so show all of them.',
        'For resonance questions, write Z = R and cos phi = 1 at resonance. Find the resonant frequency using f naught = 1 over 2 pi square root of L C. If the question asks for the current at resonance, it is simply V over R. If it asks for the voltage across the inductor, use V L = I rms X L at resonance, which can be much larger than the supply voltage. This is called voltage magnification and is a favourite reasoning question.',
        'Common mistakes include adding X L and X C as ordinary numbers instead of subtracting them, using peak values in place of RMS values in power formulas, and forgetting that average power in a pure inductor or capacitor is zero. Another mistake is to use DC formulas like V over R for AC circuits. Always use impedance Z instead of R when reactances are present.',
        'Graph questions often show the variation of current with frequency in a series LCR circuit. The curve has a peak at the resonant frequency. A smaller resistance gives a taller and narrower peak with higher Q. If the question asks what happens when R increases, the peak current decreases and the bandwidth increases, but the resonant frequency does not change because it depends only on L and C.',
        'For transformer questions, use V s over V p = N s over N p and V p I p = V s I s for an ideal transformer. Remember that a step-up transformer increases voltage and decreases current. Power losses in transmission lines are I squared R, so high voltage transmission reduces loss. Keep these relations and the LCR formulas ready, and most ISC problems become straightforward.',
      ],
    },
  ],

  'vid-phy-4': [
    {
      title: 'Atomic spectra and Bohr\'s postulates',
      paragraphs: [
        'When an electric discharge passes through hydrogen gas at low pressure, light is emitted only at certain discrete wavelengths. This is called a line emission spectrum. The lines are grouped into series: the Lyman series in the ultraviolet, the Balmer series in the visible, and the Paschen, Brackett and Pfund series in the infrared. The existence of sharp lines was a major puzzle for classical physics, because classical theory predicts a continuous spectrum.',
        'Niels Bohr proposed a model for the hydrogen atom that explained the lines. His first postulate says the electron revolves around the nucleus in certain stationary circular orbits without radiating energy. His second postulate says only those orbits are allowed for which the angular momentum is an integral multiple of h over 2 pi: L = n h over 2 pi, where n is the principal quantum number.',
        'The third postulate says radiation is emitted or absorbed only when an electron jumps from one allowed orbit to another. The photon energy equals the energy difference between the two levels: h nu = E high minus E low. This discrete photon energy produces a sharp line in the spectrum. Conversely, a photon of the right energy can be absorbed and raise the electron to a higher level, producing a dark absorption line in a continuous spectrum.',
        'The fourth postulate, used in the derivation of energy levels, says the electrostatic attraction between the nucleus and electron provides the centripetal force. For hydrogen-like atoms with atomic number Z, the energy of level n is E n = minus 13.6 Z squared over n squared electron volts. The negative sign shows that the electron is bound. The ground state energy for hydrogen is minus 13.6 electron volts, and the second level is minus 3.4 electron volts.',
      ],
    },
    {
      title: 'Bohr model: radius, velocity and limits',
      paragraphs: [
        'Set the electrostatic force k Z e squared over r squared equal to m v squared over r, and combine with the quantisation condition m v r = n h over 2 pi. Solving gives the radius of the nth orbit: r n = n squared h squared epsilon naught over pi m Z e squared. For hydrogen, the first Bohr radius is about 0.529 angstroms. The radius grows as n squared, so the higher orbits become much larger.',
        'The orbital speed in the nth level is v n = Z e squared over 2 epsilon naught n h. This shows that the electron moves fastest in the lowest orbit, about two point two times ten to the sixth metres per second for hydrogen, which is less than one percent of the speed of light. That is why non-relativistic mechanics can be used safely.',
        'The total energy is negative and equals minus 13.6 Z squared over n squared electron volts. The kinetic energy is positive and has magnitude equal to the magnitude of total energy, while potential energy is negative and has twice that magnitude. The ionisation energy of hydrogen is the energy needed to remove the electron from n = 1 to infinity, which is 13.6 electron volts. For He plus, Z = 2, so the ground state energy is four times more negative, minus 54.4 electron volts.',
        'The Bohr model has clear limitations. It works only for single-electron species such as hydrogen, singly ionised helium and doubly ionised lithium. It cannot explain the spectra of multi-electron atoms. It cannot explain the fine structure of spectral lines, the splitting of lines in a magnetic field called the Zeeman effect, or the relative intensities of lines. It also treats the electron as moving in a definite orbit, which contradicts the uncertainty principle. These limitations motivated the quantum mechanical model of the atom.',
      ],
    },
    {
      title: 'Rydberg formula, spectral series and de Broglie waves',
      paragraphs: [
        'The wavelength of radiation emitted in a transition from n two to n one is given by the Rydberg formula: 1 over lambda = R Z squared times 1 over n one squared minus 1 over n two squared, where R is the Rydberg constant, about 1.097 times ten to the seventh per metre, and n two is greater than n one. For the Lyman series, n one equals one and the lines lie in the ultraviolet. For the Balmer series, n one equals two and the visible lines are H alpha, H beta and so on. The first line of the Lyman series from n = 2 to n = 1 has wavelength about 121.6 nanometres.',
        'The energy of a photon is E = h nu = h c over lambda. For a transition, h c over lambda equals the energy difference between the levels. This gives a quick way to find wavelength: if the energy difference is in electron volts, multiply by 1.6 times ten to the minus nineteen to get joules, then divide h c by the energy to get wavelength in metres.',
        'Louis de Broglie proposed that every moving particle has an associated wave with wavelength lambda = h over p = h over m v. For an electron in a stable circular orbit, the circumference must contain a whole number of wavelengths: 2 pi r = n lambda. Substituting lambda = h over m v gives m v r = n h over 2 pi, which is exactly Bohr\'s quantisation condition. So the Bohr model can be partly understood as a standing wave condition for matter waves.',
        'The wave nature of electrons was confirmed by diffraction experiments, such as the Davisson-Germer experiment. Electrons accelerated through a potential difference V have kinetic energy e V, so their momentum is square root of 2 m e V and their de Broglie wavelength is h over square root of 2 m e V. This wave nature is used in electron microscopes, which can resolve much smaller structures than optical microscopes because electron wavelengths are very small.',
      ],
    },
    {
      title: 'Nuclear structure, mass defect and binding energy',
      paragraphs: [
        'The nucleus contains protons and neutrons, together called nucleons. The atomic number Z is the number of protons, and the mass number A is the total number of nucleons, so the number of neutrons is A minus Z. Nuclei with the same Z and different A are isotopes. The radius of a nucleus is about R zero times A to the power one third, where R zero is about 1.2 femtometres. This shows that nuclear density is nearly the same for all nuclei.',
        'The mass of a nucleus is always less than the sum of the masses of its individual protons and neutrons. The missing mass is called the mass defect. It is converted into energy according to Einstein\'s relation E = delta m c squared. This energy is the binding energy of the nucleus, the energy needed to break the nucleus into its separate nucleons. One atomic mass unit equals 931.5 mega electron volts.',
        'Binding energy per nucleon is a measure of nuclear stability. It rises rapidly for light nuclei, reaches a peak of about 8.8 mega electron volts per nucleon near iron, and then decreases slowly for heavy nuclei. This curve explains both fusion and fission. Light nuclei release energy when they fuse to form heavier nuclei, because binding energy per nucleon increases. Heavy nuclei release energy when they split into lighter nuclei, because binding energy per nucleon also increases towards the middle.',
        'Nuclear forces are short range and attractive between nucleons at distances of a few femtometres. They are charge independent, acting equally between proton-proton, neutron-neutron and proton-neutron pairs. They saturate, which explains why binding energy per nucleon becomes roughly constant for medium and heavy nuclei. The stability of a nucleus depends on the neutron to proton ratio. Lighter stable nuclei have N about equal to Z, while heavier nuclei need more neutrons to balance the electrical repulsion between protons.',
      ],
    },
    {
      title: 'Radioactivity, decay laws and alpha, beta, gamma decay',
      paragraphs: [
        'Radioactivity is the spontaneous emission of radiation by unstable nuclei. Rutherford and Soddy found that the rate of decay of a sample is proportional to the number of undecayed nuclei present: d N by d t = minus lambda N, where lambda is the decay constant. Integrating gives N = N zero e to the minus lambda t. The activity A is the number of decays per second, and it also follows the same exponential law: A = lambda N.',
        'Half-life is the time for half of the nuclei to decay. It is related to the decay constant by T half = 0.693 over lambda. After n half-lives, the remaining fraction is one by two raised to the power n, and the remaining number is N zero times one by two raised to the power t over T half. Mean life tau is the average lifetime and equals 1 over lambda, which is T half divided by 0.693. Half-life does not depend on temperature, pressure or chemical state, because nuclear processes are not affected by such conditions.',
        'Alpha decay emits a helium nucleus, two protons and two neutrons. So the mass number decreases by four and the atomic number decreases by two. Beta minus decay converts a neutron into a proton, an electron and an antineutrino, so the mass number is unchanged and the atomic number increases by one. Gamma emission releases a high-energy photon and changes neither mass number nor atomic number. Gamma rays usually follow alpha or beta decay when the daughter nucleus is left in an excited state.',
        'Radioactivity has practical uses and hazards. It is used in carbon dating of ancient materials, in medical diagnosis and therapy, in sterilising food and in gauging thickness of materials. Safety precautions include shielding, keeping distance, minimising exposure time and using dosimeters. Alpha particles are least penetrating and can be stopped by paper, beta particles by a few millimetres of aluminium, and gamma rays need thick lead or concrete.',
      ],
    },
    {
      title: 'Nuclear fission, fusion and ISC exam focus',
      paragraphs: [
        'Nuclear fission is the splitting of a heavy nucleus into two lighter nuclei of comparable mass, with the release of a few neutrons and a large amount of energy. For example, when uranium-235 absorbs a slow neutron, it splits into barium-141 and krypton-92, releasing three neutrons and about 200 mega electron volts of energy. If the released neutrons trigger further fissions, a chain reaction occurs. Controlled chain reactions are used in nuclear reactors, and uncontrolled ones in atomic bombs.',
        'In a nuclear reactor, the chain reaction is controlled by control rods made of boron or cadmium, which absorb neutrons. The moderator, such as graphite or heavy water, slows down fast neutrons because slow neutrons are more likely to cause fission in uranium-235. Coolant removes heat, and shielding protects workers from radiation. Nuclear fission releases much more energy per kilogram than burning fossil fuels.',
        'Nuclear fusion is the joining of two light nuclei to form a heavier nucleus with release of energy. In the Sun, hydrogen nuclei fuse to form helium through a series of reactions, with the overall reaction producing helium-4, two positrons, two neutrinos and energy. Fusion requires extremely high temperature, of the order of millions of kelvin, to overcome the electrostatic repulsion between nuclei. Fusion is difficult to control on Earth but is attractive because it produces little radioactive waste and has abundant fuel.',
        'ISC numericals include finding the mass defect and binding energy, finding the number of half-lives and the remaining fraction, identifying the daughter nucleus after alpha or beta decay, and finding energy released in a fusion or fission reaction. Convert mass defect in atomic mass units to energy in mega electron volts by multiplying by 931.5. For decay questions, check mass number and atomic number conservation carefully. For example, an alpha decay reduces A by four and Z by two, while beta minus increases Z by one with A unchanged.',
        'A common reasoning question asks why the binding energy curve peaks near iron. The reason is that iron-56 has the highest binding energy per nucleon, so it is the most stable nucleus. Light nuclei can release energy by moving up the curve through fusion, and heavy nuclei can release energy by moving up the curve through fission. Keep this graph in mind because one graph can answer many questions about nuclear stability and energy release.',
      ],
    },
  ],
  // DEEP_PHY_MORE
};
