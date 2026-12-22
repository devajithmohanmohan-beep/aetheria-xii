import type { BranchMeta, HubChapter } from '../types';
import { CHM_1 } from './chm-1';
import { CHM_2 } from './chm-2';
import { CHM_3 } from './chm-3';
import { CHM_4 } from './chm-4';
import { CHM_5 } from './chm-5';
import { CHM_6 } from './chm-6';
import { CHM_7 } from './chm-7';
import { CHM_8 } from './chm-8';
import { CHM_9 } from './chm-9';
import { CHM_10 } from './chm-10';

export const CHEMISTRY_CHAPTERS: HubChapter[] = [
  CHM_1,
  CHM_2,
  CHM_3,
  CHM_4,
  CHM_5,
  CHM_6,
  CHM_7,
  CHM_8,
  CHM_9,
  CHM_10,
];

export const CHEMISTRY_BRANCHES: BranchMeta[] = [
  { name: 'Physical', blurb: 'Solutions, electrochemistry and kinetics: numericals, graphs and lab titration skills.' },
  { name: 'Inorganic', blurb: 'd- and f-block trends and coordination compounds: colours, magnetic moments and IUPAC names.' },
  { name: 'Organic', blurb: 'Mechanisms, name reactions, tests and conversions from haloalkanes to biomolecules.' },
];
