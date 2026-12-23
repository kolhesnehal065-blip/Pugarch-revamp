'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HeroSignalTower3DProps {
  heroSectionRef?: React.RefObject<HTMLElement | null>;
}

const ORBIT_NODES = [
  { label: 'jsgSmile', color: '#A61E2A', radius: 2.35, speed: 0.42, phase: 0, yOffset: 0.35 },
  { label: 'EMS', color: '#A61E2A', radius: 2.55, speed: 0.36, phase: Math.PI * 0.5, yOffset: -0.25 },
  { label: 'FSM', color: '#A61E2A', radius: 2.25, speed: 0.48, phase: Math.PI, yOffset: 0.5 },
  { label: 'Forest & Facility', color: '#C4535E', radius: 2.65, speed: 0.33, phase: Math.PI * 1.5, yOffset: -0.4 },
];

/**
 * Signature 3D Hero Centerpiece ("Signal Tower & Modular Node").
 * Uses procedural Three.js geometry, frosted MeshPhysicalMaterial glass rings,
 * damped mouse inertia, IntersectionObserver render-loop pausing,
 * and GSAP ScrollTrigger Z-depth camera scrollytelling.
 */
export function HeroSignalTower3D({ heroSectionRef }: HeroSignalTower3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMq.matches) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth || 460, container.clientHeight || 420);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const width = container.clientWidth || 460;
    const height = container.clientHeight || 420;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0.4, 7.6);

    // Architectural Lighting in Brand Palette
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambientLight);

    const purpleRimLight = new THREE.DirectionalLight(0x644250, 2.2);
    purpleRimLight.position.set(5, 6, 4);
    scene.add(purpleRimLight);

    const crimsonRimLight = new THREE.DirectionalLight(0xbc1823, 1.6);
    crimsonRimLight.position.set(-5, -3, 3);
    scene.add(crimsonRimLight);

    const topKeyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    topKeyLight.position.set(0, 8, 6);
    scene.add(topKeyLight);

    // Main Tower Assembly
    const towerGroup = new THREE.Group();
    scene.add(towerGroup);

    // Matte White Architectural Pillars
    const pillarMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.08,
    });

    const basePedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.45, 0.24, 6),
      pillarMaterial
    );
    basePedestal.position.y = -1.45;
    towerGroup.add(basePedestal);

    const pillarOffsets: [number, number, number][] = [
      [0, 0, 0],
      [-0.52, -0.32, 0.3],
      [0.52, -0.32, -0.3],
    ];
    const pillarHeights = [2.4, 1.75, 1.75];
    const pillarRadii = [0.22, 0.14, 0.14];

    pillarOffsets.forEach(([px, py, pz], i) => {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(pillarRadii[i] * 0.72, pillarRadii[i], pillarHeights[i], 6),
        pillarMaterial
      );
      mesh.position.set(px, py - 0.15, pz);
      towerGroup.add(mesh);
    });

    // Signal Apex Beacon (#C4535E)
    const beaconMaterial = new THREE.MeshStandardMaterial({
      color: 0xe51922,
      emissive: 0xe51922,
      emissiveIntensity: 1.35,
      roughness: 0.2,
      metalness: 0.15,
    });
    const beaconMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), beaconMaterial);
    beaconMesh.position.set(0, 1.45, 0);
    towerGroup.add(beaconMesh);

    const beaconGlow = new THREE.PointLight(0xe51922, 2.2, 6);
    beaconGlow.position.set(0, 1.45, 0);
    towerGroup.add(beaconGlow);

    // Concentric Frosted Glass Rings (#A61E2A)
    const glassRingMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x644250,
      roughness: 0.18,
      metalness: 0.05,
      transmission: 0.68,
      thickness: 0.4,
      ior: 1.45,
      transparent: true,
      opacity: 0.72,
    });

    const ringConfigs = [
      { radius: 1.15, tube: 0.032, y: 0.9, tiltX: Math.PI * 0.42, tiltZ: 0.18 },
      { radius: 1.55, tube: 0.026, y: 0.25, tiltX: Math.PI * 0.48, tiltZ: -0.14 },
      { radius: 1.95, tube: 0.022, y: -0.45, tiltX: Math.PI * 0.44, tiltZ: 0.1 },
    ];

    const glassRings = ringConfigs.map((cfg) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(cfg.radius, cfg.tube, 18, 72), glassRingMaterial);
      ring.position.y = cfg.y;
      ring.rotation.x = cfg.tiltX;
      ring.rotation.z = cfg.tiltZ;
      towerGroup.add(ring);
      return ring;
    });

    // Orbiting Modular Platform Nodes (jsgSmile, EMS, FSM, Forest & Facility)
    const nodeGeometry = new THREE.BoxGeometry(0.32, 0.32, 0.32);
    const orbitMeshes = ORBIT_NODES.map((cfg) => {
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(cfg.color),
        roughness: 0.28,
        metalness: 0.25,
      });
      const mesh = new THREE.Mesh(nodeGeometry, mat);
      towerGroup.add(mesh);
      return { mesh, cfg };
    });

    // Mouse Damped Inertia Target
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const interactionTarget = heroSectionRef?.current ?? container;
    const onPointerMove = (e: Event) => {
      const pe = e as PointerEvent;
      if (pe.pointerType === 'touch') return;
      const rect = interactionTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerTarget.x = ((pe.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerTarget.y = ((pe.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    interactionTarget.addEventListener('pointermove', onPointerMove, { passive: true });
    interactionTarget.addEventListener('pointerleave', onPointerLeave);

    // Z-Depth Scroll Camera (GSAP ScrollTrigger)
    const scrollState = { z: 7.6, rotY: 0 };
    let scrollTriggerInstance: ScrollTrigger | undefined;
    if (heroSectionRef?.current) {
      scrollTriggerInstance = ScrollTrigger.create({
        trigger: heroSectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollState.z = THREE.MathUtils.lerp(7.6, 5.4, self.progress);
          scrollState.rotY = self.progress * Math.PI * 0.45;
        },
      });
    }

    // Resize Handling
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Off-screen render pause via IntersectionObserver
    let isVisible = true;
    let rafId: number | null = null;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      const t = clock.getElapsedTime();

      pointerCurrent.x = THREE.MathUtils.lerp(pointerCurrent.x, pointerTarget.x, 0.06);
      pointerCurrent.y = THREE.MathUtils.lerp(pointerCurrent.y, pointerTarget.y, 0.06);

      // Idle sine float + damped mouse tilt + scroll rotation
      towerGroup.position.y = Math.sin(t * 1.4) * 0.12;
      towerGroup.rotation.x = THREE.MathUtils.lerp(towerGroup.rotation.x, pointerCurrent.y * 0.22, 0.08);
      towerGroup.rotation.y = scrollState.rotY + pointerCurrent.x * 0.35 + t * 0.12;

      camera.position.z = THREE.MathUtils.lerp(camera.position.z, scrollState.z, 0.1);

      // Signal beacon pulse
      beaconMesh.rotation.y = t * 0.9;
      beaconGlow.intensity = 1.9 + Math.sin(t * 3.0) * 0.45;

      // Subtle ring counter-rotation
      glassRings.forEach((ring, idx) => {
        ring.rotation.z += (idx % 2 === 0 ? 0.003 : -0.0025);
      });

      // Orbiting modular platform blocks
      orbitMeshes.forEach(({ mesh, cfg }) => {
        const angle = t * cfg.speed + cfg.phase;
        mesh.position.set(
          Math.cos(angle) * cfg.radius,
          cfg.yOffset + Math.sin(t * 1.6 + cfg.phase) * 0.14,
          Math.sin(angle) * cfg.radius
        );
        mesh.rotation.x = t * 0.6 + cfg.phase;
        mesh.rotation.y = t * 0.8;
      });

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && rafId === null) {
          clock.getDelta();
          rafId = window.requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    rafId = window.requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      scrollTriggerInstance?.kill();
      interactionTarget.removeEventListener('pointermove', onPointerMove);
      interactionTarget.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);

      // Dispose geometries & materials
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [heroSectionRef]);

  if (fallbackMode) {
    return (
      <div
        className="w-full h-[320px] sm:h-[380px] flex items-center justify-center"
        aria-hidden="true"
      >
        <svg viewBox="0 0 280 280" className="w-64 h-64 drop-shadow-sm">
          <circle cx="140" cy="140" r="108" fill="none" stroke="#A61E2A" strokeWidth="1.5" strokeOpacity="0.25" />
          <circle cx="140" cy="140" r="76" fill="none" stroke="#A61E2A" strokeWidth="1.5" strokeOpacity="0.4" />
          <rect x="128" y="88" width="24" height="108" rx="6" fill="#FFFFFF" stroke="#E2E6EF" strokeWidth="2" />
          <polygon points="140,56 156,74 140,92 124,74" fill="#C4535E" />
          <rect x="52" y="108" width="18" height="18" rx="4" fill="#A61E2A" />
          <rect x="210" y="148" width="18" height="18" rx="4" fill="#A61E2A" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[340px] sm:h-[400px] lg:h-[430px]" aria-hidden="true">
      <div ref={containerRef} className="w-full h-full" />
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/80 text-[10px] font-mono text-slate-600 shadow-xs">
        <span className="w-2 h-2 rounded-full bg-[#C4535E]" />
        <span>jsgSmile · EMS · FSM · Forest</span>
      </div>
    </div>
  );
}
