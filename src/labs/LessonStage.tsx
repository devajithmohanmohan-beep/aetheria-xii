import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import {
  Captions,
  Download,
  FileJson,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { HubChapter } from '../data/hub';
import { buildChapterScript, formatDuration, type ScriptSegment } from '../data/hub/scripts';
import { narrator, speakable } from '../voice/narratorEngine';
import { downloadCSV, downloadJSON, type SimSample } from '../engine/simCore';
import { getPilotLab } from './registry';
import { CANVAS, fitCanvas } from '../engine/simCore';
import { PresenterBadge } from '../components/Presenter';

export interface StageState {
  t: number;
  total: number;
  playing: boolean;
  segmentIndex: number;
  segmentTitle: string;
  segmentKind: string;
  labState: string;
  /** Current part of the locked 5-part lesson: 1..5. */
  partIndex: number;
}

export interface LessonStageHandle {
  pause: () => void;
  resume: () => void;
  isPlaying: () => boolean;
  getState: () => StageState;
}

interface LessonStageProps {
  chapter: HubChapter;
  accent: string;
  soft: string;
  onState?: (state: StageState) => void;
}

interface SegSpan {
  seg: ScriptSegment;
  start: number;
  end: number;
}

/** Locked 5-part instructional structure used by every subject and every chapter. */
const ARC = [
  { id: 'hook', label: 'Hook & Physical Intuition' },
  { id: 'law', label: 'Core Law, Definition & Assumptions' },
  { id: 'derive', label: 'Step-by-Step Derivation / Mechanism' },
  { id: 'example', label: 'ISC Worked Example & Exam Trap' },
  { id: 'labrecap', label: 'Lab Connection & Quick Recap' },
] as const;

function arcBeat(seg: ScriptSegment, conceptIndex: number): string {
  if (seg.kind === 'intro') return 'hook';
  if (seg.kind === 'concept') return conceptIndex === 0 ? 'law' : 'derive';
  if (seg.kind === 'quiz') return 'example';
  return 'labrecap';
}

const partOf = (beat: string): number => Math.max(1, ARC.findIndex((a) => a.id === beat) + 1);

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lineH: number): number {
  const words = text.split(/\s+/);
  let line = '';
  let yy = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      yy += lineH;
      line = w;
    } else line = test;
  }
  if (line) {
    ctx.fillText(line, x, yy);
    yy += lineH;
  }
  return yy;
}

/** Lines shown on the studio blackboard for a segment (real chapter content, no placeholders). */
function boardLines(chapter: HubChapter, seg: ScriptSegment, conceptIndex: number): { head: string; lines: string[]; tag: string } {
  if (seg.kind === 'intro') {
    return { tag: 'Real-world hook', head: chapter.title, lines: [chapter.video.hook, chapter.tagline, ...chapter.video.points.slice(0, 3)] };
  }
  if (seg.kind === 'concept') {
    const block = chapter.notes[conceptIndex] ?? chapter.notes[0];
    const call = chapter.callouts[conceptIndex % Math.max(1, chapter.callouts.length)];
    return {
      tag: conceptIndex === 0 ? 'Core law, definition & assumptions' : 'Step-by-step derivation or mechanism',
      head: block.heading,
      lines: [...block.points.slice(0, 4), ...(call ? [`${call.title}: ${call.lines[0]}`] : [])],
    };
  }
  if (seg.kind === 'lab') {
    return {
      tag: 'Lab connection',
      head: chapter.lab.title,
      lines: [chapter.lab.objective, ...chapter.lab.formulas.slice(0, 2).map((f) => `${f.label}: ${f.expr}`), `Expected: ${chapter.lab.observations[0]?.label} → ${chapter.lab.observations[0]?.expected}`],
    };
  }
  if (seg.kind === 'quiz') {
    return {
      tag: 'Worked ISC example & trap warning',
      head: 'Exam traps and worked example',
      lines: [...chapter.examTraps, ...chapter.lab.formulas.slice(0, 2).map((f) => `${f.label}: ${f.expr}`)],
    };
  }
  return { tag: 'Quick recap', head: 'Recap & exam tips', lines: [...chapter.video.points, ...chapter.examTraps.slice(0, 1)] };
}

export const LessonStage = forwardRef<LessonStageHandle, LessonStageProps>(({ chapter, accent, soft, onState }, ref) => {
  const script = useMemo(() => buildChapterScript(chapter), [chapter]);
  const spans = useMemo<SegSpan[]>(() => {
    let acc = 0;
    return script.segments.map((seg) => {
      const start = acc;
      acc += Math.max(2, seg.estSeconds);
      return { seg, start, end: acc };
    });
  }, [script]);
  const total = spans.length ? spans[spans.length - 1].end : 1;
  const pilot = getPilotLab(chapter.id);

  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [voiceOn, setVoiceOn] = useState(true);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [captionText, setCaptionText] = useState('');

  const tRef = useRef(0);
  tRef.current = t;
  const playingRef = useRef(false);
  playingRef.current = playing;
  const speedRef = useRef(speed);
  speedRef.current = speed;
  const voiceRef = useRef(voiceOn);
  voiceRef.current = voiceOn;
  const lastTickRef = useRef(0);
  const spokenSegRef = useRef<number>(-1);
  const boardRef = useRef<HTMLCanvasElement | null>(null);

  const spanAt = useCallback((time: number): { span: SegSpan; index: number; conceptIndex: number } => {
    let concept = 0;
    for (let i = 0; i < spans.length; i++) {
      const s = spans[i];
      const isConcept = s.seg.kind === 'concept';
      const ci = concept;
      if (isConcept) concept += 1;
      if (time < s.end || i === spans.length - 1) return { span: s, index: i, conceptIndex: ci };
    }
    return { span: spans[0], index: 0, conceptIndex: 0 };
  }, [spans]);

  const current = spanAt(t);
  const beat = arcBeat(current.span.seg, current.conceptIndex);

  const labState = useMemo(() => {
    if (pilot) return `live:${pilot.title}@${formatDuration(t)}`;
    return `board:${current.span.seg.kind}@${formatDuration(t)}`;
  }, [pilot, current.span.seg.kind, t]);

  const speakSegment = useCallback((seg: ScriptSegment) => {
    if (!voiceRef.current) return;
    setCaptionText('');
    narrator.speak({
      text: seg.script,
      rate: Math.min(1.5, Math.max(0.75, 0.95 * speedRef.current)),
      onCaption: (cap) => setCaptionText(cap),
      onDone: () => undefined,
    });
  }, []);

  // Timeline clock (setInterval + delta clamp so previews never stall).
  useEffect(() => {
    if (!playing) return;
    lastTickRef.current = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min(0.25, (now - lastTickRef.current) / 1000);
      lastTickRef.current = now;
      const next = tRef.current + dt * speedRef.current;
      if (next >= total) {
        setT(total);
        setPlaying(false);
        narrator.stop();
      } else {
        setT(next);
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [playing, total]);

  // Start / stop narration when the segment changes while playing.
  useEffect(() => {
    if (!playing) return;
    const { index, span } = spanAt(t);
    if (spokenSegRef.current !== index) {
      spokenSegRef.current = index;
      speakSegment(span.seg);
    }
  }, [playing, t, spanAt, speakSegment]);

  // Pause narration when playback stops through the UI.
  useEffect(() => {
    if (!playing) narrator.pause();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  useEffect(() => {
    return () => {
      narrator.stop();
    };
  }, []);

  // Switching chapter resets the lesson timeline and narration.
  useEffect(() => {
    narrator.stop();
    setPlaying(false);
    setT(0);
    tRef.current = 0;
    spokenSegRef.current = -1;
    setCaptionText('');
  }, [chapter.id]);

  const play = useCallback(() => {
    if (tRef.current >= total) {
      setT(0);
      tRef.current = 0;
      spokenSegRef.current = -1;
    }
    setPlaying(true);
  }, [total]);

  const pause = useCallback(() => {
    setPlaying(false);
    narrator.pause();
  }, []);

  const resume = useCallback(() => {
    if (tRef.current >= total) {
      setT(0);
      spokenSegRef.current = -1;
    }
    setPlaying(true);
    // If speech was paused mid-segment, continue it; otherwise the segment effect starts it.
    if (narrator.getStatus() === 'paused') narrator.resume();
  }, [total]);

  const seek = (v: number) => {
    const clamped = Math.max(0, Math.min(total, v));
    setT(clamped);
    tRef.current = clamped;
    narrator.stop();
    spokenSegRef.current = -1;
    setCaptionText('');
    if (playingRef.current) {
      const { index, span } = spanAt(clamped);
      spokenSegRef.current = index;
      speakSegment(span.seg);
    }
  };

  const jumpSegment = (dir: -1 | 1) => {
    const idx = Math.max(0, Math.min(spans.length - 1, current.index + dir));
    seek(spans[idx].start + 0.01);
  };

  const restart = () => {
    narrator.stop();
    spokenSegRef.current = -1;
    setT(0);
    tRef.current = 0;
    setCaptionText('');
    setPlaying(false);
  };

  useImperativeHandle(ref, () => ({
    pause,
    resume,
    isPlaying: () => playingRef.current,
    getState: () => ({
      t: tRef.current,
      total,
      playing: playingRef.current,
      segmentIndex: current.index,
      segmentTitle: current.span.seg.title,
      segmentKind: current.span.seg.kind,
      labState,
      partIndex: partOf(beat),
    }),
  }));

  // Report the stage state to the chapter page (Muse reads this as context).
  useEffect(() => {
    onState?.({
      t,
      total,
      playing,
      segmentIndex: current.index,
      segmentTitle: current.span.seg.title,
      segmentKind: current.span.seg.kind,
      labState,
      partIndex: partOf(beat),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, total, playing, current.index, labState]);

  // Blackboard canvas for non-pilot chapters (and behind pilot sims it is not drawn).
  useEffect(() => {
    if (pilot) return;
    const paint = () => {
      const canvas = boardRef.current;
      if (!canvas) return;
      const fit = fitCanvas(canvas, 330);
      if (!fit) return;
      const { ctx, w, h } = fit;
      const board = boardLines(chapter, current.span.seg, current.conceptIndex);
      ctx.fillStyle = CANVAS.bg;
      ctx.fillRect(0, 0, w, h);
      // calm grid
      ctx.strokeStyle = 'rgba(148,163,184,0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 36) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
        ctx.stroke();
      }
      // header
      ctx.fillStyle = accent;
      ctx.font = '700 11px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`BOARD ${String(current.index + 1).padStart(2, '0')} / ${String(spans.length).padStart(2, '0')} · ${board.tag.toUpperCase()}`, 20, 30);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 22px ui-sans-serif, system-ui';
      let y = 64;
      y = wrapText(ctx, speakable(board.head), 20, y, w - 40, 28);
      y += 10;
      ctx.fillStyle = 'rgba(148,163,184,0.35)';
      ctx.fillRect(20, y - 4, w - 40, 1);
      y += 16;
      ctx.font = '500 13.5px ui-sans-serif, system-ui';
      ctx.fillStyle = '#dbe3ef';
      for (const line of board.lines) {
        if (y > h - 32) break;
        const clean = speakable(line).replace(/\s+/g, ' ').trim();
        ctx.fillStyle = accent;
        ctx.fillText('•', 22, y);
        ctx.fillStyle = '#dbe3ef';
        y = wrapText(ctx, clean, 38, y, w - 58, 20) + 6;
      }
      // footer progress
      ctx.fillStyle = 'rgba(148,163,184,0.18)';
      ctx.fillRect(20, h - 18, w - 40, 4);
      ctx.fillStyle = accent;
      ctx.fillRect(20, h - 18, (w - 40) * Math.min(1, t / total), 4);
      ctx.fillStyle = CANVAS.dim;
      ctx.font = '10.5px ui-monospace, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${chapter.subject.toUpperCase()} · UNIT ${String(chapter.order).padStart(2, '0')}`, w - 20, 30);
    };
    paint();
    window.addEventListener('resize', paint);
    return () => window.removeEventListener('resize', paint);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pilot, chapter.id, current.index, t, total === 0]);

  // Live mention: re-paint blackboard at ~1 Hz for progress bar (avoid heavy redraws).
  const progressPct = Math.min(100, (t / total) * 100);
  const displayCaption = captionText || current.span.seg.script;

  const timelineRows: SimSample[] = useMemo(
    () => [
      {
        'chapter': chapter.id,
        'subject': chapter.subject,
        'segment': current.span.seg.title,
        'kind': current.span.seg.kind,
        't (s)': Number(t.toFixed(1)),
        'total (s)': total,
        'speed': speed,
        'narration on': voiceOn ? 'yes' : 'no',
        'lab state': labState,
      },
    ],
    [chapter, current.span.seg.title, current.span.seg.kind, t, total, speed, voiceOn, labState]
  );

  return (
    <section
      className="studio-stage"
      style={{ '--hub-accent': accent, '--hub-soft': soft } as React.CSSProperties}
      aria-label="Unified lesson stage"
    >
      <div className="stage-head">
        <div className="stage-head-left">
          <PresenterBadge />
          <span className="stage-badge">Unified Stage</span>
          <strong className="stage-title">{pilot ? pilot.title : `Studio board · ${chapter.title}`}</strong>
        </div>
        <div className="stage-head-right">
          <span className="stage-voice"><Volume2 size={12} /> Soft female · en-IN-NeerjaNeural</span>
          <button className="stage-icon-btn" onClick={() => downloadCSV(`aetheria-${chapter.id}-stage-timeline`, timelineRows)} title="Export stage data as CSV">
            <Download size={13} /> CSV
          </button>
          <button className="stage-icon-btn" onClick={() => downloadJSON(`aetheria-${chapter.id}-stage-timeline`, timelineRows)} title="Export stage data as JSON">
            <FileJson size={13} /> JSON
          </button>
        </div>
      </div>

      <ol className="stage-arc" aria-label="Instructional arc">
        {ARC.map((a, i) => (
          <li key={a.id} className={`stage-arc-item ${beat === a.id ? 'active' : ''} ${ARC.findIndex((x) => x.id === beat) > i ? 'done' : ''}`}>
            <span>{i + 1}</span>
            {a.label}
          </li>
        ))}
      </ol>

      <div className="stage-canvas-wrap">
        {pilot ? (
          <div className="stage-sim">
            <pilot.Component running={playing} accent={accent} speed={speed} />
          </div>
        ) : (
          <div className="stage-board">
            <canvas ref={boardRef} className="sim-canvas" style={{ height: 330 }} role="img" aria-label={`Studio blackboard for ${current.span.seg.title}`} />
            <div className="stage-board-note">
              <strong>Interactive pilot labs are live for 8 chapters</strong> (chm-2, chm-3, phy-4, phy-7, mth-4, mth-5, bio-1, bio-2). This chapter runs the
              same studio board with its real script, equations and traps.
            </div>
          </div>
        )}

        {captionsOn && (
          <div className="stage-captions" aria-live="polite">
            <div className="stage-captions-head">
              <Captions size={13} />
              <span>{String(current.index + 1).padStart(2, '0')} · {current.span.seg.title}</span>
              <em>Part {partOf(beat)}/5 · {ARC[partOf(beat) - 1].label}</em>
            </div>
            <p className="stage-caption-text">{displayCaption}</p>
          </div>
        )}
      </div>

      <div className="stage-controls">
        <div className="stage-transport">
          <button className="stage-icon-btn" onClick={() => jumpSegment(-1)} title="Previous segment" aria-label="Previous segment"><SkipBack size={14} /></button>
          <button className="stage-play-btn" onClick={() => (playing ? pause() : t > 0 && narrator.getStatus() === 'paused' && voiceOn ? resume() : play())} aria-label={playing ? 'Pause lesson' : 'Play lesson'}>
            {playing ? <Pause size={16} /> : <Play size={16} />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button className="stage-icon-btn" onClick={() => jumpSegment(1)} title="Next segment" aria-label="Next segment"><SkipForward size={14} /></button>
          <button className="stage-icon-btn" onClick={restart} title="Restart from zero" aria-label="Restart lesson"><RotateCcw size={14} /></button>
        </div>

        <div className="stage-scrub">
          <span className="stage-time">{formatDuration(t)}</span>
          <input
            type="range"
            min={0}
            max={total}
            step={0.5}
            value={t}
            onChange={(e) => seek(parseFloat(e.target.value))}
            aria-label="Scrub lesson timeline"
            style={{ '--fill': `${progressPct}%` } as React.CSSProperties}
          />
          <span className="stage-time">{formatDuration(total)}</span>
        </div>

        <div className="stage-toggles">
          <div className="stage-speed" role="group" aria-label="Playback speed">
            {[0.75, 1, 1.25, 1.5].map((r) => (
              <button key={r} className={`stage-speed-btn ${speed === r ? 'active' : ''}`} onClick={() => { setSpeed(r); narrator.setRate(0.95 * r); }} aria-pressed={speed === r}>
                {r}×
              </button>
            ))}
          </div>
          <button className={`stage-icon-btn ${voiceOn ? 'on' : ''}`} onClick={() => { const next = !voiceOn; setVoiceOn(next); if (!next) narrator.pause(); else if (playing) { spokenSegRef.current = current.index; speakSegment(current.span.seg); } }} aria-pressed={voiceOn} title={voiceOn ? 'Mute narration' : 'Unmute narration'}>
            {voiceOn ? <Volume2 size={14} /> : <VolumeX size={14} />} Voice
          </button>
          <button className={`stage-icon-btn ${captionsOn ? 'on' : ''}`} onClick={() => setCaptionsOn((v) => !v)} aria-pressed={captionsOn} title="Toggle captions">
            <Captions size={14} /> Captions
          </button>
        </div>
      </div>
    </section>
  );
});

LessonStage.displayName = 'LessonStage';
