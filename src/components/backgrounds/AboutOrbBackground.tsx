'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ResponsiveTier, ThreeSectionCanvas } from './ThreeSectionCanvas';

interface MorphRingConfig {
  radius: number;
  tube: number;
  color: string;
  opacity: number;
  tilt: [number, number, number];
  speed: [number, number, number];
  waveFreq: number;
  waveAmp: number;
  phase: number;
}

const RING_CONFIGS: MorphRingConfig[] = [
  {
    radius: 3.15,
    tube: 0.022,
    color: '#C4535E',
    opacity: 0.28,
    tilt: [0.65, 0.25, 0.1],
    speed: [0.06, 0.12, 0.03],
    waveFreq: 3,
    waveAmp: 0.12,
    phase: 0,
  },
  {
    radius: 3.65,
    tube: 0.018,
    color: '#3B82F6',
    opacity: 0.24,
    tilt: [-0.75, 0.55, -0.2],
    speed: [-0.05, 0.09, 0.04],
    waveFreq: 4,
    waveAmp: 0.14,
    phase: 2.1,
  },
  {
    radius: 4.1,
    tube: 0.015,
    color: '#C4535E',
    opacity: 0.2,
    tilt: [0.25, -0.7, 0.4],
    speed: [0.04, -0.07, 0.05],
    waveFreq: 5,
    waveAmp: 0.1,
    phase: 4.2,
  },
];

function MorphingRing({
  config,
  isMobile,
}: {
  config: MorphRingConfig;
  isMobile: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const radialSegments = isMobile ? 10 : 14;
  const tubularSegments = isMobile ? 56 : 96;

  const { geometry, basePositions } = useMemo(() => {
    const geom = new THREE.TorusGeometry(
      config.radius,
      config.tube,
      radialSegments,
      tubularSegments
    );
    const pos = geom.attributes.position as THREE.BufferAttribute;
    const base = new Float32Array(pos.array.length);
    base.set(pos.array as Float32Array);
    return { geometry: geom, basePositions: base };
  }, [config.radius, config.tube, radialSegments, tubularSegments]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const mesh = meshRef.current;
    if (!mesh) return;

    mesh.rotation.x += config.speed[0] * delta;
    mesh.rotation.y += config.speed[1] * delta;
    mesh.rotation.z += config.speed[2] * delta;

    if (isMobile) {
      const pulse = 1 + Math.sin(t * 0.7 + config.phase) * 0.025;
      mesh.scale.setScalar(pulse);
      return;
    }

    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const count = posAttr.count;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const bx = basePositions[i3];
      const by = basePositions[i3 + 1];
      const bz = basePositions[i3 + 2];

      const angle = Math.atan2(by, bx);
      const wave =
        Math.sin(angle * config.waveFreq + t * 0.85 + config.phase) *
        config.waveAmp;
      const zWave =
        Math.cos(angle * (config.waveFreq - 1) - t * 0.65 + config.phase) *
        (config.waveAmp * 0.65);

      const len = Math.sqrt(bx * bx + by * by) || 1;
      arr[i3] = bx + (bx / len) * wave;
      arr[i3 + 1] = by + (by / len) * wave;
      arr[i3 + 2] = bz + zWave;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} rotation={config.tilt}>
      <meshStandardMaterial
        color={config.color}
        roughness={0.25}
        metalness={0.15}
        transparent
        opacity={config.opacity}
        depthWrite={false}
      />
    </mesh>
  );
}

function AboutOrbScene({ tier }: { tier: ResponsiveTier }) {
  const { viewport } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const orbRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const offsetX = tier.isMobile ? 0 : Math.min(viewport.width * 0.22, 3.1);
  const scale = tier.isMobile ? 0.72 : tier.isTablet ? 0.86 : 1.0;

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      rootRef.current.position.y = Math.sin(t * 0.55) * 0.28;
      rootRef.current.rotation.y += 0.05 * delta;
    }
    if (orbRef.current) {
      orbRef.current.rotation.y += 0.08 * delta;
      orbRef.current.rotation.x = Math.sin(t * 0.35) * 0.12;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= 0.12 * delta;
      coreRef.current.rotation.z += 0.07 * delta;
    }
  });

  return (
    <>
      <ambientLight intensity={0.95} color="#f8fafc" />
      <hemisphereLight args={['#ffffff', '#F1EEF0', 0.9]} />
      <directionalLight position={[6, 8, 6]} intensity={1.15} color="#60a5fa" />
      <directionalLight position={[-6, -4, 5]} intensity={0.85} color="#C7BEC2" />
      <pointLight position={[0, 2, 4]} intensity={0.7} color="#C4535E" />

      <group ref={rootRef} position={[offsetX, 0, -1]} scale={scale}>
        {/* Outer Floating Glass Orb */}
        <mesh ref={orbRef}>
          <sphereGeometry args={[2.05, tier.isMobile ? 28 : 48, tier.isMobile ? 28 : 48]} />
          {tier.isMobile ? (
            <meshStandardMaterial
              color="#F1EEF0"
              roughness={0.18}
              metalness={0.12}
              transparent
              opacity={0.34}
              depthWrite={false}
            />
          ) : (
            <meshPhysicalMaterial
              color="#F7F6F7"
              roughness={0.12}
              metalness={0.04}
              transmission={0.62}
              ior={1.32}
              thickness={0.9}
              attenuationColor="#C4535E"
              attenuationDistance={3.2}
              transparent
              opacity={0.78}
              depthWrite={false}
            />
          )}
        </mesh>

        {/* Subtle Inner Geometric Core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshBasicMaterial
            color="#C4535E"
            wireframe
            transparent
            opacity={0.14}
            depthWrite={false}
          />
        </mesh>

        {/* Morphing Orbital Rings */}
        {RING_CONFIGS.map((cfg, idx) => (
          <MorphingRing key={idx} config={cfg} isMobile={tier.isMobile} />
        ))}
      </group>
    </>
  );
}

export function AboutOrbBackground() {
  return (
    <ThreeSectionCanvas cameraPosition={[0, 0, 10.5]} fov={42}>
      {(tier) => <AboutOrbScene tier={tier} />}
    </ThreeSectionCanvas>
  );
}
