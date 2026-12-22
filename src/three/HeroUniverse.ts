import * as THREE from 'three';
import { SUBJECTS, SubjectId } from '../data/syllabus';
import { LabConfig, MotionMode } from './types';

interface PlanetNode {
  id: SubjectId;
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  innerModel: THREE.Group;
  halo: THREE.Mesh;
  orbitRadius: number;
  orbitSpeed: number;
  angle: number;
  inclination: number;
  baseScale: number;
}

interface PendulumBob {
  pivot: THREE.Group;
  bob: THREE.Mesh;
  stringLen: number;
  freq: number;
}

export class HeroUniverse {
  public readonly group = new THREE.Group();
  public readonly hitMeshes: THREE.Object3D[] = [];

  private readonly coreGroup = new THREE.Group();
  private readonly coreIco: THREE.Mesh;
  private readonly coreGlow: THREE.Mesh;
  private readonly gimbalRings: THREE.Mesh[] = [];
  private readonly waveLine: THREE.Line;
  private readonly wavePositions: Float32Array;
  private readonly planets: PlanetNode[] = [];
  private readonly orbitalTracksGroup = new THREE.Group();

  // Pendulum Wave Motion Mode
  private readonly pendulumGroup = new THREE.Group();
  private readonly bobs: PendulumBob[] = [];

  // Particle Vortex Motion Mode
  private readonly vortexGroup = new THREE.Group();
  private readonly vortexPoints: THREE.Points;
  private readonly vortexBase: { r: number; angle: number; y: number; speed: number }[] = [];

  private hoveredId: SubjectId | null = null;
  private currentMode: MotionMode = 'orbital';
  private impulse = 0;
  private motionClock = 0;

  constructor() {
    // ===== 1. CENTRAL KINETIC ORBITAL GYROSCOPE =====
    const coreGeo = new THREE.IcosahedronGeometry(1.05, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.65,
      flatShading: true,
    });
    this.coreIco = new THREE.Mesh(coreGeo, coreMat);
    this.coreGroup.add(this.coreIco);

    const wireCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.24, 1),
      new THREE.MeshBasicMaterial({
        color: 0xa78bfa,
        wireframe: true,
        transparent: true,
        opacity: 0.48,
      })
    );
    this.coreGroup.add(wireCore);

    this.coreGlow = new THREE.Mesh(
      new THREE.SphereGeometry(1.65, 32, 32),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.14,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.coreGroup.add(this.coreGlow);

    const outerGlow = new THREE.Mesh(
      new THREE.SphereGeometry(2.55, 32, 32),
      new THREE.MeshBasicMaterial({
        color: 0x6366f1,
        transparent: true,
        opacity: 0.06,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.coreGroup.add(outerGlow);

    const ringConfigs = [
      { radius: 2.15, tube: 0.032, color: 0xfbbf24, rx: 0.5, rz: 0.2 },
      { radius: 2.65, tube: 0.025, color: 0x38bdf8, rx: 1.15, rz: -0.45 },
      { radius: 3.15, tube: 0.022, color: 0x34d399, rx: -0.65, rz: 0.8 },
    ];
    ringConfigs.forEach((cfg) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 110),
        new THREE.MeshStandardMaterial({
          color: cfg.color,
          emissive: cfg.color,
          emissiveIntensity: 0.55,
          metalness: 0.8,
          roughness: 0.2,
          transparent: true,
          opacity: 0.82,
        })
      );
      ring.rotation.set(cfg.rx, 0, cfg.rz);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const bead = new THREE.Mesh(
          new THREE.SphereGeometry(0.085, 16, 16),
          new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        bead.position.set(Math.cos(a) * cfg.radius, Math.sin(a) * cfg.radius, 0);
        ring.add(bead);
      }
      this.gimbalRings.push(ring);
      this.coreGroup.add(ring);
    });

    const waveSegments = 180;
    this.wavePositions = new Float32Array((waveSegments + 1) * 3);
    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(this.wavePositions, 3));
    this.waveLine = new THREE.Line(
      waveGeo,
      new THREE.LineBasicMaterial({
        color: 0x34d399,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
      })
    );
    this.coreGroup.add(this.waveLine);
    this.group.add(this.coreGroup);

    // 4 Orbiting Subject Worlds in exact order: Chemistry, Physics, Biology, Mathematics
    this.group.add(this.orbitalTracksGroup);
    const inclinations = [0.16, -0.14, 0.22, -0.18];
    SUBJECTS.forEach((subject, idx) => {
      const track = new THREE.Mesh(
        new THREE.RingGeometry(subject.orbitRadius - 0.018, subject.orbitRadius + 0.018, 128),
        new THREE.MeshBasicMaterial({
          color: subject.accent,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.24,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      track.rotation.x = Math.PI / 2 + inclinations[idx];
      this.orbitalTracksGroup.add(track);

      const nodeGroup = new THREE.Group();
      const innerModel = this.createMiniSubjectModel(subject.id, subject.accent);
      nodeGroup.add(innerModel);

      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(0.95, 24, 24),
        new THREE.MeshBasicMaterial({
          color: subject.accent,
          transparent: true,
          opacity: 0.13,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      nodeGroup.add(halo);

      const hitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(1.15, 16, 16),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.userData = { subjectId: subject.id };
      nodeGroup.add(hitMesh);
      this.hitMeshes.push(hitMesh);

      this.orbitalTracksGroup.add(nodeGroup);
      this.planets.push({
        id: subject.id,
        group: nodeGroup,
        hitMesh,
        innerModel,
        halo,
        orbitRadius: subject.orbitRadius,
        orbitSpeed: subject.orbitSpeed,
        angle: subject.orbitAngleOffset,
        inclination: inclinations[idx],
        baseScale: 1,
      });
    });

    // ===== 2. 3D HARMONIC WAVE PENDULUM ARRAY =====
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 10.6, 16),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8, roughness: 0.2 })
    );
    beam.rotation.z = Math.PI / 2;
    beam.position.set(0, 3.3, 0);
    this.pendulumGroup.add(beam);

    const bobColors = [0xfbbf24, 0x38bdf8, 0x34d399, 0xa78bfa];
    const bobCount = 13;
    for (let i = 0; i < bobCount; i++) {
      const t = i / (bobCount - 1);
      const x = -4.6 + t * 9.2;
      const len = 3.2 + t * 2.4;
      const color = bobColors[i % bobColors.length];

      const pivot = new THREE.Group();
      pivot.position.set(x, 3.3, 0);

      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.018, len, 8),
        new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.5 })
      );
      rod.position.y = -len / 2;
      pivot.add(rod);

      const bob = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 22, 22),
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 0.9,
          roughness: 0.2,
          metalness: 0.35,
        })
      );
      bob.position.y = -len;
      pivot.add(bob);

      this.pendulumGroup.add(pivot);
      this.bobs.push({
        pivot,
        bob,
        stringLen: len,
        freq: 1.55 + (bobCount - i) * 0.14,
      });
    }
    const floorGrid = new THREE.GridHelper(13, 16, 0x1e3a5f, 0x0f172a);
    floorGrid.position.y = -3.1;
    this.pendulumGroup.add(floorGrid);
    this.pendulumGroup.visible = false;
    this.group.add(this.pendulumGroup);

    // ===== 3. KINETIC PARTICLE VORTEX =====
    const pCount = 460;
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const palette = [
      new THREE.Color(0xfbbf24),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x34d399),
      new THREE.Color(0xa78bfa),
    ];
    for (let i = 0; i < pCount; i++) {
      const r = 1.6 + Math.pow(Math.random(), 0.72) * 6.8;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 3.8 * Math.exp(-r * 0.16);
      const speed = 1.8 / Math.sqrt(r);
      this.vortexBase.push({ r, angle, y, speed });

      pPos[i * 3] = Math.cos(angle) * r;
      pPos[i * 3 + 1] = y;
      pPos[i * 3 + 2] = Math.sin(angle) * r;

      const c = palette[i % palette.length];
      pCol[i * 3] = c.r;
      pCol[i * 3 + 1] = c.g;
      pCol[i * 3 + 2] = c.b;
    }
    const vortexGeo = new THREE.BufferGeometry();
    vortexGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    vortexGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
    this.vortexPoints = new THREE.Points(
      vortexGeo,
      new THREE.PointsMaterial({
        size: 0.18,
        vertexColors: true,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.vortexGroup.add(this.vortexPoints);
    this.vortexGroup.visible = false;
    this.group.add(this.vortexGroup);

    this.update(0, 0, { mode: 'orbital', speed: 1, energy: 1.1 });
  }

  private createMiniSubjectModel(id: SubjectId, accent: string): THREE.Group {
    const g = new THREE.Group();
    const color = new THREE.Color(accent);

    if (id === 'physics') {
      g.add(
        new THREE.Mesh(
          new THREE.SphereGeometry(0.28, 24, 24),
          new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.9, roughness: 0.15, metalness: 0.4 })
        )
      );
      [0, Math.PI / 3, -Math.PI / 3].forEach((rot, i) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.62, 0.022, 12, 64),
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 })
        );
        ring.rotation.x = Math.PI / 2.2 + i * 0.4;
        ring.rotation.y = rot;
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
        e.position.set(0.62, 0, 0);
        ring.add(e);
        g.add(ring);
      });
    } else if (id === 'chemistry') {
      g.add(
        new THREE.Mesh(
          new THREE.SphereGeometry(0.28, 24, 24),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.65, roughness: 0.25, metalness: 0.5 })
        )
      );
      [
        new THREE.Vector3(1, 1, 1),
        new THREE.Vector3(1, -1, -1),
        new THREE.Vector3(-1, 1, -1),
        new THREE.Vector3(-1, -1, 1),
      ].forEach((d) => {
        d.normalize().multiplyScalar(0.62);
        const atom = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 18, 18),
          new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xfbbf24, emissiveIntensity: 0.35, roughness: 0.2 })
        );
        atom.position.copy(d);
        g.add(atom);

        const bond = new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.032, d.length(), 10),
          new THREE.MeshStandardMaterial({ color: 0xfde68a, metalness: 0.7, roughness: 0.3 })
        );
        bond.position.copy(d).multiplyScalar(0.5);
        bond.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
        g.add(bond);
      });
    } else if (id === 'mathematics') {
      g.add(
        new THREE.Mesh(
          new THREE.TorusKnotGeometry(0.36, 0.085, 72, 12, 2, 3),
          new THREE.MeshStandardMaterial({ color, emissive: 0x7c3aed, emissiveIntensity: 0.75, metalness: 0.65, roughness: 0.2 })
        )
      );
      g.add(
        new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.68, 0),
          new THREE.MeshBasicMaterial({ color: 0xc4b5fd, wireframe: true, transparent: true, opacity: 0.5 })
        )
      );
    } else {
      const count = 9;
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1);
        const y = (t - 0.5) * 1.15;
        const ang = t * Math.PI * 2.2;
        const r = 0.28;
        const p1 = new THREE.Vector3(Math.cos(ang) * r, y, Math.sin(ang) * r);
        const p2 = new THREE.Vector3(-Math.cos(ang) * r, y, -Math.sin(ang) * r);
        const s1 = new THREE.Mesh(
          new THREE.SphereGeometry(0.085, 12, 12),
          new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.7 })
        );
        s1.position.copy(p1);
        const s2 = new THREE.Mesh(
          new THREE.SphereGeometry(0.085, 12, 12),
          new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.7 })
        );
        s2.position.copy(p2);
        g.add(s1, s2);
        const rung = new THREE.Mesh(
          new THREE.CylinderGeometry(0.02, 0.02, r * 2, 8),
          new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfbbf24 : 0xf472b6 })
        );
        rung.position.set(0, y, 0);
        rung.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize());
        g.add(rung);
      }
    }
    return g;
  }

  public triggerImpulse() {
    this.impulse = 1.65;
  }

  public setHovered(id: SubjectId | null) {
    this.hoveredId = id;
  }

  public getPlanetWorldPosition(id: SubjectId): THREE.Vector3 | null {
    if (this.currentMode !== 'orbital') return null;
    const found = this.planets.find((p) => p.id === id);
    if (!found) return null;
    const out = new THREE.Vector3();
    found.group.getWorldPosition(out);
    return out;
  }

  public update(elapsed: number, rawDt: number, motion: LabConfig['motion']) {
    if (motion.mode !== this.currentMode) {
      this.currentMode = motion.mode;
      this.coreGroup.visible = motion.mode === 'orbital' || motion.mode === 'vortex';
      this.orbitalTracksGroup.visible = motion.mode === 'orbital';
      this.pendulumGroup.visible = motion.mode === 'pendulum';
      this.vortexGroup.visible = motion.mode === 'vortex';
    }

    const dt = rawDt * motion.speed;
    this.motionClock += dt;
    this.impulse = Math.max(0, this.impulse - rawDt * 1.45);
    const burst = 1 + this.impulse;
    const energy = motion.energy;

    // Core + gyroscopes update
    this.coreIco.rotation.y = this.motionClock * 0.48;
    this.coreIco.rotation.x = Math.sin(this.motionClock * 0.35) * 0.35;
    const pulse = 1 + Math.sin(elapsed * 2.4) * 0.06 * energy + this.impulse * 0.25;
    this.coreGlow.scale.setScalar(pulse);
    this.coreGroup.scale.setScalar(motion.mode === 'vortex' ? 0.78 + this.impulse * 0.14 : 1 + this.impulse * 0.08);

    this.gimbalRings[0].rotation.z += dt * 0.62 * energy * burst;
    this.gimbalRings[0].rotation.x = 0.5 + Math.sin(this.motionClock * 0.45) * 0.28;
    this.gimbalRings[1].rotation.y += dt * 0.46 * energy * burst;
    this.gimbalRings[1].rotation.z -= dt * 0.32 * burst;
    this.gimbalRings[2].rotation.x -= dt * 0.39 * energy * burst;
    this.gimbalRings[2].rotation.y += dt * 0.25 * burst;

    // Standing harmonic wave halo
    const waveSegments = this.wavePositions.length / 3 - 1;
    const baseR = 3.95 + this.impulse * 0.65;
    for (let i = 0; i <= waveSegments; i++) {
      const a = (i / waveSegments) * Math.PI * 2;
      const amp = Math.sin(a * 6 + this.motionClock * 2.6) * 0.32 * energy * Math.cos(this.motionClock * 0.85 + a * 2);
      const r = baseR + Math.sin(a * 4 - this.motionClock * 1.6) * 0.14 * energy;
      this.wavePositions[i * 3] = Math.cos(a) * r;
      this.wavePositions[i * 3 + 1] = amp;
      this.wavePositions[i * 3 + 2] = Math.sin(a) * r;
    }
    this.waveLine.geometry.attributes.position.needsUpdate = true;

    // Mode 1: Orbiting subject planets
    if (this.currentMode === 'orbital') {
      this.planets.forEach((p) => {
        const isHovered = p.id === this.hoveredId;
        p.angle += dt * p.orbitSpeed * burst * (isHovered ? 0.15 : 1);
        const r = p.orbitRadius + this.impulse * 0.45;
        const x = Math.cos(p.angle) * r;
        const z = Math.sin(p.angle) * r;
        const y = Math.sin(p.angle) * Math.sin(p.inclination) * r * -1;
        p.group.position.set(x, y, z);

        p.innerModel.rotation.y += dt * (isHovered ? 1.8 : 0.8);
        p.innerModel.rotation.x += dt * 0.25;

        const targetScale = isHovered ? 1.28 : 1.0;
        p.baseScale += (targetScale - p.baseScale) * Math.min(1, rawDt * 8);
        p.group.scale.setScalar(p.baseScale);

        const haloMat = p.halo.material as THREE.MeshBasicMaterial;
        haloMat.opacity = isHovered ? 0.36 : 0.12 + Math.sin(elapsed * 2 + p.angle) * 0.03;
      });
    }

    // Mode 2: 3D Harmonic Wave Pendulum
    if (this.currentMode === 'pendulum') {
      const maxSwing = Math.min(0.95, 0.46 * energy + this.impulse * 0.28);
      this.bobs.forEach((b) => {
        b.pivot.rotation.x = Math.sin(this.motionClock * b.freq) * maxSwing;
      });
    }

    // Mode 3: Kinetic Particle Vortex
    if (this.currentMode === 'vortex') {
      const pos = this.vortexPoints.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < this.vortexBase.length; i++) {
        const b = this.vortexBase[i];
        const a = b.angle + this.motionClock * b.speed * energy;
        const r = b.r + Math.sin(this.motionClock * 1.8 + i * 0.05) * 0.22 * energy + this.impulse * 1.1;
        const y = b.y + Math.sin(a * 2 + this.motionClock * 1.4) * 0.42 * energy;
        pos.setXYZ(i, Math.cos(a) * r, y, Math.sin(a) * r);
      }
      pos.needsUpdate = true;
    }
  }

  public dispose() {
    this.group.traverse((obj) => {
      if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
      const mat = (obj as THREE.Mesh).material;
      if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
      else if (mat) mat.dispose();
    });
  }
}
