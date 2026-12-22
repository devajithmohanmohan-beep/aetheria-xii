import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  Layers,
  Lightbulb,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Search,
  Sigma,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  AI_LESSONS,
  AILesson,
  LIBRARY_SUBJECT_META,
  LibrarySubject,
  NARRATION_RATE,
  SCENE_LABELS,
  cueSeconds,
  getLessonById,
  iscUnitOf,
  lessonTotal,
} from '../data/library';
import { SceneOverlay, drawLessonScene } from './lessonScenes';
import { chapterForLesson } from '../data/hub';
import type { HubTab } from '../data/hub/types';
import type { BuddyState } from './BuddyOverlay';
import { Muse } from '../buddy/Muse';
import { sourceFromLesson, type MuseContext } from '../buddy/museAnswer';
import { chapterPracticeSignals } from '../buddy/museSignals';
import { PresenterAvatar } from './Presenter';

interface VideoLibraryProps {
  initialLessonId?: string | null;
  initialSubject?: LibrarySubject | 'all';
  onClose: () => void;
  onOpenChapter?: (chapterId: string, tab?: HubTab) => void;
}

type Tabs = 'explain' | 'formulas' | 'solved' | 'chapters';

const FILTERS: (LibrarySubject | 'all')[] = ['all', 'motion', 'chemistry', 'physics', 'biology', 'mathematics'];

const formatTime = (seconds: number): string => {
  const s = Math.max(0, Math.round(seconds));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
};

// Soft female narrator preference
const FEMALE_VOICE = /(female|woman|samantha|victoria|karen|moira|tessa|fiona|serena|kate|allison|ava|susan|zira|hazel|aria|jenny|michelle|sonia|neerja|heera|veena|priya|swara|google uk english female|google us english)/i;
const MALE_VOICE = /(\bmale\b|\bman\b|david|mark|daniel|alex|fred|george|james|\btom\b|guy|ryan|rishi|ravi|prabhat|hemant|madhur|google uk english male)/i;

const voiceScore = (v: SpeechSynthesisVoice): number => {
  let score = 0;
  if (FEMALE_VOICE.test(v.name)) score += 100;
  if (MALE_VOICE.test(v.name)) score -= 100;
  if (/^en[-_]IN/i.test(v.lang)) score += 30;
  else if (/^en[-_]GB/i.test(v.lang)) score += 22;
  else if (/^en[-_]US/i.test(v.lang)) score += 14;
  if (v.localService) score += 6;
  return score;
};

const pickVoice = (voices: SpeechSynthesisVoice[], name: string): SpeechSynthesisVoice | undefined => {
  if (name !== 'auto') {
    const chosen = voices.find((v) => v.name === name);
    if (chosen) return chosen;
  }
  const english = voices.filter((v) => /^en/i.test(v.lang));
  const pool = english.length ? english : voices;
  return [...pool].sort((a, b) => voiceScore(b) - voiceScore(a))[0];
};

/** Replace maths symbols with words so the voice reads them naturally. */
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
    .replace(/∞/g, ' infinity ')
    .replace(/π/g, ' pi ')
    .replace(/Δ/g, ' delta ')
    .replace(/Σ/g, ' sum of ')
    .replace(/−/g, ' minus ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'");

interface AudioCueMeta {
  start: number;
  end: number;
  text: string;
}

interface LessonAudioMeta {
  id: string;
  voice: string;
  duration: number;
  cues: AudioCueMeta[];
  words: [number, number, string][];
  engine: string;
}

/** What Aria (the AI Buddy) is teaching right now: chapter, mode and formula on her board. */
const buildOverlay = (lesson: AILesson, cueIdx: number): SceneOverlay => {
  const cue = lesson.cues[cueIdx]?.text ?? '';
  let section = 0;
  for (let i = 0; i <= cueIdx && i < lesson.cues.length; i++) {
    const m = lesson.cues[i].text.match(/^Section (\d+)\./);
    if (m) section = Math.min(lesson.sections.length - 1, Math.max(0, parseInt(m[1], 10) - 1));
  }
  const relatedFormula =
    lesson.formulas[
      Math.min(
        lesson.formulas.length - 1,
        Math.floor((section * lesson.formulas.length) / Math.max(1, lesson.sections.length))
      )
    ];
  const base = {
    section,
    sectionTotal: lesson.sections.length,
    title: lesson.sections[section]?.heading ?? lesson.title,
    formulaLabel: relatedFormula?.label,
    formulaExpr: relatedFormula?.expr,
    formulaMeaning: relatedFormula?.meaning,
  };

  const secMatch = cue.match(/^Section (\d+)\.\s*(.+?)\.?$/);
  if (/^Welcome/.test(cue)) return { ...base, mode: 'intro', title: lesson.title, formulaExpr: undefined, formulaLabel: undefined, formulaMeaning: undefined };
  if (secMatch) return { ...base, mode: 'teach', title: lesson.sections[section]?.heading ?? secMatch[2] };
  const fm = cue.match(/^Formula (\d+)\./);
  if (fm) {
    const f = lesson.formulas[parseInt(fm[1], 10) - 1] ?? relatedFormula;
    return { ...base, mode: 'formula', title: f?.label ?? 'Formula', formulaLabel: f?.label, formulaExpr: f?.expr, formulaMeaning: f?.meaning };
  }
  if (/^Now let us revise/.test(cue)) return { ...base, mode: 'review', title: 'Formula Revision', formulaExpr: undefined, formulaLabel: undefined, formulaMeaning: undefined };
  if (/^Let us solve/.test(cue)) return { ...base, mode: 'solved', title: lesson.solved.question, formulaExpr: undefined, formulaLabel: undefined, formulaMeaning: undefined };
  const sm = cue.match(/^Step (\d+)\.\s*(.*)$/);
  if (sm) {
    return {
      ...base,
      mode: 'solved',
      title: `Step ${sm[1]}: ${sm[2].slice(0, 96)}`,
      formulaExpr: undefined,
      formulaLabel: undefined,
      formulaMeaning: undefined,
    };
  }
  if (/^So the final answer/.test(cue)) return { ...base, mode: 'solved', title: lesson.solved.answer, formulaExpr: undefined, formulaLabel: undefined, formulaMeaning: undefined };
  if (/^Before we finish/.test(cue)) return { ...base, mode: 'tips', title: 'Board Exam Tips', formulaExpr: undefined, formulaLabel: undefined, formulaMeaning: undefined };
  if (/^That brings us/.test(cue)) return { ...base, mode: 'outro', title: 'Lesson Complete', formulaExpr: undefined, formulaLabel: undefined, formulaMeaning: undefined };
  return { ...base, mode: 'teach' };
};

// ============================================================ Canvas stage
const LessonStage: React.FC<{
  lesson: AILesson;
  playing: boolean;
  overlay: SceneOverlay;
  speechRef: React.MutableRefObject<number>;
}> = ({ lesson, playing, overlay, speechRef }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playingRef = useRef(playing);
  const overlayRef = useRef(overlay);
  playingRef.current = playing;
  overlayRef.current = overlay;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let last = performance.now();
    let t = 0;

    const render = () => {
      const now = performance.now();
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (playingRef.current) t += dt;

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawLessonScene(ctx, w, h, t, lesson.scene, lesson.accent, {
        ...overlayRef.current,
        speech: speechRef.current,
        playing: playingRef.current,
      });
    };
    render();
    const timer = window.setInterval(render, 33);
    return () => window.clearInterval(timer);
  }, [lesson.scene, lesson.accent, speechRef]);

  return <canvas ref={canvasRef} className="lesson-canvas" />;
};

// ============================================================ Main Library
export const VideoLibrary: React.FC<VideoLibraryProps> = ({ initialLessonId, initialSubject = 'all', onClose, onOpenChapter }) => {
  const [filter, setFilter] = useState<LibrarySubject | 'all'>(initialSubject);
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(initialLessonId ?? null);
  const [playing, setPlaying] = useState(false);
  const [cueIdx, setCueIdx] = useState(0);
  const [cueT, setCueT] = useState(0);
  const [voiceOn, setVoiceOn] = useState(true);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceName, setVoiceName] = useState('auto');
  const [tab, setTab] = useState<Tabs>('explain');
  const [audioMeta, setAudioMeta] = useState<LessonAudioMeta | null>(null);
  const [audioChecked, setAudioChecked] = useState(false);
  const [audioClock, setAudioClock] = useState(0);
  const [speed, setSpeed] = useState(1);
  const askMuseRef = useRef<((q: string) => void) | null>(null);

  const selected = selectedId ? getLessonById(selectedId) ?? null : null;
  const neural = Boolean(
    selected && audioMeta && audioMeta.id === selected.id && audioMeta.cues.length === selected.cues.length
  );

  const cueIdxRef = useRef(0);
  const cueTRef = useRef(0);
  const playingRef = useRef(false);
  const voiceRef = useRef(voiceOn);
  const speechDoneRef = useRef(false);
  const selectedRef = useRef<AILesson | null>(selected);
  const voiceNameRef = useRef(voiceName);
  const speechIdRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioMetaRef = useRef<LessonAudioMeta | null>(audioMeta);
  const speechRef = useRef(0.04);
  voiceRef.current = voiceOn;
  voiceNameRef.current = voiceName;
  selectedRef.current = selected;
  audioMetaRef.current = audioMeta;

  const cancelSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore speech errors
      }
    }
  }, []);

  const speakCue = useCallback(
    (lesson: AILesson, idx: number) => {
      const myId = ++speechIdRef.current;
      speechDoneRef.current = true;
      if (!voiceRef.current || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        cancelSpeech();
        const cue = lesson.cues[idx];
        if (!cue) return;
        speechDoneRef.current = false;
        const utterance = new SpeechSynthesisUtterance(speakable(cue.text));
        utterance.lang = 'en-IN';
        utterance.rate = NARRATION_RATE;
        utterance.pitch = 1.22;
        utterance.volume = 0.88;
        const allVoices = window.speechSynthesis.getVoices();
        const preferred = pickVoice(allVoices, voiceNameRef.current);
        if (preferred) {
          utterance.voice = preferred;
          utterance.lang = preferred.lang;
        }
        utterance.onend = () => {
          if (myId === speechIdRef.current) speechDoneRef.current = true;
        };
        utterance.onerror = () => {
          if (myId === speechIdRef.current) speechDoneRef.current = true;
        };
        window.speechSynthesis.speak(utterance);
      } catch {
        speechDoneRef.current = true;
      }
    },
    [cancelSpeech]
  );

  // Load voices (some browsers fill them asynchronously)
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    const load = () => {
      const list = synth.getVoices();
      setVoices(list.filter((v) => /^en/i.test(v.lang)).sort((a, b) => voiceScore(b) - voiceScore(a)));
    };
    load();
    synth.addEventListener?.('voiceschanged', load);
    return () => {
      synth.removeEventListener?.('voiceschanged', load);
      cancelSpeech();
    };
  }, [cancelSpeech]);

  // Keep Chrome speech synthesis alive during long cues
  useEffect(() => {
    if (!playing || !voiceOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    const timer = window.setInterval(() => {
      if (synth.speaking && !synth.paused) {
        synth.pause();
        synth.resume();
      }
    }, 8000);
    return () => window.clearInterval(timer);
  }, [playing, voiceOn]);

  // Load cached neural narration timings for the selected lesson
  useEffect(() => {
    setAudioMeta(null);
    audioMetaRef.current = null;
    setAudioChecked(false);
    setAudioClock(0);
    if (!selectedId) {
      setAudioChecked(true);
      return;
    }
    let cancelled = false;
    fetch(`/audio/${selectedId}.json`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: LessonAudioMeta | null) => {
        if (cancelled) return;
        if (d && Array.isArray(d.cues) && Array.isArray(d.words)) {
          audioMetaRef.current = d;
          setAudioMeta(d);
        }
        setAudioChecked(true);
      })
      .catch(() => {
        if (!cancelled) setAudioChecked(true);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedId]);

  // Play / pause the natural-voice audio track
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !neural) return;
    audio.playbackRate = speed;
    audio.muted = !voiceOn;
    if (playing) {
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          playingRef.current = false;
          setPlaying(false);
        });
      }
    } else {
      audio.pause();
    }
  }, [playing, neural, audioMeta, speed, voiceOn]);

  // Keep the canvas, subtitles and Aria's mouth in sync with the real audio track
  useEffect(() => {
    if (!selected || !neural || !playing || !audioMeta) return;
    const meta = audioMeta;
    let lastUi = 0;
    const sync = () => {
      const audio = audioRef.current;
      if (audio) {
        const t = audio.currentTime || 0;
        const cues = meta.cues;
        let lo = 0;
        let hi = cues.length - 1;
        let idx = 0;
        while (lo <= hi) {
          const mid = (lo + hi) >> 1;
          if (t < cues[mid].start) hi = mid - 1;
          else if (t >= cues[mid].end) lo = mid + 1;
          else {
            idx = mid;
            break;
          }
        }
        if (t < cues[0].start) idx = 0;
        if (cueIdxRef.current !== idx) {
          cueIdxRef.current = idx;
          setCueIdx(idx);
        }
        const local = Math.max(0, t - (cues[idx]?.start ?? 0));
        cueTRef.current = local;

        // lip sync from word timings
        const words = meta.words;
        let wIdx = -1;
        let wLo = 0;
        let wHi = words.length - 1;
        while (wLo <= wHi) {
          const m = (wLo + wHi) >> 1;
          if (words[m][0] <= t) {
            wIdx = m;
            wLo = m + 1;
          } else wHi = m - 1;
        }
        let lvl = 0.04;
        if (wIdx >= 0) {
          const ws = words[wIdx][0];
          const wd = words[wIdx][1];
          if (t <= ws + wd + 0.07) {
            lvl = 0.45 + 0.55 * Math.abs(Math.sin(t * 33 + wIdx * 1.7));
          }
        }
        speechRef.current = lvl;

        if (lastUi === 0 || performance.now() - lastUi > 80) {
          lastUi = performance.now();
          setCueT(local);
          setAudioClock(t);
        }
      }
    };
    sync();
    const timer = window.setInterval(sync, 50);
    return () => window.clearInterval(timer);
  }, [selected, neural, playing, audioMeta]);

  const stopAudio = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {
        // ignore if audio not ready
      }
    }
  };

  const handleAudioEnded = () => {
    if (!selected || !audioMeta) return;
    const lastIdx = selected.cues.length - 1;
    cueIdxRef.current = lastIdx;
    setCueIdx(lastIdx);
    setCueT(Math.max(0, audioMeta.duration - (audioMeta.cues[lastIdx]?.start ?? 0)));
    setAudioClock(audioMeta.duration);
    speechRef.current = 0.03;
    playingRef.current = false;
    setPlaying(false);
  };

  const handleAudioError = () => {
    // if the cached audio is missing, fall back to the browser voice
    if (!selected) return;
    audioMetaRef.current = null;
    setAudioMeta(null);
    setAudioChecked(true);
  };

  // Cancel speech on close / unmount handled in parent button too
  const closeLibrary = () => {
    cancelSpeech();
    stopAudio();
    playingRef.current = false;
    setPlaying(false);
    onClose();
  };

  const selectLesson = (lesson: AILesson) => {
    cancelSpeech();
    stopAudio();
    setSelectedId(lesson.id);
    setTab('explain');
    cueIdxRef.current = 0;
    cueTRef.current = 0;
    setCueIdx(0);
    setCueT(0);
    setAudioClock(0);
    speechRef.current = 0.04;
    playingRef.current = true;
    setPlaying(true);
  };

  const backToGrid = () => {
    cancelSpeech();
    stopAudio();
    playingRef.current = false;
    setPlaying(false);
    setSelectedId(null);
  };

  // Playback loop
  useEffect(() => {
    const lesson = selected;
    if (!lesson || !playing) return;
    if (!audioChecked) return;
    if (neural) return;
    playingRef.current = true;

    // (Re)start speech for current cue if we are at its beginning (or resuming)
    if (cueTRef.current === 0) {
      speakCue(lesson, cueIdxRef.current);
    }

    let last = performance.now();
    let stopped = false;

    const tick = () => {
      if (stopped) return;
      const now = performance.now();
      const dt = Math.min(0.12, (now - last) / 1000);
      last = now;
      cueTRef.current += dt;
      speechRef.current =
        voiceRef.current && !speechDoneRef.current
          ? 0.35 + 0.45 * Math.abs(Math.sin(now / 88))
          : 0.05;

      const idx = cueIdxRef.current;
      const cue = lesson.cues[idx];
      const dur = cueSeconds(cue.text);
      const timeUp = cueTRef.current >= dur;
      const speechOk = speechDoneRef.current || !voiceRef.current || !('speechSynthesis' in window);
      const forceUp = cueTRef.current >= dur + 8;

      if ((timeUp && speechOk) || forceUp) {
        if (idx + 1 < lesson.cues.length) {
          cueIdxRef.current = idx + 1;
          cueTRef.current = 0;
          setCueIdx(cueIdxRef.current);
          setCueT(0);
          speakCue(lesson, cueIdxRef.current);
        } else {
          cueTRef.current = dur;
          setCueT(dur);
          playingRef.current = false;
          setPlaying(false);
          cancelSpeech();
          return;
        }
      } else {
        setCueT(cueTRef.current);
      }

      if (playingRef.current) {
        window.setTimeout(tick, 80);
      }
    };
    tick();

    return () => {
      stopped = true;
    };
  }, [playing, selected, speakCue, cancelSpeech, audioChecked, neural]);

  const togglePlay = () => {
    if (!selected) return;
    if (playing) {
      playingRef.current = false;
      setPlaying(false);
      cancelSpeech();
      audioRef.current?.pause();
    } else {
      if (neural) {
        const audio = audioRef.current;
        if (audio && audioMeta && audio.currentTime >= audioMeta.duration - 0.3) {
          audio.currentTime = 0;
          cueIdxRef.current = 0;
          setCueIdx(0);
          setCueT(0);
          setAudioClock(0);
        }
      } else if (selected.cues.length > 0) {
        // If lesson finished, restart from cue 0
        const lastIdx = selected.cues.length - 1;
        if (cueIdxRef.current === lastIdx && cueTRef.current >= cueSeconds(selected.cues[lastIdx].text) - 0.3) {
          cueIdxRef.current = 0;
          cueTRef.current = 0;
          setCueIdx(0);
          setCueT(0);
        } else {
          cueTRef.current = 0;
          setCueT(0);
        }
      }
      playingRef.current = true;
      setPlaying(true);
    }
  };

  const restart = () => {
    if (!selected) return;
    cancelSpeech();
    if (neural && audioRef.current) {
      audioRef.current.currentTime = 0;
      setAudioClock(0);
    }
    cueIdxRef.current = 0;
    cueTRef.current = 0;
    setCueIdx(0);
    setCueT(0);
    speechRef.current = 0.04;
    playingRef.current = true;
    setPlaying(true);
  };

  const jumpToCue = (idx: number) => {
    if (!selected) return;
    cancelSpeech();
    cueIdxRef.current = idx;
    cueTRef.current = 0;
    setCueIdx(idx);
    setCueT(0);
    if (neural && audioMeta && audioRef.current) {
      const start = audioMeta.cues[idx]?.start ?? 0;
      audioRef.current.currentTime = start;
      setAudioClock(start);
      speechRef.current = 0.05;
      if (!playingRef.current) {
        playingRef.current = true;
        setPlaying(true);
      }
    } else if (playingRef.current) {
      speakCue(selected, idx);
    } else {
      setPlaying(true);
      playingRef.current = true;
    }
    setTab('explain');
  };

  const seekTo = (t: number) => {
    if (!selected) return;
    const clamped = Math.max(0, Math.min(totalDuration, t));
    if (neural && audioMeta && audioRef.current) {
      audioRef.current.currentTime = clamped;
      setAudioClock(clamped);
      // update cue index
      const cues = audioMeta.cues;
      let idx = 0;
      for (let i = 0; i < cues.length; i++) {
        if (clamped >= cues[i].start) idx = i; else break;
      }
      cueIdxRef.current = idx;
      setCueIdx(idx);
      cueTRef.current = Math.max(0, clamped - (cues[idx]?.start ?? 0));
      setCueT(cueTRef.current);
    } else {
      // non-neural: walk cues
      let acc = 0;
      let idx = 0;
      for (let i = 0; i < cueDurations.length; i++) {
        if (clamped < acc + (cueDurations[i] ?? 0)) { idx = i; break; }
        acc += cueDurations[i] ?? 0;
        if (i === cueDurations.length - 1) idx = i;
      }
      cueIdxRef.current = idx;
      setCueIdx(idx);
      cueTRef.current = Math.max(0, clamped - acc);
      setCueT(cueTRef.current);
      if (playingRef.current) speakCue(selected, idx);
    }
    if (!playingRef.current) {
      playingRef.current = true;
      setPlaying(true);
    }
  };

  const toggleVoice = () => {
    const next = !voiceOn;
    setVoiceOn(next);
    voiceRef.current = next;
    if (!next) cancelSpeech();
  };

  const changeVoice = (name: string) => {
    setVoiceName(name);
    voiceNameRef.current = name;
    if (selected && playingRef.current) {
      cueTRef.current = 0;
      setCueT(0);
      speakCue(selected, cueIdxRef.current);
    }
  };

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AI_LESSONS.filter((l) => {
      const inSubject = filter === 'all' || l.subject === filter;
      const inQuery =
        !q ||
        l.title.toLowerCase().includes(q) ||
        l.subtitle.toLowerCase().includes(q) ||
        l.unitTitle.toLowerCase().includes(q) ||
        l.tags.some((t) => t.toLowerCase().includes(q));
      return inSubject && inQuery;
    });
  }, [filter, query]);

  const subjectCounts = useMemo(() => {
    const map: Record<string, number> = { all: AI_LESSONS.length };
    FILTERS.forEach((f) => {
      if (f !== 'all') map[f] = AI_LESSONS.filter((l) => l.subject === f).length;
    });
    return map;
  }, []);

  const totalRuntime = useMemo(() => AI_LESSONS.reduce((sum, l) => sum + l.duration, 0), []);

  // Prev / next in the full catalogue order
  const selectedIndex = selectedId ? AI_LESSONS.findIndex((l) => l.id === selectedId) : -1;
  const prevLesson = selectedIndex > 0 ? AI_LESSONS[selectedIndex - 1] : null;
  const nextLesson = selectedIndex >= 0 && selectedIndex < AI_LESSONS.length - 1 ? AI_LESSONS[selectedIndex + 1] : null;

  const overlay = useMemo(() => (selected ? buildOverlay(selected, cueIdx) : null), [selected, cueIdx]);
  const hubChapter = selected ? chapterForLesson(selected.id) : undefined;

  // Buddy (PiP guide) follows the narration segment and points to the linked chapter hub.
  const playerBuddy = useMemo<BuddyState | null>(() => {
    if (!selected || !overlay) return null;
    const roleByMode: Record<string, string> = {
      intro: 'INTRO / HOOK',
      teach: 'CONCEPT & DERIVATION',
      formula: 'CONCEPT & DERIVATION',
      solved: 'SOLVED EXAMPLE',
      review: 'RECAP',
      tips: 'EXAM TIPS',
      outro: 'RECAP',
    };
    const role = roleByMode[overlay.mode] ?? 'CONCEPT & DERIVATION';
    let text = overlay.title;
    if (overlay.mode === 'intro') text = selected.hook;
    else if (overlay.mode === 'formula' && overlay.formulaExpr) {
      text = `${overlay.formulaLabel}: ${overlay.formulaExpr}. ${overlay.formulaMeaning ?? ''}`.trim();
    } else if (overlay.mode === 'solved') text = overlay.title;
    else if (overlay.mode === 'review') text = `Revise each formula on the board. ${selected.formulas[0]?.label}: ${selected.formulas[0]?.expr}`;
    else if (overlay.mode === 'tips') text = selected.tips[0] ?? overlay.title;
    else if (overlay.mode === 'outro') {
      text = hubChapter
        ? 'Lesson complete. Open the chapter notes, lab and separate quiz to lock in the marks.'
        : 'Lesson complete. Rewatch any part from the chapter list and try the mixed quiz.';
    } else if (overlay.formulaMeaning) text = `${overlay.title}. ${overlay.formulaMeaning}`;
    const detail = [
      overlay.formulaExpr ? `Formula: ${overlay.formulaLabel} — ${overlay.formulaExpr}` : '',
      selected.tips[0],
      hubChapter ? `Chapter hub: ${hubChapter.title} — notes, lab, quiz and script.` : '',
    ].filter(Boolean);
    return { role, text, detail, speakKey: `${selected.id}-${cueIdx}-${overlay.mode}` };
  }, [selected, overlay, hubChapter, cueIdx]);

  // Muse companion: answers doubts from the open lesson, pauses/resumes the lesson, highlights cues.
  const museSource = useMemo(() => (selected ? sourceFromLesson(selected) : null), [selected]);

  const pauseForMuse = () => {
    playingRef.current = false;
    setPlaying(false);
    cancelSpeech();
    audioRef.current?.pause();
  };

  const resumeForMuse = () => {
    if (!selected) return;
    if (!neural) {
      // Browser voice restarts the current cue cleanly from its first word.
      cueTRef.current = 0;
      setCueT(0);
    }
    playingRef.current = true;
    setPlaying(true);
  };

  const highlightTerm = (term: string) => {
    const words = term.split(/\s+/).filter((w) => w.length >= 4);
    const probe = (words[0] ?? term).toLowerCase();
    const SEL = '.chapter-text, .formula-sheet-card, .solved-card, .solved-step, .player-hook, .explain-body p, .player-tabbody p';
    const findAndFlash = (): boolean => {
      const shell = document.querySelector('.library-shell');
      if (!shell) return false;
      const nodes = Array.from(shell.querySelectorAll<HTMLElement>(SEL));
      const hit =
        nodes.find((el) => (el.textContent ?? '').toLowerCase().includes(term.toLowerCase())) ??
        nodes.find((el) => (el.textContent ?? '').toLowerCase().includes(probe));
      if (!hit) return false;
      hit.scrollIntoView({ behavior: 'smooth', block: 'center' });
      hit.classList.add('muse-flash');
      window.setTimeout(() => hit.classList.remove('muse-flash'), 2800);
      return true;
    };
    if (findAndFlash()) return;
    setTab('formulas');
    window.setTimeout(() => {
      if (!findAndFlash()) {
        setTab('explain');
        window.setTimeout(findAndFlash, 160);
      }
    }, 160);
  };

  const cueDurations = useMemo(() => (selected ? selected.cues.map((c) => cueSeconds(c.text)) : []), [selected]);
  const totalDuration = neural && audioMeta ? audioMeta.duration : cueDurations.reduce((s, d) => s + d, 0);
  const elapsed = neural
    ? audioClock
    : cueDurations.slice(0, cueIdx).reduce((s, d) => s + d, 0) + Math.min(cueT, cueDurations[cueIdx] ?? 0);

  const playerSignals = useMemo(() => chapterPracticeSignals(hubChapter), [hubChapter, tab]);
  const museContext = useMemo<MuseContext | undefined>(() => {
    if (!selected) return undefined;
    const section = overlay?.section ?? 0;
    const secTotal = Math.max(1, selected.sections.length);
    return {
      subject: selected.subject,
      chapter: hubChapter?.id,
      partIndex: Math.min(5, Math.floor((section / secTotal) * 5) + 1),
      activeTab: tab,
      videoTimestamp: elapsed,
      visibleEquations: selected.formulas.map((f) => f.label).slice(0, 6),
      labVariables: selected.formulas.map((f) => f.expr).slice(0, 4),
      recentMistakes: playerSignals.recentMistakes,
      userMasteryTags: playerSignals.userMasteryTags,
    };
  }, [selected, overlay, tab, elapsed, hubChapter, playerSignals]);

  return (
    <div className="library-backdrop" onClick={closeLibrary}>
      <div className="library-shell" onClick={(e) => e.stopPropagation()}>
        {/* ---------- LIBRARY HEADER ---------- */}
        <div className="library-head">
          <div className="library-head-left">
            <div className="library-logo">
              <Film size={17} />
            </div>
            <div>
              <div className="library-title">
                AI Lecture Library <span className="library-title-badge">VIDEO + NOTES</span>
              </div>
                                <div className="library-sub">
                    {AI_LESSONS.length} long-form lessons taught by Aria · {Math.round(totalRuntime / 60)} min total runtime ·
                    one presenter · soft female voice · Muse companion
                  </div>
            </div>
          </div>
          <button className="icon-btn" onClick={closeLibrary} aria-label="Close AI Library">
            <X size={17} />
          </button>
        </div>

        {/* ---------- GRID VIEW ---------- */}
        {!selected && (
          <>
            <div className="library-toolbar">
              <div className="library-search">
                <Search size={14} />
                <input
                  type="text"
                  placeholder="Search lessons, chapters, topics…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                  <button className="search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                    <X size={12} />
                  </button>
                )}
              </div>
              <div className="library-filters">
                {FILTERS.map((f) => {
                  const meta = f === 'all' ? { label: 'All Lessons', accent: '#f8fafc', soft: 'rgba(248,250,252,0.1)' } : LIBRARY_SUBJECT_META[f];
                  const active = filter === f;
                  return (
                    <button
                      key={f}
                      className={`lib-filter ${active ? 'active' : ''}`}
                      style={
                        {
                          '--lf-accent': meta.accent,
                          '--lf-soft': meta.soft,
                        } as React.CSSProperties
                      }
                      onClick={() => setFilter(f)}
                    >
                      {meta.label}
                      <span className="lib-filter-count">{subjectCounts[f] ?? 0}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="library-body">
              {filter !== 'all' && filteredLessons.length > 0 && (
                <div
                  className="library-subject-banner"
                  style={
                    {
                      '--lb-accent': LIBRARY_SUBJECT_META[filter].accent,
                      '--lb-soft': LIBRARY_SUBJECT_META[filter].soft,
                    } as React.CSSProperties
                  }
                >
                  <div className="library-subject-banner-num">{LIBRARY_SUBJECT_META[filter].short}</div>
                  <div className="library-subject-banner-text">
                    <div className="library-subject-banner-title">
                      {LIBRARY_SUBJECT_META[filter].label} · ISC Class XII Chapter Order
                    </div>
                    <div className="library-subject-banner-sub">
                      {filteredLessons.length} video {filteredLessons.length === 1 ? 'chapter' : 'chapters'} arranged in board
                      syllabus order · Unit {String(iscUnitOf(filteredLessons[0].id)).padStart(2, '0')} to Unit{' '}
                      {String(Math.max(...filteredLessons.map((l) => iscUnitOf(l.id)))).padStart(2, '0')}
                    </div>
                  </div>
                  <div className="library-subject-banner-rail">
                    {filteredLessons.map((l, i) => (
                      <React.Fragment key={l.id}>
                        <span className="library-rail-step">
                          <strong>{String(i + 1).padStart(2, '0')}</strong>
                          <em>Unit {String(iscUnitOf(l.id)).padStart(2, '0')}</em>
                        </span>
                        {i < filteredLessons.length - 1 && <span className="library-rail-line" />}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}

              {filteredLessons.length === 0 ? (
                <div className="library-empty">
                  <BookOpen size={30} />
                  <div>No lessons match “{query}”. Try another keyword.</div>
                </div>
              ) : (
                <div className={`library-grid ${filter !== 'all' ? 'isc-ordered' : ''}`}>
                  {filteredLessons.map((lesson, idx) => {
                    const meta = LIBRARY_SUBJECT_META[lesson.subject];
                    return (
                      <button
                        key={lesson.id}
                        className="lesson-card"
                        style={
                          {
                            '--lc-accent': meta.accent,
                            '--lc-soft': meta.soft,
                          } as React.CSSProperties
                        }
                        onClick={() => selectLesson(lesson)}
                      >
                        <div className="lesson-card-thumb">
                          <span className="lesson-order-badge">
                            <strong>{String(idx + 1).padStart(2, '0')}</strong>
                            <em>Unit {String(iscUnitOf(lesson.id)).padStart(2, '0')}</em>
                          </span>
                          <div className="lesson-card-scene">{SCENE_LABELS[lesson.scene]}</div>
                          <span className="lesson-play-badge">
                            <Play size={16} fill="currentColor" />
                          </span>
                          <span className="lesson-duration">
                            <Clock size={11} /> {formatTime(lesson.duration)}
                          </span>
                        </div>
                        <div className="lesson-card-body">
                          <div className="lesson-card-meta">
                            <span className="lesson-subject-pill">{meta.label}</span>
                            <span className="lesson-card-unit">{lesson.unitTitle}</span>
                          </div>
                          <div className="lesson-card-title">{lesson.title}</div>
                          <div className="lesson-card-sub">{lesson.subtitle}</div>
                          <div className="lesson-card-foot">
                            <span>{lesson.sections.length} sections · {lesson.cues.length} parts</span>
                            <span>{lesson.tags.slice(0, 2).join(' · ')}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}

        {/* ---------- PLAYER VIEW ---------- */}
        {selected && (
          <div className="player-wrap has-buddy">
            <div className="player-topbar">
              <button className="player-back" onClick={backToGrid}>
                <ChevronLeft size={15} /> All Lessons
              </button>
              <div className="player-crumb">
                <span style={{ color: LIBRARY_SUBJECT_META[selected.subject].accent }}>
                  {LIBRARY_SUBJECT_META[selected.subject].label}
                </span>
                {' · '}
                {selected.unitTitle}
              </div>
              {hubChapter && onOpenChapter && (
                <button
                  className="player-hub-btn"
                  onClick={() => onOpenChapter(hubChapter.id, 'notes')}
                  title={`Open chapter hub: ${hubChapter.title}`}
                >
                  <BookOpen size={13} /> Chapter notes, lab & quiz
                </button>
              )}
              <div className="player-nav">
                <button
                  className="player-nav-btn"
                  disabled={!prevLesson}
                  onClick={() => prevLesson && selectLesson(prevLesson)}
                  title={prevLesson ? `Previous: ${prevLesson.title}` : 'No previous lesson'}
                >
                  <ChevronLeft size={15} /> Prev
                </button>
                <button
                  className="player-nav-btn"
                  disabled={!nextLesson}
                  onClick={() => nextLesson && selectLesson(nextLesson)}
                  title={nextLesson ? `Next: ${nextLesson.title}` : 'No next lesson'}
                >
                  Next <ChevronRight size={15} />
                </button>
              </div>
            </div>

            <div className="player-layout">
              {/* LEFT: AI VIDEO PLAYER */}
              <div className="player-left">
                <div
                  className="player-screen"
                  style={{ '--pl-accent': selected.accent } as React.CSSProperties}
                >
                  <audio
                    ref={audioRef}
                    className="lesson-audio"
                    src={`/audio/${selected.id}.m4a`}
                    preload="auto"
                    onEnded={handleAudioEnded}
                    onError={handleAudioError}
                  />
                  <LessonStage lesson={selected} playing={playing} overlay={overlay!} speechRef={speechRef} />

                  {/* top overlay */}
                  <div className="screen-top">
                    <span className="screen-ai-pill">
                      <PresenterAvatar size={15} /> ARIA · PRESENTER
                    </span>
                    <span className={`screen-scene-pill ${neural ? 'neural' : ''}`}>
                      {neural ? 'HD NATURAL VOICE' : SCENE_LABELS[selected.scene]}
                    </span>
                  </div>

                  {/* subtitles */}
                  <div className="screen-subtitles">
                    <span className="subtitle-cue-tag">PART {String(cueIdx + 1).padStart(2, '0')}</span>
                    <p>{selected.cues[cueIdx]?.text}</p>
                  </div>

                  {/* big play button when paused */}
                  {!playing && (
                    <button className="screen-big-play" onClick={togglePlay} aria-label="Play lesson">
                      <Play size={28} fill="currentColor" />
                    </button>
                  )}
                </div>

                {/* controls */}
                <div className="player-controls">
                  <div className="player-progress-row">
                  <input
                    type="range"
                    className="scene-scrubber"
                    min={0}
                    max={totalDuration || 1}
                    step={0.1}
                    value={elapsed}
                    onChange={(e) => seekTo(Number(e.target.value))}
                    aria-label="Scene timeline scrubber"
                  />
                    {selected.cues.map((cue, i) => {
                      const dur =
                        neural && audioMeta
                          ? Math.max(0.1, audioMeta.cues[i].end - audioMeta.cues[i].start)
                          : cueSeconds(cue.text);
                      const localT = neural && audioMeta ? Math.max(0, audioClock - audioMeta.cues[i].start) : cueT;
                      const fill = i < cueIdx ? 1 : i === cueIdx ? Math.min(1, localT / dur) : 0;
                      return (
                        <button
                          key={i}
                          className={`seg-progress ${i === cueIdx ? 'current' : ''}`}
                          onClick={() => jumpToCue(i)}
                          title={`Chapter ${i + 1}: ${cue.text.slice(0, 48)}…`}
                        >
                          <span className="seg-fill" style={{ width: `${fill * 100}%` }} />
                        </button>
                      );
                    })}
                  </div>

                  <div className="player-controls-main">
                    <div className="pc-left">
                      <button className="icon-btn" onClick={() => jumpToCue(Math.max(0, cueIdxRef.current - 1))} title="Previous scene" aria-label="Previous scene">
                        <ChevronLeft size={16} />
                      </button>
                      <button className="pc-play" onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
                        {playing ? <Pause size={16} /> : <Play size={16} />}
                      </button>
                      <button className="icon-btn" onClick={() => jumpToCue(Math.min(selected.cues.length - 1, cueIdxRef.current + 1))} title="Next scene" aria-label="Next scene">
                        <ChevronRight size={16} />
                      </button>
                      <button className="icon-btn" onClick={restart} title="Restart lesson">
                        <RotateCcw size={14} />
                      </button>
                      <span className="pc-time">
                        {formatTime(elapsed)} / {formatTime(totalDuration)}
                      </span>
                    </div>
                    <div className="pc-right">
                      <button
                        className={`pc-chip ${voiceOn ? 'active' : ''}`}
                        onClick={toggleVoice}
                        title={voiceOn ? 'AI voice narration is ON' : 'AI voice narration is OFF'}
                      >
                        {voiceOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
                        {voiceOn ? (neural ? 'Aria Voice' : 'AI Voice') : 'Muted'}
                      </button>
                      {neural && (
                        <span className="pc-chip voice-natural" title={`Natural neural voice: ${audioMeta?.voice ?? ''}`}>
                          <Sparkles size={11} /> {voiceOn ? 'Natural Female' : 'Muted'}
                        </span>
                      )}
                      {!neural && voiceOn && (
                        <select
                          className="pc-voice-select"
                          value={voiceName}
                          onChange={(e) => changeVoice(e.target.value)}
                          title="Choose the narrator voice"
                          aria-label="Narrator voice"
                        >
                          <option value="auto">Female voice (auto)</option>
                          {voices.map((v) => (
                            <option key={v.name} value={v.name}>
                              {v.name} ({v.lang})
                            </option>
                          ))}
                        </select>
                      )}
                      <select
                        className="pc-voice-select pc-speed-select"
                        value={speed}
                        onChange={(e) => setSpeed(Number(e.target.value))}
                        title="Playback speed"
                        aria-label="Playback speed"
                      >
                        <option value={0.75}>0.75× slow</option>
                        <option value={1}>1× normal</option>
                        <option value={1.25}>1.25×</option>
                        <option value={1.5}>1.5×</option>
                        <option value={2}>2×</option>
                      </select>
                      <button
                        className="pc-chip"
                        onClick={() => askMuseRef.current?.(`Explain this scene: ${selected.cues[cueIdx]?.text ?? selected.title}`)}
                        title="Ask Buddy about this scene"
                      >
                        <Sparkles size={12} /> Ask Buddy
                      </button>
                      <span className="pc-chip muted">
                        Part {cueIdx + 1}/{selected.cues.length}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Lesson title + hook */}
                <div className="player-title-block">
                  <div className="player-tags">
                    {selected.tags.map((t) => (
                      <span key={t} className="player-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h2 className="player-lesson-title">{selected.title}</h2>
                  <p className="player-lesson-sub">{selected.subtitle}</p>
                  <div className="player-hook">
                    <Lightbulb size={15} />
                    <span>{selected.hook}</span>
                  </div>
                </div>
              </div>

              {/* RIGHT: EXPLANATION PANEL */}
              <div className="player-right">
                <div className="player-tabs">
                  <button className={`player-tab ${tab === 'explain' ? 'active' : ''}`} onClick={() => setTab('explain')}>
                    <BookOpen size={13} /> Explanation
                  </button>
                  <button className={`player-tab ${tab === 'formulas' ? 'active' : ''}`} onClick={() => setTab('formulas')}>
                    <Sigma size={13} /> Formulas
                  </button>
                  <button className={`player-tab ${tab === 'solved' ? 'active' : ''}`} onClick={() => setTab('solved')}>
                    <PenLine size={13} /> Solved Q
                  </button>
                  <button className={`player-tab ${tab === 'chapters' ? 'active' : ''}`} onClick={() => setTab('chapters')}>
                    <Layers size={13} /> Chapters
                  </button>
                </div>

                <div className="player-tabbody">
                  {tab === 'explain' && (
                    <>
                      {selected.sections.map((sec, i) => (
                        <section
                          key={sec.heading}
                          className={`explain-section ${overlay && overlay.section === i ? 'active' : ''}`}
                        >
                          <h4>
                            <span className="explain-num">{String(i + 1).padStart(2, '0')}</span>
                            {sec.heading}
                          </h4>
                          <p>{sec.body}</p>
                        </section>
                      ))}
                      <div className="explain-tips">
                        <div className="explain-tips-head">
                          <Lightbulb size={13} /> Board Exam Tips
                        </div>
                        <ul>
                          {selected.tips.map((tip) => (
                            <li key={tip}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="explain-formula-strip">
                        {selected.formulas.slice(0, 2).map((f) => (
                          <div key={f.label} className="mini-formula">
                            <span>{f.label}</span>
                            <strong>{f.expr}</strong>
                          </div>
                        ))}
                        <button className="mini-formula-more" onClick={() => setTab('formulas')}>
                          All {selected.formulas.length} formulas →
                        </button>
                      </div>
                    </>
                  )}

                  {tab === 'formulas' && (
                    <div className="formula-sheet">
                      {selected.formulas.map((f) => (
                        <div key={f.label} className="formula-sheet-card">
                          <div className="fs-label">{f.label}</div>
                          <div className="fs-expr">{f.expr}</div>
                          <div className="fs-meaning">{f.meaning}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {tab === 'solved' && (
                    <div className="solved-card">
                      <div className="solved-badge">
                        <PenLine size={12} /> Solved ISC-style question
                      </div>
                      <div className="solved-question">{selected.solved.question}</div>
                      <div className="solved-steps">
                        {selected.solved.steps.map((step, i) => (
                          <div key={i} className="solved-step">
                            <span className="step-num">{i + 1}</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                      <div className="solved-answer">
                        <strong>Answer:</strong> {selected.solved.answer}
                      </div>
                    </div>
                  )}

                  {tab === 'chapters' && (
                    <div className="chapter-list">
                      {selected.cues.map((cue, i) => (
                        <button
                          key={i}
                          className={`chapter-item ${i === cueIdx ? 'active' : ''}`}
                          onClick={() => jumpToCue(i)}
                        >
                          <span className="chapter-num">{String(i + 1).padStart(2, '0')}</span>
                          <span className="chapter-text">{cue.text}</span>
                          <span className="chapter-time">
                            {formatTime(
                              neural && audioMeta
                                ? audioMeta.cues[i].end - audioMeta.cues[i].start
                                : cueSeconds(cue.text)
                            )}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            {selected && museSource && playerBuddy && (
              <Muse
                source={museSource}
                accent={selected.accent}
                soft={selected.accentSoft}
                contextLabel={`${LIBRARY_SUBJECT_META[selected.subject].label.toUpperCase()} · ${selected.unitTitle}`}
                sourceId={selected.id}
                state={playerBuddy}
                stage={{
                  t: elapsed,
                  playing,
                  segmentTitle: selected.cues[cueIdx]?.text?.slice(0, 64) ?? selected.title,
                }}
                tab={tab}
                context={museContext}
                onPauseLesson={pauseForMuse}
                onResumeLesson={resumeForMuse}
                onHighlight={highlightTerm}
                askRef={askMuseRef}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
