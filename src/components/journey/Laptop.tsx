'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { LAPTOP_BASE, LAPTOP_LID, Quad, smooth, toWorld } from './design';
import type { JourneyState } from './journey';
import { PUGARCH_LOGO_BADGE_ASPECT, pugarchLogoBadgeTexture, softShadowTexture } from './textures';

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
  const mark = useMemo(pugarchLogoBadgeTexture, []);
  const shadow = useMemo(softShadowTexture, []);
  const { pivot, lid, base, keys, logoPos, logoQuat, logoW, logoH } = useMemo(() => {
    const centre = new THREE.Vector3(...toWorld(1165, 470, 0));
    const keyQuad: Quad = [[1060, 532], [1315, 468], [1232, 514], [972, 575]];
    const lidDepths = [-0.5, -0.5, 0, 0];
    const [a, b, c, d] = LAPTOP_LID.map(([x, y], i) => new THREE.Vector3(...toWorld(x, y, lidDepths[i])).sub(centre));
    const faceCenter = new THREE.Vector3().add(a).add(b).add(c).add(d).multiplyScalar(0.25);
    const xAxis = new THREE.Vector3().add(b).sub(a).add(c).sub(d).normalize();
    const rawY = new THREE.Vector3().add(a).sub(d).add(b).sub(c).normalize();
    const zAxis = new THREE.Vector3().crossVectors(xAxis, rawY).normalize();
    if (zAxis.z < 0) zAxis.negate();
    const yAxis = new THREE.Vector3().crossVectors(zAxis, xAxis).normalize();
    const quat = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis));
    const lidW = (a.distanceTo(b) + d.distanceTo(c)) * 0.5;
    const width = lidW * 0.62;
    return {
      pivot: centre,
      lid: slab(LAPTOP_LID, lidDepths, 0.07, centre),
      base: slab(LAPTOP_BASE, [0, 0, 1.1, 1.1], 0.1, centre),
      keys: slab(keyQuad, [0.1, 0.1, 0.95, 0.95], 0.005, centre),
      logoPos: faceCenter.addScaledVector(zAxis, 0.018),
      logoQuat: quat,
      logoW: width,
      logoH: width / PUGARCH_LOGO_BADGE_ASPECT,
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
    const enter = smooth(0.12, 1, s); // arrives smoothly on the reference pose at s = 1
    const leave = smooth(1.06, 1.9, s);
    const idle = 1 - Math.min(1, Math.abs(s - 1) * 1.5) * 0.5;
    const t = clock.elapsedTime;
    g.position.set(
      pivot.x - (1 - enter) * 1.4 + leave * 2.4,
      pivot.y + (1 - enter) * 0.9 + leave * 1.2 + Math.sin(t * 0.7) * 0.06 * idle,
      pivot.z - (1 - enter) * 4.5 - leave * 3.2,
    );
    g.rotation.set(
      (1 - enter) * 0.2 + Math.sin(t * 0.45) * 0.015,
      (1 - enter) * -0.85 + leave * 0.45 + Math.sin(t * 0.32) * 0.035,
      0,
    );
    if (shadowRef.current) shadowRef.current.scale.setScalar(enter * (1 - Math.sin(t * 0.7) * 0.02));
  });

  return (
    <>
      <group ref={ref} position={pivot}>
        <mesh geometry={lid}>
          <meshStandardMaterial color="#3A2468" emissive="#502870" emissiveIntensity={0.08} metalness={0.82} roughness={0.25} side={THREE.DoubleSide} />
        </mesh>
        <mesh geometry={base}>
          <meshStandardMaterial color="#6F56B0" metalness={0.85} roughness={0.24} side={THREE.DoubleSide} />
        </mesh>
        <mesh geometry={keys} position={[0, 0.012, 0.012]}>
          <meshStandardMaterial color="#251645" metalness={0.5} roughness={0.45} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={logoPos} quaternion={logoQuat}>
          <planeGeometry args={[logoW, logoH]} />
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
