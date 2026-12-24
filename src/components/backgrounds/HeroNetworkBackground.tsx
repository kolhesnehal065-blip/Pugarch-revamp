'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { createSoftGlowTexture } from './particleTexture';
import { ResponsiveTier, ThreeSectionCanvas } from './ThreeSectionCanvas';

const PALETTE = [
  new THREE.Color('#3B82F6'), // soft blue
  new THREE.Color('#6366F1'), // indigo
  new THREE.Color('#8B5CF6'), // subtle violet
  new THREE.Color('#60A5FA'), // sky blue
];

interface NetworkSceneProps {
  tier: ResponsiveTier;
}

function HeroNetworkScene({ tier }: NetworkSceneProps) {
  const { viewport } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  const nodeCount = tier.isMobile ? 22 : tier.isTablet ? 36 : 54;
  const maxDistance = tier.isMobile ? 3.2 : 3.6;
  const maxLines = (nodeCount * (nodeCount - 1)) / 2;

  const spriteTexture = useMemo(() => createSoftGlowTexture(64), []);

  useEffect(() => {
    return () => {
      spriteTexture.dispose();
    };
  }, [spriteTexture]);

  useEffect(() => {
    if (tier.isMobile) return;
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.active = true;
    };
    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [tier.isMobile]);

  const sim = useMemo(() => {
    const spreadX = Math.max(viewport.width * 0.62, 7.5);
    const spreadY = Math.max(viewport.height * 0.58, 4.8);
    const spreadZ = 3.6;

    const positions = new Float32Array(nodeCount * 3);
    const velocities = new Float32Array(nodeCount * 3);
    const phases = new Float32Array(nodeCount);
    const nodeColors = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * spreadX * 2;
      positions[i3 + 1] = (Math.random() - 0.5) * spreadY * 2;
      positions[i3 + 2] = (Math.random() - 0.5) * spreadZ * 2;

      velocities[i3] = (Math.random() - 0.5) * 0.24;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.2;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.14;
      phases[i] = Math.random() * Math.PI * 2;

      const c = PALETTE[i % PALETTE.length];
      nodeColors[i3] = c.r;
      nodeColors[i3 + 1] = c.g;
      nodeColors[i3 + 2] = c.b;
    }

    const linePositions = new Float32Array(maxLines * 6);
    const lineColors = new Float32Array(maxLines * 6);

    const pointsGeom = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    pointsGeom.setAttribute('position', posAttr);
    pointsGeom.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

    const linesGeom = new THREE.BufferGeometry();
    const linePosAttr = new THREE.BufferAttribute(linePositions, 3);
    linePosAttr.setUsage(THREE.DynamicDrawUsage);
    const lineColAttr = new THREE.BufferAttribute(lineColors, 3);
    lineColAttr.setUsage(THREE.DynamicDrawUsage);
    linesGeom.setAttribute('position', linePosAttr);
    linesGeom.setAttribute('color', lineColAttr);
    linesGeom.setDrawRange(0, 0);

    return {
      spreadX,
      spreadY,
      spreadZ,
      positions,
      velocities,
      phases,
      nodeColors,
      linePositions,
      lineColors,
      pointsGeom,
      linesGeom,
    };
  }, [nodeCount, maxLines, viewport.width, viewport.height]);

  useEffect(() => {
    return () => {
      sim.pointsGeom.dispose();
      sim.linesGeom.dispose();
    };
  }, [sim]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const elapsed = state.clock.elapsedTime;
    const {
      spreadX,
      spreadY,
      spreadZ,
      positions,
      velocities,
      phases,
      nodeColors,
      linePositions,
      lineColors,
      pointsGeom,
      linesGeom,
    } = sim;

    // Subtle parallax rotation on the whole network group
    if (groupRef.current) {
      const targetRotY = pointerRef.current.active ? pointerRef.current.x * 0.08 : 0;
      const targetRotX = pointerRef.current.active ? -pointerRef.current.y * 0.06 : 0;
      groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * Math.min(1, delta * 2.5);
      groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * Math.min(1, delta * 2.5);
    }

    const mouseWorldX = pointerRef.current.x * spreadX * 0.85;
    const mouseWorldY = pointerRef.current.y * spreadY * 0.85;
    const mouseRadiusSq = 9.0;

    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      const phase = phases[i];

      positions[i3] += (velocities[i3] + Math.sin(elapsed * 0.35 + phase) * 0.06) * delta;
      positions[i3 + 1] += (velocities[i3 + 1] + Math.cos(elapsed * 0.3 + phase) * 0.05) * delta;
      positions[i3 + 2] += velocities[i3 + 2] * delta;

      // Soft mouse interaction: gentle radial drift away from cursor
      if (!tier.isMobile && pointerRef.current.active) {
        const dx = positions[i3] - mouseWorldX;
        const dy = positions[i3 + 1] - mouseWorldY;
        const distSq = dx * dx + dy * dy;
        if (distSq < mouseRadiusSq && distSq > 0.001) {
          const factor = (1 - distSq / mouseRadiusSq) * 0.65 * delta;
          positions[i3] += dx * factor;
          positions[i3 + 1] += dy * factor;
        }
      }

      // Soft boundary reflection
      if (positions[i3] > spreadX) {
        positions[i3] = spreadX;
        velocities[i3] *= -1;
      } else if (positions[i3] < -spreadX) {
        positions[i3] = -spreadX;
        velocities[i3] *= -1;
      }

      if (positions[i3 + 1] > spreadY) {
        positions[i3 + 1] = spreadY;
        velocities[i3 + 1] *= -1;
      } else if (positions[i3 + 1] < -spreadY) {
        positions[i3 + 1] = -spreadY;
        velocities[i3 + 1] *= -1;
      }

      if (positions[i3 + 2] > spreadZ) {
        positions[i3 + 2] = spreadZ;
        velocities[i3 + 2] *= -1;
      } else if (positions[i3 + 2] < -spreadZ) {
        positions[i3 + 2] = -spreadZ;
        velocities[i3 + 2] *= -1;
      }
    }

    // Build connecting lines between nearby nodes
    let vertexOffset = 0;
    const maxDistSq = maxDistance * maxDistance;

    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      const ax = positions[i3];
      const ay = positions[i3 + 1];
      const az = positions[i3 + 2];

      for (let j = i + 1; j < nodeCount; j++) {
        const j3 = j * 3;
        const dx = ax - positions[j3];
        const dy = ay - positions[j3 + 1];
        const dz = az - positions[j3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < maxDistSq) {
          const strength = 1 - Math.sqrt(distSq) / maxDistance;
          const intensity = strength * 0.85;

          linePositions[vertexOffset] = ax;
          linePositions[vertexOffset + 1] = ay;
          linePositions[vertexOffset + 2] = az;
          linePositions[vertexOffset + 3] = positions[j3];
          linePositions[vertexOffset + 4] = positions[j3 + 1];
          linePositions[vertexOffset + 5] = positions[j3 + 2];

          // Blend toward white on a light background for subtle, airy lines
          lineColors[vertexOffset] = 1 - (1 - nodeColors[i3]) * intensity;
          lineColors[vertexOffset + 1] = 1 - (1 - nodeColors[i3 + 1]) * intensity;
          lineColors[vertexOffset + 2] = 1 - (1 - nodeColors[i3 + 2]) * intensity;
          lineColors[vertexOffset + 3] = 1 - (1 - nodeColors[j3]) * intensity;
          lineColors[vertexOffset + 4] = 1 - (1 - nodeColors[j3 + 1]) * intensity;
          lineColors[vertexOffset + 5] = 1 - (1 - nodeColors[j3 + 2]) * intensity;

          vertexOffset += 6;
        }
      }
    }

    (pointsGeom.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (linesGeom.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (linesGeom.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    linesGeom.setDrawRange(0, vertexOffset / 3);
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} geometry={sim.pointsGeom}>
        <pointsMaterial
          size={tier.isMobile ? 0.16 : 0.19}
          map={spriteTexture}
          vertexColors
          transparent
          opacity={0.72}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
      <lineSegments ref={linesRef} geometry={sim.linesGeom}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.32}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}

export function HeroNetworkBackground() {
  return (
    <ThreeSectionCanvas cameraPosition={[0, 0, 11]} fov={46}>
      {(tier) => <HeroNetworkScene tier={tier} />}
    </ThreeSectionCanvas>
  );
}
