/* Shared question-bank core: deterministic RNG, question emitter and fact-based templates. */

export type SubjectId = 'chemistry' | 'physics' | 'biology' | 'mathematics';
export type QType = 'mcq' | 'numerical' | 'assertion' | 'short' | 'case';
export type Tier = 'foundation' | 'board' | 'application' | 'assertion' | 'hots';

export interface BankQuestion {
  id: string;
  subject: SubjectId;
  chapterId: string;
  chapterTitle: string;
  topic: string;
  type: QType;
  tier: Tier;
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

/** Small deterministic PRNG (mulberry32) so every run produces the same 4,000 questions. */
export class Rng {
  private state: number;
  constructor(seed: number) {
    this.state = seed >>> 0;
  }
  next(): number {
    this.state = (this.state + 0x6d2b79f5) >>> 0;
    let t = this.state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  int(min: number, max: number): number {
    return min + Math.floor(this.next() * (max - min + 1));
  }
  pick<T>(list: readonly T[]): T {
    return list[Math.floor(this.next() * list.length)];
  }
  shuffle<T>(list: readonly T[]): T[] {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  chance(p: number): boolean {
    return this.next() < p;
  }
}

export const normStem = (s: string): string => s.toLowerCase().replace(/\s+/g, ' ').replace(/[“”"']/g, '').trim();

export const fmtNum = (v: number, dp = 2): string => {
  if (!Number.isFinite(v)) return String(v);
  const rounded = Number(v.toFixed(dp));
  return String(rounded);
};

export interface EmitOpts {
  tier?: Tier;
  type?: QType;
  pyq?: boolean;
  marks?: number;
  caseText?: string;
  tolerance?: number;
  unit?: string;
}

export class ChapterGen {
  readonly list: BankQuestion[] = [];
  private seen = new Set<string>();
  private seq = 0;
  constructor(
    readonly subject: SubjectId,
    readonly chapterId: string,
    readonly chapterTitle: string,
    readonly limit: number,
    readonly rng: Rng
  ) {}

  get full(): boolean {
    return this.list.length >= this.limit;
  }

  private push(q: Omit<BankQuestion, 'id' | 'subject' | 'chapterId' | 'chapterTitle' | 'pyq' | 'marks'> & { pyq?: boolean; marks?: number }): boolean {
    if (this.full) return false;
    const key = normStem(`${q.caseText ?? ''}|${q.question}|${(q.options ?? []).slice().sort().join('|')}`);
    if (this.seen.has(key)) return false;
    this.seen.add(key);
    this.seq += 1;
    const pyq = q.pyq ?? this.rng.chance(0.1);
    this.list.push({
      id: `${this.chapterId}-q${String(this.seq).padStart(4, '0')}`,
      subject: this.subject,
      chapterId: this.chapterId,
      chapterTitle: this.chapterTitle,
      topic: q.topic,
      type: q.type,
      tier: q.tier,
      pyq,
      marks: q.marks ?? (q.type === 'mcq' || q.type === 'assertion' ? 1 : q.type === 'short' ? 2 : 3),
      question: q.question,
      options: q.options,
      answerIndex: q.answerIndex,
      answerText: q.answerText,
      unit: q.unit,
      tolerance: q.tolerance,
      explanation: q.explanation,
      caseText: q.caseText,
    });
    return true;
  }

  /** Multiple-choice question. Options are shuffled; the answer index is set after the shuffle. */
  mcq(topic: string, question: string, correct: string, wrong: string[], explanation: string, opts: EmitOpts = {}): boolean {
    const uniqueWrong = [...new Set(wrong.filter((w) => w !== correct))].slice(0, 3);
    if (uniqueWrong.length < 3) return false;
    const options = this.rng.shuffle([correct, ...uniqueWrong]);
    const answerIndex = options.indexOf(correct);
    return this.push({
      topic,
      type: opts.type ?? 'mcq',
      tier: opts.tier ?? 'board',
      question,
      options,
      answerIndex,
      answerText: correct,
      explanation,
      pyq: opts.pyq,
      marks: opts.marks ?? 1,
      caseText: opts.caseText,
    });
  }

  /** Value-entry question with SI unit and accepted tolerance (absolute value in the given unit). */
  numerical(topic: string, question: string, value: number, explanation: string, opts: EmitOpts & { tolerance?: number } = {}): boolean {
    const text = typeof value === 'number' ? fmtNum(value, 3) : String(value);
    const tol = opts.tolerance ?? Math.max(0.01, Math.abs(Number(value)) * 0.01);
    return this.push({
      topic,
      type: opts.type ?? 'numerical',
      tier: opts.tier ?? 'application',
      question,
      answerText: text,
      unit: opts.unit,
      tolerance: Number(tol.toFixed(4)),
      explanation,
      pyq: opts.pyq,
      marks: opts.marks ?? (opts.type === 'case' ? 1 : 3),
      caseText: opts.caseText,
    });
  }

  /** Assertion-Reason question with the four standard ISC options. */
  assertion(topic: string, assertionText: string, reasonText: string, answerIndex: 0 | 1 | 2 | 3, explanation: string, opts: EmitOpts = {}): boolean {
    const options = [
      'Both A and R are true, and R is the correct explanation of A.',
      'Both A and R are true, but R is not the correct explanation of A.',
      'A is true, but R is false.',
      'A is false, but R is true.',
    ];
    return this.push({
      topic,
      type: 'assertion',
      tier: 'assertion',
      question: `Assertion (A): ${assertionText}\nReason (R): ${reasonText}`,
      options,
      answerIndex,
      answerText: options[answerIndex],
      explanation,
      marks: 1,
      pyq: opts.pyq,
      caseText: opts.caseText,
    });
  }

  /** Short-answer / lab-viva question. */
  short(topic: string, question: string, answer: string, explanation: string, opts: EmitOpts = {}): boolean {
    return this.push({
      topic,
      type: 'short',
      tier: opts.tier ?? 'board',
      question,
      answerText: answer,
      explanation,
      marks: opts.marks ?? 2,
      pyq: opts.pyq,
      caseText: opts.caseText,
    });
  }
}

/** Compact fact row: [term, topic, correct definition, wrong, wrong, wrong] */
export type FactRow = [string, string, string, string, string, string];

export function facts(g: ChapterGen, rows: FactRow[], prefix: string): void {
  const allTerms = rows.map((r) => r[0]);
  rows.forEach((row, i) => {
    if (g.full) return;
    const [term, topic, def, w1, w2, w3] = row;
    g.mcq(topic, `${prefix} Which statement about ${term} is correct?`, def, [w1, w2, w3], `${term}: ${def}`, {
      tier: i % 3 === 0 ? 'foundation' : 'board',
    });
    const others = g.rng.shuffle(allTerms.filter((t) => t !== term)).slice(0, 3);
    g.mcq(topic, `Identify the term described: “${def}”`, term, others, `${def} This describes ${term}.`, {
      tier: 'board',
    });
    g.short(topic, `Define ${term}.`, def, `${term}: ${def}`, { tier: 'foundation' });
    // A-R with a true reason taken from a different term: both true, R does not explain A.
    const other = rows[(i + 1 + g.rng.int(0, Math.max(0, rows.length - 2))) % rows.length];
    const reasonTrue = other && other[0] !== term && other[1] !== topic ? other[2] : rows[(i + 2) % rows.length][2];
    g.assertion(topic, def, reasonTrue, 1, `A is true (${term}). R is also a true statement, but it describes another idea, so it does not explain A.`, {});
    // A-R with a false reason: A true, R false.
    g.assertion(topic, def, w1, 2, `A is true (${term}: ${def}). R is false.`, {});
  });
}
