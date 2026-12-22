'use client';

import { forwardRef, useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { Quad } from './design';
import { quadGeometry } from './geometry';

interface Props {
  quad: Quad;
  z: number;
  map?: THREE.Texture | null;
  color?: string;
  opacity?: number;
}

/** A glass slab with a bright edge. The forwarded group is what gets animated. */
export const GlassPanel = forwardRef<THREE.Group, Props>(function GlassPanel(
  { quad, z, map = null, color = '#ffffff', opacity = 0.95 },
  ref,
) {
  const { geometry, edge, centre } = useMemo(() => quadGeometry(quad, z), [quad, z]);
  const line = useMemo(
    () => new THREE.Line(edge, new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9 })),
    [edge],
  );
  useEffect(
    () => () => {
      geometry.dispose();
      edge.dispose();
      (line.material as THREE.Material).dispose();
    },
    [geometry, edge, line],
  );
  return (
    <group ref={ref} position={centre}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          map={map}
          color={color}
          transparent
          opacity={opacity}
          metalness={0.35}
          roughness={0.18}
          envMapIntensity={0.7}
          side={THREE.DoubleSide}
          depthWrite={opacity > 0.8}
        />
      </mesh>
      <primitive object={line} />
    </group>
  );
});
