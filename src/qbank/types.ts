import type { SubjectId } from '../data/syllabus';

export type QType = 'mcq' | 'numerical' | 'assertion' | 'short' | 'case';
export type QBankTier = 'foundation' | 'board' | 'application' | 'assertion' | 'hots';

export interface BankQuestion {
  id: string;
  subject: SubjectId;
  chapterId: string;
  chapterTitle: string;
  topic: string;
  type: QType;
  tier: QBankTier;
  pyq: boolean;
  marks: number;
  question: string;
  options?: string[];
  answerIndex?: number;
  answerText: string;
  unit?: string;
  tolerance?: number;
  explanation: string;
  caseText?: string;
}

export const QBANK_TIER_LABEL: Record<QBankTier, string> = {
  foundation: 'Foundation / Recall',
  board: 'Standard ISC Board',
  application: 'Application / Numerical',
  assertion: 'Assertion–Reason / Case',
  hots: 'High-Order / Entrance Bridge',
};

export const QBANK_TYPE_LABEL: Record<QType, string> = {
  mcq: 'MCQ',
  numerical: 'Numerical',
  assertion: 'Assertion–Reason',
  short: 'Short answer / Viva',
  case: 'Case-based',
};
