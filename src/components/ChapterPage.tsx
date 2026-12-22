import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  FileCode2,
  Film,
  FlaskConical,
  Home,
  Layers,
  Lightbulb,
  Play,
  ShieldAlert,
  Sparkles,
  Target,
  Volume2,
  X,
} from 'lucide-react';
import {
  HUB_SUBJECT_META,
  HUB_TABS,
  adjacentChapters,
  totalQuizCount,
  type HubChapter,
  type HubTab,
} from '../data/hub';
import { SUBJECTS, type SubjectId } from '../data/syllabus';
import {
  VOICE_DIRECTION,
  VOICE_TAG,
  buildChapterScript,
  formatDuration,
  labToMarkdown,
  notesToMarkdown,
  quizToMarkdown,
  scriptToMarkdown,
} from '../data/hub/scripts';
import { getLessonById } from '../data/library';
import { downloadText, safeFileStem } from '../lib/download';
import { ChapterQuiz } from './ChapterQuiz';
import type { BuddyState } from './BuddyOverlay';
import { MathText, Tex } from './MathText';
import { LessonStage, type LessonStageHandle, type StageState } from '../labs/LessonStage';
import { getPilotLab } from '../labs/registry';
import { Muse } from '../buddy/Muse';
import { sourceFromChapter, type MuseContext } from '../buddy/museAnswer';
import { chapterPracticeSignals } from '../buddy/museSignals';

interface ChapterPageProps {
  chapter: HubChapter;
  tab: HubTab;
  onTab: (tab: HubTab) => void;
  onClose: () => void;
  onOpenHub: (subject: SubjectId) => void;
  onOpenSubjectLab: (subject: SubjectId) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenChapter: (chapterId: string, tab?: HubTab) => void;
}

const CALLOUT_LABEL: Record<string, string> = {
  equation: 'Equation',
  mechanism: 'Mechanism',
  iupac: 'IUPAC name',
  safety: 'Safety',
  note: 'Note',
  derivation: 'Derivation / worked example',
  unit: 'Units & dimensions',
  dimension: 'Dimensional check',
  trap: 'Exam trap',
  diagram: 'Diagram callout',
  term: 'Terminology',
};

const TAB_META: Record<HubTab, { label: string; icon: React.ReactNode; hint: string }> = {
  notes: { label: 'Notes', icon: <BookOpen size={15} />, hint: 'Concepts, callouts and glossary' },
  lab: { label: 'Subject Lab', icon: <FlaskConical size={15} />, hint: 'Simulation and experiment sheet' },
  quiz: { label: 'Separate Quiz', icon: <Target size={15} />, hint: 'MCQs, drills and weak-topic retry' },
  video: { label: 'Transcript & Formula Sheet', icon: <Film size={15} />, hint: 'Script, voice tags and formulas' },
};

/** Plain Unicode formula → safe KaTeX text-mode TeX. */
const texText = (s: string): string => `\\text{${s.replace(/([\\{}%&#_$])/g, '\\$1')}}`;

const FLASH_CLASS = 'muse-flash';
const HIGHLIGHT_SELECTOR =
  '.note-card-head h2, .note-points li, .hub-callout li, .hub-glossary dt, .hub-glossary dd, .hub-trap-list li, .lab-viva summary, .lab-viva p, .seg-script p, .formula-item, .sim-note';

export const ChapterPage: React.FC<ChapterPageProps> = ({
  chapter,
  tab,
  onTab,
  onClose,
  onOpenHub,
  onOpenSubjectLab,
  onOpenLesson,
  onOpenChapter,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const meta = HUB_SUBJECT_META[chapter.subject];
  const subject = SUBJECTS.find((s) => s.id === chapter.subject);
  const unit = subject?.units.find((u) => u.id === chapter.id);
  const { prev, next } = useMemo(() => adjacentChapters(chapter.id), [chapter.id]);
  const script = useMemo(() => buildChapterScript(chapter), [chapter]);
  const lesson = chapter.video.lessonId ? getLessonById(chapter.video.lessonId) : undefined;

  const [buddy, setBuddy] = useState<BuddyState>({ role: 'STUDY GUIDE', text: '' });
  const stageRef = useRef<LessonStageHandle | null>(null);
  const [stageState, setStageState] = useState<StageState>({
    t: 0,
    total: 0,
    playing: false,
    segmentIndex: 0,
    segmentTitle: '',
    segmentKind: 'intro',
    labState: 'board',
    partIndex: 1,
  });
  const pilotLab = getPilotLab(chapter.id);
  const museSource = useMemo(() => sourceFromChapter(chapter), [chapter]);
  const practiceSignals = useMemo(() => chapterPracticeSignals(chapter), [chapter, tab]);
  const museContext = useMemo<MuseContext>(
    () => ({
      subject: chapter.subject,
      chapter: chapter.id,
      partIndex: stageState.partIndex,
      activeTab: tab,
      videoTimestamp: stageState.t,
      visibleEquations: [...chapter.lab.formulas.map((f) => f.label), ...chapter.callouts.filter((c) => c.kind === 'equation').map((c) => c.title)].slice(0, 6),
      labVariables: chapter.lab.parameters && chapter.lab.parameters.length ? chapter.lab.parameters.slice(0, 6) : chapter.lab.formulas.map((f) => f.label),
      recentMistakes: practiceSignals.recentMistakes,
      userMasteryTags: practiceSignals.userMasteryTags,
    }),
    [chapter, tab, stageState.partIndex, stageState.t, practiceSignals]
  );

  /** Scroll to the matching note or callout and flash it (Muse "Show Visual Highlight"). */
  const highlightTerm = (term: string) => {
    const words = term.split(/\s+/).filter((w) => w.length >= 4);
    const probe = (words[0] ?? term).toLowerCase();
    const findAndFlash = (): boolean => {
      const root = scrollRef.current;
      if (!root) return false;
      const nodes = Array.from(root.querySelectorAll<HTMLElement>(HIGHLIGHT_SELECTOR));
      const hit =
        nodes.find((el) => (el.textContent ?? '').toLowerCase().includes(term.toLowerCase())) ??
        nodes.find((el) => (el.textContent ?? '').toLowerCase().includes(probe));
      if (!hit) return false;
      hit.scrollIntoView({ behavior: 'smooth', block: 'center' });
      hit.classList.add(FLASH_CLASS);
      window.setTimeout(() => hit.classList.remove(FLASH_CLASS), 2800);
      return true;
    };
    if (!findAndFlash() && tab !== 'notes') {
      onTab('notes');
      window.setTimeout(findAndFlash, 180);
    }
  };

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [chapter.id, tab]);

  // Default Buddy guidance for each tab (intro / concept / lab / quiz / video).
  useEffect(() => {
    if (tab === 'notes') {
      const c = chapter.callouts[0];
      setBuddy({
        role: 'CONCEPT GUIDE',
        text: `Start with note block 1: “${chapter.notes[0].heading}”. Read it once, then say the key line aloud without looking.`,
        detail: [
          c ? `${CALLOUT_LABEL[c.kind] ?? 'Callout'} · ${c.title}: ${c.lines[0].replace(/^Def:\s*/, '')}` : '',
          `Glossary: ${chapter.glossary[0].term} — ${chapter.glossary[0].meaning}`,
          `Exam trap: ${chapter.examTraps[0]}`,
        ].filter(Boolean),
        speakKey: `tab-${chapter.id}-notes`,
      });
    } else if (tab === 'lab') {
      setBuddy({
        role: 'SUBJECT LAB COACH',
        text: `Safety first: ${chapter.lab.safety[0]}`,
        detail: [
          `Objective: ${chapter.lab.objective}`,
          `Expected: ${chapter.lab.observations[0].label} → ${chapter.lab.observations[0].expected}`,
          `Viva: ${chapter.lab.viva[0].q}`,
        ],
        speakKey: `tab-${chapter.id}-lab`,
      });
    } else if (tab === 'quiz') {
      setBuddy({
        role: 'QUIZ COACH',
        text: `Separate quiz: ${totalQuizCount(chapter)} questions. Try it without notes. If you miss one, I will give a gentle hint and summarise your accuracy at the end.`,
        detail: [
          `Weak-topic practice: answer once, then use Retry Weak Topics to repeat only the missed questions.`,
          `Topics: ${[...new Set([...chapter.quiz.mcqs.map((q) => q.topic), ...chapter.quiz.drills.map((d) => d.topic)])].join(', ')}`,
        ],
        speakKey: `tab-${chapter.id}-quiz`,
      });
    } else {
      setBuddy({
        role: 'VIDEO GUIDE',
        text: `Aria narrates this chapter in a soft female voice ${VOICE_TAG}. Each segment below carries a [BUDDY_CUE] for this overlay.`,
        detail: [
          `Voice: ${VOICE_DIRECTION.voice}, rate ${VOICE_DIRECTION.rate}, pitch ${VOICE_DIRECTION.pitch}.`,
          `${script.segments.length} segments · about ${formatDuration(script.totalSeconds)} of narration.`,
        ],
        speakKey: `tab-${chapter.id}-video`,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter.id, tab]);

  // Keyboard navigation across the tab bar (left / right arrows).
  const onTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const order = HUB_TABS.map((t) => t.id);
    const i = order.indexOf(tab);
    const nextTab = order[(i + (e.key === 'ArrowRight' ? 1 : order.length - 1)) % order.length];
    onTab(nextTab);
  };

  const stem = `aetheria-${safeFileStem(chapter.id + '-' + chapter.title)}`;
  const downloads: { label: string; icon: React.ReactNode; file: string; content: string; mime?: string }[] = [
    { label: 'Notes (.md)', icon: <BookOpen size={13} />, file: `${stem}-notes.md`, content: notesToMarkdown(chapter) },
    { label: 'Lab sheet (.md)', icon: <FlaskConical size={13} />, file: `${stem}-lab.md`, content: labToMarkdown(chapter) },
    { label: 'Quiz + key (.md)', icon: <Target size={13} />, file: `${stem}-quiz-key.md`, content: quizToMarkdown(chapter) },
    { label: 'Video script (.md)', icon: <Film size={13} />, file: `${stem}-video-script.md`, content: scriptToMarkdown(chapter, script) },
    { label: 'Chapter JSON', icon: <FileCode2 size={13} />, file: `${stem}.json`, content: JSON.stringify(chapter, null, 2), mime: 'application/json' },
  ];

  return (
    <div
      className="hub-screen"
      style={
        {
          '--hub-accent': meta.accent,
          '--hub-soft': meta.soft,
        } as React.CSSProperties
      }
      ref={scrollRef}
    >
      <div className="hub-topbar">
        <div className="hub-topbar-left">
          <button className="hub-home-btn" onClick={onClose} aria-label="Back to AETHERIA home">
            <Home size={14} /> Home
          </button>
          <nav className="hub-breadcrumb" aria-label="Breadcrumb">
            <button onClick={onClose}>AETHERIA XII</button>
            <span aria-hidden="true">/</span>
            <button onClick={() => onOpenHub(chapter.subject)}>{meta.label} Hub</button>
            <span aria-hidden="true">/</span>
            <span aria-current="page">
              Unit {String(chapter.order).padStart(2, '0')} · {chapter.title}
            </span>
            <span aria-hidden="true">/</span>
            <em>{TAB_META[tab].label}</em>
          </nav>
        </div>
        <div className="hub-topbar-right">
          <button className="hub-top-action" onClick={() => onOpenSubjectLab(chapter.subject)}>
            <Sparkles size={14} /> Open 3D Lab
          </button>
          <button className="hub-close-btn" onClick={onClose} aria-label="Close chapter page">
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="hub-page">
        <header className="chapter-hero">
          <div className="chapter-hero-top">
            <span className="chapter-chip accent">{meta.short} · {meta.label}</span>
            <span className="chapter-chip">Unit {String(chapter.order).padStart(2, '0')}</span>
            <span className="chapter-chip">{chapter.branch}</span>
            {unit && <span className="chapter-chip strong">{unit.weightLabel} · {unit.tier}</span>}
          </div>
          <h1 className="chapter-title">{chapter.title}</h1>
          <p className="chapter-tagline">{chapter.tagline}</p>
          <div className="chapter-stats">
            <span><BookOpen size={13} /> {chapter.notes.length} note blocks</span>
            <span><FlaskConical size={13} /> {chapter.lab.procedure.length}-step lab</span>
            <span><Target size={13} /> {totalQuizCount(chapter)} quiz questions</span>
            <span><Film size={13} /> {script.segments.length} scripted segments · ~{formatDuration(script.totalSeconds)}</span>
            {lesson && <span className="chapter-stat-live"><Play size={12} /> Narrated video ready</span>}
          </div>
        </header>

        {/* UNIFIED VIDEO / SIMULATION STAGE — identical skeleton for all four subjects */}
        <LessonStage ref={stageRef} chapter={chapter} accent={meta.accent} soft={meta.soft} onState={setStageState} />

        <div className="hub-tabs" role="tablist" aria-label="Chapter sections" onKeyDown={onTabKeyDown}>
          {HUB_TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              tabIndex={tab === t.id ? 0 : -1}
              className={`hub-tab ${tab === t.id ? 'active' : ''}`}
              onClick={() => onTab(t.id)}
            >
              {TAB_META[t.id].icon}
              <span className="hub-tab-text">
                <strong>{TAB_META[t.id].label}</strong>
                <em>{TAB_META[t.id].hint}</em>
              </span>
            </button>
          ))}
        </div>

        <main
          className="hub-panel"
          id={`panel-${tab}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          tabIndex={0}
        >
          {/* ------------------------------------------------ NOTES */}
          {tab === 'notes' && (
            <div className="hub-notes-layout">
              <div className="hub-notes-main">
                {chapter.notes.map((block, i) => (
                  <section key={block.heading} className="hub-card note-card">
                    <div className="note-card-head">
                      <span className="note-index">{String(i + 1).padStart(2, '0')}</span>
                      <h2>{block.heading}</h2>
                    </div>
                    <ul className="note-points">
                      {block.points.map((p) => (
                        <li key={p}><MathText text={p} /></li>
                      ))}
                    </ul>
                  </section>
                ))}

                <section className="hub-card">
                  <h2 className="hub-card-title"><ShieldAlert size={16} /> Exam Traps to Avoid</h2>
                  <ul className="hub-trap-list">
                    {chapter.examTraps.map((t) => (
                      <li key={t}><MathText text={t} /></li>
                    ))}
                  </ul>
                </section>
              </div>

              <aside className="hub-notes-side">
                <section className="hub-card">
                  <h2 className="hub-card-title"><Lightbulb size={16} /> Callouts, Mechanisms & Formulas</h2>
                  <div className="hub-callouts">
                    {chapter.callouts.map((c) => (
                      <article key={`${c.kind}-${c.title}`} className={`hub-callout kind-${c.kind}`}>
                        <div className="hub-callout-head">
                          <span className="hub-callout-kind">{CALLOUT_LABEL[c.kind] ?? c.kind}</span>
                          <strong>{c.title}</strong>
                        </div>
                        <ul>
                          {c.lines.map((l) => (
                            <li key={l}><MathText text={l} /></li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </section>

                <section className="hub-card">
                  <h2 className="hub-card-title"><Layers size={16} /> Terminology Glossary</h2>
                  <dl className="hub-glossary">
                    {chapter.glossary.map((g) => (
                      <div key={g.term}>
                        <dt>{g.term}</dt>
                        <dd><MathText text={g.meaning} /></dd>
                      </div>
                    ))}
                  </dl>
                </section>

                <section className="hub-card hub-next-card">
                  <h2 className="hub-card-title"><ArrowRight size={16} /> Next Step</h2>
                  <p>Turn these notes into marks: do the virtual lab, then the separate quiz.</p>
                  <div className="hub-cross-links">
                    <button className="hub-cross-btn" onClick={() => onTab('lab')}>
                      <FlaskConical size={14} /> Open Subject Lab
                    </button>
                    <button className="hub-cross-btn" onClick={() => onTab('quiz')}>
                      <Target size={14} /> Take the Quiz
                    </button>
                    <button className="hub-cross-btn" onClick={() => onTab('video')}>
                      <Film size={14} /> Video Guide
                    </button>
                  </div>
                </section>
              </aside>
            </div>
          )}

          {/* ------------------------------------------------ LAB */}
          {tab === 'lab' && (
            <div className="hub-lab-layout">
              {pilotLab && (
                <section className="hub-card lab-live-card">
                  <div>
                    <div className="section-kicker">Live interactive lab · running in the Unified Stage above</div>
                    <h2 className="hub-card-title"><Sparkles size={16} /> {pilotLab.title}</h2>
                    <p className="lab-objective">{pilotLab.blurb}</p>
                  </div>
                  <button className="hub-cross-btn primary" onClick={() => scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <ArrowUp size={14} /> Open the live simulation
                  </button>
                </section>
              )}
              <section className="hub-card lab-hero-card">
                <div className="section-kicker">Virtual Experiment Walkthrough · {chapter.branch}</div>
                <h2 className="hub-card-title big">{chapter.lab.title}</h2>
                <p className="lab-objective"><strong>Objective:</strong> {chapter.lab.objective}</p>
                <div className="lab-safety-strip">
                  <ShieldAlert size={16} />
                  <ul>
                    {chapter.lab.safety.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </section>

              <div className="lab-grid">
                <section className="hub-card">
                  <h2 className="hub-card-title">Apparatus / Reagents / Parameters</h2>
                  <ul className="lab-apparatus">
                    {chapter.lab.apparatus.map((a) => (
                      <li key={a}><Check size={13} /> {a}</li>
                    ))}
                  </ul>
                  {chapter.lab.parameters && chapter.lab.parameters.length > 0 && (
                    <>
                      <h3 className="hub-sub-title">Parameters / Data</h3>
                      <ul className="lab-apparatus">
                        {chapter.lab.parameters.map((p) => (
                          <li key={p}><Check size={13} /> {p}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </section>

                <section className="hub-card">
                  <h2 className="hub-card-title">Procedure</h2>
                  <ol className="lab-procedure">
                    {chapter.lab.procedure.map((s, i) => (
                      <li key={s}>
                        <span className="lab-step-num">{i + 1}</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              </div>

              <div className="lab-grid">
                <section className="hub-card">
                  <h2 className="hub-card-title">Expected Observations & Results</h2>
                  <div className="lab-table-wrap">
                    <table className="lab-table">
                      <caption className="sr-only">Expected observations for {chapter.lab.title}</caption>
                      <thead>
                        <tr>
                          <th scope="col">What you observe</th>
                          <th scope="col">Expected result</th>
                        </tr>
                      </thead>
                      <tbody>
                        {chapter.lab.observations.map((o) => (
                          <tr key={o.label}>
                            <th scope="row">{o.label}</th>
                            <td>{o.expected}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="hub-card">
                  <h2 className="hub-card-title">Formulas & Key Relations</h2>
                  <div className="lab-formulas">
                    {chapter.lab.formulas.map((f) => (
                      <div key={f.label} className="lab-formula">
                        <span>{f.label}</span>
                        <code>{f.expr}</code>
                      </div>
                    ))}
                  </div>
                  <h3 className="hub-sub-title">Error Sources</h3>
                  <ul className="lab-errors">
                    {chapter.lab.errorSources.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                </section>
              </div>

              <section className="hub-card">
                <h2 className="hub-card-title">Viva Questions</h2>
                <div className="lab-viva">
                  {chapter.lab.viva.map((v, i) => (
                    <details key={v.q} open={i === 0}>
                      <summary>{v.q}</summary>
                      <p>{v.a}</p>
                    </details>
                  ))}
                </div>
              </section>

              <div className="hub-cross-links wide">
                <button className="hub-cross-btn" onClick={() => onTab('notes')}>
                  <BookOpen size={14} /> Back to Notes
                </button>
                <button className="hub-cross-btn primary" onClick={() => onTab('quiz')}>
                  <Target size={14} /> Continue to the Separate Quiz
                </button>
                <button className="hub-cross-btn" onClick={() => onTab('video')}>
                  <Film size={14} /> Video & Segment Guide
                </button>
              </div>
            </div>
          )}

          {/* ------------------------------------------------ QUIZ */}
          {tab === 'quiz' && <ChapterQuiz chapter={chapter} onBuddy={setBuddy} />}

          {/* ------------------------------------------------ VIDEO */}
          {tab === 'video' && (
            <div className="hub-video-layout">
              <section className="hub-card voice-card">
                <div className="section-kicker">Voice Direction</div>
                <h2 className="hub-card-title"><Volume2 size={16} /> One soft female voice for the full runtime</h2>
                <div className="voice-tags">
                  <code>{VOICE_TAG}</code>
                  <code>{VOICE_DIRECTION.voice}</code>
                  <code>rate {VOICE_DIRECTION.rate}</code>
                  <code>pitch {VOICE_DIRECTION.pitch}</code>
                </div>
                <p className="voice-pacing">{VOICE_DIRECTION.pacing}</p>
                <ul className="voice-delivery">
                  {VOICE_DIRECTION.delivery.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </section>

              <section className="hub-card lesson-tie-card">
                <div>
                  <div className="section-kicker">Video Lesson tied to Unit {String(chapter.order).padStart(2, '0')}</div>
                  <h2 className="hub-card-title">{lesson ? lesson.title : `Video Lesson: ${chapter.title}`}</h2>
                  <p className="lesson-tie-sub">
                    {lesson
                      ? `A full narrated AI lesson by Aria covers this chapter: ${lesson.subtitle}`
                      : 'The video for this chapter is fully scripted below. Record it with the voice settings above and the AI Library player, or read the segment guide now.'}
                  </p>
                  <div className="lesson-tie-points">
                    {chapter.video.points.map((p) => (
                      <span key={p} className="hub-tag">{p}</span>
                    ))}
                  </div>
                </div>
                {lesson ? (
                  <button className="btn-primary hub-watch-btn" onClick={() => onOpenLesson(lesson.id)}>
                    <Play size={15} /> Watch narrated lesson
                  </button>
                ) : (
                  <span className="lesson-script-badge"><Film size={14} /> Script ready · {script.segments.length} segments</span>
                )}
              </section>

              <section className="hub-card stage-formula">
                <div className="section-kicker">Formula Sheet</div>
                <h2 className="hub-card-title"><Film size={16} /> Key Formulas & Relations</h2>
                <div className="formula-grid">
                  {chapter.lab.formulas.map((f) => (
                    <div key={f.label} className="formula-item">
                      <span>{f.label}</span>
                      <Tex tex={texText(f.expr)} display />
                    </div>
                  ))}
                  {chapter.callouts
                    .filter((c) => c.kind === 'derivation' || c.kind === 'equation')
                    .slice(0, 2)
                    .map((c) => (
                      <div key={c.title} className="formula-item wide">
                        <span>{c.title}</span>
                        <Tex tex={texText(c.lines[c.lines.length - 1])} display />
                      </div>
                    ))}
                </div>
              </section>

              <ol className="seg-list">
                {script.segments.map((seg) => (
                  <li key={seg.index} className="hub-card seg-card">
                    <div className="seg-head">
                      <span className="seg-num">{String(seg.index).padStart(2, '0')}</span>
                      <div className="seg-title-wrap">
                        <h3>{seg.title}</h3>
                        <span className={`seg-kind kind-${seg.kind}`}>{seg.kind === 'intro' ? 'Intro / Hook' : seg.kind === 'concept' ? 'Concept & Derivation' : seg.kind === 'lab' ? 'Subject Lab' : seg.kind === 'quiz' ? 'Quiz' : 'Recap'}</span>
                      </div>
                      <span className="seg-time">~{formatDuration(seg.estSeconds)}</span>
                    </div>
                    <div className="seg-tags">
                      <code>{seg.voiceTag}</code>
                      <code>[BUDDY_CUE: {seg.buddyRole}]</code>
                    </div>
                    <div className="seg-buddy">
                      <Sparkles size={13} /> <span><strong>Buddy cue:</strong> {seg.buddyText}</span>
                    </div>
                    <div className="seg-visual"><strong>Visual:</strong> {seg.visual}</div>
                    <div className="seg-script">
                      <strong>Script:</strong> <p>{seg.script}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="hub-cross-links wide">
                <button className="hub-cross-btn" onClick={() => onTab('notes')}>
                  <BookOpen size={14} /> Read the Notes
                </button>
                <button className="hub-cross-btn" onClick={() => onTab('lab')}>
                  <FlaskConical size={14} /> Subject Lab
                </button>
                <button className="hub-cross-btn primary" onClick={() => onTab('quiz')}>
                  <Target size={14} /> Take the Separate Quiz
                </button>
              </div>
            </div>
          )}
        </main>

        {/* Downloadable study assets */}
        <section className="hub-downloads" aria-label="Downloadable study assets">
          <div className="hub-downloads-label">
            <Download size={15} /> Download this chapter
          </div>
          <div className="hub-download-btns">
            {downloads.map((d) => (
              <button
                key={d.file}
                className="hub-download-btn"
                onClick={() => downloadText(d.file, d.content, d.mime ?? 'text/markdown;charset=utf-8')}
              >
                {d.icon} {d.label}
              </button>
            ))}
          </div>
        </section>

        <footer className="hub-footer-nav">
          <button
            className="hub-adj-btn"
            disabled={!prev}
            onClick={() => prev && onOpenChapter(prev.id, 'notes')}
            title={prev ? `Previous: ${prev.title}` : 'First chapter'}
          >
            <ChevronLeft size={16} />
            <span>
              <em>Previous chapter</em>
              <strong>{prev ? `${String(prev.order).padStart(2, '0')} · ${prev.title}` : 'Start of subject'}</strong>
            </span>
          </button>
          <button className="hub-adj-btn right" disabled={!next} onClick={() => next && onOpenChapter(next.id, 'notes')} title={next ? `Next: ${next.title}` : 'Last chapter'}>
            <span>
              <em>Next chapter</em>
              <strong>{next ? `${String(next.order).padStart(2, '0')} · ${next.title}` : 'End of subject'}</strong>
            </span>
            <ChevronRight size={16} />
          </button>
        </footer>
      </div>

      <Muse
        source={museSource}
        accent={meta.accent}
        soft={meta.soft}
        contextLabel={`${chapter.subject.toUpperCase()} · U${String(chapter.order).padStart(2, '0')}`}
        sourceId={chapter.id}
        state={buddy}
        stage={stageState}
        tab={tab}
        context={museContext}
        onPauseLesson={() => stageRef.current?.pause()}
        onResumeLesson={() => stageRef.current?.resume()}
        onHighlight={highlightTerm}
      />
    </div>
  );
};
