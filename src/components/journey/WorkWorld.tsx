'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Quad, toWorld, ZONES } from './design';
import { GlassPanel } from './GlassPanel';
import type { JourneyState } from './journey';
import { portraitSqueeze } from './portrait';

/** Dark-chrome architectural foreground slabs framing the Our Work stage. */
const WORK_SLABS: { quad: Quad; z: number; color: string; opacity: number }[] = [
  { quad: [[-70, 720], [115, 785], [115, 960], [-70, 900]], z: 1.4, color: '#3C1F50', opacity: 0.9 },
  { quad: [[1540, 120], [1740, 60], [1740, 310], [1540, 355]], z: 1.1, color: '#502870', opacity: 0.72 },
  { quad: [[1480, 790], [1730, 720], [1730, 975], [1480, 975]], z: 1.5, color: '#502870', opacity: 0.84 },
];

/** Subtle flowing background arcs (no rigid vertical column lines). */
const WORK_LINES: [number, number, number][][] = [
  [[-60, 210, -4], [240, 180, -4], [520, 225, -4], [760, 195, -4]],
  [[960, 180, -4], [1260, 210, -4], [1500, 165, -4], [1740, 120, -4]],
];

export function WorkWorld({ journey }: { journey: MutableRefObject<JourneyState> }) {
  const root = useRef<THREE.Group>(null);
  const slabsRef = useRef<(THREE.Group | null)[]>([]);
  const homes = useMemo(() => new Map<THREE.Group, THREE.Vector3>(), []);

  const lines = useMemo(
    () =>
      WORK_LINES.map((pts) => {
        const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(...toWorld(x, y, z))));
        return new THREE.TubeGeometry(curve, 80, 0.008, 5, false);
      }),
    [],
  );

  useEffect(() => () => lines.forEach((l) => l.dispose()), [lines]);

  useFrame(({ clock }) => {
    const s = journey.current.s;
    if (!root.current) return;
    root.current.visible = s > 2.35;
    if (!root.current.visible) return;
    const t = clock.elapsedTime;
    const ws = journey.current.workScroll;
    slabsRef.current.forEach((g, i) => {
      if (!g) return;
      let home = homes.get(g);
      if (!home) homes.set(g, (home = g.position.clone()));
      g.position.set(
        home.x,
        home.y + Math.sin(t * 0.55 + i * 1.8) * 0.08 - ws * 0.22,
        home.z,
      );
      g.rotation.z = Math.sin(t * 0.3 + i) * 0.018;
    });
  });

  const size = useThree((st) => st.size);
  const isPortrait = !!journey.current.portrait;
  const squeeze = isPortrait ? portraitSqueeze(size.width, size.height) : 1;

  return (
    <group ref={root} position={ZONES[3]} scale={[squeeze, 1, 1]}>
      {WORK_SLABS.map((slab, i) => (
        <GlassPanel
          key={i}
          ref={(g) => void (slabsRef.current[i] = g)}
          quad={slab.quad}
          z={slab.z}
          color={slab.color}
          opacity={isPortrait ? slab.opacity * 0.25 : slab.opacity}
        />
      ))}
      {lines.map((geometry, i) => (
        <mesh key={i} geometry={geometry}>
          <meshBasicMaterial color="#E9DCEB" transparent opacity={0.55} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
