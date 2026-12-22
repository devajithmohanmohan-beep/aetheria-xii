import * as THREE from 'three';
import { LabConfig, MoleculeId } from './types';

interface AtomDef {
  el: 'C' | 'H' | 'O' | 'N' | 'S' | 'F';
  pos: [number, number, number];
}

interface MoleculeDef {
  name: string;
  geometryLabel: string;
  bondAngle: string;
  hybridization: string;
  atoms: AtomDef[];
  bonds: [number, number, number?][]; // [a, b, order]
  lonePairs?: [number, number, number][];
  aromaticRing?: boolean;
}

const ELEMENT_STYLE: Record<AtomDef['el'], { color: number; radius: number; emissive: number }> = {
  C: { color: 0x334155, radius: 0.42, emissive: 0x0f172a },
  H: { color: 0xf1f5f9, radius: 0.25, emissive: 0x475569 },
  O: { color: 0xf43f5e, radius: 0.4, emissive: 0x881337 },
  N: { color: 0x38bdf8, radius: 0.4, emissive: 0x075985 },
  S: { color: 0xfbbf24, radius: 0.5, emissive: 0x92400e },
  F: { color: 0x34d399, radius: 0.34, emissive: 0x065f46 },
};

export const MOLECULE_INFO: Record<MoleculeId, { name: string; geometry: string; angle: string; hyb: string }> = {
  CH4: { name: 'Methane (CH₄)', geometry: 'Tetrahedral', angle: '109.5°', hyb: 'sp³' },
  H2O: { name: 'Water (H₂O)', geometry: 'Bent / V-Shape', angle: '104.5°', hyb: 'sp³' },
  NH3: { name: 'Ammonia (NH₃)', geometry: 'Trigonal Pyramidal', angle: '107.0°', hyb: 'sp³' },
  SF6: { name: 'Sulfur Hexafluoride (SF₆)', geometry: 'Octahedral', angle: '90°', hyb: 'sp³d²' },
  C6H6: { name: 'Benzene (C₆H₆)', geometry: 'Planar Aromatic Ring', angle: '120°', hyb: 'sp²' },
  CO2: { name: 'Carbon Dioxide (CO₂)', geometry: 'Linear', angle: '180°', hyb: 'sp' },
};

const MOLECULES: Record<MoleculeId, MoleculeDef> = {
  CH4: {
    name: 'Methane',
    geometryLabel: 'Tetrahedral',
    bondAngle: '109.5°',
    hybridization: 'sp³',
    atoms: [
      { el: 'C', pos: [0, 0, 0] },
      { el: 'H', pos: [1.3, 1.3, 1.3] },
      { el: 'H', pos: [1.3, -1.3, -1.3] },
      { el: 'H', pos: [-1.3, 1.3, -1.3] },
      { el: 'H', pos: [-1.3, -1.3, 1.3] },
    ],
    bonds: [[0, 1], [0, 2], [0, 3], [0, 4]],
  },
  H2O: {
    name: 'Water',
    geometryLabel: 'Bent',
    bondAngle: '104.5°',
    hybridization: 'sp³',
    atoms: [
      { el: 'O', pos: [0, 0.35, 0] },
      { el: 'H', pos: [1.55, -0.82, 0] },
      { el: 'H', pos: [-1.55, -0.82, 0] },
    ],
    bonds: [[0, 1], [0, 2]],
    lonePairs: [[0, 1.45, 0.95], [0, 1.45, -0.95]],
  },
  NH3: {
    name: 'Ammonia',
    geometryLabel: 'Trigonal Pyramidal',
    bondAngle: '107°',
    hybridization: 'sp³',
    atoms: [
      { el: 'N', pos: [0, 0.5, 0] },
      { el: 'H', pos: [1.55, -0.58, 0] },
      { el: 'H', pos: [-0.775, -0.58, 1.34] },
      { el: 'H', pos: [-0.775, -0.58, -1.34] },
    ],
    bonds: [[0, 1], [0, 2], [0, 3]],
    lonePairs: [[0, 1.78, 0]],
  },
  SF6: {
    name: 'Sulfur Hexafluoride',
    geometryLabel: 'Octahedral',
    bondAngle: '90°',
    hybridization: 'sp³d²',
    atoms: [
      { el: 'S', pos: [0, 0, 0] },
      { el: 'F', pos: [2.25, 0, 0] },
      { el: 'F', pos: [-2.25, 0, 0] },
      { el: 'F', pos: [0, 2.25, 0] },
      { el: 'F', pos: [0, -2.25, 0] },
      { el: 'F', pos: [0, 0, 2.25] },
      { el: 'F', pos: [0, 0, -2.25] },
    ],
    bonds: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6]],
  },
  C6H6: {
    name: 'Benzene',
    geometryLabel: 'Planar Hexagonal',
    bondAngle: '120°',
    hybridization: 'sp²',
    atoms: [
      ...Array.from({ length: 6 }, (_, i): AtomDef => {
        const a = (i / 6) * Math.PI * 2;
        return { el: 'C', pos: [Math.cos(a) * 1.65, 0, Math.sin(a) * 1.65] };
      }),
      ...Array.from({ length: 6 }, (_, i): AtomDef => {
        const a = (i / 6) * Math.PI * 2;
        return { el: 'H', pos: [Math.cos(a) * 2.85, 0, Math.sin(a) * 2.85] };
      }),
    ],
    bonds: [
      [0, 1, 2], [1, 2, 1], [2, 3, 2], [3, 4, 1], [4, 5, 2], [5, 0, 1],
      [0, 6, 1], [1, 7, 1], [2, 8, 1], [3, 9, 1], [4, 10, 1], [5, 11, 1],
    ],
    aromaticRing: true,
  },
  CO2: {
    name: 'Carbon Dioxide',
    geometryLabel: 'Linear',
    bondAngle: '180°',
    hybridization: 'sp',
    atoms: [
      { el: 'C', pos: [0, 0, 0] },
      { el: 'O', pos: [2.2, 0, 0] },
      { el: 'O', pos: [-2.2, 0, 0] },
    ],
    bonds: [[0, 1, 2], [0, 2, 2]],
  },
};

export class ChemistryLab {
  public readonly group = new THREE.Group();
  private readonly holder = new THREE.Group();
  private readonly cloudGroup = new THREE.Group();
  private currentMolecule: MoleculeId | null = null;
  private currentBondScale = 1;

  constructor() {
    this.group.add(this.holder);
    // Ambient orbital shell around molecule
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.65, 0.015, 12, 120),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.2 })
    );
    ring.rotation.x = Math.PI / 2;
    this.group.add(ring);

    this.buildMolecule('SF6', 1.0, true);
  }

  private buildMolecule(id: MoleculeId, bondScale: number, showClouds: boolean) {
    // Clear existing
    this.holder.clear();
    this.cloudGroup.clear();
    this.currentMolecule = id;
    this.currentBondScale = bondScale;

    const def = MOLECULES[id];

    def.atoms.forEach((a) => {
      const style = ELEMENT_STYLE[a.el];
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(style.radius, 32, 32),
        new THREE.MeshStandardMaterial({
          color: style.color,
          emissive: style.emissive,
          emissiveIntensity: 0.45,
          roughness: 0.22,
          metalness: 0.32,
        })
      );
      mesh.position.set(a.pos[0] * bondScale, a.pos[1] * bondScale, a.pos[2] * bondScale);
      this.holder.add(mesh);
    });

    def.bonds.forEach(([ia, ib, order = 1]) => {
      const a = new THREE.Vector3(...def.atoms[ia].pos).multiplyScalar(bondScale);
      const b = new THREE.Vector3(...def.atoms[ib].pos).multiplyScalar(bondScale);
      const dir = b.clone().sub(a);
      const len = dir.length();
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const unit = dir.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), unit);

      const offsets = order === 2 ? [-0.11, 0.11] : [0];
      const perp = Math.abs(unit.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
      const side = new THREE.Vector3().crossVectors(unit, perp).normalize();

      offsets.forEach((off) => {
        const bond = new THREE.Mesh(
          new THREE.CylinderGeometry(0.068, 0.068, len, 14),
          new THREE.MeshStandardMaterial({
            color: 0xe2e8f0,
            metalness: 0.65,
            roughness: 0.28,
          })
        );
        bond.position.copy(mid).addScaledVector(side, off);
        bond.quaternion.copy(quat);
        this.holder.add(bond);
      });
    });

    // Electron density clouds / lone pairs
    if (def.aromaticRing) {
      [-0.58, 0.58].forEach((y) => {
        const piRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.65 * bondScale, 0.22, 24, 96),
          new THREE.MeshBasicMaterial({
            color: 0xfbbf24,
            transparent: true,
            opacity: 0.22,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        piRing.rotation.x = Math.PI / 2;
        piRing.position.y = y;
        this.cloudGroup.add(piRing);
      });
    }

    if (def.lonePairs) {
      def.lonePairs.forEach((lp) => {
        const lobe = new THREE.Mesh(
          new THREE.SphereGeometry(0.65, 24, 24),
          new THREE.MeshBasicMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: 0.18,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        lobe.position.set(lp[0] * bondScale, lp[1] * bondScale, lp[2] * bondScale);
        this.cloudGroup.add(lobe);
      });
    }

    // Subtle translucent valence halo
    const aura = new THREE.Mesh(
      new THREE.SphereGeometry(2.65 * Math.min(1.2, bondScale), 28, 28),
      new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.055,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.cloudGroup.add(aura);
    this.cloudGroup.visible = showClouds;
    this.holder.add(this.cloudGroup);
  }

  public update(elapsed: number, dt: number, config: LabConfig['chemistry']) {
    if (config.molecule !== this.currentMolecule || Math.abs(config.bondScale - this.currentBondScale) > 0.01) {
      this.buildMolecule(config.molecule, config.bondScale, config.showClouds);
    }
    this.cloudGroup.visible = config.showClouds;
    this.holder.rotation.y += dt * config.rotateSpeed * 0.85;
    this.holder.rotation.x = Math.sin(elapsed * 0.4) * 0.22;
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
