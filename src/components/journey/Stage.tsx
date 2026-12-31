'use client';

import { useEffect, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CAMERA_D, FRAME_H, FRAME_W, toWorld, ZONES } from './design';
import type { JourneyState } from './journey';
import { PORTRAIT_FOCUS } from './portrait';

/** Scroll-controlled camera. At s = 0, 1, 2, 3 it frames each composition exactly. */
export function CameraRig({ journey }: { journey: MutableRefObject<JourneyState> }) {
  const parallax = useRef({ x: 0, y: 0 });
  useFrame(({ camera, size }, delta) => {
    const cam = camera as THREE.PerspectiveCamera;
    if (journey.current.portrait) {
      framePortrait(cam, size, journey.current);
      return;
    }
    const scale = Math.min(size.width / FRAME_W, size.height / FRAME_H);
    const visibleHeight = size.height / scale / 100;
    const fov = THREE.MathUtils.radToDeg(2 * Math.atan(visibleHeight / 2 / CAMERA_D));
    if (Math.abs(cam.fov - fov) > 0.001) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    const { s, pointerX, pointerY } = journey.current;
    const maxZone = ZONES.length - 1;
    const clampedS = Math.min(maxZone, Math.max(0, s));
    const from = Math.min(maxZone - 1, Math.floor(clampedS));
    const t = clampedS - from;
    const a = ZONES[from];
    const b = ZONES[from + 1];
    parallax.current.x = THREE.MathUtils.damp(parallax.current.x, pointerX * 0.12, 3, delta);
    parallax.current.y = THREE.MathUtils.damp(parallax.current.y, pointerY * 0.08, 3, delta);
    const dip = Math.sin(clampedS * Math.PI) * -0.35;
    cam.position.set(
      a[0] + (b[0] - a[0]) * t + parallax.current.x,
      a[1] + (b[1] - a[1]) * t + dip + parallax.current.y,
      a[2] + (b[2] - a[2]) * t + CAMERA_D,
    );
    cam.lookAt(
      cam.position.x - parallax.current.x,
      cam.position.y - parallax.current.y + dip * 0.4,
      cam.position.z - CAMERA_D,
    );
  });
  return null;
}

/** Fits each scene's focus area into the space left under its text. */
function framePortrait(cam: THREE.PerspectiveCamera, size: { width: number; height: number }, state: JourneyState) {
  const max = ZONES.length - 1;
  const s = Math.min(max, Math.max(0, state.s));
  const from = Math.min(max - 1, Math.floor(s));
  const t = s - from;
  const view = (i: number) => {
    const f = PORTRAIT_FOCUS[i];
    const top = state.tops?.[i] ?? 0;
    // Slightly pull back the camera on narrow mobile (<768px) Hero so the left code card never clips.
    const focusW = i === 0 && size.width < 768 ? f.w * 1.18 : f.w;
    const scale = Math.min(size.width / focusW, Math.max(160, size.height - top) / f.h);
    const world = toWorld(f.cx, f.cy);
    return {
      x: ZONES[i][0] + world[0],
      y: ZONES[i][1] + world[1] + top / 2 / scale / 100,
      z: ZONES[i][2] + CAMERA_D,
      fov: THREE.MathUtils.radToDeg(2 * Math.atan(size.height / scale / 200 / CAMERA_D)),
    };
  };
  const a = view(from);
  const b = view(from + 1);
  const mix = THREE.MathUtils.lerp;
  // On mobile Hero -> About (from === 0), keep the camera locked straight through the center
  // until the Hero has cleared (~t = 0.5), then smoothly pan to About.
  const isMobileHero = from === 0 && size.width < 768;
  const panT = isMobileHero ? THREE.MathUtils.smoothstep(t, 0.5, 0.98) : t;
  const zT = isMobileHero ? THREE.MathUtils.smoothstep(t, 0, 1) : t;
  const fov = mix(a.fov, b.fov, panT);
  if (Math.abs(cam.fov - fov) > 0.001) {
    cam.fov = fov;
    cam.updateProjectionMatrix();
  }
  const dip = Math.sin(s * Math.PI) * -0.35;
  cam.position.set(mix(a.x, b.x, panT), mix(a.y, b.y, panT) + dip, mix(a.z, b.z, zT));
  cam.lookAt(cam.position.x, cam.position.y + dip * 0.4, cam.position.z - CAMERA_D);
}

/** White studio lighting plus a generated environment map for chrome and glass reflections. */
export function Lighting() {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    return () => {
      scene.environment = null;
      target.dispose();
      room.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return (
    <>
      <fog attach="fog" args={['#EAE2FF', CAMERA_D + 4, CAMERA_D + 24]} />
      <hemisphereLight args={['#FFFFFF', '#B7A2F5', 0.88]} />
      <directionalLight position={[5, 8, 9]} intensity={1.1} />
      <directionalLight position={[-7, 2, 4]} color="#A574C8" intensity={0.62} />
    </>
  );
}
