import * as THREE from 'three';
import { LabConfig, MathSurfaceId } from './types';

export const SURFACE_INFO: Record<MathSurfaceId, { label: string; eq: string; note: string }> = {
  saddle: {
    label: 'Saddle',
    eq: 'z = (x² − y²) / 3',
    note: 'Critical point at (0,0) with opposing principal curvatures.',
  },
  sinc: {
    label: 'Wave Sinc',
    eq: 'z = A · sin(f·r) / (r + 0.6)',
    note: '3D damped harmonic ripple illustrating radial calculus & interference.',
  },
  torusknot: {
    label: 'Torus Knot',
    eq: 'T(p=3, q=2)',
    note: 'Closed parametric curve winding 3 times around the longitude & 2 around the meridian.',
  },
  gaussian: {
    label: 'Gaussian Bell',
    eq: 'z = A · exp(−r² / 4)',
    note: 'Normal probability density surface fundamental to statistics & Bayes.',
  },
};

export class MathLab {
  public readonly group = new THREE.Group();
  private readonly axesGroup = new THREE.Group();
  private readonly surfaceGeo: THREE.PlaneGeometry;
  private readonly surfaceMat: THREE.MeshStandardMaterial;
  private readonly surfaceMesh: THREE.Mesh;
  private readonly knotMesh: THREE.Mesh;
  private readonly segs = 76;

  constructor() {
    this.surfaceGeo = new THREE.PlaneGeometry(7.2, 7.2, this.segs, this.segs);
    this.surfaceGeo.rotateX(-Math.PI / 2);

    const colors = new Float32Array(this.surfaceGeo.attributes.position.count * 3);
    this.surfaceGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    this.surfaceMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.28,
      metalness: 0.35,
      side: THREE.DoubleSide,
      wireframe: false,
    });
    this.surfaceMesh = new THREE.Mesh(this.surfaceGeo, this.surfaceMat);
    this.group.add(this.surfaceMesh);

    this.knotMesh = new THREE.Mesh(
      new THREE.TorusKnotGeometry(2.1, 0.42, 180, 28, 3, 2),
      new THREE.MeshStandardMaterial({
        color: 0xa78bfa,
        emissive: 0x6d28d9,
        emissiveIntensity: 0.5,
        metalness: 0.7,
        roughness: 0.22,
      })
    );
    this.knotMesh.visible = false;
    this.group.add(this.knotMesh);

    // 3D Coordinate Axes
    const axisSpecs = [
      { dir: new THREE.Vector3(1, 0, 0), color: 0xf43f5e },
      { dir: new THREE.Vector3(0, 1, 0), color: 0x34d399 },
      { dir: new THREE.Vector3(0, 0, 1), color: 0x38bdf8 },
    ];
    axisSpecs.forEach((a) => {
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.02, 7.8, 8),
        new THREE.MeshBasicMaterial({ color: a.color, transparent: true, opacity: 0.5 })
      );
      rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), a.dir);
      this.axesGroup.add(rod);
    });
    const grid = new THREE.GridHelper(8, 12, 0x312e81, 0x1e1b4b);
    grid.position.y = -2.2;
    this.axesGroup.add(grid);
    this.group.add(this.axesGroup);
  }

  public update(elapsed: number, dt: number, config: LabConfig['mathematics']) {
    this.axesGroup.visible = config.showAxes;
    const isKnot = config.surface === 'torusknot';
    this.surfaceMesh.visible = !isKnot;
    this.knotMesh.visible = isKnot;

    if (isKnot) {
      const mat = this.knotMesh.material as THREE.MeshStandardMaterial;
      mat.wireframe = config.wireframe;
      this.knotMesh.scale.setScalar(0.7 + config.amplitude * 0.28);
      this.knotMesh.rotation.y += dt * 0.45 * config.frequency;
      this.knotMesh.rotation.x += dt * 0.22;
      return;
    }

    this.surfaceMat.wireframe = config.wireframe;
    const pos = this.surfaceGeo.attributes.position as THREE.BufferAttribute;
    const col = this.surfaceGeo.attributes.color as THREE.BufferAttribute;
    const cLow = new THREE.Color(0x312e81);
    const cMid = new THREE.Color(0xa78bfa);
    const cHigh = new THREE.Color(0x38bdf8);
    const tmp = new THREE.Color();

    const amp = config.amplitude;
    const freq = config.frequency;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      let y = 0;

      if (config.surface === 'saddle') {
        y = ((x * x - z * z) / 8.0) * amp * Math.cos(elapsed * 0.35 * freq * 0.4);
      } else if (config.surface === 'sinc') {
        const r = Math.sqrt(x * x + z * z);
        y = (Math.sin(r * freq * 1.15 - elapsed * 2.0) / (r * 0.35 + 0.7)) * amp * 1.65;
      } else {
        const r2 = x * x + z * z;
        const breathe = 1 + Math.sin(elapsed * 1.5) * 0.1;
        y = Math.exp(-r2 / (2.6 * freq)) * amp * 2.35 * breathe - 0.85;
      }

      pos.setY(i, y);
      const t = THREE.MathUtils.clamp((y + 1.8) / 3.8, 0, 1);
      if (t < 0.5) tmp.copy(cLow).lerp(cMid, t * 2);
      else tmp.copy(cMid).lerp(cHigh, (t - 0.5) * 2);
      col.setXYZ(i, tmp.r, tmp.g, tmp.b);
    }

    pos.needsUpdate = true;
    col.needsUpdate = true;
    this.surfaceGeo.computeVertexNormals();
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
