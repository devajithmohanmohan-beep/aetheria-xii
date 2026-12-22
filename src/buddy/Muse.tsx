import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Highlighter,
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

interface Props {
  source: DoubtSource;
  accent: string;
  soft: string;
  contextLabel: string;
  sourceId: string;
  state: BuddyState;
  stage: { t: number; playing: boolean; segmentTitle: string };
  tab: string;
  context?: MuseContext;
  onPauseLesson: () => void;
  onResumeLesson: () => void;
  onHighlight: (term: string) => void;
  askRef?: React.MutableRefObject<((q: string) => void) | null>;
}

interface Prefs {
  alwaysListen: boolean;
}

const PREF_KEY = 'aetheria_muse_prefs_v1';
const PANEL_W = 344;

const loadPrefs = (): Prefs => {
  try {
    const raw = localStorage.getItem(PREF_KEY);
    if (!raw) return { alwaysListen: false };
    const p = JSON.parse(raw) as Partial<Prefs>;
    return { alwaysListen: Boolean(p.alwaysListen) };
  } catch {
    return { alwaysListen: false };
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

/* Collapsible orb/pill companion: a calm, non-intrusive orb that expands into a doubt panel. */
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
  const [alwaysListen, setAlwaysListen] = useState(initialPrefs.alwaysListen);
  const [expanded, setExpanded] = useState(false);
  const [phase, setPhase] = useState<Phase>('idle');
  const [transcript, setTranscript] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<MuseAnswer | null>(null);
  const [listenerState, setListenerState] = useState<ListenerState>('idle');
  const [speakOn, setSpeakOn] = useState(true);
  const [input, setInput] = useState('');
  const [selPrompt, setSelPrompt] = useState<{ x: number; y: number; text: string } | null>(null);
  const [viewport, setViewport] = useState(() => ({ w: typeof window !== 'undefined' ? window.innerWidth : 1280, h: typeof window !== 'undefined' ? window.innerHeight : 800 }));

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
  const stagePlayingRef = useRef(stage.playing);
  stagePlayingRef.current = stage.playing;
  const stageTRef = useRef(stage.t);
  stageTRef.current = stage.t;
  const contextRef = useRef(context);
  contextRef.current = context;
  const sourceRef = useRef(source);
  sourceRef.current = source;
  const listenerStateRef = useRef(listenerState);
  listenerStateRef.current = listenerState;
  const alwaysListenRef = useRef(alwaysListen);
  alwaysListenRef.current = alwaysListen;

  const support = useMemo(() => {
    if (typeof window === 'undefined') return { speech: false, synth: false };
    const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown; speechSynthesis?: unknown };
    return { speech: Boolean(w.SpeechRecognition || w.webkitSpeechRecognition), synth: Boolean(w.speechSynthesis) };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify({ alwaysListen }));
    } catch {
      // ignore
    }
  }, [alwaysListen]);

  /* text-selection "Ask Buddy" prompt */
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

  /* keyboard shortcut */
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

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  /* ---------- Doubt handling ---------- */
  const lastAskAtRef = useRef(0);
  const ask = useCallback(
    (raw: string) => {
      const q = raw.trim();
      if (!q) return;
      const now = Date.now();
      if (phaseRef.current === 'thinking') return;
      if (now - lastAskAtRef.current < 700) return;
      lastAskAtRef.current = now;
      onPauseLesson();
      setQuestion(q);
      setTranscript('');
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

  useEffect(() => {
    if (!support.speech) return;
    const listener = new MuseVoiceListener({
      lang: 'en-IN',
      onTranscript: (r) => setTranscript(r.transcript),
      onState: (s) => setListenerState(s),
      onWake: (q, ctx) => {
        if (phaseRef.current === 'listening' && !q) return;
        if (!q) {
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

  useEffect(() => {
    if (!alwaysListen || !support.speech) return;
    const id = window.setInterval(() => {
      if (phaseRef.current === 'idle' && !expandedRef.current && listenerStateRef.current === 'idle') {
        listenerRef.current?.captureOnce();
      }
    }, 8000);
    return () => window.clearInterval(id);
  }, [alwaysListen, support.speech]);

  const lastGuidanceRef = useRef('');
  useEffect(() => {
    if (!state.speakKey || state.speakKey === lastGuidanceRef.current) return;
    lastGuidanceRef.current = state.speakKey;
    if (phaseRef.current !== 'idle' || stage.playing || !speakOnRef.current) return;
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
    // Request microphone permission explicitly so the browser prompt appears
    // before recognition starts (avoids silent denied states).
    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      navigator.mediaDevices
        .getUserMedia({ audio: true })
        .then((stream) => {
          stream.getTracks().forEach((t) => t.stop());
          enterListening();
          window.setTimeout(() => listenerRef.current?.captureOnce(), 140);
        })
        .catch(() => {
          setExpanded(true);
          expandedRef.current = true;
          setPhase('listening');
          // listener state will be set to 'denied' by the recognition error path
        });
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
  };

  const listening = phase === 'listening' || listenerState === 'capturing';
  const partIndex = Math.max(1, Math.min(5, context?.partIndex ?? 1));
  const partName = PART_NAMES[partIndex - 1];

  const vw = viewport.w;
  const vh = viewport.h;

  return createPortal(
    <>
      <div
        className={`muse-orb-dock ${expanded ? 'expanded' : 'collapsed'} ${listening ? 'listening' : ''} ${stage.playing ? 'in-lesson' : ''}`}
        style={{ '--muse-accent': accent, '--muse-soft': soft } as React.CSSProperties}
        data-phase={phase}
      >
        {expanded ? (
          <div className="muse-pill" role="dialog" aria-label="Muse doubt companion">
            <div className="muse-pill-head">
              <div className="muse-orb-avatar" aria-hidden="true" />
              <div>
                <strong>Muse</strong>
                <span>{listening ? 'Listening…' : phase === 'answered' ? 'Answered' : phase === 'thinking' ? 'Thinking…' : 'Doubt companion'}</span>
              </div>
              <div className="muse-pill-ctrls">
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
              <div className="muse-message" aria-live="polite" aria-atomic="true">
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
            <button className="muse-collapse-btn" onClick={minimize} aria-label="Collapse Muse to orb">
              Collapse to orb
            </button>
          </div>
        ) : (
          <button
            className={`muse-orb ${listening ? 'listening' : ''}`}
            onClick={() => {
              setExpanded(true);
              expandedRef.current = true;
            }}
            aria-label="Open Muse doubt companion"
            title="Muse — ask a doubt"
          >
            <span className="muse-orb-core" aria-hidden="true" />
            <span className="muse-orb-glow" aria-hidden="true" />
            {listening && <span className="muse-ring" aria-hidden="true" />}
          </button>
        )}
      </div>

      {/* Always Listen toggle (compact) */}
      {!expanded && (
        <button
          className={`muse-always-listen ${alwaysListen ? 'active' : ''}`}
          onClick={() => setAlwaysListen((v) => !v)}
          aria-pressed={alwaysListen}
          title="Always Listen"
        >
          <Mic size={12} /> Always Listen
        </button>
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

export const MuseOrb: React.FC<{ accent?: string }> = ({ accent = '#38bdf8' }) => (
  <span className="muse-orb-inline" style={{ '--muse-accent': accent } as React.CSSProperties} aria-hidden="true" />
);
