import React, { useMemo, useState } from 'react';
import { CANVAS, fmt, useSimClock, type SimSample } from '../../engine/simCore';
import { Readout, Segmented, SimCanvas, SimHeader, Slider, exportRows, exportRowsJSON, type SimProps } from '../simkit';

/* ================================================================
   mth-4 · Derivative & maxima–minima explorer (open-box volume, cubic)
   ================================================================ */
interface Fn {
  name: string;
  f: (x: number) => number;
  df: (x: number) => number;
  d2f: (x: number) => number;
  lo: number;
  hi: number;
  note: string;
}

const FUNCTIONS: Record<string, Fn> = {
  box: {
    name: 'Open box V(x) = x(8 − 2x)²',
    f: (x) => x * Math.pow(8 - 2 * x, 2),
    df: (x) => 64 - 64 * x + 12 * x * x,
    d2f: (x) => -64 + 24 * x,
    lo: 0,
    hi: 4,
    note: 'V′ = 0 gives x = 4/3 (maximum) or x = 4 (rejected, zero volume).',
  },
  cubic: {
    name: 'Cubic f(x) = x³ − 3x',
    f: (x) => x ** 3 - 3 * x,
    df: (x) => 3 * x * x - 3,
    d2f: (x) => 6 * x,
    lo: -2.5,
    hi: 2.5,
    note: 'Local maximum at x = −1, local minimum at x = +1.',
  },
  exp: {
    name: 'Exponential f(x) = x e^(−x)',
    f: (x) => x * Math.exp(-x),
    df: (x) => (1 - x) * Math.exp(-x),
    d2f: (x) => (x - 2) * Math.exp(-x),
    lo: 0,
    hi: 6,
    note: 'Maximum at x = 1 with value 1/e ≈ 0.368.',
  },
};

export const DerivativeLab: React.FC<SimProps> = ({ running, accent, speed = 1 }) => {
  const [fnKey, setFnKey] = useState('box');
  const fn = FUNCTIONS[fnKey];
  const [x0, setX0] = useState(fnKey === 'box' ? 1.33 : 0.8);
  const { time } = useSimClock(running, { speed, loop: true, maxTime: 8 });

  // Gentle auto-sweep of the point while playing, so the tangent visibly moves.
  const sweep = running && time >= 0 ? (Math.sin(time * 0.9 - Math.PI / 2) * 0.5 + 0.5) : null;
  const x = fn.lo + (fn.hi - fn.lo) * (sweep !== null ? 0.08 + 0.84 * sweep : (x0 - fn.lo) / (fn.hi - fn.lo));
  const y = fn.f(x);
  const dy = fn.df(x);
  const d2y = fn.d2f(x);
  const kind = Math.abs(dy) < 0.08 ? (d2y < 0 ? 'Local maximum' : d2y > 0 ? 'Local minimum' : 'Stationary point (check V″)') : dy > 0 ? 'Increasing' : 'Decreasing';

  const rows: SimSample[] = useMemo(() => {
    const f = FUNCTIONS[fnKey];
    const out: SimSample[] = [];
    for (let i = 0; i <= 40; i++) {
      const xx = f.lo + ((f.hi - f.lo) * i) / 40;
      out.push({ x: Number(xx.toFixed(3)), 'f(x)': Number(f.f(xx).toFixed(4)), "f'(x)": Number(f.df(xx).toFixed(4)), "f''(x)": Number(f.d2f(xx).toFixed(4)) });
    }
    return out;
  }, [fnKey]);

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = CANVAS.bg;
    ctx.fillRect(0, 0, w, h);
    const pad = { l: 46, r: 20, t: 26, b: 34 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    // sample range
    let yMin = Infinity;
    let yMax = -Infinity;
    for (let i = 0; i <= 120; i++) {
      const xx = fn.lo + ((fn.hi - fn.lo) * i) / 120;
      const yy = fn.f(xx);
      yMin = Math.min(yMin, yy);
      yMax = Math.max(yMax, yy);
    }
    const span = Math.max(1e-6, yMax - yMin);
    yMin -= span * 0.08;
    yMax += span * 0.08;
    const X = (xx: number) => pad.l + ((xx - fn.lo) / (fn.hi - fn.lo)) * pw;
    const Y = (yy: number) => pad.t + ph * (1 - (yy - yMin) / (yMax - yMin));
    // grid + axes
    ctx.strokeStyle = CANVAS.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const gy = pad.t + (ph * i) / 4;
      ctx.beginPath();
      ctx.moveTo(pad.l, gy);
      ctx.lineTo(pad.l + pw, gy);
      ctx.stroke();
    }
    ctx.strokeStyle = CANVAS.axis;
    ctx.lineWidth = 1.4;
    if (yMin < 0 && yMax > 0) {
      ctx.beginPath();
      ctx.moveTo(pad.l, Y(0));
      ctx.lineTo(pad.l + pw, Y(0));
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, pad.t + ph);
    ctx.stroke();
    ctx.fillStyle = CANVAS.dim;
    ctx.font = '10.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 4; i++) {
      const xx = fn.lo + ((fn.hi - fn.lo) * i) / 4;
      ctx.fillText(fmt(xx, 1), X(xx), h - 16);
    }
    ctx.textAlign = 'right';
    ctx.fillText(fmt(yMax, 1), pad.l - 6, pad.t + 6);
    ctx.fillText(fmt(yMin, 1), pad.l - 6, pad.t + ph);
    // curve
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const xx = fn.lo + ((fn.hi - fn.lo) * i) / 160;
      const px = X(xx);
      const py = Y(fn.f(xx));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    // tangent line at x
    const xl1 = Math.max(fn.lo, x - (fn.hi - fn.lo) * 0.22);
    const xl2 = Math.min(fn.hi, x + (fn.hi - fn.lo) * 0.22);
    ctx.strokeStyle = CANVAS.warn;
    ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(X(xl1), Y(y + dy * (xl1 - x)));
    ctx.lineTo(X(xl2), Y(y + dy * (xl2 - x)));
    ctx.stroke();
    ctx.setLineDash([]);
    // point + slope triangle
    ctx.fillStyle = CANVAS.good;
    ctx.beginPath();
    ctx.arc(X(x), Y(y), 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = CANVAS.text;
    ctx.font = '600 11px ui-sans-serif, system-ui';
    ctx.textAlign = 'left';
    ctx.fillText(`(${fmt(x, 2)}, ${fmt(y, 2)})  slope f′ = ${fmt(dy, 2)}`, X(x) + 10, Y(y) - 10);
    ctx.fillStyle = CANVAS.dim;
    ctx.font = '11px ui-sans-serif, system-ui';
    ctx.fillText(fn.name, pad.l + 6, pad.t + 12);
  };

  return (
    <div>
      <SimHeader
        title="Derivative & stationary-point explorer"
        badge="Calculus"
        onCSV={() => exportRows('mth-4-derivative-points', rows)}
        onJSON={() => exportRowsJSON('mth-4-derivative-points', rows, { function: fn.name, x, y, slope: dy, secondDerivative: d2y })}
      />
      <SimCanvas height={300} draw={draw} deps={[fnKey, x, time, accent]} ariaLabel="Curve with a moving tangent line and the point of tangency" />
      <div className="sim-grid">
        <Segmented
          label="Function"
          value={fnKey}
          onChange={(k) => {
            setFnKey(k);
            setX0(k === 'box' ? 1.33 : 0.8);
          }}
          options={[
            { value: 'box', label: 'Open box V(x)' },
            { value: 'cubic', label: 'x³ − 3x' },
            { value: 'exp', label: 'x e⁻ˣ' },
          ]}
        />
        <Slider label="Point x" value={x} min={fn.lo} max={fn.hi} step={0.01} onChange={() => undefined} />
      </div>
      <p className="sim-note">{fn.note}</p>
      <Readout
        items={[
          { label: 'f(x)', value: fmt(y, 3), unit: '', dim: 'dimensionless' },
          { label: 'First derivative f′(x)', value: fmt(dy, 3), unit: '', dim: 'per unit x', tone: 'good' },
          { label: 'Second derivative f″(x)', value: fmt(d2y, 3), unit: '', dim: 'per unit x²' },
          { label: 'Nature at this point', value: kind, unit: '', dim: '' },
          { label: 'Open-box volume', value: fnKey === 'box' ? `${fmt(y, 2)} cm³ at x = ${fmt(x, 2)} cm` : '—', unit: '', dim: '' },
        ]}
      />
    </div>
  );
};

/* ================================================================
   mth-5 · Riemann sums — area under y = x² on [0, 2]
   ================================================================ */
const AREA_FNS: Record<string, { label: string; f: (x: number) => number; F: (x: number) => number }> = {
  square: { label: 'y = x²', f: (x) => x * x, F: (x) => (x ** 3) / 3 },
  cube: { label: 'y = x³', f: (x) => x ** 3, F: (x) => (x ** 4) / 4 },
  sin: { label: 'y = sin x (0 to π)', f: Math.sin, F: (x) => -Math.cos(x) },
};

export const RiemannLab: React.FC<SimProps> = ({ running, accent, speed = 1 }) => {
  const [fnKey, setFnKey] = useState('square');
  const [n, setN] = useState(8);
  const [method, setMethod] = useState('mid');
  const fn = AREA_FNS[fnKey];
  const a = 0;
  const b = fnKey === 'sin' ? Math.PI : 2;
  useSimClock(running, { speed, loop: true, maxTime: 8 });

  const dx = (b - a) / n;
  const sampleX = (i: number) => (method === 'left' ? a + i * dx : method === 'right' ? a + (i + 1) * dx : a + (i + 0.5) * dx);
  let approx = 0;
  for (let i = 0; i < n; i++) approx += fn.f(sampleX(i)) * dx;
  const exact = fn.F(b) - fn.F(a);
  const err = approx - exact;

  const rows: SimSample[] = useMemo(() => {
    const out: SimSample[] = [];
    for (let k = 1; k <= 40; k++) {
      for (const m of ['left', 'mid', 'right'] as const) {
        const d = (b - a) / k;
        let s = 0;
        for (let i = 0; i < k; i++) {
          const xx = m === 'left' ? a + i * d : m === 'right' ? a + (i + 1) * d : a + (i + 0.5) * d;
          s += fn.f(xx) * d;
        }
        if (k <= 12 || k % 4 === 0) out.push({ 'subintervals n': k, method: m, 'Riemann sum': Number(s.toFixed(6)), 'exact area': Number(exact.toFixed(6)), error: Number((s - exact).toFixed(6)) });
      }
    }
    return out;
  }, [fnKey, b, exact, fn]);

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = CANVAS.bg;
    ctx.fillRect(0, 0, w, h);
    const pad = { l: 44, r: 18, t: 28, b: 34 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const yMax = Math.max(...Array.from({ length: 60 }, (_, i) => fn.f(a + ((b - a) * i) / 60))) * 1.15;
    const X = (x: number) => pad.l + ((x - a) / (b - a)) * pw;
    const Y = (y: number) => pad.t + ph * (1 - y / yMax);
    ctx.strokeStyle = CANVAS.grid;
    for (let i = 0; i <= 4; i++) {
      const gy = pad.t + (ph * i) / 4;
      ctx.beginPath();
      ctx.moveTo(pad.l, gy);
      ctx.lineTo(w - pad.r, gy);
      ctx.stroke();
      ctx.fillStyle = CANVAS.dim;
      ctx.font = '10.5px ui-monospace, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(fmt(yMax * (1 - i / 4), 2), pad.l - 6, gy + 3);
    }
    ctx.strokeStyle = CANVAS.axis;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, pad.t + ph);
    ctx.lineTo(w - pad.r, pad.t + ph);
    ctx.stroke();
    // rectangles
    const over = err > 0;
    for (let i = 0; i < n; i++) {
      const x1 = a + i * dx;
      const hgt = fn.f(sampleX(i));
      ctx.fillStyle = over ? 'rgba(251,191,36,0.22)' : 'rgba(52,211,153,0.2)';
      ctx.strokeStyle = over ? 'rgba(251,191,36,0.75)' : 'rgba(52,211,153,0.75)';
      ctx.lineWidth = 1;
      ctx.fillRect(X(x1), Y(hgt), Math.max(1, X(x1 + dx) - X(x1)), Y(0) - Y(hgt));
      if (n <= 24) ctx.strokeRect(X(x1), Y(hgt), Math.max(1, X(x1 + dx) - X(x1)), Y(0) - Y(hgt));
    }
    // curve
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const xx = a + ((b - a) * i) / 160;
      const px = X(xx);
      const py = Y(fn.f(xx));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.fillStyle = CANVAS.text;
    ctx.font = '600 11.5px ui-sans-serif, system-ui';
    ctx.textAlign = 'left';
    ctx.fillText(`${fn.label} · n = ${n} · ${method} sum`, pad.l + 8, pad.t + 14);
    ctx.fillStyle = CANVAS.dim;
    ctx.font = '10.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 4; i++) {
      const xx = a + ((b - a) * i) / 4;
      ctx.fillText(fmt(xx, 2), X(xx), h - 16);
    }
  };

  return (
    <div>
      <SimHeader
        title="Riemann sum area plotter — definite integral as a limit"
        badge="Integrals"
        onCSV={() => exportRows('mth-5-riemann-sums', rows)}
        onJSON={() => exportRowsJSON('mth-5-riemann-sums', rows, { function: fn.label, n, method, approx, exact, error: err })}
      />
      <SimCanvas height={300} draw={draw} deps={[fnKey, n, method, accent]} ariaLabel="Rectangles approximating the area under a curve" />
      <div className="sim-grid">
        <Segmented
          label="Function"
          value={fnKey}
          onChange={setFnKey}
          options={[
            { value: 'square', label: 'x² on [0,2]' },
            { value: 'cube', label: 'x³ on [0,2]' },
            { value: 'sin', label: 'sin x on [0,π]' },
          ]}
        />
        <Slider label="Subintervals n" value={n} min={1} max={40} step={1} digits={0} onChange={(v) => setN(Math.round(v))} />
        <Segmented
          label="Sample point"
          value={method}
          onChange={setMethod}
          options={[
            { value: 'left', label: 'Left' },
            { value: 'mid', label: 'Midpoint' },
            { value: 'right', label: 'Right' },
          ]}
        />
      </div>
      <Readout
        items={[
          { label: `Riemann sum (${method})`, value: fmt(approx, 5), unit: '', dim: 'area', tone: err >= 0 ? 'warn' : 'good' },
          { label: 'Exact integral', value: fmt(exact, 5), unit: '', dim: 'area', tone: 'good' },
          { label: 'Error (sum − exact)', value: fmt(err, 5), unit: '', dim: 'area' },
          { label: 'Width Δx', value: fmt(dx, 4), unit: '', dim: 'per subinterval' },
          { label: 'Limit as n → ∞', value: `area = ∫ = ${fmt(exact, 4)}`, unit: '', dim: '' },
        ]}
      />
    </div>
  );
};
