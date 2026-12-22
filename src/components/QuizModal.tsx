import React, { useMemo, useState } from 'react';
import { Lightbulb, RotateCcw, Trophy, X } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { SUBJECTS, SubjectId } from '../data/syllabus';

interface QuizModalProps {
  initialFilter: 'all' | SubjectId;
  onClose: () => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({ initialFilter, onClose }) => {
  const [filter, setFilter] = useState<'all' | SubjectId>(initialFilter);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(
    () => (filter === 'all' ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter((q) => q.subject === filter)),
    [filter]
  );

  const current = questions[index];

  const handleFilter = (next: 'all' | SubjectId) => {
    setFilter(next);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setShowHint(false);
    setFinished(false);
  };

  const handlePick = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.answer) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setShowHint(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="quiz-modal" onClick={(e) => e.stopPropagation()}>
        <div className="quiz-head">
          <div>
            <div className="quiz-title">ISC Class XII Quick-Fire Quiz</div>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>
              Test high-weightage concepts across PCM-B with instant formula hints.
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close Quiz">
            <X size={16} />
          </button>
        </div>

        <div className="quiz-filters">
          <button
            className={`toggle-chip ${filter === 'all' ? 'active' : ''}`}
            style={{ '--subject-accent': '#38bdf8', '--subject-soft': 'rgba(56,189,248,0.14)' } as React.CSSProperties}
            onClick={() => handleFilter('all')}
          >
            All Subjects ({QUIZ_QUESTIONS.length})
          </button>
          {SUBJECTS.map((s) => (
            <button
              key={s.id}
              className={`toggle-chip ${filter === s.id ? 'active' : ''}`}
              style={{ '--subject-accent': s.accent, '--subject-soft': s.accentSoft } as React.CSSProperties}
              onClick={() => handleFilter(s.id)}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="quiz-body">
          {finished ? (
            <div style={{ textAlign: 'center', padding: '24px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
              <Trophy size={42} color="#fbbf24" />
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800 }}>
                {score} / {questions.length}
              </div>
              <p style={{ color: '#94a3b8', maxWidth: 380, fontSize: 13.5, lineHeight: 1.55 }}>
                {score / questions.length >= 0.8
                  ? 'Outstanding mastery! You are well prepared for high-weightage ISC board questions.'
                  : 'Strong start — revisit the highlighted 3D labs and expanded unit formulas to lock in full marks.'}
              </p>
              <button className="btn-primary" onClick={() => handleFilter(filter)}>
                <RotateCcw size={15} />
                Retry Round
              </button>
            </div>
          ) : (
            <>
              <div className="quiz-meta">
                <span>
                  {current.subject.toUpperCase()} · {current.chapter}
                </span>
                <span>
                  Q{index + 1} / {questions.length} · Score: {score}
                </span>
              </div>

              <div className="quiz-question">{current.question}</div>

              <div className="quiz-options">
                {current.options.map((opt, i) => {
                  let cls = 'quiz-opt';
                  if (selected !== null) {
                    if (i === current.answer) cls += ' correct';
                    else if (i === selected) cls += ' wrong';
                  }
                  return (
                    <button key={opt} className={cls} disabled={selected !== null} onClick={() => handlePick(i)}>
                      <span className="opt-key">{String.fromCharCode(65 + i)}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {selected === null && showHint && (
                <div className="quiz-feedback" style={{ background: 'rgba(251,191,36,0.1)', borderColor: 'rgba(251,191,36,0.35)', color: '#fef3c7' }}>
                  <strong>Formula Hint:</strong> {current.hint}
                </div>
              )}

              {selected !== null && (
                <div className="quiz-feedback">
                  <strong>{selected === current.answer ? 'Correct! ' : 'Not quite. '}</strong>
                  {current.explanation}
                </div>
              )}

              <div className="quiz-footer">
                {selected === null ? (
                  <button className="toggle-chip" onClick={() => setShowHint((h) => !h)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Lightbulb size={13} />
                    {showHint ? 'Hide Hint' : 'Formula Hint'}
                  </button>
                ) : (
                  <span style={{ fontSize: 12, color: '#94a3b8' }}>
                    {selected === current.answer ? '+1 point earned' : 'Review & keep moving'}
                  </span>
                )}

                <button className="btn-primary" disabled={selected === null} style={{ opacity: selected === null ? 0.4 : 1 }} onClick={handleNext}>
                  {index + 1 >= questions.length ? 'Finish Quiz' : 'Next Question →'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
