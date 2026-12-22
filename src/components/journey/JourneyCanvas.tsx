'use client';

import type { MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import { AboutWorld } from './AboutWorld';
import { CAMERA_D } from './design';
import { Cubes } from './Cubes';
import { FoundationWorld } from './FoundationWorld';
import { HeroWorld } from './HeroWorld';
import type { JourneyState } from './journey';
import { Ribbons } from './Ribbons';
import { CameraRig, Lighting } from './Stage';
import { WorkWorld } from './WorkWorld';

export default function JourneyCanvas({
  journey,
  active,
}: {
  journey: MutableRefObject<JourneyState>;
  active: boolean;
}) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      flat
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 35, near: 0.1, far: 90, position: [0, 0, CAMERA_D] }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <Lighting />
      <CameraRig journey={journey} />
      <HeroWorld journey={journey} />
      <AboutWorld journey={journey} />
      <FoundationWorld journey={journey} />
      <WorkWorld journey={journey} />
      <Ribbons journey={journey} />
      <Cubes journey={journey} />
    </Canvas>
  );
}
