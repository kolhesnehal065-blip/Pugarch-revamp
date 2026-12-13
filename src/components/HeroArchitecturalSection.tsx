'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ArrowUpRight } from 'lucide-react';
import { RouteKey } from '../data/pugarchData';

interface HeroArchitecturalSectionProps {
  onNavigate: (route: RouteKey) => void;
  onExploreSolutions: () => void;
}

const JSON_LD_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'PugArch Technology Pvt. Ltd.',
      url: 'https://www.pugarch.in',
      description:
        'ISO 9001, 20000-1 & 27001 certified enterprise software, GIS, and e-procurement engineering company in Nagpur and Mumbai, India.',
      areaServed: 'IN',
      address: [
        {
          '@type': 'PostalAddress',
          addressLocality: 'Nagpur',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
        {
          '@type': 'PostalAddress',
          addressLocality: 'Mumbai',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      name: 'jsgSmile SHG e-Procurement',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      provider: {
        '@type': 'Organization',
        name: 'PugArch Technology Pvt. Ltd.',
      },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Forest & Field GIS (KML Patrol)',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Android, Web',
      provider: {
        '@type': 'Organization',
        name: 'PugArch Technology Pvt. Ltd.',
      },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'AI Face-ID EMS & Offline FSM',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Android, iOS, Web',
      provider: {
        '@type': 'Organization',
        name: 'PugArch Technology Pvt. Ltd.',
      },
    },
  ],
};

const BLOCK_COUNT = 64;
const FORMATION_DURATION_SEC = 5.5;

export function HeroArchitecturalSection({
  onNavigate,
  onExploreSolutions,
}: HeroArchitecturalSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const mount = canvasMountRef.current;
    if (!section || !mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
    camera.position.set(0, 2.6, 10.2);
    camera.lookAt(0, 0, 0);

    // Clean Studio Lighting Rig (No neon glows or rainbow lighting)
    const hemiLight = new THREE.HemisphereLight('#FFFFFF', '#E2E8F0', 1.25);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.35);
    keyLight.position.set(6, 9, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 28;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#E2E8F0', 0.45);
    fillLight.position.set(-6, 3, -4);
    scene.add(fillLight);

    // Root assembly framed on right half on desktop (x: +2.4) and centered below on mobile
    const assembly = new THREE.Group();
    scene.add(assembly);

    const updateFraming = () => {
      const rect = mount.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      if (w >= 1024) {
        assembly.position.set(2.4, -0.1, 0);
        assembly.scale.setScalar(1);
      } else {
        assembly.position.set(0, -1.35, -0.8);
        assembly.scale.setScalar(0.76);
      }
    };

    // Shared geometries & materials
    const blockGeo = new THREE.BoxGeometry(0.38, 0.68, 0.38);
    const blockEdgeGeo = new THREE.EdgesGeometry(blockGeo);
    const edgeMat = new THREE.LineBasicMaterial({
      color: '#0F172A',
      transparent: true,
      opacity: 0.22,
    });

    const matCeramicWhite = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.55,
      metalness: 0.04,
    });
    const matCeramicSlate = new THREE.MeshStandardMaterial({
      color: '#F1F5F9',
      roughness: 0.6,
      metalness: 0.05,
    });
    const matRoyalBlue = new THREE.MeshStandardMaterial({
      color: '#2563EB',
      roughness: 0.35,
      metalness: 0.08,
    });
    const matCrimson = new THREE.MeshStandardMaterial({
      color: '#E11D48',
      roughness: 0.35,
      metalness: 0.08,
    });

    interface BlockItem {
      mesh: THREE.Mesh;
      baseMat: THREE.MeshStandardMaterial;
      isCore: boolean;
      gx: number;
      gz: number;
      currentPos: THREE.Vector3;
      currentScaleY: number;
      currentRotY: number;
    }

    const blocks: BlockItem[] = [];
    for (let i = 0; i < BLOCK_COUNT; i++) {
      const gx = i % 8;
      const gz = Math.floor(i / 8);
      const isCenter = gx >= 3 && gx <= 4 && gz >= 3 && gz <= 4;
      const baseMat = (gx + gz) % 2 === 0 ? matCeramicWhite : matCeramicSlate;

      const mesh = new THREE.Mesh(blockGeo, baseMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      const edges = new THREE.LineSegments(blockEdgeGeo, edgeMat);
      mesh.add(edges);
      assembly.add(mesh);

      blocks.push({
        mesh,
        baseMat,
        isCore: isCenter,
        gx,
        gz,
        currentPos: new THREE.Vector3((gx - 3.5) * 0.54, 0, (gz - 3.5) * 0.54),
        currentScaleY: 1,
        currentRotY: 0,
      });
    }

    // Central Geometric Core for Formation C
    const coreGeo = new THREE.OctahedronGeometry(0.36, 0);
    const coreMesh = new THREE.Mesh(coreGeo, matRoyalBlue);
    coreMesh.castShadow = true;
    const coreEdges = new THREE.LineSegments(new THREE.EdgesGeometry(coreGeo), edgeMat);
    coreMesh.add(coreEdges);
    assembly.add(coreMesh);

    // 3 Tilted Orbital Telemetry Rings (TorusGeometry hairline tubes)
    const ringConfigs = [
      { radius: 2.55, tube: 0.012, tiltX: 0.48, tiltZ: 0.25, speed: 0.18 },
      { radius: 2.95, tube: 0.01, tiltX: -0.62, tiltZ: 0.42, speed: -0.14 },
      { radius: 3.3, tube: 0.01, tiltX: 0.28, tiltZ: -0.55, speed: 0.11 },
    ];
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#0F172A',
      transparent: true,
      opacity: 0.18,
    });
    const rings: { mesh: THREE.Mesh; geo: THREE.TorusGeometry; speed: number }[] = [];
    for (const cfg of ringConfigs) {
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 8, 96);
      const mesh = new THREE.Mesh(geo, ringMat);
      mesh.rotation.set(cfg.tiltX, 0, cfg.tiltZ);
      assembly.add(mesh);
      rings.push({ mesh, geo, speed: cfg.speed });
    }

    // 12 Autonomous Data-Packet Pulses along 3D CatmullRomCurve3 spline paths
    const splineCurves = [
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(-2.3, -0.5, -1.8),
          new THREE.Vector3(-0.8, 0.9, 1.4),
          new THREE.Vector3(1.1, 1.3, -0.6),
          new THREE.Vector3(2.4, -0.2, 1.8),
        ],
        true
      ),
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(2.2, 0.6, -2.0),
          new THREE.Vector3(0.4, -0.8, 1.9),
          new THREE.Vector3(-1.4, 1.1, 0.4),
          new THREE.Vector3(-2.1, -0.4, -1.4),
        ],
        true
      ),
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(0, -1.3, -2.2),
          new THREE.Vector3(1.9, 0.4, 0.2),
          new THREE.Vector3(0, 1.6, 2.1),
          new THREE.Vector3(-1.9, 0.3, -0.2),
        ],
        true
      ),
    ];

    const packetGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
    const packets: { mesh: THREE.Mesh; curveIdx: number; offset: number; speed: number }[] = [];
    for (let i = 0; i < 12; i++) {
      const isBlue = i % 2 === 0;
      const mesh = new THREE.Mesh(packetGeo, isBlue ? matRoyalBlue : matCrimson);
      assembly.add(mesh);
      packets.push({
        mesh,
        curveIdx: i % splineCurves.length,
        offset: (i / 12) % 1,
        speed: 0.11 + (i % 3) * 0.025,
      });
    }

    updateFraming();

    let rafId = 0;
    let isVisible = true;
    let elapsed = 0;
    let lastTime = performance.now();

    const targetVec = new THREE.Vector3();

    const updateScene = (t: number, dt: number) => {
      // Slow continuous Y-axis assembly rotation (0.12 rad/s)
      assembly.rotation.y = t * 0.12;

      const cycle = t / FORMATION_DURATION_SEC;
      const formationIdx = Math.floor(cycle) % 3;
      const springAlpha = reducedMotion ? 1 : 1 - Math.exp(-3.6 * dt);

      // Core visibility & spin
      coreMesh.rotation.y = -t * 0.65;
      coreMesh.rotation.x = t * 0.35;
      const coreTargetScale = formationIdx === 2 ? 1.15 : 0.45;
      const nextCoreScale = THREE.MathUtils.lerp(coreMesh.scale.x, coreTargetScale, springAlpha);
      coreMesh.scale.setScalar(nextCoreScale);
      coreMesh.material = Math.floor(t * 0.8) % 2 === 0 ? matRoyalBlue : matCrimson;

      for (let i = 0; i < BLOCK_COUNT; i++) {
        const b = blocks[i];
        let tx = 0;
        let ty = 0;
        let tz = 0;
        let tScaleY = 1;
        let tRotY = 0;
        let activeMat: THREE.MeshStandardMaterial = b.baseMat;

        if (formationIdx === 0) {
          // Formation A: Spatial GIS Terrain (rolling 3D topographic elevation wave)
          tx = (b.gx - 3.5) * 0.54;
          tz = (b.gz - 3.5) * 0.54;
          const wave =
            Math.sin(b.gx * 0.62 + t * 1.15) * 0.65 +
            Math.cos(b.gz * 0.58 - t * 0.9) * 0.55;
          ty = wave * 0.45;
          tScaleY = Math.max(0.45, 1.05 + wave * 0.65);
          if (wave > 0.68) {
            activeMat = matRoyalBlue;
          }
        } else if (formationIdx === 1) {
          // Formation B: Modular Enterprise Stack (4x4x4 interlocking ERP/server towers)
          const col = i % 4;
          const row = Math.floor(i / 4) % 4;
          const layer = Math.floor(i / 16);
          tx = (col - 1.5) * 0.82;
          tz = (row - 1.5) * 0.82;
          const piston = Math.sin(t * 1.45 + col * 0.7 + row * 0.5 + layer * 0.9) * 0.24;
          ty = (layer - 1.5) * 0.84 + piston;
          tScaleY = 0.92 + Math.abs(piston) * 0.4;
          if (b.isCore || (layer === 2 && (col + row) % 3 === 0)) {
            activeMat = matCrimson;
          }
        } else {
          // Formation C: Helix Network Matrix (suspended double-helix ring)
          const strand = i % 2;
          const step = Math.floor(i / 2);
          const angle = (step / 32) * Math.PI * 2 + strand * Math.PI + t * 0.25;
          const radius = 2.05 + Math.sin(step * 0.4 + t) * 0.14;
          tx = Math.cos(angle) * radius;
          tz = Math.sin(angle) * radius;
          ty = ((step / 31) - 0.5) * 3.1 + Math.sin(angle * 2) * 0.25;
          tScaleY = 0.78;
          tRotY = -angle;
          if (step % 7 === 0) {
            activeMat = strand === 0 ? matRoyalBlue : matCrimson;
          }
        }

        targetVec.set(tx, ty, tz);
        b.currentPos.lerp(targetVec, springAlpha);
        b.currentScaleY = THREE.MathUtils.lerp(b.currentScaleY, tScaleY, springAlpha);
        b.currentRotY = THREE.MathUtils.lerp(b.currentRotY, tRotY, springAlpha);

        b.mesh.position.copy(b.currentPos);
        b.mesh.scale.set(1, b.currentScaleY, 1);
        b.mesh.rotation.y = b.currentRotY;
        if (b.mesh.material !== activeMat) {
          b.mesh.material = activeMat;
        }
      }

      // Orbital telemetry rings
      for (const r of rings) {
        r.mesh.rotation.y += r.speed * dt;
      }

      // Autonomous data-packet pulses along splines
      for (const p of packets) {
        const rawU = (p.offset + t * p.speed) % 1;
        const u = Math.min(0.999999, Math.max(0, rawU < 0 ? rawU + 1 : rawU));
        splineCurves[p.curveIdx].getPointAt(u, p.mesh.position);
        p.mesh.rotation.x = t * 1.4;
        p.mesh.rotation.y = t * 1.1;
      }
    };

    const renderLoop = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;
      elapsed += dt;

      updateScene(elapsed, dt);
      renderer.render(scene, camera);

      rafId = requestAnimationFrame(renderLoop);
    };

    if (reducedMotion) {
      updateScene(0.5, 1);
      renderer.render(scene, camera);
    } else {
      lastTime = performance.now();
      rafId = requestAnimationFrame(renderLoop);
    }

    const ro = new ResizeObserver(() => {
      updateFraming();
      if (reducedMotion) {
        renderer.render(scene, camera);
      }
    });
    ro.observe(section);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !reducedMotion && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(renderLoop);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(section);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
        }
      });
      blockGeo.dispose();
      blockEdgeGeo.dispose();
      coreGeo.dispose();
      packetGeo.dispose();
      for (const r of rings) {
        r.geo.dispose();
      }
      edgeMat.dispose();
      ringMat.dispose();
      matCeramicWhite.dispose();
      matCeramicSlate.dispose();
      matRoyalBlue.dispose();
      matCrimson.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="PugArch Technology Overview"
      className="relative min-h-[92vh] bg-[#FAFAFC] border-b border-slate-900/[0.08] overflow-hidden flex flex-col justify-between"
    >
      {/* Organization + SoftwareApplication JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_SCHEMA) }}
      />

      {/* Full-Bleed Autonomous 3D WebGL Sculpture Layer */}
      <div
        ref={canvasMountRef}
        className="pointer-events-none absolute inset-0 z-0 w-full h-full"
        aria-hidden="true"
      />

      {/* Editorial Foreground Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 pt-28 pb-20 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0]">
              <span className="w-2 h-2 rounded-full bg-[#E11D48] shrink-0" aria-hidden="true" />
              <span className="text-[10.5px] sm:text-[11px] font-mono font-semibold tracking-[0.12em] uppercase text-[#0F172A]">
                PUGARCH TECHNOLOGY • ISO 9001, 20000-1 &amp; 27001 CERTIFIED • NAGPUR &amp; MUMBAI
              </span>
            </div>

            {/* Primary H1 Headline */}
            <h1
              style={{ fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif' }}
              className="mt-6 font-extrabold text-4xl sm:text-5xl lg:text-[58px] text-[#0F172A] tracking-[-0.03em] leading-[1.06]"
            >
              Enterprise Software,{' '}
              <span className="text-[#2563EB]">GIS &amp; e-Procurement</span> Platforms Built in
              India
            </h1>

            {/* Answer-First Subheadline */}
            <p className="mt-6 max-w-xl text-base sm:text-lg text-[#475569] leading-relaxed">
              PugArch Technology Pvt. Ltd. engineers custom ERP platforms, SHG e-procurement portals
              (jsgSmile), AI face-recognition EMS, and offline GIS field software for government
              agencies and enterprises.
            </p>

            {/* Clean CSS-Only CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('talk-to-us')}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0F172A] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors duration-200 cursor-pointer"
              >
                <span>Request a Demo</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onExploreSolutions}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white border border-[#CBD5E1] hover:border-[#0F172A] text-[#0F172A] text-sm font-semibold transition-colors duration-200 cursor-pointer"
              >
                <span>Explore Platforms</span>
                <ArrowUpRight className="w-4 h-4 text-[#475569]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Mobile spacer so 3D sculpture framed below copy has breathing room */}
          <div className="lg:col-span-5 h-64 sm:h-72 lg:h-0 pointer-events-none" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
