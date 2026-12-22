import React, { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronRight, PanelRightClose, PanelRightOpen, Sparkles } from 'lucide-react';
import { ChapterUnit, SubjectMeta, TIER_SCORE, WeightTier } from '../data/syllabus';

interface SyllabusDrawerProps {
  subject: SubjectMeta;
  open: boolean;
  mastered: Set<string>;
  onToggleOpen: () => void;
  onToggleMastered: (unitId: string) => void;
  onOpenQuiz: () => void;
  onOpenChapter?: (unitId: string) => void;
}

type SortMode = 'order' | 'weight';

const tierClass = (tier: WeightTier) =>
  `tier-${tier.toLowerCase().replace(/\s+/g, '-')}`;

export const SyllabusDrawer: React.FC<SyllabusDrawerProps> = ({
  subject,
  open,
  mastered,
  onToggleOpen,
  onToggleMastered,
  onOpenQuiz,
  onOpenChapter,
}) => {
  const [sortMode, setSortMode] = useState<SortMode>('order');
  const [highOnly, setHighOnly] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(subject.units[0]?.id ?? null);

  const maxMarks = useMemo(() => Math.max(...subject.units.map((u) => u.marks)), [subject]);

  const displayedUnits = useMemo(() => {
    let list: ChapterUnit[] = [...subject.units];
    if (highOnly) {
      list = list.filter((u) => TIER_SCORE[u.tier] >= 4);
    }
    if (sortMode === 'weight') {
      list.sort((a, b) => b.marks - a.marks || TIER_SCORE[b.tier] - TIER_SCORE[a.tier]);
    } else {
      list.sort((a, b) => a.order - b.order);
    }
    return list;
  }, [subject, sortMode, highOnly]);

  const doneCount = subject.units.filter((u) => mastered.has(u.id)).length;
  const progressPct = Math.round((doneCount / subject.units.length) * 100);

  if (!open) {
    return (
      <button
        className="drawer-toggle-btn"
        onClick={onToggleOpen}
        style={{ '--subject-accent': subject.accent } as React.CSSProperties}
      >
        <PanelRightOpen size={15} />
        Syllabus ({subject.units.length} units)
      </button>
    );
  }

  return (
    <aside
      className="syllabus-drawer"
      style={
        {
          '--subject-accent': subject.accent,
          '--subject-soft': subject.accentSoft,
          '--subject-glow': subject.glow,
        } as React.CSSProperties
      }
    >
      <div className="drawer-header">
        <div className="drawer-header-row">
          <div className="drawer-title">
            <span>{subject.name} Syllabus</span>
            <span className="marks-pill">
              {subject.theoryMarks}T + {subject.practicalMarks}P
            </span>
          </div>
          <button className="icon-btn" onClick={onToggleOpen} title="Expand 3D View">
            <PanelRightClose size={15} />
          </button>
        </div>

        <div className="mastery-bar-wrap">
          <div className="mastery-bar-meta">
            <span>
              {doneCount} of {subject.units.length} units mastered
            </span>
            <strong>{progressPct}%</strong>
          </div>
          <div className="mastery-track">
            <div className="mastery-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="drawer-controls">
          <div className="sort-switch">
            <button className={`sort-btn ${sortMode === 'order' ? 'active' : ''}`} onClick={() => setSortMode('order')}>
              ISC Order
            </button>
            <button className={`sort-btn ${sortMode === 'weight' ? 'active' : ''}`} onClick={() => setSortMode('weight')}>
              High Weightage
            </button>
          </div>
          <button
            className={`toggle-chip ${highOnly ? 'active' : ''}`}
            onClick={() => setHighOnly((v) => !v)}
          >
            {highOnly ? 'Showing Top Tier' : 'Top Tier Only'}
          </button>
        </div>
      </div>

      <div className="drawer-list">
        {displayedUnits.map((unit) => {
          const isExpanded = expandedId === unit.id;
          const isDone = mastered.has(unit.id);
          return (
            <div key={unit.id} className={`unit-card ${isExpanded ? 'expanded' : ''}`}>
              <div className="unit-card-head">
                <button
                  className={`unit-check ${isDone ? 'checked' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleMastered(unit.id);
                  }}
                  aria-label={`Mark ${unit.title} mastered`}
                >
                  {isDone && <Check size={12} strokeWidth={3} />}
                </button>

                <button
                  className="unit-main"
                  onClick={() => setExpandedId(isExpanded ? null : unit.id)}
                >
                  <div className="unit-top-row">
                    <span className="unit-order">
                      UNIT {String(unit.order).padStart(2, '0')}
                      {unit.section ? ` · ${unit.section.toUpperCase()}` : ''}
                    </span>
                    <span className={`tier-badge ${tierClass(unit.tier)}`}>{unit.tier}</span>
                  </div>
                  <div className="unit-title">{unit.title}</div>
                  <div className="unit-weight-row">
                    <div className="unit-weight-bar">
                      <div
                        className="unit-weight-fill"
                        style={{ width: `${Math.round((unit.marks / maxMarks) * 100)}%` }}
                      />
                    </div>
                    <span className="unit-marks">{unit.weightLabel}</span>
                    {isExpanded ? <ChevronDown size={13} color="#94a3b8" /> : <ChevronRight size={13} color="#64748b" />}
                  </div>
                </button>
              </div>

              {isExpanded && (
                <div className="unit-body">
                  <p>{unit.summary}</p>

                  <div>
                    <div className="unit-subhead">Core Topics</div>
                    <div className="subtopic-list">
                      {unit.subtopics.map((st) => (
                        <span key={st} className="subtopic-chip">
                          {st}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="unit-subhead">Key Formulas & Facts</div>
                    <div className="formula-list">
                      {unit.formulas.map((f) => (
                        <div key={f.label} className="formula-box">
                          <div className="formula-box-label">{f.label}</div>
                          <div className="formula-box-expr">{f.expr}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="tip-box">
                    <strong>Board Tip:</strong> {unit.examTips[0]}
                  </div>

                  {onOpenChapter && (
                    <button className="unit-hub-btn" onClick={() => onOpenChapter(unit.id)}>
                      <Sparkles size={13} /> Open Notes, Lab, Quiz & Video Guide →
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="drawer-footer">
        <button className="drawer-quiz-btn" onClick={onOpenQuiz}>
          <Sparkles size={14} />
          Practice {subject.name} Quiz
        </button>
      </div>
    </aside>
  );
};
