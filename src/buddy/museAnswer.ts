import type { HubChapter } from '../data/hub';
import type { AILesson } from '../data/library';

export interface MuseAnswer {
  answer: string;
  term: string;
  detail: string[];
  matched: boolean;
}

/** Live lesson context sent with every Muse turn so answers fit the current moment. */
export interface MuseContext {
  subject: string;
  chapter?: string;
  /** Current part of the 5-part lesson: 1 Hook, 2 Law, 3 Derivation, 4 Worked example, 5 Lab & recap. */
  partIndex: number;
  activeTab: string;
  videoTimestamp: number;
  visibleEquations: string[];
  labVariables: string[];
  activeQuestionId?: string;
  recentMistakes: string[];
  userMasteryTags: string[];
}

export const PART_NAMES = [
  'Hook & Physical Intuition',
  'Core Law, Definition & Assumptions',
  'Step-by-Step Derivation / Mechanism',
  'ISC Worked Example & Exam Trap',
  'Lab Connection & Quick Recap',
] as const;

const contextDetail = (context?: MuseContext): string[] => {
  if (!context) return [];
  const part = PART_NAMES[Math.max(0, Math.min(4, context.partIndex - 1))];
  const lines = [`Context: ${context.subject}${context.chapter ? ` · ${context.chapter}` : ''} · Part ${context.partIndex}/5 (${part}) · ${context.activeTab} tab.`];
  if (context.visibleEquations.length) lines.push(`Equations on screen: ${context.visibleEquations.slice(0, 3).join(' | ')}.`);
  if (context.recentMistakes.length) lines.push(`Recent mistakes to watch: ${context.recentMistakes.slice(0, 3).join('; ')}.`);
  if (context.userMasteryTags.length) lines.push(`Strong topics: ${context.userMasteryTags.slice(0, 4).join(', ')}.`);
  return lines;
};

/** Minimal content source Muse can answer from: a chapter hub or a video lesson. */
export interface DoubtSource {
  title: string;
  notes: { heading: string; points: string[] }[];
  callouts: { title: string; lines: string[] }[];
  glossary: { term: string; meaning: string }[];
  examTraps: string[];
  viva: { q: string; a: string }[];
  formulas: { label: string; expr: string }[];
  points: string[];
}

export function sourceFromChapter(chapter: HubChapter): DoubtSource {
  return {
    title: chapter.title,
    notes: chapter.notes,
    callouts: chapter.callouts.map((c) => ({ title: c.title, lines: c.lines })),
    glossary: chapter.glossary,
    examTraps: chapter.examTraps,
    viva: chapter.lab.viva.map((v) => ({ q: v.q, a: v.a })),
    formulas: chapter.lab.formulas,
    points: chapter.video.points,
  };
}

const splitSentences = (text: string): string[] =>
  text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 8);

/** Build a doubt source from an AI Video Library lesson (sections, formulas, solved example, tips). */
export function sourceFromLesson(lesson: AILesson): DoubtSource {
  const notes: { heading: string; points: string[] }[] = [
    ...lesson.sections.map((s) => ({ heading: s.heading, points: splitSentences(s.body) })),
    ...lesson.deep.map((d) => ({ heading: d.title, points: d.paragraphs.flatMap(splitSentences) })),
  ];
  const callouts: { title: string; lines: string[] }[] = lesson.formulas.map((f) => ({
    title: f.label,
    lines: [f.expr, f.meaning].filter(Boolean),
  }));
  callouts.push({
    title: `Solved example: ${lesson.solved.question}`,
    lines: [...lesson.solved.steps, `Answer: ${lesson.solved.answer}`],
  });
  return {
    title: lesson.title,
    notes,
    callouts,
    glossary: [],
    examTraps: lesson.tips,
    viva: [{ q: lesson.solved.question, a: `${lesson.solved.steps.join(' ')} Answer: ${lesson.solved.answer}` }],
    formulas: lesson.formulas.map((f) => ({ label: f.label, expr: f.expr })),
    points: [lesson.hook, lesson.subtitle, ...lesson.tags],
  };
}

const STOP = new Set([
  'the', 'a', 'an', 'is', 'are', 'was', 'were', 'of', 'to', 'in', 'on', 'for', 'and', 'or', 'that', 'this', 'it', 'with',
  'what', 'why', 'how', 'when', 'where', 'which', 'please', 'muse', 'doubt', 'explain', 'again', 'wait', 'second', 'get',
  'did', 'not', 'dont', 'do', 'can', 'you', 'me', 'my', 'i', 'we', 'about', 'tell', 'give', 'from', 'at', 'by', 'be',
  'does', 'if', 'then', 'so', 'but', 'have', 'has', 'had', 'there', 'here', 'once', 'more', 'that', 'this', 'these',
]);

const tokens = (s: string): string[] =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s′-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP.has(w));

interface Candidate {
  text: string;
  source: string;
  term: string;
  keywords: string;
}

function candidates(src: DoubtSource): Candidate[] {
  const list: Candidate[] = [];
  src.notes.forEach((block) => {
    block.points.forEach((p) => list.push({ text: p, source: block.heading, term: block.heading, keywords: `${block.heading} ${p}` }));
  });
  src.callouts.forEach((c) => {
    c.lines.forEach((l) => list.push({ text: l, source: c.title, term: c.title, keywords: `${c.title} ${l}` }));
  });
  src.glossary.forEach((g) => list.push({ text: g.meaning, source: 'Glossary', term: g.term, keywords: `${g.term} ${g.meaning}` }));
  src.examTraps.forEach((t) => list.push({ text: t, source: 'Exam trap', term: 'Exam trap', keywords: t }));
  src.viva.forEach((v) => list.push({ text: `${v.q} ${v.a}`, source: 'Viva', term: 'Viva', keywords: `${v.q} ${v.a}` }));
  src.formulas.forEach((f) => list.push({ text: `${f.label}: ${f.expr}`, source: 'Formula', term: f.label, keywords: `${f.label} ${f.expr}` }));
  src.points.forEach((p) => list.push({ text: p, source: 'Recap point', term: p, keywords: p }));
  return list;
}

/**
 * Local retrieval over the open chapter or lesson's real notes, callouts, glossary, traps, viva and formulas.
 * No network call: Muse answers only from the material on screen.
 */
export function answerDoubt(source: DoubtSource, question: string, context?: MuseContext): MuseAnswer {
  const q = tokens(question);
  const lowerQ = question.toLowerCase();
  if (/(simpler|simplify)/.test(lowerQ)) {
    const first = source.notes[0]?.points?.[0] ?? source.points[0] ?? source.title;
    return { answer: `In one line: ${first} Try it with one small example before moving on.`, term: source.notes[0]?.heading ?? source.title, detail: contextDetail(context), matched: true };
  }
  if (/analogy/.test(lowerQ)) {
    const label = source.formulas[0]?.label ?? source.notes[0]?.heading ?? source.title;
    return { answer: `Analogy: think of ${label} like a balance scale — both sides must match for the result to hold. Relate it to the worked example on screen.`, term: label, detail: contextDetail(context), matched: true };
  }
  if (/(step by step|step-by-step)/.test(lowerQ)) {
    const steps = source.viva[0]?.a ?? source.notes[0]?.points?.slice(0, 3).join(' ') ?? source.title;
    return { answer: `Step by step: ${steps}`, term: source.notes[0]?.heading ?? source.title, detail: contextDetail(context), matched: true };
  }
  if (/quiz me/.test(lowerQ)) {
    const trap = source.examTraps[0] ?? source.viva[0]?.q ?? `What is ${source.formulas[0]?.label ?? source.title}?`;
    return { answer: `Quick quiz: ${trap} Answer from the notes, then check the answer key.`, term: trap, detail: contextDetail(context), matched: true };
  }
  if (context && /(which part|current part|where am i|part am i on)/.test(lowerQ)) {
    const part = PART_NAMES[Math.max(0, Math.min(4, context.partIndex - 1))];
    return {
      answer: `You are on part ${context.partIndex} of 5: ${part}. The ${context.activeTab} tab is open for ${source.title}.`,
      term: part,
      detail: contextDetail(context),
      matched: true,
    };
  }
  if (context && /(what next|what should i (do|revise|study)|revise what|practice what)/.test(lowerQ)) {
    const weak = context.recentMistakes.length
      ? `Revise these first: ${context.recentMistakes.slice(0, 3).join('; ')}.`
      : context.userMasteryTags.length
        ? `Your strong topics are ${context.userMasteryTags.slice(0, 4).join(', ')}. Try the separate Question Bank for this chapter.`
        : 'Open the Subject Lab for this chapter, then take the separate Quiz and the Question Bank practice set.';
    return {
      answer: `${weak} For this part, focus on: ${source.formulas[0]?.label ?? source.notes[0]?.heading ?? source.title}.`,
      term: source.formulas[0]?.label ?? source.title,
      detail: contextDetail(context),
      matched: true,
    };
  }
  const wantsHint = /(hint|clue|nudge|small help)/.test(lowerQ);
  if (!q.length) {
    return {
      answer: `Ask me a short question about ${source.title}. For example, name a term from the notes.`,
      term: source.notes[0]?.heading ?? source.title,
      detail: (source.glossary.length ? source.glossary.map((g) => g.term) : source.formulas.map((f) => f.label)).slice(0, 3),
      matched: false,
    };
  }
  const scored = candidates(source)
    .map((c) => {
      const kw = tokens(c.keywords);
      const set = new Set(kw);
      let score = 0;
      for (const w of q) {
        if (set.has(w)) score += 2;
        else if (kw.some((k) => k.startsWith(w) || w.startsWith(k))) score += 1;
      }
      const lower = c.keywords.toLowerCase();
      if (question.trim().length > 4 && lower.includes(question.trim().toLowerCase())) score += 4;
      return { c, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  if (!scored.length) {
    const topics = source.notes.map((n) => n.heading).slice(0, 2).join(' and ');
    const eq = context?.visibleEquations.length ? ` One equation on screen is ${context.visibleEquations[0]}.` : '';
    return {
      answer: `I could not match that to this lesson. It covers ${topics}. Ask about one of these topics or a formula on the board.${eq}`,
      term: source.notes[0]?.heading ?? source.title,
      detail: [
        ...(source.glossary.length ? source.glossary.map((g) => g.term) : source.formulas.map((f) => f.label)).slice(0, 4),
        ...contextDetail(context),
      ],
      matched: false,
    };
  }
  const best = scored[0].c;
  const second = scored.find((s) => s.c !== best);
  const clean = (t: string) => t.replace(/^Def:\s*/i, '').trim();
  if (wantsHint) {
    const sentence = clean(best.text).split(/(?<=[.!?])\s+/)[0] ?? clean(best.text);
    return {
      answer: `Micro-hint for ${best.term}: ${sentence} Now try to finish the idea yourself. Ask again for the full explanation.`,
      term: best.term,
      detail: [`Tier 1 help: micro-hint. Ask again for the full derivation or use Show Visual Highlight.`, ...contextDetail(context)],
      matched: true,
    };
  }
  const answer = `Your doubt is about ${best.term}. ${clean(best.text)}${second ? ` Also remember: ${clean(second.c.text)}` : ''}`;
  return {
    answer,
    term: best.term,
    detail: [
      `Source: ${best.source} · ${source.title}`,
      ...(second ? [`Related: ${second.c.source} — ${clean(second.c.text).slice(0, 180)}`] : []),
      ...contextDetail(context),
      'This answer comes from the open lesson material, not from the internet.',
    ],
    matched: true,
  };
}
