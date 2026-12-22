import type { DeepChapter } from '../library';

export const DEEP_MOTION: Record<string, DeepChapter[]> = {
  'vid-motion-1': [
    {
      title: 'The language of circular motion',
      paragraphs: [
        'Before we study orbits, we need the language of circular motion. Suppose a body moves on a circle of radius r with constant speed v. Its speed is constant, but its velocity is not constant, because the direction of motion keeps changing. A change in direction is an acceleration, even when the speed does not change.',
        'The acceleration that changes only the direction is called centripetal acceleration. It always points towards the centre of the circle. Its magnitude is a = v squared over r, or in terms of angular velocity a = omega squared r. The word centripetal means centre seeking. It is not a new force. It is the name we give to the net force that acts towards the centre.',
        'Angular velocity omega is the angle turned per second, measured in radians per second. One full circle is two pi radians. The time for one full circle is the period T, so omega = 2 pi / T. The speed and angular speed are linked by v = omega r. This simple relation turns every circular motion problem into either a speed problem or an angular speed problem.',
        'A common exam trap is to confuse speed and velocity. A satellite in a circular orbit has constant speed, about 7.8 kilometres per second near Earth, but its velocity vector turns through 360 degrees in every orbit. That is why it is accelerating the whole time. If the inward pull stopped for even one second, the satellite would fly off along the tangent, not fall straight down.',
      ],
    },
    {
      title: 'Newton\'s cannon and the idea of an orbit',
      paragraphs: [
        'Isaac Newton gave a beautiful thought experiment called Newton\'s cannon. Imagine a tall mountain so high that air resistance is zero. Fire a cannonball horizontally from the top. With small speed, it falls to the ground close to the mountain. With more speed, it lands farther away, because the curved Earth falls away beneath it.',
        'If you keep increasing the horizontal speed, the ball travels so far sideways that the Earth curves away by exactly the same amount that the ball falls. The ball never reaches the ground. It is in orbit. So an orbit is simply a projectile whose horizontal speed is high enough that it keeps missing the planet.',
        'This picture explains why astronauts seem to float. They are not outside gravity. Gravity at the International Space Station, about four hundred kilometres up, is still nearly nine percent of the surface value. The station and the astronauts fall together around the Earth, so they have no support force pressing on them. That feeling of free fall is called apparent weightlessness.',
        'For ISC answers, remember this line: gravity acts as the centripetal force. It is not balanced by another outward force. Students often invent an outward centrifugal force to balance gravity. In the Earth frame there is no such real force. Centrifugal force is only a convenient bookkeeping device in a rotating frame.',
      ],
    },
    {
      title: 'Deriving orbital speed, period and escape speed',
      paragraphs: [
        'Let Earth have mass M and the satellite have mass m. The gravitational force is G M m over r squared. For a circular orbit this force supplies the centripetal force m v squared over r. Set them equal. The satellite mass m cancels from both sides, which gives v squared = G M over r, so v = the square root of G M over r.',
        'Notice two deep ideas hidden in this result. First, the orbital speed does not depend on the mass of the satellite. A small cube and a heavy space station need the same speed at the same height. Second, the speed depends on the radius r measured from the centre of the Earth, not from the surface. Always add the Earth radius, about 6400 kilometres, to the height.',
        'The period is the distance of one orbit divided by the speed: T = 2 pi r / v. Substituting v gives T = 2 pi times the square root of r cubed over G M. Squaring both sides gives T squared = 4 pi squared over G M times r cubed. This is Kepler\'s third law, derived from Newton\'s gravity for a circular orbit.',
        'The escape speed is the speed needed to just reach infinity. Set kinetic energy equal to the magnitude of gravitational potential energy: half m v squared = G M m / r. This gives v escape = the square root of 2 G M over r. Compare it with orbital speed. Escape speed is exactly square root of two times orbital speed. For Earth, orbital speed near the surface is about 7.9 kilometres per second and escape speed is about 11.2 kilometres per second.',
      ],
    },
    {
      title: 'Kepler\'s three laws in detail',
      paragraphs: [
        'Kepler stated three laws from careful observation of planet positions, long before Newton explained them. The first law says every planet moves in an ellipse with the Sun at one focus. A circle is a special ellipse where both foci coincide. The point closest to the Sun is called perihelion and the farthest point is aphelion.',
        'The second law says the line joining the planet to the Sun sweeps equal areas in equal times. This is a direct consequence of conservation of angular momentum, because gravity acts along the radius and produces zero torque. So the planet moves faster near the Sun and slower far from it. For ISC numericals, remember that speed at perihelion is greater than speed at aphelion.',
        'The third law says the square of the period is proportional to the cube of the semi-major axis: T squared proportional to a cubed. For circular orbits we derived the constant as 4 pi squared over G M. The constant is the same for all planets of the Sun, because it depends only on the mass of the central body. This is why the same law works for moons of Jupiter, if you replace the Sun\'s mass by Jupiter\'s mass.',
        'A useful check for problems: if the orbital radius becomes four times larger, the period becomes eight times larger, because four raised to the power three halves is eight. Many objective questions test exactly this scaling. You do not need the full constant when you compare two orbits around the same central body: T one squared over T two squared = r one cubed over r two cubed.',
      ],
    },
    {
      title: 'Energy of a satellite and energy changes',
      paragraphs: [
        'Gravitational potential energy is taken as zero at infinity, so at distance r it is negative: U = minus G M m over r. Kinetic energy in a circular orbit is half m v squared, and using v squared = G M over r, this equals plus G M m over 2 r. The total energy is the sum: E = minus G M m over 2 r.',
        'Look at the pattern. Kinetic energy is positive and has magnitude G M m over 2 r. Potential energy is negative and has twice that magnitude. Total energy is negative and has half the magnitude of kinetic energy. A negative total energy means the satellite is bound. It cannot escape unless energy is added from outside.',
        'If a satellite in a low orbit is given extra energy, it cannot simply speed up and stay at the same radius. Extra speed makes it move into a higher elliptical orbit, and in the new orbit its speed is actually lower. This is a famous paradox. To go higher you must speed up momentarily, but after settling into the higher circular orbit your speed and kinetic energy are smaller, while your total energy is less negative, that is, larger.',
        'The binding energy of a satellite is the energy needed to remove it to infinity: G M m over 2 r. In numericals, remember that the kinetic energy needed to place a satellite from rest on the Earth surface is not just the orbital kinetic energy. You must also supply the change in potential energy. This gives the familiar result that the energy required is about G M m over 2 R for a near-surface orbit.',
      ],
    },
    {
      title: 'ISC exam focus: traps, graphs and quick revision',
      paragraphs: [
        'For numericals, follow a fixed order. First write the data with units in SI. Second find the orbital radius r = R + h. Third choose the right formula: v = square root of G M over r, or T = 2 pi square root of r cubed over G M. Fourth substitute carefully using powers of ten. Since G is 6.67 times ten to the minus eleven and M is about six times ten to the twenty four, the product G M is about four times ten to the fourteen for Earth.',
        'Common mistakes cost easy marks. Using R instead of R + h is the most frequent error. Another is mixing kilometres and metres. A third is forgetting that the mass of the satellite cancels, and trying to include it. A fourth is writing that gravity is balanced by centripetal force. Write clearly that gravity provides the centripetal force. That one sentence carries a mark in reasoning questions.',
        'Graph questions are common. For a fixed central mass, orbital speed squared against one over r is a straight line through the origin with slope G M. Total energy against one over r is also a straight line, with negative slope. For Kepler\'s law, plotting log T against log r gives a straight line of slope three halves. Be ready to explain the slope.',
        'A geostationary satellite has three extra conditions beyond period of twenty four hours. It must orbit in the equatorial plane, it must move from west to east in the same sense as the Earth\'s rotation, and its height is then fixed at about 35,800 kilometres above the surface. A geosynchronous satellite with a tilted orbit also has 24 hour period, but it traces a figure eight in the sky instead of staying still. Read the wording in the question carefully.',
        'Finally, remember two compact facts for objective questions. Weight in a satellite is zero in the sense of apparent weight, but gravitational force is not zero. And the total energy of a satellite in a circular orbit is negative and equal to minus its kinetic energy. Keep these ready and you will save time in the exam.',
      ],
    },
  ],

  'vid-motion-2': [
    {
      title: 'Kinematics of simple harmonic motion',
      paragraphs: [
        'Simple harmonic motion, or SHM, is the most important oscillation in physics. Its defining condition is that acceleration is proportional to displacement from the mean position and always directed towards it: a = minus omega squared x. The constant omega is the angular frequency, measured in radians per second, and it depends on the physical system, not on the amplitude.',
        'The solution of this condition is x = A sin of omega t plus phi, where A is the amplitude, the maximum displacement, and phi is the phase constant fixed by the starting position. At t = 0, if the body starts from the mean position moving in the positive direction, phi is zero. If it starts from the extreme position, phi is pi by two and the motion is cosine.',
        'Velocity is the rate of change of displacement: v = omega A cos of omega t plus phi. Its maximum value is omega A and it occurs at the mean position, where the displacement is zero. Acceleration is minus omega squared times displacement. Its maximum value is omega squared A and it occurs at the extreme positions, where the speed is zero. Note that acceleration always leads displacement by pi, or half a cycle.',
        'Graphs are a favourite exam question. The displacement graph is a sine curve. The velocity graph is a cosine curve, ahead of displacement by ninety degrees. The acceleration graph is an inverted sine curve, ahead by one hundred eighty degrees. If the question gives one graph and asks for another, first check whether the curve starts at zero or at a maximum, then apply this phase relationship.',
      ],
    },
    {
      title: 'Energy in SHM and its graphs',
      paragraphs: [
        'The restoring force in SHM is conservative, so total mechanical energy stays constant. Kinetic energy is K = half m v squared. Substitute v = omega A cos of omega t plus phi and use omega squared = k / m, where k is the force constant. This gives K = half m omega squared A squared cos squared of the phase.',
        'Potential energy is the work done against the restoring force: U = half k x squared = half m omega squared A squared sin squared of the phase. At the mean position x = 0, so U = 0 and K is maximum. At the extremes x = plus or minus A, so K = 0 and U is maximum. At every point, K plus U equals half m omega squared A squared = half k A squared.',
        'The energy graphs against time are squared sine and squared cosine curves. Both oscillate with frequency twice the frequency of the motion, and they are complementary: when one is maximum the other is zero. Against displacement, the potential energy graph is a parabola opening upward and the kinetic energy graph is a parabola opening downward, both meeting at the ends. The total energy is a horizontal line.',
        'The average kinetic energy over a complete cycle equals the average potential energy, and each is half of the total. For a quick numerical, remember the speeds at special points. At x = A by two, the speed is root three by two times v max. At x = A by root two, the kinetic and potential energies are equal. This last fact is often asked as a one-mark question.',
      ],
    },
    {
      title: 'Pendulum and spring systems in detail',
      paragraphs: [
        'For a simple pendulum, a small bob hangs from a light string of length L. When displaced by a small angle theta, the component of weight along the tangent is m g sin theta, directed back towards the mean position. For small theta, sin theta is approximately theta, and theta in radians is x over L. So the restoring force is approximately minus m g x over L.',
        'Comparing with F = minus k x gives an effective force constant k = m g / L. The period formula for any SHM is T = 2 pi times the square root of m over k. Substituting this effective k gives T = 2 pi times the square root of L over g. Notice that the mass cancels. A heavy bob and a light bob of the same length have the same period. The amplitude also cancels, as long as the angle stays small, below about ten degrees.',
        'A seconds pendulum has a period of exactly two seconds. It takes one second to go from one extreme to the other, which is why it is called a seconds pendulum. Its length is about 0.99 metres, very close to one metre. If a pendulum is taken inside a lift accelerating upward with acceleration a, replace g by g + a. In a freely falling lift, effective g is zero, so the pendulum does not oscillate at all.',
        'For a mass m on a horizontal spring of stiffness k, the period is T = 2 pi times the square root of m over k. Here mass matters. Adding mass increases the period, because the restoring force from the spring does not change but the inertia increases. For a vertical spring, gravity only shifts the mean position downward by m g / k; it does not change the period. A liquid column of length h in a U-tube and a floating cylinder are also SHM, with periods you derive by finding the effective restoring force per unit displacement.',
      ],
    },
    {
      title: 'Damped, forced and resonant oscillations',
      paragraphs: [
        'In real systems, friction and air resistance remove energy, so the amplitude slowly decreases. This is damping. The damping force is roughly proportional to velocity. In lightly damped motion, the amplitude decays exponentially with time while the frequency stays close to the natural frequency. Heavy damping can stop oscillation altogether, and critical damping brings the system back to rest in the shortest time without overshooting.',
        'Every pendulum, spring and musical instrument has a natural frequency omega zero at which it oscillates freely. If an external periodic force is applied, the system is forced. After a short transient, it oscillates at the frequency of the driving force, not at its own natural frequency.',
        'When the driving frequency equals the natural frequency, the amplitude becomes very large. This is resonance. The sharpness of the resonance curve depends on damping: less damping gives a taller and narrower peak. A swing pushed at the right moments is a familiar example. A bridge can oscillate dangerously if wind or marching soldiers supply energy at its natural frequency.',
        'Resonance is useful as well as dangerous. Radio receivers tune a circuit to one station frequency. Microwave ovens use resonant absorption by water molecules. Nuclear magnetic resonance is used in medical imaging. In the exam, if a question says the amplitude increases greatly for a particular driving frequency, the answer is resonance, and you should state that it occurs when driving frequency equals natural frequency.',
      ],
    },
    {
      title: 'From SHM to waves and superposition',
      paragraphs: [
        'If a particle oscillates in SHM and that motion is passed on to its neighbours with a delay, we get a travelling wave. For a wave moving along the positive x direction, the displacement of a particle at position x and time t is y = A sin of omega t minus k x plus phi. Here k = 2 pi / lambda is the wave number and omega = 2 pi f is the angular frequency.',
        'The wave speed is v = omega / k = f lambda. The frequency is fixed by the source, while the wavelength depends on the medium. When a wave enters a new medium, its frequency does not change, but its speed and wavelength change. This is exactly the same rule you will use for light in optics.',
        'When two waves meet, their displacements add. This is the principle of superposition. If they are in phase, crest meets crest and we get constructive interference with larger amplitude. If they are exactly out of phase, crest meets trough and we get cancellation. Two waves of slightly different frequencies produce beats, with beat frequency equal to the difference of their frequencies.',
        'Standing waves are formed when two identical waves travel in opposite directions, for example after reflection at a fixed end. Nodes are points of zero amplitude and antinodes are points of maximum amplitude. The distance between two neighbouring nodes is half a wavelength. The wave pendulum is a live demonstration of all these ideas: many pendulums of slightly different lengths start together, then drift out of phase, and their superposition creates a travelling wave pattern.',
      ],
    },
    {
      title: 'ISC exam focus: formulas, traps and revision',
      paragraphs: [
        'Start every SHM numerical by identifying the amplitude A and the angular frequency omega. For a spring, omega = square root of k over m. For a pendulum, omega = square root of g over L. Then use the three basic equations x = A sin of omega t plus phi, v = omega A cos of omega t plus phi, and a = minus omega squared x. Most questions fall to these lines within two steps.',
        'Watch out for unit errors. Convert centimetres to metres before finding energy. If a question asks for the time to go from mean position to half amplitude, do not simply use T by four. Set x = A sin of omega t = A by two, so sin of omega t = half, giving omega t = pi by six, and t = T by twelve. Such small details decide the marks.',
        'A very common trap is to think that the period depends on amplitude. For SHM it does not. Another trap is to use the pendulum formula for large angles. Write the condition that the angle should be less than ten degrees. Also remember that total energy is proportional to amplitude squared and to frequency squared. If amplitude doubles at the same frequency, energy becomes four times.',
        'For the seconds pendulum, remember T = 2 s and L about 0.99 m. For a pendulum in a lift, write g effective = g plus or minus a. For a spring in a lift, the period is unchanged because both effective gravity and the extension shift together. For energy questions, use K = half m omega squared times A squared minus x squared. This one formula answers almost every energy question.',
        'Finally, keep the defining condition ready for reasoning questions: acceleration is proportional to displacement and opposite to it. The minus sign is the heart of SHM. If the graph of acceleration against displacement is a straight line through the origin with negative slope, the motion is SHM and the magnitude of the slope is omega squared.',
      ],
    },
  ],
};
