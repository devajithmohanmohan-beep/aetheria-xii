import type { SubjectId } from '../syllabus';
import type { BranchMeta, HubChapter, HubTab } from './types';
import { CHEMISTRY_CHAPTERS, CHEMISTRY_BRANCHES } from './chemistry';
import { PHYSICS_CHAPTERS, PHYSICS_BRANCHES } from './physics';
import { BIOLOGY_CHAPTERS, BIOLOGY_BRANCHES } from './biology';
import { MATHEMATICS_CHAPTERS, MATHEMATICS_BRANCHES } from './mathematics';

export * from './types';

/** Hub chapters grouped by subject, in site subject order: Chemistry, Physics, Biology, Mathematics. */
export const CHAPTERS_BY_SUBJECT: Record<SubjectId, HubChapter[]> = {
  chemistry: CHEMISTRY_CHAPTERS,
  physics: PHYSICS_CHAPTERS,
  biology: BIOLOGY_CHAPTERS,
  mathematics: MATHEMATICS_CHAPTERS,
};

export const BRANCHES_BY_SUBJECT: Record<SubjectId, BranchMeta[]> = {
  chemistry: CHEMISTRY_BRANCHES,
  physics: PHYSICS_BRANCHES,
  biology: BIOLOGY_BRANCHES,
  mathematics: MATHEMATICS_BRANCHES,
};

export const HUB_SUBJECT_ORDER: SubjectId[] = ['chemistry', 'physics', 'biology', 'mathematics'];

/** All chapters in site subject order. */
export const CHAPTERS: HubChapter[] = HUB_SUBJECT_ORDER.flatMap((s) => CHAPTERS_BY_SUBJECT[s]);

export const HUB_SUBJECT_META: Record<
  SubjectId,
  { label: string; short: string; accent: string; soft: string; hubTitle: string; hubBlurb: string; groupsLabel: string }
> = {
  chemistry: {
    label: 'Chemistry',
    short: '01',
    accent: '#fbbf24',
    soft: 'rgba(251, 191, 36, 0.14)',
    hubTitle: 'Chemistry Chapter Hub',
    hubBlurb: 'Physical, Inorganic and Organic chapters with reaction mechanisms, equation callouts, IUPAC names and lab safety notes.',
    groupsLabel: 'Physical · Inorganic · Organic',
  },
  physics: {
    label: 'Physics',
    short: '02',
    accent: '#38bdf8',
    soft: 'rgba(56, 189, 248, 0.14)',
    hubTitle: 'Physics Chapter Hub',
    hubBlurb: 'Mechanics & fields, electromagnetism, optics and modern physics with derivations, SI units and dimensional checks.',
    groupsLabel: 'Mechanics & Fields · Electromagnetism · Optics · Modern Physics',
  },
  biology: {
    label: 'Biology',
    short: '03',
    accent: '#34d399',
    soft: 'rgba(52, 211, 153, 0.14)',
    hubTitle: 'Biology Chapter Hub',
    hubBlurb: 'Reproduction, genetics, human welfare, biotechnology and ecology with labeled diagram callouts and terminology glossaries.',
    groupsLabel: 'Reproduction · Genetics · Human Welfare · Biotechnology · Ecology',
  },
  mathematics: {
    label: 'Mathematics',
    short: '04',
    accent: '#a78bfa',
    soft: 'rgba(167, 139, 250, 0.14)',
    hubTitle: 'Mathematics Chapter Hub',
    hubBlurb: 'Algebra, calculus, probability, vectors & 3D and applied calculus with step-by-step worked examples and exam traps.',
    groupsLabel: 'Algebra · Calculus · Probability · Vectors & 3D · Applied Calculus',
  },
};

export const HUB_TABS: { id: HubTab; label: string; short: string }[] = [
  { id: 'notes', label: 'Notes', short: 'Notes' },
  { id: 'lab', label: 'Subject Lab', short: 'Lab' },
  { id: 'quiz', label: 'Separate Quiz', short: 'Quiz' },
  { id: 'video', label: 'Transcript & Formula Sheet', short: 'Transcript' },
];

export function getChapter(chapterId: string): HubChapter | undefined {
  return CHAPTERS.find((c) => c.id === chapterId);
}

export function chaptersBySubject(subject: SubjectId): HubChapter[] {
  return [...(CHAPTERS_BY_SUBJECT[subject] ?? [])].sort((a, b) => a.order - b.order);
}

export interface BranchGroup {
  branch: BranchMeta;
  chapters: HubChapter[];
}

/** Chapters of one subject grouped under its branches, in branch order. */
export function chaptersByBranch(subject: SubjectId): BranchGroup[] {
  const list = chaptersBySubject(subject);
  return (BRANCHES_BY_SUBJECT[subject] ?? []).map((branch) => ({
    branch,
    chapters: list.filter((c) => c.branch === branch.name),
  }));
}

export function chapterForLesson(lessonId: string): HubChapter | undefined {
  return CHAPTERS.find((c) => c.video.lessonId === lessonId);
}

export function adjacentChapters(chapterId: string): { prev: HubChapter | null; next: HubChapter | null } {
  const list = chaptersBySubject(getChapter(chapterId)?.subject ?? 'chemistry');
  const i = list.findIndex((c) => c.id === chapterId);
  return { prev: i > 0 ? list[i - 1] : null, next: i >= 0 && i < list.length - 1 ? list[i + 1] : null };
}

export function totalQuizCount(chapter: HubChapter): number {
  return chapter.quiz.mcqs.length + chapter.quiz.drills.length;
}
