import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Atom, BarChart3, BookOpen, Clock, Compass, FileText, Film, Menu, Pause, Play, Search, Sparkles, Target, X, Zap } from 'lucide-react';
import { SUBJECTS, SubjectId, WeightTier, getSubjectById } from './data/syllabus';
import { AI_LESSONS, LIBRARY_SUBJECT_META, SCENE_LABELS, LibrarySubject, getLessonById } from './data/library';
import { getChapter } from './data/hub';
import type { HubTab } from './data/hub/types';
import type { SceneManager } from './three/SceneManager';
import { ActiveView, DEFAULT_LAB_CONFIG, HoverInfo, LabConfig, MotionMode } from './three/types';
import { SyllabusDrawer } from './components/SyllabusDrawer';
import { ErrorBoundary } from './components/ErrorBoundary';
const LabControls = lazy(() => import('./components/LabControls').then((m) => ({ default: m.LabControls })));
const QuizModal = lazy(() => import('./components/QuizModal').then((m) => ({ default: m.QuizModal })));
const VideoLibrary = lazy(() => import('./components/VideoLibrary').then((m) => ({ default: m.VideoLibrary })));
const SubjectHub = lazy(() => import('./components/SubjectHub').then((m) => ({ default: m.SubjectHub })));
const ChapterPage = lazy(() => import('./components/ChapterPage').then((m) => ({ default: m.ChapterPage })));
const PracticePage = lazy(() => import('./components/PracticePage').then((m) => ({ default: m.PracticePage })));
const QuestionPapersPage = lazy(() => import('./components/QuestionPapersPage').then((m) => ({ default: m.QuestionPapersPage })));
const ContentSearch = lazy(() => import('./components/ContentSearch').then((m) => ({ default: m.ContentSearch })));
const BackupRestore = lazy(() => import('./components/BackupRestore').then((m) => ({ default: m.BackupRestore })));
const MasteryDashboard = lazy(() => import('./components/MasteryDashboard').then((m) => ({ default: m.MasteryDashboard })));

import { goHome, navigateHash, openChapter, openHub, openPapers, openPractice, useHashRoute } from './lib/route';
import { setSeo, courseJsonLd } from './lib/seo';

const STORAGE_KEY = 'aetheria_xii_mastered_v1';

const tierClass = (tier: WeightTier) =>
  `tier-${tier.toLowerCase().replace(/\s+/g, '-')}`;

export default function App() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const managerRef = useRef<SceneManager | null>(null);
  const subjectsRef = useRef<HTMLElement | null>(null);
  const dragStateRef = useRef<{ active: boolean; x: number; y: number; startX: number; startY: number }>({
    active: false,
    x: 0,
    y: 0,
    startX: 0,
    startY: 0,
  });

  const [view, setView] = useState<ActiveView>('hero');
  const [config, setConfig] = useState<LabConfig>(DEFAULT_LAB_CONFIG);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [masteryOpen, setMasteryOpen] = useState(false);
  const [hoverInfo, setHoverInfo] = useState<HoverInfo | null>(null);
  const [quizOpen, setQuizOpen] = useState<null | 'all' | SubjectId>(null);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const route = useHashRoute();
  const routeChapter = route.name === 'chapter' ? getChapter(route.chapterId) : undefined;

  useEffect(() => {
    if (route.name === 'practice') {
      setSeo('Question Bank — AETHERIA XII', 'Practice ISC Class XII questions by subject, chapter and difficulty.', courseJsonLd('ISC Question Bank', 'Practice ISC Class XII questions by subject, chapter and difficulty.'));
    } else if (route.name === 'papers') {
      setSeo('Question Papers — AETHERIA XII', 'Year-wise mock papers and official past paper sources.', courseJsonLd('ISC Question Papers', 'Year-wise mock papers and official past paper sources.'));
    } else if (route.name === 'hub') {
      setSeo('Study Hub — AETHERIA XII', 'Chapter-wise notes, labs and quizzes for ISC Class XII.', courseJsonLd('ISC Study Hub', 'Chapter-wise notes, labs and quizzes for ISC Class XII.'));
    } else if (route.name === 'chapter' && routeChapter) {
      setSeo(`${routeChapter.title} — AETHERIA XII`, routeChapter.tagline, courseJsonLd(routeChapter.title, routeChapter.tagline));
    } else if (view !== 'hero') {
      const s = getSubjectById(view);
      setSeo(s ? `${s.name} 3D Lab — AETHERIA XII` : 'AETHERIA XII', s?.tagline ?? 'Interactive ISC Class XII learning sanctuary.', s ? courseJsonLd(`${s.name} 3D Lab`, s.tagline) : undefined);
    } else {
      setSeo('AETHERIA XII — Interactive 3D ISC Class 12 Sanctuary', 'An interactive 3D learning universe for ISC Class 12 Physics, Chemistry, Mathematics, and Biology.', courseJsonLd('AETHERIA XII', 'Interactive 3D ISC Class 12 learning sanctuary.'));
    }
  }, [route, view, routeChapter]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const [libraryInitial, setLibraryInitial] = useState<{ lessonId: string | null; subject: LibrarySubject | 'all' }>({
    lessonId: null,
    subject: 'all',
  });
  const [mastered, setMastered] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? new Set(JSON.parse(saved) as string[]) : new Set();
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    let disposed = false;
    let manager: SceneManager | null = null;
    import('./three/SceneManager').then(({ SceneManager: SceneManagerCtor }) => {
      if (disposed || !container) return;
      try {
        manager = new SceneManagerCtor(container, DEFAULT_LAB_CONFIG, {
          onSelectSubject: (id) => {
            setView(id);
            setDrawerOpen(true);
          },
          onHoverSubject: (info) => setHoverInfo(info),
        });
        managerRef.current = manager;
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('[SceneManager] failed to initialise', err);
      }
    }).catch((err) => {
      // eslint-disable-next-line no-console
      console.error('[SceneManager] failed to load', err);
    });
    return () => {
      disposed = true;
      manager?.dispose();
      managerRef.current = null;
    };
  }, []);

  useEffect(() => {
    managerRef.current?.setView(view, drawerOpen);
  }, [view, drawerOpen]);

  useEffect(() => {
    managerRef.current?.updateConfig(config);
  }, [config]);

  const toggleMastered = (unitId: string) => {
    setMastered((prev) => {
      const next = new Set(prev);
      if (next.has(unitId)) next.delete(unitId);
      else next.add(unitId);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const openSubject = (id: SubjectId) => {
    setView(id);
    setDrawerOpen(true);
  };

  const scrollToSubjects = () => {
    subjectsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openLibrary = (lessonId: string | null = null, subject: LibrarySubject | 'all' = 'all') => {
    setLibraryInitial({ lessonId, subject });
    setLibraryOpen(true);
  };

  // A bad or old chapter link falls back to the home screen.
  useEffect(() => {
    if (route.name === 'chapter' && !routeChapter) goHome();
  }, [route, routeChapter]);

  const openChapterFromAnywhere = (chapterId: string, tab: HubTab = 'notes') => {
    setLibraryOpen(false);
    openChapter(chapterId, tab);
  };

  const openSubjectLabFromHub = (subject: SubjectId) => {
    goHome();
    setView(subject);
    setDrawerOpen(true);
  };

  const openLessonFromChapter = (lessonId: string) => {
    const lesson = getLessonById(lessonId);
    setLibraryInitial({ lessonId, subject: lesson?.subject ?? 'all' });
    setLibraryOpen(true);
  };

  const featuredLessons = useMemo(
    () =>
      ['vid-motion-1', 'vid-chem-1', 'vid-phy-1', 'vid-bio-1', 'vid-math-1', 'vid-chem-2']
        .map((id) => AI_LESSONS.find((l) => l.id === id))
        .filter((l): l is (typeof AI_LESSONS)[number] => Boolean(l)),
    []
  );

  const totalUnits = useMemo(() => SUBJECTS.reduce((sum, s) => sum + s.units.length, 0), []);
  const overallPct = Math.round((mastered.size / totalUnits) * 100);
  const activeSubject = view === 'hero' ? null : getSubjectById(view);
  const hoveredSubject = hoverInfo ? getSubjectById(hoverInfo.id) : null;

  return (
    <div className="app-root">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <div id="main-content" tabIndex={-1} className="sr-only-target" />
      {/* Persistent Live 3D WebGL Stage */}
      <div className="canvas-stage" ref={containerRef} />
      <div className="stage-vignette" />

      {/* Raycast Planet Hover Tooltip in Orbital Motion View */}
      {view === 'hero' && hoverInfo && hoveredSubject && (
        <div
          className="planet-tooltip"
          style={
            {
              left: hoverInfo.screenX,
              top: hoverInfo.screenY,
              '--accent-color': hoveredSubject.accent,
            } as React.CSSProperties
          }
        >
          <span className="planet-tooltip-dot" />
          <span>
            0{hoveredSubject.order}. {hoveredSubject.name} · Click to enter 3D Lab
          </span>
        </div>
      )}

      {/* Top Glass Navigation — Strictly Ordered: Motion → Chemistry → Physics → Biology → Mathematics */}
      <header className="topbar">
        <button className="brand-pill" onClick={() => setView('hero')}>
          <span className="brand-mark">
            <Atom size={16} strokeWidth={2.4} />
          </span>
          <span className="brand-name">
            AETHERIA <span className="brand-xii">XII</span>
          </span>
        </button>

        <button
          className="topbar-menu-btn"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={mobileNavOpen}
          onClick={() => setMobileNavOpen((v) => !v)}
        >
          {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        <nav className="nav-pills" aria-label="Subjects in order">
          <button
            className={`nav-btn ${view === 'hero' ? 'active' : ''}`}
            onClick={() => setView('hero')}
          >
            Motion
          </button>
          {SUBJECTS.map((s) => (
            <button
              key={s.id}
              className={`nav-btn ${view === s.id ? 'active' : ''}`}
              style={
                {
                  '--active-bg': s.accent,
                  '--active-glow': s.glow,
                } as React.CSSProperties
              }
              onClick={() => openSubject(s.id)}
            >
              <span className="nav-dot" style={{ background: view === s.id ? '#030712' : s.accent }} />
              {s.name}
            </button>
          ))}
        </nav>

        <div className="topbar-actions">
          <button className="hub-trigger" onClick={() => setMasteryOpen(true)} title="Mastery dashboard">
            <BarChart3 size={14} />
            Mastery {overallPct}%
          </button>
          <button className="hub-trigger" onClick={() => openHub(view === 'hero' ? 'chemistry' : view)}>
            <BookOpen size={14} />
            Study Hub
          </button>
          <button className="library-trigger" onClick={() => openLibrary()}>
            <Film size={14} />
            AI Library
            <span className="library-trigger-count">{AI_LESSONS.length}</span>
          </button>
          <button className="hub-trigger" onClick={() => openPractice(view === 'hero' ? 'chemistry' : view)}>
            <Target size={14} />
            Question Bank
          </button>
          <button className="hub-trigger" onClick={() => openPapers(view === 'hero' ? 'chemistry' : view)}>
            <FileText size={14} />
            Question Papers
          </button>
          <button className="hub-trigger" onClick={() => setSearchOpen(true)} title="Search (Ctrl/Cmd+K)">
            <Search size={14} />
            Search
          </button>
          <Suspense fallback={null}>
            <BackupRestore />
          </Suspense>
          <button className="quiz-trigger" onClick={() => setQuizOpen(view === 'hero' ? 'all' : view)}>
            <Sparkles size={14} />
            Quiz Lab
          </button>
        </div>
      </header>

      {mobileNavOpen && (
        <div className="mobile-nav-drawer" role="dialog" aria-label="Navigation menu">
          <nav className="mobile-nav-links" aria-label="Subjects in order">
            <button
              className={`mobile-nav-link ${view === 'hero' ? 'active' : ''}`}
              onClick={() => {
                setView('hero');
                setMobileNavOpen(false);
              }}
            >
              Motion
            </button>
            {SUBJECTS.map((s) => (
              <button
                key={s.id}
                className={`mobile-nav-link ${view === s.id ? 'active' : ''}`}
                style={{ '--active-bg': s.accent } as React.CSSProperties}
                onClick={() => {
                  openSubject(s.id);
                  setMobileNavOpen(false);
                }}
              >
                {s.name}
              </button>
            ))}
          </nav>
          <div className="mobile-nav-actions">
            <button
              className="mobile-nav-action"
              onClick={() => {
                openHub(view === 'hero' ? 'chemistry' : view);
                setMobileNavOpen(false);
              }}
            >
              <BookOpen size={16} /> Study Hub
            </button>
            <button
              className="mobile-nav-action"
              onClick={() => {
                openLibrary();
                setMobileNavOpen(false);
              }}
            >
              <Film size={16} /> AI Library
            </button>
            <button
              className="mobile-nav-action"
              onClick={() => {
                openPractice(view === 'hero' ? 'chemistry' : view);
                setMobileNavOpen(false);
              }}
            >
              <Target size={16} /> Question Bank
            </button>
            <button
              className="mobile-nav-action"
              onClick={() => {
                openPapers(view === 'hero' ? 'chemistry' : view);
                setMobileNavOpen(false);
              }}
            >
              <FileText size={16} /> Question Papers
            </button>
            <button
              className="mobile-nav-action"
              onClick={() => {
                setQuizOpen(view === 'hero' ? 'all' : view);
                setMobileNavOpen(false);
              }}
            >
              <Sparkles size={16} /> Quiz Lab
            </button>
          </div>
        </div>
      )}

      {/* LANDING FLOW: FIRST INTERACTIVE 3D MOTION → THEN ORGANIZED SUBJECTS */}
      {view === 'hero' && (
        <div className="hero-scroll-container">
          {/* STAGE 1: INTERACTIVE 3D MOTION HERO */}
          <section
            className="hero-motion-stage"
            onPointerDown={(e) => {
              if ((e.target as HTMLElement).closest('button, input, a')) return;
              dragStateRef.current = { active: true, x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY };
            }}
            onPointerMove={(e) => {
              managerRef.current?.setPointerFromClient(e.clientX, e.clientY);
              if (!dragStateRef.current.active) return;
              const dx = e.clientX - dragStateRef.current.x;
              const dy = e.clientY - dragStateRef.current.y;
              dragStateRef.current.x = e.clientX;
              dragStateRef.current.y = e.clientY;
              managerRef.current?.orbitBy(dx, dy);
            }}
            onPointerUp={(e) => {
              if (!dragStateRef.current.active) return;
              const moved = Math.hypot(e.clientX - dragStateRef.current.startX, e.clientY - dragStateRef.current.startY);
              dragStateRef.current.active = false;
              if (moved < 6) managerRef.current?.clickHeroAt(e.clientX, e.clientY);
            }}
            onPointerLeave={() => {
              dragStateRef.current.active = false;
            }}
          >
            <div className="hero-copy">
              <div className="hero-eyebrow">
                <Compass size={12} />
                00 · Interactive 3D Motion · ISC Class XII
              </div>
              <h1 className="hero-title">
                <span className="hero-title-gradient">AETHERIA</span>
                <br />
                <span>XII</span>
              </h1>
              <p className="hero-subtitle">
                Start with <strong>live physics in motion</strong> — switch between orbital gyroscopes, wave pendulums,
                and particle vortices. Scroll down to explore all four ISC subjects in exact order:
                <strong> Chemistry, Physics, Biology, and Mathematics</strong>.
              </p>

              <div className="hero-cta-row">
                <button className="btn-primary" onClick={scrollToSubjects}>
                  Explore Subjects in Order <ArrowDown size={16} />
                </button>
                <button className="btn-secondary" onClick={() => openSubject('chemistry')}>
                  01 · Start Chemistry <ArrowRight size={15} />
                </button>
                <button className="btn-secondary" onClick={() => openHub('chemistry')}>
                  <BookOpen size={15} /> Chapter-wise Study Hub
                </button>
                <button className="btn-secondary" onClick={() => openLibrary()}>
                  <Film size={15} /> AI Video Library
                </button>
              </div>
            </div>

            {/* Interactive Motion Studio Control Bar */}
            <div className="hero-bottom">
              <div className="motion-studio-bar">
                <div className="motion-modes">
                  {(
                    [
                      ['orbital', 'Orbital Gyro'],
                      ['pendulum', 'Wave Pendulum'],
                      ['vortex', 'Particle Vortex'],
                    ] as [MotionMode, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      className={`motion-mode-btn ${config.motion.mode === id ? 'active' : ''}`}
                      onClick={() => setConfig({ ...config, motion: { ...config.motion, mode: id } })}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="motion-sliders">
                  <label className="motion-slider">
                    <span>
                      Speed <strong>{config.motion.speed.toFixed(1)}×</strong>
                    </span>
                    <input
                      type="range"
                      min="0.2"
                      max="2.2"
                      step="0.1"
                      value={config.motion.speed}
                      onChange={(e) =>
                        setConfig({ ...config, motion: { ...config.motion, speed: parseFloat(e.target.value) } })
                      }
                    />
                  </label>
                  <label className="motion-slider">
                    <span>
                      Energy <strong>{config.motion.energy.toFixed(1)}×</strong>
                    </span>
                    <input
                      type="range"
                      min="0.5"
                      max="2.0"
                      step="0.1"
                      value={config.motion.energy}
                      onChange={(e) =>
                        setConfig({ ...config, motion: { ...config.motion, energy: parseFloat(e.target.value) } })
                      }
                    />
                  </label>
                </div>

                <div className="motion-actions">
                  <button
                    className="pulse-btn"
                    onClick={() => managerRef.current?.triggerMotionImpulse()}
                    title="Send kinetic impulse burst"
                  >
                    <Zap size={13} />
                    Impulse
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() => setConfig({ ...config, paused: !config.paused })}
                    title={config.paused ? 'Resume Motion' : 'Pause Motion'}
                  >
                    {config.paused ? <Play size={14} /> : <Pause size={14} />}
                  </button>
                </div>
              </div>

              <div className="subject-dock">
                {SUBJECTS.map((s) => {
                  const done = s.units.filter((u) => mastered.has(u.id)).length;
                  return (
                    <button
                      key={s.id}
                      className="dock-card"
                      style={
                        {
                          '--card-accent': s.accent,
                          '--card-soft': s.accentSoft,
                        } as React.CSSProperties
                      }
                      onClick={() => openSubject(s.id)}
                    >
                      <div className="dock-card-top">
                        <span className="dock-order">
                          0{s.order} · {s.shortName}
                        </span>
                        <span className="dock-marks">
                          {s.theoryMarks}+{s.practicalMarks}
                        </span>
                      </div>
                      <div className="dock-title">{s.name}</div>
                      <div className="dock-foot">
                        <span>
                          {done}/{s.units.length} units
                        </span>
                        <span>3D Lab →</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* STAGE 2: ALL 4 SUBJECTS ORGANIZED IN ORDER */}
          <section className="subjects-section" ref={subjectsRef}>
            <div className="section-heading-wrap">
              <div className="section-kicker">Organized ISC Class XII Path · 2026–27</div>
              <h2 className="section-title">
                Chemistry → Physics → Biology → Mathematics
              </h2>
              <p className="section-sub">
                Every subject is sequenced in order with official units, marks weightage, and a dedicated interactive 3D
                lab. Click any subject or unit to jump straight in.
              </p>
            </div>

            <div className="organized-subjects-list">
              {SUBJECTS.map((s) => {
                const done = s.units.filter((u) => mastered.has(u.id)).length;
                const pct = Math.round((done / s.units.length) * 100);
                return (
                  <article
                    key={s.id}
                    className="subject-band"
                    style={
                      {
                        '--card-accent': s.accent,
                        '--card-soft': s.accentSoft,
                        '--card-glow': s.glow,
                      } as React.CSSProperties
                    }
                  >
                    <div className="subject-band-head">
                      <div>
                        <div className="subject-band-kicker">
                          0{s.order} · {s.shortName} · {s.theoryMarks} Theory + {s.practicalMarks} {s.practicalLabel}
                        </div>
                        <h3 className="subject-band-title">{s.name}</h3>
                        <p className="subject-band-tagline">{s.tagline}</p>
                      </div>

                      <div className="subject-band-right">
                        <div className="band-progress">
                          <span>
                            {done}/{s.units.length} mastered ({pct}%)
                          </span>
                          <div className="band-progress-track">
                            <div className="band-progress-fill" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                        <div className="band-actions">
                          <button className="band-launch-btn hub-band-btn" onClick={() => openHub(s.id)}>
                            <BookOpen size={15} /> {s.name} Chapter Hub ({s.units.length})
                          </button>
                          <button className="band-launch-btn" onClick={() => openSubject(s.id)}>
                            Open {s.name} 3D Lab <ArrowRight size={15} />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="band-units-grid">
                      {s.units.map((u) => {
                        const isDone = mastered.has(u.id);
                        return (
                          <button
                            key={u.id}
                            className={`band-unit-chip ${isDone ? 'mastered' : ''}`}
                            onClick={() => openSubject(s.id)}
                          >
                            <div className="band-unit-top">
                              <span className="unit-order">U{String(u.order).padStart(2, '0')}</span>
                              <span className={`tier-badge ${tierClass(u.tier)}`}>{u.tier}</span>
                            </div>
                            <div className="band-unit-name">{u.title}</div>
                            <div className="band-unit-marks">{u.weightLabel}</div>
                          </button>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* STAGE 2B: AI VIDEO LECTURE LIBRARY */}
            <section className="ai-library-section">
              <div className="ai-library-head">
                <div>
                  <div className="section-kicker">AI Lecture Library · Narrated Videos + Deep Notes</div>
                  <h3 className="ai-library-title">Watch, Listen and Understand</h3>
                  <p className="ai-library-sub">
                    {AI_LESSONS.length} long-form video lessons, each about 20 minutes, taught by Aria — your animated AI Buddy
                    with a natural female voice. Every lesson has 9 explained sections, a live formula board and solved ISC questions.
                  </p>
                </div>
                <button className="btn-primary" onClick={() => openLibrary()}>
                  <Film size={15} /> Open Full Library ({AI_LESSONS.length})
                </button>
              </div>

              <div className="ai-library-grid">
                {featuredLessons.map((lesson) => {
                  const meta = LIBRARY_SUBJECT_META[lesson.subject];
                  return (
                    <button
                      key={lesson.id}
                      className="ai-featured-card"
                      style={{ '--fc-accent': meta.accent, '--fc-soft': meta.soft } as React.CSSProperties}
                      onClick={() => openLibrary(lesson.id, lesson.subject)}
                    >
                      <div className="ai-featured-thumb">
                        <span className="ai-featured-scene">{SCENE_LABELS[lesson.scene]}</span>
                        <span className="ai-featured-play">
                          <Play size={16} fill="currentColor" />
                        </span>
                        <span className="ai-featured-badge">
                          <Sparkles size={10} /> AI VIDEO
                        </span>
                      </div>
                      <div className="ai-featured-body">
                        <div className="ai-featured-meta">
                          <span>{meta.label}</span>
                          <span>
                            <Clock size={11} /> {Math.round(lesson.duration / 60)} min · {lesson.sections.length} sections
                          </span>
                        </div>
                        <div className="ai-featured-title">{lesson.title}</div>
                        <div className="ai-featured-sub">{lesson.subtitle}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* STAGE 3: HIGH-WEIGHTAGE SNAPSHOT & QUIZ CTA */}
            <div className="priority-panel">
              <div className="priority-panel-head">
                <div>
                  <div className="section-kicker">Highest-Weightage Focus</div>
                  <h3 className="priority-title">Top Scoring Unit in Each Subject</h3>
                </div>
                <button className="btn-primary" onClick={() => setQuizOpen('all')}>
                  <Sparkles size={15} />
                  Start Mixed Quiz
                </button>
              </div>
              <div className="priority-grid">
                {SUBJECTS.map((s) => {
                  const top = [...s.units].sort((a, b) => b.marks - a.marks)[0];
                  return (
                    <button
                      key={s.id}
                      className="priority-card"
                      style={{ '--card-accent': s.accent } as React.CSSProperties}
                      onClick={() => openSubject(s.id)}
                    >
                      <span className="priority-subject">
                        0{s.order} · {s.name}
                      </span>
                      <span className="priority-unit">{top.title}</span>
                      <span className="priority-marks">{top.weightLabel} · Open Lab →</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* SUBJECT 3D LAB OVERLAY */}
      {activeSubject && (
        <>
          <div
            className="lab-badge-block"
            style={{ '--subject-accent': activeSubject.accent } as React.CSSProperties}
          >
            <div className="lab-eyebrow">
              0{activeSubject.order} · ISC {activeSubject.name} · 3D Lab
            </div>
            <h2 className="lab-heading">{activeSubject.labTitle}</h2>
            <p className="lab-desc">{activeSubject.labSubtitle}</p>
          </div>

          <ErrorBoundary label="3D lab controls">
            <Suspense fallback={null}>
              <LabControls
                subject={activeSubject}
                config={config}
                drawerOpen={drawerOpen}
                onChange={setConfig}
                onResetCamera={() => managerRef.current?.resetCamera()}
              />
            </Suspense>
          </ErrorBoundary>

          <SyllabusDrawer
            key={activeSubject.id}
            subject={activeSubject}
            open={drawerOpen}
            mastered={mastered}
            onToggleOpen={() => setDrawerOpen((v) => !v)}
            onToggleMastered={toggleMastered}
            onOpenQuiz={() => setQuizOpen(activeSubject.id)}
            onOpenChapter={(unitId) => openChapterFromAnywhere(unitId, 'notes')}
          />
        </>
      )}

      {/* SUBJECT CHAPTER HUB (hash route #/hub/<subject>) */}
      {route.name === 'hub' && (
        <ErrorBoundary label="Study Hub">
          <Suspense fallback={null}>
            <SubjectHub
              subject={route.subject}
              onClose={goHome}
              onOpenHub={openHub}
              onOpenChapter={openChapterFromAnywhere}
              onOpenSubjectLab={openSubjectLabFromHub}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* QUESTION BANK PRACTICE (#/practice/<subject>) — separate from notes and labs */}
      {route.name === 'practice' && (
        <ErrorBoundary label="Question Bank">
          <Suspense fallback={null}>
            <PracticePage subject={route.subject} />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* QUESTION PAPERS (#/papers/<subject>) */}
      {route.name === 'papers' && (
        <ErrorBoundary label="Question Papers">
          <Suspense fallback={null}>
            <QuestionPapersPage subject={route.subject} />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* CHAPTER PAGE (hash route #/chapter/<unitId>/<notes|lab|quiz|video>) */}
      {route.name === 'chapter' && routeChapter && (
        <ErrorBoundary label="Chapter page">
          <Suspense fallback={null}>
            <ChapterPage
              chapter={routeChapter}
              tab={route.tab}
              onTab={(tab) => navigateHash(`#/chapter/${routeChapter.id}/${tab}`)}
              onClose={goHome}
              onOpenHub={openHub}
              onOpenSubjectLab={openSubjectLabFromHub}
              onOpenLesson={openLessonFromChapter}
              onOpenChapter={openChapterFromAnywhere}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* AI VIDEO LECTURE LIBRARY */}
      {libraryOpen && (
        <ErrorBoundary label="AI Video Library">
          <Suspense fallback={null}>
            <VideoLibrary
              key={`${libraryInitial.lessonId ?? 'grid'}-${libraryInitial.subject}`}
              initialLessonId={libraryInitial.lessonId}
              initialSubject={libraryInitial.subject}
              onClose={() => setLibraryOpen(false)}
              onOpenChapter={openChapterFromAnywhere}
            />
          </Suspense>
        </ErrorBoundary>
      )}

      {/* CONTENT SEARCH */}
      {searchOpen && (
        <Suspense fallback={null}>
          <ContentSearch
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onOpenChapter={(id) => openChapterFromAnywhere(id, 'notes')}
            onOpenLesson={(id) => openLessonFromChapter(id)}
            onOpenSubject={(id) => openSubject(id as SubjectId)}
          />
        </Suspense>
      )}

      {/* MASTERY DASHBOARD */}
      {masteryOpen && (
        <Suspense fallback={null}>
          <MasteryDashboard open={masteryOpen} onClose={() => setMasteryOpen(false)} mastered={mastered} />
        </Suspense>
      )}

      {/* QUIZ LAB MODAL */}
      {quizOpen && (
        <ErrorBoundary label="Quiz Lab">
          <Suspense fallback={null}>
            <QuizModal initialFilter={quizOpen} onClose={() => setQuizOpen(null)} />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
}
