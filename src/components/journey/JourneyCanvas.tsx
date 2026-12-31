'use client';

import { useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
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

/** Damps scroll state once per frame so camera, worlds, ribbons and cubes move in exact unison. */
function SmoothSync({
  source,
  target,
}: {
  source: MutableRefObject<JourneyState>;
  target: MutableRefObject<JourneyState>;
}) {
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const src = source.current;
    const dst = target.current;
    const speed = src.portrait ? 6.5 : 4.0;
    dst.s = THREE.MathUtils.damp(dst.s, src.s, speed, dt);
    dst.workScroll = THREE.MathUtils.damp(dst.workScroll, src.workScroll, speed, dt);
    dst.portrait = src.portrait;
    dst.tops = src.tops;
    dst.pointerX = src.pointerX;
    dst.pointerY = src.pointerY;
  }, -1);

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
  const smoothJourney = useRef<JourneyState>({ ...journey.current });

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      flat
      dpr={journey.current.portrait ? [1, 1.1] : [1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 35, near: 0.1, far: 90, position: [0, 0, CAMERA_D] }}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        ...(journey.current.portrait
          ? {
              maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
            }
          : undefined),
      }}
      aria-hidden="true"
      onCreated={() => onStage?.('rendering')}
    >
      <SmoothSync source={journey} target={smoothJourney} />
      <Lighting />
      <CameraRig journey={smoothJourney} />
      <HeroWorld journey={smoothJourney} />
      <AboutWorld journey={smoothJourney} />
      <FoundationWorld journey={smoothJourney} />
      <WorkWorld journey={smoothJourney} />
      <Ribbons journey={smoothJourney} />
      <Cubes journey={smoothJourney} />
      <ReadyBeacon onReady={() => onStage?.('ready')} />
    </Canvas>
  );
}
