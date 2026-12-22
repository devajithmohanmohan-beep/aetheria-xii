import { SceneKind } from '../data/library';

type Ctx = CanvasRenderingContext2D;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgba(hex: string, a: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

function bg(ctx: Ctx, w: number, h: number, accent: string): void {
  const g = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
  g.addColorStop(0, 'rgba(17, 26, 48, 1)');
  g.addColorStop(0.55, 'rgba(8, 12, 24, 1)');
  g.addColorStop(1, 'rgba(3, 5, 11, 1)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // soft accent glow
  const glow = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, Math.min(w, h) * 0.6);
  glow.addColorStop(0, rgba(accent, 0.1));
  glow.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // star dust
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  for (let i = 0; i < 42; i++) {
    const x = ((i * 173.13) % 1) * w + ((i * 37) % w) * 0.0;
    const sx = (Math.sin(i * 91.7) * 0.5 + 0.5) * w;
    const sy = (Math.sin(i * 51.3 + 1.3) * 0.5 + 0.5) * h;
    const r = 0.5 + ((i * 7) % 3) * 0.45;
    ctx.beginPath();
    ctx.arc(sx || x, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function label(ctx: Ctx, text: string, x: number, y: number, color: string, size = 12): void {
  ctx.font = `600 ${size}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

function line(ctx: Ctx, x1: number, y1: number, x2: number, y2: number, color: string, width = 2): void {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function dot(ctx: Ctx, x: number, y: number, r: number, color: string, glowColor?: string): void {
  if (glowColor) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.4);
    g.addColorStop(0, glowColor);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// ---------------------------------------------------------------- ORBIT
function drawOrbit(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const cx = w * 0.5;
  const cy = h * 0.52;
  const base = Math.min(w, h);
  const sunR = base * 0.075;

  // orbit rings
  const radii = [0.2, 0.31, 0.42];
  radii.forEach((rf, i) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, base * rf, base * rf * 0.44, -0.22, 0, Math.PI * 2);
    ctx.strokeStyle = rgba(accent, 0.24 - i * 0.05);
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 7]);
    ctx.stroke();
    ctx.setLineDash([]);
  });

  // sun glow
  const sg = ctx.createRadialGradient(cx, cy, 0, cx, cy, sunR * 3.2);
  sg.addColorStop(0, 'rgba(255, 238, 170, 0.95)');
  sg.addColorStop(0.3, rgba(accent, 0.55));
  sg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.arc(cx, cy, sunR * 3.2, 0, Math.PI * 2);
  ctx.fill();
  dot(ctx, cx, cy, sunR, '#fde68a');
  label(ctx, 'M', cx, cy, '#78350f', base * 0.035);

  // planets
  const planets = [
    { rf: 0.2, sp: 1.5, r: base * 0.026, col: accent, ph: 0 },
    { rf: 0.31, sp: 1.05, r: base * 0.036, col: '#a78bfa', ph: 2.1 },
    { rf: 0.42, sp: 0.72, r: base * 0.03, col: '#34d399', ph: 4.2 },
  ];
  const tilt = -0.22;
  planets.forEach((p) => {
    const a = p.ph + t * p.sp;
    const ex = Math.cos(a) * base * p.rf;
    const ey = Math.sin(a) * base * p.rf * 0.44;
    const x = cx + ex * Math.cos(tilt) - ey * Math.sin(tilt);
    const y = cy + ex * Math.sin(tilt) + ey * Math.cos(tilt);

    // trail
    for (let i = 1; i <= 10; i++) {
      const ta = a - i * 0.05;
      const tex = Math.cos(ta) * base * p.rf;
      const tey = Math.sin(ta) * base * p.rf * 0.44;
      const tx = cx + tex * Math.cos(tilt) - tey * Math.sin(tilt);
      const ty = cy + tex * Math.sin(tilt) + tey * Math.cos(tilt);
      dot(ctx, tx, ty, p.r * (1 - i / 14), rgba(p.col, 0.35 * (1 - i / 11)));
    }

    // gravity line to sun
    line(ctx, x, y, cx, cy, rgba(p.col, 0.22), 1);
    dot(ctx, x, y, p.r, p.col, rgba(p.col, 0.6));

    // velocity arrow tangential
    const vx = -Math.sin(a) * base * p.rf * 0.9;
    const vy = Math.cos(a) * base * p.rf * 0.44 * 0.9;
    const vxr = vx * Math.cos(tilt) - vy * Math.sin(tilt);
    const vyr = vx * Math.sin(tilt) + vy * Math.cos(tilt);
    const len = Math.hypot(vxr, vyr) || 1;
    line(ctx, x, y, x + (vxr / len) * base * 0.085, y + (vyr / len) * base * 0.085, rgba(p.col, 0.85), 2);
  });

  label(ctx, 'F_gravity = centripetal force', cx, h - base * 0.06, rgba(accent, 0.85), Math.max(10, base * 0.032));
  label(ctx, 'v = √(GM / r)', w * 0.14, h * 0.14, '#e2e8f0', Math.max(10, base * 0.034));
}

// ---------------------------------------------------------------- PENDULUM
function drawPendulum(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const base = Math.min(w, h);
  const n = 11;
  const topY = h * 0.18;
  const pivotX0 = w * 0.12;
  const gap = (w * 0.76) / (n - 1);
  line(ctx, w * 0.08, topY, w * 0.92, topY, rgba(accent, 0.5), 3);

  for (let i = 0; i < n; i++) {
    const px = pivotX0 + i * gap;
    const len = base * (0.26 + i * 0.022);
    const freq = 1.5 + i * 0.085;
    const amp = 0.42;
    const ang = amp * Math.cos(freq * t);
    const bx = px + Math.sin(ang) * len;
    const by = topY + Math.cos(ang) * len;

    line(ctx, px, topY, bx, by, rgba('#cbd5e1', 0.4), 1.2);
    const hue = i % 3 === 0 ? accent : i % 3 === 1 ? '#34d399' : '#a78bfa';
    dot(ctx, bx, by, base * 0.026, hue, rgba(hue, 0.55));

    // ghost wave trail connecting bobs
  }

  // smooth wave through bobs
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const px = pivotX0 + i * gap;
    const len = base * (0.26 + i * 0.022);
    const freq = 1.5 + i * 0.085;
    const ang = 0.42 * Math.cos(freq * t);
    const bx = px + Math.sin(ang) * len;
    const by = topY + Math.cos(ang) * len;
    if (i === 0) ctx.moveTo(bx, by);
    else ctx.lineTo(bx, by);
  }
  ctx.strokeStyle = rgba(accent, 0.35);
  ctx.lineWidth = 1.5;
  ctx.stroke();

  label(ctx, 'T = 2π √(L / g)', w * 0.5, h * 0.9, rgba(accent, 0.9), Math.max(11, base * 0.038));
  label(ctx, 'Energy: PE ↔ KE', w * 0.5, h * 0.955, 'rgba(203,213,225,0.72)', Math.max(9, base * 0.026));
}

// ---------------------------------------------------------------- EM WAVE
function drawWave(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const base = Math.min(w, h);
  const x0 = w * 0.1;
  const x1 = w * 0.9;
  const midY = h * 0.54;
  const amp = base * 0.2;

  // propagation axis
  line(ctx, x0 - base * 0.03, midY, x1 + base * 0.03, midY, 'rgba(148,163,184,0.4)', 1.4);

  const k = 3.2;
  const phase = t * 2.2;
  const steps = 160;

  // B wave (pseudo depth, drawn behind)
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = x0 + (x1 - x0) * u;
    const val = Math.sin(u * k * Math.PI - phase);
    const bx = x - val * amp * 0.36;
    const by = midY + val * amp * 0.36;
    if (i === 0) ctx.moveTo(bx, by);
    else ctx.lineTo(bx, by);
  }
  ctx.strokeStyle = 'rgba(244, 114, 182, 0.9)';
  ctx.lineWidth = 2.4;
  ctx.shadowColor = 'rgba(244,114,182,0.8)';
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // E wave (vertical plane)
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = x0 + (x1 - x0) * u;
    const val = Math.sin(u * k * Math.PI - phase);
    const y = midY - val * amp;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 14;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // field vectors at sample points
  for (let i = 0; i <= 26; i++) {
    const u = i / 26;
    const x = x0 + (x1 - x0) * u;
    const val = Math.sin(u * k * Math.PI - phase);
    if (Math.abs(val) < 0.08) continue;
    line(ctx, x, midY, x, midY - val * amp, rgba(accent, 0.35), 1);
    line(ctx, x, midY, x - val * amp * 0.36, midY + val * amp * 0.36, 'rgba(244,114,182,0.28)', 1);
  }

  const ly = h - base * 0.07;
  label(ctx, 'E ⊥ B ⊥ k   ·   c = E₀ / B₀', w * 0.5, ly, rgba(accent, 0.92), Math.max(10, base * 0.036));
  label(ctx, 'E', x1 + base * 0.02, midY - amp - base * 0.05, accent, Math.max(11, base * 0.04));
  label(ctx, 'B', x1 + base * 0.075, midY + amp * 0.5, '#f472b6', Math.max(11, base * 0.04));
}

// ---------------------------------------------------------------- OPTICS
function drawOptics(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const base = Math.min(w, h);
  const slitX = w * 0.2;
  const screenX = w * 0.82;
  const midY = h * 0.5;
  const d = base * 0.12;

  // waves from two slits
  for (let s = 0; s < 2; s++) {
    const sy = midY + (s === 0 ? -d / 2 : d / 2);
    for (let ring = 0; ring < 8; ring++) {
      const r = ((ring * base * 0.11 + t * base * 0.17) % (base * 0.88)) + base * 0.03;
      ctx.beginPath();
      ctx.arc(slitX, sy, r, -Math.PI * 0.42, Math.PI * 0.42);
      ctx.strokeStyle = rgba(s === 0 ? accent : '#f472b6', 0.4 * (1 - r / (base * 0.95)));
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    dot(ctx, slitX, sy, base * 0.018, s === 0 ? accent : '#f472b6', rgba(s === 0 ? accent : '#f472b6', 0.6));
  }
  label(ctx, 'S₁', slitX - base * 0.06, midY - d / 2, accent, Math.max(10, base * 0.03));
  label(ctx, 'S₂', slitX - base * 0.06, midY + d / 2, '#f472b6', Math.max(10, base * 0.03));

  // screen with fringes
  const screenH = base * 0.78;
  const top = midY - screenH / 2;
  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fillRect(screenX, top, base * 0.1, screenH);
  for (let i = 0; i < 70; i++) {
    const u = i / 69;
    const y = top + screenH * u;
    const inten = Math.pow(Math.cos((u - 0.5) * Math.PI * 14 + t * 0.15), 2);
    ctx.fillStyle = rgba(accent, 0.18 + inten * 0.82);
    ctx.fillRect(screenX, y, base * 0.1, screenH / 70 + 1);
  }
  ctx.strokeStyle = rgba(accent, 0.5);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(screenX, top, base * 0.1, screenH);

  // diverging rays to screen center
  line(ctx, slitX, midY - d / 2, screenX, midY, 'rgba(255,255,255,0.14)', 1);
  line(ctx, slitX, midY + d / 2, screenX, midY, 'rgba(255,255,255,0.14)', 1);

  label(ctx, 'β = λD / d', w * 0.5, h - base * 0.07, rgba(accent, 0.92), Math.max(10, base * 0.036));
  label(ctx, 'Bright', screenX + base * 0.05, top - base * 0.04, accent, Math.max(9, base * 0.028));
  label(ctx, 'Dark', screenX + base * 0.05, top - base * 0.005, 'rgba(148,163,184,0.8)', Math.max(9, base * 0.028));
}

// ---------------------------------------------------------------- MOLECULE
function drawMolecule(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const base = Math.min(w, h);
  const cx = w * 0.5;
  const cy = h * 0.5;
  const R = base * 0.25;
  const rot = t * 0.7;

  // 3D rotation helpers
  const project = (x: number, y: number, z: number) => {
    const xr = x * Math.cos(rot) + z * Math.sin(rot);
    const zr = -x * Math.sin(rot) + z * Math.cos(rot);
    const yr = y * Math.cos(0.32) - zr * Math.sin(0.32);
    const zrr = y * Math.sin(0.32) + zr * Math.cos(0.32);
    const persp = 1 / (1 + zrr * 0.0007);
    return { x: cx + xr * persp, y: cy + yr * persp, z: zrr };
  };

  // octahedral ligands
  const coords: [number, number, number][] = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
  ];
  const pts = coords.map(([x, y, z]) => project(x * R, y * R, z * R));
  pts.sort((a, b) => a.z - b.z);

  pts.forEach((p, idx) => {
    line(ctx, cx, cy, p.x, p.y, rgba(accent, 0.55), Math.max(3, base * 0.012));
    // ligand sphere with radial gradient
    const rr = base * 0.046 * (1 - p.z / 1600);
    const g = ctx.createRadialGradient(p.x - rr * 0.3, p.y - rr * 0.3, rr * 0.1, p.x, p.y, rr);
    g.addColorStop(0, '#f8fafc');
    g.addColorStop(0.4, idx % 2 === 0 ? accent : '#f472b6');
    g.addColorStop(1, 'rgba(8,12,24,0.9)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p.x, p.y, rr, 0, Math.PI * 2);
    ctx.fill();
  });

  // central atom
  const cg = ctx.createRadialGradient(cx - base * 0.03, cy - base * 0.03, 2, cx, cy, base * 0.075);
  cg.addColorStop(0, '#fef3c7');
  cg.addColorStop(0.5, '#f59e0b');
  cg.addColorStop(1, '#7c2d12');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.arc(cx, cy, base * 0.072, 0, Math.PI * 2);
  ctx.fill();

  // lone pair cloud (subtle)
  ctx.beginPath();
  ctx.ellipse(cx + base * 0.02, cy - base * 0.32, base * 0.09, base * 0.05, 0.4, 0, Math.PI * 2);
  ctx.fillStyle = rgba('#f472b6', 0.28);
  ctx.fill();

  label(ctx, 'Octahedral · 90° · sp³d²', w * 0.5, h - base * 0.07, rgba(accent, 0.92), Math.max(10, base * 0.034));
}

// ---------------------------------------------------------------- CIRCUIT
function drawCircuit(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const base = Math.min(w, h);
  const L = w * 0.2;
  const R = w * 0.8;
  const T = h * 0.28;
  const B = h * 0.72;

  // wires
  ctx.strokeStyle = rgba(accent, 0.65);
  ctx.lineWidth = Math.max(2, base * 0.008);
  ctx.lineJoin = 'round';
  const path = new Path2D();
  path.moveTo(L, T);
  path.lineTo(R, T);
  path.lineTo(R, B);
  path.lineTo(L, B);
  path.lineTo(L, T);
  ctx.stroke(path);

  const midX = (L + R) / 2;

  // Resistor (top)
  const rw = base * 0.22;
  ctx.fillStyle = '#0b1220';
  ctx.fillRect(midX - rw / 2, T - base * 0.028, rw, base * 0.056);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  const zigs = 8;
  for (let i = 0; i <= zigs; i++) {
    const x = midX - rw / 2 + (rw * i) / zigs;
    const y = T + (i === 0 || i === zigs ? 0 : i % 2 === 0 ? -base * 0.026 : base * 0.026);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  label(ctx, 'R', midX, T - base * 0.055, accent, Math.max(10, base * 0.032));

  // Inductor (right side)
  const coilH = base * 0.24;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const y = T + (B - T) / 2 - coilH / 2 + (coilH * i) / 5 + coilH / 10;
    ctx.arc(R - base * 0.03, y, coilH / 10, -Math.PI / 2, Math.PI / 2, true);
  }
  ctx.strokeStyle = '#f472b6';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  label(ctx, 'L', R + base * 0.045, (T + B) / 2, '#f472b6', Math.max(10, base * 0.032));

  // Capacitor (bottom)
  const gap = base * 0.032;
  line(ctx, midX - gap, B - base * 0.055, midX - gap, B + base * 0.055, accent, 3);
  line(ctx, midX + gap, B - base * 0.055, midX + gap, B + base * 0.055, accent, 3);
  label(ctx, 'C', midX, B + base * 0.085, accent, Math.max(10, base * 0.032));

  // AC source (left)
  const srcX = L;
  const srcY = (T + B) / 2;
  ctx.fillStyle = '#0b1220';
  ctx.beginPath();
  ctx.arc(srcX, srcY, base * 0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const u = i / 24;
    const x = srcX - base * 0.036 + base * 0.072 * u;
    const y = srcY - Math.sin(u * Math.PI * 2 + t * 3) * base * 0.028;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 2;
  ctx.stroke();

  // moving charge dots along loop
  const perim = 2 * (R - L) + 2 * (B - T);
  const count = 14;
  for (let i = 0; i < count; i++) {
    const pos = ((i / count) * perim + t * base * 0.45) % perim;
    let x = L;
    let y = T;
    if (pos < R - L) {
      x = L + pos;
      y = T;
    } else if (pos < R - L + (B - T)) {
      x = R;
      y = T + (pos - (R - L));
    } else if (pos < 2 * (R - L) + (B - T)) {
      x = R - (pos - (R - L + (B - T)));
      y = B;
    } else {
      x = L;
      y = B - (pos - (2 * (R - L) + (B - T)));
    }
    dot(ctx, x, y, Math.max(2.2, base * 0.011), '#fde68a', rgba('#fde68a', 0.6));
  }

  label(ctx, 'Z = √(R² + (X_L − X_C)²)', w * 0.5, h - base * 0.04, rgba(accent, 0.92), Math.max(10, base * 0.034));
}

// ---------------------------------------------------------------- DECAY
function drawDecay(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const base = Math.min(w, h);
  const ox = w * 0.16;
  const oy = h * 0.8;
  const gw = w * 0.68;
  const gh = h * 0.56;

  // axes
  line(ctx, ox, oy, ox + gw, oy, 'rgba(148,163,184,0.55)', 1.6);
  line(ctx, ox, oy, ox, oy - gh, 'rgba(148,163,184,0.55)', 1.6);
  label(ctx, 'time →', ox + gw / 2, oy + base * 0.06, 'rgba(148,163,184,0.85)', Math.max(9, base * 0.028));
  label(ctx, 'N', ox - base * 0.055, oy - gh + base * 0.03, 'rgba(148,163,184,0.85)', Math.max(10, base * 0.032));

  const n0 = 1;
  const half = 3.4;
  const totalT = 13;

  // grid half-life lines
  for (let i = 1; i <= 4; i++) {
    const x = ox + (gw * (i * half)) / totalT;
    const y = oy - gh * Math.pow(0.5, i);
    ctx.setLineDash([4, 5]);
    line(ctx, x, oy, x, y, rgba(accent, 0.22), 1);
    line(ctx, ox, y, x, y, rgba(accent, 0.22), 1);
    ctx.setLineDash([]);
    label(ctx, `T½×${i}`, x, oy + base * 0.03, 'rgba(148,163,184,0.7)', Math.max(8, base * 0.024));
  }

  // decay curve with animated draw
  const progress = Math.min(1, (t % 12) / 4);
  ctx.beginPath();
  const steps = 120;
  for (let i = 0; i <= steps * progress; i++) {
    const u = i / steps;
    const x = ox + gw * u;
    const y = oy - gh * Math.pow(0.5, (u * totalT) / half);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // moving dot along curve
  const pu = (t * 0.16) % 1;
  const px = ox + gw * pu;
  const py = oy - gh * Math.pow(0.5, (pu * totalT) / half);
  line(ctx, px, oy, px, py, rgba(accent, 0.35), 1);
  dot(ctx, px, py, base * 0.022, '#f8fafc', rgba(accent, 0.85));

  label(ctx, 'N = N₀ (1/2)^(t / T½)', w * 0.62, h * 0.12, '#e2e8f0', Math.max(10, base * 0.032));
  label(ctx, 't½ = 0.693 / k', w * 0.62, h * 0.19, rgba(accent, 0.9), Math.max(10, base * 0.032));
  void n0;
}

// ---------------------------------------------------------------- DNA
function drawDNA(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const base = Math.min(w, h);
  const cx = w * 0.5;
  const top = h * 0.16;
  const bot = h * 0.84;
  const amp = base * 0.13;
  const turns = 2.4;
  const phase = t * 1.1;
  const steps = 70;

  const cols = ['#34d399', '#fbbf24', '#38bdf8', '#f472b6'];

  // rungs
  for (let i = 0; i <= 24; i++) {
    const u = i / 24;
    const y = top + (bot - top) * u;
    const a = u * turns * Math.PI * 2 + phase;
    const x1 = cx + Math.sin(a) * amp;
    const x2 = cx - Math.sin(a) * amp;
    const depth = Math.cos(a);
    const col = cols[i % cols.length];
    line(ctx, x1, y, x2, y, rgba(col, 0.3 + 0.4 * Math.abs(depth)), Math.max(2, base * 0.008));
    dot(ctx, x1, y, base * 0.014, col);
    dot(ctx, x2, y, base * 0.014, depth > 0 ? accent : '#60a5fa');
  }

  // backbones
  for (let s = 0; s < 2; s++) {
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const y = top + (bot - top) * u;
      const a = u * turns * Math.PI * 2 + phase;
      const x = cx + (s === 0 ? 1 : -1) * Math.sin(a) * amp;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = s === 0 ? accent : '#60a5fa';
    ctx.lineWidth = Math.max(4, base * 0.018);
    ctx.shadowColor = s === 0 ? accent : '#60a5fa';
    ctx.shadowBlur = 12;
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  label(ctx, 'A=T (2 H-bonds)   G≡C (3 H-bonds)', cx, h * 0.955, rgba(accent, 0.88), Math.max(9, base * 0.03));
  label(ctx, 'Semi-conservative', cx, h * 0.06, 'rgba(226,232,240,0.9)', Math.max(10, base * 0.034));
  void base;
}

// ---------------------------------------------------------------- GENETICS
function drawGenetics(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const base = Math.min(w, h);
  const size = Math.min(w * 0.56, h * 0.66);
  const left = (w - size) / 2;
  const top = h * 0.19;
  const cell = size / 4;
  const colors = ['#fbbf24', '#fbbf24', '#fbbf24', '#34d399', '#fbbf24', '#fbbf24', '#34d399', '#34d399', '#fbbf24', '#fbbf24', '#34d399', '#38bdf8', '#fbbf24', '#34d399', '#38bdf8', '#f472b6'];
  const labels = ['RY', 'Ry', 'rY', 'ry'];

  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const idx = r * 4 + c;
      const x = left + c * cell;
      const y = top + r * cell;
      const col = colors[idx];
      const hover = 0.22 + 0.18 * Math.sin(t * 2 + idx * 0.6);
      ctx.fillStyle = rgba(col, hover);
      ctx.fillRect(x + 2, y + 2, cell - 4, cell - 4);
      ctx.strokeStyle = rgba(col, 0.75);
      ctx.lineWidth = 1.4;
      ctx.strokeRect(x + 2, y + 2, cell - 4, cell - 4);
      const pair = labels[Math.floor(idx / 4)] + labels[idx % 4];
      label(ctx, pair, x + cell / 2, y + cell / 2, 'rgba(248,250,252,0.9)', Math.max(8, cell * 0.24));
    }
  }

  // row/column headers
  for (let i = 0; i < 4; i++) {
    label(ctx, labels[i], left + i * cell + cell / 2, top - base * 0.035, accent, Math.max(9, base * 0.028));
    label(ctx, labels[i], left - base * 0.04, top + i * cell + cell / 2, '#f472b6', Math.max(9, base * 0.028));
  }

  label(ctx, '9 : 3 : 3 : 1  (Dihybrid F₂)', w * 0.5, h * 0.94, rgba(accent, 0.92), Math.max(10, base * 0.034));
}

// ---------------------------------------------------------------- CELLS (embryo sac)
function drawCells(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const base = Math.min(w, h);
  const cx = w * 0.5;
  const cy = h * 0.5;
  const R = base * 0.3;
  const pulse = 1 + Math.sin(t * 2.4) * 0.025;

  // sac wall
  ctx.beginPath();
  ctx.ellipse(cx, cy, R * 0.72 * pulse, R * 1.22 * pulse, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.fill();
  ctx.strokeStyle = rgba(accent, 0.7);
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // central cell
  ctx.beginPath();
  ctx.ellipse(cx, cy + R * 0.05, R * 0.46, R * 0.66, 0, 0, Math.PI * 2);
  ctx.fillStyle = rgba(accent, 0.12);
  ctx.fill();
  ctx.strokeStyle = rgba(accent, 0.4);
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // polar nuclei
  const sep = R * 0.12 + Math.sin(t * 1.8) * R * 0.03;
  dot(ctx, cx - sep, cy, R * 0.075, '#fbbf24', rgba('#fbbf24', 0.55));
  dot(ctx, cx + sep, cy, R * 0.075, '#fbbf24', rgba('#fbbf24', 0.55));
  label(ctx, '2 polar nuclei', cx, cy + R * 0.2, 'rgba(226,232,240,0.82)', Math.max(8, base * 0.026));

  // 3 antipodals (top)
  for (let i = -1; i <= 1; i++) {
    dot(ctx, cx + i * R * 0.28, cy - R * 0.98, R * 0.1, '#a78bfa', rgba('#a78bfa', 0.5));
  }
  label(ctx, 'Antipodals (3)', cx, cy - R * 1.24, 'rgba(196,181,253,0.85)', Math.max(8, base * 0.026));

  // 2 synergids + egg (bottom)
  dot(ctx, cx - R * 0.26, cy + R * 0.86, R * 0.1, '#60a5fa', rgba('#60a5fa', 0.5));
  dot(ctx, cx + R * 0.26, cy + R * 0.86, R * 0.1, '#60a5fa', rgba('#60a5fa', 0.5));
  dot(ctx, cx, cy + R * 1.02, R * 0.12, accent, rgba(accent, 0.65));
  label(ctx, 'Egg + 2 synergids', cx, cy + R * 1.32, 'rgba(226,232,240,0.82)', Math.max(8, base * 0.026));

  // pollen tube coming from bottom-left
  ctx.beginPath();
  const sway = Math.sin(t * 1.4) * R * 0.06;
  ctx.moveTo(cx - R * 1.3, h * 0.96);
  ctx.quadraticCurveTo(cx - R * 0.7 + sway, cy + R * 1.15, cx - R * 0.34, cy + R * 0.94);
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = Math.max(3, base * 0.012);
  ctx.stroke();
  // two male gametes travelling
  const u = (t * 0.35) % 1;
  const gx = cx - R * 1.3 + (cx - R * 0.34 - (cx - R * 1.3)) * u;
  const gy = h * 0.96 + (cy + R * 0.94 - h * 0.96) * u;
  dot(ctx, gx, gy, R * 0.045, '#fde68a', rgba('#fde68a', 0.7));

  label(ctx, '7 cells · 8 nuclei', w * 0.5, h * 0.08, rgba(accent, 0.92), Math.max(10, base * 0.034));
  label(ctx, 'PEN = 3n  ·  Zygote = 2n', w * 0.5, h * 0.14, 'rgba(203,213,225,0.8)', Math.max(9, base * 0.028));
}

// ---------------------------------------------------------------- GRAPH (logistic growth)
function drawGraph(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const base = Math.min(w, h);
  const ox = w * 0.16;
  const oy = h * 0.8;
  const gw = w * 0.68;
  const gh = h * 0.56;

  line(ctx, ox, oy, ox + gw, oy, 'rgba(148,163,184,0.55)', 1.6);
  line(ctx, ox, oy, ox, oy - gh, 'rgba(148,163,184,0.55)', 1.6);
  label(ctx, 'time →', ox + gw / 2, oy + base * 0.06, 'rgba(148,163,184,0.85)', Math.max(9, base * 0.028));
  label(ctx, 'N', ox - base * 0.055, oy - gh + base * 0.03, 'rgba(148,163,184,0.85)', Math.max(10, base * 0.032));

  // carrying capacity K
  const ky = oy - gh * 0.86;
  ctx.setLineDash([5, 5]);
  line(ctx, ox, ky, ox + gw, ky, rgba('#fbbf24', 0.55), 1.4);
  ctx.setLineDash([]);
  label(ctx, 'K (carrying capacity)', ox + gw * 0.72, ky - base * 0.035, '#fde68a', Math.max(9, base * 0.028));

  // exponential J curve (dimmer)
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) {
    const u = i / 60;
    const y = oy - gh * Math.min(1, 0.06 * Math.exp(u * 3.4));
    const x = ox + gw * u;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'rgba(244, 114, 182, 0.55)';
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.setLineDash([]);
  label(ctx, 'J-curve (exponential)', ox + gw * 0.24, oy - gh * 0.87, 'rgba(244,114,182,0.8)', Math.max(8, base * 0.025));

  // logistic S-curve
  const total = 11;
  const drawU = Math.min(1, (t % 13) / 4.5);
  ctx.beginPath();
  const steps = 120;
  for (let i = 0; i <= steps * drawU; i++) {
    const u = i / steps;
    const x = u * total;
    const N = 1 / (1 + 24 * Math.exp(-1.15 * x));
    const px = ox + gw * u;
    const py = oy - gh * 0.86 * N;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // moving point
  const mu = (t * 0.14) % 1;
  const mx = mu * total;
  const mN = 1 / (1 + 24 * Math.exp(-1.15 * mx));
  const px = ox + gw * mu;
  const py = oy - gh * 0.86 * mN;
  dot(ctx, px, py, base * 0.022, '#f8fafc', rgba(accent, 0.85));

  label(ctx, 'dN/dt = rN (K − N)/K', w * 0.6, h * 0.1, '#e2e8f0', Math.max(10, base * 0.032));
  label(ctx, 'NPP = GPP − R  ·  10% law', w * 0.5, h * 0.94, rgba(accent, 0.9), Math.max(9, base * 0.03));
}

// ---------------------------------------------------------------- AREA
function drawArea(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const base = Math.min(w, h);
  const ox = w * 0.16;
  const oy = h * 0.78;
  const gw = w * 0.68;
  const gh = h * 0.56;

  line(ctx, ox, oy, ox + gw, oy, 'rgba(148,163,184,0.55)', 1.6);
  line(ctx, ox, oy, ox, oy - gh, 'rgba(148,163,184,0.55)', 1.6);
  label(ctx, 'x', ox + gw + base * 0.03, oy, 'rgba(148,163,184,0.85)', Math.max(10, base * 0.03));
  label(ctx, 'y', ox, oy - gh - base * 0.03, 'rgba(148,163,184,0.85)', Math.max(10, base * 0.03));

  const f = (u: number) => Math.pow(u, 2);
  const xMax = 1;
  const yMax = 1;

  // animated strips
  const fillU = Math.min(1, (t % 11) / 3.5);
  const strips = 26;
  for (let i = 0; i < strips; i++) {
    const u = (i + 0.5) / strips;
    if (u > fillU) continue;
    const x = ox + gw * u;
    const hVal = f(u) * gh * 0.9;
    ctx.fillStyle = rgba(accent, 0.14 + 0.12 * Math.sin(i * 0.7 + t * 2));
    ctx.fillRect(x - gw / strips / 2 + 1, oy - hVal, gw / strips - 2, hVal);
  }

  // curve y = x^2
  ctx.beginPath();
  for (let i = 0; i <= 80; i++) {
    const u = i / 80;
    const x = ox + gw * u * xMax;
    const y = oy - gh * f(u) * 0.9;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // boundary x = fillU
  const bx = ox + gw * fillU;
  line(ctx, bx, oy, bx, oy - gh * f(fillU) * 0.9, 'rgba(248,250,252,0.5)', 1.4);
  dot(ctx, bx, oy - gh * f(fillU) * 0.9, base * 0.02, '#f8fafc', rgba(accent, 0.85));

  label(ctx, 'y = x²', ox + gw * 0.78, oy - gh * 0.72, rgba(accent, 0.95), Math.max(10, base * 0.032));
  label(ctx, 'A = ∫₀³ x² dx = 9', w * 0.5, h * 0.94, rgba(accent, 0.92), Math.max(10, base * 0.034));
  void yMax;
}

// ---------------------------------------------------------------- VECTOR
function drawVector(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const base = Math.min(w, h);
  const cx = w * 0.5;
  const cy = h * 0.54;
  const rot = Math.sin(t * 0.4) * 0.35;
  const S = base * 0.26;

  const proj = (x: number, y: number, z: number) => {
    const xr = x * Math.cos(rot) - z * Math.sin(rot);
    const zr = x * Math.sin(rot) + z * Math.cos(rot);
    return { x: cx + xr * S, y: cy - y * S + zr * S * 0.45 };
  };

  // axes
  const axes: [number, number, number, string][] = [
    [1.3, 0, 0, 'x'],
    [0, 1.3, 0, 'y'],
    [0, 0, 1.3, 'z'],
  ];
  axes.forEach(([x, y, z, name]) => {
    const p = proj(x, y, z);
    line(ctx, cx, cy, p.x, p.y, 'rgba(148,163,184,0.45)', 1.4);
    label(ctx, name, p.x + base * 0.025, p.y, 'rgba(148,163,184,0.85)', Math.max(10, base * 0.03));
  });

  // plane parallelogram
  const planePts = [proj(-0.9, -0.4, 0.5), proj(0.9, -0.4, 0.5), proj(0.9, 0.5, -0.5), proj(-0.9, 0.5, -0.5)];
  ctx.beginPath();
  planePts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.closePath();
  ctx.fillStyle = rgba(accent, 0.1);
  ctx.fill();
  ctx.strokeStyle = rgba(accent, 0.5);
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // vector a
  const O = proj(0, 0, 0);
  const A = proj(0.95, 0.3, 0.5);
  const B = proj(0.4, 0.9, -0.55);
  const arrow = (P: { x: number; y: number }, color: string, name: string) => {
    line(ctx, O.x, O.y, P.x, P.y, color, 3);
    const ang = Math.atan2(P.y - O.y, P.x - O.x);
    ctx.beginPath();
    ctx.moveTo(P.x, P.y);
    ctx.lineTo(P.x - Math.cos(ang - 0.42) * base * 0.05, P.y - Math.sin(ang - 0.42) * base * 0.05);
    ctx.lineTo(P.x - Math.cos(ang + 0.42) * base * 0.05, P.y - Math.sin(ang + 0.42) * base * 0.05);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    label(ctx, name, P.x + base * 0.035, P.y - base * 0.025, color, Math.max(11, base * 0.038));
  };
  arrow(A, accent, 'a');
  arrow(B, '#f472b6', 'b');

  // normal vector
  const N = proj(-0.25, 0.85, 0.55);
  line(ctx, O.x, O.y, N.x, N.y, '#fbbf24', 2.4);
  dot(ctx, N.x, N.y, base * 0.02, '#fbbf24', rgba('#fbbf24', 0.7));
  label(ctx, 'n = a × b', N.x + base * 0.06, N.y - base * 0.03, '#fde68a', Math.max(9, base * 0.029));

  // angle arc
  ctx.beginPath();
  ctx.arc(O.x, O.y, base * 0.09, -0.85 + rot * 0.3, 0.55, false);
  ctx.strokeStyle = 'rgba(248,250,252,0.5)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  label(ctx, 'θ', O.x + base * 0.11, O.y - base * 0.035, 'rgba(248,250,252,0.8)', Math.max(10, base * 0.03));

  label(ctx, 'a · b = |a||b| cos θ', w * 0.5, h * 0.93, rgba(accent, 0.92), Math.max(10, base * 0.033));
}

// ---------------------------------------------------------------- PROBABILITY
function drawProbability(ctx: Ctx, w: number, h: number, t: number, accent: string): void {
  const base = Math.min(w, h);
  const rootX = w * 0.14;
  const midX = w * 0.52;
  const endX = w * 0.86;
  const rootY = h * 0.5;
  const topY = h * 0.28;
  const botY = h * 0.72;
  const glow = 0.5 + 0.5 * Math.sin(t * 2.2);

  // root node
  dot(ctx, rootX, rootY, base * 0.032, '#f8fafc', rgba(accent, 0.6));
  label(ctx, 'Start', rootX, rootY + base * 0.07, 'rgba(226,232,240,0.8)', Math.max(9, base * 0.028));

  // branches to bags
  line(ctx, rootX, rootY, midX, topY, rgba(accent, 0.75), 2.2);
  line(ctx, rootX, rootY, midX, botY, 'rgba(244,114,182,0.75)', 2.2);
  label(ctx, '½', (rootX + midX) / 2, (rootY + topY) / 2 - base * 0.03, accent, Math.max(9, base * 0.03));
  label(ctx, '½', (rootX + midX) / 2, (rootY + botY) / 2 + base * 0.03, '#f472b6', Math.max(9, base * 0.03));

  dot(ctx, midX, topY, base * 0.026, accent, rgba(accent, 0.5));
  dot(ctx, midX, botY, base * 0.026, '#f472b6', 'rgba(244,114,182,0.5)');
  label(ctx, 'Bag A', midX, topY - base * 0.065, accent, Math.max(9, base * 0.03));
  label(ctx, 'Bag B', midX, botY + base * 0.07, '#f472b6', Math.max(9, base * 0.03));

  // branches to colours
  const outcomes = [
    { x1: midX, y1: topY, y2: topY - h * 0.1, col: '#f43f5e', label: 'Red' },
    { x1: midX, y1: topY, y2: topY + h * 0.1, col: '#38bdf8', label: 'Blue' },
    { x1: midX, y1: botY, y2: botY - h * 0.1, col: '#f43f5e', label: 'Red' },
    { x1: midX, y1: botY, y2: botY + h * 0.1, col: '#38bdf8', label: 'Blue' },
  ];
  outcomes.forEach((o, i) => {
    const active = i === 0;
    line(ctx, o.x1, o.y1, endX, o.y2, rgba(o.col, active ? 0.85 : 0.4), active ? 2.6 : 1.8);
    dot(ctx, endX, o.y2, base * 0.024, o.col, active ? rgba(o.col, 0.4 + glow * 0.4) : undefined);
    label(ctx, o.label, endX + base * 0.055, o.y2, rgba(o.col, active ? 0.95 : 0.6), Math.max(9, base * 0.028));
  });

  label(ctx, 'P(A|Red) = 24/59', w * 0.62, h * 0.115, rgba(accent, 0.95), Math.max(11, base * 0.036));
  label(ctx, 'Bayes: posterior = prior × likelihood / evidence', w * 0.5, h * 0.94, 'rgba(203,213,225,0.82)', Math.max(9, base * 0.027));
}

export interface SceneOverlay {
  section: number;
  sectionTotal: number;
  mode: 'intro' | 'teach' | 'formula' | 'solved' | 'tips' | 'outro' | 'review';
  title: string;
  formulaLabel?: string;
  formulaExpr?: string;
  formulaMeaning?: string;
  speech?: number;
  playing?: boolean;
}

function roundRect(ctx: Ctx, x: number, y: number, w: number, h: number, r: number): void {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function wrapLines(ctx: Ctx, text: string, maxWidth: number, maxLines: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (const word of words) {
    const test = cur ? `${cur} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && cur) {
      lines.push(cur);
      cur = word;
      if (lines.length === maxLines) break;
    } else {
      cur = test;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length + 2) {
    lines[maxLines - 1] = lines[maxLines - 1].replace(/\s+\S*$/, '') + '…';
  }
  return lines;
}

// ---------------------------------------------------------------- AI TEACHER: ARIA
function drawAria(ctx: Ctx, w: number, h: number, t: number, accent: string, ov: SceneOverlay): void {
  const speaking = ov.playing ?? false;
  const mouth = ov.speech ?? 0;
  const base = Math.min(w, h);
  const r = Math.max(34, Math.min(70, base * 0.105));
  const dockW = r * 2.55;
  const dockH = r * 2.5;
  const dx = 16;
  const dy = Math.max(70, h - dockH - Math.min(122, h * 0.2));
  const cx = dx + dockW / 2;
  const cy = dy + r * 1.08;

  // dock glass
  const dockGrad = ctx.createLinearGradient(dx, dy, dx + dockW, dy + dockH);
  dockGrad.addColorStop(0, 'rgba(9, 14, 28, 0.86)');
  dockGrad.addColorStop(1, 'rgba(4, 8, 18, 0.72)');
  roundRect(ctx, dx, dy, dockW, dockH, r * 0.42);
  ctx.fillStyle = dockGrad;
  ctx.fill();
  ctx.strokeStyle = rgba(accent, 0.38);
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // halo
  const halo = ctx.createRadialGradient(cx, cy - r * 0.15, r * 0.2, cx, cy - r * 0.15, r * 1.55);
  halo.addColorStop(0, rgba(accent, 0.28));
  halo.addColorStop(1, rgba(accent, 0));
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy - r * 0.15, r * 1.55, 0, Math.PI * 2);
  ctx.fill();

  // breathing + speech bob
  const bob = Math.sin(t * 1.6) * r * 0.025 + mouth * r * 0.035;
  const tilt = Math.sin(t * 0.7) * 0.035;
  ctx.save();
  ctx.translate(cx, cy + bob);
  ctx.rotate(tilt);

  // shoulders / blazer
  const shW = r * 1.42;
  const shTop = r * 0.95;
  ctx.beginPath();
  ctx.moveTo(-shW, shTop + r * 1.25);
  ctx.quadraticCurveTo(-shW * 0.86, shTop, -r * 0.52, shTop - r * 0.05);
  ctx.lineTo(r * 0.52, shTop - r * 0.05);
  ctx.quadraticCurveTo(shW * 0.86, shTop, shW, shTop + r * 1.25);
  ctx.closePath();
  const blazer = ctx.createLinearGradient(0, shTop, 0, shTop + r);
  blazer.addColorStop(0, '#25315c');
  blazer.addColorStop(1, '#131b36');
  ctx.fillStyle = blazer;
  ctx.fill();
  ctx.strokeStyle = rgba(accent, 0.4);
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // scarf / collar
  ctx.beginPath();
  ctx.moveTo(-r * 0.46, shTop - r * 0.02);
  ctx.quadraticCurveTo(0, shTop + r * 0.52, r * 0.46, shTop - r * 0.02);
  ctx.quadraticCurveTo(0, shTop + r * 0.14, -r * 0.46, shTop - r * 0.02);
  ctx.closePath();
  ctx.fillStyle = rgba(accent, 0.75);
  ctx.fill();

  // neck
  ctx.beginPath();
  ctx.moveTo(-r * 0.2, r * 0.62);
  ctx.lineTo(r * 0.2, r * 0.62);
  ctx.lineTo(r * 0.24, shTop + r * 0.04);
  ctx.lineTo(-r * 0.24, shTop + r * 0.04);
  ctx.closePath();
  ctx.fillStyle = '#e3b08b';
  ctx.fill();

  // hair back + bun
  ctx.fillStyle = '#2b1a20';
  ctx.beginPath();
  ctx.ellipse(0, -r * 0.14, r * 0.72, r * 0.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -r * 0.88, r * 0.27, 0, Math.PI * 2);
  ctx.fill();
  // hair band
  ctx.strokeStyle = rgba(accent, 0.85);
  ctx.lineWidth = Math.max(2, r * 0.055);
  ctx.beginPath();
  ctx.arc(0, -r * 0.88, r * 0.2, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  // hair shine
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = r * 0.06;
  ctx.beginPath();
  ctx.arc(0, -r * 0.2, r * 0.62, -2.4, -1.1);
  ctx.stroke();

  // face
  const faceGrad = ctx.createLinearGradient(0, -r * 0.6, 0, r * 0.55);
  faceGrad.addColorStop(0, '#f8d7b8');
  faceGrad.addColorStop(1, '#e9b78f');
  ctx.fillStyle = faceGrad;
  ctx.beginPath();
  ctx.moveTo(-r * 0.5, -r * 0.14);
  ctx.quadraticCurveTo(-r * 0.54, -r * 0.66, 0, -r * 0.7);
  ctx.quadraticCurveTo(r * 0.54, -r * 0.66, r * 0.5, -r * 0.14);
  ctx.quadraticCurveTo(r * 0.46, r * 0.46, 0, r * 0.6);
  ctx.quadraticCurveTo(-r * 0.46, r * 0.46, -r * 0.5, -r * 0.14);
  ctx.closePath();
  ctx.fill();

  // hair front fringe
  ctx.fillStyle = '#33202a';
  ctx.beginPath();
  ctx.moveTo(-r * 0.56, -r * 0.3);
  ctx.quadraticCurveTo(-r * 0.5, -r * 0.84, 0, -r * 0.82);
  ctx.quadraticCurveTo(r * 0.52, -r * 0.82, r * 0.56, -r * 0.3);
  ctx.quadraticCurveTo(r * 0.34, -r * 0.56, r * 0.06, -r * 0.5);
  ctx.quadraticCurveTo(-r * 0.24, -r * 0.44, -r * 0.56, -r * 0.3);
  ctx.closePath();
  ctx.fill();
  // side strands
  ctx.beginPath();
  ctx.ellipse(-r * 0.55, r * 0.08, r * 0.13, r * 0.52, 0.1, 0, Math.PI * 2);
  ctx.ellipse(r * 0.55, r * 0.08, r * 0.13, r * 0.52, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // ears + earrings
  dot(ctx, -r * 0.53, r * 0.02, r * 0.1, '#e8b58d');
  dot(ctx, r * 0.53, r * 0.02, r * 0.1, '#e8b58d');
  dot(ctx, -r * 0.55, r * 0.18, r * 0.045, accent, rgba(accent, 0.55));
  dot(ctx, r * 0.55, r * 0.18, r * 0.045, accent, rgba(accent, 0.55));

  // eyebrows
  const browLift = mouth * r * 0.025;
  ctx.strokeStyle = '#3b2428';
  ctx.lineWidth = Math.max(1.4, r * 0.045);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-r * 0.32, -r * 0.23 - browLift);
  ctx.quadraticCurveTo(-r * 0.2, -r * 0.3 - browLift, -r * 0.08, -r * 0.24 - browLift);
  ctx.moveTo(r * 0.08, -r * 0.24 - browLift);
  ctx.quadraticCurveTo(r * 0.2, -r * 0.3 - browLift, r * 0.32, -r * 0.23 - browLift);
  ctx.stroke();

  // eyes (blink + look towards board)
  const blinkPhase = t % 4.3;
  const blinking = blinkPhase > 4.05;
  const eyeH = blinking ? r * 0.025 : r * 0.105;
  const lookX = r * 0.045;
  for (const side of [-1, 1]) {
    const ex = side * r * 0.2;
    const ey = -r * 0.08;
    ctx.fillStyle = '#fffaf4';
    ctx.beginPath();
    ctx.ellipse(ex, ey, r * 0.13, eyeH, 0, 0, Math.PI * 2);
    ctx.fill();
    if (!blinking) {
      dot(ctx, ex + lookX, ey + r * 0.005, r * 0.058, '#4a2c1d');
      dot(ctx, ex + lookX - r * 0.018, ey - r * 0.018, r * 0.018, 'rgba(255,255,255,0.9)');
      ctx.strokeStyle = 'rgba(40,20,16,0.75)';
      ctx.lineWidth = Math.max(1.2, r * 0.035);
      ctx.beginPath();
      ctx.moveTo(ex - r * 0.14, ey);
      ctx.quadraticCurveTo(ex, ey - r * 0.135, ex + r * 0.14, ey);
      ctx.stroke();
    }
  }

  // nose
  ctx.strokeStyle = 'rgba(160,95,65,0.55)';
  ctx.lineWidth = Math.max(1.2, r * 0.03);
  ctx.beginPath();
  ctx.moveTo(r * 0.01, -r * 0.02);
  ctx.quadraticCurveTo(-r * 0.04, r * 0.14, r * 0.02, r * 0.17);
  ctx.stroke();

  // cheeks
  ctx.fillStyle = 'rgba(240,130,120,0.22)';
  ctx.beginPath();
  ctx.ellipse(-r * 0.3, r * 0.14, r * 0.12, r * 0.07, 0, 0, Math.PI * 2);
  ctx.ellipse(r * 0.3, r * 0.14, r * 0.12, r * 0.07, 0, 0, Math.PI * 2);
  ctx.fill();

  // mouth (lip sync)
  const open = speaking ? Math.min(1, Math.max(0.04, mouth)) : 0.04;
  const mw = r * 0.2;
  const my = r * 0.31;
  const mh = r * (0.03 + open * 0.13);
  ctx.fillStyle = '#7a2f3c';
  ctx.beginPath();
  ctx.ellipse(0, my, mw, mh, 0, 0, Math.PI * 2);
  ctx.fill();
  // lips
  ctx.strokeStyle = '#c4566b';
  ctx.lineWidth = Math.max(1.4, r * 0.045);
  ctx.beginPath();
  ctx.moveTo(-mw, my - r * 0.015);
  ctx.quadraticCurveTo(-mw * 0.45, my - mh * 0.7, 0, my - r * 0.02);
  ctx.quadraticCurveTo(mw * 0.45, my - mh * 0.7, mw, my - r * 0.015);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-mw, my - r * 0.015);
  ctx.quadraticCurveTo(0, my + mh + r * 0.02, mw, my - r * 0.015);
  ctx.stroke();

  ctx.restore();

  // floating concept sparks around her when speaking
  if (speaking) {
    for (let i = 0; i < 4; i++) {
      const a = t * (0.6 + i * 0.17) + i * 1.7;
      const rad = r * (1.15 + 0.12 * Math.sin(t * 1.3 + i));
      const px = cx + Math.cos(a) * rad;
      const py = cy - r * 0.2 + Math.sin(a) * rad * 0.75;
      dot(ctx, px, py, r * 0.035, rgba(accent, 0.55 + 0.35 * Math.sin(t * 3 + i)), rgba(accent, 0.4));
    }
  }

  // name plate
  const plateY = dy + dockH - r * 0.42;
  label(ctx, 'ARIA', cx - r * 0.28, plateY, '#f8fafc', Math.max(10, r * 0.26));
  label(ctx, 'AI BUDDY', cx + r * 0.44, plateY, rgba(accent, 0.95), Math.max(8, r * 0.19));
  // speaking bars
  const bars = 4;
  const bx0 = cx - r * 0.62;
  for (let i = 0; i < bars; i++) {
    const amp = speaking ? Math.abs(Math.sin(t * 7 + i * 1.3)) * mouth : 0.12;
    const bh = Math.max(2, r * 0.08 + r * 0.28 * amp);
    ctx.fillStyle = speaking ? accent : 'rgba(148,163,184,0.5)';
    ctx.fillRect(bx0 + i * r * 0.075, plateY + r * 0.14 - bh, r * 0.045, bh);
  }
}

// ---------------------------------------------------------------- LIVE BOARD
function drawBoard(ctx: Ctx, w: number, h: number, t: number, accent: string, ov: SceneOverlay): void {
  const base = Math.min(w, h);
  const bw = Math.max(190, Math.min(330, w * 0.36));
  const bh = Math.min(h * 0.3, 172);
  const x = w - bw - 16;
  const y = 52;

  ctx.save();
  roundRect(ctx, x, y, bw, bh, 14);
  const g = ctx.createLinearGradient(x, y, x + bw, y + bh);
  g.addColorStop(0, 'rgba(9, 15, 30, 0.86)');
  g.addColorStop(1, 'rgba(5, 9, 20, 0.7)');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = rgba(accent, 0.42);
  ctx.lineWidth = 1.3;
  ctx.stroke();

  const pad = 14;
  const modeTag: Record<string, string> = {
    intro: 'LESSON START',
    teach: `SECTION ${String(ov.section + 1).padStart(2, '0')} / ${String(ov.sectionTotal).padStart(2, '0')}`,
    formula: 'FORMULA CARD',
    solved: 'SOLVED EXAMPLE',
    tips: 'EXAM TIP',
    outro: 'RECAP',
    review: 'REVISION',
  };
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${Math.max(9, base * 0.024)}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.fillStyle = rgba(accent, 0.95);
  ctx.fillText(modeTag[ov.mode] ?? 'AI BUDDY', x + pad, y + 17);

  // animated underline
  const lineW = (bw - pad * 2) * (0.35 + 0.25 * Math.sin(t * 1.8));
  ctx.strokeStyle = rgba(accent, 0.55);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x + pad, y + 27);
  ctx.lineTo(x + pad + lineW, y + 27);
  ctx.stroke();

  ctx.font = `700 ${Math.max(11, Math.min(15, base * 0.032))}px "Inter", system-ui, sans-serif`;
  ctx.fillStyle = '#f1f5f9';
  const titleLines = wrapLines(ctx, ov.title, bw - pad * 2, 2);
  titleLines.forEach((ln, i) => ctx.fillText(ln, x + pad, y + 46 + i * 18));

  if (ov.formulaExpr) {
    const fy = y + bh - 46;
    ctx.font = `700 ${Math.max(11, Math.min(16, base * 0.034))}px "JetBrains Mono", ui-monospace, monospace`;
    ctx.fillStyle = '#fde68a';
    const expr = wrapLines(ctx, ov.formulaExpr, bw - pad * 2, 1)[0] ?? ov.formulaExpr;
    ctx.fillText(expr, x + pad, fy);
    ctx.font = `600 ${Math.max(8.5, base * 0.021)}px "Inter", system-ui, sans-serif`;
    ctx.fillStyle = 'rgba(203,213,225,0.72)';
    const mean = wrapLines(ctx, ov.formulaMeaning ?? '', bw - pad * 2, 1)[0] ?? '';
    ctx.fillText(mean, x + pad, fy + 18);
  } else {
    const tip = ov.mode === 'solved' ? 'Step by step solution on screen' : 'Listen, watch the diagram, then revise';
    ctx.font = `500 ${Math.max(9, base * 0.023)}px "Inter", system-ui, sans-serif`;
    ctx.fillStyle = 'rgba(203,213,225,0.66)';
    ctx.fillText(tip, x + pad, y + bh - 22);
  }
  ctx.restore();
}

export function drawLessonScene(
  ctx: Ctx,
  w: number,
  h: number,
  t: number,
  scene: SceneKind,
  accent: string,
  ov?: SceneOverlay
): void {
  bg(ctx, w, h, accent);

  // section transition pulse
  if (ov) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, rgba(accent, 0.06 + 0.04 * pulse));
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // slightly vary the scene motion with the taught section so the visual shifts with her lesson
  const sec = ov?.section ?? 0;
  const sceneT = t * (1 + (sec % 4) * 0.06) + sec * 0.9;
  switch (scene) {
    case 'orbit':
      drawOrbit(ctx, w, h, sceneT, accent);
      break;
    case 'pendulum':
      drawPendulum(ctx, w, h, sceneT, accent);
      break;
    case 'wave':
      drawWave(ctx, w, h, sceneT, accent);
      break;
    case 'optics':
      drawOptics(ctx, w, h, sceneT, accent);
      break;
    case 'molecule':
      drawMolecule(ctx, w, h, sceneT, accent);
      break;
    case 'circuit':
      drawCircuit(ctx, w, h, sceneT, accent);
      break;
    case 'decay':
      drawDecay(ctx, w, h, sceneT, accent);
      break;
    case 'dna':
      drawDNA(ctx, w, h, sceneT, accent);
      break;
    case 'genetics':
      drawGenetics(ctx, w, h, sceneT, accent);
      break;
    case 'cells':
      drawCells(ctx, w, h, sceneT, accent);
      break;
    case 'graph':
      drawGraph(ctx, w, h, sceneT, accent);
      break;
    case 'area':
      drawArea(ctx, w, h, sceneT, accent);
      break;
    case 'vector':
      drawVector(ctx, w, h, sceneT, accent);
      break;
    case 'probability':
      drawProbability(ctx, w, h, sceneT, accent);
      break;
    default:
      drawWave(ctx, w, h, sceneT, accent);
  }

  if (ov) {
    if (w > 420) drawBoard(ctx, w, h, t, accent, ov);
    drawAria(ctx, w, h, t, accent, ov);
  }
}
