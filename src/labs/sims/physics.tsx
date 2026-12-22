import React, { useMemo, useState } from 'react';
import { CANVAS, fmt, useSimClock, type SimSample } from '../../engine/simCore';
import { Readout, SimCanvas, SimHeader, Slider, Toggle, exportRows, exportRowsJSON, type SimProps } from '../simkit';

/* ================================================================
   phy-4 · Series LCR circuit — resonance, impedance and phasor scope
   ================================================================ */
export const LcrAcLab: React.FC<SimProps> = ({ running, accent, speed = 1 }) => {
  const [r, setR] = useState(60);
  const [l, setL] = useState(0.40);
  const [c, setC] = useState(20); // µF
  const [f, setF] = useState(56); // Hz
  const [vrms, setVrms] = useState(10);
  const [noise, setNoise] = useState(false);
  const { time } = useSimClock(running, { speed, loop: true, maxTime: 8 });

  const C = c * 1e-6;
  const w = 2 * Math.PI * f;
  const XL = w * l;
  const XC = 1 / (w * C);
  const X = XL - XC;
  const Z = Math.hypot(r, X);
  const I = vrms / Z;
  const phi = (Math.atan2(X, r) * 180) / Math.PI;
  const f0 = 1 / (2 * Math.PI * Math.sqrt(l * C));
  const vr = I * r;
  const vl = I * XL;
  const vc = I * XC;
  const pf = Math.cos((phi * Math.PI) / 180);
  const iMeasured = I * (noise ? 1 + 0.03 * Math.sin(time * 11.7) : 1);
  const nearRes = Math.abs(f - f0) / f0 < 0.04;

  const rows: SimSample[] = useMemo(() => {
    const out: SimSample[] = [];
    const cF = c * 1e-6;
    for (let i = 0; i <= 40; i++) {
      const ff = 10 + (140 * i) / 40;
      const ww = 2 * Math.PI * ff;
      const xl = ww * l;
      const xc = 1 / (ww * cF);
      const zz = Math.hypot(r, xl - xc);
      out.push({
        'f (Hz)': ff,
        'XL (ohm)': Number(xl.toFixed(2)),
        'XC (ohm)': Number(xc.toFixed(2)),
        'Z (ohm)': Number(zz.toFixed(2)),
        'I (A)': Number((vrms / zz).toFixed(4)),
        'phase (deg)': Number(((Math.atan2(xl - xc, r) * 180) / Math.PI).toFixed(1)),
      });
    }
    return out;
  }, [r, l, c, vrms]);

  const draw = (ctx: CanvasRenderingContext2D, wd: number, h: number) => {
    ctx.fillStyle = CANVAS.bg;
    ctx.fillRect(0, 0, wd, h);
    // left: phasor diagram
    const cx = wd * 0.27;
    const cy = h * 0.5;
    const scale = Math.min(wd * 0.17, h * 0.32) / Math.max(vrms, vr, vl, vc, 1);
    const rot = running ? time * 0.6 : 0;
    const arrow = (vx: number, vy: number, color: string, label: string) => {
      const len = Math.hypot(vx, vy);
      if (len < 1) return;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + vx, cy + vy);
      ctx.stroke();
      const a = Math.atan2(vy, vx);
      ctx.beginPath();
      ctx.moveTo(cx + vx, cy + vy);
      ctx.lineTo(cx + vx - 9 * Math.cos(a - 0.4), cy + vy - 9 * Math.sin(a - 0.4));
      ctx.lineTo(cx + vx - 9 * Math.cos(a + 0.4), cy + vy - 9 * Math.sin(a + 0.4));
      ctx.closePath();
      ctx.fill();
      ctx.font = '600 10.5px ui-sans-serif, system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(label, cx + vx * 1.14, cy + vy * 1.14 - 4);
    };
    ctx.strokeStyle = CANVAS.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 110, cy);
    ctx.lineTo(cx + 110, cy);
    ctx.moveTo(cx, cy - 110);
    ctx.lineTo(cx, cy + 110);
    ctx.stroke();
    // V_R along x; V_L up; V_C down (with slight rotation to show the phasors spinning)
    const cr = Math.cos(rot * 0.15);
    arrow(vr * scale * cr, 0, CANVAS.good, `V_R ${fmt(vr, 1)} V`);
    arrow(0, -vl * scale, CANVAS.warn, `V_L ${fmt(vl, 1)} V`);
    arrow(0, vc * scale, CANVAS.cool, `V_C ${fmt(vc, 1)} V`);
    arrow(vr * scale * cr, -(vl - vc) * scale, accent, `V ${vrms} V`);
    ctx.fillStyle = CANVAS.text;
    ctx.font = '600 12px ui-sans-serif, system-ui';
    ctx.textAlign = 'left';
    ctx.fillText('Phasor diagram (V_R, V_L, V_C)', 14, 20);
    // right: resonance curve I vs f
    const px = wd * 0.52;
    const pw = wd * 0.44;
    const py = 36;
    const ph = h - 78;
    const fMax = 150;
    let iMax = 0.001;
    const cF = c * 1e-6;
    for (let ff = 10; ff <= 150; ff += 2) {
      iMax = Math.max(iMax, vrms / Math.hypot(r, 2 * Math.PI * ff * l - 1 / (2 * Math.PI * ff * cF)));
    }
    ctx.strokeStyle = CANVAS.grid;
    ctx.strokeRect(px, py, pw, ph);
    ctx.fillStyle = CANVAS.dim;
    ctx.font = '10.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    for (let ff = 10; ff <= 150; ff += 20) ctx.fillText(String(ff), px + ((ff - 10) / (fMax - 10)) * pw, py + ph + 16);
    ctx.fillText('f (Hz)', px + pw / 2, py + ph + 32);
    ctx.textAlign = 'left';
    ctx.fillText('I (A)', px, py - 8);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const ff = 10 + ((fMax - 10) * i) / 160;
      const ii = vrms / Math.hypot(r, 2 * Math.PI * ff * l - 1 / (2 * Math.PI * ff * cF));
      const x = px + ((ff - 10) / (fMax - 10)) * pw;
      const y = py + ph * (1 - ii / (iMax * 1.08));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // operating point
    const xNow = px + ((f - 10) / (fMax - 10)) * pw;
    const yNow = py + ph * (1 - I / (iMax * 1.08));
    ctx.fillStyle = nearRes ? CANVAS.good : CANVAS.warn;
    ctx.beginPath();
    ctx.arc(xNow, yNow, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = nearRes ? CANVAS.good : CANVAS.dim;
    ctx.font = '600 11px ui-sans-serif, system-ui';
    ctx.textAlign = 'right';
    ctx.fillText(nearRes ? `Resonance! f₀ = ${fmt(f0, 1)} Hz` : `f₀ = ${fmt(f0, 1)} Hz`, px + pw, py - 8);
  };

  return (
    <div>
      <SimHeader
        title="Series LCR bench — phasor scope & resonance curve"
        badge="AC Circuits"
        onCSV={() => exportRows('phy-4-lcr-resonance', rows)}
        onJSON={() => exportRowsJSON('phy-4-lcr-resonance', rows, { r, l, c_uF: c, f, vrms, f0, Z, I, phi })}
      />
      <SimCanvas height={300} draw={draw} deps={[r, l, c, f, vrms, time, accent, nearRes]} ariaLabel="Phasor diagram and current against frequency resonance curve for a series LCR circuit" />
      <div className="sim-grid">
        <Slider label="Resistance R" value={r} min={10} max={200} step={5} unit="Ω" digits={0} onChange={setR} />
        <Slider label="Inductance L" value={l} min={0.05} max={1.0} step={0.01} unit="H" onChange={setL} />
        <Slider label="Capacitance C" value={c} min={2} max={60} step={1} unit="µF" digits={0} onChange={setC} />
        <Slider label="Frequency f" value={f} min={10} max={150} step={1} unit="Hz" digits={0} onChange={setF} />
        <Slider label="Supply V_rms" value={vrms} min={5} max={20} step={1} unit="V" digits={0} onChange={setVrms} />
        <div className="sim-toggle-row">
          <Toggle label="Ammeter random error" checked={noise} onChange={setNoise} />
        </div>
      </div>
      <Readout
        items={[
          { label: 'Inductive reactance X_L', value: fmt(XL, 1), unit: 'Ω', dim: 'M L² T⁻³ I⁻²' },
          { label: 'Capacitive reactance X_C', value: fmt(XC, 1), unit: 'Ω', dim: 'M L² T⁻³ I⁻²' },
          { label: 'Impedance Z', value: fmt(Z, 1), unit: 'Ω', dim: 'M L² T⁻³ I⁻²', tone: 'good' },
          { label: 'Current I (measured)', value: fmt(iMeasured, 3), unit: 'A', dim: 'I', tone: nearRes ? 'good' : undefined },
          { label: 'Phase angle φ', value: fmt(phi, 1), unit: '°', dim: 'dimensionless' },
          { label: 'Resonant frequency f₀', value: fmt(f0, 2), unit: 'Hz', dim: 'T⁻¹' },
          { label: 'Power factor cos φ', value: fmt(pf, 3), unit: '', dim: 'dimensionless' },
        ]}
      />
    </div>
  );
};

/* ================================================================
   phy-7 · Photoelectric effect — I–V curve and stopping potential
   ================================================================ */
const HC_EV_NM = 1240; // eV·nm

export const PhotoelectricLab: React.FC<SimProps> = ({ running, accent, speed = 1 }) => {
  const [lambda, setLambda] = useState(400);
  const [work, setWork] = useState(2.2);
  const [intensity, setIntensity] = useState(70);
  const [vApp, setVApp] = useState(0.5);
  const { time } = useSimClock(running, { speed, loop: true, maxTime: 10 });

  const ePhoton = HC_EV_NM / lambda;
  const keMax = Math.max(0, ePhoton - work);
  const vStop = keMax; // in volts (electron charge = e)
  const emits = keMax > 0;
  // Idealised characteristic: current rises to saturation, zero below -V0, small reverse leakage ignored.
  const currentAt = (v: number) => (v <= -vStop ? 0 : emits ? (intensity / 100) * 20 * (1 / (1 + Math.exp(-(v + vStop) * 2.2))) : 0);
  const current = currentAt(vApp);

  const rows: SimSample[] = useMemo(() => {
    const out: SimSample[] = [];
    for (let lam = 200; lam <= 800; lam += 20) {
      const e = HC_EV_NM / lam;
      const ke = Math.max(0, e - work);
      out.push({ 'wavelength (nm)': lam, 'photon energy (eV)': Number(e.toFixed(3)), 'KE max (eV)': Number(ke.toFixed(3)), 'stopping potential (V)': Number(ke.toFixed(3)) });
    }
    return out;
  }, [work]);

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = CANVAS.bg;
    ctx.fillRect(0, 0, w, h);
    // left: I-V curve
    const pad = { l: 48, r: 14, t: 32, b: 38 };
    const pw = w * 0.58 - pad.l;
    const ph = h - pad.t - pad.b;
    const xOf = (v: number) => pad.l + ((v + 4) / 8) * pw;
    const yOf = (i: number) => pad.t + ph * (1 - i / 22);
    ctx.strokeStyle = CANVAS.grid;
    ctx.lineWidth = 1;
    for (let v = -4; v <= 4; v += 1) {
      const x = xOf(v);
      ctx.beginPath();
      ctx.moveTo(x, pad.t);
      ctx.lineTo(x, pad.t + ph);
      ctx.stroke();
      if (v % 2 === 0) {
        ctx.fillStyle = CANVAS.dim;
        ctx.font = '10.5px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(v), x, pad.t + ph + 16);
      }
    }
    for (let i = 0; i <= 4; i++) {
      const y = pad.t + (ph * i) / 4;
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(pad.l + pw, y);
      ctx.stroke();
      ctx.fillStyle = CANVAS.dim;
      ctx.textAlign = 'right';
      ctx.fillText(String(20 - i * 5), pad.l - 6, y + 3);
    }
    ctx.fillStyle = CANVAS.dim;
    ctx.textAlign = 'center';
    ctx.fillText('Collector potential V (V)', pad.l + pw / 2, pad.t + ph + 32);
    ctx.save();
    ctx.translate(13, pad.t + ph / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Photocurrent (µA)', 0, 0);
    ctx.restore();
    // curve
    ctx.strokeStyle = emits ? accent : 'rgba(148,163,184,0.35)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const v = -4 + (8 * i) / 160;
      const x = xOf(v);
      const y = yOf(currentAt(v));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // stopping potential line
    if (emits) {
      ctx.strokeStyle = 'rgba(251,191,36,0.8)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(xOf(-vStop), pad.t);
      ctx.lineTo(xOf(-vStop), pad.t + ph);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = CANVAS.warn;
      ctx.font = '600 10.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`−V₀ = −${fmt(vStop, 2)} V`, xOf(-vStop), pad.t - 8);
    }
    // operating point
    ctx.fillStyle = CANVAS.good;
    ctx.beginPath();
    ctx.arc(xOf(vApp), yOf(current), 5, 0, Math.PI * 2);
    ctx.fill();
    // right: energy bars
    const rx = w * 0.64;
    const rw = w * 0.32;
    ctx.fillStyle = CANVAS.text;
    ctx.font = '600 12px ui-sans-serif, system-ui';
    ctx.textAlign = 'left';
    ctx.fillText('Energy budget (eV)', rx, 22);
    const maxE = Math.max(ePhoton, work, keMax, 1);
    const bar = (label: string, val: number, y: number, color: string) => {
      ctx.fillStyle = 'rgba(148,163,184,0.14)';
      ctx.fillRect(rx, y, rw, 16);
      ctx.fillStyle = color;
      ctx.fillRect(rx, y, (rw * val) / maxE, 16);
      ctx.fillStyle = CANVAS.text;
      ctx.font = '11px ui-sans-serif, system-ui';
      ctx.fillText(`${label}: ${fmt(val, 2)} eV`, rx, y - 5);
    };
    bar('Photon energy hc/λ', ePhoton, 54, CANVAS.cool);
    bar('Work function W₀', work, 100, CANVAS.warn);
    bar('Max kinetic energy', keMax, 146, CANVAS.good);
    ctx.fillStyle = emits ? CANVAS.good : CANVAS.bad;
    ctx.font = '600 11px ui-sans-serif, system-ui';
    ctx.fillText(emits ? 'Emission: ON' : 'No emission: below threshold', rx, 188);
    // wavelength animation dots
    if (running && emits) {
      const phX = rx + ((time * 80) % (rw - 22));
      ctx.fillStyle = accent;
      for (let i = 0; i < 4; i++) ctx.fillRect(phX - i * 14, 212 + Math.sin(time * 5 + i) * 4, 6, 6);
      ctx.fillStyle = CANVAS.dim;
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText('photons → cathode', rx, 240);
    }
  };

  return (
    <div>
      <SimHeader
        title="Photoelectric bench — stopping potential & Planck check"
        badge="Dual Nature"
        onCSV={() => exportRows('phy-7-photoelectric', rows)}
        onJSON={() => exportRowsJSON('phy-7-photoelectric', rows, { lambda_nm: lambda, work_eV: work, intensity, ePhoton, keMax, vStop })}
      />
      <SimCanvas height={300} draw={draw} deps={[lambda, work, intensity, vApp, time, accent, emits, current]} ariaLabel="Photocurrent against collector potential graph and photon energy bars" />
      <div className="sim-grid">
        <Slider label="Wavelength λ" value={lambda} min={200} max={800} step={5} unit="nm" digits={0} onChange={setLambda} />
        <Slider label="Work function W₀" value={work} min={1.8} max={4.5} step={0.05} unit="eV" onChange={setWork} />
        <Slider label="Light intensity" value={intensity} min={0} max={100} step={5} unit="%" digits={0} onChange={setIntensity} />
        <Slider label="Collector voltage V" value={vApp} min={-4} max={4} step={0.05} unit="V" onChange={setVApp} />
      </div>
      <Readout
        items={[
          { label: 'Photon energy E = hc/λ', value: fmt(ePhoton, 2), unit: 'eV', dim: 'M L² T⁻²', tone: 'good' },
          { label: 'Threshold wavelength λ₀', value: fmt(HC_EV_NM / work, 0), unit: 'nm', dim: 'L' },
          { label: 'Max kinetic energy', value: fmt(keMax, 2), unit: 'eV', dim: 'M L² T⁻²' },
          { label: 'Stopping potential V₀', value: fmt(vStop, 2), unit: 'V', dim: 'M L² T⁻³ I⁻¹' },
          { label: 'Photocurrent at V', value: fmt(current, 1), unit: 'µA', dim: 'I' },
          { label: 'Max speed of electron', value: emits ? `${fmt(Math.sqrt((2 * keMax * 1.602e-19) / 9.11e-31), 2)}` : '—', unit: emits ? 'm s⁻¹' : '', dim: emits ? 'L T⁻¹' : '' },
        ]}
      />
    </div>
  );
};
