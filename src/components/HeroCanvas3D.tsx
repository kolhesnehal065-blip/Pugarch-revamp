'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface HeroCanvas3DProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

const BLOCK_COUNT = 64;
const PACKET_COUNT = 12;
const SPARK_POOL_SIZE = 48;
const FORMATION_DURATION_SEC = 5.5;

const COLOR_CERAMIC_WHITE = new THREE.Color('#FFFFFF');
const COLOR_CERAMIC_SLATE = new THREE.Color('#E2E8F0');
const COLOR_ROYAL_BLUE = new THREE.Color('#2563EB');
const COLOR_CRIMSON = new THREE.Color('#E11D48');

export function HeroCanvas3D({ sectionRef }: HeroCanvas3DProps) {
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
    const isNarrowViewport = window.innerWidth < 768;

    // Cap DPR to avoid 4x fragment fill-rate overhead on high-DPI displays
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isNarrowViewport ? 1 : 1.5));
    renderer.shadowMap.enabled = false;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.pointerEvents = 'auto';
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
    camera.position.set(0, 2.6, 10.2);
    camera.lookAt(0, 0, 0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.rotateSpeed = 0.72;
    renderer.domElement.style.touchAction = 'pan-y';

    // Clean 3-point studio lighting rig (no real-time shadow map pass)
    const hemiLight = new THREE.HemisphereLight('#FFFFFF', '#CBD5E1', 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.4);
    keyLight.position.set(6, 9, 7);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#CBD5E1', 0.55);
    fillLight.position.set(-6, 3, -4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight('#93C5FD', 0.35);
    rimLight.position.set(0, -4, -6);
    scene.add(rimLight);

    // Root assembly centered in the scoped right-half canvas on desktop and lower-center on mobile
    const assembly = new THREE.Group();
    scene.add(assembly);

    const baseAssemblyPos = new THREE.Vector3(0, -0.1, 0);
    let mountRect = mount.getBoundingClientRect();
    let rectDirty = false;
    let isPointerInside = false;

    const updateFraming = () => {
      mountRect = mount.getBoundingClientRect();
      rectDirty = false;
      const w = Math.max(1, mountRect.width);
      const h = Math.max(1, mountRect.height);
      const viewportW = window.innerWidth;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, viewportW < 768 ? 1 : 1.5));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      if (viewportW >= 1024) {
        baseAssemblyPos.set(0, -0.1, 0);
        assembly.scale.setScalar(1);
      } else if (viewportW >= 640) {
        baseAssemblyPos.set(0, -1.35, -0.8);
        assembly.scale.setScalar(0.76);
      } else {
        baseAssemblyPos.set(0, -1.5, -0.8);
        assembly.scale.setScalar(0.66);
      }
      if (!isPointerInside) {
        assembly.position.copy(baseAssemblyPos);
      }
    };

    // InstancedMesh for all 64 architectural blocks (1 draw call instead of 128+)
    const blockGeo = new THREE.BoxGeometry(0.38, 0.68, 0.38);
    const blockMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.4,
      metalness: 0.08,
    });
    const instancedBlocks = new THREE.InstancedMesh(blockGeo, blockMat, BLOCK_COUNT);
    instancedBlocks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    instancedBlocks.frustumCulled = false;
    assembly.add(instancedBlocks);

    interface BlockItem {
      baseColor: THREE.Color;
      lastColor: THREE.Color;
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
    const dummy = new THREE.Object3D();

    for (let i = 0; i < BLOCK_COUNT; i++) {
      const gx = i % 8;
      const gz = Math.floor(i / 8);
      const isCenter = gx >= 3 && gx <= 4 && gz >= 3 && gz <= 4;
      const baseColor = (gx + gz) % 2 === 0 ? COLOR_CERAMIC_WHITE : COLOR_CERAMIC_SLATE;
      const initPos = new THREE.Vector3((gx - 3.5) * 0.54, 0, (gz - 3.5) * 0.54);

      dummy.position.copy(initPos);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      instancedBlocks.setMatrixAt(i, dummy.matrix);
      instancedBlocks.setColorAt(i, baseColor);

      blocks.push({
        baseColor,
        lastColor: baseColor,
        isCore: isCenter,
        gx,
        gz,
        currentPos: initPos,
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
    instancedBlocks.instanceMatrix.needsUpdate = true;
    if (instancedBlocks.instanceColor) {
      instancedBlocks.instanceColor.needsUpdate = true;
    }

    // Central Geometric Core (Red Octahedron)
    const coreGeo = new THREE.OctahedronGeometry(0.36, 0);
    const coreEdgeGeo = new THREE.EdgesGeometry(coreGeo);
    const edgeMat = new THREE.LineBasicMaterial({
      color: '#64748B',
      transparent: true,
      opacity: 0.14,
    });
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#E11D48',
      emissive: '#BE123C',
      emissiveIntensity: 0.14,
      roughness: 0.3,
      metalness: 0.12,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    const coreEdges = new THREE.LineSegments(coreEdgeGeo, edgeMat);
    coreMesh.add(coreEdges);
    assembly.add(coreMesh);

    // 3 Tilted Orbital Telemetry Rings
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
      const geo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 6, 72);
      const mesh = new THREE.Mesh(geo, ringMat);
      mesh.rotation.set(cfg.tiltX, 0, cfg.tiltZ);
      assembly.add(mesh);
      rings.push({ mesh, geo, speed: cfg.speed });
    }

    // 12 Autonomous Data-Packet Pulses via a single InstancedMesh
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
    const packetMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.3,
      metalness: 0.12,
    });
    const instancedPackets = new THREE.InstancedMesh(packetGeo, packetMat, PACKET_COUNT);
    instancedPackets.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    instancedPackets.frustumCulled = false;
    assembly.add(instancedPackets);

    const packets: {
      curveIdx: number;
      phase: number;
      speed: number;
      rotX: number;
      rotY: number;
    }[] = [];
    for (let i = 0; i < PACKET_COUNT; i++) {
      instancedPackets.setColorAt(i, i % 2 === 0 ? COLOR_ROYAL_BLUE : COLOR_CRIMSON);
      packets.push({
        curveIdx: i % splineCurves.length,
        phase: (i / PACKET_COUNT) % 1,
        speed: 0.11 + (i % 3) * 0.025,
        rotX: 0,
        rotY: 0,
      });
    }
    if (instancedPackets.instanceColor) {
      instancedPackets.instanceColor.needsUpdate = true;
    }

    // 48 Spark Particles via a single InstancedMesh (inactive sparks collapsed to zero scale)
    const sparkGeo = new THREE.OctahedronGeometry(0.052, 0);
    const sparkMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });
    const instancedSparks = new THREE.InstancedMesh(sparkGeo, sparkMat, SPARK_POOL_SIZE);
    instancedSparks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    instancedSparks.frustumCulled = false;
    assembly.add(instancedSparks);

    const zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
    const sparks: {
      pos: THREE.Vector3;
      vel: THREE.Vector3;
      life: number;
      maxLife: number;
      active: boolean;
    }[] = [];
    for (let i = 0; i < SPARK_POOL_SIZE; i++) {
      instancedSparks.setMatrixAt(i, zeroMatrix);
      instancedSparks.setColorAt(i, i % 2 === 0 ? COLOR_CRIMSON : COLOR_ROYAL_BLUE);
      sparks.push({
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 0.5,
        active: false,
      });
    }
    instancedSparks.instanceMatrix.needsUpdate = true;
    if (instancedSparks.instanceColor) {
      instancedSparks.instanceColor.needsUpdate = true;
    }

    // O(1) mathematical plane intersection (no mesh-list raycasting)
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(0, 0);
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
    const sparkQuat = new THREE.Quaternion();
    const sparkScale = new THREE.Vector3();
    const sparkMatrix = new THREE.Matrix4();
    const packetPos = new THREE.Vector3();
    const targetVec = new THREE.Vector3();
    const UP_VEC = new THREE.Vector3(0, 1, 0);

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
    let activeSparkCount = 0;

    updateFraming();

    const handleScroll = () => {
      rectDirty = true;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      if (rectDirty) {
        mountRect = mount.getBoundingClientRect();
        rectDirty = false;
      }
      if (mountRect.width <= 0 || mountRect.height <= 0) return;

      const ndcX = ((e.clientX - mountRect.left) / mountRect.width) * 2 - 1;
      const ndcY = -(((e.clientY - mountRect.top) / mountRect.height) * 2 - 1);
      pointerNDC.set(
        Math.max(-1.5, Math.min(1.5, ndcX)),
        Math.max(-1.5, Math.min(1.5, ndcY))
      );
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

    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let elapsed = 0;
    let lastTime = performance.now();

    const updateScene = (t: number, dt: number) => {
      controls.update();

      // Whole-structure 3D magnetic follow & damped cursor tilt
      const followAlpha = reducedMotion ? 1 : 1 - Math.exp(-5.5 * dt);
      const clampedX = Math.max(-1, Math.min(1, pointerNDC.x));
      const clampedY = Math.max(-1, Math.min(1, pointerNDC.y));
      const targetPanX = isPointerInside ? clampedX * 0.55 : 0;
      const targetPanY = isPointerInside ? clampedY * 0.4 : 0;
      const targetPanZ = isPointerInside
        ? (1 - Math.min(1, Math.hypot(clampedX, clampedY) * 0.35)) * 0.28
        : 0;
      targetAssemblyPos.set(
        baseAssemblyPos.x + targetPanX,
        baseAssemblyPos.y + targetPanY,
        baseAssemblyPos.z + targetPanZ
      );
      assembly.position.lerp(targetAssemblyPos, followAlpha);

      const tiltAlpha = reducedMotion ? 1 : 1 - Math.exp(-6.5 * dt);
      const targetTiltX = isPointerInside ? -clampedY * 0.32 : 0;
      const targetTiltY = isPointerInside ? clampedX * 0.42 : 0;
      const targetTiltZ = isPointerInside ? -clampedX * 0.09 : 0;

      currentTiltX = THREE.MathUtils.lerp(currentTiltX, targetTiltX, tiltAlpha);
      currentTiltY = THREE.MathUtils.lerp(currentTiltY, targetTiltY, tiltAlpha);
      currentTiltZ = THREE.MathUtils.lerp(currentTiltZ, targetTiltZ, tiltAlpha);

      assembly.rotation.x = currentTiltX;
      assembly.rotation.y = t * 0.12 + currentTiltY;
      assembly.rotation.z = currentTiltZ;
      assembly.updateMatrixWorld();

      ringVelocityBoost *= Math.exp(-2.6 * dt);
      coreEnergy *= Math.exp(-3.2 * dt);

      // O(1) cursor force-field projection onto camera-facing plane through assembly center
      let hasRipplePoint = false;
      if (isPointerInside && !reducedMotion) {
        assembly.getWorldPosition(assemblyWorldPos);
        camera.getWorldDirection(cameraDir);
        ripplePlane.setFromNormalAndCoplanarPoint(cameraDir, assemblyWorldPos);
        raycaster.setFromCamera(pointerNDC, camera);
        hasRipplePoint = raycaster.ray.intersectPlane(ripplePlane, rippleWorldPoint) !== null;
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

      // Central red octahedron core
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

      // Update 64 instanced blocks
      let colorsDirty = false;
      const FORCE_RADIUS = 2.15;
      const FORCE_RADIUS_SQ = FORCE_RADIUS * FORCE_RADIUS;

      for (let i = 0; i < BLOCK_COUNT; i++) {
        const b = blocks[i];
        let tx = 0;
        let ty = 0;
        let tz = 0;
        let tScaleY = 1;
        let tScaleXZ = 1;
        let tRotY = 0;
        let activeColor = b.baseColor;

        if (formationIdx === 0) {
          // Formation A: Spatial GIS Terrain
          tx = (b.gx - 3.5) * 0.54;
          tz = (b.gz - 3.5) * 0.54;
          const wave =
            Math.sin(b.gx * 0.62 + t * 1.15) * 0.65 +
            Math.cos(b.gz * 0.58 - t * 0.9) * 0.55;
          ty = wave * 0.45;
          tScaleY = Math.max(0.45, 1.05 + wave * 0.65);
          if (wave > 0.68) {
            activeColor = COLOR_ROYAL_BLUE;
          }
        } else if (formationIdx === 1) {
          // Formation B: Modular Enterprise Stack (4x4x4)
          const col = i % 4;
          const row = Math.floor(i / 4) % 4;
          const layer = Math.floor(i / 16);
          tx = (col - 1.5) * 0.82;
          tz = (row - 1.5) * 0.82;
          const piston = Math.sin(t * 1.45 + col * 0.7 + row * 0.5 + layer * 0.9) * 0.24;
          ty = (layer - 1.5) * 0.84 + piston;
          tScaleY = 0.92 + Math.abs(piston) * 0.4;
          if (b.isCore || (layer === 2 && (col + row) % 3 === 0)) {
            activeColor = COLOR_CRIMSON;
          }
        } else {
          // Formation C: Helix Network Matrix
          const strand = i % 2;
          const step = Math.floor(i / 2);
          const angle = (step / 32) * Math.PI * 2 + strand * Math.PI + t * 0.25;
          const radius = 2.05 + Math.sin(step * 0.4 + t) * 0.14;
          tx = Math.cos(angle) * radius;
          tz = Math.sin(angle) * radius;
          ty = (step / 31 - 0.5) * 3.1 + Math.sin(angle * 2) * 0.25;
          tScaleY = 0.78;
          tRotY = -angle;
          if (step % 7 === 0) {
            activeColor = strand === 0 ? COLOR_ROYAL_BLUE : COLOR_CRIMSON;
          }
        }

        // 3D Cursor Force Field
        let targetRipple = 0;
        let distToCursor = FORCE_RADIUS;
        if (rippleStrength > 0.01) {
          const distSq = b.currentPos.distanceToSquared(rippleLocalPoint);
          if (distSq < FORCE_RADIUS_SQ) {
            distToCursor = Math.sqrt(distSq);
            targetRipple = Math.pow(1 - distToCursor / FORCE_RADIUS, 1.4) * rippleStrength;
          }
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
            activeColor = i % 2 === 0 ? COLOR_ROYAL_BLUE : COLOR_CRIMSON;
          }
        } else {
          dispTarget.set(0, 0, 0);
        }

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

        dummy.position.copy(b.currentPos).add(b.dispPos);
        dummy.scale.set(b.currentScaleXZ, b.currentScaleY, b.currentScaleXZ);
        dummy.rotation.set(b.dispRotX, b.currentRotY, b.dispRotZ);
        dummy.updateMatrix();
        instancedBlocks.setMatrixAt(i, dummy.matrix);

        if (b.lastColor !== activeColor) {
          b.lastColor = activeColor;
          instancedBlocks.setColorAt(i, activeColor);
          colorsDirty = true;
        }
      }
      instancedBlocks.instanceMatrix.needsUpdate = true;
      if (colorsDirty && instancedBlocks.instanceColor) {
        instancedBlocks.instanceColor.needsUpdate = true;
      }

      // Orbital telemetry rings
      const ringAccel = 1 + ringVelocityBoost * 4.8;
      for (const r of rings) {
        r.mesh.rotation.y += r.speed * ringAccel * dt;
      }
      ringMat.opacity = 0.12 + Math.min(0.18, ringVelocityBoost * 0.14);

      // Spawn & update instanced sparks
      let sparksDirty = false;
      if (pendingSparks > 0 && !reducedMotion) {
        for (let i = 0; i < SPARK_POOL_SIZE && pendingSparks > 0; i++) {
          const s = sparks[i];
          if (!s.active) {
            s.active = true;
            activeSparkCount++;
            s.life = 0;
            s.maxLife = 0.42 + Math.random() * 0.34;
            s.pos.copy(coreMesh.position);
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const speed = 2.8 + Math.random() * 2.8;
            s.vel.set(
              Math.sin(phi) * Math.cos(theta) * speed,
              Math.sin(phi) * Math.sin(theta) * speed,
              Math.cos(phi) * speed
            );
            pendingSparks--;
            sparksDirty = true;
          }
        }
        pendingSparks = 0;
      }

      if (activeSparkCount > 0) {
        const sparkDrag = Math.exp(-1.8 * dt);
        for (let i = 0; i < SPARK_POOL_SIZE; i++) {
          const s = sparks[i];
          if (!s.active) continue;
          s.life += dt;
          if (s.life >= s.maxLife) {
            s.active = false;
            activeSparkCount--;
            instancedSparks.setMatrixAt(i, zeroMatrix);
            sparksDirty = true;
            continue;
          }
          const progress = s.life / s.maxLife;
          s.pos.addScaledVector(s.vel, dt);
          s.vel.multiplyScalar(sparkDrag);
          if (s.vel.lengthSq() > 0.0001) {
            sparkDir.copy(s.vel).normalize();
            sparkQuat.setFromUnitVectors(UP_VEC, sparkDir);
          } else {
            sparkQuat.identity();
          }
          const taper = 1 - progress * progress;
          sparkScale.set(taper * 0.85, taper * 2.2, taper * 0.85);
          sparkMatrix.compose(s.pos, sparkQuat, sparkScale);
          instancedSparks.setMatrixAt(i, sparkMatrix);
          sparksDirty = true;
        }
      }
      if (sparksDirty) {
        instancedSparks.instanceMatrix.needsUpdate = true;
      }

      // Floating instanced data packets using fast getPoint(u) instead of arc-length getPointAt(u)
      const packetSwirlMult = 1 + coreEnergy * 3.8 + ringVelocityBoost * 1.4;
      for (let i = 0; i < PACKET_COUNT; i++) {
        const p = packets[i];
        p.phase = (p.phase + p.speed * packetSwirlMult * dt) % 1;
        const u = Math.min(0.999999, Math.max(0, p.phase < 0 ? p.phase + 1 : p.phase));
        splineCurves[p.curveIdx].getPoint(u, packetPos);
        if (rippleStrength > 0.01 && !reducedMotion) {
          packetPos.lerp(rippleLocalPoint, 0.24 * rippleStrength);
        }
        p.rotX += 1.4 * packetSwirlMult * dt;
        p.rotY += 1.1 * packetSwirlMult * dt;
        dummy.position.copy(packetPos);
        dummy.rotation.set(p.rotX, p.rotY, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        instancedPackets.setMatrixAt(i, dummy.matrix);
      }
      instancedPackets.instanceMatrix.needsUpdate = true;
    };

    const renderLoop = (now: number) => {
      if (!isVisible || !isTabVisible) {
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

    const startLoopIfActive = () => {
      if (isVisible && isTabVisible && !reducedMotion && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    if (reducedMotion) {
      updateScene(0.5, 1);
      renderer.render(scene, camera);
    } else {
      startLoopIfActive();
    }

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        startLoopIfActive();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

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
        if (isVisible) {
          startLoopIfActive();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(section);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      ro.disconnect();
      io.disconnect();

      controls.dispose();
      instancedBlocks.dispose();
      instancedPackets.dispose();
      instancedSparks.dispose();
      blockGeo.dispose();
      coreGeo.dispose();
      coreEdgeGeo.dispose();
      packetGeo.dispose();
      sparkGeo.dispose();
      for (const r of rings) {
        r.geo.dispose();
      }
      blockMat.dispose();
      coreMat.dispose();
      edgeMat.dispose();
      ringMat.dispose();
      packetMat.dispose();
      sparkMat.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [sectionRef]);

  return (
    <div
      ref={canvasMountRef}
      className="pointer-events-auto cursor-grab active:cursor-grabbing absolute inset-0 lg:left-[38%] lg:w-[62%] z-0 h-full"
      aria-hidden="true"
    />
  );
}
