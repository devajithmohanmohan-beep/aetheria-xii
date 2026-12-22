/* ================================================================
   AETHERIA XII — Physics & STEM Simulation Core
   Fixed-timestep integration, delta-time clamping, SI units,
   dimensional readouts, uncertainty propagation and CSV/JSON export.
   Framework-agnostic helpers + one small React hook.
   ================================================================ */
import { useEffect, useRef, useState } from 'react';

export const FIXED_STEP = 1 / 120; // seconds (120 Hz fixed physics step)
export const MAX_FRAME_DT = 0.05; // clamp: never integrate more than 50 ms at once

export const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
export const clampDt = (dt: number, max = MAX_FRAME_DT): number => clamp(Number.isFinite(dt) ? dt : 0, 0, max);

/** Round for display. Keeps very small / very large numbers readable. */
export function fmt(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 1e-3 || abs >= 1e6)) return value.toExponential(Math.max(1, digits));
  return value.toFixed(digits);
}

export interface SimSample {
  /** Optional time column. Any other numeric or text column is allowed. */
  t?: number;
  [key: string]: number | string | undefined;
}

/** Fixed-timestep runner. Feed it real elapsed time; it calls step(t, h) for each fixed step. */
export class FixedStepSim {
  t = 0;
  private acc = 0;
  constructor(public h = FIXED_STEP, public maxSubSteps = 8) {}
  advance(realDt: number, step?: (t: number, h: number) => void): number {
    this.acc += clampDt(realDt);
    let sub = 0;
    while (this.acc >= this.h && sub < this.maxSubSteps) {
      this.acc -= this.h;
      this.t += this.h;
      step?.(this.t, this.h);
      sub += 1;
    }
    if (sub === this.maxSubSteps) this.acc = 0; // drop backlog instead of spiralling
    return this.t;
  }
  reset(): void {
    this.t = 0;
    this.acc = 0;
  }
}

/**
 * Deterministic simulation clock driven by a fixed-timestep loop on setInterval.
 * (setInterval is used instead of requestAnimationFrame so the lab also advances in
 * throttled background previews; delta-time clamping keeps it stable.)
 */
export function useSimClock(
  running: boolean,
  opts: { speed?: number; maxTime?: number; loop?: boolean; onReset?: () => void } = {}
): { time: number; reset: () => void; seek: (t: number) => void } {
  const { speed = 1, maxTime, loop = false, onReset } = opts;
  const [time, setTime] = useState(0);
  const simRef = useRef<FixedStepSim | null>(null);
  if (!simRef.current) simRef.current = new FixedStepSim();
  const lastRef = useRef<number>(0);
  const speedRef = useRef(speed);
  speedRef.current = speed;

  useEffect(() => {
    if (!running) return;
    lastRef.current = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const realDt = ((now - lastRef.current) / 1000) * speedRef.current;
      lastRef.current = now;
      const sim = simRef.current!;
      sim.advance(realDt);
      let t = sim.t;
      if (maxTime && t >= maxTime) {
        if (loop) {
          sim.reset();
          onReset?.();
          t = 0;
        } else {
          t = maxTime;
          sim.t = maxTime;
        }
      }
      setTime(t);
    }, 40);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, maxTime, loop]);

  const reset = () => {
    simRef.current?.reset();
    onReset?.();
    setTime(0);
  };
  const seek = (t: number) => {
    if (simRef.current) simRef.current.t = Math.max(0, t);
    setTime(Math.max(0, t));
  };
  return { time, reset, seek };
}

/* ------------------------------------------------------------------ */
/* SI units and dimensional analysis                                   */
/* ------------------------------------------------------------------ */

export const SI_DIMENSIONS: Record<string, string> = {
  'V': 'M L² T⁻³ I⁻¹',
  'A': 'I',
  'Ω': 'M L² T⁻³ I⁻²',
  'F': 'M⁻¹ L⁻² T⁴ I²',
  'H': 'M L² T⁻² I⁻²',
  'C': 'I T',
  'J': 'M L² T⁻²',
  'W': 'M L² T⁻³',
  'Hz': 'T⁻¹',
  'eV': 'M L² T⁻²',
  'm': 'L',
  'm s⁻¹': 'L T⁻¹',
  'mol L⁻¹': 'N L⁻³',
  's⁻¹': 'T⁻¹',
  'S cm² mol⁻¹': 'conductance × area / amount',
  'V K⁻¹': 'M L² T⁻³ I⁻¹ K⁻¹',
  '%': 'dimensionless',
};

export interface UnitReadout {
  label: string;
  value: string;
  unit: string;
  dimension: string;
}

export function unitReadout(label: string, value: number, unit: string, digits = 2): UnitReadout {
  return { label, value: fmt(value, digits), unit, dimension: SI_DIMENSIONS[unit] ?? 'see ISC data booklet' };
}

/* ------------------------------------------------------------------ */
/* Measurement errors and uncertainty propagation                      */
/* ------------------------------------------------------------------ */

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface ErrorToggles {
  systematic: boolean;
  random: boolean;
}

/** Add systematic bias (fixed offset) and/or Gaussian random error to a reading. */
export function perturb(
  trueValue: number,
  toggles: ErrorToggles,
  opts: { systematicPct?: number; randomSdPct?: number; rng?: () => number } = {}
): number {
  const { systematicPct = 2.5, randomSdPct = 1.8, rng = Math.random } = opts;
  let v = trueValue;
  if (toggles.systematic) v *= 1 + systematicPct / 100;
  if (toggles.random) {
    // Box–Muller normal sample
    const u = Math.max(1e-9, rng());
    const w = Math.max(1e-9, rng());
    const z = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * w);
    v += trueValue * (randomSdPct / 100) * z;
  }
  return v;
}

export function stats(values: number[]): { mean: number; sd: number; se: number; n: number } {
  const n = values.length;
  if (!n) return { mean: NaN, sd: NaN, se: NaN, n: 0 };
  const mean = values.reduce((s, v) => s + v, 0) / n;
  const variance = n > 1 ? values.reduce((s, v) => s + (v - mean) ** 2, 0) / (n - 1) : 0;
  const sd = Math.sqrt(variance);
  return { mean, sd, se: sd / Math.sqrt(n), n };
}

/** Relative uncertainty for a product / quotient: add fractional uncertainties in quadrature. */
export function combineRelative(relatives: number[]): number {
  return Math.sqrt(relatives.reduce((s, r) => s + r * r, 0));
}

/* ------------------------------------------------------------------ */
/* Exportable data tables (CSV / JSON)                                 */
/* ------------------------------------------------------------------ */

export function toCSV(rows: SimSample[]): string {
  if (!rows.length) return '';
  const cols: string[] = [];
  rows.forEach((r) => Object.keys(r).forEach((k) => !cols.includes(k) && cols.push(k)));
  const esc = (v: number | string | undefined) => {
    const s = v === undefined ? '' : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c] ?? '')).join(','))].join('\n');
}

export function toJSONTable(rows: SimSample[], meta: Record<string, unknown> = {}): string {
  return JSON.stringify({ generatedBy: 'AETHERIA XII simCore', ...meta, rows }, null, 2);
}

function saveFile(name: string, content: string, mime: string): void {
  if (typeof document === 'undefined') return;
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadCSV(name: string, rows: SimSample[]): void {
  saveFile(`${name}.csv`, toCSV(rows), 'text/csv;charset=utf-8');
}
export function downloadJSON(name: string, rows: SimSample[], meta: Record<string, unknown> = {}): void {
  saveFile(`${name}.json`, toJSONTable(rows, meta), 'application/json;charset=utf-8');
}

/* ------------------------------------------------------------------ */
/* Tiny colour helpers for canvas labs (shared single-studio palette)  */
/* ------------------------------------------------------------------ */

export const CANVAS = {
  bg: '#0a0f1c',
  panel: '#0f1626',
  grid: 'rgba(148, 163, 184, 0.14)',
  axis: 'rgba(148, 163, 184, 0.55)',
  text: '#e2e8f0',
  dim: '#94a3b8',
  good: '#34d399',
  warn: '#fbbf24',
  bad: '#f87171',
  cool: '#38bdf8',
  violet: '#a78bfa',
};

/** Prepare a crisp canvas for the current CSS size. Returns null if size is zero. */
export function fitCanvas(canvas: HTMLCanvasElement, cssHeight = 300): { ctx: CanvasRenderingContext2D; w: number; h: number } | null {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || 640;
  const h = cssHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}
