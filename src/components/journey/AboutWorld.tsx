'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { toWorld, ZONES } from './design';
import type { JourneyState } from './journey';
import { Laptop } from './Laptop';
import { OrbitPanels } from './OrbitPanels';

/** The glowing orbital rings around the laptop. */
function Rings({ scale }: { scale: number }) {
  const ref = useRef<THREE.Group>(null);
  const geometries = useMemo(
    () => [
      new THREE.TorusGeometry(4.7, 0.012, 6, 200),
      new THREE.TorusGeometry(3.9, 0.01, 6, 180),
      new THREE.TorusGeometry(2.8, 0.008, 6, 160),
    ],
    [],
  );
  useEffect(() => () => geometries.forEach((g) => g.dispose()), [geometries]);
  useFrame(({ clock }) => {
    ref.current?.children.forEach((c, i) => {
      c.rotation.z = -0.1 + Math.sin(clock.elapsedTime * 0.2 + i) * 0.05;
    });
  });
  return (
    <group ref={ref} position={toWorld(1185, 480, -1)} scale={scale}>
      {geometries.map((g, i) => (
        <mesh key={i} geometry={g} rotation={[-1.17 + i * 0.05, 0.08 * i, -0.1]}>
          <meshBasicMaterial color={i === 0 ? '#B81020' : i === 1 ? '#E0506A' : '#A574C8'} transparent opacity={0.7 - i * 0.14} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

export function AboutWorld({ journey }: { journey: MutableRefObject<JourneyState> }) {
  const root = useRef<THREE.Group>(null);
  useFrame(() => {
    const s = journey.current.s;
    if (root.current) root.current.visible = s > 0.15 && s < 1.85;
  });
  return (
    <group ref={root} position={ZONES[1]}>
      <Rings scale={journey.current.portrait ? 0.66 : 1} />
      <Laptop journey={journey} />
      <OrbitPanels journey={journey} />
    </group>
  );
}
