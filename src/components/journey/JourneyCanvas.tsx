'use client';

import { useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { AboutWorld } from './AboutWorld';
import { CAMERA_D } from './design';
import { Cubes } from './Cubes';
import { FoundationWorld } from './FoundationWorld';
import { HeroWorld } from './HeroWorld';
import type { JourneyState } from './journey';
import { Ribbons } from './Ribbons';
import { CameraRig, Lighting } from './Stage';
import { WorkWorld } from './WorkWorld';

function ReadyBeacon({ onReady }: { onReady?: () => void }) {
  const frames = useRef(0);
  const done = useRef(false);

  useFrame(({ scene }) => {
    if (done.current) return;
    frames.current += 1;
    // Wait until RoomEnvironment PMREM is attached and at least 2 real WebGL frames have painted
    if ((scene.environment && frames.current >= 2) || frames.current >= 8) {
      done.current = true;
      onReady?.();
    }
  });

  return null;
}

export default function JourneyCanvas({
  journey,
  active,
  onStage,
}: {
  journey: MutableRefObject<JourneyState>;
  active: boolean;
  onStage?: (stage: 'rendering' | 'ready') => void;
}) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      flat
      dpr={[1, journey.current.portrait ? 1.5 : 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 35, near: 0.1, far: 90, position: [0, 0, CAMERA_D] }}
      style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}
      aria-hidden="true"
      onCreated={() => onStage?.('rendering')}
    >
      <Lighting />
      <CameraRig journey={journey} />
      <HeroWorld journey={journey} />
      <AboutWorld journey={journey} />
      <FoundationWorld journey={journey} />
      <WorkWorld journey={journey} />
      <Ribbons journey={journey} />
      <Cubes journey={journey} />
      <ReadyBeacon onReady={() => onStage?.('ready')} />
    </Canvas>
  );
}
