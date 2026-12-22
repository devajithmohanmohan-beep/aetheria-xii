# AETHERIA XII — Chapter Studio QA Report

Date: 21 December 2026
Build target: static site (Cloudflare Pages, hash routing + `_redirects`)

## 1. What was implemented

### Simulation engine
- `src/engine/simCore.ts` — fixed-timestep runner (`FixedStepSim`, 120 Hz, 8 sub-step cap), delta-time clamp (50 ms), React `useSimClock` hook (setInterval loop, safe in throttled previews), SI unit + dimension readouts, systematic/random error toggles, uncertainty propagation (`stats`, `combineRelative`, `perturb`), CSV and JSON table export.

### Playable pilot labs (8 chapters, 2 per subject)
| Subject | Chapter | Interactive lab |
| --- | --- | --- |
| Chemistry | `chm-2` Electrochemistry | Daniell cell + Nernst equation sliders, voltmeter, ΔG, error toggles |
| Chemistry | `chm-3` Chemical Kinetics | Concentration–time plot, k(T) Arrhenius, half-life, first/second order |
| Physics | `phy-4` EMI & AC | Series LCR bench: phasors, impedance, phase, resonance curve |
| Physics | `phy-7` Dual Nature | Photoelectric bench: I–V curve, stopping potential, energy bars |
| Mathematics | `mth-4` Continuity & Applications | Derivative/maxima explorer (open-box volume, cubic, exponential) |
| Mathematics | `mth-5` Integrals & Applications | Riemann sum area plotter (x², x³, sin x; left/mid/right) |
| Biology | `bio-1` Reproduction | Virtual microscope: magnification, focus, stain, labels, scale bar |
| Biology | `bio-2` Genetics & Evolution | Punnett square simulator: monohybrid + dihybrid, live ratios |

Files: `src/labs/simkit.tsx`, `src/labs/sims/{chemistry,physics,mathematics,biology}.tsx`, `src/labs/registry.tsx`.
All other chapters use the same studio board with their real notes, formulas and traps (no stub).

### Unified studio skeleton (all subjects, all chapters)
- `src/labs/LessonStage.tsx` + `src/studio.css`: Top chapter bar → Unified Video/Simulation Stage → Tabs (Notes | Subject Lab | Separate Quiz | Transcript & Formula Sheet).
- **Locked 5-part arc shown on every stage**: 1. Hook & Physical Intuition → 2. Core Law, Definition & Assumptions → 3. Step-by-Step Derivation / Mechanism → 4. ISC Worked Example & Exam Trap → 5. Lab Connection & Quick Recap. `StageState.partIndex` (1..5) is passed to Muse.
- **One presenter identity**: `src/components/Presenter.tsx` (Aria avatar + presenter badge) appears in the stage head for every subject/chapter and in the AI Library player pill ("ARIA · PRESENTER").
- Stage controls: play/pause, scrubbable timeline, segment skip, restart, 0.75×–1.5× speed, voice mute, captions, CSV/JSON export of stage state.
- `src/components/ChapterPage.tsx`: stage, live-lab card in the Subject Lab tab, KaTeX formula sheet in the Transcript tab. Notes, callouts, traps and glossary render `$...$` via `src/components/MathText.tsx` (KaTeX 0.16).

### Narration
- `src/voice/narratorEngine.ts`: narrator adapter with soft-female voice selection, calm rate (0.95× base, pitch 1.04), symbol-to-word reading, `[PAUSE 1.5s]`/`[PAUSE 2.5s]` handling, sentence chunking for captions, pause/resume/stop, 0.75×–1.5× playback, and pre-rendered audio track support (`attachAudio`, `playTrack`, `seekTrack`).
- `scripts/generate_audio.py` voice changed to `en-IN-NeerjaNeural`, rate `-6%`, pitch `-2Hz` (softer). Existing pre-rendered audio files in `public/audio/` were made with the older voice; regenerate them to match.

### Question bank — 4,000 ISC-style questions (1,000 per subject)
- `scripts/qbank/core.ts` — deterministic RNG, `ChapterGen` with MCQ / numerical / assertion–reason / short emitters, answer index set after option shuffle, tolerance and unit fields, fact-bank templates.
- `scripts/qbank/{chemistry,physics,biology,bio1facts,bio3facts,math}.ts` — chapter-level parameterised templates and curated fact rows.
- Distribution: Chemistry 10 chapters × 100; Physics 112 + 111 × 8; Biology 5 chapters × 200; Mathematics 112 + 111 × 8. All questions are tagged with chapter, topic, type (mcq / assertion / numerical / short), tier (foundation / board / application / assertion / hots), marks and PYQ flag.
- `scripts/generate-qbank.ts` (`npm run generate:qbank`) writes lazy JSON shards `src/data/qbank/<subject>/<chapterId>.json` plus `manifest.ts` and `index.json` (in `src/data/qbank/`).
- `scripts/validate-qbank.ts` (`npm run validate:qbank`) checks 4000 total, 1000 per subject, ≥100 per chapter, unique IDs and stems, MCQ/assertion option sets, `answerText === options[answerIndex]`, standard A-R options, positive tolerance on numericals, placeholder scan, all types and tiers per subject, PYQ tags, and orphan shards.
- `src/qbank/loadBank.ts` lazy-loads shards with `import.meta.glob` so Vite splits each shard into its own chunk.
- `src/components/PracticePage.tsx` + `src/practice.css` at `#/practice/<subject>`: strictly separate from Notes and Subject Labs. Filters: chapter, difficulty tier, question type, PYQ-style only, mistakes only. Instant explanations, numerical tolerance checking with units, short-answer self-marking, mastery telemetry in `localStorage` (`aetheria_qbank_v1_<subject>`), mastered/weak topic tags, chapter mastery strip, and a Mistake Notebook with JSON and CSV export. Top-bar button "Question Bank" opens it.

### Muse (articulated free-roaming companion + voice)
- `src/buddy/Muse.tsx`: full `MuseCharacter` SVG rig — head with hair, ear tufts, blinking eyes, brows, cheeks and mouth; torso; two articulated arms with hands; two articulated legs with feet; soft shadow. Poses: idle, walk, wave, point, think, cheer, perch (dangling feet), listen, talk. Compact character is 70 × 98 px; panel header shows the character. Never a dot or badge.
- Locomotion engine (setInterval 60 ms, no rAF): `roam` (Free Roam across open viewport whitespace), `ledge` (Ledge Walk along card/stage borders), `corner` (Corner Lock safe corner), `quiet` (Quiet Mode: corner, no guidance speech), plus Doubt Intercept (moves to a clear mid-viewport spot on a doubt) and Point/Explain (stands beside a visible equation/caption/simulation and points without covering it).
- Mode pill under the character opens the menu: Free Roam, Ledge Walk, Corner Lock, Quiet Mode, Always Listen. Preferences saved in `localStorage` (`aetheria_muse_prefs_v1`).
- Obstacle awareness: protected boxes are measured for KaTeX/math, quiz options, weak-topic buttons, captions, stage controls, formula/solved cards, player controls, library header, practice filters/feedback, inputs and selects. Targets are scored for zero overlap with a 4 px pad; falls back to the lowest-overlap spot when the viewport is full.
- `src/buddy/museVoiceListener.ts`: Web Speech API continuous listener with wake phrases (`I have a doubt`, `Muse, doubt`, `wait a second`, `explain that again`, `I don't get this`, local phrases such as `ek doubt hai`).
- `src/buddy/museAnswer.ts`: answers from the open chapter/lesson content (no network). New `MuseContext` is passed on every turn (subject, chapter, part 1..5, active tab, timestamp, visible equations, lab variables, recent mistakes, mastery tags). Supports micro-hint tier ("hint"), "which part", "what next", and "Resume Lesson" / "Show Visual Highlight".
- `src/buddy/museSignals.ts` reads saved chapter quiz progress for weak/strong topics.
- Muse renders through a React portal to `<body>` and is wired into both `ChapterPage` and the AI Video Library player. In the library it pauses/resumes audio or browser narration and highlights matching cues/formulas/steps.
- Known limit: speech recognition and mic permission depend on the browser (Chrome/Edge); other browsers get the text fallback. Always Listen re-opens one-shot capture when idle only where speech recognition is supported.

### Quiz
- `src/components/ChapterQuiz.tsx`: separate tab, MCQ + short/numerical drills, instant explanations, self-marking, weak-topic retry queue, score/accuracy, timer toggle, and `localStorage` progress per chapter (`aetheria_quiz_progress_v1_<chapterId>`).

### Curriculum manifests and scripts
- `src/data/curriculum/build.ts` — typed `ChapterManifest` builder.
- `src/data/curriculum/{chemistry,physics,biology,mathematics,index}.json` — all 33 ISC chapters.
- `scripts/generate-curriculum.ts` (`npm run generate:curriculum`).
- `scripts/qa-check.ts` (`npm run qa:check`) — now includes question-bank, 5-part arc/presenter, practice export and Muse articulation checks (31 checks total).
- `public/_redirects` — SPA fallback for Cloudflare Pages.

## 2. Verification run
- `npx tsc --noEmit` → exit 0.
- `npm run generate:qbank` → 4000 questions (chemistry 1000, physics 1000, biology 1000, mathematics 1000), exit 0.
- `npm run validate:qbank` → exit 0, "OK: 4000 questions verified (1000 per subject), unique IDs, answer keys and options valid."
- `npm run qa:check` → 31/31 checks passed.
- `npm run build` → exit 0; shards are split into lazy chunks (~110–150 kB each); only the known large main-chunk warning (~2.0 MB). `dist/_redirects` and KaTeX fonts are bundled.
- UI, speech recognition and Muse placement at 390 / 1024 / 1440 px are **not browser-verified**; the preview tab here stalls on the 3D home scene. Please run the manual review in `WAKEUP_SUMMARY.md`.

## 3. Voice / wake limits
- Browser speech synthesis voice list differs by OS and browser. The narrator picks the highest-scoring English female voice available; if none exists, it uses the best available English voice.
- `SpeechRecognition` works in Chrome/Edge (and Android Chrome). On unsupported browsers Muse falls back to the text box in the panel.
- Wake phrases are matched on interim and final transcripts; false triggers are possible in noisy rooms. Quiet Mode stops the guidance voice but does not turn off the wake listener (minimise the panel or deny microphone permission to fully mute).
- Pre-rendered audio was not regenerated; run `scripts/generate_audio.py` with the updated `en-IN-NeerjaNeural` settings if you want the softer voice in audio files.

## 4. Queued items (optional next)
- Add more playable pilot labs (remaining 25 chapters use the real-content studio board).
- Add more curated fact rows and topic-specific numerical templates, then rerun `npm run generate:qbank && npm run validate:qbank`.
- Browser-based overlap snapshots at 390 / 1024 / 1440 px for Muse placement.
- Regenerate the 18 pre-rendered audio lessons with the softer voice.
