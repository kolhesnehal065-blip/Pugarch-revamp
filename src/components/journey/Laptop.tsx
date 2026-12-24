'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LAPTOP_BASE, LAPTOP_LID, Quad, smooth, toWorld } from './design';
import type { JourneyState } from './journey';
import { markTexture, softShadowTexture } from './textures';

/** Extruded slab whose front face lands on the given reference pixels. */
function slab(quad: Quad, depths: number[], thickness: number, pivot: THREE.Vector3) {
  const front = quad.map(([x, y], i) => new THREE.Vector3(...toWorld(x, y, depths[i])).sub(pivot));
  const back = front.map((v) => v.clone().add(new THREE.Vector3(0, -thickness * 0.5, -thickness)));
  const [a, b, c, d] = front;
  const [e, f, g, h] = back;
  const faces = [
    [a, d, c, b], [f, g, h, e], [a, b, f, e], [d, h, g, c], [a, e, h, d], [b, c, g, f],
  ];
  const points: THREE.Vector3[] = [];
  faces.forEach(([p, q, r, s]) => points.push(p, q, r, p, r, s));
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  geometry.computeVertexNormals();
  return geometry;
}

export function Laptop({ journey }: { journey: MutableRefObject<JourneyState> }) {
  const ref = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const mark = useMemo(markTexture, []);
  const shadow = useMemo(softShadowTexture, []);
  const { pivot, lid, base, keys } = useMemo(() => {
    const centre = new THREE.Vector3(...toWorld(1165, 470, 0));
    const keyQuad: Quad = [[1060, 532], [1315, 468], [1232, 514], [972, 575]];
    return {
      pivot: centre,
      lid: slab(LAPTOP_LID, [-0.5, -0.5, 0, 0], 0.07, centre),
      base: slab(LAPTOP_BASE, [0, 0, 1.1, 1.1], 0.1, centre),
      keys: slab(keyQuad, [0.1, 0.1, 0.95, 0.95], 0.005, centre),
    };
  }, []);
  useEffect(
    () => () => [lid, base, keys, mark, shadow].forEach((r) => r.dispose()),
    [lid, base, keys, mark, shadow],
  );

  useFrame(({ clock }) => {
    const g = ref.current;
    if (!g) return;
    const s = journey.current.s;
    const enter = smooth(0.2, 1, s); // arrives exactly on the reference pose at s = 1
    const leave = smooth(1.05, 1.8, s);
    const idle = 1 - Math.min(1, Math.abs(s - 1) * 1.5) * 0.5;
    const t = clock.elapsedTime;
    g.position.set(
      pivot.x - (1 - enter) * 2.6 + leave * 5,
      pivot.y + (1 - enter) * 1.8 + leave * 2.5 + Math.sin(t * 0.8) * 0.06 * idle,
      pivot.z - (1 - enter) * 9 - leave * 6,
    );
    g.rotation.set(
      (1 - enter) * 0.35 + Math.sin(t * 0.5) * 0.015,
      (1 - enter) * -1.9 + leave * 0.8 + Math.sin(t * 0.37) * 0.04,
      0,
    );
    if (shadowRef.current) shadowRef.current.scale.setScalar(enter * (1 - Math.sin(t * 0.8) * 0.02));
  });

  const logo = toWorld(1166, 412, -0.2);
  return (
    <>
      <group ref={ref} position={pivot}>
        <mesh geometry={lid}>
          <meshStandardMaterial color="#543844" emissive="#6A4756" emissiveIntensity={0.08} metalness={0.82} roughness={0.25} side={THREE.DoubleSide} />
        </mesh>
        <mesh geometry={base}>
          <meshStandardMaterial color="#9C6A7F" metalness={0.85} roughness={0.24} side={THREE.DoubleSide} />
        </mesh>
        <mesh geometry={keys} position={[0, 0.012, 0.012]}>
          <meshStandardMaterial color="#37242C" metalness={0.5} roughness={0.45} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[logo[0] - pivot.x, logo[1] - pivot.y, logo[2] - pivot.z + 0.08]} rotation={[0, 0, 0.3]}>
          <planeGeometry args={[0.66, 0.66]} />
          <meshBasicMaterial map={mark} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
      <mesh ref={shadowRef} position={toWorld(1170, 690, -1)}>
        <planeGeometry args={[5, 1.1]} />
        <meshBasicMaterial map={shadow} transparent depthWrite={false} />
      </mesh>
    </>
  );
}
