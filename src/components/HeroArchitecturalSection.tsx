'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ArrowUpRight } from 'lucide-react';
import { RouteKey } from '../data/pugarchData';

interface HeadlineLine {
  text: string;
  className?: string;
  animClass: string;
  delayMs: number;
  masked?: boolean;
}

const HERO_HEADLINE_LINES: HeadlineLine[] = [
  {
    text: 'Turning Ideas into',
    animClass: 'hero-anim-line-left',
    delayMs: 120,
  },
  {
    text: 'Intelligent Solutions',
    className:
      'bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#5D297D] bg-clip-text text-transparent',
    animClass: 'hero-anim-line-right',
    delayMs: 240,
  },
  {
    text: 'through advanced',
    animClass: 'hero-anim-line-mask-left',
    delayMs: 360,
    masked: true,
  },
  {
    text: 'engineering.',
    animClass: 'hero-anim-line-bottom',
    delayMs: 480,
    masked: true,
  },
];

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
    const isSmallMobile = window.innerWidth < 640;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));
    renderer.shadowMap.enabled = !isSmallMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.pointerEvents = 'auto';
    renderer.domElement.style.touchAction = 'pan-y';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
    camera.position.set(0, 2.35, 9.6);
    camera.lookAt(0, 0, 0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.rotateSpeed = 0.72;
    // Preserve vertical page scrolling on touch devices after OrbitControls init
    renderer.domElement.style.touchAction = 'pan-y';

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

    // Root assembly stays centered at origin within the right-column stage
    const assembly = new THREE.Group();
    scene.add(assembly);

    const baseAssemblyPos = new THREE.Vector3(0, 0, 0);

    const updateFraming = () => {
      const rect = mount.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      const aspect = w / h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));
      renderer.setSize(w, h, false);
      camera.aspect = aspect;
      camera.clearViewOffset();

      baseAssemblyPos.set(0, 0, 0);
      const baseScale =
        window.innerWidth >= 1280
          ? 1.08
          : window.innerWidth >= 1024
            ? 1.02
            : window.innerWidth >= 640
              ? 0.98
              : 0.92;
      // Fit cleanly within narrow/portrait containers while maximizing presence on wide windows
      const aspectFit = aspect < 1 ? Math.max(0.76, aspect * 1.05) : 1;
      assembly.scale.setScalar(baseScale * aspectFit);
      camera.updateProjectionMatrix();
      if (!isPointerInside) {
        assembly.position.copy(baseAssemblyPos);
      }
    };

    // Shared geometries & materials
    const blockGeo = new THREE.BoxGeometry(0.38, 0.68, 0.38);
    const blockEdgeGeo = new THREE.EdgesGeometry(blockGeo);
    const edgeMat = new THREE.LineBasicMaterial({
      color: '#64748B',
      transparent: true,
      opacity: 0.1,
    });

    const matCeramicWhite = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.42,
      metalness: 0.06,
    });
    const matCeramicSlate = new THREE.MeshStandardMaterial({
      color: '#E2E8F0',
      roughness: 0.48,
      metalness: 0.08,
    });
    const matRoyalBlue = new THREE.MeshStandardMaterial({
      color: '#2563EB',
      emissive: '#1D4ED8',
      emissiveIntensity: 0.14,
      roughness: 0.3,
      metalness: 0.12,
    });
    const matCrimson = new THREE.MeshStandardMaterial({
      color: '#E11D48',
      emissive: '#BE123C',
      emissiveIntensity: 0.12,
      roughness: 0.3,
      metalness: 0.12,
    });

    interface BlockItem {
      mesh: THREE.Mesh;
      baseMat: THREE.MeshStandardMaterial;
      isCore: boolean;
      gx: number;
      gz: number;
      currentPos: THREE.Vector3;
      dispPos: THREE.Vector3;
      dispVel: THREE.Vector3;
      dispRotX: number;
      dispRotZ: number;
      currentScaleY: number;
      currentScaleXZ: number;
      currentRotY: number;
      currentRipple: number;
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
        dispPos: new THREE.Vector3(),
        dispVel: new THREE.Vector3(),
        dispRotX: 0,
        dispRotZ: 0,
        currentScaleY: 1,
        currentScaleXZ: 1,
        currentRotY: 0,
        currentRipple: 0,
      });
    }

    // Central Geometric Core (Red Octahedron)
    const coreGeo = new THREE.OctahedronGeometry(0.36, 0);
    const coreMesh = new THREE.Mesh(coreGeo, matCrimson);
    coreMesh.castShadow = true;
    const coreEdges = new THREE.LineSegments(new THREE.EdgesGeometry(coreGeo), edgeMat);
    coreMesh.add(coreEdges);
    assembly.add(coreMesh);

    // 3 Tilted Orbital Telemetry Rings (TorusGeometry hairline tubes)
    const ringConfigs = [
      { radius: 2.35, tube: 0.007, tiltX: 0.48, tiltZ: 0.25, speed: 0.18 },
      { radius: 2.72, tube: 0.006, tiltX: -0.62, tiltZ: 0.42, speed: -0.14 },
      { radius: 3.08, tube: 0.006, tiltX: 0.28, tiltZ: -0.55, speed: 0.11 },
    ];
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#334155',
      transparent: true,
      opacity: 0.12,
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

    const packetGeo = new THREE.OctahedronGeometry(0.075, 0);
    const packets: { mesh: THREE.Mesh; curveIdx: number; phase: number; speed: number }[] = [];
    for (let i = 0; i < 12; i++) {
      const isBlue = i % 2 === 0;
      const mesh = new THREE.Mesh(packetGeo, isBlue ? matRoyalBlue : matCrimson);
      assembly.add(mesh);
      packets.push({
        mesh,
        curveIdx: i % splineCurves.length,
        phase: (i / 12) % 1,
        speed: 0.11 + (i % 3) * 0.025,
      });
    }

    // Crisp Red/Blue Spark Particle Pool radiating from central core on fast cursor sweeps
    const SPARK_POOL_SIZE = 48;
    const sparkGeo = new THREE.OctahedronGeometry(0.052, 0);
    const sparkBlueMat = new THREE.MeshBasicMaterial({ color: '#2563EB' });
    const sparkRedMat = new THREE.MeshBasicMaterial({ color: '#E11D48' });
    const sparks: {
      mesh: THREE.Mesh;
      vel: THREE.Vector3;
      life: number;
      maxLife: number;
      active: boolean;
    }[] = [];
    for (let i = 0; i < SPARK_POOL_SIZE; i++) {
      const mesh = new THREE.Mesh(sparkGeo, i % 2 === 0 ? sparkRedMat : sparkBlueMat);
      mesh.visible = false;
      assembly.add(mesh);
      sparks.push({
        mesh,
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 0.5,
        active: false,
      });
    }

    // Pointer interaction, Raycaster & Matrix-of-Leadership kinetic state
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(0, 0);
    const blockMeshes = blocks.map((b) => b.mesh);
    const interactionPlaneGeo = new THREE.PlaneGeometry(28, 28);
    const interactionPlaneMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const interactionPlaneMesh = new THREE.Mesh(interactionPlaneGeo, interactionPlaneMat);
    scene.add(interactionPlaneMesh);

    const ripplePlane = new THREE.Plane();
    const assemblyWorldPos = new THREE.Vector3();
    const cameraDir = new THREE.Vector3();
    const rippleWorldPoint = new THREE.Vector3();
    const rippleLocalPoint = new THREE.Vector3();
    const rippleDir = new THREE.Vector3();
    const dispTarget = new THREE.Vector3();
    const dispAccel = new THREE.Vector3();
    const targetAssemblyPos = new THREE.Vector3();
    const coreTargetPos = new THREE.Vector3();
    const sparkDir = new THREE.Vector3();
    const UP_VEC = new THREE.Vector3(0, 1, 0);

    let isPointerInside = false;
    let hasLastPointer = false;
    let prevNdcX = 0;
    let prevNdcY = 0;
    let lastPointerTime = performance.now();
    let currentTiltX = 0;
    let currentTiltY = 0;
    let currentTiltZ = 0;
    let rippleStrength = 0;
    let ringVelocityBoost = 0;
    let coreEnergy = 0;
    let pendingSparks = 0;

    updateFraming();

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const rect = mount.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const ndcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ndcY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerNDC.set(ndcX, ndcY);
      isPointerInside = true;

      const nowMs = performance.now();
      if (hasLastPointer) {
        const moveDt = Math.max((nowMs - lastPointerTime) / 1000, 0.008);
        const dist = Math.hypot(ndcX - prevNdcX, ndcY - prevNdcY);
        const instSpeed = Math.min(dist / moveDt, 14);

        ringVelocityBoost = Math.min(1.8, ringVelocityBoost + instSpeed * 0.09);
        coreEnergy = Math.min(1.0, coreEnergy + instSpeed * 0.07);

        if (instSpeed > 1.65) {
          pendingSparks = Math.min(12, pendingSparks + Math.ceil(instSpeed * 0.65));
        }
      }

      prevNdcX = ndcX;
      prevNdcY = ndcY;
      lastPointerTime = nowMs;
      hasLastPointer = true;
    };

    const handlePointerLeave = () => {
      isPointerInside = false;
      hasLastPointer = false;
    };

    mount.addEventListener('pointermove', handlePointerMove, { passive: true });
    mount.addEventListener('pointerleave', handlePointerLeave);

    let rafId = 0;
    let isVisible = true;
    let elapsed = 0;
    let lastTime = performance.now();

    const targetVec = new THREE.Vector3();

    const updateScene = (t: number, dt: number) => {
      controls.update();

      // Whole-structure 3D magnetic follow & damped cursor tilt
      const followAlpha = reducedMotion ? 1 : 1 - Math.exp(-5.5 * dt);
      const targetPanX = isPointerInside ? pointerNDC.x * 0.25 : 0;
      const targetPanY = isPointerInside ? pointerNDC.y * 0.18 : 0;
      const targetPanZ = isPointerInside
        ? (1 - Math.min(1, Math.hypot(pointerNDC.x, pointerNDC.y) * 0.35)) * 0.24
        : 0;
      targetAssemblyPos.set(
        baseAssemblyPos.x + targetPanX,
        baseAssemblyPos.y + targetPanY,
        baseAssemblyPos.z + targetPanZ
      );
      assembly.position.lerp(targetAssemblyPos, followAlpha);

      const tiltAlpha = reducedMotion ? 1 : 1 - Math.exp(-6.5 * dt);
      const targetTiltX = isPointerInside ? -pointerNDC.y * 0.32 : 0;
      const targetTiltY = isPointerInside ? pointerNDC.x * 0.42 : 0;
      const targetTiltZ = isPointerInside ? -pointerNDC.x * 0.09 : 0;

      currentTiltX = THREE.MathUtils.lerp(currentTiltX, targetTiltX, tiltAlpha);
      currentTiltY = THREE.MathUtils.lerp(currentTiltY, targetTiltY, tiltAlpha);
      currentTiltZ = THREE.MathUtils.lerp(currentTiltZ, targetTiltZ, tiltAlpha);

      assembly.rotation.x = currentTiltX;
      assembly.rotation.y = t * 0.12 + currentTiltY;
      assembly.rotation.z = currentTiltZ;
      assembly.updateMatrixWorld();

      // Decay kinetic energy from cursor sweeps
      ringVelocityBoost *= Math.exp(-2.6 * dt);
      coreEnergy *= Math.exp(-3.2 * dt);

      // Raycaster 3D cursor force-field projected onto invisible interaction plane
      let hasRipplePoint = false;
      let directHitMesh: THREE.Object3D | null = null;
      if (isPointerInside && !reducedMotion) {
        assembly.getWorldPosition(assemblyWorldPos);
        interactionPlaneMesh.position.copy(assemblyWorldPos);
        interactionPlaneMesh.quaternion.copy(camera.quaternion);
        interactionPlaneMesh.updateMatrixWorld();

        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(blockMeshes, false);
        const planeHits = raycaster.intersectObject(interactionPlaneMesh, false);
        if (planeHits.length > 0) {
          rippleWorldPoint.copy(planeHits[0].point);
          hasRipplePoint = true;
        } else {
          camera.getWorldDirection(cameraDir);
          ripplePlane.setFromNormalAndCoplanarPoint(cameraDir, assemblyWorldPos);
          hasRipplePoint = raycaster.ray.intersectPlane(ripplePlane, rippleWorldPoint) !== null;
        }
        if (hits.length > 0) {
          directHitMesh = hits[0].object;
          rippleWorldPoint.lerp(hits[0].point, 0.5);
        }

        if (hasRipplePoint) {
          assembly.worldToLocal(rippleLocalPoint.copy(rippleWorldPoint));
        }
      }
      rippleStrength = THREE.MathUtils.lerp(
        rippleStrength,
        hasRipplePoint ? 1 : 0,
        reducedMotion ? 1 : 1 - Math.exp(-8 * dt)
      );

      const cycle = t / FORMATION_DURATION_SEC;
      const formationIdx = Math.floor(cycle) % 3;
      const springAlpha = reducedMotion ? 1 : 1 - Math.exp(-3.6 * dt);
      const rippleAlpha = reducedMotion ? 1 : 1 - Math.exp(-10 * dt);

      // Interactive central red octahedron core: shifts toward cursor & spins faster
      const coreSpinBoost = 1 + coreEnergy * 4.2;
      coreMesh.rotation.y -= 0.65 * coreSpinBoost * dt;
      coreMesh.rotation.x += 0.35 * coreSpinBoost * dt;
      const coreTargetScale = (formationIdx === 2 ? 1.15 : 0.48) * (1 + coreEnergy * 0.24);
      const nextCoreScale = THREE.MathUtils.lerp(coreMesh.scale.x, coreTargetScale, springAlpha);
      coreMesh.scale.setScalar(nextCoreScale);

      if (rippleStrength > 0.01 && !reducedMotion) {
        coreTargetPos.copy(rippleLocalPoint).clampLength(0, 0.58).multiplyScalar(rippleStrength);
      } else {
        coreTargetPos.set(0, 0, 0);
      }
      coreMesh.position.lerp(coreTargetPos, followAlpha);

      for (let i = 0; i < BLOCK_COUNT; i++) {
        const b = blocks[i];
        let tx = 0;
        let ty = 0;
        let tz = 0;
        let tScaleY = 1;
        let tScaleXZ = 1;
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

        // 3D Cursor Force Field: spring-physics displacement + tilt + PugArch red/blue ripple
        const distToCursor = b.currentPos.distanceTo(rippleLocalPoint);
        const FORCE_RADIUS = 2.15;
        let targetRipple = 0;
        if (rippleStrength > 0.01 && distToCursor < FORCE_RADIUS) {
          targetRipple = Math.pow(1 - distToCursor / FORCE_RADIUS, 1.4) * rippleStrength;
        }
        if (directHitMesh === b.mesh) {
          targetRipple = Math.max(targetRipple, rippleStrength);
        }
        b.currentRipple = THREE.MathUtils.lerp(b.currentRipple, targetRipple, rippleAlpha);

        let targetRotTiltX = 0;
        let targetRotTiltZ = 0;
        if (b.currentRipple > 0.015) {
          rippleDir.subVectors(b.currentPos, rippleLocalPoint);
          if (rippleDir.lengthSq() < 0.0001) {
            rippleDir.set(0, 1, 0);
          } else {
            rippleDir.normalize();
          }
          const pushMagnitude =
            1.15 * b.currentRipple +
            0.14 * b.currentRipple * Math.sin(t * 8.5 - distToCursor * 4.2);
          dispTarget.set(
            rippleDir.x * pushMagnitude,
            rippleDir.y * pushMagnitude + Math.sin(t * 6.5 + i * 0.4) * 0.06 * b.currentRipple,
            rippleDir.z * pushMagnitude
          );
          targetRotTiltX = rippleDir.y * b.currentRipple * 0.55;
          targetRotTiltZ = -rippleDir.x * b.currentRipple * 0.55;

          const pulse = 1 + b.currentRipple * (0.24 + 0.1 * Math.sin(t * 10 + i * 0.35));
          tScaleXZ *= pulse;
          tScaleY *= pulse;

          if (b.currentRipple > 0.18) {
            activeMat = i % 2 === 0 ? matRoyalBlue : matCrimson;
          }
        } else {
          dispTarget.set(0, 0, 0);
        }

        // Damped spring integration so blocks part physically and glide back smoothly
        if (!reducedMotion && dt > 0) {
          const springK = 115;
          const dampingC = 14.5;
          dispAccel
            .subVectors(dispTarget, b.dispPos)
            .multiplyScalar(springK)
            .addScaledVector(b.dispVel, -dampingC);
          b.dispVel.addScaledVector(dispAccel, dt);
          b.dispPos.addScaledVector(b.dispVel, dt);
        } else {
          b.dispPos.copy(dispTarget);
          b.dispVel.set(0, 0, 0);
        }

        b.dispRotX = THREE.MathUtils.lerp(b.dispRotX, targetRotTiltX, rippleAlpha);
        b.dispRotZ = THREE.MathUtils.lerp(b.dispRotZ, targetRotTiltZ, rippleAlpha);

        targetVec.set(tx, ty, tz);
        b.currentPos.lerp(targetVec, springAlpha);
        b.currentScaleY = THREE.MathUtils.lerp(b.currentScaleY, tScaleY, springAlpha);
        b.currentScaleXZ = THREE.MathUtils.lerp(b.currentScaleXZ, tScaleXZ, springAlpha);
        b.currentRotY = THREE.MathUtils.lerp(b.currentRotY, tRotY, springAlpha);

        b.mesh.position.copy(b.currentPos).add(b.dispPos);
        b.mesh.scale.set(b.currentScaleXZ, b.currentScaleY, b.currentScaleXZ);
        b.mesh.rotation.set(b.dispRotX, b.currentRotY, b.dispRotZ);
        if (b.mesh.material !== activeMat) {
          b.mesh.material = activeMat;
        }
      }

      // Orbital telemetry rings with velocity-based spin acceleration
      const ringAccel = 1 + ringVelocityBoost * 4.8;
      for (const r of rings) {
        r.mesh.rotation.y += r.speed * ringAccel * dt;
      }
      ringMat.opacity = 0.12 + Math.min(0.18, ringVelocityBoost * 0.14);

      // Spawn & update crisp red/blue spark particles radiating from central core
      if (pendingSparks > 0 && !reducedMotion) {
        for (let i = 0; i < SPARK_POOL_SIZE && pendingSparks > 0; i++) {
          const s = sparks[i];
          if (!s.active) {
            s.active = true;
            s.life = 0;
            s.maxLife = 0.42 + Math.random() * 0.34;
            s.mesh.position.copy(coreMesh.position);
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const speed = 2.8 + Math.random() * 2.8;
            s.vel.set(
              Math.sin(phi) * Math.cos(theta) * speed,
              Math.sin(phi) * Math.sin(theta) * speed,
              Math.cos(phi) * speed
            );
            s.mesh.visible = true;
            pendingSparks--;
          }
        }
        pendingSparks = 0;
      }

      for (let i = 0; i < SPARK_POOL_SIZE; i++) {
        const s = sparks[i];
        if (!s.active) continue;
        s.life += dt;
        if (s.life >= s.maxLife) {
          s.active = false;
          s.mesh.visible = false;
          continue;
        }
        const progress = s.life / s.maxLife;
        s.mesh.position.addScaledVector(s.vel, dt);
        s.vel.multiplyScalar(Math.exp(-1.8 * dt));
        if (s.vel.lengthSq() > 0.0001) {
          sparkDir.copy(s.vel).normalize();
          s.mesh.quaternion.setFromUnitVectors(UP_VEC, sparkDir);
        }
        const taper = 1 - progress * progress;
        s.mesh.scale.set(taper * 0.85, taper * 2.2, taper * 0.85);
      }

      // Floating red/blue micro-cubes: swirl faster & shift toward cursor on movement
      const packetSwirlMult = 1 + coreEnergy * 3.8 + ringVelocityBoost * 1.4;
      for (const p of packets) {
        p.phase = (p.phase + p.speed * packetSwirlMult * dt) % 1;
        const u = Math.min(0.999999, Math.max(0, p.phase < 0 ? p.phase + 1 : p.phase));
        splineCurves[p.curveIdx].getPointAt(u, p.mesh.position);
        if (rippleStrength > 0.01 && !reducedMotion) {
          p.mesh.position.lerp(rippleLocalPoint, 0.24 * rippleStrength);
        }
        p.mesh.rotation.x += 1.4 * packetSwirlMult * dt;
        p.mesh.rotation.y += 1.1 * packetSwirlMult * dt;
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
    ro.observe(mount);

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
      mount.removeEventListener('pointermove', handlePointerMove);
      mount.removeEventListener('pointerleave', handlePointerLeave);
      ro.disconnect();
      io.disconnect();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
        }
      });
      controls.dispose();
      blockGeo.dispose();
      blockEdgeGeo.dispose();
      coreGeo.dispose();
      packetGeo.dispose();
      sparkGeo.dispose();
      interactionPlaneGeo.dispose();
      for (const r of rings) {
        r.geo.dispose();
      }
      edgeMat.dispose();
      ringMat.dispose();
      sparkBlueMat.dispose();
      sparkRedMat.dispose();
      interactionPlaneMat.dispose();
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
      className="relative min-h-[84vh] sm:min-h-[90vh] hero-mesh-bg border-b border-slate-900/[0.08] overflow-hidden flex flex-col justify-between"
    >
      {/* Organization + SoftwareApplication JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_SCHEMA) }}
      />

      {/* Editorial Foreground Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div className="flex flex-col items-start text-left">
            {/* Eyebrow Badge */}
            <div
              style={{ animationDelay: '0ms' }}
              className="hero-anim-badge inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/90 shadow-xs max-w-full"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-[#E11D48] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E11D48]" />
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono font-semibold tracking-[0.08em] sm:tracking-[0.12em] uppercase text-[#0F172A] leading-snug">
                PUGARCH TECHNOLOGY • ISO 9001, 20000-1 &amp; 27001 CERTIFIED • NAGPUR &amp; MUMBAI
              </span>
            </div>

            {/* Primary H1 Headline — Multi-Directional Editorial Reveal */}
            <h1
              style={{ fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif' }}
              className="mt-5 sm:mt-6 font-extrabold text-3xl sm:text-5xl lg:text-[56px] text-[#0F172A] tracking-[-0.025em] leading-[1.08] sm:leading-[1.06]"
            >
              {HERO_HEADLINE_LINES.map((line) => (
                <span
                  key={line.text}
                  className={
                    line.masked ? 'block overflow-hidden pb-[0.08em] -mb-[0.08em]' : 'block'
                  }
                >
                  <span
                    style={{ animationDelay: `${line.delayMs}ms` }}
                    className={`${line.animClass} block ${line.className ?? ''}`}
                  >
                    {line.text}
                  </span>
                </span>
              ))}
            </h1>

            {/* Answer-First Subheadline */}
            <p
              style={{ animationDelay: '600ms' }}
              className="hero-anim-sub mt-5 max-w-xl text-base sm:text-lg text-[#475569] leading-relaxed"
            >
              We architect enterprise-grade software, AI-driven platforms, and scalable digital
              infrastructure for global leaders.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 sm:mt-8 w-full sm:w-auto flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <button
                type="button"
                style={{ animationDelay: '720ms' }}
                onClick={() => onNavigate('talk-to-us')}
                className="hero-anim-btn-left group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F172A] hover:bg-[#2563EB] text-white text-sm font-semibold shadow-[0_10px_24px_-6px_rgba(15,23,42,0.28)] hover:shadow-[0_14px_30px_-6px_rgba(37,99,235,0.38)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Request a Demo</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                style={{ animationDelay: '720ms' }}
                onClick={onExploreSolutions}
                className="hero-anim-btn-right group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/95 backdrop-blur-xs border border-[#CBD5E1] hover:border-[#0F172A] hover:bg-white text-[#0F172A] text-sm font-semibold shadow-xs hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <span>Explore Platforms</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#475569] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Architectural Trust & Capability Strip */}
            <div className="mt-9 pt-6 border-t border-slate-200/80 w-full max-w-xl grid grid-cols-3 gap-4 sm:gap-6">
              <div className="hero-anim-stat" style={{ animationDelay: '850ms' }}>
                <div className="font-mono text-sm sm:text-base font-bold text-[#0F172A]">15+</div>
                <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                  Enterprise &amp; GovTech Deployments
                </div>
              </div>
              <div className="hero-anim-stat" style={{ animationDelay: '930ms' }}>
                <div className="font-mono text-sm sm:text-base font-bold text-[#2563EB]">ISO Certified</div>
                <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                  9001 · 20000-1 · 27001
                </div>
              </div>
              <div className="hero-anim-stat" style={{ animationDelay: '1010ms' }}>
                <div className="font-mono text-sm sm:text-base font-bold text-[#BC1823]">GIS · AI · ERP</div>
                <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                  Offline-First Field Stack
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Centered Interactive 3D Matrix & Orbit Badge */}
          <div className="flex flex-col items-center justify-center w-full">
            <div className="relative w-full h-[310px] sm:h-[460px] lg:h-[min(62vh,580px)] xl:h-[min(68vh,640px)] flex items-center justify-center">
              {/* Ambient Stage Aura behind 3D Sculpture */}
              <div
                className="pointer-events-none absolute inset-0 m-auto w-[340px] sm:w-[440px] lg:w-[520px] aspect-square rounded-full opacity-60 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle at 45% 45%, rgba(37, 99, 235, 0.14), rgba(93, 41, 125, 0.08) 45%, rgba(225, 29, 72, 0.05) 70%, transparent 80%)',
                }}
                aria-hidden="true"
              />

              {/* Interactive 3D WebGL Sculpture Layer */}
              <div
                ref={canvasMountRef}
                className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing"
                aria-hidden="true"
              />
            </div>

            {/* Subtle Interactive 3D Hint */}
            <div className="pointer-events-none mt-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/80 text-[11px] font-mono text-slate-500 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" aria-hidden="true" />
              <span>Drag to orbit · Interactive 3D Matrix</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
