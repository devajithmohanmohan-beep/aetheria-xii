# Overnight Expansion Log — ISC Class XII PCMB

Branch: `overnight/solveicse-expansion` (local only; nothing pushed or deployed).
Workspace note: the project folder was not a Git repository at the start, so a local repository was created for this branch. No remote deploy was triggered.

## Pass 1 — Decode and audit
- Read the existing studio, hub data, Muse, narrator, quiz and library code.
- Confirmed 33 ISC chapters: Chemistry 10, Physics 9, Biology 5, Mathematics 9.
- Existing preview limitation: the preview browser tab stalls on the 3D home scene, so UI checks stay manual (see `WAKEUP_SUMMARY.md`).

## Pass 2 — Question bank (1,000 per subject)
- Added `scripts/qbank/core.ts` (deterministic RNG, `ChapterGen`, MCQ / numerical / assertion–reason / short emitters with answer-key checks, fact templates).
- Added `scripts/qbank/chemistry.ts`, `physics.ts`, `biology.ts`, `bio1facts.ts`, `bio3facts.ts`, `math.ts`.
- Chapters with facts + numericals: chemistry 100 × 10 = 1000; physics 112 + 111 × 8 = 1000; biology 200 × 5 = 1000; mathematics 112 + 111 × 8 = 1000.
- Added `scripts/generate-qbank.ts` → writes lazy shards `src/data/qbank/<subject>/<chapterId>.json` plus `manifest.ts` and `index.json`.
- Added `scripts/validate-qbank.ts`: 4000 total, 1000 per subject, ≥100 per chapter, unique IDs, unique stems, valid option count and answer index, `answerText === options[answerIndex]`, 4 standard A-R options, positive tolerance on numericals, placeholder scan, all types and all 5 tiers present per subject, PYQ tags present, no orphan shards. Result: **4000/4000 verified, exit 0**.

## Pass 3 — Separate practice UX
- Added route `#/practice/<subject>` in `src/lib/route.ts` and the App top bar button "Question Bank".
- Added `src/qbank/types.ts`, `src/qbank/loadBank.ts` (lazy `import.meta.glob` shards), `src/components/PracticePage.tsx`, `src/practice.css`.
- Filters: chapter, difficulty tier, question type, PYQ-style only, mistakes only, clear filters, reset progress.
- Answering: MCQ + assertion options with instant explanation; numerical value entry with tolerance and unit; short answer reveal + self-mark.
- Mastery telemetry stored in `localStorage` under `aetheria_qbank_v1_<subject>`; mastered / weak topic tags; chapter mastery strip.
- Mistake Notebook with JSON and CSV export, plus "Practise mistakes".
- Practice is separate from Notes and Subject Labs (own route, own UI).

## Pass 4 — Articulated free-roaming Muse
- Rebuilt `src/buddy/Muse.tsx`:
  - `MuseCharacter` SVG rig: head with hair, ear tufts, blinking eyes, brows/cheeks/mouth, torso, two articulated arms with hands, two articulated legs with feet, soft shadow. Never a dot or badge.
  - Poses: idle, walk, wave, point, think, cheer, perch (dangling feet), listen, talk — CSS keyframes on real limb groups.
  - Movement engine (setInterval 60 ms, no rAF): `roam` (open whitespace across the viewport), `ledge` (walks card/stage borders), `corner` (safe corner), `quiet` (corner + no guidance speech).
  - Doubt intercept: wakes, moves to a clear mid-viewport spot, opens the panel, pauses lesson, listens, answers, offers Resume Lesson and Show Visual Highlight.
  - Protected boxes include KaTeX/math, quiz options, captions, stage controls, answer feedback, inputs and cards; targets are scored for zero overlap with a 4 px pad. Falls back to lowest-overlap spot when the viewport is full.
  - Mode pill menu: Free Roam, Ledge Walk, Corner Lock, Quiet Mode, Always Listen. Preferences saved in `localStorage` (`aetheria_muse_prefs_v1`).
- Added `MuseContext` and `PART_NAMES` to `src/buddy/museAnswer.ts`: context-aware "which part", "what next", micro-hint tier, and context details in answers.
- Added `src/buddy/museSignals.ts` for quiz-based weak/strong topic signals.
- Styling added to `src/studio.css` (rig, poses, pill, menu, presenter badge).

## Pass 5 — Unified 5-part lesson and one presenter
- `src/labs/LessonStage.tsx`: arc changed to the locked 5 parts (Hook & Physical Intuition; Core Law, Definition & Assumptions; Step-by-Step Derivation / Mechanism; ISC Worked Example & Exam Trap; Lab Connection & Quick Recap); `StageState.partIndex` added (1..5).
- Added `src/components/Presenter.tsx` (Aria avatar + presenter badge) and placed it in the lesson stage head for every subject/chapter; the AI library player pill now uses the same avatar and "ARIA · PRESENTER" label.
- ChapterPage builds and passes `MuseContext` (subject, chapter, partIndex, tab, timestamp, visible equations, lab variables, recent mistakes, mastery tags).
- VideoLibrary builds and passes `MuseContext` for the open lesson.

## Pass 6 — Verification and self-critique
- `npx tsc --noEmit` → exit 0.
- `npm run generate:qbank` → 4000 questions (1000 per subject).
- `npm run validate:qbank` → exit 0, 4000 verified.
- `npm run qa:check` → see final run in `WAKEUP_SUMMARY.md`.
- `npm run build` → exit 0; shards are split into lazy chunks; only the known large main-chunk warning remains.
- Reverted/fixed during the pass: fixed a math scalar triple-product template, relaxed the validator's minimum question length to accept "Define DDT.", added math fact rows so mathematics has assertion-reason and short-answer types, and fixed a `Rect` height typing error.

## Not done / limits
- UI not viewed in a browser (preview tab stalls on the 3D home scene). Occlusion checks at 390 / 1024 / 1440 px need one manual review.
- Speech recognition, microphone permission and always-listen need a real Chrome/Edge session.
- Pre-rendered MP3/M4A audio still uses the older voice; regenerate with `scripts/generate_audio.py` for the softer voice in audio files.
- No commit was pushed; no Cloudflare Pages deploy was triggered.
