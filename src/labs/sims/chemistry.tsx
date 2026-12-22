import React, { useMemo, useState } from 'react';
import { CANVAS, fmt, useSimClock, type SimSample } from '../../engine/simCore';
import { Readout, Segmented, SimCanvas, SimHeader, Slider, Toggle, exportRows, exportRowsJSON, type SimProps } from '../simkit';

/* ================================================================
   chm-2 · Electrochemistry — Daniell cell & Nernst equation lab
   ================================================================ */
const R = 8.314;
const F = 96500;
const E0 = 1.10; // V, Zn | Zn2+ || Cu2+ | Cu
const N_E = 2;

const nernst = (zn: number, cu: number, T: number) => E0 - ((2.303 * R * T) / (N_E * F)) * Math.log10(zn / cu);

export const ElectrochemLab: React.FC<SimProps> = ({ running, accent, speed = 1 }) => {
  const [zn, setZn] = useState(1.0);
  const [cu, setCu] = useState(0.1);
  const [temp, setTemp] = useState(298);
  const [systematic, setSystematic] = useState(false);
  const [random, setRandom] = useState(false);
  const { time } = useSimClock(running, { speed, loop: true, maxTime: 12 });

  const ideal = nernst(zn, cu, temp);
  const bias = systematic ? 0.03 : 0; // +30 mV systematic offset in the voltmeter
  const noise = random ? 0.012 * Math.sin(time * 9.1) * Math.sin(time * 2.3) : 0;
  const measured = ideal + bias + noise;
  const Q = zn / cu;
  const dG = -N_E * F * ideal; // J per mol of reaction

  const rows: SimSample[] = useMemo(() => {
    const out: SimSample[] = [];
    for (let i = 0; i <= 40; i++) {
      const f = i / 40;
      const ratio = Math.pow(10, -3 + 6 * f);
      const e = nernst(ratio, 1, temp);
      const em = e + bias + (random ? 0.012 * Math.sin(i * 1.9) * Math.sin(i * 0.4) : 0);
      out.push({ 'Zn2+/Cu2+ ratio': Number(ratio.toPrecision(4)), 'E ideal (V)': Number(e.toFixed(4)), 'E measured (V)': Number(em.toFixed(4)), 'DeltaG (kJ/mol)': Number((-N_E * F * e / 1000).toFixed(2)) });
    }
    return out;
  }, [temp, bias, random]);

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = CANVAS.bg;
    ctx.fillRect(0, 0, w, h);
    // beakers
    const bw = Math.min(120, w * 0.22);
    const bh = 120;
    const by = h - 56;
    const drawBeaker = (x: number, color: string, label: string, conc: number) => {
      ctx.fillStyle = 'rgba(148,163,184,0.12)';
      ctx.fillRect(x, by - bh + 30, bw, bh - 30);
      const level = Math.min(1, Math.log10(conc * 100 + 1) / 2.6);
      ctx.fillStyle = color;
      ctx.fillRect(x + 3, by - (bh - 33) * (0.35 + 0.6 * level), bw - 6, (bh - 33) * (0.65 + 0.35 * level) - 0);
      ctx.strokeStyle = CANVAS.axis;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, by - bh + 30, bw, bh - 30);
      ctx.fillStyle = CANVAS.text;
      ctx.font = '600 12px ui-sans-serif, system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(label, x + bw / 2, by + 18);
      ctx.fillStyle = CANVAS.dim;
      ctx.font = '11px ui-monospace, monospace';
      ctx.fillText(`${conc.toFixed(2)} M`, x + bw / 2, by + 33);
      // electrode
      ctx.fillStyle = color.replace('0.35', '0.95');
      ctx.fillRect(x + bw / 2 - 6, by - bh + 4, 12, bh - 34);
    };
    const leftX = w * 0.1;
    const rightX = w * 0.9 - bw;
    drawBeaker(leftX, 'rgba(148,163,184,0.35)', 'Zn | Zn²⁺', zn);
    drawBeaker(rightX, 'rgba(56,189,248,0.35)', 'Cu²⁺ | Cu', cu);
    // salt bridge
    ctx.strokeStyle = 'rgba(203,213,225,0.55)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(leftX + bw, by - 42);
    ctx.quadraticCurveTo(w / 2, by - 108, rightX, by - 42);
    ctx.stroke();
    // wire + voltmeter
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(leftX + bw / 2, by - bh + 6);
    ctx.lineTo(leftX + bw / 2, 34);
    ctx.lineTo(w / 2 - 52, 34);
    ctx.moveTo(rightX + bw / 2, by - bh + 6);
    ctx.lineTo(rightX + bw / 2, 34);
    ctx.lineTo(w / 2 + 52, 34);
    ctx.stroke();
    // voltmeter dial
    ctx.fillStyle = CANVAS.panel;
    ctx.beginPath();
    ctx.arc(w / 2, 52, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.stroke();
    const frac = Math.max(-1, Math.min(2, measured / 1.5));
    const ang = Math.PI + (Math.min(1, Math.max(0, frac / 2)) * Math.PI) - Math.PI / 2;
    ctx.strokeStyle = CANVAS.warn;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w / 2, 52);
    ctx.lineTo(w / 2 + Math.cos(Math.PI * (1 - Math.min(1, Math.max(0, (measured - 0.6) / 0.9)) + 0.0)) * 32, 52 - Math.sin(Math.PI * ((measured - 0.6) / 0.9)) * 32 + 0 * ang);
    // simple needle fallback (straight up is 0.6 V, right is 1.5 V)
    ctx.stroke();
    ctx.fillStyle = CANVAS.text;
    ctx.font = '700 15px ui-sans-serif, system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(`${measured.toFixed(3)} V`, w / 2, 96);
    ctx.fillStyle = CANVAS.dim;
    ctx.font = '10.5px ui-monospace, monospace';
    ctx.fillText('voltmeter reading', w / 2, 110);
    // electron flow dots
    for (let i = 0; i < 6; i++) {
      const f = ((time * 0.45 + i / 6) % 1 + 1) % 1;
      const x = leftX + bw / 2 + (w / 2 - 44 - (leftX + bw / 2)) * f;
      if (f < 0.5) {
        ctx.fillStyle = CANVAS.good;
        ctx.beginPath();
        ctx.arc(leftX + bw / 2 + (w / 2 - 52 - (leftX + bw / 2)) * (f * 2), 34, 3, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(w / 2 + 52 + (rightX + bw / 2 - (w / 2 + 52)) * ((f - 0.5) * 2), 34, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = CANVAS.dim;
    ctx.font = '11px ui-sans-serif, system-ui';
    ctx.textAlign = 'left';
    ctx.fillText('e⁻ flow: Zn → Cu', 14, 18);
    ctx.textAlign = 'right';
    ctx.fillText(`T = ${temp} K · Q = ${fmt(Q, 3)}`, w - 14, 18);
  };

  return (
    <div>
      <SimHeader
        title="Daniell cell — Nernst equation & cell potential"
        badge="Electrochemistry"
        onCSV={() => exportRows('chm-2-daniell-cell', rows)}
        onJSON={() => exportRowsJSON('chm-2-daniell-cell', rows, { zn, cu, temp, E0, ideal, measured })}
      />
      <SimCanvas height={300} draw={draw} deps={[zn, cu, temp, measured, time, accent]} ariaLabel="Daniell cell with zinc and copper half cells, salt bridge and voltmeter" />
      <div className="sim-grid">
        <Slider label="[Zn²⁺]" value={zn} min={0.01} max={2} step={0.01} unit="M" onChange={setZn} />
        <Slider label="[Cu²⁺]" value={cu} min={0.01} max={2} step={0.01} unit="M" onChange={setCu} />
        <Slider label="Temperature" value={temp} min={288} max={318} step={1} unit="K" digits={0} onChange={setTemp} />
        <div className="sim-toggle-row">
          <Toggle label="Systematic error (+30 mV)" checked={systematic} onChange={setSystematic} />
          <Toggle label="Random error" checked={random} onChange={setRandom} />
        </div>
      </div>
      <Readout
        items={[
          { label: 'E°(cell)', value: '1.100', unit: 'V', dim: 'M L² T⁻³ I⁻¹' },
          { label: 'Reaction quotient Q', value: fmt(Q, 3), unit: '', dim: 'dimensionless' },
          { label: 'Cell EMF (ideal)', value: fmt(ideal, 3), unit: 'V', dim: 'M L² T⁻³ I⁻¹', tone: 'good' },
          { label: 'ΔG of cell reaction', value: fmt(dG / 1000, 1), unit: 'kJ mol⁻¹', dim: 'M L² T⁻² N⁻¹' },
          { label: 'Voltmeter reading', value: fmt(measured, 3), unit: 'V', dim: 'M L² T⁻³ I⁻¹' },
          { label: 'E° relation', value: '0.0591/2 · log Q at 298 K', unit: '', dim: '' },
        ]}
      />
    </div>
  );
};

/* ================================================================
   chm-3 · Chemical Kinetics — first-order iodine clock plot
   ================================================================ */
const EA = 50000; // J/mol (typical iodine clock activation energy)
const R_GAS = 8.314;

export const KineticsLab: React.FC<SimProps> = ({ running, accent, speed = 1 }) => {
  const [c0, setC0] = useState(0.20);
  const [kRef, setKRef] = useState(0.012);
  const [temp, setTemp] = useState(300);
  const [order, setOrder] = useState('first');
  const { time } = useSimClock(running, { speed, loop: true, maxTime: 60 });

  const k = kRef * Math.exp(-(EA / R_GAS) * (1 / temp - 1 / 298));
  // Second-order integrated form is only sketched as a comparison when selected.
  const concAt = (t: number) =>
    order === 'first' ? c0 * Math.exp(-k * t) : c0 / (1 + k * c0 * t);
  const halfLife = order === 'first' ? Math.LN2 / k : 1 / (k * c0);
  const tNow = time;
  const cNow = concAt(tNow);
  const rateNow = k * cNow * (order === 'first' ? 1 : cNow / Math.max(c0, 1e-6));

  const rows: SimSample[] = useMemo(() => {
    const out: SimSample[] = [];
    for (let i = 0; i <= 60; i += 2) {
      const c = order === 'first' ? c0 * Math.exp(-k * i) : c0 / (1 + k * c0 * i);
      out.push({ 'time (s)': i, 'concentration (M)': Number(c.toFixed(4)), 'ln(c)': Number(Math.log(c).toFixed(4)), 'k at T (s^-1)': Number(k.toFixed(5)) });
    }
    return out;
  }, [c0, k, order]);

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = CANVAS.bg;
    ctx.fillRect(0, 0, w, h);
    const pad = { l: 54, r: 18, t: 26, b: 40 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const maxC = c0 * 1.05;
    // grid
    ctx.strokeStyle = CANVAS.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
      const y = pad.t + (ph * i) / 5;
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(w - pad.r, y);
      ctx.stroke();
      ctx.fillStyle = CANVAS.dim;
      ctx.font = '10.5px ui-monospace, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(fmt(maxC * (1 - i / 5), 2), pad.l - 8, y + 3);
    }
    for (let i = 0; i <= 6; i++) {
      const x = pad.l + (pw * i) / 6;
      ctx.beginPath();
      ctx.moveTo(x, pad.t);
      ctx.lineTo(x, pad.t + ph);
      ctx.stroke();
      ctx.fillStyle = CANVAS.dim;
      ctx.textAlign = 'center';
      ctx.fillText(`${i * 10}`, x, h - 22);
    }
    ctx.fillStyle = CANVAS.dim;
    ctx.fillText('time (s)', pad.l + pw / 2, h - 6);
    ctx.save();
    ctx.translate(14, pad.t + ph / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('[Reactant] (mol L⁻¹)', 0, 0);
    ctx.restore();
    // curve
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    const steps = 140;
    for (let i = 0; i <= steps; i++) {
      const t = (60 * i) / steps;
      const y = pad.t + ph * (1 - concAt(t) / maxC);
      const x = pad.l + (pw * t) / 60;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // half-life marker
    const xh = pad.l + (pw * Math.min(60, halfLife)) / 60;
    const yh = pad.t + ph * (1 - c0 / 2 / maxC);
    ctx.strokeStyle = 'rgba(251,191,36,0.75)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.l, yh);
    ctx.lineTo(xh, yh);
    ctx.lineTo(xh, pad.t + ph);
    ctx.stroke();
    ctx.setLineDash([]);
    // leading dot
    const xNow = pad.l + (pw * Math.min(60, tNow)) / 60;
    const yNow = pad.t + ph * (1 - cNow / maxC);
    ctx.fillStyle = CANVAS.good;
    ctx.beginPath();
    ctx.arc(xNow, yNow, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = CANVAS.text;
    ctx.font = '600 11px ui-sans-serif, system-ui';
    ctx.textAlign = 'left';
    ctx.fillText(`t = ${tNow.toFixed(1)} s, c = ${cNow.toFixed(4)} M`, pad.l + 8, pad.t + 14);
    ctx.fillStyle = CANVAS.warn;
    ctx.textAlign = 'right';
    ctx.fillText(`t½ = ${halfLife.toFixed(2)} s`, w - pad.r - 4, pad.t + 14);
  };

  return (
    <div>
      <SimHeader
        title="Iodine clock — concentration–time plot and rate constant"
        badge="Chemical Kinetics"
        onCSV={() => exportRows('chm-3-kinetics', rows)}
        onJSON={() => exportRowsJSON('chm-3-kinetics', rows, { c0, k, temp, order, halfLife })}
      />
      <SimCanvas height={300} draw={draw} deps={[c0, k, order, tNow, cNow, halfLife, time, accent]} ariaLabel="Concentration against time graph with half-life marker" />
      <div className="sim-grid">
        <Slider label="Initial concentration c₀" value={c0} min={0.05} max={0.5} step={0.01} unit="M" onChange={setC0} />
        <Slider label="Rate constant at 298 K" value={kRef} min={0.004} max={0.04} step={0.001} unit="s⁻¹" digits={3} onChange={setKRef} />
        <Slider label="Temperature" value={temp} min={290} max={320} step={1} unit="K" digits={0} onChange={setTemp} />
        <Segmented
          label="Rate law"
          value={order}
          onChange={setOrder}
          options={[
            { value: 'first', label: 'First order' },
            { value: 'second', label: 'Second order' },
          ]}
        />
      </div>
      <Readout
        items={[
          { label: 'Rate constant k(T)', value: fmt(k, 4), unit: 's⁻¹', dim: 'T⁻¹ (first order)', tone: 'good' },
          { label: 'Half-life', value: fmt(halfLife, 2), unit: 's', dim: 'T' },
          { label: 'Initial rate', value: fmt(k * c0, 5), unit: 'mol L⁻¹ s⁻¹', dim: 'N L⁻³ T⁻¹' },
          { label: 'Concentration at t', value: fmt(cNow, 4), unit: 'mol L⁻¹', dim: 'N L⁻³' },
          { label: 'Rate at t', value: fmt(rateNow, 5), unit: 'mol L⁻¹ s⁻¹', dim: 'N L⁻³ T⁻¹' },
          { label: 'Arrhenius factor', value: `Eₐ = ${(EA / 1000).toFixed(0)} kJ mol⁻¹`, unit: '', dim: '' },
        ]}
      />
    </div>
  );
};
