import { Component, ElementRef, NgZone, OnDestroy, ViewChild, afterNextRender, inject } from '@angular/core';
import * as THREE from 'three';

/**
 * Three.js background for the hero: a glowing particle sphere around a rotating
 * wireframe core that follows the mouse. Runs outside Angular's zone for performance.
 */
@Component({
  selector: 'app-hero-scene',
  standalone: true,
  template: `<canvas #canvas class="scene"></canvas>`,
  styles: [`:host{position:absolute;inset:0;z-index:0}.scene{width:100%;height:100%;display:block}`],
})
export class HeroSceneComponent implements OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private zone = inject(NgZone);
  private renderer?: THREE.WebGLRenderer;
  private frameId = 0;
  private cleanup: Array<() => void> = [];

  constructor() {
    afterNextRender(() => this.zone.runOutsideAngular(() => this.init()));
  }

  private init(): void {
    const canvas = this.canvasRef.nativeElement;
    const host = canvas.parentElement as HTMLElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer = renderer;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.z = 6;

    // Particle sphere
    const count = 2200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cA = new THREE.Color('#dd0031'); // Angular red
    const cB = new THREE.Color('#7c5cff'); // violet
    for (let i = 0; i < count; i++) {
      const r = 2.6 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      const c = cA.clone().lerp(cB, Math.random());
      colors.set([c.r, c.g, c.b], i * 3);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Wireframe core
    const coreGeo = new THREE.IcosahedronGeometry(1.3, 1);
    const coreMat = new THREE.MeshBasicMaterial({ color: '#ff3d6e', wireframe: true, transparent: true, opacity: 0.55 });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);

    const innerGeo = new THREE.IcosahedronGeometry(0.75, 0);
    const innerMat = new THREE.MeshBasicMaterial({ color: '#7c5cff', wireframe: true });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    scene.add(inner);

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Push the scene to the right on wide screens so text stays readable
      camera.setViewOffset(w, h, w > 900 ? -w * 0.18 : 0, 0, w, h);
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove);

    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      const speed = reduceMotion ? 0.2 : 1;
      particles.rotation.y = t * 0.05 * speed;
      particles.rotation.x = t * 0.02 * speed;
      core.rotation.x = t * 0.25 * speed + mouse.y * 0.4;
      core.rotation.y = t * 0.3 * speed + mouse.x * 0.6;
      inner.rotation.x = -t * 0.4 * speed;
      inner.rotation.y = -t * 0.35 * speed;
      const s = 1 + Math.sin(t * 1.5) * 0.04;
      core.scale.setScalar(s);
      camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.04;
      camera.position.y += (-mouse.y * 0.4 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      this.frameId = requestAnimationFrame(animate);
    };
    animate();

    this.cleanup.push(
      () => window.removeEventListener('resize', resize),
      () => window.removeEventListener('pointermove', onMove),
      () => [pGeo, pMat, coreGeo, coreMat, innerGeo, innerMat].forEach((d) => d.dispose()),
    );
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frameId);
    this.cleanup.forEach((fn) => fn());
    this.renderer?.dispose();
  }
}
