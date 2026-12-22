import type { HubChapter } from '../types';

export const PHY_6: HubChapter = {
  id: 'phy-6',
  subject: 'physics',
  order: 6,
  branch: 'Optics',
  title: 'Optics (Ray & Wave Optics)',
  tagline: 'Refraction, lenses, prisms, dispersion, interference, diffraction and polarisation.',
  notes: [
    {
      heading: 'Refraction, total internal reflection and lenses',
      points: [
        'Snell’s law: n₁ sin θ₁ = n₂ sin θ₂, where n = c/v is the refractive index. Light bends towards the normal when it enters a denser medium.',
        'Total internal reflection occurs when light travels from a denser to a rarer medium and the angle of incidence exceeds the critical angle C, where sin C = n₂/n₁ = 1/n. It is used in optical fibres, periscopes and mirages.',
        'Lens maker’s formula: 1/f = (n − 1)(1/R₁ − 1/R₂). For a thin lens in air, 1/v − 1/u = 1/f, with sign convention: distances measured against the incident light are negative.',
        'Linear magnification m = v/u = h′/h. Power of a lens P = 1/f (in metres), unit dioptre (D). For thin lenses in contact, P = P₁ + P₂ and 1/f = 1/f₁ + 1/f₂.',
        'A prism of angle A gives deviation δ = i + e − A. At minimum deviation, i = e and r₁ = r₂ = A/2, so n = sin[(A + δ_m)/2] / sin(A/2).',
      ],
    },
    {
      heading: 'Dispersion, scattering and the human eye',
      points: [
        'Different colours travel at different speeds in a medium, so n depends on wavelength: n_violet > n_red. This is dispersion. Angular dispersion = (n_v − n_r)A; dispersive power ω = (n_v − n_r)/(n_y − 1).',
        'A rainbow forms when sunlight is refracted, dispersed and internally reflected inside water droplets. The primary rainbow has red on the outside; the secondary rainbow has colours reversed.',
        'Scattering of light by molecules follows Rayleigh’s law: intensity ∝ 1/λ⁴. Blue light is scattered more than red, so the clear sky looks blue and the Sun looks red at sunrise and sunset.',
        'The eye focuses by changing the curvature of the lens (accommodation). Defects: myopia (short sight) is corrected by a concave lens; hypermetropia (long sight) by a convex lens; presbyopia by bifocals; astigmatism by a cylindrical lens.',
        'A simple microscope has magnification M = 1 + D/f (image at near point D = 25 cm); a compound microscope has M = (v₀/u₀)(1 + D/f_e); a telescope in normal adjustment has M = f₀/f_e and length L = f₀ + f_e.',
      ],
    },
    {
      heading: 'Interference and Young’s double slit',
      points: [
        'Two coherent sources maintain a constant phase difference. Their waves superpose: at points where the path difference is nλ the intensity is maximum (bright fringe), and where it is (n + ½)λ the intensity is minimum (dark fringe).',
        'Young’s double-slit experiment: fringe width β = λD/d, where D is the distance from the slits to the screen and d is the slit separation. The fringe width is the same for bright and dark fringes.',
        'Intensity ratio in interference: I_max/I_min = [(a₁ + a₂)/(a₁ − a₂)]², where a₁ and a₂ are the amplitudes. For equal amplitudes, I_max/I_min = ∞ (complete darkness).',
        'The central fringe is always bright. If a thin transparent sheet of thickness t and refractive index n is placed over one slit, the fringe pattern shifts by (n − 1)tD/d, towards the side of the sheet.',
        'Interference needs coherent sources, so two independent bulbs cannot produce a stable pattern. A single source is split by a double slit or by reflection (Lloyd’s mirror) to get coherence.',
      ],
    },
    {
      heading: 'Diffraction and polarisation',
      points: [
        'Diffraction is the bending of waves around obstacles and through narrow openings. Single-slit minima occur at a sin θ = nλ (n = 1, 2, …), where a is the slit width. The central maximum is twice as wide as the other maxima.',
        'Width of the central maximum on a screen at distance D is 2λD/a. Diffraction limits the resolving power of optical instruments. Resolving power of a telescope = D/(1.22λ); of a microscope = 2n sin θ / λ.',
        'Polarisation shows that light is a transverse wave. Unpolarised light can be polarised by a polariser, by reflection (Brewster’s law: tan i_B = n) or by scattering.',
        'Malus’s law: when polarised light of intensity I₀ passes through an analyser at angle θ to the polariser, I = I₀ cos²θ. Crossed polarisers (θ = 90°) block the light completely.',
        'Brewster angle for glass (n = 1.5): i_B = tan⁻¹(1.5) ≈ 56.3°. At this angle the reflected light is completely plane-polarised, with vibrations perpendicular to the plane of incidence.',
      ],
    },
  ],
  callouts: [
    { kind: 'derivation', title: 'Fringe width in Young’s double-slit experiment', lines: ['1. Path difference at a point P on the screen: Δ = d sin θ ≈ d tan θ = d y / D, for small angles.', '2. Bright fringe: Δ = nλ → y_n = nλD/d.', '3. Fringe width β = y_(n+1) − y_n = λD/d.', 'Result: β = λD/d; it increases with λ and D, and decreases with slit separation d.'] },
    { kind: 'derivation', title: 'Prism formula at minimum deviation', lines: ['1. For a prism, A = r₁ + r₂ and δ = i + e − A.', '2. At minimum deviation, the ray passes symmetrically: i = e and r₁ = r₂ = A/2.', '3. By Snell’s law at the first face: n = sin i / sin r = sin[(A + δ_m)/2] / sin(A/2).'] },
    { kind: 'unit', title: 'SI units and dimensions', lines: ['Refractive index n: dimensionless; speed of light in medium v = c/n.', 'Power of a lens: dioptre, D = m⁻¹.', 'Fringe width β: metre; wavelength λ: metre (visible light 400–700 nm).', 'Magnifying power and resolving power: dimensionless ratios.'] },
    { kind: 'trap', title: 'Common exam traps', lines: ['In the lens formula, use the sign convention carefully. For a real object u is negative and for a real image v is positive for a convex lens.', 'If D is doubled and d is halved, fringe width becomes 4 times, not 2 times.', 'Two independent sources are never coherent; only a single source split into two paths gives a stable interference pattern.'] },
  ],
  glossary: [
    { term: 'Refractive index', meaning: 'n = c/v, the ratio of the speed of light in vacuum to its speed in the medium. It has no unit.' },
    { term: 'Critical angle', meaning: 'The angle of incidence in the denser medium for which the refracted ray grazes the surface: sin C = 1/n.' },
    { term: 'Coherent sources', meaning: 'Two sources that emit waves of the same frequency with a constant phase difference, so a stable interference pattern forms.' },
    { term: 'Fringe width', meaning: 'The distance between two consecutive bright (or dark) fringes in Young’s double-slit experiment: β = λD/d.' },
    { term: 'Polarisation', meaning: 'Restriction of the vibrations of a transverse wave to one plane. It shows that light is a transverse wave.' },
  ],
  examTraps: [
    'In lens and mirror problems, apply the sign convention before substituting: real object u is negative, and focal length is positive for a convex lens.',
    'Do not claim total internal reflection when light goes from a rarer to a denser medium; it only happens from denser to rarer above the critical angle.',
    'Two independent lamps cannot act as coherent sources. Only one source split into two paths gives a stable interference pattern.',
  ],
  lab: {
    title: 'Virtual lab: Young’s double-slit experiment with a laser',
    objective: 'Measure the fringe width on a screen and calculate the wavelength of the laser using β = λD/d.',
    apparatus: ['Diode laser (λ ≈ 650 nm, class 2)', 'Double slit with known separation d (for example 0.25 mm)', 'Metre scale and screen', 'Travelling microscope or vernier calipers', 'Optical bench with slit holder', 'Black card to block the beam'],
    procedure: [
      'Mount the double slit and the screen on the optical bench. Set D = 100 cm between the slit and the screen.',
      'Darken the room. Direct the laser through the double slit and observe the red interference fringes on the screen.',
      'Measure the distance across, say, 10 fringes with the travelling microscope to get the fringe width β.',
      'Repeat for D = 150 cm and D = 200 cm. Record β for each value.',
      'Plot β against D. The slope divided by d gives λ (convert d to metres).',
    ],
    observations: [
      { label: 'Laser wavelength', expected: 'about 650 nm = 6.5 × 10⁻⁷ m' },
      { label: 'Slit separation d', expected: '0.25 mm = 2.5 × 10⁻⁴ m' },
      { label: 'D = 100 cm, fringe width β', expected: 'λD/d = (6.5×10⁻⁷ × 1.00)/(2.5×10⁻⁴) = 2.6 mm' },
      { label: 'D = 200 cm, fringe width β', expected: '5.2 mm (doubles when D doubles)' },
      { label: 'Central fringe', expected: 'Bright red; fringes equally spaced and of equal width' },
    ],
    formulas: [
      { label: 'Fringe width', expr: 'β = λD / d' },
      { label: 'Wavelength', expr: 'λ = βd / D' },
      { label: 'Path difference', expr: 'Δ = d y / D; bright if Δ = nλ, dark if Δ = (n + ½)λ' },
    ],
    errorSources: ['Slits not equidistant from the laser, giving an uneven pattern', 'D measured from the wrong plane of the slit', 'Fringe measuring error across only a few fringes', 'Stray light washing out the fringe contrast'],
    safety: ['Never look directly into the laser beam or its reflection.', 'Use a class 2 laser only and keep the beam below eye level.', 'Switch off the laser when not taking readings; keep the room door closed during the experiment.'],
    viva: [
      { q: 'Why must the two slits be illuminated by the same source?', a: 'They must be coherent, with a constant phase difference. Only then does the interference pattern stay stable; two independent sources would produce shifting fringes.' },
      { q: 'What happens to the fringe width if monochromatic red light is replaced by blue light?', a: 'Blue light has a shorter wavelength. Since β = λD/d, the fringe width decreases.' },
    ],
  },
  quiz: {
    mcqs: [
      { id: 'phy6-m1', topic: 'Fringe width', question: 'In Young’s double-slit experiment, the fringe width β is:', options: ['Directly proportional to d and D', 'Directly proportional to λ and D, inversely to d', 'Inversely proportional to λ and D', 'Independent of wavelength'], answer: 1, explanation: 'β = λD/d. It increases with wavelength and screen distance, and decreases with slit separation.' },
      { id: 'phy6-m2', topic: 'Total internal reflection', question: 'Total internal reflection can occur when light travels from:', options: ['Air to glass', 'Glass to air at an angle greater than the critical angle', 'Air to water at any angle', 'Vacuum to glass at 0°'], answer: 1, explanation: 'TIR needs a denser-to-rarer path and an angle of incidence greater than the critical angle C, where sin C = 1/n.' },
      { id: 'phy6-m3', topic: 'Polarisation', question: 'Unpolarised light of intensity I₀ passes through two polarisers crossed at 60°. The transmitted intensity is:', options: ['I₀/2', 'I₀/4', '3I₀/8', 'I₀/8'], answer: 3, explanation: 'The first polariser halves unpolarised light to I₀/2. By Malus’s law, the analyser at 60° transmits (I₀/2) cos²60° = (I₀/2)(1/4) = I₀/8.' },
      { id: 'phy6-m4', topic: 'Lens numerical', question: 'An object is placed 20 cm from a convex lens of focal length 10 cm. The image is:', options: ['Virtual, erect and magnified', 'Real, inverted and same size', 'Real, inverted and magnified', 'Virtual, inverted and diminished'], answer: 1, explanation: '1/v = 1/f + 1/u with u = −20 cm and f = +10 cm: 1/v = 1/10 − 1/20 = 1/20, so v = +20 cm. Magnification m = v/u = −1. The image is real, inverted and the same size (object at 2F).' },
    ],
    drills: [
      { id: 'phy6-d1', topic: 'Fringe width numerical', kind: 'numerical', question: 'In a YDSE, λ = 600 nm, d = 0.30 mm and D = 1.2 m. Find the fringe width.', answer: '2.4 mm', working: 'β = λD/d = (600×10⁻⁹ × 1.2)/(0.30×10⁻³) = 7.2×10⁻⁷ / 3.0×10⁻⁴ = 2.4×10⁻³ m = 2.4 mm.' },
      { id: 'phy6-d2', topic: 'Prism numerical', kind: 'numerical', question: 'A prism of angle 60° has a minimum deviation of 40°. Find its refractive index.', answer: 'about 1.53', working: 'n = sin[(A + δ_m)/2] / sin(A/2) = sin(50°)/sin(30°) = 0.7660/0.5 = 1.53.' },
      { id: 'phy6-d3', topic: 'Interference reasoning', kind: 'short', question: 'A transparent sheet of thickness t and refractive index n is placed in front of one slit in YDSE. Which way does the fringe pattern shift?', answer: 'The sheet adds an extra optical path (n − 1)t for that slit. To keep the path difference zero at the new central maximum, the ray from the sheet side must travel less geometric distance, so the whole pattern shifts towards the side of the slit covered by the sheet.' },
    ],
  },
  video: {
    lessonId: 'vid-phy-2',
    hook: 'Two slits, one laser and a screen full of red lines. The spacing between those lines reveals the wavelength of light.',
    points: ['Refraction, TIR and lenses', 'Prism, dispersion and scattering', 'Young’s double slit and fringe width', 'Diffraction, resolving power and Malus’s law'],
  },
};
