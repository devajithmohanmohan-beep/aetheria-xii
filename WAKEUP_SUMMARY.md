# Wake-Up Summary — Overnight Expansion

Branch: `overnight/solveicse-expansion` (local commit only; no push, no deploy).

## Completed passes
1. **Question bank** — 4,000 generated and verified ISC-style questions.
   - Chemistry 1,000 (10 chapters × 100)
   - Physics 1,000 (112 + 111 × 8)
   - Biology 1,000 (5 chapters × 200)
   - Mathematics 1,000 (112 + 111 × 8)
   - Started shards are all 4,000 questions, written as lazy JSON shards in `src/data/qbank/<subject>/<chapterId>.json` plus `manifest.ts` and `index.json`.
   - Generator: `npm run generate:qbank` (`scripts/generate-qbank.ts`).
   - Validator: `npm run validate:qbank` (`scripts/validate-qbank.ts`).
   - Verified: unique IDs, unique stems within a subject, valid MCQ/assertion option sets and answer indexes, `answerText` equals the keyed option, numerical tolerance > 0 with SI data in the stem, all types and all 5 tiers present per subject, PYQ tags present, no placeholder text, no orphan shards.
2. **Separate Practice area** — route `#/practice/<subject>` with chapter / difficulty / type / PYQ-style / mistakes-only filters, instant explanations, numerical tolerance checking, short-answer self-marking, mastery telemetry in `localStorage`, chapter mastery strip, Mistake Notebook with JSON and CSV export.
3. **Articulated free-roaming Muse** — full SVG character with head, hair, eyes, mouth, two arms with hands, two legs with feet. Poses: idle, walk, wave, point, think, listen, talk, perch. Modes: Free Roam (whitespace across the viewport), Ledge Walk (card/stage edges), Corner Lock, Quiet Mode, Always Listen. Mode pill menu on the character. Doubt intercept: walks to a clear spot, pauses the lesson, listens, answers with voice + captions, offers Resume Lesson and Show Visual Highlight.
4. **Tutor brain context** — every Muse turn gets subject, chapter, part 1..5, active tab, timestamp, visible equations, lab variables, recent mistakes and mastery tags. Supports micro-hint tier ("hint"), "which part", "what next", and "Resume Lesson" / "Show Visual Highlight".
5. **Locked 5-part stage + one presenter** — every chapter and subject uses the same 5-part arc chips and captions labels; Aria presenter badge appears in the stage head and the library player pill.
6. **Docs and QA** — `OVERNIGHT_LOG.md`, this file, updated `QA_REPORT.md`, new checks in `scripts/qa-check.ts`.

## Verification at wake-up
- `npx tsc --noEmit` → exit 0
- `npm run generate:qbank` → 4000 questions (1000 per subject), exit 0
- `npm run validate:qbank` → exit 0, 4000 verified
- `npm run qa:check` → 31/31 passed (see terminal output in the session)
- `npm run build` → exit 0; chapter shards become lazy chunks; only the known large main-chunk warning remains

## Muse behaviour (as coded)
- Never collapses to a dot: compact character is a 70 × 98 px full-body rig; expanded panel shows the character in its header.
- Free Roam: moves between open whitespace points scored to avoid every protected element (KaTeX, quiz options, captions, controls, cards, inputs) with a 4 px pad; avoids getting stuck by retrying far points.
- Ledge Walk: samples top/bottom edges of cards and the stage, picks clear edge points, faces movement direction.
- Point / Explain: while the lesson plays, walks beside a visible equation/caption/simulation and points with a hand, without covering it.
- Corner Lock: safe corner with overlap scoring and edge-scan fallback.
- Quiet Mode: corner + no spoken guidance.
- Always Listen: softly re-opens one-shot capture when Muse is idle (Chrome/Edge only).

## Manual review — #1 item
**Open `#/chapter/phy-4/quiz`, `#/chapter/chm-2/video`, `#/practice/chemistry` and the AI Library player in a normal Chrome/Edge window at 390 px, 1024 px and 1440 px and check that Muse never covers formulas, options, captions or controls.** The preview tab here stalls on the 3D home scene, so the UI, microphone permission flow, speech recognition and actual free-roam/overlap behaviour were not visually verified.

## Other manual checks
- Hear the softer female voice in the browser (voice pick depends on installed system voices).
- Regenerate `public/audio/*` with `scripts/generate_audio.py` if you want the newer `en-IN-NeerjaNeural` voice in the pre-rendered files.
- Confirm that a full bank of 4,000 generated questions meets your exam-style expectations; sample each tier and adjust templates in `scripts/qbank/*.ts`, then rerun `npm run generate:qbank && npm run validate:qbank`.
