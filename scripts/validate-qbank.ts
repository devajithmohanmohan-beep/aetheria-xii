/* Validates the generated ISC question bank.
 * Run: npm run validate:qbank
 * Checks counts, unique IDs, answer keys, options, tolerance/units, duplicates and tier coverage.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { BankQuestion } from './qbank/core';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const bankRoot = resolve(root, 'src/data/qbank');

const PLACEHOLDER = /lorem ipsum|\bTODO\b|\bTBD\b|coming soon|placeholder/i;
const OPTIONS_AR = [
  'Both A and R are true, and R is the correct explanation of A.',
  'Both A and R are true, but R is not the correct explanation of A.',
  'A is true, but R is false.',
  'A is false, but R is true.',
];

let failed = 0;
const fail = (msg: string) => {
  failed += 1;
  if (failed <= 60) console.error(`FAIL  ${msg}`);
};
const norm = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').replace(/[“”"']/g, '').trim();

const indexPath = resolve(bankRoot, 'index.json');
if (!existsSync(indexPath)) {
  console.error('Missing index.json. Run npm run generate:qbank first.');
  process.exit(1);
}
const index = JSON.parse(readFileSync(indexPath, 'utf8')) as {
  totals: Record<string, number>;
  total: number;
  chapters: { id: string; title: string; subject: string; count: number; shard: string }[];
};

const ids = new Set<string>();
const stems = new Map<string, string>();
const all: BankQuestion[] = [];
const subjectTypes: Record<string, Set<string>> = {};
const subjectTiers: Record<string, Set<string>> = {};
const subjectPyq: Record<string, number> = {};
const perSubject: Record<string, number> = {};
const chapterCounts: Record<string, number> = {};

for (const meta of index.chapters) {
  const p = resolve(bankRoot, meta.shard);
  if (!existsSync(p)) {
    fail(`missing shard ${meta.shard}`);
    continue;
  }
  const raw = JSON.parse(readFileSync(p, 'utf8')) as BankQuestion[];
  if (!Array.isArray(raw)) {
    fail(`${meta.shard} is not an array`);
    continue;
  }
  if (raw.length !== meta.count) fail(`${meta.shard} count ${raw.length} != manifest ${meta.count}`);
  if (raw.length < 100) fail(`${meta.id} has only ${raw.length} questions (need at least 100)`);
  chapterCounts[meta.id] = raw.length;
  perSubject[meta.subject] = (perSubject[meta.subject] ?? 0) + raw.length;
  subjectTypes[meta.subject] ??= new Set();
  subjectTiers[meta.subject] ??= new Set();
  subjectPyq[meta.subject] ??= 0;

  const localStems = new Set<string>();
  for (const q of raw) {
    all.push(q);
    if (!q.id || ids.has(q.id)) fail(`duplicate or empty id: ${q.id}`);
    ids.add(q.id);
    if (q.chapterId !== meta.id) fail(`${q.id} chapterId ${q.chapterId} != ${meta.id}`);
    if (!q.question || q.question.trim().length < 8) fail(`${q.id} short/empty question`);
    if (!q.explanation || q.explanation.trim().length < 8) fail(`${q.id} short/empty explanation`);
    if (!q.answerText || !String(q.answerText).trim()) fail(`${q.id} empty answerText`);
    if (q.subject !== meta.subject) fail(`${q.id} subject mismatch`);
    if (PLACEHOLDER.test(`${q.question} ${q.explanation} ${q.answerText}`)) fail(`${q.id} placeholder text`);
    subjectTypes[meta.subject].add(q.type);
    subjectTiers[meta.subject].add(q.tier);
    if (q.pyq) subjectPyq[meta.subject] += 1;

    if (q.type === 'mcq') {
      if (!q.options || q.options.length !== 4) fail(`${q.id} MCQ needs 4 options`);
      else {
        if (new Set(q.options).size !== 4) fail(`${q.id} MCQ has repeated options`);
        if (typeof q.answerIndex !== 'number' || q.answerIndex < 0 || q.answerIndex > 3) fail(`${q.id} MCQ bad answerIndex`);
        else if (q.options[q.answerIndex] !== q.answerText) fail(`${q.id} answerText does not match options[answerIndex]`);
      }
    } else if (q.type === 'assertion') {
      if (!q.options || q.options.length !== 4) fail(`${q.id} assertion needs 4 options`);
      else {
        if (q.options.some((o, i) => o !== OPTIONS_AR[i])) fail(`${q.id} assertion options are not the four standard options`);
        if (typeof q.answerIndex !== 'number' || q.options[q.answerIndex] !== q.answerText) fail(`${q.id} assertion answer key mismatch`);
      }
      if (!q.question.includes('Assertion (A):') || !q.question.includes('Reason (R):')) fail(`${q.id} assertion missing A/R labels`);
    } else if (q.type === 'numerical') {
      if (!Number.isFinite(Number(q.answerText))) fail(`${q.id} numerical answer is not a number: ${q.answerText}`);
      if (typeof q.tolerance !== 'number' || !(q.tolerance > 0)) fail(`${q.id} numerical missing positive tolerance`);
      if (q.options) fail(`${q.id} numerical should not have options`);
    } else if (q.type === 'short' || q.type === 'case') {
      if (q.options) fail(`${q.id} ${q.type} should not have options`);
    } else {
      fail(`${q.id} unknown type ${q.type}`);
    }
    if (typeof q.marks !== 'number' || q.marks < 1) fail(`${q.id} bad marks`);

    const key = norm(q.question);
    if (localStems.has(key)) fail(`${meta.id} duplicate stem: ${q.question.slice(0, 80)}`);
    localStems.add(key);
    const globalKey = `${q.subject}|${key}`;
    if (stems.has(globalKey)) fail(`${q.subject} duplicate stem across chapters (${stems.get(globalKey)} / ${meta.id}): ${q.question.slice(0, 80)}`);
    stems.set(globalKey, meta.id);
  }
}

for (const s of ['chemistry', 'physics', 'biology', 'mathematics']) {
  if (perSubject[s] !== 1000) fail(`${s} total is ${perSubject[s] ?? 0}, expected 1000`);
  if (index.totals[s] !== 1000) fail(`${s} manifest total is ${index.totals[s]}, expected 1000`);
  for (const t of ['mcq', 'numerical', 'assertion', 'short']) {
    if (!subjectTypes[s]?.has(t)) fail(`${s} has no ${t} questions`);
  }
  for (const tier of ['foundation', 'board', 'application', 'assertion', 'hots']) {
    if (!subjectTiers[s]?.has(tier)) fail(`${s} has no ${tier} tier questions`);
  }
  if ((subjectPyq[s] ?? 0) < 20) fail(`${s} has too few PYQ-tagged questions (${subjectPyq[s] ?? 0})`);
}
if (all.length !== 4000) fail(`total questions ${all.length}, expected 4000`);

const shardFiles: string[] = [];
for (const s of ['chemistry', 'physics', 'biology', 'mathematics']) {
  const dir = resolve(bankRoot, s);
  if (existsSync(dir)) shardFiles.push(...readdirSync(dir).filter((f) => f.endsWith('.json')));
}
const manifestShards = new Set(index.chapters.map((c) => c.shard.split('/')[1]));
const orphan = shardFiles.filter((f) => !manifestShards.has(f));
if (orphan.length) fail(`orphan shard files: ${orphan.join(', ')}`);

const report = {
  total: all.length,
  perSubject,
  chapters: chapterCounts,
  types: Object.fromEntries(Object.entries(subjectTypes).map(([s, set]) => [s, [...set].sort()])),
  tiers: Object.fromEntries(Object.entries(subjectTiers).map(([s, set]) => [s, [...set].sort()])),
  pyq: subjectPyq,
  failures: failed,
};
console.log(JSON.stringify(report, null, 2));
if (failed > 0) {
  console.error(`\n${failed} validation problem(s).`);
  process.exit(1);
}
console.log(`\nOK: ${all.length} questions verified (1000 per subject), unique IDs, answer keys and options valid.`);
