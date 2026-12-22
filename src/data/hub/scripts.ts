import { SUBJECTS } from '../syllabus';
import { HUB_SUBJECT_META, type HubChapter } from './index';

/** One voice and one delivery style for every chapter video. */
export const VOICE_DIRECTION = {
  id: 'SOFT_FEMALE',
  label: 'Soft female voice',
  engine: 'Microsoft Edge neural TTS (edge-tts)',
  voice: 'en-IN-NeerjaNeural',
  rate: '-6%',
  pitch: '-2Hz',
  pacing: 'About 135–145 words per minute, warm and unhurried. Short sentence groups with a calm breath between them.',
  delivery: [
    'Softer, natural female voice across the whole runtime of every chapter video. No voice change between segments.',
    'Calm articulation. Pronounce scientific terms, equations and biological names clearly and slowly.',
    'Keep the tone encouraging and relaxed. No hype, no dramatic advertising style.',
    'Pause briefly (1.5 s) before revealing a quiz answer, and (2.5 s) before a numerical answer.',
    'Avoid harsh sibilance: keep the rate slightly slow and the pitch slightly low.',
  ],
};

export type SegmentKind = 'intro' | 'concept' | 'lab' | 'quiz' | 'recap';

export interface ScriptSegment {
  index: number;
  kind: SegmentKind;
  title: string;
  /** Always [VOICE: SOFT_FEMALE] for this series. */
  voiceTag: string;
  /** Buddy's role for this segment, for example INTRO / HOOK. */
  buddyRole: string;
  /** Full tag written into the script header, for example [BUDDY_CUE: CONCEPT / DERIVATION]. */
  buddyCueTag: string;
  /** Short line Buddy shows on screen during this segment. */
  buddyText: string;
  /** Visual direction for the editor or animator. */
  visual: string;
  /** Narration text. [PAUSE 1.5s] marks a pause in the voice track. */
  script: string;
  /** Estimated narration length in seconds. */
  estSeconds: number;
}

export interface ChapterScript {
  chapterId: string;
  title: string;
  subject: string;
  unitLabel: string;
  voice: string;
  voiceTag: string;
  segments: ScriptSegment[];
  totalSeconds: number;
  wordCount: number;
}

export const VOICE_TAG = '[VOICE: SOFT_FEMALE]';

const words = (text: string): number => text.replace(/\[PAUSE[^\]]*\]/g, ' ').trim().split(/\s+/).filter(Boolean).length;

/** Warm pace with pauses: about 2.25 words per second, plus explicit pause time. */
export const estimateSeconds = (text: string): number => {
  const pause = [...text.matchAll(/\[PAUSE (\d+(?:\.\d+)?)s\]/g)].reduce((s, m) => s + parseFloat(m[1]), 0);
  return Math.round(words(text) / 2.25 + pause);
};

const trim = (text: string, max = 190): string => (text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`);

const firstBuddyHint = (chapter: HubChapter): string => {
  const order = ['derivation', 'diagram', 'equation', 'term', 'iupac', 'unit', 'note', 'mechanism', 'trap'];
  for (const kind of order) {
    const c = chapter.callouts.find((x) => x.kind === kind);
    if (c) return trim(`${c.title}: ${c.lines[0].replace(/^Def:\s*/, '')}`);
  }
  return trim(chapter.examTraps[0]);
};

const unitWeight = (chapter: HubChapter): string => {
  const subject = SUBJECTS.find((s) => s.id === chapter.subject);
  const unit = subject?.units.find((u) => u.id === chapter.id);
  return unit ? `${unit.weightLabel}` : 'important ISC marks';
};

export function buildChapterScript(chapter: HubChapter): ChapterScript {
  const subject = SUBJECTS.find((s) => s.id === chapter.subject);
  const subjectName = subject?.name ?? HUB_SUBJECT_META[chapter.subject].label;
  const segments: ScriptSegment[] = [];

  const push = (
    kind: SegmentKind,
    title: string,
    buddyRole: string,
    buddyText: string,
    visual: string,
    script: string
  ) => {
    const index = segments.length + 1;
    segments.push({
      index,
      kind,
      title,
      voiceTag: VOICE_TAG,
      buddyRole,
      buddyCueTag: `[BUDDY_CUE: ${buddyRole} — ${buddyText}]`,
      buddyText,
      visual,
      script: script.replace(/\s+/g, ' ').trim(),
      estSeconds: estimateSeconds(script),
    });
  };

  // 1. Intro / Hook
  const introBuddy = `This chapter is Unit ${String(chapter.order).padStart(2, '0')} of ISC ${subjectName} and carries ${unitWeight(chapter)}. Notes, lab, quiz and this script are linked below.`;
  push(
    'intro',
    'Intro & Hook',
    'INTRO / HOOK',
    introBuddy,
    'Aria waves beside the chapter title card. Accent ring glows in the subject colour. Show the ISC unit number and marks chip.',
    `Welcome to this AETHERIA lesson on ${chapter.title}. ${chapter.tagline} ${chapter.video.hook} This chapter is Unit ${chapter.order} of ISC Class XII ${subjectName} and carries ${unitWeight(chapter)}. In this lesson, we will build the core concepts, walk through the ${chapter.lab.title.replace(/^Virtual lab:\s*/i, '')} experiment, and finish with a short quiz. Keep a pen and paper ready. Let us begin calmly.`
  );

  // 2. Concept segments (one per notes block)
  chapter.notes.forEach((block, i) => {
    const lead = i === 0 ? 'First, ' : i === chapter.notes.length - 1 ? 'Finally, ' : 'Next, ';
    const script = `${lead}${block.heading.replace(/\.$/, '')}. ${block.points.join(' ')}`;
    const term = chapter.glossary[i % chapter.glossary.length];
    const buddy = trim(
      `Key terms: ${term.term} — ${term.meaning} ${i === 0 ? firstBuddyHint(chapter) : ''}`.trim()
    );
    push(
      'concept',
      block.heading,
      'CONCEPT & DERIVATION',
      buddy,
      `Formula board shows the key line for "${block.heading}". Buddy points to the term chip at the side. Do not cover the equation.`,
      script
    );
  });

  // 3. Subject Lab
  const lab = chapter.lab;
  const safeBuddy = trim(`Safety: ${lab.safety[0]} Expected: ${lab.observations[0].label} → ${lab.observations[0].expected}. Viva: ${lab.viva[0].q}`);
  push(
    'lab',
    lab.title,
    'SUBJECT LAB',
    safeBuddy,
    'Virtual lab bench view with the apparatus. Safety strip at the top of the screen. Buddy highlights the first expected observation and the viva question.',
    `Now, let us step into the virtual lab. ${lab.title}. Our objective is simple. ${lab.objective} You will need ${lab.apparatus.join('; ')}. Follow these steps. ${lab.procedure.map((s, i) => `Step ${i + 1}. ${s}`).join(' ')} Now look at the expected observations. ${lab.observations.map((o) => `${o.label}: ${o.expected}.`).join(' ')} The key formulas are ${lab.formulas.map((f) => `${f.label}: ${f.expr}.`).join(' ')} Watch for these error sources. ${lab.errorSources.join('. ')}. Safety first. ${lab.safety.join(' ')} Before you move on, answer this viva question. ${lab.viva.map((v) => `${v.q} ${v.a}`).join(' ')}`
  );

  // 4. Separate Quiz segment
  const mcqText = chapter.quiz.mcqs
    .map((q, i) => {
      const options = q.options.map((o, j) => `${String.fromCharCode(65 + j)}. ${o}`).join('. ');
      return `Question ${i + 1}. ${q.question} ${options}. [PAUSE 1.5s] The correct answer is option ${String.fromCharCode(65 + q.answer)}: ${q.options[q.answer]}. ${q.explanation}`;
    })
    .join(' ');
  const drillText = chapter.quiz.drills
    .map((d, i) => `Practice question ${i + 1}. ${d.question} [PAUSE 2.5s] Answer: ${d.answer}.${d.working ? ` ${d.working}` : ''}`)
    .join(' ');
  const weakTopics = [...new Set([...chapter.quiz.mcqs.map((q) => q.topic), ...chapter.quiz.drills.map((d) => d.topic)])];
  const quizBuddy = trim(
    `Try the quiz once without notes. If you miss one, Buddy gives a gentle hint. Weak topics to retry: ${weakTopics.join(', ')}. Target: 80% accuracy.`
  );
  push(
    'quiz',
    'Separate Quiz — MCQ and Drills',
    'QUIZ',
    quizBuddy,
    'Quiz card with one question at a time. A soft countdown ring marks each pause. Buddy shows a short hint on a wrong answer and the accuracy summary at the end.',
    `It is quiz time. I will read each question, then pause, so you can think of your answer before I reveal it. ${mcqText} Now for the short answer and numerical drills. ${drillText} Count your score. If you scored below eighty percent, use the Retry Weak Topics filter on the chapter page and revise the matching notes.`
  );

  // 5. Recap and close
  push(
    'recap',
    'Recap & Exam Tips',
    'RECAP',
    `Revise: ${chapter.video.points.join(', ')}. Exam traps to avoid: ${chapter.examTraps[0]} Download the notes and this script below.`,
    'Formula board shows the three key formulas. Buddy gives a small nod. End card lists the download buttons and the Retry Weak Topics button.',
    `Before you go, here is the quick recap. ${chapter.video.points.join('. ')}. Keep these exam traps in mind. ${chapter.examTraps.join(' ')} You can download the notes, the lab sheet and this full script from the chapter page. Rewatch any segment from the guide, then try the practice quiz once more. Study calmly, and good luck.`
  );

  const totalSeconds = segments.reduce((sum, s) => sum + s.estSeconds, 0);
  const wordCount = segments.reduce((sum, s) => sum + words(s.script), 0);

  return {
    chapterId: chapter.id,
    title: chapter.title,
    subject: subjectName,
    unitLabel: `Unit ${String(chapter.order).padStart(2, '0')} · ISC Class XII ${subjectName}`,
    voice: `${VOICE_DIRECTION.voice}, rate ${VOICE_DIRECTION.rate}, pitch ${VOICE_DIRECTION.pitch}`,
    voiceTag: VOICE_TAG,
    segments,
    totalSeconds,
    wordCount,
  };
}

export const formatDuration = (seconds: number): string => {
  const s = Math.max(0, Math.round(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
};

/* ------------------------------------------------------------------ */
/* Downloadable study assets (Markdown)                                */
/* ------------------------------------------------------------------ */

export function notesToMarkdown(chapter: HubChapter): string {
  const subject = SUBJECTS.find((s) => s.id === chapter.subject);
  const unit = subject?.units.find((u) => u.id === chapter.id);
  const lines: string[] = [];
  lines.push(`# ${chapter.title}`);
  lines.push('');
  lines.push(`**AETHERIA XII · ISC Class XII ${HUB_SUBJECT_META[chapter.subject].label} · Unit ${String(chapter.order).padStart(2, '0')} · ${chapter.branch}**`);
  if (unit) lines.push(`**Weightage:** ${unit.weightLabel} · **Tier:** ${unit.tier}`);
  lines.push('');
  lines.push(`> ${chapter.tagline}`);
  lines.push('');
  lines.push('## Core Concept Notes');
  chapter.notes.forEach((block, i) => {
    lines.push('');
    lines.push(`### ${i + 1}. ${block.heading}`);
    block.points.forEach((p) => lines.push(`- ${p}`));
  });
  lines.push('');
  lines.push('## Key Callouts');
  chapter.callouts.forEach((c) => {
    lines.push('');
    lines.push(`### ${c.title} (${c.kind})`);
    c.lines.forEach((l) => lines.push(`- ${l}`));
  });
  lines.push('');
  lines.push('## Glossary');
  chapter.glossary.forEach((g) => lines.push(`- **${g.term}:** ${g.meaning}`));
  lines.push('');
  lines.push('## Exam Traps');
  chapter.examTraps.forEach((t) => lines.push(`- ${t}`));
  lines.push('');
  lines.push(`_Generated from the AETHERIA XII ${chapter.subject} chapter hub._`);
  return lines.join('\n');
}

export function labToMarkdown(chapter: HubChapter): string {
  const lab = chapter.lab;
  const lines: string[] = [];
  lines.push(`# Subject Lab — ${lab.title}`);
  lines.push('');
  lines.push(`**Chapter:** ${chapter.title} · Unit ${String(chapter.order).padStart(2, '0')} · ${chapter.branch}`);
  lines.push('');
  lines.push(`**Objective:** ${lab.objective}`);
  lines.push('');
  lines.push('## Apparatus / Reagents / Parameters');
  lab.apparatus.forEach((a) => lines.push(`- ${a}`));
  lines.push('');
  lines.push('## Procedure');
  lab.procedure.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
  lines.push('');
  lines.push('## Expected Observations');
  lines.push('');
  lines.push('| What you observe | Expected result |');
  lines.push('| --- | --- |');
  lab.observations.forEach((o) => lines.push(`| ${o.label} | ${o.expected} |`));
  lines.push('');
  lines.push('## Formulas');
  lab.formulas.forEach((f) => lines.push(`- **${f.label}:** \`${f.expr}\``));
  lines.push('');
  lines.push('## Error Sources');
  lab.errorSources.forEach((e) => lines.push(`- ${e}`));
  lines.push('');
  lines.push('## Lab Safety');
  lab.safety.forEach((s) => lines.push(`- ${s}`));
  lines.push('');
  lines.push('## Viva Questions');
  lab.viva.forEach((v, i) => {
    lines.push('');
    lines.push(`${i + 1}. **Q:** ${v.q}`);
    lines.push(`   **A:** ${v.a}`);
  });
  return lines.join('\n');
}

export function quizToMarkdown(chapter: HubChapter): string {
  const lines: string[] = [];
  lines.push(`# Practice Quiz with Answer Key — ${chapter.title}`);
  lines.push('');
  lines.push(`**Unit ${String(chapter.order).padStart(2, '0')} · ${HUB_SUBJECT_META[chapter.subject].label} · ${chapter.branch}**`);
  lines.push('');
  lines.push('## Section A — Multiple Choice (1 mark each)');
  chapter.quiz.mcqs.forEach((q, i) => {
    lines.push('');
    lines.push(`**Q${i + 1}. (${q.topic})** ${q.question}`);
    q.options.forEach((o, j) => lines.push(`- ${String.fromCharCode(65 + j)}. ${o}`));
    lines.push('');
    lines.push(`**Answer:** ${String.fromCharCode(65 + q.answer)} — ${q.options[q.answer]}`);
    lines.push(`**Explanation:** ${q.explanation}`);
  });
  lines.push('');
  lines.push('## Section B — Short Answer and Numerical Drills');
  chapter.quiz.drills.forEach((d, i) => {
    lines.push('');
    lines.push(`**D${i + 1}. (${d.topic}, ${d.kind})** ${d.question}`);
    lines.push('');
    lines.push(`**Answer:** ${d.answer}`);
    if (d.working) lines.push(`**Working:** ${d.working}`);
  });
  lines.push('');
  lines.push(`**Total questions:** ${chapter.quiz.mcqs.length + chapter.quiz.drills.length}`);
  return lines.join('\n');
}

export function scriptToMarkdown(chapter: HubChapter, script = buildChapterScript(chapter)): string {
  const lines: string[] = [];
  lines.push(`# Video Lesson Script — ${chapter.title}`);
  lines.push('');
  lines.push(`**${script.unitLabel} · ${chapter.branch}**`);
  lines.push(`**Narration:** ${VOICE_TAG} · ${script.voice}`);
  lines.push(`**Pacing:** ${VOICE_DIRECTION.pacing}`);
  lines.push(`**Estimated runtime:** ${formatDuration(script.totalSeconds)} · ${script.wordCount} words`);
  lines.push('');
  lines.push('## Voice Direction');
  VOICE_DIRECTION.delivery.forEach((d) => lines.push(`- ${d}`));
  lines.push('');
  script.segments.forEach((seg) => {
    lines.push(`## Segment ${seg.index} — ${seg.title} (${formatDuration(seg.estSeconds)})`);
    lines.push('');
    lines.push(`${seg.voiceTag} ${seg.buddyCueTag}`);
    lines.push('');
    lines.push(`**Visual:** ${seg.visual}`);
    lines.push('');
    lines.push(`**Buddy caption:** ${seg.buddyText}`);
    lines.push('');
    lines.push(`**Script:** ${seg.script}`);
    lines.push('');
  });
  return lines.join('\n');
}
