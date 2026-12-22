import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Eye, RotateCcw, Target, Timer, Trophy, XCircle } from 'lucide-react';
import type { HubChapter } from '../data/hub';
import type { BuddyState } from './BuddyOverlay';

interface QuizItem {
  key: string;
  kind: 'mcq' | 'drill';
  topic: string;
  question: string;
  options?: string[];
  answer?: number;
  explanation?: string;
  answerText?: string;
  working?: string;
}

interface AnswerState {
  status: 'correct' | 'wrong';
  chosen?: number;
}

type Filter = 'all' | 'mcq' | 'drill' | 'weak';

interface ChapterQuizProps {
  chapter: HubChapter;
  onBuddy: (state: BuddyState) => void;
}

export const ChapterQuiz: React.FC<ChapterQuizProps> = ({ chapter, onBuddy }) => {
  const items = useMemo<QuizItem[]>(
    () => [
      ...chapter.quiz.mcqs.map((q) => ({
        key: q.id,
        kind: 'mcq' as const,
        topic: q.topic,
        question: q.question,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation,
      })),
      ...chapter.quiz.drills.map((d) => ({
        key: d.id,
        kind: 'drill' as const,
        topic: d.topic,
        question: d.question,
        answerText: d.answer,
        working: d.working,
      })),
    ],
    [chapter]
  );

  const [filter, setFilter] = useState<Filter>('all');
  const [answers, setAnswers] = useState<Record<string, AnswerState>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [timerOn, setTimerOn] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const cueRef = useRef(0);
  const summarySentRef = useRef('');
  const storageKey = `aetheria_quiz_progress_v1_${chapter.id}`;

  // Restore saved progress when the chapter changes (localStorage persistence).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      const saved = raw ? (JSON.parse(raw) as { answers?: Record<string, AnswerState>; revealed?: Record<string, boolean>; elapsed?: number }) : null;
      setAnswers(saved?.answers && typeof saved.answers === 'object' ? saved.answers : {});
      setRevealed(saved?.revealed && typeof saved.revealed === 'object' ? saved.revealed : {});
      setElapsed(typeof saved?.elapsed === 'number' && saved.elapsed > 0 ? saved.elapsed : 0);
    } catch {
      setAnswers({});
      setRevealed({});
      setElapsed(0);
    }
    setFilter('all');
    setTimerOn(false);
    summarySentRef.current = '';
  }, [storageKey]);

  // Save progress after each answer / reveal.
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ answers, revealed, elapsed }));
    } catch {
      // storage may be full or blocked; the quiz still works in memory
    }
  }, [answers, revealed, elapsed, storageKey]);

  const nextKey = () => `quiz-${chapter.id}-${++cueRef.current}`;

  const weakItems = useMemo(() => items.filter((i) => answers[i.key]?.status === 'wrong'), [items, answers]);
  const weakTopics = useMemo(() => [...new Set(weakItems.map((i) => i.topic))], [weakItems]);

  const filtered = useMemo(() => {
    if (filter === 'mcq') return items.filter((i) => i.kind === 'mcq');
    if (filter === 'drill') return items.filter((i) => i.kind === 'drill');
    if (filter === 'weak') return items.filter((i) => answers[i.key]?.status === 'wrong');
    return items;
  }, [items, filter, answers]);

  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.values(answers).filter((a) => a.status === 'correct').length;
  const accuracy = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
  const complete = filtered.length > 0 && filtered.every((i) => answers[i.key]);

  // Optional timer: ticks only while switched on and the current view is not finished.
  useEffect(() => {
    if (!timerOn || complete) return;
    const id = window.setInterval(() => setElapsed((v) => v + 1), 1000);
    return () => window.clearInterval(id);
  }, [timerOn, complete]);

  const sendSummary = (acc: number, correct: number, total: number) => {
    const weak = weakTopics;
    const message =
      total === 0
        ? 'No questions answered yet.'
        : acc >= 80
          ? `Well done. Accuracy is ${acc}% (${correct} of ${total}). Keep this pace and revise the weak topics once more.`
          : `Accuracy is ${acc}% (${correct} of ${total}). Read the notes for the weak topics, then try Retry Weak Topics.`;
    onBuddy({
      role: 'QUIZ SUMMARY',
      text: message,
      detail: [
        weak.length ? `Weak topics: ${weak.join(', ')}` : 'No weak topics in this round. Excellent.',
        'Use the Retry Weak Topics filter to practise only the missed questions.',
      ],
      speakKey: nextKey(),
    });
  };

  // Accuracy summary when every question in the current filter is answered.
  useEffect(() => {
    if (!complete) return;
    const sig = `${chapter.id}-${filter}-${answeredCount}-${correctCount}-${weakTopics.join('|')}`;
    if (summarySentRef.current === sig) return;
    summarySentRef.current = sig;
    const correct = filtered.filter((i) => answers[i.key]?.status === 'correct').length;
    const acc = Math.round((correct / filtered.length) * 100);
    const weak = [...new Set(filtered.filter((i) => answers[i.key]?.status === 'wrong').map((i) => i.topic))];
    const message =
      acc >= 80
        ? `Well done. Accuracy is ${acc}% (${correct} of ${filtered.length}). Keep this pace and revise the weak topics once more.`
        : `Accuracy is ${acc}% (${correct} of ${filtered.length}). Read the notes for the weak topics, then try Retry Weak Topics.`;
    onBuddy({
      role: 'QUIZ SUMMARY',
      text: message,
      detail: [
        weak.length ? `Weak topics: ${weak.join(', ')}` : 'No weak topics in this round. Excellent.',
        'Use the Retry Weak Topics filter to practise only the missed questions.',
      ],
      speakKey: `quiz-${chapter.id}-summary-${filter}-${answeredCount}-${correct}`,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [complete, filter, answeredCount, correctCount, chapter.id]);

  const pickOption = (item: QuizItem, idx: number) => {
    if (answers[item.key]) return;
    const ok = idx === item.answer;
    setAnswers((prev) => ({ ...prev, [item.key]: { status: ok ? 'correct' : 'wrong', chosen: idx } }));
    if (ok) {
      onBuddy({
        role: 'QUIZ HINT',
        text: `Correct. ${item.topic} is under control. Read the explanation once, then move to the next question.`,
        detail: [item.explanation ?? ''],
        speakKey: nextKey(),
      });
    } else {
      onBuddy({
        role: 'QUIZ HINT',
        text: `Not quite. This question is from “${item.topic}”. Be kind to yourself: reread that note block and check the key terms, then use Retry Weak Topics at the end.`,
        detail: ['A gentle hint: read the question again and look for the limiting condition or the unit.', `Chapter link: Notes → ${item.topic}`],
        speakKey: nextKey(),
      });
    }
  };

  const selfMark = (item: QuizItem, ok: boolean) => {
    setAnswers((prev) => ({ ...prev, [item.key]: { status: ok ? 'correct' : 'wrong' } }));
    onBuddy(
      ok
        ? {
            role: 'QUIZ HINT',
            text: `Good work. ${item.topic} is clear. Compare your steps with the model working once more.`,
            detail: [],
            speakKey: nextKey(),
          }
        : {
            role: 'QUIZ HINT',
            text: `That is fine. Add “${item.topic}” to your weak topics, reread the note block, and try the same drill again later.`,
            detail: ['Gentle hint: write the formula first, then substitute values with units.'],
            speakKey: nextKey(),
          }
    );
  };

  const resetAll = () => {
    setAnswers({});
    setRevealed({});
    setFilter('all');
    setElapsed(0);
    summarySentRef.current = '';
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
    onBuddy({
      role: 'QUIZ COACH',
      text: 'Fresh round ready. Read each question twice and answer without looking at the notes.',
      detail: ['Target: 80% accuracy. Use Retry Weak Topics after the round.'],
      speakKey: nextKey(),
    });
  };

  const retryWeak = () => {
    const weakKeys = weakItems.map((i) => i.key);
    setAnswers((prev) => {
      const copy = { ...prev };
      weakKeys.forEach((k) => delete copy[k]);
      return copy;
    });
    setRevealed((prev) => {
      const copy = { ...prev };
      weakKeys.forEach((k) => delete copy[k]);
      return copy;
    });
    setFilter('weak');
    summarySentRef.current = '';
    onBuddy({
      role: 'QUIZ COACH',
      text: `Retry round: ${weakKeys.length} ${weakKeys.length === 1 ? 'question' : 'questions'} from ${weakTopics.join(', ')}. Take your time.`,
      detail: [`Weak topics: ${weakTopics.join(', ')}`, 'Look back at the matching note before you answer.'],
      speakKey: nextKey(),
    });
  };

  const progressPct = filtered.length ? Math.round((filtered.filter((i) => answers[i.key]).length / filtered.length) * 100) : 0;
  const weakCount = weakItems.length;

  return (
    <div className="cq-wrap">
      <div className="cq-head">
        <div>
          <div className="section-kicker">Separate Quiz Section · Not mixed with notes or lab</div>
          <h3 className="cq-title">Practice Quiz — {chapter.title}</h3>
          <p className="cq-sub">
            {chapter.quiz.mcqs.length} MCQs and {chapter.quiz.drills.length} short-answer or numerical drills. Each answer
            gives an instant explanation. Use the weak-topic filter to retry only what you missed.
          </p>
        </div>
        <div className="cq-scoreboard" role="status" aria-live="polite">
          <div className="cq-score-row">
            <span className="cq-score-label">Score</span>
            <strong className="cq-score-value">
              {correctCount} / {answeredCount || 0}
            </strong>
          </div>
          <div className="cq-acc-row">
            <span>Accuracy</span>
            <strong>{answeredCount ? `${accuracy}%` : '—'}</strong>
          </div>
          <div className="cq-progress" aria-hidden="true">
            <span style={{ width: `${progressPct}%` }} />
          </div>
          <span className="cq-progress-label">
            {filtered.filter((i) => answers[i.key]).length} of {filtered.length} answered in this view
          </span>
        </div>
      </div>

      <div className="cq-filters" role="group" aria-label="Quiz filters and retry options">
        <button className={`cq-filter ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')} aria-pressed={filter === 'all'}>
          All questions <span>{items.length}</span>
        </button>
        <button className={`cq-filter ${filter === 'mcq' ? 'active' : ''}`} onClick={() => setFilter('mcq')} aria-pressed={filter === 'mcq'}>
          MCQ only <span>{chapter.quiz.mcqs.length}</span>
        </button>
        <button className={`cq-filter ${filter === 'drill' ? 'active' : ''}`} onClick={() => setFilter('drill')} aria-pressed={filter === 'drill'}>
          Drills only <span>{chapter.quiz.drills.length}</span>
        </button>
        <button
          className={`cq-filter weak ${filter === 'weak' ? 'active' : ''}`}
          onClick={() => setFilter('weak')}
          disabled={weakCount === 0}
          aria-pressed={filter === 'weak'}
          title={weakCount === 0 ? 'Miss a question first, then retry weak topics here' : 'Show only missed questions'}
        >
          <Target size={13} /> Retry Weak Topics <span>{weakCount}</span>
        </button>
        <button
          className={`cq-timer ${timerOn ? 'active' : ''}`}
          onClick={() => setTimerOn((v) => !v)}
          aria-pressed={timerOn}
          title={timerOn ? 'Pause the quiz timer' : 'Start the quiz timer'}
        >
          <Timer size={13} /> {String(Math.floor(elapsed / 60)).padStart(2, '0')}:{String(elapsed % 60).padStart(2, '0')}
          <em>{timerOn ? 'Timer on' : 'Timer off'}</em>
        </button>
        <button className="cq-reset" onClick={resetAll} title="Clear all answers and start again">
          <RotateCcw size={13} /> Reset
        </button>
      </div>

      {weakTopics.length > 0 && (
        <div className="cq-weak-bar">
          <span className="cq-weak-label">Weak topics this round:</span>
          {weakTopics.map((t) => (
            <span key={t} className="cq-weak-chip">
              {t}
            </span>
          ))}
          <button className="cq-weak-retry" onClick={retryWeak}>
            <Target size={13} /> Retry {weakCount} missed {weakCount === 1 ? 'question' : 'questions'}
          </button>
        </div>
      )}

      {complete && (
        <div className={`cq-summary ${accuracy >= 80 ? 'good' : 'grow'}`} role="status">
          <Trophy size={22} />
          <div>
            <strong>
              Round complete — accuracy {accuracy}% ({correctCount} of {answeredCount})
            </strong>
            <p>
              {accuracy >= 80
                ? 'Strong accuracy. Skim the explanations once, then move to the next chapter.'
                : 'Good effort. Use Retry Weak Topics, reread those note blocks, and try again.'}
            </p>
            {weakTopics.length > 0 && <span className="cq-summary-weak">Retry: {weakTopics.join(' · ')}</span>}
          </div>
          {weakCount > 0 && (
            <button className="cq-weak-retry" onClick={retryWeak}>
              <Target size={13} /> Retry Weak Topics
            </button>
          )}
        </div>
      )}

      {filter === 'weak' && filtered.length === 0 ? (
        <div className="cq-empty">
          <CheckCircle2 size={26} />
          <div>No weak questions in this round. Switch back to “All questions” or reset for a fresh try.</div>
        </div>
      ) : (
        <ol className="cq-list">
          {filtered.map((item, i) => {
            const ans = answers[item.key];
            const isRevealed = Boolean(revealed[item.key]);
            return (
              <li key={item.key} className={`cq-card ${ans ? (ans.status === 'correct' ? 'correct' : 'wrong') : ''}`}>
                <div className="cq-card-head">
                  <span className="cq-num">Q{i + 1}</span>
                  <span className="cq-topic">{item.topic}</span>
                  <span className={`cq-kind ${item.kind}`}>{item.kind === 'mcq' ? 'MCQ · 1 mark' : 'Short answer / numerical'}</span>
                </div>
                <div className="cq-question">{item.question}</div>

                {item.kind === 'mcq' && item.options && (
                  <>
                    <div className="cq-options" role="group" aria-label="Answer options">
                      {item.options.map((opt, idx) => {
                        let cls = 'cq-opt';
                        if (ans) {
                          if (idx === item.answer) cls += ' right';
                          else if (ans.chosen === idx) cls += ' picked-wrong';
                          else cls += ' dimmed';
                        }
                        return (
                          <button
                            key={opt}
                            className={cls}
                            disabled={Boolean(ans)}
                            onClick={() => pickOption(item, idx)}
                            aria-label={`Option ${String.fromCharCode(65 + idx)}: ${opt}`}
                          >
                            <span className="cq-opt-key">{String.fromCharCode(65 + idx)}</span>
                            <span>{opt}</span>
                            {ans && idx === item.answer && <CheckCircle2 size={15} className="cq-mark ok" />}
                            {ans && ans.chosen === idx && idx !== item.answer && <XCircle size={15} className="cq-mark no" />}
                          </button>
                        );
                      })}
                    </div>
                    {ans && (
                      <div className={`cq-feedback ${ans.status === 'correct' ? 'ok' : 'no'}`} role="status">
                        <strong>{ans.status === 'correct' ? 'Correct. ' : `Not quite. The answer is ${String.fromCharCode(65 + (item.answer ?? 0))}. `}</strong>
                        {item.explanation}
                      </div>
                    )}
                  </>
                )}

                {item.kind === 'drill' && (
                  <>
                    {!isRevealed ? (
                      <div className="cq-drill-actions">
                        <button
                          className="cq-reveal"
                          onClick={() => setRevealed((prev) => ({ ...prev, [item.key]: true }))}
                        >
                          <Eye size={14} /> Show answer and working
                        </button>
                        <span className="cq-drill-note">Write your answer in your notebook first. Then reveal and mark yourself honestly.</span>
                      </div>
                    ) : (
                      <div className="cq-drill-answer">
                        <div className="cq-answer-line">
                          <span>Answer</span>
                          <strong>{item.answerText}</strong>
                        </div>
                        <div className="cq-working">
                          <span>Working</span>
                          <p>{item.working}</p>
                        </div>
                        {!ans ? (
                          <div className="cq-selfmark">
                            <span>Did you get it right?</span>
                            <button className="cq-mark-btn ok" onClick={() => selfMark(item, true)}>
                              <CheckCircle2 size={14} /> I got it right
                            </button>
                            <button className="cq-mark-btn no" onClick={() => selfMark(item, false)}>
                              <XCircle size={14} /> I missed it
                            </button>
                          </div>
                        ) : (
                          <div className={`cq-feedback ${ans.status === 'correct' ? 'ok' : 'no'}`} role="status">
                            <strong>{ans.status === 'correct' ? 'Marked correct. ' : 'Added to weak topics. '}</strong>
                            {ans.status === 'correct'
                              ? 'Compare your steps with the model working above.'
                              : 'Read the working once more, then retry this drill with the weak-topic filter.'}
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
};
