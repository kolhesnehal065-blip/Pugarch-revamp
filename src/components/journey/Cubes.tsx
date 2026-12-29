'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CUBES, smooth, toWorld, ZONES } from './design';
import type { JourneyState } from './journey';
import { PORTRAIT_FOCUS, portraitSqueeze } from './portrait';

/** Every floating cube in all three scenes, drawn with a single instanced mesh. */
export function Cubes({ journey }: { journey: MutableRefObject<JourneyState> }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const homes = useMemo(
    () =>
      CUBES.map(([zone, px, py, z, size]) => {
        const p = toWorld(px, py, z);
        const o = ZONES[zone];
        return {
          zone,
          x: p[0],
          origin: o,
          y: p[1],
          z: p[2],
          size: (size / 100) * 0.78 * ((13.9 - z) / 13.9),
        };
      }),
    [],
  );
  useEffect(() => {
    const mesh = ref.current;
    return () => void mesh?.dispose();
  }, []);
  useFrame(({ clock, size }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const { s } = journey.current;
    const t = clock.elapsedTime;
    const squeeze = portraitSqueeze(size.width, size.height);
    const isMobile = size.width < 768;
    const mat = mesh.material as THREE.MeshStandardMaterial;
    const inFoundation = s > 1.35 && s < 2.65;
    mat.opacity = isMobile && inFoundation ? 0.32 : 0.92;
    homes.forEach((h, i) => {
      const distance = Math.abs(s - h.zone);
      const push = 1 + Math.min(1, distance) * 0.9;
      const mobileScale = isMobile && h.zone === 2 ? 0.62 : 1;
      dummy.position.set(
        h.origin[0] + (journey.current.portrait
          ? toWorld(PORTRAIT_FOCUS[h.zone].cx, 0)[0] + (h.x - toWorld(PORTRAIT_FOCUS[h.zone].cx, 0)[0]) * squeeze * push
          : h.x * push),
        h.origin[1] + h.y * push + Math.sin(t * 0.7 + i) * 0.1,
        h.origin[2] + h.z,
      );
      dummy.rotation.set(0.45 + Math.sin(t * 0.2 + i) * 0.3, 0.6 + t * 0.12 * (i % 2 ? 1 : -1), 0.1);
      dummy.scale.setScalar(h.size * mobileScale * (1 - smooth(0.6, 0.98, distance)));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, CUBES.length]} frustumCulled={false}>
      <boxGeometry />
      <meshStandardMaterial color="#593B9E" emissive="#E0506A" emissiveIntensity={0.2} metalness={0.82} roughness={0.18} transparent opacity={0.92} />
    </instancedMesh>
  );
}
