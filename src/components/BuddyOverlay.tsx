import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Minus, Sparkles, Volume2, VolumeX } from 'lucide-react';

export interface BuddyState {
  /** Buddy's role for the current screen or segment, for example QUIZ SUMMARY. */
  role: string;
  /** Main caption line shown in the compact card. */
  text: string;
  /** Extra caption lines shown when captions are expanded. */
  detail?: string[];
  /** Change this key to make Buddy speak the new line (when not muted). */
  speakKey?: string;
}

interface BuddyOverlayProps {
  accent: string;
  chapterTitle: string;
  state: BuddyState;
  /** Set false inside the video player so Buddy stays quiet while Aria narrates. */
  speak?: boolean;
  /** Extra detail lines always shown when captions are expanded (for example quiz weak topics). */
  defaultExpanded?: boolean;
}

interface BuddyPrefs {
  minimized: boolean;
  muted: boolean;
  captionsOpen: boolean;
}

const PREFS_KEY = 'aetheria_buddy_prefs_v1';

const loadPrefs = (): BuddyPrefs => {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) {
      const p = JSON.parse(raw) as Partial<BuddyPrefs>;
      return { minimized: Boolean(p.minimized), muted: Boolean(p.muted), captionsOpen: Boolean(p.captionsOpen) };
    }
  } catch {
    // ignore storage errors
  }
  return { minimized: false, muted: false, captionsOpen: false };
};

const FEMALE = /(female|woman|samantha|victoria|karen|moira|tessa|fiona|serena|kate|allison|ava|susan|zira|hazel|aria|jenny|michelle|sonia|neerja|heera|veena|priya|swara|google uk english female|google us english)/i;
const MALE = /(\bmale\b|\bman\b|david|mark|daniel|alex|fred|george|james|\btom\b|guy|ryan|rishi|ravi|prabhat|hemant|madhur|google uk english male)/i;

const pickSoftFemaleVoice = (voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined => {
  const english = voices.filter((v) => /^en/i.test(v.lang));
  const pool = english.length ? english : voices;
  const score = (v: SpeechSynthesisVoice) => {
    let s = 0;
    if (FEMALE.test(v.name)) s += 100;
    if (MALE.test(v.name)) s -= 100;
    if (/^en[-_]IN/i.test(v.lang)) s += 30;
    else if (/^en[-_]GB/i.test(v.lang)) s += 22;
    else if (/^en[-_]US/i.test(v.lang)) s += 14;
    return s;
  };
  return [...pool].sort((a, b) => score(b) - score(a))[0];
};

const speakable = (text: string): string =>
  text
    .replace(/→/g, ' gives ')
    .replace(/⇒/g, ' implies ')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/≈/g, ' approximately ')
    .replace(/±/g, ' plus or minus ')
    .replace(/²/g, ' squared ')
    .replace(/³/g, ' cubed ')
    .replace(/√/g, ' square root of ')
    .replace(/π/g, ' pi ')
    .replace(/Δ/g, ' delta ')
    .replace(/−/g, ' minus ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'");

export const BuddyOverlay: React.FC<BuddyOverlayProps> = ({
  accent,
  chapterTitle,
  state,
  speak = true,
  defaultExpanded = false,
}) => {
  const [prefs, setPrefs] = useState<BuddyPrefs>(loadPrefs);
  const [speaking, setSpeaking] = useState(false);
  const mountRef = useRef(false);
  const lastSpokenRef = useRef<string | null>(null);

  const update = useCallback((patch: Partial<BuddyPrefs>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  // Expand captions once if asked by the parent (for example after a quiz miss).
  useEffect(() => {
    if (defaultExpanded && !prefs.captionsOpen) update({ captionsOpen: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultExpanded]);

  // Soft voice for Buddy's own lines (chapter page only; muted by user toggle).
  useEffect(() => {
    if (!mountRef.current) {
      mountRef.current = true;
      lastSpokenRef.current = state.speakKey ?? null;
      return;
    }
    if (!speak || prefs.muted || prefs.minimized) return;
    if (!state.speakKey || state.speakKey === lastSpokenRef.current) return;
    lastSpokenRef.current = state.speakKey;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(speakable(`${state.role.replace(/[/_]/g, ' ')}. ${state.text}`));
      u.lang = 'en-IN';
      u.rate = 0.9;
      u.pitch = 1.12;
      u.volume = 0.82;
      const voice = pickSoftFemaleVoice(window.speechSynthesis.getVoices());
      if (voice) {
        u.voice = voice;
        u.lang = voice.lang;
      }
      u.onstart = () => setSpeaking(true);
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(u);
    } catch {
      setSpeaking(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.speakKey, speak, prefs.muted, prefs.minimized]);

  useEffect(
    () => () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    },
    []
  );

  const detail = state.detail ?? [];
  const showMore = prefs.captionsOpen && detail.length > 0;

  return (
    <aside
      className={`buddy-dock ${prefs.minimized ? 'minimized' : ''}`}
      style={{ '--buddy-accent': accent } as React.CSSProperties}
      aria-label="AI Buddy"
    >
      {prefs.minimized ? (
        <button
          className="buddy-mini"
          onClick={() => update({ minimized: false })}
          aria-label={`Expand AI Buddy — ${state.role}`}
          title="Expand AI Buddy"
        >
          <span className={`buddy-avatar mini ${speaking ? 'talking' : ''}`} aria-hidden="true">
            <Sparkles size={15} />
          </span>
          <span className="buddy-mini-label">
            Buddy <em>{prefs.muted ? 'muted' : 'tap to open'}</em>
          </span>
        </button>
      ) : (
        <div className="buddy-card" role="complementary" aria-live="polite">
          <div className="buddy-head">
            <span className={`buddy-avatar ${speaking ? 'talking' : ''}`} aria-hidden="true">
              <Sparkles size={15} />
            </span>
            <div className="buddy-who">
              <strong>Buddy</strong>
              <span>AI study guide · {chapterTitle}</span>
            </div>
            <div className="buddy-controls">
              <button
                className="buddy-ctrl"
                onClick={() => update({ captionsOpen: !prefs.captionsOpen })}
                aria-label={prefs.captionsOpen ? 'Collapse Buddy captions' : 'Expand Buddy captions'}
                aria-pressed={prefs.captionsOpen}
                title={prefs.captionsOpen ? 'Fewer captions' : 'More captions'}
                disabled={detail.length === 0}
              >
                {prefs.captionsOpen ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
              </button>
              <button
                className="buddy-ctrl"
                onClick={() => {
                  update({ muted: !prefs.muted });
                  if (!prefs.muted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                    setSpeaking(false);
                  }
                }}
                aria-label={prefs.muted ? 'Unmute Buddy voice' : 'Mute Buddy voice'}
                aria-pressed={prefs.muted}
                title={prefs.muted ? 'Unmute Buddy' : 'Mute Buddy'}
              >
                {prefs.muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              </button>
              <button
                className="buddy-ctrl"
                onClick={() => update({ minimized: true })}
                aria-label="Minimize Buddy"
                title="Minimize Buddy"
              >
                <Minus size={14} />
              </button>
            </div>
          </div>
          <div className="buddy-role">{state.role}</div>
          <p className="buddy-text">{state.text}</p>
          {showMore && (
            <ul className="buddy-detail">
              {detail.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </aside>
  );
};
