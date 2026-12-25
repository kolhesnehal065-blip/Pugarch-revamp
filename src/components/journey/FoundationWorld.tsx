'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Quad, toWorld, ZONES } from './design';
import { GlassPanel } from './GlassPanel';
import type { JourneyState } from './journey';
import { portraitSqueeze } from './portrait';

/** Dark foreground slabs along the bottom corners of the approved design. */
const SLABS: { quad: Quad; z: number; color: string; opacity: number }[] = [
  { quad: [[-60, 660], [110, 726], [110, 900], [-60, 830]], z: 1.5, color: '#3C1F50', opacity: 0.92 },
  { quad: [[118, 730], [455, 872], [455, 975], [118, 860]], z: 1.2, color: '#502870', opacity: 0.85 },
  { quad: [[1320, 885], [1570, 800], [1570, 975], [1320, 975]], z: 1.0, color: '#A574C8', opacity: 0.65 },
  { quad: [[1585, 800], [1730, 745], [1730, 975], [1585, 975]], z: 1.6, color: '#502870', opacity: 0.85 },
];

/** Fine hanging lines and arcs behind the content. */
const LINES: [number, number, number][][] = [
  [[418, 30, -3], [418, 300, -3]],
  [[1461, 30, -2], [1461, 520, -2]],
  [[1180, 410, -4], [1270, 190, -4], [1400, 90, -4], [1560, 40, -4]],
  [[-60, 130, -4], [200, 140, -4], [380, 195, -4], [445, 265, -4], [400, 320, -4]],
];

export function FoundationWorld({ journey }: { journey: MutableRefObject<JourneyState> }) {
  const root = useRef<THREE.Group>(null);
  const lines = useMemo(
    () =>
      LINES.map((pts) => {
        const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(...toWorld(x, y, z))));
        return new THREE.TubeGeometry(curve, 80, 0.008, 5, false);
      }),
    [],
  );
  useEffect(() => () => lines.forEach((l) => l.dispose()), [lines]);
  useFrame(() => {
    const s = journey.current.s;
    if (root.current) root.current.visible = s > 1.4 && s < 2.9;
  });
  const size = useThree((st) => st.size);
  const squeeze = journey.current.portrait ? portraitSqueeze(size.width, size.height) : 1;
  return (
    <group ref={root} position={ZONES[2]} scale={[squeeze, 1, 1]}>
      {SLABS.map((slab, i) => (
        <GlassPanel key={i} quad={slab.quad} z={slab.z} color={slab.color} opacity={slab.opacity} />
      ))}
      {lines.map((geometry, i) => (
        <mesh key={i} geometry={geometry}>
          <meshBasicMaterial color="#E9DCEB" transparent opacity={0.55} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
