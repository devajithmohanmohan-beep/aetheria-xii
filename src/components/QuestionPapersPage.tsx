import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, Download, FileJson, Home, Search, Target } from 'lucide-react';
import type { SubjectId } from '../data/syllabus';
import { HUB_SUBJECT_META } from '../data/hub';
import { goHome, openChapter, openHub, openPapers, openPractice } from '../lib/route';
import { downloadText } from '../lib/download';
import { loadSubjectBank, shardsForSubject, QBANK_TOTALS } from '../qbank/loadBank';
import type { BankQuestion } from '../qbank/types';

const SUBJECTS: SubjectId[] = ['chemistry', 'physics', 'biology', 'mathematics'];
const YEARS = [2026, 2025, 2024, 2023, 2022, 2021];

// Deterministic PRNG (mulberry32) so a (subject, year) paper is stable.
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildPaper(bank: BankQuestion[], subject: SubjectId, year: number): BankQuestion[] {
  const r = rng(year * 97 + subject.charCodeAt(0) * 13);
  // Group by chapter to keep balance.
  const byChapter = new Map<string, BankQuestion[]>();
  for (const q of bank) {
    const list = byChapter.get(q.chapterId) ?? [];
    list.push(q);
    byChapter.set(q.chapterId, list);
  }
  const chapters = [...byChapter.keys()];
  const target = 30;
  const out: BankQuestion[] = [];
  const used = new Set<string>();
  // Round-robin pick across chapters.
  let guard = 0;
  while (out.length < target && guard < target * 20) {
    guard += 1;
    const ch = chapters[Math.floor(r() * chapters.length)];
    const pool = byChapter.get(ch) ?? [];
    if (!pool.length) continue;
    const pick = pool[Math.floor(r() * pool.length)];
    if (used.has(pick.id)) continue;
    used.add(pick.id);
    out.push(pick);
  }
  return out;
}

const csvCell = (v: string): string => `\"${v.replace(/\"/g, '\"\"')}\"`;

export const QuestionPapersPage: React.FC<{ subject: SubjectId }> = ({ subject }) => {
  const meta = HUB_SUBJECT_META[subject];
  const chapters = useMemo(() => shardsForSubject(subject), [subject]);
  const [bank, setBank] = useState<BankQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [year, setYear] = useState(YEARS[0]);
  const [query, setQuery] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [attempted, setAttempted] = useState<Record<string, number>>({});
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');
    setBank([]);
    loadSubjectBank(subject)
      .then((list) => {
        if (!alive) return;
        setBank(list);
        setLoading(false);
      })
      .catch((e: unknown) => {
        if (!alive) return;
        setError(e instanceof Error ? e.message : 'Could not load question bank.');
        setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [subject]);

  useEffect(() => {
    rootRef.current?.scrollTo({ top: 0 });
  }, [subject, year]);

  const paper = useMemo(() => (bank.length ? buildPaper(bank, subject, year) : []), [bank, subject, year]);
  const filteredPaper = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return paper;
    return paper.filter((p) => p.question.toLowerCase().includes(q) || p.topic.toLowerCase().includes(q));
  }, [paper, query]);

  const storageKey = `aetheria_papers_v1_${subject}_${year}`;
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setAttempted(JSON.parse(raw) as Record<string, number>);
      else setAttempted({});
    } catch {
      setAttempted({});
    }
  }, [storageKey]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(attempted));
    } catch {
      // ignore
    }
  }, [attempted, storageKey]);

  const recordAttempt = (q: BankQuestion, idx: number) => {
    setAttempted((prev) => ({ ...prev, [q.id]: idx }));
  };

  const exportJSON = () => {
    const rows = paper.map((q) => ({
      id: q.id,
      chapter: q.chapterTitle,
      topic: q.topic,
      question: q.question,
      options: q.options ?? null,
      answerIndex: q.answerIndex,
      answerText: q.answerText,
      explanation: q.explanation,
    }));
    downloadText(`aetheria-${subject}-paper-${year}.json`, JSON.stringify(rows, null, 2), 'application/json');
  };

  const exportCSV = () => {
    const head = ['id', 'chapter', 'topic', 'question', 'correctAnswer', 'explanation'];
    const lines = [head.join(',')];
    for (const q of paper) {
      const ca = q.options && q.answerIndex !== undefined ? q.options[q.answerIndex] : q.answerText;
      lines.push([q.id, q.chapterTitle, q.topic, q.question.replace(/\n/g, ' '), ca, q.explanation].map((v) => csvCell(String(v))).join(','));
    }
    downloadText(`aetheria-${subject}-paper-${year}.csv`, lines.join('\n'), 'text/csv;charset=utf-8');
  };

  return (
    <div className="practice-screen" ref={rootRef} style={{ '--pq-accent': meta.accent, '--pq-soft': meta.soft, '--hub-accent': meta.accent, '--hub-soft': meta.soft } as React.CSSProperties}>
      <div className="hub-topbar">
        <div className="hub-topbar-left">
          <button className="hub-home-btn" onClick={goHome} aria-label="Back to AETHERIA home"><Home size={14} /> Home</button>
          <nav className="hub-breadcrumb" aria-label="Breadcrumb">
            <button onClick={goHome}>AETHERIA XII</button>
            <span aria-hidden="true">/</span>
            <span>Question Papers</span>
            <span aria-hidden="true">/</span>
            <em>{meta.label}</em>
          </nav>
        </div>
        <div className="hub-topbar-right">
          <button className="hub-top-action" onClick={() => openHub(subject)}><BookOpen size={14} /> {meta.label} Hub</button>
          <button className="hub-top-action" onClick={() => openPractice(subject)}>Practice Bank</button>
        </div>
      </div>

      <div className="practice-page">
        <header className="practice-hero">
          <div className="section-kicker">Question Papers & Past Papers · Original Exam-Style Papers</div>
          <h1 className="practice-title">{meta.label} Question Papers</h1>
          <p className="practice-sub">
            Year-wise mock papers built from the verified question bank, with balanced chapter coverage and instant answer-key
            toggles. For official ISC past papers, see the linked sources below.
          </p>
          <div className="practice-subject-tabs" role="tablist" aria-label="Paper subjects">
            {SUBJECTS.map((s) => (
              <button key={s} role="tab" aria-selected={s === subject} className={`practice-subject-tab ${s === subject ? 'active' : ''}`} onClick={() => openPapers(s)}>
                {HUB_SUBJECT_META[s].label}
              </button>
            ))}
          </div>
        </header>

        <section className="practice-filters" aria-label="Paper filters">
          <div className="pq-filter-group">
            <label>
              Year
              <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
                {YEARS.map((y) => <option key={y} value={y}>{y} mock paper</option>)}
              </select>
            </label>
            <label>
              <Search size={13} /> Search
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search in this paper" />
            </label>
          </div>
          <div className="pq-filter-toggles">
            <button className={`pq-toggle ${showKey ? 'active' : ''}`} onClick={() => setShowKey((v) => !v)} aria-pressed={showKey}>
              <Target size={13} /> {showKey ? 'Hide answer key' : 'Show answer key'}
            </button>
            <button className="pq-toggle" onClick={exportJSON}><FileJson size={13} /> Export JSON</button>
            <button className="pq-toggle" onClick={exportCSV}><Download size={13} /> Export CSV</button>
          </div>
          <div className="pq-match-line" role="status" aria-live="polite">
            {loading ? 'Loading…' : `${filteredPaper.length} of ${paper.length} questions in the ${year} paper`}
          </div>
        </section>

        {loading && <div className="practice-state">Loading {QBANK_TOTALS[subject]} questions to build the paper…</div>}
        {error && <div className="practice-state error">{error}</div>}

        {!loading && !error && (
          <ol className="pq-list">
            {filteredPaper.map((q, i) => {
              const given = attempted[q.id];
              const isMcq = q.type === 'mcq' || q.type === 'assertion';
              return (
                <li key={q.id} className="pq-card">
                  <div className="pq-card-head">
                    <span className="pq-num">Q{i + 1}</span>
                    <span className="pq-chip">{q.chapterTitle}</span>
                    <span className="pq-chip">{q.topic}</span>
                    <span className={`pq-kind ${q.type}`}>{q.type}</span>
                    <span className="pq-marks">{q.marks} marks</span>
                  </div>
                  {q.caseText && <p className="pq-case">{q.caseText}</p>}
                  <div className="pq-question">{q.question}</div>
                  {isMcq && q.options && (
                    <div className="pq-options" role="group" aria-label="Answer options">
                      {q.options.map((opt, idx) => {
                        const picked = given === idx;
                        const correct = showKey && idx === q.answerIndex;
                        let cls = 'cq-opt pq-opt';
                        if (picked) cls += ' picked-wrong';
                        if (correct) cls += ' right';
                        if (showKey && idx !== q.answerIndex) cls += ' dimmed';
                        return (
                          <button key={opt} className={cls} onClick={() => recordAttempt(q, idx)} disabled={showKey}>
                            <span className="cq-opt-key">{String.fromCharCode(65 + idx)}</span>
                            <span className="pq-opt-text">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                  {q.type === 'numerical' && (
                    <div className="pq-numeric">
                      <input type="text" inputMode="decimal" placeholder="Type your answer" value={given !== undefined ? String(given) : ''} onChange={(e) => { const v = Number(e.target.value); if (!Number.isNaN(v)) recordAttempt(q, v); }} aria-label="Numerical answer" />
                      {q.unit && <span className="pq-unit">{q.unit}</span>}
                    </div>
                  )}
                  {showKey && (
                    <div className="pq-feedback ok" role="status">
                      <strong>Answer: {q.options && q.answerIndex !== undefined ? `${String.fromCharCode(65 + q.answerIndex)}. ${q.answerText}` : q.answerText}{q.unit ? ` ${q.unit}` : ''}.</strong> {q.explanation}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        )}

        <section className="pq-notebook" aria-label="Official sources">
          <div className="pq-notebook-head">
            <div>
              <div className="section-kicker">Official Past Paper Sources</div>
              <h2 className="hub-card-title">Link to verified syllabus-aligned papers</h2>
              <p className="cq-sub">
                Use these official sources for real past papers. This site does not redistribute copyrighted PDFs.
              </p>
            </div>
          </div>
          <ul className="pq-mistake-list">
            <li><a href="https://www.cisce.org" target="_blank" rel="noreferrer">CISCE — ISC official syllabus and specimen papers</a></li>
            <li><a href="https://www.cbse.gov.in" target="_blank" rel="noreferrer">CBSE — official sample papers and marking schemes</a></li>
            <li><a href="https://ncert.nic.in" target="_blank" rel="noreferrer">NCERT — textbooks and exemplar problems</a></li>
          </ul>
        </section>

        <footer className="practice-footer">
          <button className="hub-cross-btn" onClick={goHome}><ArrowLeft size={14} /> Back to Home</button>
          <button className="hub-cross-btn" onClick={() => openHub(subject)}><BookOpen size={14} /> Open {meta.label} Chapter Hub</button>
        </footer>
      </div>
    </div>
  );
};
