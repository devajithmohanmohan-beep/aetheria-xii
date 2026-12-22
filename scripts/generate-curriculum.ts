/* Batch generator for ISC Class XII curriculum manifests.
 * Run: npm run generate:curriculum
 * Output:
 *   src/data/curriculum/chemistry.json
 *   src/data/curriculum/physics.json
 *   src/data/curriculum/mathematics.json
 *   src/data/curriculum/biology.json
 *   src/data/curriculum/index.json
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MANIFESTS, type ChapterManifest } from '../src/data/curriculum/build';
import { HUB_SUBJECT_ORDER } from '../src/data/hub';
import type { SubjectId } from '../src/data/syllabus';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, '../src/data/curriculum');
mkdirSync(outDir, { recursive: true });

const bySubject: Record<SubjectId, ChapterManifest[]> = {
  chemistry: [],
  physics: [],
  biology: [],
  mathematics: [],
};
for (const m of MANIFESTS) bySubject[m.subject].push(m);

for (const subject of HUB_SUBJECT_ORDER) {
  const list = bySubject[subject].sort((a, b) => a.order - b.order);
  const file = resolve(outDir, `${subject}.json`);
  writeFileSync(file, `${JSON.stringify(list, null, 2)}\n`, 'utf8');
  console.log(`${subject.padEnd(12)} ${String(list.length).padStart(2)} chapters → ${file}`);
}

const summary = {
  generatedBy: 'scripts/generate-curriculum.ts',
  voice: 'en-IN-NeerjaNeural (SOFT_FEMALE)',
  stylePreset: 'single-studio-dark-slate',
  subjects: HUB_SUBJECT_ORDER,
  totalChapters: MANIFESTS.length,
  playablePilotChapters: MANIFESTS.filter((m) => m.pilot).map((m) => m.id),
  queuedForInteractiveLabs: MANIFESTS.filter((m) => !m.pilot).map((m) => ({ id: m.id, title: m.chapterTitle, subject: m.subject })),
  chapters: MANIFESTS.map((m) => ({
    id: m.id,
    subject: m.subject,
    chapterTitle: m.chapterTitle,
    pilot: m.pilot,
    segments: m.videoSpec.segments.length,
    runtime: m.videoSpec.runtime,
    quizQuestions: m.quizSpec.questions.length,
  })),
};
writeFileSync(resolve(outDir, 'index.json'), `${JSON.stringify(summary, null, 2)}\n`, 'utf8');
console.log(`index        total ${MANIFESTS.length} chapters, ${summary.playablePilotChapters.length} pilot labs`);
