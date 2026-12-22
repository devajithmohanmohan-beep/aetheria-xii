/* Static QA check for AETHERIA XII.
 * Run: npm run qa:check
 * Verifies manifests, pilot coverage, quiz answer keys, wake phrases and hosting files.
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MANIFESTS, PILOT_CHAPTER_IDS } from '../src/data/curriculum/build';
import { matchWakePhrase } from '../src/buddy/museVoiceListener';
import { toCSV, toJSONTable, stats, combineRelative, FixedStepSim } from '../src/engine/simCore';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
let failures = 0;
let checks = 0;

function check(ok: boolean, label: string, detail = ''): void {
  checks += 1;
  if (!ok) {
    failures += 1;
    console.error(`FAIL  ${label}${detail ? ` — ${detail}` : ''}`);
  } else {
    console.log(`ok    ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

/* 1. Manifests */
check(MANIFESTS.length === 33, '33 ISC chapters have manifests', `${MANIFESTS.length}`);
const bySubject = new Map<string, number>();
for (const id of PILOT_CHAPTER_IDS) {
  const m = MANIFESTS.find((x) => x.id === id);
  if (m) bySubject.set(m.subject, (bySubject.get(m.subject) ?? 0) + 1);
}
for (const s of ['chemistry', 'physics', 'biology', 'mathematics']) {
  check((bySubject.get(s) ?? 0) >= 2, `at least 2 playable pilot labs in ${s}`, `${bySubject.get(s) ?? 0}`);
}

const PLACEHOLDER = /lorem ipsum|\bTODO\b|\bTBD\b|placeholder text|coming soon/i;
let badMcq = 0;
let emptyFields = 0;
let placeholders = 0;
for (const m of MANIFESTS) {
  if (!m.videoSpec.segments.length) emptyFields += 1;
  if (!m.labSpec.apparatus.length || !m.labSpec.vivaQuestions.length || !m.labSpec.expectedResult.length) emptyFields += 1;
  if (!m.quizSpec.questions.length) emptyFields += 1;
  for (const q of m.quizSpec.questions) {
    if (q.type === 'mcq') {
      if (!q.options || q.answerIndex === undefined || q.answerIndex < 0 || q.answerIndex >= q.options.length) badMcq += 1;
    }
    if (!q.hint || !q.solution || !q.answerText) emptyFields += 1;
  }
  const blob = JSON.stringify(m);
  if (PLACEHOLDER.test(blob)) placeholders += 1;
  for (const seg of m.videoSpec.segments) {
    if (!seg.narration || !seg.voiceTag.includes('SOFT_FEMALE')) emptyFields += 1;
  }
}
check(emptyFields === 0, 'no empty manifest fields or narration', `${emptyFields} problems`);
check(badMcq === 0, 'every MCQ answer index is valid', `${badMcq} bad`);
check(placeholders === 0, 'no placeholder text in manifests', `${placeholders} chapters`);
check(MANIFESTS.every((m) => m.videoSpec.stylePreset === 'single-studio-dark-slate' && m.videoSpec.cameraPreset === 'locked-front-board'), 'one locked style/camera preset for all subjects');

/* 2. JSON files exist and match count */
for (const s of ['chemistry', 'physics', 'biology', 'mathematics']) {
  const p = resolve(root, 'src/data/curriculum', `${s}.json`);
  let n = 0;
  if (existsSync(p)) n = (JSON.parse(readFileSync(p, 'utf8')) as unknown[]).length;
  check(n > 0, `curriculum/${s}.json generated`, `${n} chapters`);
}

/* 3. Hosting files */
const redirects = resolve(root, 'public/_redirects');
check(existsSync(redirects) && readFileSync(redirects, 'utf8').includes('/index.html   200'), 'public/_redirects has SPA fallback');

/* 4. Absolute paths in curriculum JSON must not break Cloudflare Pages */
check(!readFileSync(resolve(root, 'src/data/curriculum/index.json'), 'utf8').includes(root), 'generated JSON contains no machine-local paths');

/* 5. Wake phrase detection */
const wakeCases: [string, boolean][] = [
  ['Muse, I have a doubt about the Nernst equation', true],
  ['wait a second, explain that again', true],
  ["Muse I don't get this", true],
  ['I have a doubt', true],
  ['Muse, doubt', true],
  ['ek doubt hai, why is EMF positive', true],
  ['the weather is nice today', false],
];
for (const [phrase, expected] of wakeCases) {
  const r = matchWakePhrase(phrase);
  check(r.matched === expected, `wake phrase: "${phrase}"`, r.matched ? `matched "${r.phrase}" q="${r.question}"` : 'not matched');
}

/* 6. Engine checks */
const sim = new FixedStepSim();
for (let i = 0; i < 50; i++) sim.advance(0.02);
check(Math.abs(sim.t - 1) < 0.02, 'FixedStepSim integrates fixed timesteps', `t=${sim.t.toFixed(3)} after 1.0 s`);
const simClamp = new FixedStepSim();
simClamp.advance(10);
check(simClamp.t <= 0.06, 'delta-time clamp stops a huge frame spike', `t=${simClamp.t.toFixed(3)} after a 10 s spike`);
const s = stats([1, 2, 3, 4, 5]);
const rel = combineRelative([0.01, 0.02]);
check(Math.abs(s.mean - 3) < 1e-9 && Math.abs(rel - Math.sqrt(0.0005)) < 1e-9, 'stats and uncertainty propagation');
const csv = toCSV([{ t: 0.1, 'E (V)': 1.1 }, { t: 0.2, 'E (V)': 1.09 }]);
check(csv.startsWith('t,E (V)') && JSON.parse(toJSONTable([{ t: 1 }])).rows.length === 1, 'CSV and JSON export tables');

/* 7. Source file presence */
const required = [
  'src/engine/simCore.ts',
  'src/voice/narratorEngine.ts',
  'src/buddy/museVoiceListener.ts',
  'src/buddy/Muse.tsx',
  'src/buddy/museAnswer.ts',
  'src/labs/LessonStage.tsx',
  'src/labs/registry.tsx',
  'src/labs/sims/physics.tsx',
  'src/labs/sims/chemistry.tsx',
  'src/labs/sims/mathematics.tsx',
  'src/labs/sims/biology.tsx',
  'src/components/MathText.tsx',
  'src/studio.css',
  'scripts/generate-curriculum.ts',
  'scripts/generate-qbank.ts',
  'scripts/validate-qbank.ts',
  'src/components/PracticePage.tsx',
  'src/components/Presenter.tsx',
  'src/qbank/loadBank.ts',
  'src/data/qbank/manifest.ts',
  'src/practice.css',
];
check(required.every((f) => existsSync(resolve(root, f))), 'all core modules exist', `${required.length} files`);

/* 8. Question bank (lazy shards + manifest) */
const qbankIndexPath = resolve(root, 'src/data/qbank/index.json');
let qbankOk = false;
let qbankTotal = 0;
if (existsSync(qbankIndexPath)) {
  const idx = JSON.parse(readFileSync(qbankIndexPath, 'utf8')) as { total: number; totals: Record<string, number>; chapters: { shard: string }[] };
  qbankTotal = idx.total;
  const perSubjectOk = ['chemistry', 'physics', 'biology', 'mathematics'].every((s) => idx.totals[s] === 1000);
  const shardsOk = idx.chapters.every((c) => existsSync(resolve(root, 'src/data/qbank', c.shard)));
  qbankOk = idx.total === 4000 && perSubjectOk && shardsOk;
}
check(qbankOk, 'question bank has 1,000 questions per subject in lazy shards', `total=${qbankTotal}`);
const stageSrc = readFileSync(resolve(root, 'src/labs/LessonStage.tsx'), 'utf8');
check((stageSrc.match(/label:/g) ?? []).length >= 5 && stageSrc.includes('partOf') && stageSrc.includes('PresenterBadge'), 'locked 5-part lesson arc and single presenter in the stage');
const practiceSrc = readFileSync(resolve(root, 'src/components/PracticePage.tsx'), 'utf8');
check(practiceSrc.includes('aetheria_qbank_v1_') && practiceSrc.includes('mistake-notebook.csv') && practiceSrc.includes('mistake-notebook.json'), 'practice page has mastery storage and mistake export');
const museSrc = readFileSync(resolve(root, 'src/buddy/Muse.tsx'), 'utf8');
check(
  museSrc.includes('MuseCharacter') &&
    ['muse-leg', 'muse-arm', 'muse-hand', 'muse-foot', 'muse-head', 'muse-eyes'].every((c) => museSrc.includes(c)) &&
    ['roam', 'ledge', 'corner', 'quiet'].every((m) => museSrc.includes(`'${m}'`)) &&
    museSrc.includes('Always Listen'),
  'Muse has articulated arms, hands, legs, feet and free-roam modes'
);

console.log(`\n${checks - failures}/${checks} checks passed.`);
if (failures) process.exit(1);
