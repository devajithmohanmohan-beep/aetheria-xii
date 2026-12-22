import type { SubjectId } from '../syllabus';

export type HubTab = 'notes' | 'lab' | 'quiz' | 'video';

export type CalloutKind =
  | 'equation'
  | 'mechanism'
  | 'iupac'
  | 'safety'
  | 'note'
  | 'derivation'
  | 'unit'
  | 'dimension'
  | 'trap'
  | 'diagram'
  | 'term';

export interface NoteBlock {
  heading: string;
  points: string[];
}

/** Subject-specific callout: mechanism, equation, IUPAC name, SI unit, diagram, exam trap ... */
export interface Callout {
  kind: CalloutKind;
  title: string;
  lines: string[];
}

export interface GlossaryTerm {
  term: string;
  meaning: string;
}

export interface LabObservation {
  label: string;
  expected: string;
}

export interface LabViva {
  q: string;
  a: string;
}

export interface LabModule {
  title: string;
  objective: string;
  apparatus: string[];
  /** Optional data set or parameters for maths / genetics modelling labs. */
  parameters?: string[];
  procedure: string[];
  observations: LabObservation[];
  formulas: { label: string; expr: string }[];
  errorSources: string[];
  safety: string[];
  viva: LabViva[];
}

export interface McqQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface DrillQuestion {
  id: string;
  topic: string;
  kind: 'short' | 'numerical';
  question: string;
  answer: string;
  working?: string;
}

export interface QuizModule {
  mcqs: McqQuestion[];
  drills: DrillQuestion[];
}

export interface ChapterVideo {
  /** Existing narrated AI lesson that covers this chapter, if one exists. */
  lessonId?: string;
  hook: string;
  points: string[];
}

export interface HubChapter {
  /** Same id as the ISC unit id in syllabus.ts (for example chm-2, phy-6, mth-4, bio-1). */
  id: string;
  subject: SubjectId;
  order: number;
  /** Subject hub branch, for example Physical, Inorganic, Organic. */
  branch: string;
  title: string;
  tagline: string;
  notes: NoteBlock[];
  callouts: Callout[];
  glossary: GlossaryTerm[];
  /** Common exam traps for this chapter. */
  examTraps: string[];
  lab: LabModule;
  quiz: QuizModule;
  video: ChapterVideo;
}

export interface BranchMeta {
  name: string;
  blurb: string;
}
