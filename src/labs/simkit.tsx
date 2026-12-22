import React, { useEffect, useRef } from 'react';
import { Download, FileJson } from 'lucide-react';
import { downloadCSV, downloadJSON, fitCanvas, type SimSample } from '../engine/simCore';

/* Shared UI kit for every subject lab. Keeps one look across PCMB. */

export interface SimProps {
  /** True while the studio timeline is playing. */
  running: boolean;
  accent: string;
  /** Playback speed for the sim clock (0.5 – 2). */
  speed?: number;
}

export const SimCanvas: React.FC<{
  height?: number;
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
  deps: React.DependencyList;
  ariaLabel: string;
}> = ({ height = 300, draw, deps, ariaLabel }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const paint = () => {
      const canvas = ref.current;
      if (!canvas) return;
      const fit = fitCanvas(canvas, height);
      if (fit) draw(fit.ctx, fit.w, fit.h);
    };
    paint();
    window.addEventListener('resize', paint);
    return () => window.removeEventListener('resize', paint);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return (
    <canvas
      ref={ref}
      className="sim-canvas"
      style={{ height }}
      role="img"
      aria-label={ariaLabel}
    />
  );
};

export const SimHeader: React.FC<{
  title: string;
  badge: string;
  onCSV: () => void;
  onJSON: () => void;
}> = ({ title, onCSV, onJSON }) => (
  <div className="sim-head">
    <div>
      <div className="sim-kicker">Interactive ISC lab · live model</div>
      <h3 className="sim-title">{title}</h3>
    </div>
    <div className="sim-export">
      <button className="sim-export-btn" onClick={onCSV} title="Download the current data table as CSV">
        <Download size={13} /> CSV
      </button>
      <button className="sim-export-btn" onClick={onJSON} title="Download the current data table as JSON">
        <FileJson size={13} /> JSON
      </button>
    </div>
  </div>
);

export const Slider: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  digits?: number;
  onChange: (v: number) => void;
}> = ({ label, value, min, max, step, unit, digits = 2, onChange }) => (
  <label className="sim-slider">
    <span>
      {label} <strong>{value.toFixed(digits)}{unit ? ` ${unit}` : ''}</strong>
    </span>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
    />
  </label>
);

export const Segmented: React.FC<{
  label?: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}> = ({ label, value, options, onChange }) => (
  <div className="sim-seg" role="group" aria-label={label}>
    {label && <span className="sim-seg-label">{label}</span>}
    <div className="sim-seg-btns">
      {options.map((o) => (
        <button
          key={o.value}
          className={`sim-seg-btn ${value === o.value ? 'active' : ''}`}
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  </div>
);

export const Toggle: React.FC<{
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}> = ({ label, checked, onChange }) => (
  <button
    className={`sim-toggle ${checked ? 'on' : ''}`}
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
  >
    <span className="sim-toggle-dot" />
    {label}
  </button>
);

export const Readout: React.FC<{
  items: { label: string; value: string; unit?: string; dim?: string; tone?: 'good' | 'warn' }[];
}> = ({ items }) => (
  <div className="sim-readouts">
    {items.map((it) => (
      <div key={it.label} className={`sim-readout ${it.tone ? `tone-${it.tone}` : ''}`}>
        <span className="sim-readout-label">{it.label}</span>
        <strong className="sim-readout-value">
          {it.value}
          {it.unit ? <em> {it.unit}</em> : null}
        </strong>
        {it.dim && <span className="sim-readout-dim">[{it.dim}]</span>}
      </div>
    ))}
  </div>
);

export function exportRows(name: string, rows: SimSample[]): void {
  downloadCSV(`aetheria-${name}`, rows);
}
export function exportRowsJSON(name: string, rows: SimSample[], meta: Record<string, unknown> = {}): void {
  downloadJSON(`aetheria-${name}`, rows, meta);
}
