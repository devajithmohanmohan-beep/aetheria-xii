import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUp,
  Highlighter,
  Home,
  Mic,
  Play,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { BuddyState } from '../components/BuddyOverlay';
import { NarratorEngine } from '../voice/narratorEngine';
import { MuseVoiceListener, type ListenerState } from './museVoiceListener';
import { PART_NAMES, answerDoubt, type DoubtSource, type MuseAnswer, type MuseContext } from './museAnswer';

type Phase = 'idle' | 'listening' | 'thinking' | 'answered';
export type MuseMode = 'roam' | 'ledge' | 'corner' | 'quiet';
export type MusePose = 'idle' | 'walk' | 'wave' | 'point' | 'think' | 'cheer' | 'perch' | 'listen' | 'talk';

interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

/** Compact character footprint (all limbs included; never a dot or a corner badge). */
const CW = 70;
const CH = 98;
const PANEL_W = 344;
const PANEL_H = 430;
const PREF_KEY = 'aetheria_muse_prefs_v1';

const overlapArea = (a: Rect, b: Rect): number => {
  const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
  const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
  return w > 0 && h > 0 ? w * h : 0;
};

/** Content Muse must never cover: equations, answers, captions, controls, text cards. */
const PROTECTED_SELECTOR = [
  '.katex',
  '.mathtext',
  '.cq-opt',
  '.cq-weak-retry',
  '.stage-captions',
  '.stage-formula',
  '.stage-controls',
  '.stage-arc',
  '.sim-canvas',
  '.chapter-text',
  '.formula-sheet-card',
  '.solved-card',
  '.solved-step',
  '.player-hook',
  '.player-controls',
  '.screen-subtitles',
  '.hub-tabs',
  '.hub-topbar',
  '.practice-filters',
  '.practice-telemetry',
  '.practice-chapters',
  '.pq-options',
  '.pq-question',
  '.pq-feedback',
  '.pq-numeric',
  '.pq-model',
  '.library-head',
  'input',
  'select',
  'textarea',
].join(', ');

/** Cards and rails Muse can walk along. */
const LEDGE_SELECTOR = [
  '.hub-card',
  '.note-card',
  '.studio-stage',
  '.hub-tabs',
  '.player-screen',
  '.cq-card',
  '.practice-filters',
  '.practice-hero',
  '.pq-card',
  '.hub-downloads',
  '.player-tabbody',
  '.practice-telemetry',
].join(', ');

/** Active lesson visuals Muse points at while explaining. */
const EXPLAIN_SELECTOR = [
  '.katex',
  '.sim-canvas',
  '.stage-captions',
  '.formula-sheet-card',
  '.solved-card',
  '.cq-question',
  '.stage-formula',
  '.lesson-canvas',
  '.pq-question',
  '.hub-card .note-points',
].join(', ');

interface Props {
  /** Doubt source: chapter hub data or the open AI Video Library lesson. */
  source: DoubtSource;
  accent: string;
  soft: string;
  /** Short context label, for example "CHEMISTRY · U02". */
  contextLabel: string;
  /** Unique id of the open chapter or lesson. Resets voice and recognition when it changes. */
  sourceId: string;
  /** Current guidance written by the chapter page or video player. */
  state: BuddyState;
  /** Live lesson context: elapsed seconds, playing flag and current segment title. */
  stage: { t: number; playing: boolean; segmentTitle: string };
  tab: string;
  /** Contextual tutor brain input: part of the 5-part lesson, equations, mistakes, mastery. */
  context?: MuseContext;
  onPauseLesson: () => void;
  onResumeLesson: () => void;
  onHighlight: (term: string) => void;
  /** Optional ref the host can use to trigger a doubt programmatically ("Ask Buddy on this scene"). */
  askRef?: React.MutableRefObject<((q: string) => void) | null>;
}

interface Prefs {
  mode: MuseMode;
  alwaysListen: boolean;
}

const loadPrefs = (): Prefs => {
  const fallback: Prefs = {
    mode: 'corner',
    alwaysListen: false,
  };
  try {
    const raw = localStorage.getItem(PREF_KEY);
    if (!raw) return fallback;
    const p = JSON.parse(raw) as Partial<Prefs>;
    const mode: MuseMode = p.mode === 'ledge' || p.mode === 'corner' || p.mode === 'quiet' || p.mode === 'roam' ? p.mode : fallback.mode;
    return { mode, alwaysListen: Boolean(p.alwaysListen) };
  } catch {
    return fallback;
  }
};

function chime(kind: 'listen' | 'answer'): void {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const now = ctx.currentTime;
    const notes = kind === 'listen' ? [660, 880] : [784, 988];
    notes.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0.0001, now + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.06, now + i * 0.11 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.34);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.11);
      osc.stop(now + i * 0.11 + 0.4);
    });
    window.setTimeout(() => void ctx.close().catch(() => undefined), 1100);
  } catch {
    // Sound is a soft extra; ignore blocked audio contexts.
  }
}

/* ================================================================ Muse component */
export const Muse: React.FC<Props> = ({
  source,
  accent,
  soft,
  contextLabel,
  sourceId,
  state,
  stage,
  tab,
  context,
  onPauseLesson,
  onResumeLesson,
  onHighlight,
  askRef,
}) => {
  const initialPrefs = useMemo(loadPrefs, []);
  const [mode, setMode] = useState<MuseMode>(initialPrefs.mode);
  const [alwaysListen, setAlwaysListen] = useState(initialPrefs.alwaysListen);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [phase, setPhase] = useState<Phase>('idle');
  const [transcript, setTranscript] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<MuseAnswer | null>(null);
  const [listenerState, setListenerState] = useState<ListenerState>('idle');
  const [speakOn, setSpeakOn] = useState(true);
  const [input, setInput] = useState('');
  const [pos, setPos] = useState(() => ({
    x: Math.max(10, (typeof window !== 'undefined' ? window.innerWidth : 1280) - CW - 26),
    y: Math.max(80, (typeof window !== 'undefined' ? window.innerHeight : 800) - CH - 30),
  }));
  const [facing, setFacing] = useState(1);
  const [moving, setMoving] = useState(false);
  const [pointing, setPointing] = useState(false);
  const [greeting, setGreeting] = useState(true);
  const [selPrompt, setSelPrompt] = useState<{ x: number; y: number; text: string } | null>(null);
  const [viewport, setViewport] = useState(() => ({ w: typeof window !== 'undefined' ? window.innerWidth : 1280, h: typeof window !== 'undefined' ? window.innerHeight : 800 }));

  /* ---------- refs (read by the movement loop and voice listener) ---------- */
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listenerRef = useRef<MuseVoiceListener | null>(null);
  const narratorRef = useRef<NarratorEngine | null>(null);
  if (!narratorRef.current) narratorRef.current = new NarratorEngine({ rate: 0.98 });

  const expandedRef = useRef(expanded);
  expandedRef.current = expanded;
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const speakOnRef = useRef(speakOn);
  speakOnRef.current = speakOn;
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const stagePlayingRef = useRef(stage.playing);
  stagePlayingRef.current = stage.playing;
  const stageTRef = useRef(stage.t);
  stageTRef.current = stage.t;
  const contextRef = useRef(context);
  contextRef.current = context;
  const sourceRef = useRef(source);
  sourceRef.current = source;
  const posRef = useRef(pos);
  posRef.current = pos;
  const targetRef = useRef<{ x: number; y: number } | null>(null);
  const facingRef = useRef(1);
  const facingStateRef = useRef(1);
  const pointingRef = useRef(false);
  const nextGoalRef = useRef(0);
  const nextMeasureRef = useRef(0);
  const protectedRef = useRef<Rect[]>([]);
  const retargetRef = useRef(true);
  const pointModeRef = useRef(false);
  const listenerStateRef = useRef(listenerState);
  listenerStateRef.current = listenerState;
  const alwaysListenRef = useRef(alwaysListen);
  alwaysListenRef.current = alwaysListen;
  const greetingRef = useRef(greeting);
  greetingRef.current = greeting;

  const support = useMemo(() => {
    if (typeof window === 'undefined') return { speech: false, synth: false };
    const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown; speechSynthesis?: unknown };
    return { speech: Boolean(w.SpeechRecognition || w.webkitSpeechRecognition), synth: Boolean(w.speechSynthesis) };
  }, []);

  /* ---------- save preferences ---------- */
  useEffect(() => {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify({ mode, alwaysListen }));
    } catch {
      // ignore
    }
  }, [mode, alwaysListen]);

  /* ---------- text-selection "Ask Buddy" prompt ---------- */
  useEffect(() => {
    const onSel = () => {
      const sel = window.getSelection();
      const text = sel?.toString().trim() ?? '';
      if (text.length < 4) {
        setSelPrompt(null);
        return;
      }
      try {
        const range = sel!.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) {
          setSelPrompt(null);
          return;
        }
        setSelPrompt({ x: rect.left + rect.width / 2, y: rect.top, text });
      } catch {
        setSelPrompt(null);
      }
    };
    document.addEventListener('selectionchange', onSel);
    return () => document.removeEventListener('selectionchange', onSel);
  }, []);

  /* ---------- keyboard shortcut: Ctrl/Cmd+Shift+D opens Muse doubt ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'd' || e.key === 'D')) {
        e.preventDefault();
        setExpanded(true);
        expandedRef.current = true;
        setPhase('listening');
        setTranscript('');
        onPauseLesson();
        chime('listen');
        window.setTimeout(() => inputRef.current?.focus(), 80);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onPauseLesson]);

  /* ---------- resize tracking for menu clamping + re-target ---------- */
  useEffect(() => {
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
      retargetRef.current = true;
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  /* ---------- greeting wave on mount and when the source changes ---------- */
  useEffect(() => {
    setGreeting(true);
    const id = window.setTimeout(() => setGreeting(false), 2300);
    return () => window.clearTimeout(id);
  }, [sourceId]);

  /* ---------- free-roam movement engine (setInterval, no rAF) ---------- */
  const measureProtected = useCallback((): Rect[] => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const list: Rect[] = [];
    document.querySelectorAll(PROTECTED_SELECTOR).forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      if (r.bottom <= 68 || r.top >= vh || r.right <= 0 || r.left >= vw) return;
      list.push({ left: r.left, top: r.top, right: r.right, bottom: r.bottom });
    });
    return list;
  }, []);

  const isClear = useCallback((x: number, y: number, w: number, h: number, prot: Rect[]): boolean => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (x < 6 || y < 66 || x + w > vw - 6 || y + h > vh - 6) return false;
    const r: Rect = { left: x, top: y, right: x + w, bottom: y + h };
    for (const p of prot) {
      if (
        overlapArea(r, { left: p.left - 4, top: p.top - 4, right: p.right + 4, bottom: p.bottom + 4 }) > 0
      ) {
        return false;
      }
    }
    return true;
  }, []);

  const findSpot = useCallback((prot: Rect[], w: number, h: number, preferCenter: boolean): { x: number; y: number } => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const minX = 8;
    const maxX = Math.max(minX, vw - w - 8);
    const minY = 68;
    const maxY = Math.max(minY, vh - h - 10);
    const clear: { x: number; y: number }[] = [];
    let best = { x: maxX, y: maxY };
    let bestScore = Infinity;
    for (let y = minY; y <= maxY; y += 26) {
      for (let x = minX; x <= maxX; x += 26) {
        const r: Rect = { left: x, top: y, right: x + w, bottom: y + h };
        let s = 0;
        for (const p of prot) {
          s += overlapArea(r, { left: p.left - 4, top: p.top - 4, right: p.right + 4, bottom: p.bottom + 4 });
        }
        if (s < bestScore) {
          bestScore = s;
          best = { x, y };
        }
        if (s === 0) clear.push({ x, y });
      }
    }
    if (!clear.length) return best;
    if (preferCenter) {
      const cx = vw / 2 - w / 2;
      const cy = vh / 2 - h / 2;
      clear.sort((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy));
      const top = clear.slice(0, Math.min(8, clear.length));
      return top[Math.floor(Math.random() * top.length)];
    }
    return clear[Math.floor(Math.random() * clear.length)];
  }, []);

  const cornerSpot = useCallback((prot: Rect[], w: number, h: number): { x: number; y: number } => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = vw < 700 ? 8 : 14;
    const topSafe = vw < 700 ? 70 : 76;
    const corners = [
      { x: vw - w - margin, y: vh - h - margin },
      { x: margin, y: vh - h - margin },
      { x: vw - w - margin, y: topSafe },
      { x: margin, y: topSafe },
    ];
    let best = corners[0];
    let bestScore = Infinity;
    for (const c of corners) {
      if (!isClear(c.x, c.y, w, h, [])) {
        // still evaluate overlap; off-screen corners are never chosen
        const r: Rect = { left: c.x, top: c.y, right: c.x + w, bottom: c.y + h };
        if (c.x < 0 || c.y < 0 || c.x + w > vw || c.y + h > vh) continue;
        void r;
      }
      const r: Rect = { left: c.x, top: c.y, right: c.x + w, bottom: c.y + h };
      let s = 0;
      for (const p of prot) s += overlapArea(r, p);
      if (s < bestScore) {
        bestScore = s;
        best = c;
      }
    }
    if (bestScore === 0 || w > CW + 10) return best;
    // Character only: scan the vertical edges for an open gap.
    for (const x of [vw - w - margin, margin]) {
      for (let y = topSafe; y <= vh - h - margin; y += 30) {
        if (isClear(x, y, w, h, prot)) return { x, y };
      }
    }
    return best;
  }, [isClear]);

  const ledgePoint = useCallback((prot: Rect[], cur: { x: number; y: number }): { x: number; y: number } | null => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const pts: { x: number; y: number }[] = [];
    document.querySelectorAll(LEDGE_SELECTOR).forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width < 170 || r.height < 44) return;
      if (r.bottom < 80 || r.top > vh || r.right < 0 || r.left > vw) return;
      const rows = [r.top - CH + 10, r.bottom - CH + 2];
      for (const y of rows) {
        for (let x = r.left + 8; x <= r.right - CW - 8; x += 54) {
          if (isClear(x, y, CW, CH, prot)) pts.push({ x, y });
        }
      }
    });
    if (!pts.length) return null;
    const far = pts.filter((p) => Math.hypot(p.x - cur.x, p.y - cur.y) > 70);
    const pool = far.length ? far : pts;
    return pool[Math.floor(Math.random() * pool.length)];
  }, [isClear]);

  const explainPoint = useCallback((prot: Rect[], cur: { x: number; y: number }): { x: number; y: number } | null => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const els: Rect[] = [];
    document.querySelectorAll(EXPLAIN_SELECTOR).forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width < 28 || r.height < 18) return;
      if (r.bottom <= 78 || r.top >= vh - 20 || r.right <= 0 || r.left >= vw) return;
      if (r.top > vh - 40 || r.left > vw - 20) return;
      els.push({ left: r.left, top: r.top, right: r.right, bottom: r.bottom });
    });
    if (!els.length) return null;
    const pool = els.sort((a, b) => (b.right - b.left) * (b.bottom - b.top) - (a.right - a.left) * (a.bottom - a.top)).slice(0, 12);
    const r = pool[Math.floor(Math.random() * pool.length)];
    const cy = Math.max(70, Math.min(vh - CH - 10, r.top + Math.min(150, Math.max(0, (r.bottom - r.top) / 2 - CH / 2))));
    const candidates = [
      { x: r.left - CW - 16, y: cy },
      { x: r.right + 16, y: cy },
      { x: Math.max(8, Math.min(vw - CW - 8, (r.left + r.right) / 2 - CW / 2)), y: r.bottom + 8 },
      { x: Math.max(8, Math.min(vw - CW - 8, (r.left + r.right) / 2 - CW / 2)), y: r.top - CH - 10 },
    ];
    for (const c of candidates) {
      if (isClear(c.x, c.y, CW, CH, prot)) {
        const elCenter = (r.left + r.right) / 2;
        facingRef.current = elCenter >= c.x + CW / 2 ? 1 : -1;
        return c;
      }
    }
    facingRef.current = r.left >= cur.x ? 1 : -1;
    return findSpot(prot, CW, CH, false);
  }, [findSpot, isClear]);

  useEffect(() => {
    let last = performance.now();
    let movedRef = false;
    const setMovingSafe = (v: boolean) => {
      if (movedRef !== v) {
        movedRef = v;
        setMoving(v);
      }
    };

    const timer = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min(0.12, (now - last) / 1000);
      last = now;
      if (now > nextMeasureRef.current) {
        protectedRef.current = measureProtected();
        nextMeasureRef.current = now + 380;
      }
      const prot = protectedRef.current;
      const cur = posRef.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isExpanded = expandedRef.current;
      const curMode = modeRef.current;
      const curPhase = phaseRef.current;

      // Retarget when the panel opens, the lesson changes, or the window resizes.
      if (retargetRef.current) {
        retargetRef.current = false;
        targetRef.current = null;
        nextGoalRef.current = 0;
      }

      // Expanded panel: move to a clear spot for the card, then stay steady.
      if (isExpanded) {
        const w = Math.min(PANEL_W, vw - 16);
        const h = Math.min(PANEL_H, vh * 0.66);
        if (!targetRef.current) {
          targetRef.current = findSpot(prot, w, h, true);
        }
        const goal = targetRef.current;
        const dx = goal.x - cur.x;
        const dy = goal.y - cur.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 3) {
          const step = Math.min(dist, 520 * dt);
          const nx = cur.x + (dx / dist) * step;
          const ny = cur.y + (dy / dist) * step;
          posRef.current = { x: nx, y: ny };
          setPos(posRef.current);
          setMovingSafe(true);
        } else {
          setMovingSafe(false);
        }
        setPointing(false);
        return;
      }

      let goal = targetRef.current;
      const distToGoal = goal ? Math.hypot(goal.x - cur.x, goal.y - cur.y) : 0;
      const arrived = !goal || distToGoal < 5;

      if (arrived) {
        setMovingSafe(false);
        if (curPhase === 'listening' || curPhase === 'thinking' || curPhase === 'answered') {
          // Doubt intercept: wait at the clear mid-viewport spot.
          return;
        }
        if (now < nextGoalRef.current) return;
        // Choose the next locomotion target.
        if (curMode === 'corner' || curMode === 'quiet') {
          const spot = cornerSpot(prot, CW, CH);
          targetRef.current = spot;
          faceToward(cur, spot);
        } else if (curMode === 'ledge') {
          const spot = ledgePoint(prot, cur);
          if (spot) {
            targetRef.current = spot;
            setPointing(false);
          } else {
            const fallback = cornerSpot(prot, CW, CH);
            targetRef.current = fallback;
          }
        } else if (stagePlayingRef.current || pointModeRef.current) {
          const spot = explainPoint(prot, cur);
          if (spot) {
            targetRef.current = spot;
            pointModeRef.current = true;
          } else {
            targetRef.current = findSpot(prot, CW, CH, false);
          }
        } else {
          // Free roam: hop to open whitespace across the entire viewport.
          let spot = findSpot(prot, CW, CH, false);
          for (let k = 0; k < 6; k++) {
            const probe = findSpot(prot, CW, CH, false);
            if (Math.hypot(probe.x - cur.x, probe.y - cur.y) > 120) {
              spot = probe;
              break;
            }
          }
          targetRef.current = spot;
          setPointing(false);
          facingRef.current = spot.x >= cur.x ? 1 : -1;
        }
        nextGoalRef.current = now + 500 + Math.random() * 1100;
        return;
      }

      if (goal) {
        const dx = goal.x - cur.x;
        const dy = goal.y - cur.y;
        const speed = curMode === 'ledge' ? 108 : 155;
        const step = Math.min(distToGoal, speed * dt);
        const nx = Math.max(6, Math.min(vw - CW - 6, cur.x + (dx / distToGoal) * step));
        const ny = Math.max(64, Math.min(vh - CH - 6, cur.y + (dy / distToGoal) * step));
        if (Math.abs(dx) > 1) {
          const f = dx >= 0 ? 1 : -1;
          if (facingRef.current !== f && curMode !== 'roam' && curPhase === 'idle') {
            facingRef.current = f;
          }
        }
        posRef.current = { x: nx, y: ny };
        setPos(posRef.current);
        setMovingSafe(true);
        const nearExplain = pointModeRef.current && distToGoal < 120;
        if (nearExplain !== pointingRef.current) {
          pointingRef.current = nearExplain;
          setPointing(nearExplain);
        }
        if (curMode === 'roam' && curPhase === 'idle' && !stagePlayingRef.current) {
          const f = dx >= 0 ? 1 : -1;
          if (facingRef.current !== f) facingRef.current = f;
        }
      }

      if (facingRef.current !== facingStateRef.current) {
        facingStateRef.current = facingRef.current;
        setFacing(facingRef.current);
      }
    }, 60);

    return () => window.clearInterval(timer);
  }, [measureProtected, findSpot, cornerSpot, ledgePoint, explainPoint]);

  const faceToward = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    facingRef.current = to.x >= from.x ? 1 : -1;
  };

  // Clamp facing state into the loop as well.
  useEffect(() => {
    facingRef.current = facing;
    facingStateRef.current = facing;
  }, [facing]);

  /* ---------- panel open/close triggers retarget ---------- */
  useEffect(() => {
    retargetRef.current = true;
    pointModeRef.current = false;
    pointingRef.current = false;
    setPointing(false);
    if (expanded) {
      const w = Math.min(PANEL_W, window.innerWidth - 16);
      const h = Math.min(PANEL_H, window.innerHeight * 0.66);
      const prot = measureProtected();
      protectedRef.current = prot;
      targetRef.current = findSpot(prot, w, h, true);
    } else {
      targetRef.current = null;
    }
  }, [expanded, tab, sourceId, measureProtected, findSpot]);

  // When the lesson starts playing, walk beside the active visual to point at it.
  useEffect(() => {
    if (stage.playing && !expanded && (mode === 'roam' || mode === 'ledge')) {
      pointModeRef.current = true;
      targetRef.current = null;
      nextGoalRef.current = 0;
    }
    if (!stage.playing) {
      pointModeRef.current = false;
    }
  }, [stage.playing, expanded, mode]);

  /* -------------------- Doubt handling -------------------- */
  const lastAskAtRef = useRef(0);
  const ask = useCallback(
    (raw: string) => {
      const q = raw.trim();
      if (!q) return;
      // Rate-limit doubt calls so rapid input cannot spam the companion or crash it.
      const now = Date.now();
      if (phaseRef.current === 'thinking') return;
      if (now - lastAskAtRef.current < 700) return;
      lastAskAtRef.current = now;
      onPauseLesson();
      setQuestion(q);
      setTranscript('');
      // Local cache for instant repeat answers.
      const cacheKey = `aetheria_muse_cache_v1_${sourceId}`;
      let cached: MuseAnswer | null = null;
      try {
        const rawCache = localStorage.getItem(cacheKey);
        if (rawCache) {
          const map = JSON.parse(rawCache) as Record<string, MuseAnswer>;
          cached = map[q.toLowerCase()] ?? null;
        }
      } catch {
        cached = null;
      }
      if (cached) {
        setAnswer(cached);
        setPhase('answered');
        chime('answer');
        if (speakOnRef.current) narratorRef.current?.say(cached.answer);
        return;
      }
      setPhase('thinking');
      window.setTimeout(() => {
        const res = answerDoubt(sourceRef.current, q, contextRef.current);
        setAnswer(res);
        setPhase('answered');
        chime('answer');
        if (speakOnRef.current) narratorRef.current?.say(res.answer);
        // Store in cache for instant repeat.
        try {
          const rawCache = localStorage.getItem(cacheKey);
          const map = rawCache ? (JSON.parse(rawCache) as Record<string, MuseAnswer>) : {};
          map[q.toLowerCase()] = res;
          const keys = Object.keys(map);
          if (keys.length > 40) delete map[keys[0]];
          localStorage.setItem(cacheKey, JSON.stringify(map));
        } catch {
          // ignore storage errors
        }
      }, 220);
    },
    [onPauseLesson]
  );

  // Expose the doubt trigger to the host (e.g. "Ask Buddy on this scene" buttons).
  useEffect(() => {
    if (askRef) askRef.current = ask;
    return () => {
      if (askRef) askRef.current = null;
    };
  }, [ask, askRef]);

  const enterListening = useCallback((expandedNow = true) => {
    onPauseLesson();
    setExpanded(expandedNow);
    expandedRef.current = expandedNow;
    setPhase('listening');
    setAnswer(null);
    setTranscript('');
    chime('listen');
    window.setTimeout(() => {
      if (!support.speech) inputRef.current?.focus();
    }, 80);
  }, [onPauseLesson, support.speech]);

  // Continuous wake-phrase listener. It also powers the mic button.
  useEffect(() => {
    if (!support.speech) return;
    const listener = new MuseVoiceListener({
      lang: 'en-IN',
      onTranscript: (r) => setTranscript(r.transcript),
      onState: (s) => setListenerState(s),
      onWake: (q, ctx) => {
        if (phaseRef.current === 'listening' && !q) return;
        if (!q) {
          // Wake phrase alone: open the panel and wait for the next sentence.
          setExpanded(true);
          expandedRef.current = true;
          setPhase('listening');
          setTranscript(ctx.raw);
          onPauseLesson();
          chime('listen');
          window.setTimeout(() => inputRef.current?.focus(), 120);
          return;
        }
        setExpanded(true);
        expandedRef.current = true;
        ask(q);
      },
    });
    listenerRef.current = listener;
    listener.start();
    return () => {
      listener.stop();
      listenerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [support.speech, tab, sourceId]);

  // Always Listen: softly re-open the mic when Muse is idle, so any sentence is a doubt.
  useEffect(() => {
    if (!alwaysListen || !support.speech) return;
    const id = window.setInterval(() => {
      if (phaseRef.current === 'idle' && !expandedRef.current && listenerStateRef.current === 'idle') {
        listenerRef.current?.captureOnce();
      }
    }, 8000);
    return () => window.clearInterval(id);
  }, [alwaysListen, support.speech]);

  // Soft voice for the current tab guidance (speaks when Buddy state changes and Muse is not answering a doubt).
  const lastGuidanceRef = useRef('');
  useEffect(() => {
    if (!state.speakKey || state.speakKey === lastGuidanceRef.current) return;
    lastGuidanceRef.current = state.speakKey;
    if (phaseRef.current !== 'idle' || stage.playing || !speakOnRef.current || modeRef.current === 'quiet') return;
    if (!state.text) return;
    narratorRef.current?.say(state.text, { rate: 0.97 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.speakKey]);

  useEffect(() => {
    return () => {
      narratorRef.current?.stop();
    };
  }, []);

  const micClick = () => {
    if (!support.speech) {
      setExpanded(true);
      expandedRef.current = true;
      setPhase('listening');
      window.setTimeout(() => inputRef.current?.focus(), 80);
      return;
    }
    enterListening();
    window.setTimeout(() => listenerRef.current?.captureOnce(), 140);
  };

  const submitText = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setInput('');
    setExpanded(true);
    expandedRef.current = true;
    ask(q);
  };

  const resumeLesson = () => {
    narratorRef.current?.stop();
    setExpanded(false);
    expandedRef.current = false;
    setPhase('idle');
    setMenuOpen(false);
    retargetRef.current = true;
    onResumeLesson();
  };

  const highlight = () => {
    if (!answer) return;
    onHighlight(answer.term);
    narratorRef.current?.stop();
  };

  const minimize = () => {
    listenerRef.current?.stop();
    narratorRef.current?.stop();
    setExpanded(false);
    expandedRef.current = false;
    setPhase('idle');
    setMenuOpen(false);
    retargetRef.current = true;
  };

  const pickMode = (next: MuseMode) => {
    setMode(next);
    setMenuOpen(false);
    targetRef.current = null;
    nextGoalRef.current = 0;
    retargetRef.current = true;
  };

  const listening = phase === 'listening' || listenerState === 'capturing';
  const showPanel = expanded;
  const partIndex = Math.max(1, Math.min(5, context?.partIndex ?? 1));
  const partName = PART_NAMES[partIndex - 1];

  // Pose is derived from speech, locomotion and mode (never a static sphere).
  let pose: MusePose = 'idle';
  if (greeting) pose = 'wave';
  else if (phase === 'listening') pose = 'listen';
  else if (phase === 'thinking') pose = 'think';
  else if (phase === 'answered') pose = 'talk';
  else if (moving) pose = 'walk';
  else if (pointing) pose = 'point';
  else if (mode === 'ledge' || mode === 'corner' || mode === 'quiet') pose = 'perch';

  // Pill + menu positions (fixed, clamped to the viewport).
  const vw = viewport.w;
  const vh = viewport.h;
  const pillLeft = Math.max(8, Math.min(vw - 122, pos.x + CW / 2 - 52));
  const pillBelow = pos.y + CH + 4;
  const pillTop = pillBelow + 30 < vh ? pillBelow : Math.max(66, pos.y - 30);
  const menuW = 168;
  const menuH = 214;
  const menuLeft = Math.max(8, Math.min(vw - menuW - 8, pos.x + CW / 2 - menuW / 2));
  const menuTop = pillTop + 30 + menuH < vh ? pillTop + 30 : Math.max(66, pillTop - menuH - 6);

  const modeLabel: Record<MuseMode, string> = {
    roam: 'Free Roam',
    ledge: 'Ledge Walk',
    corner: 'Corner Lock',
    quiet: 'Quiet Mode',
  };

  const character = (size: number, p: MusePose) => (
    <MuseCharacter pose={p} facing={size > 66 ? facing : 1} size={size} accent={accent} />
  );

  return createPortal(
    <>
      <div
        className={`muse-dock ${showPanel ? 'expanded' : 'compact'} ${listening ? 'listening' : ''} ${stage.playing ? 'in-lesson' : ''} ${mode === 'quiet' ? 'quiet' : ''}`}
        style={
          {
            left: pos.x,
            top: pos.y,
            '--muse-accent': accent,
            '--muse-soft': soft,
          } as React.CSSProperties
        }
        data-dock={showPanel ? 'panel' : mode}
        data-phase={phase}
        data-pose={pose}
      >
        {showPanel ? (
          <div className="muse-panel" role="dialog" aria-label="Muse doubt companion">
            <div className="muse-panel-head">
              <div className="muse-panel-id">
                {character(54, listening ? 'listen' : phase === 'answered' ? 'talk' : 'wave')}
                <div>
                  <strong>Muse</strong>
                  <span>{listening ? 'Listening…' : phase === 'answered' ? 'Answered' : phase === 'thinking' ? 'Thinking…' : 'Doubt companion'}</span>
                </div>
              </div>
              <div className="muse-panel-ctrls">
                <button
                  className="muse-ctrl"
                  onClick={() => {
                    const n = !speakOn;
                    setSpeakOn(n);
                    if (!n) narratorRef.current?.stop();
                  }}
                  title={speakOn ? 'Mute Muse voice' : 'Unmute Muse voice'}
                  aria-pressed={speakOn}
                >
                  {speakOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
                </button>
                <button className="muse-ctrl" onClick={minimize} title="Minimize Muse" aria-label="Minimize Muse">
                  <X size={14} />
                </button>
              </div>
            </div>

            <div className="muse-context">
              <span>{contextLabel}</span>
              <span>Part {partIndex}/5 · {partName}</span>
              <span>{Math.floor(stage.t / 60)}:{String(Math.floor(stage.t % 60)).padStart(2, '0')}</span>
            </div>

            {phase === 'listening' && (
              <div className="muse-listening-box">
                <span className="muse-listening-ring" aria-hidden="true" />
                <div>
                  <strong>Listening…</strong>
                  <p>
                    {support.speech
                      ? transcript
                        ? `“${transcript}”`
                        : 'Say your doubt. Example: “Muse, why does the cell EMF change with concentration?”'
                      : 'Voice input is not supported in this browser. Type your doubt below.'}
                  </p>
                </div>
              </div>
            )}

            {phase !== 'listening' && (
              <div className="muse-message">
                {phase === 'answered' && answer ? (
                  <>
                    <p className="muse-question">You asked: {question}</p>
                    <p className="muse-answer">{answer.answer}</p>
                    {answer.detail.length > 0 && (
                      <ul className="muse-detail">
                        {answer.detail.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <>
                    <p className="muse-answer">{state.text || `Ask me a doubt about ${source.title}.`}</p>
                    {state.detail && state.detail.length > 0 && (
                      <ul className="muse-detail">
                        {state.detail.filter(Boolean).map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
                {phase === 'thinking' && (
                  <p className="muse-thinking">
                    <Sparkles size={12} /> Checking the chapter notes…
                  </p>
                )}
              </div>
            )}

            {phase === 'answered' && (
              <div className="muse-actions">
                <button className="muse-action primary" onClick={resumeLesson}>
                  <Play size={13} /> Resume Lesson
                </button>
                <button className="muse-action" onClick={highlight}>
                  <Highlighter size={13} /> Show Visual Highlight
                </button>
                <div className="muse-chips" role="group" aria-label="Quick follow-ups">
                  <button className="muse-chip" onClick={() => ask('Explain simpler')}>Simpler</button>
                  <button className="muse-chip" onClick={() => ask('Give an analogy')}>Analogy</button>
                  <button className="muse-chip" onClick={() => ask('Step by step')}>Step-by-step</button>
                  <button className="muse-chip" onClick={() => ask('Quiz me')}>Quiz me</button>
                </div>
              </div>
            )}

            <form className="muse-ask" onSubmit={submitText}>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Or type your doubt here…"
                aria-label="Type your doubt for Muse"
              />
              <button className="muse-ask-send" type="submit" aria-label="Send doubt to Muse" disabled={!input.trim()}>
                <Send size={13} />
              </button>
            </form>
            <p className="muse-hint">
              Wake phrase: <code>“I have a doubt”</code> or <code>“Muse, doubt”</code>. Try <code>“hint”</code> for a
              micro-hint.
              {support.speech
                ? ` Mic is ${listenerState === 'denied' ? 'blocked — allow microphone access or type below' : listenerState === 'unsupported' ? 'unsupported — type below' : 'listening in this tab'}.`
                : ' Voice input is unavailable here — use the text box.'}
            </p>
          </div>
        ) : (
          <div className="muse-mini-wrap">
            <button
              className={`muse-char-btn ${listening ? 'listening' : ''}`}
              onClick={() => {
                setExpanded(true);
                expandedRef.current = true;
                setMenuOpen(false);
              }}
              aria-label="Open Muse doubt companion"
              title="Muse — ask a doubt"
            >
              {character(70, pose)}
              {listening && <span className="muse-ring" aria-hidden="true" />}
            </button>
            <button className="muse-mic-quick" onClick={micClick} aria-label="Talk to Muse" title="I have a doubt — talk to Muse">
              <Mic size={14} />
            </button>
          </div>
        )}
      </div>

      {/* ---------- Mode pill + menu (only while compact) ---------- */}
      {!showPanel && (
        <>
          <button
            className={`muse-mode-pill ${mode === 'quiet' ? 'quiet' : ''}`}
            style={{ left: pillLeft, top: pillTop, '--muse-accent': accent } as React.CSSProperties}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            title="Muse movement modes"
          >
            <span className="muse-mode-dot" aria-hidden="true" />
            {mode === 'quiet' ? 'Quiet' : modeLabel[mode]}
          </button>
          {menuOpen && (
            <div className="muse-mode-menu" role="menu" aria-label="Muse movement modes" style={{ left: menuLeft, top: menuTop, '--muse-accent': accent } as React.CSSProperties}>
              <div className="muse-mode-menu-head">Muse modes</div>
              {(['roam', 'ledge', 'corner', 'quiet'] as MuseMode[]).map((m) => (
                <button
                  key={m}
                  role="menuitemradio"
                  aria-checked={mode === m}
                  className={`muse-mode-item ${mode === m ? 'active' : ''}`}
                  onClick={() => pickMode(m)}
                >
                  {m === 'roam' && <Sparkles size={13} />}
                  {m === 'ledge' && <ArrowUp size={13} />}
                  {m === 'corner' && <Home size={13} />}
                  {m === 'quiet' && <VolumeX size={13} />}
                  {modeLabel[m]}
                </button>
              ))}
              <button
                role="menuitemcheckbox"
                aria-checked={alwaysListen}
                className={`muse-mode-item ${alwaysListen ? 'active' : ''}`}
                onClick={() => setAlwaysListen((v) => !v)}
              >
                <Mic size={13} /> Always Listen
              </button>
            </div>
          )}
        </>
      )}
      {selPrompt && (
        <button
          className="muse-sel-ask"
          style={{ left: selPrompt.x, top: Math.max(8, selPrompt.y - 34) }}
          onClick={() => {
            const t = selPrompt.text;
            setSelPrompt(null);
            window.getSelection()?.removeAllRanges();
            setExpanded(true);
            expandedRef.current = true;
            ask(t);
          }}
        >
          <Sparkles size={12} /> Ask Buddy
        </button>
      )}
    </>,
    document.body
  );
};

/* ================================================================ Articulated Muse character */
export const MuseCharacter: React.FC<{ pose?: MusePose; facing?: number; size?: number; accent?: string }> = ({
  pose = 'idle',
  facing = 1,
  size = 70,
  accent = '#38bdf8',
}) => {
  const h = Math.round((size * 164) / 120);
  return (
    <span
      className="muse-char"
      data-pose={pose}
      style={{ width: size, height: h, '--muse-accent': accent } as React.CSSProperties}
    >
      <svg viewBox="0 0 120 164" width={size} height={h} role="img" aria-label="Muse, the articulated study companion">
        <defs>
          <radialGradient id="museFace" cx="42%" cy="34%" r="72%">
            <stop offset="0%" stopColor="#fff5ec" />
            <stop offset="70%" stopColor="#ffe0c9" />
            <stop offset="100%" stopColor="#f4bfa2" />
          </radialGradient>
          <linearGradient id="museHair" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b4a72" />
            <stop offset="55%" stopColor="#1d2748" />
            <stop offset="100%" stopColor="#0d1328" />
          </linearGradient>
          <linearGradient id="museOutfit" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor={accent} />
            <stop offset="100%" stopColor="#14213f" />
          </linearGradient>
          <linearGradient id="museLimb" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a3a63" />
            <stop offset="100%" stopColor="#101a33" />
          </linearGradient>
        </defs>

        <ellipse className="muse-shadow" cx="60" cy="157" rx="30" ry="5.5" fill="rgba(0,0,0,0.42)" />

        <g transform={facing < 0 ? 'translate(120 0) scale(-1 1)' : undefined}>
          {/* articulated legs + feet */}
          <g className="muse-leg muse-leg-l">
            <rect x="43" y="114" width="11" height="31" rx="5.5" fill="url(#museLimb)" />
            <ellipse className="muse-foot" cx="46" cy="149" rx="10" ry="5.5" fill="#0b1327" stroke={accent} strokeWidth="1.4" />
          </g>
          <g className="muse-leg muse-leg-r">
            <rect x="66" y="114" width="11" height="31" rx="5.5" fill="url(#museLimb)" />
            <ellipse className="muse-foot" cx="74" cy="149" rx="10" ry="5.5" fill="#0b1327" stroke={accent} strokeWidth="1.4" />
          </g>

          {/* torso */}
          <g className="muse-torso">
            <path d="M40 86 Q60 77 80 86 L84 122 Q60 134 36 122 Z" fill="url(#museOutfit)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
            <path d="M50 84 Q60 92 70 84" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="60" cy="107" r="6" fill="rgba(255,255,255,0.16)" />
            <path d="M60 101.5 L61.8 105.4 L66 105.9 L62.9 108.9 L63.7 113 L60 110.9 L56.3 113 L57.1 108.9 L54 105.9 L58.2 105.4 Z" fill="#fff" opacity="0.9" />
          </g>

          {/* articulated arms + hands */}
          <g className="muse-arm muse-arm-l">
            <rect x="30" y="88" width="10" height="25" rx="5" fill="url(#museLimb)" />
            <circle className="muse-hand" cx="35" cy="115" r="6.4" fill="#ffe3cf" stroke="#f0b896" strokeWidth="1" />
          </g>
          <g className="muse-arm muse-arm-r">
            <rect x="80" y="88" width="10" height="25" rx="5" fill="url(#museLimb)" />
            <circle className="muse-hand" cx="85" cy="115" r="6.4" fill="#ffe3cf" stroke="#f0b896" strokeWidth="1" />
          </g>

          {/* head, hair, face */}
          <g className="muse-head">
            <path className="muse-tuft muse-tuft-l" d="M27 46 Q9 36 17 60 Q23 53 30 55 Z" fill="url(#museHair)" />
            <path className="muse-tuft muse-tuft-r" d="M93 46 Q111 36 103 60 Q97 53 90 55 Z" fill="url(#museHair)" />
            <path d="M21 64 Q16 22 60 17 Q104 22 99 64 Q107 86 94 98 Q93 72 85 67 L35 67 Q27 72 26 98 Q13 86 21 64 Z" fill="url(#museHair)" />
            <ellipse className="muse-face" cx="60" cy="60" rx="30" ry="29" fill="url(#museFace)" />
            <path d="M30 52 Q37 27 60 26 Q85 27 90 54 Q79 41 67 43 Q60 35 52 45 Q42 39 30 52 Z" fill="url(#museHair)" />
            <circle cx="86" cy="38" r="4.2" fill={accent} />
            <circle cx="85" cy="37" r="1.4" fill="#fff" opacity="0.8" />
            <g className="muse-eyes">
              <ellipse cx="48" cy="62" rx="6.6" ry="8.2" fill="#0b1220" />
              <ellipse cx="72" cy="62" rx="6.6" ry="8.2" fill="#0b1220" />
              <circle cx="50.4" cy="58.6" r="2.3" fill="#ffffff" />
              <circle cx="74.4" cy="58.6" r="2.3" fill="#ffffff" />
              <circle cx="46" cy="65.4" r="1.4" fill={accent} />
              <circle cx="70" cy="65.4" r="1.4" fill={accent} />
            </g>
            <ellipse cx="39" cy="72" rx="5" ry="2.8" fill="#ff9aa2" opacity="0.45" />
            <ellipse cx="81" cy="72" rx="5" ry="2.8" fill="#ff9aa2" opacity="0.45" />
            <path className="muse-mouth" d="M53 76 Q60 82 67 76" fill="none" stroke="#8a3345" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </span>
  );
};
