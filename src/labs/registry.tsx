import type React from 'react';
import type { SimProps } from './simkit';
import { ElectrochemLab, KineticsLab } from './sims/chemistry';
import { LcrAcLab, PhotoelectricLab } from './sims/physics';
import { DerivativeLab, RiemannLab } from './sims/mathematics';
import { MicroscopyLab, PunnettLab } from './sims/biology';

export interface LabEntry {
  /** Chapter id from src/data/hub (same as ISC unit id). */
  chapterId: string;
  title: string;
  blurb: string;
  Component: React.FC<SimProps>;
}

/** Playable pilot labs. Every other chapter uses the scripted blackboard stage. */
export const PILOT_LABS: Record<string, LabEntry> = {
  'chm-2': {
    chapterId: 'chm-2',
    title: 'Daniell cell & Nernst equation',
    blurb: 'Change ion concentrations and temperature. Watch the voltmeter, EMF and ΔG react.',
    Component: ElectrochemLab,
  },
  'chm-3': {
    chapterId: 'chm-3',
    title: 'Iodine clock kinetics',
    blurb: 'Plot concentration against time. See how temperature changes k and the half-life.',
    Component: KineticsLab,
  },
  'phy-4': {
    chapterId: 'phy-4',
    title: 'Series LCR resonance bench',
    blurb: 'Tune L, C and f. Read the phasor diagram, impedance and resonance curve.',
    Component: LcrAcLab,
  },
  'phy-7': {
    chapterId: 'phy-7',
    title: 'Photoelectric effect bench',
    blurb: 'Change wavelength and work function. Find the stopping potential and I–V curve.',
    Component: PhotoelectricLab,
  },
  'mth-4': {
    chapterId: 'mth-4',
    title: 'Derivative & stationary-point explorer',
    blurb: 'Move the tangent along a curve. Read f′, f″ and classify maxima and minima.',
    Component: DerivativeLab,
  },
  'mth-5': {
    chapterId: 'mth-5',
    title: 'Riemann sum area plotter',
    blurb: 'Increase n and change the sample point to see the Riemann sum approach the integral.',
    Component: RiemannLab,
  },
  'bio-1': {
    chapterId: 'bio-1',
    title: 'Virtual microscopy of pollen grains',
    blurb: 'Turn magnification and focus knobs. Choose a stain. Read labelled anther structures.',
    Component: MicroscopyLab,
  },
  'bio-2': {
    chapterId: 'bio-2',
    title: 'Punnett square simulator',
    blurb: 'Cross any monohybrid parents, or switch to a dihybrid cross. See ratios update live.',
    Component: PunnettLab,
  },
};

/** Chapter ids that ship a fully playable interactive lab on this build. */
export const PILOT_LAB_IDS = Object.keys(PILOT_LABS);

export function getPilotLab(chapterId: string): LabEntry | undefined {
  return PILOT_LABS[chapterId];
}
