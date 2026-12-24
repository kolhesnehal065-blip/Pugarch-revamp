'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createSoftGlowTexture } from './particleTexture';
import { ResponsiveTier, ThreeSectionCanvas } from './ThreeSectionCanvas';

const PATH_COLORS = ['#3B82F6', '#C4535E', '#C4535E', '#60A5FA', '#C4535E', '#C7BEC2'];

function ServicesPathwaysScene({ tier }: { tier: ResponsiveTier }) {
  const { viewport } = useThree();
  const groupRef = useRef<THREE.Group>(null);

  const pathCount = tier.isMobile ? 3 : tier.isTablet ? 4 : 6;
  const particleCount = tier.isMobile ? 42 : tier.isTablet ? 72 : 120;

  const spriteTexture = useMemo(() => createSoftGlowTexture(64), []);

  useEffect(() => {
    return () => {
      spriteTexture.dispose();
    };
  }, [spriteTexture]);

  const { curves, tubeGeometries, pointsGeom, particleMeta, tempVec } = useMemo(() => {
    const halfW = Math.max(viewport.width * 0.68, 8.5);
    const halfH = Math.max(viewport.height * 0.45, 3.2);

    const builtCurves: THREE.CatmullRomCurve3[] = [];
    const builtTubes: THREE.TubeGeometry[] = [];

    for (let i = 0; i < pathCount; i++) {
      const norm = i / (pathCount - 1) - 0.5;
      const baseY = norm * halfH * 1.45;
      const zLayer = -1.2 - (i % 3) * 0.75;
      const waveAmp = 0.85 + (i % 2) * 0.45;
      const dir = i % 2 === 0 ? 1 : -1;

      const pts = [
        new THREE.Vector3(-halfW * 1.15, baseY - waveAmp * 0.4 * dir, zLayer),
        new THREE.Vector3(-halfW * 0.45, baseY + waveAmp * dir, zLayer + 0.4),
        new THREE.Vector3(0, baseY - waveAmp * 0.55 * dir, zLayer - 0.25),
        new THREE.Vector3(halfW * 0.48, baseY + waveAmp * 0.85 * dir, zLayer + 0.3),
        new THREE.Vector3(halfW * 1.15, baseY - waveAmp * 0.2 * dir, zLayer),
      ];

      const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
      builtCurves.push(curve);

      const tube = new THREE.TubeGeometry(
        curve,
        tier.isMobile ? 44 : 76,
        tier.isMobile ? 0.016 : 0.018,
        6,
        false
      );
      builtTubes.push(tube);
    }

    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const meta: { curveIdx: number; t: number; speed: number; radialOffset: number; phase: number }[] = [];

    for (let i = 0; i < particleCount; i++) {
      const curveIdx = i % pathCount;
      const t = Math.random();
      const speed = 0.055 + Math.random() * 0.075;
      const radialOffset = (Math.random() - 0.5) * 0.14;
      const phase = Math.random() * Math.PI * 2;
      meta.push({ curveIdx, t, speed, radialOffset, phase });

      const color = new THREE.Color(PATH_COLORS[curveIdx % PATH_COLORS.length]);
      pColors[i * 3] = color.r;
      pColors[i * 3 + 1] = color.g;
      pColors[i * 3 + 2] = color.b;
    }

    const pGeom = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(pPositions, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    pGeom.setAttribute('position', posAttr);
    pGeom.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

    return {
      curves: builtCurves,
      tubeGeometries: builtTubes,
      pointsGeom: pGeom,
      particleMeta: meta,
      tempVec: new THREE.Vector3(),
    };
  }, [pathCount, particleCount, viewport.width, viewport.height, tier.isMobile]);

  useEffect(() => {
    return () => {
      tubeGeometries.forEach((g) => g.dispose());
      pointsGeom.dispose();
    };
  }, [tubeGeometries, pointsGeom]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const elapsed = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(elapsed * 0.35) * 0.12;
    }

    const posAttr = pointsGeom.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < particleCount; i++) {
      const m = particleMeta[i];
      m.t = (m.t + m.speed * delta) % 1;
      curves[m.curveIdx].getPointAt(m.t, tempVec);

      const i3 = i * 3;
      arr[i3] = tempVec.x;
      arr[i3 + 1] = tempVec.y + Math.sin(elapsed * 1.4 + m.phase) * m.radialOffset;
      arr[i3 + 2] = tempVec.z + Math.cos(elapsed * 1.1 + m.phase) * (m.radialOffset * 0.5);
    }

    posAttr.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      {tubeGeometries.map((geom, idx) => (
        <mesh key={idx} geometry={geom}>
          <meshBasicMaterial
            color={PATH_COLORS[idx % PATH_COLORS.length]}
            transparent
            opacity={0.16}
            depthWrite={false}
          />
        </mesh>
      ))}
      <points geometry={pointsGeom}>
        <pointsMaterial
          size={tier.isMobile ? 0.17 : 0.21}
          map={spriteTexture}
          vertexColors
          transparent
          opacity={0.78}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function ServicesPathwaysBackground() {
  return (
    <ThreeSectionCanvas cameraPosition={[0, 0, 10]} fov={45}>
      {(tier) => <ServicesPathwaysScene tier={tier} />}
    </ThreeSectionCanvas>
  );
}
