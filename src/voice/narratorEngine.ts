/* ================================================================
   AETHERIA XII — Narrator Engine (voice adapter)
   One softer, human-like female narration layer for every lesson.
   - Web Speech API adapter (soft female voice selection, calm rate, pitch)
   - Pre-rendered audio track support (HTMLAudioElement, 0.75x–1.5x)
   - Captions sync callback per spoken chunk
   - Handles [PAUSE 1.5s] markers in scripts
   ================================================================ */

export type NarratorStatus = 'unsupported' | 'idle' | 'speaking' | 'paused' | 'audio';

export interface NarratorOptions {
  /** 0.75 to 1.5. Default 0.95 (slightly slower than normal for a softer delivery). */
  rate?: number;
  /** 0 = muted. Volume for both TTS and audio track. */
  volume?: number;
}

export interface SpeakRequest {
  text: string;
  rate?: number;
  onCaption?: (caption: string, index: number) => void;
  onDone?: () => void;
}

const SOFT_FEMALE =
  /(female|woman|samantha|victoria|karen|moira|tessa|fiona|serena|kate|allison|ava|susan|zira|hazel|aria|jenny|michelle|sonia|neerja|heera|veena|priya|swara|google uk english female|google us english)/i;
const MALE =
  /(\bmale\b|\bman\b|david|mark|daniel|alex|fred|george|james|\btom\b|guy|ryan|rishi|ravi|prabhat|hemant|madhur|google uk english male)/i;

export function voiceScore(v: SpeechSynthesisVoice): number {
  let s = 0;
  if (SOFT_FEMALE.test(v.name)) s += 100;
  if (MALE.test(v.name)) s -= 100;
  if (/^en[-_]IN/i.test(v.lang)) s += 30;
  else if (/^en[-_]GB/i.test(v.lang)) s += 22;
  else if (/^en[-_]US/i.test(v.lang)) s += 14;
  if (v.localService) s += 5;
  return s;
}

export function pickSoftFemaleVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const english = voices.filter((v) => /^en/i.test(v.lang));
  const pool = english.length ? english : voices;
  return [...pool].sort((a, b) => voiceScore(b) - voiceScore(a))[0];
}

/** Turn symbols into calmly spoken words for TTS. */
export function speakable(text: string): string {
  return text
    .replace(/\[PAUSE[^\]]*\]/gi, ' ')
    .replace(/\[[A-Z_ ]+:[^\]]*\]/g, ' ')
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
    .replace(/λ/g, ' lambda ')
    .replace(/θ/g, ' theta ')
    .replace(/ω/g, ' omega ')
    .replace(/µ/g, ' micro ')
    .replace(/⁻¹/g, ' to the power minus one')
    .replace(/−/g, ' minus ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'");
}

type Chunk = { kind: 'speak'; text: string } | { kind: 'pause'; seconds: number };

export function chunkForSpeech(raw: string, maxLen = 180): Chunk[] {
  const chunks: Chunk[] = [];
  const parts = raw.split(/(\[PAUSE\s+\d+(?:\.\d+)?s\])/gi);
  for (const part of parts) {
    const m = part.match(/^\[PAUSE\s+(\d+(?:\.\d+)?)s\]$/i);
    if (m) {
      chunks.push({ kind: 'pause', seconds: parseFloat(m[1]) });
      continue;
    }
    const clean = speakable(part).replace(/\s+/g, ' ').trim();
    if (!clean) continue;
    const sentences = clean.split(/(?<=[.!?])\s+/);
    let buf = '';
    for (const s of sentences) {
      if ((buf + ' ' + s).trim().length > maxLen && buf) {
        chunks.push({ kind: 'speak', text: buf.trim() });
        buf = s;
      } else {
        buf = `${buf} ${s}`.trim();
      }
    }
    if (buf) chunks.push({ kind: 'speak', text: buf });
  }
  return chunks;
}

export class NarratorEngine {
  rate: number;
  volume: number;
  private status: NarratorStatus = 'idle';
  private timers = new Set<number>();
  private runId = 0;
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<(s: NarratorStatus) => void>();
  private captionCb: ((caption: string, index: number) => void) | null = null;
  private doneCb: (() => void) | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;

  constructor(opts: NarratorOptions = {}) {
    this.rate = Math.min(1.5, Math.max(0.75, opts.rate ?? 0.95));
    this.volume = opts.volume ?? 1;
  }

  get supported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  }

  getStatus(): NarratorStatus {
    return this.status;
  }

  subscribe(fn: (s: NarratorStatus) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private setStatus(s: NarratorStatus): void {
    this.status = s;
    this.listeners.forEach((fn) => fn(s));
  }

  setRate(rate: number): void {
    this.rate = Math.min(1.5, Math.max(0.75, rate));
    if (this.audio) this.audio.playbackRate = this.rate;
  }

  setVolume(v: number): void {
    this.volume = Math.min(1, Math.max(0, v));
    if (this.audio) this.audio.volume = this.volume;
    if (this.volume === 0 && this.audio && !this.audio.paused) this.audio.pause();
  }

  /** Load a pre-rendered narration track (for example /audio/vid-chem-2.mp3). */
  attachAudio(url: string): boolean {
    if (typeof Audio === 'undefined') return false;
    this.detachAudio();
    const audio = new Audio(url);
    audio.preload = 'metadata';
    audio.playbackRate = this.rate;
    audio.volume = this.volume;
    this.audio = audio;
    return true;
  }

  detachAudio(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio = null;
    }
  }

  /** Play the attached pre-rendered track from a time. Returns false if no track exists. */
  async playTrack(startAt = 0, onTime?: (t: number, duration: number) => void, onEnd?: () => void): Promise<boolean> {
    const audio = this.audio;
    if (!audio) return false;
    this.stop();
    try {
      audio.currentTime = Math.max(0, startAt);
      audio.playbackRate = this.rate;
      audio.volume = this.volume;
      await audio.play();
      this.setStatus('audio');
      audio.ontimeupdate = () => onTime?.(audio.currentTime, audio.duration || 0);
      audio.onended = () => {
        this.setStatus('idle');
        onEnd?.();
      };
      return true;
    } catch {
      return false;
    }
  }

  pause(): void {
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
      this.setStatus('paused');
      return;
    }
    if (this.supported && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      this.setStatus('paused');
    }
  }

  resume(): void {
    if (this.audio && this.audio.paused && this.status === 'paused') {
      void this.audio.play();
      this.setStatus('audio');
      return;
    }
    if (this.supported && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      this.setStatus('speaking');
    }
  }

  seekTrack(t: number): void {
    if (this.audio) this.audio.currentTime = Math.max(0, t);
  }

  stop(): void {
    this.runId += 1;
    this.timers.forEach((id) => window.clearTimeout(id));
    this.timers.clear();
    if (this.audio) {
      this.audio.pause();
      this.audio.ontimeupdate = null;
      this.audio.onended = null;
    }
    if (this.supported) window.speechSynthesis.cancel();
    this.currentUtterance = null;
    this.captionCb = null;
    this.doneCb = null;
    if (this.status !== 'unsupported') this.setStatus('idle');
  }

  /** Speak text with the soft female voice. Splits by sentence and honours [PAUSE Xs]. */
  speak(req: SpeakRequest): void {
    if (!this.supported) {
      this.setStatus('unsupported');
      req.onDone?.();
      return;
    }
    this.stop();
    const runId = this.runId;
    const rate = Math.min(1.5, Math.max(0.75, req.rate ?? this.rate));
    this.captionCb = req.onCaption ?? null;
    this.doneCb = req.onDone ?? null;
    const chunks = chunkForSpeech(req.text);
    if (!chunks.length) {
      req.onDone?.();
      return;
    }
    const voices = window.speechSynthesis.getVoices();
    const voice = pickSoftFemaleVoice(voices);
    this.setStatus('speaking');
    let speakIndex = 0;

    const next = (i: number) => {
      if (runId !== this.runId) return;
      if (i >= chunks.length) {
        this.setStatus('idle');
        const done = this.doneCb;
        this.doneCb = null;
        done?.();
        return;
      }
      const chunk = chunks[i];
      if (chunk.kind === 'pause') {
        const id = window.setTimeout(() => next(i + 1), chunk.seconds * 1000 / rate);
        this.timers.add(id);
        return;
      }
      const capIndex = speakIndex++;
      this.captionCb?.(chunk.text, capIndex);
      const u = new SpeechSynthesisUtterance(chunk.text);
      u.lang = voice?.lang ?? 'en-IN';
      if (voice) u.voice = voice;
      u.rate = rate;
      u.pitch = 1.04;
      u.volume = this.volume;
      this.currentUtterance = u;
      u.onend = () => {
        this.timers.add(window.setTimeout(() => next(i + 1), 70));
      };
      u.onerror = () => {
        this.timers.add(window.setTimeout(() => next(i + 1), 70));
      };
      window.speechSynthesis.speak(u);
    };
    // Some browsers load voices asynchronously.
    if (!voices.length && typeof window.speechSynthesis.addEventListener === 'function') {
      const once = () => {
        window.speechSynthesis.removeEventListener('voiceschanged', once);
        next(0);
      };
      window.speechSynthesis.addEventListener('voiceschanged', once);
      const fallback = window.setTimeout(() => {
        window.speechSynthesis.removeEventListener('voiceschanged', once);
        if (window.speechSynthesis.pending && runId === this.runId) next(0);
      }, 400);
      this.timers.add(fallback);
      // still start immediately on most browsers
      next(0);
    } else {
      next(0);
    }
  }

  /** Short spoken acknowledgement (Muse / Buddy lines). */
  say(text: string, opts: { rate?: number; onDone?: () => void } = {}): void {
    this.speak({ text, rate: opts.rate ?? 0.98, onDone: opts.onDone });
  }
}

/** Shared narrator for the chapter studio. */
export const narrator = typeof window !== 'undefined' ? new NarratorEngine({ rate: 0.95 }) : new NarratorEngine();

export const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5] as const;
