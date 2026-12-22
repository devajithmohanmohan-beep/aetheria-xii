import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Film,
  FlaskConical,
  Home,
  Play,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import {
  HUB_SUBJECT_META,
  HUB_SUBJECT_ORDER,
  chaptersByBranch,
  chaptersBySubject,
  totalQuizCount,
  type HubTab,
} from '../data/hub';
import { SUBJECTS, type SubjectId } from '../data/syllabus';

interface SubjectHubProps {
  subject: SubjectId;
  onClose: () => void;
  onOpenHub: (subject: SubjectId) => void;
  onOpenChapter: (chapterId: string, tab?: HubTab) => void;
  onOpenSubjectLab: (subject: SubjectId) => void;
}

export const SubjectHub: React.FC<SubjectHubProps> = ({
  subject,
  onClose,
  onOpenHub,
  onOpenChapter,
  onOpenSubjectLab,
}) => {
  const meta = HUB_SUBJECT_META[subject];
  const syllabus = SUBJECTS.find((s) => s.id === subject);
  const chapters = chaptersBySubject(subject);
  const groups = chaptersByBranch(subject);
  const quizTotal = chapters.reduce((sum, c) => sum + totalQuizCount(c), 0);
  const lessonCount = chapters.filter((c) => c.video.lessonId).length;

  return (
    <div
      className="hub-screen"
      style={{ '--hub-accent': meta.accent, '--hub-soft': meta.soft } as React.CSSProperties}
    >
      <div className="hub-topbar">
        <div className="hub-topbar-left">
          <button className="hub-home-btn" onClick={onClose} aria-label="Back to AETHERIA home">
            <Home size={14} /> Home
          </button>
          <nav className="hub-breadcrumb" aria-label="Breadcrumb">
            <button onClick={onClose}>AETHERIA XII</button>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{meta.label} Chapter Hub</span>
          </nav>
        </div>
        <div className="hub-topbar-right">
          <button className="hub-top-action" onClick={() => onOpenSubjectLab(subject)}>
            <Sparkles size={14} /> Open {meta.label} 3D Lab
          </button>
          <button className="hub-close-btn" onClick={onClose} aria-label="Close subject hub">
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="hub-page">
        <header className="hub-hero">
          <div className="hub-hero-num">{meta.short}</div>
          <div className="hub-hero-copy">
            <div className="section-kicker">
              ISC Class XII {meta.label} · Chapter-wise Learning Hub
            </div>
            <h1 className="chapter-title">{meta.hubTitle}</h1>
            <p className="chapter-tagline">{meta.hubBlurb}</p>
            <div className="chapter-stats">
              <span><BookOpen size={13} /> {chapters.length} chapters</span>
              <span><FlaskConical size={13} /> {chapters.length} virtual labs</span>
              <span><Target size={13} /> {quizTotal} quiz questions with keys</span>
              <span><Film size={13} /> {chapters.length} full scripts{lessonCount ? ` · ${lessonCount} narrated videos` : ''}</span>
              {syllabus && <span>{syllabus.theoryMarks} theory + {syllabus.practicalMarks} {syllabus.practicalLabel}</span>}
            </div>
          </div>
        </header>

        <div className="hub-switch-row" role="navigation" aria-label="Other subject hubs">
          <span className="hub-switch-label">Subject hubs:</span>
          {HUB_SUBJECT_ORDER.map((s) => (
            <button
              key={s}
              className={`hub-switch-chip ${s === subject ? 'active' : ''}`}
              style={{ '--chip-accent': HUB_SUBJECT_META[s].accent } as React.CSSProperties}
              onClick={() => (s === subject ? undefined : onOpenHub(s))}
              aria-current={s === subject ? 'page' : undefined}
            >
              {HUB_SUBJECT_META[s].short} · {HUB_SUBJECT_META[s].label}
            </button>
          ))}
        </div>

        <div className="hub-branch-list">
          {groups.map((group) => (
            <section key={group.branch.name} className="hub-branch">
              <div className="hub-branch-head">
                <h2>{group.branch.name}</h2>
                <p>{group.branch.blurb}</p>
                <span className="hub-branch-count">{group.chapters.length} {group.chapters.length === 1 ? 'chapter' : 'chapters'}</span>
              </div>
              <div className="hub-branch-grid">
                {group.chapters.map((chapter) => {
                  const unit = syllabus?.units.find((u) => u.id === chapter.id);
                  return (
                    <article key={chapter.id} className="hub-chapter-card">
                      <button className="hub-chapter-main" onClick={() => onOpenChapter(chapter.id, 'notes')}>
                        <div className="hub-chapter-top">
                          <span className="hub-chapter-order">U{String(chapter.order).padStart(2, '0')}</span>
                          {unit && <span className="hub-chapter-marks">{unit.weightLabel}</span>}
                          {chapter.video.lessonId && <span className="hub-chapter-video"><Play size={10} /> Video</span>}
                        </div>
                        <h3>{chapter.title}</h3>
                        <p>{chapter.tagline}</p>
                        <div className="hub-chapter-meta">
                          <span>{chapter.notes.length} note blocks</span>
                          <span>{totalQuizCount(chapter)} quiz Qs</span>
                          <ArrowRight size={14} />
                        </div>
                      </button>
                      <div className="hub-chapter-links">
                        <button onClick={() => onOpenChapter(chapter.id, 'notes')}><BookOpen size={12} /> Notes</button>
                        <button onClick={() => onOpenChapter(chapter.id, 'lab')}><FlaskConical size={12} /> Lab</button>
                        <button onClick={() => onOpenChapter(chapter.id, 'quiz')}><Target size={12} /> Quiz</button>
                        <button onClick={() => onOpenChapter(chapter.id, 'video')}><Film size={12} /> Video</button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
