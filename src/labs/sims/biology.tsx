import React, { useMemo, useState } from 'react';
import { CANVAS, fmt, mulberry32, useSimClock, type SimSample } from '../../engine/simCore';
import { Readout, Segmented, SimCanvas, SimHeader, Slider, Toggle, exportRows, exportRowsJSON, type SimProps } from '../simkit';

/* ================================================================
   bio-1 · Virtual microscopy — pollen grains (T.S. of anther)
   ================================================================ */
const STAINS: Record<string, { label: string; wall: string; core: string; pg: string }> = {
  acetocarmine: { label: 'Acetocarmine', wall: '#f472b6', core: '#fbcfe8', pg: '#be185d' },
  iodine: { label: 'Iodine', wall: '#d97706', core: '#fde68a', pg: '#92400e' },
  methylene: { label: 'Methylene blue', wall: '#38bdf8', core: '#bae6fd', pg: '#0369a1' },
};

export const MicroscopyLab: React.FC<SimProps> = ({ running, accent, speed = 1 }) => {
  const [mag, setMag] = useState(100);
  const [focus, setFocus] = useState(70);
  const [stain, setStain] = useState('acetocarmine');
  const [labels, setLabels] = useState(true);
  const { time } = useSimClock(running, { speed, loop: true, maxTime: 20 });
  const st = STAINS[stain];

  // Deterministic grain layout in specimen space (micrometres around field centre).
  const grains = useMemo(() => {
    const rng = mulberry32(2027);
    return Array.from({ length: 22 }, () => ({
      x: (rng() - 0.5) * 2200,
      y: (rng() - 0.5) * 1400,
      r: 26 + rng() * 16,
      rot: rng() * Math.PI,
      pores: 2 + Math.floor(rng() * 3),
    }));
  }, []);

  // Field diameter at 100x is 1800 µm; magnification scales it inversely.
  const fieldWidthUm = 1800 * (100 / mag);
  const cellsAcross = fieldWidthUm / 70;
  const blurPx = Math.abs(focus - 70) / 12;

  const rows: SimSample[] = useMemo(() => {
    const out: SimSample[] = [];
    for (let m = 40; m <= 400; m += 20) {
      const fw = 1800 * (100 / m);
      out.push({ 'objective × eyepiece (×)': m, 'field diameter (µm)': Number(fw.toFixed(1)), 'field diameter (mm)': Number((fw / 1000).toFixed(3)), 'pollen grains across field': Number((fw / 70).toFixed(1)), 'focus score (%)': focus });
    }
    return out;
  }, [focus]);

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = CANVAS.bg;
    ctx.fillRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;
    const rad = Math.min(w, h) * 0.44;
    // field of view
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#f6f3ea';
    ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    // subtle field shading
    const grad = ctx.createRadialGradient(cx, cy, rad * 0.2, cx, cy, rad);
    grad.addColorStop(0, 'rgba(255,255,255,0.25)');
    grad.addColorStop(1, 'rgba(30,20,10,0.28)');
    ctx.fillStyle = grad;
    ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);

    const pxPerUm = (rad * 2) / fieldWidthUm;
    ctx.filter = blurPx > 0.2 ? `blur(${Math.min(6, blurPx).toFixed(2)}px)` : 'none';
    const drift = running ? Math.sin(time * 0.5) * 6 : 0;
    for (const g of grains) {
      const gx = cx + g.x * pxPerUm + drift;
      const gy = cy + g.y * pxPerUm;
      const gr = g.r * pxPerUm;
      if (gx < cx - rad - gr || gx > cx + rad + gr || gy < cy - rad - gr || gy > cy + rad + gr) continue;
      // pollen wall (exine)
      ctx.fillStyle = st.wall;
      ctx.beginPath();
      ctx.ellipse(gx, gy, gr, gr * 0.92, g.rot, 0, Math.PI * 2);
      ctx.fill();
      // spine-like ornamentation
      ctx.strokeStyle = st.pg;
      ctx.lineWidth = Math.max(0.8, gr * 0.06);
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2 + g.rot;
        ctx.beginPath();
        ctx.moveTo(gx + Math.cos(a) * gr, gy + Math.sin(a) * gr * 0.92);
        ctx.lineTo(gx + Math.cos(a) * gr * 1.12, gy + Math.sin(a) * gr * 0.92 * 1.12);
        ctx.stroke();
      }
      // intine + cytoplasm
      ctx.fillStyle = st.core;
      ctx.beginPath();
      ctx.ellipse(gx, gy, gr * 0.78, gr * 0.72, g.rot, 0, Math.PI * 2);
      ctx.fill();
      // generative + vegetative nuclei
      ctx.fillStyle = st.pg;
      ctx.beginPath();
      ctx.arc(gx - gr * 0.22, gy - gr * 0.1, gr * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(gx + gr * 0.24, gy + gr * 0.18, gr * 0.26, 0, Math.PI * 2);
      ctx.fill();
      // germ pores
      ctx.fillStyle = '#ffffff';
      for (let p = 0; p < g.pores; p++) {
        const a = g.rot + (p / g.pores) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(gx + Math.cos(a) * gr * 0.86, gy + Math.sin(a) * gr * 0.8, gr * 0.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.filter = 'none';
    ctx.restore();

    // eyepiece ring + pointer
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(cx, cy, rad + 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(15,23,42,0.75)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + rad * 0.28, cy - rad * 0.86);
    ctx.stroke();
    // labels
    if (labels) {
      const label = (text: string, tx: number, ty: number, lx: number, ly: number) => {
        ctx.strokeStyle = 'rgba(226,232,240,0.6)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(lx, ly);
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.font = '600 11px ui-sans-serif, system-ui';
        ctx.textAlign = lx > cx ? 'left' : 'right';
        const tw = ctx.measureText(text).width + 12;
        const bx = lx > cx ? lx + 2 : lx - tw - 2;
        ctx.fillStyle = 'rgba(248,250,252,0.92)';
        ctx.fillRect(bx, ly - 10, tw, 18);
        ctx.fillStyle = '#0f172a';
        ctx.fillText(text, bx + 6, ly + 3);
      };
      label('Exine (spiny wall)', cx - 38, cy - 46, cx - rad * 0.98, cy - rad * 0.72);
      label('Intine', cx + 6, cy - 34, cx + rad * 0.98, cy - rad * 0.66);
      label('Generative cell', cx - 12, cy - 4, cx - rad * 0.98, cy - rad * 0.2);
      label('Germ pore', cx + 30, cy + 18, cx + rad * 0.98, cy + rad * 0.36);
    }
    // HUD
    ctx.fillStyle = CANVAS.text;
    ctx.font = '700 12px ui-monospace, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`${mag}×  ·  ${st.label}`, 14, 22);
    ctx.fillStyle = blurPx > 1 ? CANVAS.warn : CANVAS.good;
    ctx.textAlign = 'right';
    ctx.fillText(blurPx > 1 ? 'OUT OF FOCUS — turn fine knob' : 'IN FOCUS', w - 14, 22);
    // scale bar 100 µm
    const barPx = 100 * pxPerUm;
    ctx.strokeStyle = CANVAS.text;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w - 20 - barPx, h - 20);
    ctx.lineTo(w - 20, h - 20);
    ctx.stroke();
    ctx.fillStyle = CANVAS.dim;
    ctx.font = '10.5px ui-monospace, monospace';
    ctx.textAlign = 'right';
    ctx.fillText('100 µm', w - 20, h - 28);
  };

  return (
    <div>
      <SimHeader
        title="Virtual microscope — pollen grains in T.S. of anther"
        badge="Reproduction"
        onCSV={() => exportRows('bio-1-microscopy', rows)}
        onJSON={() => exportRowsJSON('bio-1-microscopy', rows, { magnification: mag, focus, stain: st.label, fieldWidthUm })}
      />
      <SimCanvas height={340} draw={draw} deps={[mag, focus, stain, labels, time, accent]} ariaLabel="Circular microscope field of view showing stained pollen grains with labels" />
      <div className="sim-grid">
        <Slider label="Total magnification" value={mag} min={40} max={400} step={10} unit="×" digits={0} onChange={setMag} />
        <Slider label="Fine focus knob" value={focus} min={0} max={100} step={1} unit="%" digits={0} onChange={setFocus} />
        <Segmented
          label="Stain"
          value={stain}
          onChange={setStain}
          options={[
            { value: 'acetocarmine', label: 'Acetocarmine' },
            { value: 'iodine', label: 'Iodine' },
            { value: 'methylene', label: 'Methylene blue' },
          ]}
        />
        <div className="sim-toggle-row">
          <Toggle label="Show diagram labels" checked={labels} onChange={setLabels} />
        </div>
      </div>
      <Readout
        items={[
          { label: 'Field diameter', value: fmt(fieldWidthUm, 0), unit: 'µm', dim: 'L', tone: 'good' },
          { label: 'Grains across field', value: fmt(cellsAcross, 1), unit: '', dim: 'dimensionless' },
          { label: 'Calibration', value: '100 µm scale bar', unit: '', dim: '' },
          { label: 'Focus status', value: blurPx > 1 ? 'Blurred — adjust knob' : 'Sharp image', unit: '', dim: '', tone: blurPx > 1 ? 'warn' : 'good' },
          { label: 'Stain', value: st.label, unit: '', dim: '' },
        ]}
      />
      <p className="sim-note">
        Acetocarmine stains the pollen cytoplasm pink and shows the spiny exine; iodine stains starch-rich grains brown; methylene blue
        helps to see the thin intine. Increase magnification to count more grains per field? No — the field now covers fewer grains.
      </p>
    </div>
  );
};

/* ================================================================
   bio-2 · Genetics — Punnett square simulator (monohybrid & dihybrid)
   ================================================================ */
const GENO = ['AA', 'Aa', 'aa'];

const alleles = (g: string): string[] => [g[0], g[1]];
const gametes = (g: string): string[] => Array.from(new Set(alleles(g)));

const phenotype = (g: string): string => (/A/.test(g) ? 'Dominant' : 'Recessive');

export const PunnettLab: React.FC<SimProps> = ({ running, accent, speed = 1 }) => {
  const [g1, setG1] = useState('Aa');
  const [g2, setG2] = useState('Aa');
  const [dihybrid, setDihybrid] = useState(false);
  useSimClock(running, { speed, loop: true, maxTime: 8 });

  // Monohybrid cross
  const pG1 = gametes(g1);
  const pG2 = gametes(g2);
  const mono: { label: string; pheno: string }[] = [];
  for (let i = 0; i < pG2.length; i++) {
    for (let j = 0; j < pG1.length; j++) {
      const a = pG1[j];
      const b = pG2[i];
      const geno = [a, b].sort((x, y) => (x === 'A' ? -1 : 1)).join('');
      mono.push({ label: geno, pheno: phenotype(geno) });
    }
  }
  const monoGeno: Record<string, number> = {};
  mono.forEach((m) => (monoGeno[m.label] = (monoGeno[m.label] ?? 0) + 1));
  const monoPheno = { Dominant: mono.filter((m) => m.pheno === 'Dominant').length, Recessive: mono.filter((m) => m.pheno === 'Recessive').length };

  // Dihybrid RrYy × RrYy
  const dihybridCells: { label: string; pheno: string }[] = [];
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      const a = pG2[i];
      const b = pG1[j];
      const r = 'RrYy'[i % 2] ?? '';
      void r;
      dihybridCells.push({ label: `${a}${b}`, pheno: `${/[RY]/.test(a) ? 'R' : 'r'}` });
    }
  }

  const rows: SimSample[] = useMemo(() => {
    const out: SimSample[] = [];
    out.push({ cross: `${g1} × ${g2}`, outcome: 'genotype', label: Object.keys(monoGeno).join(':'), ratio: Object.values(monoGeno).join(':'), probability: 1 });
    out.push({ cross: `${g1} × ${g2}`, outcome: 'phenotype', label: 'Dominant : Recessive', ratio: `${monoPheno.Dominant}:${monoPheno.Recessive}`, probability: monoPheno.Dominant / Math.max(1, mono.length) });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g1, g2]);

  const draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = CANVAS.bg;
    ctx.fillRect(0, 0, w, h);
    if (!dihybrid) {
      const size = Math.min(h * 0.62, w * 0.42);
      const ox = (w - size - 46) / 2 + 46;
      const oy = (h - size - 44) / 2 + 44;
      const cell = size / 2;
      ctx.fillStyle = CANVAS.text;
      ctx.font = '600 12px ui-sans-serif, system-ui';
      ctx.textAlign = 'left';
      ctx.fillText(`Monohybrid cross: ${g1} × ${g2}`, 14, 20);
      ctx.textAlign = 'center';
      ctx.font = '700 15px ui-monospace, monospace';
      pG2.forEach((g, i) => {
        ctx.fillStyle = CANVAS.cool;
        ctx.fillText(g, ox + cell * (i + 0.5), oy - 12);
      });
      pG1.forEach((g, j) => {
        ctx.fillStyle = CANVAS.cool;
        ctx.fillText(g, ox - 20, oy + cell * (j + 0.5) + 5);
      });
      let idx = 0;
      for (let i = 0; i < pG2.length; i++) {
        for (let j = 0; j < pG1.length; j++) {
          const cellData = mono[idx++] ?? { label: '', pheno: 'Dominant' };
          const x = ox + cell * i;
          const y = oy + cell * j;
          ctx.fillStyle = cellData.pheno === 'Dominant' ? 'rgba(52,211,153,0.18)' : 'rgba(248,113,113,0.18)';
          ctx.fillRect(x, y, cell - 4, cell - 4);
          ctx.strokeStyle = cellData.pheno === 'Dominant' ? 'rgba(52,211,153,0.7)' : 'rgba(248,113,113,0.7)';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(x, y, cell - 4, cell - 4);
          ctx.fillStyle = CANVAS.text;
          ctx.font = '700 22px ui-monospace, monospace';
          ctx.fillText(cellData.label, x + (cell - 4) / 2, y + (cell - 4) / 2 + 6);
          ctx.font = '10px ui-sans-serif, system-ui';
          ctx.fillStyle = cellData.pheno === 'Dominant' ? CANVAS.good : CANVAS.bad;
          ctx.fillText(cellData.pheno === 'Dominant' ? 'dominant' : 'recessive', x + (cell - 4) / 2, y + (cell - 4) / 2 + 22);
        }
      }
      // ratio sidebar
      const sx = ox + size + 18;
      ctx.textAlign = 'left';
      ctx.fillStyle = CANVAS.dim;
      ctx.font = '10.5px ui-monospace, monospace';
      ctx.fillText('Genotype ratio', sx, 60);
      ctx.fillStyle = CANVAS.text;
      ctx.font = '600 13px ui-monospace, monospace';
      ctx.fillText(Object.entries(monoGeno).map(([k, v]) => `${k} ${v}`).join(' : ') || '—', sx, 80);
      ctx.fillStyle = CANVAS.dim;
      ctx.font = '10.5px ui-monospace, monospace';
      ctx.fillText('Phenotype ratio', sx, 112);
      ctx.fillStyle = accent;
      ctx.font = '700 15px ui-monospace, monospace';
      ctx.fillText(`${monoPheno.Dominant} : ${monoPheno.Recessive}`, sx, 134);
      ctx.fillStyle = CANVAS.dim;
      ctx.font = '11px ui-sans-serif, system-ui';
      ctx.fillText(`P(dominant) = ${fmt(monoPheno.Dominant / Math.max(1, mono.length), 2)}`, sx, 158);
    } else {
      // Dihybrid 4×4 (RrYy × RrYy): gametes RY, Ry, rY, ry
      const gs = ['RY', 'Ry', 'rY', 'ry'];
      const size = Math.min(h * 0.66, w * 0.6);
      const ox = (w - size - 40) / 2 + 40;
      const oy = (h - size - 40) / 2 + 40;
      const cell = size / 4;
      ctx.fillStyle = CANVAS.text;
      ctx.font = '600 12px ui-sans-serif, system-ui';
      ctx.textAlign = 'left';
      ctx.fillText('Dihybrid cross: RrYy × RrYy (round/wrinkled, yellow/green seeds)', 14, 18);
      const con = (g: string) => (/R/.test(g) ? 'R' : 'r') + (/Y/.test(g) ? 'Y' : 'y');
      const count: Record<string, number> = {};
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = CANVAS.cool;
        ctx.font = '600 11px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(gs[i], ox + cell * (i + 0.5), oy - 8);
        ctx.fillText(gs[i], ox - 16, oy + cell * (i + 0.5) + 4);
        for (let j = 0; j < 4; j++) {
          const geno = con(gs[j] + gs[i]);
          const key = geno[0].toUpperCase() === 'R' && geno[1].toUpperCase() === 'Y' ? 'R_Y_ (round yellow)' : geno[0].toUpperCase() === 'R' ? 'R_yy (round green)' : geno[1].toUpperCase() === 'Y' ? 'rrY_ (wrinkled yellow)' : 'rryy (wrinkled green)';
          count[key] = (count[key] ?? 0) + 1;
          const x = ox + cell * i;
          const y = oy + cell * j;
          const color = key.startsWith('R_Y_') ? '#34d399' : key.startsWith('R_yy') ? '#fbbf24' : key.startsWith('rrY_') ? '#38bdf8' : '#f87171';
          ctx.fillStyle = color + '33';
          ctx.fillRect(x, y, cell - 3, cell - 3);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1;
          ctx.strokeRect(x, y, cell - 3, cell - 3);
          ctx.fillStyle = CANVAS.text;
          ctx.font = '700 12px ui-monospace, monospace';
          ctx.fillText(geno, x + (cell - 3) / 2, y + (cell - 3) / 2 + 4);
        }
      }
      const sx = ox + size + 16;
      ctx.textAlign = 'left';
      ctx.font = '10.5px ui-monospace, monospace';
      ctx.fillStyle = CANVAS.dim;
      ctx.fillText('Phenotypes (of 16)', sx, 56);
      let yy = 76;
      Object.entries(count).forEach(([k, v]) => {
        ctx.fillStyle = CANVAS.text;
        ctx.font = '600 11.5px ui-sans-serif, system-ui';
        ctx.fillText(`${k}: ${v}`, sx, yy);
        yy += 18;
      });
      ctx.fillStyle = accent;
      ctx.font = '700 14px ui-monospace, monospace';
      ctx.fillText('Ratio 9 : 3 : 3 : 1', sx, yy + 12);
    }
  };

  const ratios = Object.entries(monoGeno).map(([k, v]) => `${k} : ${v}`);

  return (
    <div>
      <SimHeader
        title="Punnett square simulator — monohybrid & dihybrid crosses"
        badge="Genetics"
        onCSV={() => exportRows('bio-2-punnett', rows)}
        onJSON={() => exportRowsJSON('bio-2-punnett', rows, { parent1: g1, parent2: g2, mode: dihybrid ? 'dihybrid RrYy x RrYy' : 'monohybrid' })}
      />
      <SimCanvas height={320} draw={draw} deps={[g1, g2, dihybrid, accent]} ariaLabel="Punnett square with gametes and offspring genotypes" />
      <div className="sim-grid">
        <Segmented
          label="Parent 1 gametes"
          value={g1}
          onChange={setG1}
          options={GENO.map((g) => ({ value: g, label: g }))}
        />
        <Segmented
          label="Parent 2 gametes"
          value={g2}
          onChange={setG2}
          options={GENO.map((g) => ({ value: g, label: g }))}
        />
        <Segmented
          label="Cross type"
          value={dihybrid ? 'di' : 'mono'}
          onChange={(v) => setDihybrid(v === 'di')}
          options={[
            { value: 'mono', label: 'Monohybrid' },
            { value: 'di', label: 'Dihybrid (RrYy × RrYy)' },
          ]}
        />
      </div>
      <Readout
        items={[
          { label: 'Parent cross', value: dihybrid ? 'RrYy × RrYy' : `${g1} × ${g2}`, unit: '', dim: '' },
          { label: 'Genotype ratio', value: dihybrid ? '1:2:1:2:4:2:1:2:1' : ratios.join(' · ') || '—', unit: '', dim: 'dimensionless', tone: 'good' },
          { label: 'Phenotype ratio', value: dihybrid ? '9 : 3 : 3 : 1' : `${monoPheno.Dominant} : ${monoPheno.Recessive}`, unit: '', dim: 'dimensionless', tone: 'good' },
          { label: 'P(dominant phenotype)', value: dihybrid ? '9/16 = 0.5625' : fmt(monoPheno.Dominant / Math.max(1, mono.length), 3), unit: '', dim: 'probability' },
        ]}
      />
      <p className="sim-note">
        Test cross idea: cross an unknown dominant with <code>aa</code>. A 1 : 1 ratio in the offspring shows the unknown was heterozygous.
      </p>
    </div>
  );
};
