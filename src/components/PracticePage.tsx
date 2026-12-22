import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Download,
  Eye,
  FileJson,
  Filter,
  Home,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import type { SubjectId } from '../data/syllabus';
import { HUB_SUBJECT_META } from '../data/hub';
import { downloadText } from '../lib/download';
import { goHome, openChapter, openHub, openPractice } from '../lib/route';
import {
  QBANK_TOTALS,
  loadSubjectBank,
  shardsForSubject,
} from '../qbank/loadBank';
import {
  QBANK_TIER_LABEL,
  QBANK_TYPE_LABEL,
  type BankQuestion,
  type QBankTier,
  type QType,
} from '../qbank/types';

interface AnswerRecord {
  status: 'correct' | 'wrong';
  given: string;
  ts: number;
}

type AnswerMap = Record<string, AnswerRecord>;

const SUBJECTS: SubjectId[] = ['chemistry', 'physics', 'biology', 'mathematics'];
const TIERS: QBankTier[] = ['foundation', 'board', 'application', 'assertion', 'hots'];
const TYPES: QType[] = ['mcq', 'assertion', 'numerical', 'short'];
const PAGE = 12;

const storageKey = (subject: SubjectId) => `aetheria_qbank_v1_${subject}`;

const loadSaved = (subject: SubjectId): AnswerMap => {
  try {
    const raw = localStorage.getItem(storageKey(subject));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as AnswerMap) : {};
  } catch {
    return {};
  }
};

const csvCell = (v: string): string => `"${v.replace(/"/g, '""')}"`;

export const PracticePage: React.FC<{ subject: SubjectId }> = ({ subject }) => {
  const meta = HUB_SUBJECT_META[subject];
  const chapters = useMemo(() => shardsForSubject(subject), [subject]);
  const [bank, setBank] = useState<BankQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [answers, setAnswers] = useState<AnswerMap>(() => loadSaved(subject));
  const [chapterFilter, setChapterFilter] = useState('all');
  const [tierFilter, setTierFilter] = useState<'all' | QBankTier>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | QType>('all');
  const [pyqOnly, setPyqOnly] = useState(false);
  const [mistakesOnly, setMistakesOnly] = useState(false);
  const [visible, setVisible] = useState(PAGE);
  const [numInput, setNumInput] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const rootRef = useRef<HTMLDivElement | null>(null);

  // Lazy-load the subject shards when the subject changes.
  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');
    setBank([]);
    setVisible(PAGE);
    setChapterFilter('all');
    setTierFilter('all');
    setTypeFilter('all');
    setPyqOnly(false);
    setMistakesOnly(false);
    setNumInput({});
    setRevealed({});
    setAnswers(loadSaved(subject));
    loadSubjectBank(subject)
      .then((list) => {
        if (!alive) return;
        setBank(list);
        setLoading(false);
      })
      .catch((e: unknown) => {
        if (!alive) return;
        setError(e instanceof Error ? e.message : 'Could not load the question bank.');
        setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [subject]);

  // Save mastery telemetry to localStorage after each answer.
  useEffect(() => {
    if (loading) return;
    try {
      localStorage.setItem(storageKey(subject), JSON.stringify(answers));
    } catch {
      // Storage may be blocked; practice still works in memory.
    }
  }, [answers, subject, loading]);

  useEffect(() => {
    rootRef.current?.scrollTo({ top: 0 });
  }, [subject]);

  const filtered = useMemo(() => {
    return bank.filter((q) => {
      if (chapterFilter !== 'all' && q.chapterId !== chapterFilter) return false;
      if (tierFilter !== 'all' && q.tier !== tierFilter) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      if (pyqOnly && !q.pyq) return false;
      if (mistakesOnly && answers[q.id]?.status !== 'wrong') return false;
      return true;
    });
  }, [bank, chapterFilter, tierFilter, typeFilter, pyqOnly, mistakesOnly, answers]);

  const shown = filtered.slice(0, visible);
  const attempted = useMemo(() => bank.filter((q) => answers[q.id]), [bank, answers]);
  const correct = attempted.filter((q) => answers[q.id]?.status === 'correct').length;
  const accuracy = attempted.length ? Math.round((correct / attempted.length) * 100) : 0;
  const mistakes = useMemo(() => bank.filter((q) => answers[q.id]?.status === 'wrong'), [bank, answers]);

  const chapterStats = useMemo(() => {
    return chapters.map((c) => {
      const list = bank.filter((q) => q.chapterId === c.id);
      const done = list.filter((q) => answers[q.id]);
      const ok = done.filter((q) => answers[q.id]?.status === 'correct');
      return { id: c.id, title: c.title, total: list.length, done: done.length, pct: done.length ? Math.round((ok.length / done.length) * 100) : 0 };
    });
  }, [chapters, bank, answers]);

  const masteryTags = useMemo(() => {
    const byTopic = new Map<string, { done: number; ok: number }>();
    for (const q of bank) {
      const a = answers[q.id];
      if (!a) continue;
      const t = byTopic.get(q.topic) ?? { done: 0, ok: 0 };
      t.done += 1;
      if (a.status === 'correct') t.ok += 1;
      byTopic.set(q.topic, t);
    }
    const mastered: string[] = [];
    const weak: string[] = [];
    byTopic.forEach((v, k) => {
      const pct = v.ok / v.done;
      if (v.done >= 2 && pct >= 0.8) mastered.push(k);
      else if (pct < 0.5) weak.push(k);
    });
    return { mastered: mastered.slice(0, 12), weak: weak.slice(0, 12) };
  }, [bank, answers]);

  const record = (q: BankQuestion, status: 'correct' | 'wrong', given: string) => {
    if (answers[q.id]) return;
    setAnswers((prev) => ({ ...prev, [q.id]: { status, given, ts: Date.now() } }));
  };

  const pickOption = (q: BankQuestion, idx: number) => {
    if (answers[q.id]) return;
    const ok = idx === q.answerIndex;
    record(q, ok ? 'correct' : 'wrong', q.options?.[idx] ?? '');
  };

  const submitNumeric = (q: BankQuestion) => {
    if (answers[q.id]) return;
    const raw = (numInput[q.id] ?? '').trim();
    if (!raw) return;
    const val = Number(raw);
    const target = Number(q.answerText);
    const tol = q.tolerance ?? Math.max(0.01, Math.abs(target) * 0.01);
    const ok = Number.isFinite(val) && Math.abs(val - target) <= tol + 1e-9;
    record(q, ok ? 'correct' : 'wrong', raw);
  };

  const resetProgress = () => {
    if (!window.confirm(`Clear all saved progress for ${meta.label} (${Object.keys(answers).length} answered)?`)) return;
    setAnswers({});
    setNumInput({});
    setRevealed({});
    try {
      localStorage.removeItem(storageKey(subject));
    } catch {
      // ignore
    }
  };

  const resetFilters = () => {
    setChapterFilter('all');
    setTierFilter('all');
    setTypeFilter('all');
    setPyqOnly(false);
    setMistakesOnly(false);
    setVisible(PAGE);
  };

  const exportMistakesJSON = () => {
    const rows = mistakes.map((q) => ({
      id: q.id,
      chapter: q.chapterTitle,
      topic: q.topic,
      type: q.type,
      tier: q.tier,
      marks: q.marks,
      question: q.question,
      options: q.options ?? null,
      yourAnswer: answers[q.id]?.given ?? '',
      correctAnswer: q.options && q.answerIndex !== undefined ? q.options[q.answerIndex] : q.answerText,
      explanation: q.explanation,
      when: new Date(answers[q.id]?.ts ?? Date.now()).toISOString(),
    }));
    downloadText(`aetheria-${subject}-mistake-notebook.json`, JSON.stringify(rows, null, 2), 'application/json');
  };

  const exportMistakesCSV = () => {
    const head = ['id', 'chapter', 'topic', 'type', 'tier', 'question', 'yourAnswer', 'correctAnswer', 'explanation', 'when'];
    const lines = [head.join(',')];
    for (const q of mistakes) {
      const a = answers[q.id];
      lines.push(
        [
          q.id,
          q.chapterTitle,
          q.topic,
          q.type,
          q.tier,
          q.question.replace(/\n/g, ' '),
          a?.given ?? '',
          q.options && q.answerIndex !== undefined ? q.options[q.answerIndex] : q.answerText,
          q.explanation,
          new Date(a?.ts ?? Date.now()).toISOString(),
        ]
          .map((v) => csvCell(String(v)))
          .join(',')
      );
    }
    downloadText(`aetheria-${subject}-mistake-notebook.csv`, lines.join('\n'), 'text/csv;charset=utf-8');
  };

  return (
    <div
      className="practice-screen"
      ref={rootRef}
      style={{ '--pq-accent': meta.accent, '--pq-soft': meta.soft, '--hub-accent': meta.accent, '--hub-soft': meta.soft } as React.CSSProperties}
    >
      <div className="hub-topbar">
        <div className="hub-topbar-left">
          <button className="hub-home-btn" onClick={goHome} aria-label="Back to AETHERIA home">
            <Home size={14} /> Home
          </button>
          <nav className="hub-breadcrumb" aria-label="Breadcrumb">
            <button onClick={goHome}>AETHERIA XII</button>
            <span aria-hidden="true">/</span>
            <span>Question Bank</span>
            <span aria-hidden="true">/</span>
            <em>{meta.label}</em>
          </nav>
        </div>
        <div className="hub-topbar-right">
          <button className="hub-top-action" onClick={() => openHub(subject)}>
            <BookOpen size={14} /> {meta.label} Hub
          </button>
          <button className="hub-top-action" onClick={() => openChapter(subject === 'biology' ? 'bio-1' : subject === 'chemistry' ? 'chm-1' : subject === 'physics' ? 'phy-1' : 'mth-1', 'notes')}>
            Open Chapter Studio
          </button>
        </div>
      </div>

      <div className="practice-page">
        <header className="practice-hero">
          <div className="section-kicker">Separate Practice Area · Not mixed with Notes or Subject Labs</div>
          <h1 className="practice-title">{meta.label} Question Bank</h1>
          <p className="practice-sub">
            {QBANK_TOTALS[subject].toLocaleString()} ISC Class XII-style questions across {chapters.length} chapters.
            Filter by chapter, difficulty, question type and PYQ tag. Every answer gives an instant explanation, and mistakes
            are saved to your Mistake Notebook.
          </p>
          <div className="practice-subject-tabs" role="tablist" aria-label="Practice subjects">
            {SUBJECTS.map((s) => (
              <button
                key={s}
                role="tab"
                aria-selected={s === subject}
                className={`practice-subject-tab ${s === subject ? 'active' : ''}`}
                onClick={() => openPractice(s)}
              >
                {HUB_SUBJECT_META[s].label}
                <span>{QBANK_TOTALS[s]}</span>
              </button>
            ))}
          </div>
        </header>

        {/* ---------- Mastery telemetry ---------- */}
        <section className="practice-telemetry" aria-label="Mastery telemetry">
          <div className="pq-stat">
            <span>Attempted</span>
            <strong>{attempted.length}</strong>
            <em>of {bank.length || QBANK_TOTALS[subject]} loaded</em>
          </div>
          <div className="pq-stat">
            <span>Accuracy</span>
            <strong>{attempted.length ? `${accuracy}%` : '—'}</strong>
            <em>{correct} correct</em>
          </div>
          <div className="pq-stat">
            <span>Mistake Notebook</span>
            <strong>{mistakes.length}</strong>
            <em>saved on this device</em>
          </div>
          <div className="pq-stat wide">
            <span>Mastered topics</span>
            <div className="pq-tags">
              {masteryTags.mastered.length === 0 && masteryTags.weak.length === 0 && <em>Answer at least 2 questions in a topic to see mastery tags.</em>}
              {masteryTags.mastered.map((t) => (
                <span key={t} className="pq-tag good">{t}</span>
              ))}
              {masteryTags.weak.map((t) => (
                <span key={t} className="pq-tag weak">{t}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Filters ---------- */}
        <section className="practice-filters" aria-label="Question filters">
          <div className="pq-filter-group">
            <label>
              <Filter size={13} /> Chapter
              <select value={chapterFilter} onChange={(e) => { setChapterFilter(e.target.value); setVisible(PAGE); }}>
                <option value="all">All chapters ({bank.length})</option>
                {chapters.map((c) => (
                  <option key={c.id} value={c.id}>{String(c.order).padStart(2, '0')} · {c.title} ({c.count})</option>
                ))}
              </select>
            </label>
            <label>
              Difficulty
              <select value={tierFilter} onChange={(e) => { setTierFilter(e.target.value as 'all' | QBankTier); setVisible(PAGE); }}>
                <option value="all">All tiers</option>
                {TIERS.map((t) => (
                  <option key={t} value={t}>{QBANK_TIER_LABEL[t]}</option>
                ))}
              </select>
            </label>
            <label>
              Type
              <select value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value as 'all' | QType); setVisible(PAGE); }}>
                <option value="all">All types</option>
                {TYPES.map((t) => (
                  <option key={t} value={t}>{QBANK_TYPE_LABEL[t]}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="pq-filter-toggles">
            <button className={`pq-toggle ${pyqOnly ? 'active' : ''}`} onClick={() => { setPyqOnly((v) => !v); setVisible(PAGE); }} aria-pressed={pyqOnly}>
              PYQ-style only
            </button>
            <button className={`pq-toggle ${mistakesOnly ? 'active' : ''}`} onClick={() => { setMistakesOnly((v) => !v); setVisible(PAGE); }} aria-pressed={mistakesOnly}>
              <Target size={13} /> Mistakes only ({mistakes.length})
            </button>
            <button className="pq-toggle" onClick={resetFilters}>
              <RotateCcw size={13} /> Clear filters
            </button>
            <button className="pq-toggle danger" onClick={resetProgress}>
              <RotateCcw size={13} /> Reset progress
            </button>
          </div>
          <div className="pq-match-line" role="status" aria-live="polite">
            Showing {shown.length} of {filtered.length} matching questions
          </div>
        </section>

        {/* ---------- Chapter mastery strip ---------- */}
        {!loading && (
          <section className="practice-chapters" aria-label="Chapter mastery">
            {chapterStats.map((c) => (
              <button
                key={c.id}
                className={`pq-chapter-chip ${chapterFilter === c.id ? 'active' : ''}`}
                onClick={() => { setChapterFilter(chapterFilter === c.id ? 'all' : c.id); setVisible(PAGE); }}
                title={`Filter: ${c.title}`}
              >
                <span className="pq-chapter-name">{c.title}</span>
                <span className="pq-chapter-meta">{c.done}/{c.total} · {c.done ? `${c.pct}%` : 'new'}</span>
                <span className="pq-chapter-bar" aria-hidden="true"><span style={{ width: `${c.pct}%` }} /></span>
              </button>
            ))}
          </section>
        )}

        {/* ---------- Questions ---------- */}
        {loading && <div className="practice-state">Loading {QBANK_TOTALS[subject]} questions from lazy shards…</div>}
        {error && <div className="practice-state error">{error}</div>}
        {!loading && !error && filtered.length === 0 && (
          <div className="practice-state">
            No question matches these filters. <button className="pq-link" onClick={resetFilters}>Clear filters</button>
          </div>
        )}

        <ol className="pq-list">
          {shown.map((q, i) => {
            const a = answers[q.id];
            const isMcqLike = q.type === 'mcq' || q.type === 'assertion';
            return (
              <li key={q.id} className={`pq-card ${a ? (a.status === 'correct' ? 'correct' : 'wrong') : ''}`} id={`q-${q.id}`}>
                <div className="pq-card-head">
                  <span className="pq-num">Q{i + 1 + (visible - shown.length)}</span>
                  <span className="pq-chip">{q.chapterTitle}</span>
                  <span className="pq-chip">{q.topic}</span>
                  <span className={`pq-kind ${q.type}`}>{QBANK_TYPE_LABEL[q.type]}</span>
                  <span className={`pq-tier ${q.tier}`}>{QBANK_TIER_LABEL[q.tier]}</span>
                  {q.pyq && <span className="pq-pyq">PYQ-style</span>}
                  <span className="pq-marks">{q.marks} {q.marks === 1 ? 'mark' : 'marks'}</span>
                </div>

                {q.caseText && <p className="pq-case">{q.caseText}</p>}
                <div className="pq-question">{q.question}</div>

                {isMcqLike && q.options && (
                  <div className="pq-options" role="group" aria-label="Answer options">
                    {q.options.map((opt, idx) => {
                      let cls = 'cq-opt pq-opt';
                      if (a) {
                        if (idx === q.answerIndex) cls += ' right';
                        else if (a.given === opt) cls += ' picked-wrong';
                        else cls += ' dimmed';
                      }
                      return (
                        <button
                          key={opt}
                          className={cls}
                          disabled={Boolean(a)}
                          onClick={() => pickOption(q, idx)}
                          aria-label={`Option ${String.fromCharCode(65 + idx)}: ${opt}`}
                        >
                          <span className="cq-opt-key">{String.fromCharCode(65 + idx)}</span>
                          <span className="pq-opt-text">{opt}</span>
                          {a && idx === q.answerIndex && <CheckCircle2 size={15} className="cq-mark ok" />}
                          {a && a.given === opt && idx !== q.answerIndex && <XCircle size={15} className="cq-mark no" />}
                        </button>
                      );
                    })}
                  </div>
                )}

                {q.type === 'numerical' && (
                  <div className="pq-numeric">
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="Type your answer"
                      value={numInput[q.id] ?? ''}
                      disabled={Boolean(a)}
                      onChange={(e) => setNumInput((prev) => ({ ...prev, [q.id]: e.target.value }))}
                      onKeyDown={(e) => { if (e.key === 'Enter') submitNumeric(q); }}
                      aria-label="Numerical answer"
                    />
                    {q.unit && <span className="pq-unit">{q.unit}</span>}
                    {!a && (
                      <button className="pq-submit" onClick={() => submitNumeric(q)} disabled={!(numInput[q.id] ?? '').trim()}>
                        Check answer
                      </button>
                    )}
                  </div>
                )}

                {q.type === 'short' && (
                  <div className="pq-short">
                    {!revealed[q.id] && !a && (
                      <button className="pq-submit" onClick={() => setRevealed((prev) => ({ ...prev, [q.id]: true }))}>
                        <Eye size={14} /> Show model answer
                      </button>
                    )}
                    {(revealed[q.id] || a) && (
                      <div className="pq-model">
                        <span>Model answer</span>
                        <p>{q.answerText}</p>
                        {!a && (
                          <div className="pq-selfmark">
                            <span>Did you get it right?</span>
                            <button className="pq-mark-ok" onClick={() => record(q, 'correct', 'self: correct')}>
                              <CheckCircle2 size={14} /> I got it right
                            </button>
                            <button className="pq-mark-no" onClick={() => record(q, 'wrong', 'self: missed')}>
                              <XCircle size={14} /> I missed it
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {a && (
                  <div className={`pq-feedback ${a.status === 'correct' ? 'ok' : 'no'}`} role="status">
                    <strong>
                      {a.status === 'correct' ? 'Correct. ' : 'Not quite. '}
                      {q.options && q.answerIndex !== undefined
                        ? `Answer: ${String.fromCharCode(65 + q.answerIndex)}. ${q.answerText} `
                        : `Answer: ${q.answerText}${q.unit ? ` ${q.unit}` : ''}. `}
                      {q.type === 'numerical' && q.tolerance !== undefined ? `(accepted within ±${q.tolerance}) ` : ''}
                    </strong>
                    {q.explanation}
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {shown.length < filtered.length && (
          <div className="pq-more">
            <button className="btn-primary" onClick={() => setVisible((v) => v + PAGE)}>
              Load {Math.min(PAGE, filtered.length - shown.length)} more questions
            </button>
            <span>{filtered.length - shown.length} still hidden by this filter</span>
          </div>
        )}

        {/* ---------- Mistake Notebook ---------- */}
        <section className="pq-notebook" aria-label="Mistake notebook">
          <div className="pq-notebook-head">
            <div>
              <div className="section-kicker">Mistake Notebook</div>
              <h2 className="hub-card-title"><Target size={16} /> Revise your missed questions</h2>
              <p className="cq-sub">
                {mistakes.length === 0
                  ? 'No mistakes saved yet. Missed questions from this subject appear here automatically.'
                  : `${mistakes.length} missed ${mistakes.length === 1 ? 'question' : 'questions'} saved in this browser. Export them as JSON or CSV for revision.`}
              </p>
            </div>
            <div className="pq-notebook-actions">
              <button className="hub-cross-btn" onClick={exportMistakesJSON} disabled={mistakes.length === 0}>
                <FileJson size={14} /> Export JSON
              </button>
              <button className="hub-cross-btn" onClick={exportMistakesCSV} disabled={mistakes.length === 0}>
                <Download size={14} /> Export CSV
              </button>
              {mistakes.length > 0 && (
                <button className="hub-cross-btn primary" onClick={() => { setMistakesOnly(true); setTypeFilter('all'); setTierFilter('all'); setChapterFilter('all'); setPyqOnly(false); setVisible(PAGE); rootRef.current?.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  <Target size={14} /> Practise mistakes
                </button>
              )}
            </div>
          </div>
          {mistakes.length > 0 && (
            <ul className="pq-mistake-list">
              {mistakes.slice(0, 8).map((q) => (
                <li key={q.id}>
                  <button
                    onClick={() => {
                      setMistakesOnly(false);
                      setChapterFilter(q.chapterId);
                      setVisible(bank.filter((x) => x.chapterId === q.chapterId).findIndex((x) => x.id === q.id) + 1);
                      window.setTimeout(() => document.getElementById(`q-${q.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
                    }}
                  >
                    <span className="pq-mistake-meta">{q.chapterTitle} · {q.topic}</span>
                    <span className="pq-mistake-q">{q.question}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer className="practice-footer">
          <button className="hub-cross-btn" onClick={goHome}>
            <ArrowLeft size={14} /> Back to Home
          </button>
          <button className="hub-cross-btn" onClick={() => openHub(subject)}>
            <BookOpen size={14} /> Open {meta.label} Chapter Hub
          </button>
        </footer>
      </div>
    </div>
  );
};
