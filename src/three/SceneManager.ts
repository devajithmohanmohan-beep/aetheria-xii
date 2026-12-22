import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { SubjectId } from '../data/syllabus';
import { ActiveView, HoverInfo, LabConfig } from './types';
import { HeroUniverse } from './HeroUniverse';
import { PhysicsLab } from './PhysicsLab';
import { ChemistryLab } from './ChemistryLab';
import { MathLab } from './MathLab';
import { BiologyLab } from './BiologyLab';

interface SceneCallbacks {
  onSelectSubject: (id: SubjectId) => void;
  onHoverSubject: (info: HoverInfo | null) => void;
}

const CAMERA_PRESETS: Record<ActiveView, { pos: THREE.Vector3; target: THREE.Vector3 }> = {
  hero: { pos: new THREE.Vector3(0.4, 6.2, 16.5), target: new THREE.Vector3(-0.6, -0.35, 0) },
  physics: { pos: new THREE.Vector3(5.6, 3.8, 10.6), target: new THREE.Vector3(2.2, -0.1, 0) },
  chemistry: { pos: new THREE.Vector3(5.4, 3.2, 8.2), target: new THREE.Vector3(1.85, -0.05, 0) },
  mathematics: { pos: new THREE.Vector3(6.8, 5.2, 8.8), target: new THREE.Vector3(1.85, -0.2, 0) },
  biology: { pos: new THREE.Vector3(5.0, 2.2, 10.4), target: new THREE.Vector3(2.05, 0, 0) },
};

const COMPACT_CAMERA_PRESETS: Record<ActiveView, { pos: THREE.Vector3; target: THREE.Vector3 }> = {
  hero: { pos: new THREE.Vector3(0, 6.5, 17.5), target: new THREE.Vector3(0, 0, 0) },
  physics: { pos: new THREE.Vector3(3.2, 3.8, 11.4), target: new THREE.Vector3(0, 0, 0) },
  chemistry: { pos: new THREE.Vector3(3.8, 2.8, 8.4), target: new THREE.Vector3(0, 0, 0) },
  mathematics: { pos: new THREE.Vector3(5.5, 5.2, 9.2), target: new THREE.Vector3(0, 0, 0) },
  biology: { pos: new THREE.Vector3(3.2, 2.0, 10.8), target: new THREE.Vector3(0, 0, 0) },
};

export class SceneManager {
  private readonly container: HTMLElement;
  private readonly callbacks: SceneCallbacks;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly controls: OrbitControls;
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointer = new THREE.Vector2(-10, -10);

  private readonly heroUniverse: HeroUniverse;
  private readonly physicsLab: PhysicsLab;
  private readonly chemistryLab: ChemistryLab;
  private readonly mathLab: MathLab;
  private readonly biologyLab: BiologyLab;
  private readonly stars: THREE.Points;

  private activeView: ActiveView = 'hero';
  private panelExpanded = true;
  private config: LabConfig;
  private animId = 0;
  private lastTime = performance.now();
  private elapsed = 0;
  private hoveredId: SubjectId | null = null;
  private isTransitioning = false;
  private targetCamPos = new THREE.Vector3();
  private targetLookAt = new THREE.Vector3();
  private pointerDownPos = { x: 0, y: 0 };

  constructor(container: HTMLElement, initialConfig: LabConfig, callbacks: SceneCallbacks) {
    this.container = container;
    this.config = initialConfig;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x05070d, 0.022);

    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    this.camera = new THREE.PerspectiveCamera(46, w / h, 0.1, 140);
    this.camera.position.copy(CAMERA_PRESETS.hero.pos);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.enableZoom = false; // Allow page scrolling on hero motion stage; enabled in 3D labs
    this.controls.minDistance = 3.8;
    this.controls.maxDistance = 28;
    this.controls.target.copy(CAMERA_PRESETS.hero.target);
    this.controls.addEventListener('start', () => {
      this.isTransitioning = false;
    });

    // Studio-grade three-point cosmic lighting
    const ambient = new THREE.AmbientLight(0x94a3b8, 0.72);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.0);
    keyLight.position.set(10, 14, 10);
    this.scene.add(keyLight);

    const rimCyan = new THREE.PointLight(0x38bdf8, 40, 32);
    rimCyan.position.set(-9, 5, -6);
    this.scene.add(rimCyan);

    const rimViolet = new THREE.PointLight(0xa78bfa, 35, 32);
    rimViolet.position.set(8, -4, 7);
    this.scene.add(rimViolet);

    const rimGold = new THREE.PointLight(0xfbbf24, 22, 28);
    rimGold.position.set(0, 7, -10);
    this.scene.add(rimGold);

    // Ambient cosmic starfield
    const starCount = 1100;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const palette = [new THREE.Color(0x93c5fd), new THREE.Color(0xfde68a), new THREE.Color(0xc4b5fd), new THREE.Color(0x6ee7b7), new THREE.Color(0xffffff)];
    for (let i = 0; i < starCount; i++) {
      const r = 18 + Math.random() * 44;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = r * Math.cos(phi);
      const c = palette[i % palette.length];
      starCol[i * 3] = c.r;
      starCol[i * 3 + 1] = c.g;
      starCol[i * 3 + 2] = c.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    this.stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        size: 0.14,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.scene.add(this.stars);

    // Instantiate scenes
    this.heroUniverse = new HeroUniverse();
    this.physicsLab = new PhysicsLab();
    this.chemistryLab = new ChemistryLab();
    this.mathLab = new MathLab();
    this.biologyLab = new BiologyLab();

    this.scene.add(
      this.heroUniverse.group,
      this.physicsLab.group,
      this.chemistryLab.group,
      this.mathLab.group,
      this.biologyLab.group
    );
    this.syncVisibility();
    this.flyToPreset('hero', true);

    // Events
    window.addEventListener('resize', this.handleResize);
    this.renderer.domElement.addEventListener('pointermove', this.handlePointerMove);
    this.renderer.domElement.addEventListener('pointerdown', this.handlePointerDown);
    this.renderer.domElement.addEventListener('pointerup', this.handlePointerUp);
    this.renderer.domElement.addEventListener('pointerleave', this.handlePointerLeave);

    this.animate();
  }

  public setView(view: ActiveView, panelExpanded: boolean) {
    const viewChanged = view !== this.activeView;
    const panelChanged = panelExpanded !== this.panelExpanded;
    this.activeView = view;
    this.panelExpanded = panelExpanded;
    this.controls.enableZoom = view !== 'hero';
    this.syncVisibility();
    if (viewChanged || panelChanged) {
      this.flyToPreset(view, false);
    }
    if (view !== 'hero') {
      this.hoveredId = null;
      this.heroUniverse.setHovered(null);
      this.renderer.domElement.style.cursor = 'grab';
      this.callbacks.onHoverSubject(null);
    }
  }

  public updateConfig(config: LabConfig) {
    this.config = config;
  }

  public resetCamera() {
    this.flyToPreset(this.activeView, false);
  }

  public triggerMotionImpulse() {
    this.heroUniverse.triggerImpulse();
  }

  public orbitBy(dx: number, dy: number) {
    this.isTransitioning = false;
    const offset = this.camera.position.clone().sub(this.controls.target);
    const spherical = new THREE.Spherical().setFromVector3(offset);
    spherical.theta -= dx * 0.0055;
    spherical.phi = THREE.MathUtils.clamp(spherical.phi - dy * 0.0045, 0.25, Math.PI - 0.35);
    offset.setFromSpherical(spherical);
    this.camera.position.copy(this.controls.target).add(offset);
    this.camera.lookAt(this.controls.target);
  }

  public setPointerFromClient(clientX: number, clientY: number) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  }

  public clickHeroAt(clientX: number, clientY: number) {
    if (this.activeView !== 'hero') return;
    this.setPointerFromClient(clientX, clientY);
    const hit = this.raycastPlanet();
    if (hit) {
      this.callbacks.onSelectSubject(hit);
    }
  }

  private syncVisibility() {
    this.heroUniverse.group.visible = this.activeView === 'hero';
    this.physicsLab.group.visible = this.activeView === 'physics';
    this.chemistryLab.group.visible = this.activeView === 'chemistry';
    this.mathLab.group.visible = this.activeView === 'mathematics';
    this.biologyLab.group.visible = this.activeView === 'biology';
  }

  private flyToPreset(view: ActiveView, instant: boolean) {
    const useCompact = window.innerWidth < 1024 || !this.panelExpanded;
    const preset = useCompact ? COMPACT_CAMERA_PRESETS[view] : CAMERA_PRESETS[view];
    this.targetCamPos.copy(preset.pos);
    this.targetLookAt.copy(preset.target);
    if (instant) {
      this.camera.position.copy(preset.pos);
      this.controls.target.copy(preset.target);
      this.isTransitioning = false;
    } else {
      this.isTransitioning = true;
    }
  }

  private handleResize = () => {
    const w = Math.max(this.container.clientWidth, 1);
    const h = Math.max(this.container.clientHeight, 1);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  private handlePointerMove = (e: PointerEvent) => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  };

  private handlePointerDown = (e: PointerEvent) => {
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  private handlePointerUp = (e: PointerEvent) => {
    if (this.activeView !== 'hero') return;
    const dist = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
    if (dist > 6) return; // Dragging orbit, not clicking
    const hit = this.raycastPlanet();
    if (hit) {
      this.callbacks.onSelectSubject(hit);
    }
  };

  private handlePointerLeave = () => {
    this.pointer.set(-10, -10);
    if (this.hoveredId) {
      this.hoveredId = null;
      this.heroUniverse.setHovered(null);
      this.callbacks.onHoverSubject(null);
    }
  };

  private raycastPlanet(): SubjectId | null {
    if (this.activeView !== 'hero') return null;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.heroUniverse.hitMeshes, false);
    if (hits.length > 0) {
      return (hits[0].object.userData as { subjectId: SubjectId }).subjectId;
    }
    return null;
  }

  private animate = () => {
    this.animId = requestAnimationFrame(this.animate);
    const now = performance.now();
    const rawDt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    const dt = this.config.paused ? 0 : rawDt;
    this.elapsed += dt;

    // Gentle starfield drift
    this.stars.rotation.y += rawDt * 0.012;
    this.stars.rotation.x += rawDt * 0.004;

    if (this.activeView === 'hero') {
      this.heroUniverse.update(this.elapsed, dt, this.config.motion);
      const hit = this.raycastPlanet();
      if (hit !== this.hoveredId) {
        this.hoveredId = hit;
        this.heroUniverse.setHovered(hit);
        this.renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
      }
      if (hit) {
        const wp = this.heroUniverse.getPlanetWorldPosition(hit);
        if (wp) {
          wp.project(this.camera);
          const rect = this.renderer.domElement.getBoundingClientRect();
          this.callbacks.onHoverSubject({
            id: hit,
            screenX: (wp.x * 0.5 + 0.5) * rect.width,
            screenY: (-wp.y * 0.5 + 0.5) * rect.height,
          });
        }
      } else {
        this.callbacks.onHoverSubject(null);
      }
    } else if (this.activeView === 'physics') {
      this.physicsLab.update(this.elapsed, dt, this.config.physics);
    } else if (this.activeView === 'chemistry') {
      this.chemistryLab.update(this.elapsed, dt, this.config.chemistry);
    } else if (this.activeView === 'mathematics') {
      this.mathLab.update(this.elapsed, dt, this.config.mathematics);
    } else if (this.activeView === 'biology') {
      this.biologyLab.update(this.elapsed, dt, this.config.biology);
    }

    if (this.isTransitioning) {
      const alpha = Math.min(1, rawDt * 4.5);
      this.camera.position.lerp(this.targetCamPos, alpha);
      this.controls.target.lerp(this.targetLookAt, alpha);
      if (this.camera.position.distanceTo(this.targetCamPos) < 0.04) {
        this.isTransitioning = false;
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  public dispose() {
    cancelAnimationFrame(this.animId);
    window.removeEventListener('resize', this.handleResize);
    this.renderer.domElement.removeEventListener('pointermove', this.handlePointerMove);
    this.renderer.domElement.removeEventListener('pointerdown', this.handlePointerDown);
    this.renderer.domElement.removeEventListener('pointerup', this.handlePointerUp);
    this.renderer.domElement.removeEventListener('pointerleave', this.handlePointerLeave);
    this.heroUniverse.dispose();
    this.physicsLab.dispose();
    this.chemistryLab.dispose();
    this.mathLab.dispose();
    this.biologyLab.dispose();
    this.stars.geometry.dispose();
    (this.stars.material as THREE.Material).dispose();
    this.controls.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
