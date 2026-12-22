import { SubjectId } from '../data/syllabus';

export type ActiveView = 'hero' | SubjectId;

export type MotionMode = 'orbital' | 'pendulum' | 'vortex';
export type PhysicsMode = 'emwave' | 'lorentz' | 'bohr';
export type MoleculeId = 'CH4' | 'H2O' | 'NH3' | 'SF6' | 'C6H6' | 'CO2';
export type MathSurfaceId = 'saddle' | 'sinc' | 'torusknot' | 'gaussian';
export type BaseFilter = 'all' | 'AT' | 'GC';

export interface LabConfig {
  paused: boolean;
  motion: {
    mode: MotionMode;
    speed: number;
    energy: number;
  };
  physics: {
    mode: PhysicsMode;
    frequency: number;
    amplitude: number;
    speed: number;
    magneticField: number;
    pitchAngle: number;
  };
  chemistry: {
    molecule: MoleculeId;
    rotateSpeed: number;
    bondScale: number;
    showClouds: boolean;
  };
  mathematics: {
    surface: MathSurfaceId;
    frequency: number;
    amplitude: number;
    wireframe: boolean;
    showAxes: boolean;
  };
  biology: {
    twistRate: number;
    unwind: number;
    baseFilter: BaseFilter;
    pulse: number;
  };
}

export const DEFAULT_LAB_CONFIG: LabConfig = {
  paused: false,
  motion: {
    mode: 'orbital',
    speed: 1.0,
    energy: 1.1,
  },
  physics: {
    mode: 'emwave',
    frequency: 1.4,
    amplitude: 1.55,
    speed: 1.0,
    magneticField: 1.2,
    pitchAngle: 52,
  },
  chemistry: {
    molecule: 'SF6',
    rotateSpeed: 0.7,
    bondScale: 1.0,
    showClouds: true,
  },
  mathematics: {
    surface: 'sinc',
    frequency: 1.6,
    amplitude: 1.35,
    wireframe: false,
    showAxes: true,
  },
  biology: {
    twistRate: 1.0,
    unwind: 0.18,
    baseFilter: 'all',
    pulse: 1.0,
  },
};

export interface HoverInfo {
  id: SubjectId;
  screenX: number;
  screenY: number;
}
