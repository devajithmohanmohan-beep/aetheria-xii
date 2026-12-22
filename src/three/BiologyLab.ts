import * as THREE from 'three';
import { LabConfig } from './types';

interface BasePairNode {
  index: number;
  kind: 'AT' | 'GC';
  leftSugar: THREE.Mesh;
  rightSugar: THREE.Mesh;
  leftBar: THREE.Mesh;
  rightBar: THREE.Mesh;
  hBondDots: THREE.Mesh[];
}

export class BiologyLab {
  public readonly group = new THREE.Group();
  private readonly helixGroup = new THREE.Group();
  private readonly pairs: BasePairNode[] = [];
  private readonly pairCount = 24;
  private readonly ambientSpores: THREE.Points;

  constructor() {
    this.group.add(this.helixGroup);

    const sequence: ('AT' | 'GC')[] = [
      'AT', 'GC', 'GC', 'AT', 'GC', 'AT', 'AT', 'GC',
      'GC', 'AT', 'GC', 'GC', 'AT', 'AT', 'GC', 'AT',
      'GC', 'AT', 'GC', 'GC', 'AT', 'GC', 'AT', 'GC',
    ];

    for (let i = 0; i < this.pairCount; i++) {
      const kind = sequence[i % sequence.length];
      const leftColor = kind === 'AT' ? 0x34d399 : 0x38bdf8;
      const rightColor = kind === 'AT' ? 0xfbbf24 : 0xf472b6;

      const leftSugar = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 20, 20),
        new THREE.MeshStandardMaterial({
          color: 0x10b981,
          emissive: 0x047857,
          emissiveIntensity: 0.55,
          roughness: 0.25,
          metalness: 0.35,
        })
      );
      const rightSugar = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 20, 20),
        new THREE.MeshStandardMaterial({
          color: 0x06b6d4,
          emissive: 0x0e7490,
          emissiveIntensity: 0.55,
          roughness: 0.25,
          metalness: 0.35,
        })
      );

      const leftBar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.068, 1.0, 12),
        new THREE.MeshStandardMaterial({
          color: leftColor,
          emissive: leftColor,
          emissiveIntensity: 0.45,
          roughness: 0.3,
        })
      );
      const rightBar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.068, 1.0, 12),
        new THREE.MeshStandardMaterial({
          color: rightColor,
          emissive: rightColor,
          emissiveIntensity: 0.45,
          roughness: 0.3,
        })
      );

      // Hydrogen bond dots (2 for A-T, 3 for G-C!)
      const hBondCount = kind === 'AT' ? 2 : 3;
      const hBondDots: THREE.Mesh[] = [];
      for (let h = 0; h < hBondCount; h++) {
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.048, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })
        );
        hBondDots.push(dot);
        this.helixGroup.add(dot);
      }

      this.helixGroup.add(leftSugar, rightSugar, leftBar, rightBar);
      this.pairs.push({ index: i, kind, leftSugar, rightSugar, leftBar, rightBar, hBondDots });
    }

    // Floating cellular bio-spores
    const sporeCount = 120;
    const positions = new Float32Array(sporeCount * 3);
    for (let i = 0; i < sporeCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 11;
    }
    const sporeGeo = new THREE.BufferGeometry();
    sporeGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.ambientSpores = new THREE.Points(
      sporeGeo,
      new THREE.PointsMaterial({
        color: 0x34d399,
        size: 0.075,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.group.add(this.ambientSpores);
  }

  public update(elapsed: number, dt: number, config: LabConfig['biology']) {
    const height = 8.4;
    const baseRadius = 1.45;
    const twistTotal = Math.PI * 3.1 * config.twistRate;
    const up = new THREE.Vector3(0, 1, 0);

    this.helixGroup.rotation.y += dt * 0.36;
    this.ambientSpores.rotation.y -= dt * 0.06;

    this.pairs.forEach((p) => {
      const t = p.index / (this.pairCount - 1);
      const y = (t - 0.5) * height;
      const ang = t * twistTotal;

      // Replication fork unwinds from bottom (t=0) smoothly upward
      const forkZone = Math.max(0, config.unwind - t * 0.75);
      const separation = Math.max(0, forkZone) * 3.1;
      const r = baseRadius + separation * 0.55;

      const x1 = Math.cos(ang) * r;
      const z1 = Math.sin(ang) * r;
      const x2 = Math.cos(ang + Math.PI) * r;
      const z2 = Math.sin(ang + Math.PI) * r;

      const p1 = new THREE.Vector3(x1, y, z1);
      const p2 = new THREE.Vector3(x2, y, z2);
      const dir = p2.clone().sub(p1).normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(up, dir);

      p.leftSugar.position.copy(p1);
      p.rightSugar.position.copy(p2);

      // Bars extend toward each other and split open during unwinding
      const barLen = 1.15;
      p.leftBar.scale.y = barLen;
      p.leftBar.position.copy(p1).addScaledVector(dir, barLen * 0.5 + 0.14);
      p.leftBar.quaternion.copy(quat);

      p.rightBar.scale.y = barLen;
      p.rightBar.position.copy(p2).addScaledVector(dir, -(barLen * 0.5 + 0.14));
      p.rightBar.quaternion.copy(quat);

      // Highlight filter (All vs A–T vs G–C)
      const isActive = config.baseFilter === 'all' || config.baseFilter === p.kind;
      const glowPulse = (0.35 + 0.3 * Math.sin(elapsed * 2.5 + t * 5)) * config.pulse;
      const barOpacity = isActive ? 1.0 : 0.18;

      const lMat = p.leftBar.material as THREE.MeshStandardMaterial;
      const rMat = p.rightBar.material as THREE.MeshStandardMaterial;
      lMat.transparent = barOpacity < 1;
      rMat.transparent = barOpacity < 1;
      lMat.opacity = barOpacity;
      rMat.opacity = barOpacity;
      lMat.emissiveIntensity = isActive ? glowPulse : 0.05;
      rMat.emissiveIntensity = isActive ? glowPulse : 0.05;

      // H-bond dots visible only when strands are paired
      const mid = p1.clone().add(p2).multiplyScalar(0.5);
      const showBonds = separation < 0.35 && isActive;
      p.hBondDots.forEach((dot, idx) => {
        dot.visible = showBonds;
        const spread = p.hBondDots.length === 2 ? (idx === 0 ? -0.11 : 0.11) : (idx - 1) * 0.14;
        dot.position.copy(mid).addScaledVector(up, spread);
      });
    });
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
