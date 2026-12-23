'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createSoftGlowTexture } from './particleTexture';
import { ResponsiveTier, ThreeSectionCanvas } from './ThreeSectionCanvas';

const BRAND_PURPLE = new THREE.Color('#6C44D9');
const BRAND_RED = new THREE.Color('#6C44D9');
const SLATE_ACCENT = new THREE.Color('#64748B');

function FooterTelemetryScene({ tier }: { tier: ResponsiveTier }) {
  const { viewport, pointer } = useThree();
  const groupRef = useRef<THREE.Group>(null);

  const cols = tier.isMobile ? 20 : tier.isTablet ? 30 : 42;
  const rows = tier.isMobile ? 8 : 12;
  const nodeCount = tier.isMobile ? 22 : tier.isTablet ? 34 : 48;

  const spriteTexture = useMemo(() => createSoftGlowTexture(64), []);

  useEffect(() => {
    return () => {
      spriteTexture.dispose();
    };
  }, [spriteTexture]);

  // Undulating GIS topographic wireframe plane + vertex-colored survey points
  const { planeGeom, basePositions, nodeGeom, nodeMeta } = useMemo(() => {
    const width = Math.max(viewport.width * 1.35, 18);
    const depth = 7.5;

    const pGeom = new THREE.PlaneGeometry(width, depth, cols, rows);
    pGeom.rotateX(-Math.PI * 0.42);

    const posAttr = pGeom.attributes.position as THREE.BufferAttribute;
    const base = new Float32Array(posAttr.array.length);
    base.set(posAttr.array as Float32Array);

    const colors = new Float32Array(posAttr.count * 3);
    const temp = new THREE.Color();
    for (let i = 0; i < posAttr.count; i++) {
      const u = (posAttr.getX(i) / width) + 0.5;
      if (u < 0.5) {
        temp.copy(BRAND_PURPLE).lerp(SLATE_ACCENT, u * 2);
      } else {
        temp.copy(SLATE_ACCENT).lerp(BRAND_RED, (u - 0.5) * 2);
      }
      colors[i * 3] = temp.r;
      colors[i * 3 + 1] = temp.g;
      colors[i * 3 + 2] = temp.b;
    }
    pGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Floating telemetry beacon particles above the grid
    const nPositions = new Float32Array(nodeCount * 3);
    const nColors = new Float32Array(nodeCount * 3);
    const meta: {
      baseX: number;
      baseY: number;
      baseZ: number;
      speed: number;
      phase: number;
      amp: number;
    }[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const bx = (Math.random() - 0.5) * width * 0.92;
      const by = (Math.random() - 0.35) * Math.max(viewport.height * 0.75, 4.2);
      const bz = -0.5 - Math.random() * 4.5;

      nPositions[i * 3] = bx;
      nPositions[i * 3 + 1] = by;
      nPositions[i * 3 + 2] = bz;

      meta.push({
        baseX: bx,
        baseY: by,
        baseZ: bz,
        speed: 0.35 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        amp: 0.14 + Math.random() * 0.24,
      });

      const pick = i % 3 === 0 ? BRAND_RED : i % 2 === 0 ? BRAND_PURPLE : SLATE_ACCENT;
      nColors[i * 3] = pick.r;
      nColors[i * 3 + 1] = pick.g;
      nColors[i * 3 + 2] = pick.b;
    }

    const nGeom = new THREE.BufferGeometry();
    const nPosAttr = new THREE.BufferAttribute(nPositions, 3);
    nPosAttr.setUsage(THREE.DynamicDrawUsage);
    nGeom.setAttribute('position', nPosAttr);
    nGeom.setAttribute('color', new THREE.BufferAttribute(nColors, 3));

    return {
      planeGeom: pGeom,
      basePositions: base,
      nodeGeom: nGeom,
      nodeMeta: meta,
    };
  }, [cols, rows, nodeCount, viewport.width, viewport.height]);

  useEffect(() => {
    return () => {
      planeGeom.dispose();
      nodeGeom.dispose();
    };
  }, [planeGeom, nodeGeom]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    // Subtle pointer-reactive tilt
    if (groupRef.current) {
      const targetRotY = pointer.x * 0.045;
      const targetRotX = -pointer.y * 0.025;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * Math.min(1, delta * 2.5);
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * Math.min(1, delta * 2.5);
    }

    // Animate GIS topographic wave
    const posAttr = planeGeom.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < posAttr.count; i++) {
      const i3 = i * 3;
      const bx = basePositions[i3];
      const by = basePositions[i3 + 1];
      const bz = basePositions[i3 + 2];

      const wave =
        Math.sin(bx * 0.42 + t * 0.55) * 0.22 +
        Math.cos(bz * 0.65 - t * 0.4) * 0.16;

      arr[i3 + 1] = by + wave;
    }
    posAttr.needsUpdate = true;

    // Animate floating telemetry nodes
    const nPosAttr = nodeGeom.attributes.position as THREE.BufferAttribute;
    const nArr = nPosAttr.array as Float32Array;
    for (let i = 0; i < nodeCount; i++) {
      const m = nodeMeta[i];
      const i3 = i * 3;
      nArr[i3] = m.baseX + Math.cos(t * m.speed * 0.6 + m.phase) * (m.amp * 0.8);
      nArr[i3 + 1] = m.baseY + Math.sin(t * m.speed + m.phase) * m.amp;
      nArr[i3 + 2] = m.baseZ;
    }
    nPosAttr.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      {/* Topographic Wireframe Mesh */}
      <mesh geometry={planeGeom} position={[0, -1.65, -2.2]}>
        <meshBasicMaterial
          wireframe
          vertexColors
          transparent
          opacity={tier.isMobile ? 0.1 : 0.14}
          depthWrite={false}
        />
      </mesh>

      {/* Topographic Lattice Nodes */}
      <points geometry={planeGeom} position={[0, -1.65, -2.2]}>
        <pointsMaterial
          map={spriteTexture}
          size={tier.isMobile ? 0.08 : 0.095}
          vertexColors
          transparent
          opacity={tier.isMobile ? 0.24 : 0.34}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Floating Telemetry Beacons */}
      <points geometry={nodeGeom}>
        <pointsMaterial
          map={spriteTexture}
          size={tier.isMobile ? 0.18 : 0.22}
          vertexColors
          transparent
          opacity={0.45}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export function FooterTelemetryBackground() {
  return (
    <ThreeSectionCanvas cameraPosition={[0, 0.4, 9]} fov={46}>
      {(tier) => <FooterTelemetryScene tier={tier} />}
    </ThreeSectionCanvas>
  );
}
