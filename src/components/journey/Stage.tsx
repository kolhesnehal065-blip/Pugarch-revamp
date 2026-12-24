'use client';

import { useEffect, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CAMERA_D, FRAME_H, FRAME_W, smooth, ZONES } from './design';
import type { JourneyState } from './journey';

/** Scroll-controlled camera. At s = 0, 1, 2, 3 it frames each composition exactly. */
export function CameraRig({ journey }: { journey: MutableRefObject<JourneyState> }) {
  const parallax = useRef({ x: 0, y: 0 });
  useFrame(({ camera, size }, delta) => {
    const cam = camera as THREE.PerspectiveCamera;
    const scale = Math.min(size.width / FRAME_W, size.height / FRAME_H);
    const visibleHeight = size.height / scale / 100;
    const fov = THREE.MathUtils.radToDeg(2 * Math.atan(visibleHeight / 2 / CAMERA_D));
    if (Math.abs(cam.fov - fov) > 0.001) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    const { s, workScroll, pointerX, pointerY } = journey.current;
    const maxZone = ZONES.length - 1;
    const clampedS = Math.min(maxZone, Math.max(0, s));
    const from = Math.min(maxZone - 1, Math.floor(clampedS));
    const t = smooth(0, 1, clampedS - from);
    const a = ZONES[from];
    const b = ZONES[from + 1];
    parallax.current.x = THREE.MathUtils.damp(parallax.current.x, pointerX * 0.12, 3, delta);
    parallax.current.y = THREE.MathUtils.damp(parallax.current.y, pointerY * 0.08, 3, delta);
    const dip = Math.sin(t * Math.PI) * -0.6;
    const workDrift = s >= 2.95 ? -workScroll * 0.28 : 0;
    cam.position.set(
      a[0] + (b[0] - a[0]) * t + parallax.current.x,
      a[1] + (b[1] - a[1]) * t + dip + workDrift + parallax.current.y,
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
