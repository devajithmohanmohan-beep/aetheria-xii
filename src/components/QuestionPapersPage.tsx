import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, Download, Eye, FileJson, FileText, Home, Search, Target, X } from 'lucide-react';
import type { SubjectId } from '../data/syllabus';
import type { PapersSubject } from '../lib/route';
import { HUB_SUBJECT_META } from '../data/hub';
import { goHome, openChapter, openHub, openPapers, openPractice } from '../lib/route';
import { downloadText } from '../lib/download';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;
import 'pdfjs-dist/web/pdf_viewer.css';
import { loadSubjectBank, shardsForSubject, QBANK_TOTALS } from '../qbank/loadBank';
import type { BankQuestion } from '../qbank/types';

const SUBJECTS: PapersSubject[] = ['chemistry', 'physics', 'biology', 'mathematics', 'english'];

const PAPER_META: Record<PapersSubject, { label: string; accent: string; soft: string }> = {
  chemistry: { label: 'Chemistry', accent: '#22d3ee', soft: 'rgba(34,211,238,0.12)' },
  physics: { label: 'Physics', accent: '#818cf8', soft: 'rgba(129,140,248,0.12)' },
  biology: { label: 'Biology', accent: '#34d399', soft: 'rgba(52,211,153,0.12)' },
  mathematics: { label: 'Mathematics', accent: '#fbbf24', soft: 'rgba(251,191,36,0.12)' },
  english: { label: 'English', accent: '#f472b6', soft: 'rgba(244,114,182,0.12)' },
};
const YEARS = [2026, 2025, 2024, 2023, 2022, 2021];

type OfficialPdf = { title: string; url: string };

const OFFICIAL_SPECIMEN: Record<PapersSubject, OfficialPdf[]> = {
  chemistry: [{ title: 'ISC Class 12 Chemistry Specimen Paper 2027 (Paper 1 Theory) + Answer Key', url: 'https://cisce.org/wp-content/uploads/2026/07/862A-CHEMISTRY-PAPER-1-THEORY-SQP-AK.pdf' }],
  physics: [{ title: 'ISC Class 12 Physics Specimen Paper 2027 (Paper 1 Theory) + Answer Key', url: 'https://cisce.org/wp-content/uploads/2026/08/861-PHYSICS-SQP-AK-1.pdf' }],
  biology: [{ title: 'ISC Class 12 Biology Specimen Paper 2027 (Paper 1 Theory) + Answer Key', url: 'https://cisce.org/wp-content/uploads/2026/08/863A-BIOLOGY-PAPER-1-SQP-AK.pdf' }],
  mathematics: [{ title: 'ISC Class 12 Mathematics Specimen Paper 2027 + Answer Key', url: 'https://cisce.org/wp-content/uploads/2026/08/860-MATHEMATICS-SQP-AK-1.pdf' }],
  english: [
    { title: 'ISC Class 12 Modern English Specimen Paper 2027 (Literature) + Answer Key', url: 'https://cisce.org/wp-content/uploads/2026/07/891-MODERN-ENGLISH-SQP-AK.pdf' },
    { title: 'ISC Class 12 Elective English Specimen Paper 2027 + Answer Key', url: 'https://cisce.org/wp-content/uploads/2026/07/850-ELECTIVE-ENGLISH-SQP-AK.pdf' },
  ],
};

const OFFICIAL_COMPETENCY: Record<PapersSubject, OfficialPdf[]> = {
  chemistry: [{ title: 'ISC Class 12 Chemistry Competency-Focused Practice Questions (Item Bank)', url: 'https://cisce.org/wp-content/uploads/2026/11/6.-ISC-Chemistry.pdf' }],
  physics: [{ title: 'ISC Class 12 Physics Competency-Focused Practice Questions (Item Bank)', url: 'https://cisce.org/wp-content/uploads/2026/11/5.-ISC-Physics.pdf' }],
  biology: [{ title: 'ISC Class 12 Biology Competency-Focused Practice Questions (Item Bank)', url: 'https://cisce.org/wp-content/uploads/2026/11/7.-ISC-Biology.pdf' }],
  mathematics: [{ title: 'ISC Class 12 Mathematics Competency-Focused Practice Questions (Item Bank)', url: 'https://cisce.org/wp-content/uploads/2026/11/8.-ISC-Mathematics.pdf' }],
  english: [{ title: 'ISC Class 12 English Language Competency-Focused Practice Questions (Item Bank)', url: 'https://cisce.org/wp-content/uploads/2026/11/1.-ISC-English-Language.pdf' }],
};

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

function buildPaper(bank: BankQuestion[], subject: string, year: number): BankQuestion[] {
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

function buildEnglishBank(): BankQuestion[] {
  const rows: { topic: string; q: string; opts: string[]; ans: number; expl: string; marks?: number }[] = [
    { topic: 'Grammar', q: 'Choose the correct form of the verb: She ___ to school every day.', opts: ['go', 'goes', 'gone', 'going'], ans: 1, expl: 'Third-person singular present tense takes -s.' },
    { topic: 'Grammar', q: 'Identify the part of speech of the underlined word: The dog barked *loudly*.', opts: ['Noun', 'Verb', 'Adverb', 'Adjective'], ans: 2, expl: '"Loudly" modifies the verb "barked", so it is an adverb.' },
    { topic: 'Grammar', q: 'Choose the correctly punctuated sentence.', opts: ['Its a fine day.', "It's a fine day.", 'Its a fine day!', 'It,s a fine day.'], ans: 1, expl: '"It\'s" is the contraction of "it is".' },
    { topic: 'Vocabulary', q: 'Choose the synonym of "meticulous".', opts: ['Careless', 'Careful', 'Quick', 'Lazy'], ans: 1, expl: 'Meticulous means showing great attention to detail.' },
    { topic: 'Vocabulary', q: 'Choose the antonym of "benevolent".', opts: ['Kind', 'Generous', 'Malevolent', 'Friendly'], ans: 2, expl: 'Benevolent (kind) vs malevolent (evil).' },
    { topic: 'Comprehension', q: 'In a passage, the author argues that reading improves empathy. What is the main idea?', opts: ['Reading is boring', 'Reading builds empathy', 'Empathy is rare', 'Books are expensive'], ans: 1, expl: 'The main idea is the central claim of the passage.' },
    { topic: 'Composition', q: 'A formal letter should begin with:', opts: ['Hey friend,', 'Dear Sir/Madam,', 'Hi there,', 'Yo,'], ans: 1, expl: 'Formal letters use a respectful salutation.' },
    { topic: 'Grammar', q: 'Which sentence is in the passive voice?', opts: ['The cat chased the mouse.', 'The mouse was chased by the cat.', 'The cat is chasing.', 'Chase the mouse!'], ans: 1, expl: 'Passive voice: object becomes subject with "was/were + past participle".' },
    { topic: 'Grammar', q: 'Choose the correct plural of "child".', opts: ['Childs', 'Children', 'Childes', 'Childrens'], ans: 1, expl: 'Irregular plural: child → children.' },
    { topic: 'Grammar', q: 'Fill in the blank: Neither of the boys ___ present.', opts: ['were', 'are', 'was', 'have been'], ans: 2, expl: '"Neither" is singular, so use "was".' },
    { topic: 'Literature', q: 'A sonnet traditionally has how many lines?', opts: ['12', '14', '16', '18'], ans: 1, expl: 'A sonnet has 14 lines.' },
    { topic: 'Literature', q: 'The term "protagonist" refers to:', opts: ['The villain', 'The main character', 'The narrator', 'The setting'], ans: 1, expl: 'Protagonist is the central character.' },
    { topic: 'Vocabulary', q: 'Choose the word closest in meaning to "ephemeral".', opts: ['Permanent', 'Short-lived', 'Heavy', 'Bright'], ans: 1, expl: 'Ephemeral means lasting for a very short time.' },
    { topic: 'Grammar', q: 'Identify the clause: "Although it rained, we played."', opts: ['Main clause only', 'Dependent clause + main clause', 'Two main clauses', 'No clause'], ans: 1, expl: '"Although it rained" is dependent; "we played" is main.' },
    { topic: 'Composition', q: 'The body of an essay should:', opts: ['Introduce the topic', 'Present arguments and evidence', 'Restate the thesis only', 'List references only'], ans: 1, expl: 'Body paragraphs develop arguments with evidence.' },
    { topic: 'Grammar', q: 'Choose the correct article: ___ honest man.', opts: ['A', 'An', 'The', 'No article'], ans: 1, expl: '"Honest" starts with a vowel sound, so use "an".' },
    { topic: 'Grammar', q: 'Which is a complex sentence?', opts: ['I came and I saw.', 'I came; I saw.', 'Although I was tired, I finished.', 'Run fast!'], ans: 2, expl: 'Complex sentence has an independent + dependent clause.' },
    { topic: 'Vocabulary', q: 'The idiom "bite the bullet" means:', opts: ['Eat quickly', 'Endure a painful situation', 'Shoot someone', 'Waste money'], ans: 1, expl: 'To endure something difficult.' },
    { topic: 'Literature', q: 'A metaphor is:', opts: ['A direct comparison using "like"', 'A direct comparison without "like" or "as"', 'An exaggeration', 'A sound device'], ans: 1, expl: 'Metaphor compares without like/as.' },
    { topic: 'Grammar', q: 'Choose the correct tense: By next year, she ___ graduated.', opts: ['will', 'will have', 'has', 'had'], ans: 1, expl: 'Future perfect: will have + past participle.' },
  ];
  return rows.map((r, i) => ({
    id: `eng-${i + 1}`,
    subject: 'english',
    chapterId: 'eng-1',
    chapterTitle: 'English Core',
    topic: r.topic,
    type: 'mcq' as const,
    tier: 'board' as const,
    pyq: false,
    marks: r.marks ?? 1,
    question: r.q,
    options: r.opts,
    answerIndex: r.ans,
    answerText: r.opts[r.ans],
    explanation: r.expl,
  }));
}

const csvCell = (v: string): string => `\"${v.replace(/\"/g, '\"\"')}\"`;

export const QuestionPapersPage: React.FC<{ subject: PapersSubject }> = ({ subject }) => {
  const meta = PAPER_META[subject] ?? PAPER_META.chemistry;
  const chapters = useMemo(() => (subject === 'english' ? [] : shardsForSubject(subject as SubjectId)), [subject]);
  const [bank, setBank] = useState<BankQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [year, setYear] = useState(YEARS[0]);
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<string>('all');
  const [showKey, setShowKey] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [attempted, setAttempted] = useState<Record<string, string>>({});
  const [bookmarks, setBookmarks] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(`aetheria_papers_bookmarks_v1_${subject}`);
      return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
    } catch {
      return new Set();
    }
  });
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [pdfView, setPdfView] = useState<{ title: string; url: string } | null>(null);
  const [pdfDoc, setPdfDoc] = useState<any>(null);
  const [pdfPage, setPdfPage] = useState(1);
  const [pdfPages, setPdfPages] = useState(0);
  const [pdfError, setPdfError] = useState('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textLayerRef = useRef<HTMLDivElement | null>(null);
  const textLayerInstanceRef = useRef<any>(null);
  const [pdfPageInput, setPdfPageInput] = useState('1');
  const [pdfSearch, setPdfSearch] = useState('');
  const [pdfSearchPages, setPdfSearchPages] = useState<number[]>([]);
  const [pdfSearchIndex, setPdfSearchIndex] = useState(0);
  const [pdfSearching, setPdfSearching] = useState(false);

  useEffect(() => {
    if (!pdfView) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPdfView(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pdfView]);

  useEffect(() => {
    if (!pdfView) {
      setPdfDoc(null);
      setPdfPages(0);
      setPdfPage(1);
      setPdfPageInput('1');
      setPdfSearch('');
      setPdfSearchPages([]);
      setPdfSearchIndex(0);
      setPdfError('');
      return;
    }
    let cancelled = false;
    setPdfDoc(null);
    setPdfPages(0);
    setPdfPage(1);
    setPdfPageInput('1');
    setPdfSearch('');
    setPdfSearchPages([]);
    setPdfSearchIndex(0);
    setPdfError('');
    const proxyUrl = `/pdf-proxy?url=${encodeURIComponent(pdfView.url)}`;
    pdfjsLib.getDocument({ url: proxyUrl }).promise
      .then((doc: any) => {
        if (cancelled) return;
        setPdfDoc(doc);
        setPdfPages(doc.numPages);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setPdfError(err instanceof Error ? err.message : 'Failed to load PDF');
      });
    return () => { cancelled = true; };
  }, [pdfView]);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current || !textLayerRef.current) return;
    let cancelled = false;
    const textLayerDiv = textLayerRef.current;
    pdfDoc.getPage(pdfPage).then(async (page: any) => {
      if (cancelled || !canvasRef.current || !textLayerRef.current) return;
      const viewport = page.getViewport({ scale: 1.25 });
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      try {
        await page.render({ canvasContext: ctx, viewport }).promise;
      } catch {
        return;
      }
      if (cancelled || !textLayerRef.current) return;
      textLayerDiv.innerHTML = '';
      try {
        textLayerInstanceRef.current?.cancel?.();
      } catch {
        // ignore
      }
      const textContent = await page.getTextContent();
      if (cancelled || !textLayerRef.current) return;
      const tl = new pdfjsLib.TextLayer({ textContentSource: textContent, container: textLayerDiv, viewport });
      textLayerInstanceRef.current = tl;
      await tl.render();
      if (cancelled) return;
      const q = pdfSearch.trim().toLowerCase();
      if (q.length >= 2) {
        textLayerDiv.querySelectorAll('span').forEach((span) => {
          if (span.textContent?.toLowerCase().includes(q)) span.classList.add('pq-pdf-match');
        });
      }
    }).catch(() => {});
    return () => {
      cancelled = true;
      try { textLayerInstanceRef.current?.cancel?.(); } catch { /* ignore */ }
    };
  }, [pdfDoc, pdfPage, pdfSearch]);

  useEffect(() => {
    setPdfPageInput(String(pdfPage));
  }, [pdfPage]);

  useEffect(() => {
    if (!pdfDoc) return;
    const q = pdfSearch.trim();
    if (q.length < 2) {
      setPdfSearchPages([]);
      setPdfSearchIndex(0);
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      setPdfSearching(true);
      const lower = q.toLowerCase();
      const pages: number[] = [];
      for (let i = 1; i <= pdfDoc.numPages; i++) {
        if (cancelled) return;
        const page = await pdfDoc.getPage(i);
        const tc = await page.getTextContent();
        const text = (tc.items || []).map((it: any) => it.str || '').join(' ');
        if (text.toLowerCase().includes(lower)) pages.push(i);
      }
      if (cancelled) return;
      setPdfSearchPages(pages);
      setPdfSearchIndex(0);
      if (pages.length) setPdfPage(pages[0]);
      setPdfSearching(false);
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [pdfDoc, pdfSearch]);

  const goToPdfPage = (value: number) => {
    if (!pdfPages) return;
    const next = Math.max(1, Math.min(pdfPages, Number.isFinite(value) ? value : pdfPage));
    setPdfPage(next);
    setPdfPageInput(String(next));
  };

  const goPrevMatch = () => {
    if (!pdfSearchPages.length) return;
    const nextIndex = (pdfSearchIndex - 1 + pdfSearchPages.length) % pdfSearchPages.length;
    setPdfSearchIndex(nextIndex);
    setPdfPage(pdfSearchPages[nextIndex]);
  };

  const goNextMatch = () => {
    if (!pdfSearchPages.length) return;
    const nextIndex = (pdfSearchIndex + 1) % pdfSearchPages.length;
    setPdfSearchIndex(nextIndex);
    setPdfPage(pdfSearchPages[nextIndex]);
  };

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError('');
    setBank([]);
    if (subject === 'english') {
      setBank(buildEnglishBank());
      setLoading(false);
      return () => { alive = false; };
    }
    loadSubjectBank(subject as SubjectId)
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
    return paper.filter((p) => {
      if (difficulty !== 'all' && p.tier !== difficulty) return false;
      if (!q) return true;
      return p.question.toLowerCase().includes(q) || p.topic.toLowerCase().includes(q) || p.chapterTitle.toLowerCase().includes(q);
    });
  }, [paper, query, difficulty]);

  const storageKey = `aetheria_papers_v1_${subject}_${year}`;
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setAttempted(JSON.parse(raw) as Record<string, string>);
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

  useEffect(() => {
    try {
      localStorage.setItem(`aetheria_papers_bookmarks_v1_${subject}`, JSON.stringify([...bookmarks]));
    } catch {
      // ignore
    }
  }, [bookmarks, subject]);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const recordAttempt = (q: BankQuestion, value: string | number) => {
    setAttempted((prev) => ({ ...prev, [q.id]: String(value) }));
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
          <button className="hub-top-action" onClick={() => openHub(subject as SubjectId)}><BookOpen size={14} /> {meta.label} Hub</button>
          <button className="hub-top-action" onClick={() => openPractice(subject as SubjectId)}>Practice Bank</button>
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
                {PAPER_META[s].label}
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
              Difficulty
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="all">All tiers</option>
                <option value="foundation">Foundation</option>
                <option value="board">Board</option>
                <option value="application">Application</option>
                <option value="assertion">Assertion</option>
                <option value="hots">HOTS</option>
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
            <button className={`pq-toggle ${showSteps ? 'active' : ''}`} onClick={() => setShowSteps((v) => !v)} aria-pressed={showSteps}>
              <BookOpen size={13} /> {showSteps ? 'Hide steps' : 'Show steps'}
            </button>
            <button className="pq-toggle" onClick={() => window.print()}>
              <FileText size={13} /> Print
            </button>
            <button className="pq-toggle" onClick={exportJSON}><FileJson size={13} /> Export JSON</button>
            <button className="pq-toggle" onClick={exportCSV}><Download size={13} /> Export CSV</button>
          </div>
          <div className="pq-match-line" role="status" aria-live="polite">
            {loading ? 'Loading…' : `${filteredPaper.length} of ${paper.length} questions in the ${year} paper`}
          </div>
        </section>

        {loading && <div className="practice-state">Loading {QBANK_TOTALS[subject as SubjectId] ?? 20} questions to build the paper…</div>}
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
                    <button className={`pq-bookmark ${bookmarks.has(q.id) ? 'active' : ''}`} onClick={() => toggleBookmark(q.id)} aria-pressed={bookmarks.has(q.id)} title="Bookmark">
                      {bookmarks.has(q.id) ? '★' : '☆'}
                    </button>
                  </div>
                  {q.caseText && <p className="pq-case">{q.caseText}</p>}
                  <div className="pq-question">{q.question}</div>
                  {isMcq && q.options && (
                    <div className="pq-options" role="group" aria-label="Answer options">
                      {q.options.map((opt, idx) => {
                        const picked = given === String(idx);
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
                      <input
                        type="text"
                        inputMode="decimal"
                        placeholder="Type your answer"
                        value={attempted[q.id] ?? ''}
                        onChange={(e) => recordAttempt(q, e.target.value)}
                        aria-label="Numerical answer"
                      />
                      {q.unit && <span className="pq-unit">{q.unit}</span>}
                      {showKey && (() => {
                        const got = Number(attempted[q.id]);
                        const want = Number(q.answerText);
                        const tol = q.tolerance ?? 0.01;
                        const ok = !Number.isNaN(got) && Math.abs(got - want) <= tol;
                        return (
                          <span className={`pq-numeric-verdict ${ok ? 'ok' : 'bad'}`}>
                            {ok ? 'Correct' : `Expected ${q.answerText}${q.unit ? ' ' + q.unit : ''}`}
                          </span>
                        );
                      })()}
                    </div>
                  )}
                  {showSteps && (
                    <div className="pq-feedback" role="note">
                      <strong>Step-by-step:</strong> {q.explanation}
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

        <section className="pq-official" aria-label="Official ISC papers">
          <div className="pq-notebook-head">
            <div>
              <div className="section-kicker">Official ISC Papers</div>
              <h2 className="hub-card-title">Specimen papers and competency item banks</h2>
              <p className="cq-sub">
                Official CISCE PDFs. View them inside this page or download. This site links to cisce.org and does not redistribute copyrighted PDFs.
              </p>
            </div>
          </div>

          <div className="pq-official-group">
            <h3 className="pq-official-group-title">Specimen question paper (ISC 2027)</h3>
            <div className="pq-official-cards">
              {OFFICIAL_SPECIMEN[subject].map((item) => (
                <article key={item.url} className="pq-official-card">
                  <div className="pq-official-title">{item.title}</div>
                  <div className="pq-official-actions">
                    <button className="pq-toggle" onClick={() => setPdfView(item)}>
                      <Eye size={13} /> View PDF
                    </button>
                    <a className="pq-toggle" href={item.url} target="_blank" rel="noreferrer" download>
                      <Download size={13} /> Download
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="pq-official-group">
            <h3 className="pq-official-group-title">Competency-focused practice questions (item bank)</h3>
            <div className="pq-official-cards">
              {OFFICIAL_COMPETENCY[subject].map((item) => (
                <article key={item.url} className="pq-official-card">
                  <div className="pq-official-title">{item.title}</div>
                  <div className="pq-official-actions">
                    <button className="pq-toggle" onClick={() => setPdfView(item)}>
                      <Eye size={13} /> View PDF
                    </button>
                    <a className="pq-toggle" href={item.url} target="_blank" rel="noreferrer" download>
                      <Download size={13} /> Download
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <ul className="pq-mistake-list">
            <li><a href="https://www.cisce.org/specimen-question-papers-isc-class-xii-2027/" target="_blank" rel="noreferrer">CISCE — all ISC Class 12 specimen papers (2027)</a></li>
            <li><a href="https://www.cisce.org/isc-item-banks/" target="_blank" rel="noreferrer">CISCE — all ISC competency-focused practice questions (item banks)</a></li>
            <li><a href="https://www.cisce.org" target="_blank" rel="noreferrer">CISCE — official syllabus and past papers</a></li>
          </ul>
        </section>

        <footer className="practice-footer">
          <button className="hub-cross-btn" onClick={goHome}><ArrowLeft size={14} /> Back to Home</button>
          <button className="hub-cross-btn" onClick={() => openHub(subject as SubjectId)}><BookOpen size={14} /> Open {meta.label} Chapter Hub</button>
        </footer>
      </div>

      {pdfView && (
        <div className="pq-pdf-modal" role="dialog" aria-modal="true" aria-label={pdfView.title}>
          <button className="pq-pdf-backdrop" onClick={() => setPdfView(null)} aria-label="Close PDF viewer" />
          <div className="pq-pdf-panel">
            <div className="pq-pdf-head">
              <h3>{pdfView.title}</h3>
              <div className="pq-pdf-actions">
                <a href={pdfView.url} target="_blank" rel="noreferrer">Open in new tab</a>
                <a href={pdfView.url} download>Download</a>
                <button onClick={() => setPdfView(null)} aria-label="Close PDF viewer"><X size={16} /></button>
              </div>
            </div>
            <div className="pq-pdf-viewer">
              {pdfError && <p className="pq-pdf-status">Could not load PDF: {pdfError}</p>}
              {!pdfDoc && !pdfError && <p className="pq-pdf-status">Loading PDF...</p>}
              <div className="pq-pdf-toolbar">
                <div className="pq-pdf-pagejump">
                  <button onClick={() => setPdfPage((p) => Math.max(1, p - 1))} disabled={pdfPage <= 1}>Prev</button>
                  <input
                    type="number"
                    min={1}
                    max={pdfPages || 1}
                    value={pdfPageInput}
                    onChange={(e) => setPdfPageInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') goToPdfPage(Number(pdfPageInput)); }}
                    onBlur={() => goToPdfPage(Number(pdfPageInput))}
                    aria-label="Page number"
                  />
                  <span>of {pdfPages}</span>
                  <button onClick={() => setPdfPage((p) => Math.min(pdfPages, p + 1))} disabled={pdfPage >= pdfPages}>Next</button>
                </div>
                <div className="pq-pdf-search">
                  <Search size={14} />
                  <input
                    type="search"
                    placeholder="Search in PDF"
                    value={pdfSearch}
                    onChange={(e) => setPdfSearch(e.target.value)}
                    aria-label="Search in PDF"
                  />
                  {pdfSearching && <span className="pq-pdf-search-status">Searching…</span>}
                  {!pdfSearching && pdfSearch.trim().length >= 2 && (
                    <span className="pq-pdf-search-status">
                      {pdfSearchPages.length ? `${pdfSearchIndex + 1}/${pdfSearchPages.length} matches` : 'No matches'}
                    </span>
                  )}
                  <button onClick={goPrevMatch} disabled={!pdfSearchPages.length}>Prev match</button>
                  <button onClick={goNextMatch} disabled={!pdfSearchPages.length}>Next match</button>
                </div>
              </div>
              <div className="pq-pdf-page">
                <canvas ref={canvasRef} className="pq-pdf-canvas" />
                <div ref={textLayerRef} className="pq-pdf-textlayer textLayer" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
