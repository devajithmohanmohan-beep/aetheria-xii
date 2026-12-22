import type { BranchMeta, HubChapter } from '../types';
import { PHY_1 } from './phy-1';
import { PHY_2 } from './phy-2';
import { PHY_3 } from './phy-3';
import { PHY_4 } from './phy-4';
import { PHY_5 } from './phy-5';
import { PHY_6 } from './phy-6';
import { PHY_7 } from './phy-7';
import { PHY_8 } from './phy-8';
import { PHY_9 } from './phy-9';

export const PHYSICS_CHAPTERS: HubChapter[] = [
  PHY_1,
  PHY_2,
  PHY_3,
  PHY_4,
  PHY_5,
  PHY_6,
  PHY_7,
  PHY_8,
  PHY_9,
];

export const PHYSICS_BRANCHES: BranchMeta[] = [
  { name: 'Mechanics & Fields', blurb: 'Electrostatics, current electricity and magnetism: field models, circuits and mechanics-based numericals.' },
  { name: 'Electromagnetism', blurb: 'EM induction, AC circuits, resonance and electromagnetic waves.' },
  { name: 'Optics', blurb: 'Ray optics, prisms, dispersion, interference, diffraction and polarisation.' },
  { name: 'Modern Physics', blurb: 'Photons, matter waves, atoms, nuclei and semiconductor devices.' },
];
