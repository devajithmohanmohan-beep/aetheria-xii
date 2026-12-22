import type { BranchMeta, HubChapter } from '../types';
import { MTH_1 } from './mth-1';
import { MTH_2 } from './mth-2';
import { MTH_3 } from './mth-3';
import { MTH_4 } from './mth-4';
import { MTH_5 } from './mth-5';
import { MTH_6 } from './mth-6';
import { MTH_7 } from './mth-7';
import { MTH_8 } from './mth-8';
import { MTH_9 } from './mth-9';

export const MATHEMATICS_CHAPTERS: HubChapter[] = [
  MTH_1,
  MTH_2,
  MTH_3,
  MTH_4,
  MTH_5,
  MTH_6,
  MTH_7,
  MTH_8,
  MTH_9,
];

export const MATHEMATICS_BRANCHES: BranchMeta[] = [
  { name: 'Algebra', blurb: 'Relations and functions, inverse trigonometric functions, matrices and determinants.' },
  { name: 'Calculus', blurb: 'Continuity, differentiation, integrals, differential equations and their applications.' },
  { name: 'Probability', blurb: 'Conditional probability, Bayes’ theorem, random variables and the binomial distribution.' },
  { name: 'Vectors & 3D', blurb: 'Dot and cross products, lines, planes, skew lines and area between curves.' },
  { name: 'Applied Calculus', blurb: 'Section C: marginal functions, regression and linear programming.' },
];
