import type { DeepChapter } from '../library';
import { DEEP_MOTION } from './motion';
import { DEEP_CHEMISTRY } from './chemistry';
import { DEEP_PHYSICS } from './physics';
import { DEEP_BIOLOGY } from './biology';
import { DEEP_MATHEMATICS } from './mathematics';

/** Extra long-form chapters for every video lesson, keyed by lesson id. */
export const DEEP_CONTENT: Record<string, DeepChapter[]> = {
  ...DEEP_MOTION,
  ...DEEP_CHEMISTRY,
  ...DEEP_PHYSICS,
  ...DEEP_BIOLOGY,
  ...DEEP_MATHEMATICS,
};
