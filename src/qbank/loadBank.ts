import { QBANK_CHAPTERS, QBANK_TOTAL, QBANK_TOTALS, type QBankChapterMeta } from '../data/qbank/manifest';
import type { SubjectId } from '../data/syllabus';
import type { BankQuestion } from './types';

export { QBANK_CHAPTERS, QBANK_TOTAL, QBANK_TOTALS };
export type { QBankChapterMeta };

/** One lazy JSON shard per chapter; Vite splits each shard into its own chunk. */
const shardLoaders = import.meta.glob('../data/qbank/*/*.json');

export function shardsForSubject(subject: SubjectId): QBankChapterMeta[] {
  return QBANK_CHAPTERS.filter((c) => c.subject === subject).sort((a, b) => a.order - b.order);
}

export async function loadShard(meta: QBankChapterMeta): Promise<BankQuestion[]> {
  const key = `../data/qbank/${meta.shard}`;
  const loader = shardLoaders[key];
  if (!loader) throw new Error(`Missing question-bank shard: ${meta.shard}`);
  const mod = (await loader()) as { default?: BankQuestion[] } | BankQuestion[];
  const list = Array.isArray(mod) ? mod : mod.default;
  return Array.isArray(list) ? list : [];
}

export async function loadSubjectBank(subject: SubjectId): Promise<BankQuestion[]> {
  const metas = shardsForSubject(subject);
  const groups = await Promise.all(metas.map((m) => loadShard(m)));
  return groups.flat();
}

export async function loadChapterBank(chapterId: string): Promise<BankQuestion[]> {
  const meta = QBANK_CHAPTERS.find((c) => c.id === chapterId);
  if (!meta) return [];
  return loadShard(meta);
}
