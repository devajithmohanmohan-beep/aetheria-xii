import * as THREE from 'three';
import { LabConfig, PhysicsMode } from './types';

interface BohrElectron {
  mesh: THREE.Mesh;
  radius: number;
  speed: number;
  angle: number;
  tiltX: number;
  tiltZ: number;
}

export class PhysicsLab {
  public readonly group = new THREE.Group();

  private readonly emGroup = new THREE.Group();
  private readonly lorentzGroup = new THREE.Group();
  private readonly bohrGroup = new THREE.Group();
  private currentMode: PhysicsMode = 'emwave';

  // EM Wave objects
  private readonly waveCount = 46;
  private readonly eBars: THREE.Mesh[] = [];
  private readonly bBars: THREE.Mesh[] = [];
  private readonly eLinePositions: Float32Array;
  private readonly bLinePositions: Float32Array;
  private readonly eLine: THREE.Line;
  private readonly bLine: THREE.Line;

  // Lorentz helix objects
  private readonly helixMax = 240;
  private readonly helixPositions: Float32Array;
  private readonly helixLine: THREE.Line;
  private readonly particle: THREE.Mesh;
  private readonly particleGlow: THREE.Mesh;
  private particlePhase = 0;

  // Bohr atom objects
  private readonly bohrElectrons: BohrElectron[] = [];
  private readonly photon: THREE.Mesh;
  private photonProgress = 0;

  constructor() {
    // ===== MODE A: 3D Electromagnetic Wave (E ⊥ B ⊥ k) =====
    const axisLen = 11.5;
    const propAxis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, axisLen, 10),
      new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.45 })
    );
    propAxis.rotation.z = Math.PI / 2;
    this.emGroup.add(propAxis);

    const arrowHead = new THREE.Mesh(
      new THREE.ConeGeometry(0.14, 0.42, 16),
      new THREE.MeshBasicMaterial({ color: 0xe2e8f0 })
    );
    arrowHead.rotation.z = -Math.PI / 2;
    arrowHead.position.x = axisLen / 2 + 0.15;
    this.emGroup.add(arrowHead);

    const barGeo = new THREE.CylinderGeometry(0.032, 0.032, 1, 8);
    barGeo.translate(0, 0.5, 0);

    for (let i = 0; i < this.waveCount; i++) {
      const x = -5.2 + (i / (this.waveCount - 1)) * 10.4;
      const eBar = new THREE.Mesh(
        barGeo,
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.75,
          transparent: true,
          opacity: 0.9,
        })
      );
      eBar.position.set(x, 0, 0);
      this.eBars.push(eBar);
      this.emGroup.add(eBar);

      const bBar = new THREE.Mesh(
        barGeo,
        new THREE.MeshStandardMaterial({
          color: 0xa78bfa,
          emissive: 0x6d28d9,
          emissiveIntensity: 0.75,
          transparent: true,
          opacity: 0.9,
        })
      );
      bBar.position.set(x, 0, 0);
      bBar.rotation.x = Math.PI / 2;
      this.bBars.push(bBar);
      this.emGroup.add(bBar);
    }

    this.eLinePositions = new Float32Array(this.waveCount * 3);
    const eGeo = new THREE.BufferGeometry();
    eGeo.setAttribute('position', new THREE.BufferAttribute(this.eLinePositions, 3));
    this.eLine = new THREE.Line(
      eGeo,
      new THREE.LineBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.95 })
    );
    this.emGroup.add(this.eLine);

    this.bLinePositions = new Float32Array(this.waveCount * 3);
    const bGeo = new THREE.BufferGeometry();
    bGeo.setAttribute('position', new THREE.BufferAttribute(this.bLinePositions, 3));
    this.bLine = new THREE.Line(
      bGeo,
      new THREE.LineBasicMaterial({ color: 0xc4b5fd, transparent: true, opacity: 0.95 })
    );
    this.emGroup.add(this.bLine);

    // Subtle reference planes
    const grid = new THREE.GridHelper(12, 16, 0x1e3a5f, 0x0f172a);
    grid.position.y = -2.4;
    this.emGroup.add(grid);
    this.group.add(this.emGroup);

    // ===== MODE B: Charged Particle in Magnetic Field (Helix) =====
    // Uniform B-field rods pointing along +X
    for (let iy = -1; iy <= 1; iy++) {
      for (let iz = -1; iz <= 1; iz++) {
        const rod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.016, 0.016, 11.2, 8),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16 })
        );
        rod.rotation.z = Math.PI / 2;
        rod.position.set(0, iy * 2.0, iz * 2.0);
        this.lorentzGroup.add(rod);

        const tip = new THREE.Mesh(
          new THREE.ConeGeometry(0.08, 0.24, 10),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 })
        );
        tip.rotation.z = -Math.PI / 2;
        tip.position.set(5.6, iy * 2.0, iz * 2.0);
        this.lorentzGroup.add(tip);
      }
    }

    this.helixPositions = new Float32Array(this.helixMax * 3);
    const helixGeo = new THREE.BufferGeometry();
    helixGeo.setAttribute('position', new THREE.BufferAttribute(this.helixPositions, 3));
    this.helixLine = new THREE.Line(
      helixGeo,
      new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.95 })
    );
    this.lorentzGroup.add(this.helixLine);

    this.particle = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 24, 24),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.5,
      })
    );
    this.particleGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 20, 20),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.particle.add(this.particleGlow);
    this.lorentzGroup.add(this.particle);
    this.group.add(this.lorentzGroup);

    // ===== MODE C: Quantized Bohr Atom (n = 1..4) =====
    const nucleus = new THREE.Group();
    const nucleons = [
      { pos: [0.16, 0.12, 0], c: 0xf43f5e },
      { pos: [-0.15, -0.1, 0.12], c: 0x38bdf8 },
      { pos: [0.02, -0.16, -0.12], c: 0xf43f5e },
      { pos: [-0.12, 0.15, -0.1], c: 0x38bdf8 },
      { pos: [0.1, 0.0, 0.16], c: 0x94a3b8 },
      { pos: [-0.04, 0.04, -0.18], c: 0x94a3b8 },
    ];
    nucleons.forEach((n) => {
      const sp = new THREE.Mesh(
        new THREE.SphereGeometry(0.21, 18, 18),
        new THREE.MeshStandardMaterial({
          color: n.c,
          emissive: n.c,
          emissiveIntensity: 0.55,
          roughness: 0.25,
        })
      );
      sp.position.set(n.pos[0], n.pos[1], n.pos[2]);
      nucleus.add(sp);
    });
    nucleus.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(0.65, 24, 24),
        new THREE.MeshBasicMaterial({
          color: 0xf43f5e,
          transparent: true,
          opacity: 0.14,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
    );
    this.bohrGroup.add(nucleus);

    const shells = [
      { r: 1.35, color: 0x38bdf8, speed: 2.2, count: 2, tiltX: 0.15, tiltZ: 0.1 },
      { r: 2.15, color: 0x818cf8, speed: 1.5, count: 2, tiltX: -0.35, tiltZ: 0.45 },
      { r: 2.95, color: 0xa78bfa, speed: 1.0, count: 3, tiltX: 0.55, tiltZ: -0.3 },
      { r: 3.75, color: 0x34d399, speed: 0.72, count: 2, tiltX: -0.25, tiltZ: -0.55 },
    ];
    shells.forEach((s) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(s.r, 0.018, 12, 110),
        new THREE.MeshBasicMaterial({ color: s.color, transparent: true, opacity: 0.45 })
      );
      ring.rotation.set(Math.PI / 2 + s.tiltX, 0, s.tiltZ);
      this.bohrGroup.add(ring);

      for (let i = 0; i < s.count; i++) {
        const eMesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.11, 16, 16),
          new THREE.MeshStandardMaterial({
            color: 0xffffff,
            emissive: s.color,
            emissiveIntensity: 1.4,
          })
        );
        this.bohrGroup.add(eMesh);
        this.bohrElectrons.push({
          mesh: eMesh,
          radius: s.r,
          speed: s.speed,
          angle: (i / s.count) * Math.PI * 2,
          tiltX: s.tiltX,
          tiltZ: s.tiltZ,
        });
      }
    });

    // Emitted photon pulse travelling radially outward
    this.photon = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 16, 16),
      new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.95,
      })
    );
    this.bohrGroup.add(this.photon);
    this.group.add(this.bohrGroup);

    this.setMode('emwave');
  }

  private setMode(mode: PhysicsMode) {
    this.currentMode = mode;
    this.emGroup.visible = mode === 'emwave';
    this.lorentzGroup.visible = mode === 'lorentz';
    this.bohrGroup.visible = mode === 'bohr';
  }

  public update(elapsed: number, dt: number, config: LabConfig['physics']) {
    if (config.mode !== this.currentMode) {
      this.setMode(config.mode);
    }

    if (config.mode === 'emwave') {
      const freq = config.frequency;
      const amp = config.amplitude;
      const phase = elapsed * 2.8 * config.speed;

      for (let i = 0; i < this.waveCount; i++) {
        const x = -5.2 + (i / (this.waveCount - 1)) * 10.4;
        const val = Math.sin(x * freq - phase) * amp;

        const eBar = this.eBars[i];
        eBar.scale.y = Math.abs(val) < 0.01 ? 0.01 : Math.abs(val);
        eBar.rotation.z = val >= 0 ? 0 : Math.PI;

        const bBar = this.bBars[i];
        bBar.scale.y = Math.abs(val) < 0.01 ? 0.01 : Math.abs(val);
        bBar.rotation.x = val >= 0 ? Math.PI / 2 : -Math.PI / 2;

        this.eLinePositions[i * 3] = x;
        this.eLinePositions[i * 3 + 1] = val;
        this.eLinePositions[i * 3 + 2] = 0;

        this.bLinePositions[i * 3] = x;
        this.bLinePositions[i * 3 + 1] = 0;
        this.bLinePositions[i * 3 + 2] = val;
      }
      this.eLine.geometry.attributes.position.needsUpdate = true;
      this.bLine.geometry.attributes.position.needsUpdate = true;
    } else if (config.mode === 'lorentz') {
      const rad = THREE.MathUtils.degToRad(config.pitchAngle);
      const r = Math.min(2.6, Math.max(0.35, (2.2 * Math.sin(rad)) / config.magneticField));
      const turns = 3.2 * config.magneticField;

      for (let i = 0; i < this.helixMax; i++) {
        const t = i / (this.helixMax - 1);
        const x = -5.0 + t * 10.0;
        const ang = t * Math.PI * 2 * turns - elapsed * 0.8 * config.speed;
        this.helixPositions[i * 3] = x;
        this.helixPositions[i * 3 + 1] = Math.cos(ang) * r;
        this.helixPositions[i * 3 + 2] = Math.sin(ang) * r;
      }
      this.helixLine.geometry.attributes.position.needsUpdate = true;

      this.particlePhase = (this.particlePhase + dt * 0.24 * config.speed) % 1;
      const px = -5.0 + this.particlePhase * 10.0;
      const pAng = this.particlePhase * Math.PI * 2 * turns - elapsed * 0.8 * config.speed;
      this.particle.position.set(px, Math.cos(pAng) * r, Math.sin(pAng) * r);
    } else {
      // Bohr atom mode
      const q = new THREE.Quaternion();
      const euler = new THREE.Euler();
      this.bohrElectrons.forEach((e) => {
        e.angle += dt * e.speed * config.speed;
        const pos = new THREE.Vector3(Math.cos(e.angle) * e.radius, 0, Math.sin(e.angle) * e.radius);
        euler.set(e.tiltX, 0, e.tiltZ);
        q.setFromEuler(euler);
        pos.applyQuaternion(q);
        e.mesh.position.copy(pos);
      });

      this.photonProgress = (this.photonProgress + dt * 0.55 * config.speed) % 1;
      const dist = 1.35 + this.photonProgress * 3.8;
      this.photon.position.set(dist, Math.sin(this.photonProgress * Math.PI * 10) * 0.16, 0);
      (this.photon.material as THREE.MeshBasicMaterial).opacity = 1 - this.photonProgress * 0.85;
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
