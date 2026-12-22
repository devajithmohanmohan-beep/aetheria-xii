/* ================================================================
   AETHERIA XII — Muse voice listener
   Wake-phrase detection on top of the Web Speech API.
   Works in Chrome / Edge / Android Chrome. Falls back to the mic
   button and text box inside the Muse panel on other browsers.
   ================================================================ */

export type ListenerState = 'idle' | 'listening' | 'capturing' | 'unsupported' | 'denied' | 'error';

export interface VoiceResult {
  transcript: string;
  isFinal: boolean;
}

export interface MuseVoiceOptions {
  onWake: (question: string, context: { raw: string; viaWakePhrase: boolean }) => void;
  onTranscript?: (res: VoiceResult) => void;
  onState?: (state: ListenerState) => void;
  lang?: string;
}

/** Phrases that mean "stop and explain". */
export const WAKE_PHRASES: string[] = [
  'i have a doubt',
  'i have a doubt in',
  'i have a question',
  'i have doubt',
  'muse i have a doubt',
  'muse doubt',
  'hey muse',
  'ok muse',
  'muse',
  'wait a second',
  'wait a sec',
  'wait wait',
  'explain that again',
  'explain again',
  'explain that once more',
  'please explain',
  'i dont get this',
  'i do not get this',
  "i don't get this",
  'i did not understand',
  'i did not get it',
  'i dont understand',
  "i don't understand",
  'not clear',
  'repeat that',
  'say that again',
  'can you explain',
  'doubt',
  'ek doubt hai',
  'mujhe samajh nahi aaya',
  'samajh nahi aaya',
  'puriyala',
  'enna doubt',
  'konjam puriyala',
];

const norm = (s: string): string =>
  s
    .toLowerCase()
    .replace(/[.,!?;:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** Find a wake phrase in a transcript. Returns the question after it (may be empty). */
export function matchWakePhrase(transcript: string): { matched: boolean; phrase: string; question: string } {
  const n = norm(transcript);
  if (!n) return { matched: false, phrase: '', question: '' };
  // Longest phrases first so "muse i have a doubt" wins over "muse".
  const sorted = [...WAKE_PHRASES].sort((a, b) => b.length - a.length);
  for (const phrase of sorted) {
    const p = norm(phrase);
    const re = new RegExp(`(^|\\s)${p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|\\s)`, 'i');
    const m = n.match(re);
    if (m && m.index !== undefined) {
      const after = n.slice(m.index + m[0].length).trim();
      return { matched: true, phrase, question: after };
    }
  }
  return { matched: false, phrase: '', question: '' };
}

/** True if the browser exposes the Web Speech recognition API. */
export function speechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

interface SRAlternative {
  transcript: string;
  confidence: number;
}
interface SRResult {
  0: SRAlternative;
  isFinal: boolean;
  length: number;
}
interface SREvent {
  resultIndex: number;
  results: { length: number; [i: number]: SRResult };
}
interface SRErrorEvent {
  error?: string;
}
interface SRLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: SREvent) => void) | null;
  onerror: ((e: SRErrorEvent) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}
type SRCtor = new () => SRLike;

export class MuseVoiceListener {
  readonly supported: boolean;
  private rec: SRLike | null = null;
  private opts: MuseVoiceOptions;
  private wantListening = false;
  private captureNext = false;
  state: ListenerState;

  constructor(opts: MuseVoiceOptions) {
    this.opts = opts;
    this.supported = speechRecognitionSupported();
    this.state = this.supported ? 'idle' : 'unsupported';
  }

  private setState(s: ListenerState): void {
    this.state = s;
    this.opts.onState?.(s);
  }

  start(): boolean {
    if (!this.supported) {
      this.setState('unsupported');
      return false;
    }
    if (this.wantListening) return true;
    this.wantListening = true;
    this.spawn();
    return true;
  }

  stop(): void {
    this.wantListening = false;
    this.captureNext = false;
    try {
      this.rec?.stop();
    } catch {
      // ignore
    }
    this.rec = null;
    if (this.state !== 'unsupported') this.setState('idle');
  }

  toggle(): boolean {
    if (this.wantListening) {
      this.stop();
      return false;
    }
    return this.start();
  }

  /** Manual "listening for one question" from the mic button. */
  captureOnce(): boolean {
    if (!this.supported) {
      this.setState('unsupported');
      return false;
    }
    this.captureNext = true;
    if (!this.wantListening) {
      this.wantListening = true;
      this.spawn();
    }
    this.setState('capturing');
    return true;
  }

  private spawn(): void {
    const w = window as unknown as { SpeechRecognition?: SRCtor; webkitSpeechRecognition?: SRCtor };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) return;
    try {
      const rec = new Ctor();
      rec.lang = this.opts.lang ?? 'en-IN';
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.onstart = () => {
        this.setState(this.captureNext ? 'capturing' : 'listening');
      };
      rec.onresult = (e) => this.handleResult(e);
      rec.onerror = (e) => {
        const err = e.error ?? '';
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          this.wantListening = false;
          this.setState('denied');
        } else if (err === 'no-speech' || err === 'aborted') {
          // harmless; the browser will end and restart
        } else {
          this.setState('error');
        }
      };
      rec.onend = () => {
        this.rec = null;
        if (this.wantListening) {
          // continuous mode: restart after a short gap
          window.setTimeout(() => {
            if (this.wantListening && !this.rec) this.spawn();
          }, 350);
        } else if (this.state !== 'denied' && this.state !== 'unsupported') {
          this.setState('idle');
        }
      };
      this.rec = rec;
      rec.start();
    } catch {
      this.wantListening = false;
      this.setState('error');
    }
  }

  private handleResult(e: SREvent): void {
    let interim = '';
    let finalText = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      const text = r[0]?.transcript ?? '';
      if (r.isFinal) finalText += text;
      else interim += text;
    }
    if (interim) this.opts.onTranscript?.({ transcript: interim, isFinal: false });

    if (this.captureNext) {
      // Capture mode: the transcript itself is the question (after the wake phrase, or raw).
      const probe = finalText || interim;
      if (probe.trim().length >= 4) {
        const wake = matchWakePhrase(probe);
        const question = wake.matched ? wake.question || probe.trim() : probe.trim();
        this.opts.onTranscript?.({ transcript: probe, isFinal: Boolean(finalText) });
        if (finalText) {
          this.captureNext = false;
          this.opts.onWake(question, { raw: finalText.trim(), viaWakePhrase: wake.matched });
          if (this.wantListening) this.setState('listening');
        }
      }
      return;
    }

    // Wake-word mode: check interim (fast) and final (reliable).
    const probe = interim || finalText;
    this.opts.onTranscript?.({ transcript: probe, isFinal: Boolean(finalText) });
    if (!probe) return;
    const wake = matchWakePhrase(probe);
    if (!wake.matched) return;
    if (wake.question.length >= 5) {
      // "Muse, explain why the sky is blue" — wake phrase and question in one go.
      this.opts.onWake(wake.question, { raw: probe, viaWakePhrase: true });
      try {
        this.rec?.stop();
      } catch {
        // ignore
      }
    } else if (finalText) {
      // Only the wake phrase: listen for the question next.
      this.captureNext = true;
      this.setState('capturing');
      this.opts.onWake('', { raw: finalText.trim(), viaWakePhrase: true });
    }
  }
}
