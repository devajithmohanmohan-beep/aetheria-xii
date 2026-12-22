/* ================================================================
   AETHERIA XII — Curriculum manifests
   One typed manifest per ISC chapter: videoSpec, segments, labSpec,
   quizSpec. Built from the real chapter hub data so the JSON files
   and the live UI never drift apart. Regenerate with:
       npm run generate:curriculum
   ================================================================ */
import { CHAPTERS, HUB_SUBJECT_META, type HubChapter } from '../hub';
import { VOICE_DIRECTION, VOICE_TAG, buildChapterScript, formatDuration } from '../hub/scripts';
import { PILOT_LABS } from '../../labs/registry';
import type { SubjectId } from '../syllabus';

export interface ManifestEquation {
  label: string;
  expr: string;
}

export interface CurriculumSegment {
  index: number;
  kind: 'intro' | 'concept' | 'lab' | 'quiz' | 'recap';
  arcBeat: 'hook' | 'law' | 'derive' | 'example' | 'lab' | 'recap';
  title: string;
  narration: string;
  estSeconds: number;
  duration: string;
  equations: ManifestEquation[];
  highlightCues: string[];
  voiceTag: string;
  buddyCue: string;
}

export interface CurriculumVideoSpec {
  stylePreset: 'single-studio-dark-slate';
  cameraPreset: 'locked-front-board';
  accent: string;
  voice: {
    id: string;
    engine: string;
    voiceName: string;
    rate: string;
    pitch: string;
    pacing: string;
    delivery: string[];
  };
  background: 'md' | 'video';
  totalSeconds: number;
  runtime: string;
  segments: CurriculumSegment[];
}

export interface CurriculumLabSpec {
  title: string;
  objective: string;
  interactive: boolean;
  pilotComponent: string | null;
  apparatus: string[];
  variables: { name: string; unit: string; control: 'slider' | 'choice' | 'toggle' }[];
  expectedResult: string[];
  formulas: ManifestEquation[];
  errors: string[];
  safety: string[];
  vivaQuestions: { question: string; answer: string }[];
}

export interface CurriculumQuizQuestion {
  id: string;
  type: 'mcq' | 'short' | 'numerical';
  topicTags: string[];
  prompt: string;
  options?: string[];
  answerIndex?: number;
  answerText?: string;
  hint: string;
  solution: string;
}

export interface CurriculumQuizSpec {
  separateFromNotesAndLabs: true;
  timerSupported: true;
  persistence: 'localStorage';
  weakTopicRetry: true;
  questions: CurriculumQuizQuestion[];
}

export interface ChapterManifest {
  id: string;
  subject: SubjectId;
  chapterTitle: string;
  order: number;
  branch: string;
  iscUnitId: string;
  pilot: boolean;
  videoSpec: CurriculumVideoSpec;
  labSpec: CurriculumLabSpec;
  quizSpec: CurriculumQuizSpec;
}

/** Lab controls that map one-to-one to the live pilot simulators. */
const PILOT_VARIABLES: Record<string, { name: string; unit: string; control: 'slider' | 'choice' | 'toggle' }[]> = {
  'chm-2': [
    { name: '[Zn²⁺]', unit: 'mol L⁻¹', control: 'slider' },
    { name: '[Cu²⁺]', unit: 'mol L⁻¹', control: 'slider' },
    { name: 'Temperature', unit: 'K', control: 'slider' },
    { name: 'Systematic error', unit: '+30 mV', control: 'toggle' },
    { name: 'Random error', unit: '±12 mV', control: 'toggle' },
  ],
  'chm-3': [
    { name: 'Initial concentration c₀', unit: 'mol L⁻¹', control: 'slider' },
    { name: 'Rate constant at 298 K', unit: 's⁻¹', control: 'slider' },
    { name: 'Temperature', unit: 'K', control: 'slider' },
    { name: 'Rate law order', unit: 'first / second', control: 'choice' },
  ],
  'phy-4': [
    { name: 'Resistance R', unit: 'Ω', control: 'slider' },
    { name: 'Inductance L', unit: 'H', control: 'slider' },
    { name: 'Capacitance C', unit: 'µF', control: 'slider' },
    { name: 'Frequency f', unit: 'Hz', control: 'slider' },
    { name: 'Supply V_rms', unit: 'V', control: 'slider' },
    { name: 'Ammeter random error', unit: '%', control: 'toggle' },
  ],
  'phy-7': [
    { name: 'Wavelength λ', unit: 'nm', control: 'slider' },
    { name: 'Work function W₀', unit: 'eV', control: 'slider' },
    { name: 'Light intensity', unit: '%', control: 'slider' },
    { name: 'Collector voltage V', unit: 'V', control: 'slider' },
  ],
  'mth-4': [
    { name: 'Function family', unit: 'open-box / cubic / exponential', control: 'choice' },
    { name: 'Point x', unit: 'cm or units', control: 'slider' },
  ],
  'mth-5': [
    { name: 'Function', unit: 'x², x³, sin x', control: 'choice' },
    { name: 'Subintervals n', unit: 'count', control: 'slider' },
    { name: 'Sample point', unit: 'left / midpoint / right', control: 'choice' },
  ],
  'bio-1': [
    { name: 'Total magnification', unit: '×', control: 'slider' },
    { name: 'Fine focus knob', unit: '%', control: 'slider' },
    { name: 'Stain', unit: 'acetocarmine / iodine / methylene blue', control: 'choice' },
    { name: 'Diagram labels', unit: 'on / off', control: 'toggle' },
  ],
  'bio-2': [
    { name: 'Parent 1 genotype', unit: 'AA / Aa / aa', control: 'choice' },
    { name: 'Parent 2 genotype', unit: 'AA / Aa / aa', control: 'choice' },
    { name: 'Cross type', unit: 'monohybrid / dihybrid', control: 'choice' },
  ],
};

const beatFor = (kind: string, conceptIndex: number): CurriculumSegment['arcBeat'] => {
  if (kind === 'intro') return 'hook';
  if (kind === 'concept') return conceptIndex === 0 ? 'law' : 'derive';
  if (kind === 'quiz') return 'example';
  if (kind === 'lab') return 'lab';
  return 'recap';
};

export function buildManifest(chapter: HubChapter): ChapterManifest {
  const script = buildChapterScript(chapter);
  const meta = HUB_SUBJECT_META[chapter.subject];
  const pilot = PILOT_LABS[chapter.id];
  let conceptIndex = 0;
  const segments: CurriculumSegment[] = script.segments.map((seg) => {
    const ci = seg.kind === 'concept' ? conceptIndex++ : 0;
    const equations: ManifestEquation[] =
      seg.kind === 'lab'
        ? chapter.lab.formulas.slice(0, 3)
        : seg.kind === 'quiz'
          ? chapter.lab.formulas.slice(0, 2)
          : seg.kind === 'concept' && chapter.callouts[ci]
            ? [{ label: chapter.callouts[ci].title, expr: chapter.callouts[ci].lines[chapter.callouts[ci].lines.length - 1] }]
            : [];
    return {
      index: seg.index,
      kind: seg.kind,
      arcBeat: beatFor(seg.kind, ci),
      title: seg.title,
      narration: seg.script,
      estSeconds: seg.estSeconds,
      duration: formatDuration(seg.estSeconds),
      equations,
      highlightCues: [seg.visual, `Buddy: ${seg.buddyText}`],
      voiceTag: seg.voiceTag,
      buddyCue: seg.buddyCueTag,
    };
  });

  const variables =
    PILOT_VARIABLES[chapter.id] ??
    chapter.lab.formulas.slice(0, 4).map((f) => ({ name: f.label, unit: '', control: 'slider' as const }));

  return {
    id: chapter.id,
    subject: chapter.subject,
    chapterTitle: chapter.title,
    order: chapter.order,
    branch: chapter.branch,
    iscUnitId: chapter.id,
    pilot: Boolean(pilot),
    videoSpec: {
      stylePreset: 'single-studio-dark-slate',
      cameraPreset: 'locked-front-board',
      accent: meta.accent,
      voice: {
        id: VOICE_DIRECTION.id,
        engine: VOICE_DIRECTION.engine,
        voiceName: VOICE_DIRECTION.voice,
        rate: VOICE_DIRECTION.rate,
        pitch: VOICE_DIRECTION.pitch,
        pacing: VOICE_DIRECTION.pacing,
        delivery: VOICE_DIRECTION.delivery,
      },
      background: 'md' as const,
      totalSeconds: script.totalSeconds,
      runtime: formatDuration(script.totalSeconds),
      segments,
    },
    labSpec: {
      title: chapter.lab.title,
      objective: chapter.lab.objective,
      interactive: Boolean(pilot),
      pilotComponent: pilot ? pilot.title : null,
      apparatus: chapter.lab.apparatus,
      variables,
      expectedResult: chapter.lab.observations.map((o) => `${o.label}: ${o.expected}`),
      formulas: chapter.lab.formulas,
      errors: chapter.lab.errorSources,
      safety: chapter.lab.safety,
      vivaQuestions: chapter.lab.viva.map((v) => ({ question: v.q, answer: v.a })),
    },
    quizSpec: {
      separateFromNotesAndLabs: true,
      timerSupported: true,
      persistence: 'localStorage',
      weakTopicRetry: true,
      questions: [
        ...chapter.quiz.mcqs.map<CurriculumQuizQuestion>((q) => ({
          id: q.id,
          type: 'mcq',
          topicTags: [q.topic],
          prompt: q.question,
          options: q.options,
          answerIndex: q.answer,
          answerText: q.options[q.answer],
          hint: `Focus on “${q.topic}”. Re-read the matching note block before you pick an option.`,
          solution: q.explanation,
        })),
        ...chapter.quiz.drills.map<CurriculumQuizQuestion>((d) => ({
          id: d.id,
          type: d.kind === 'numerical' ? 'numerical' : 'short',
          topicTags: [d.topic],
          prompt: d.question,
          answerText: d.answer,
          hint: `Write the formula or definition for “${d.topic}” first, then substitute values with units.`,
          solution: d.working ?? d.answer,
        })),
      ],
    },
  };
}

export const MANIFESTS: ChapterManifest[] = CHAPTERS.map(buildManifest);

export const getManifest = (chapterId: string): ChapterManifest | undefined =>
  MANIFESTS.find((m) => m.id === chapterId);

export const PILOT_CHAPTER_IDS: string[] = MANIFESTS.filter((m) => m.pilot).map((m) => m.id);

export { VOICE_TAG };
