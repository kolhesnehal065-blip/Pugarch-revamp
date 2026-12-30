'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CAMERA_D, ORBIT_CENTRE, PROJECT_PANELS, smooth, toWorld } from './design';
import { GlassPanel } from './GlassPanel';
import type { JourneyState } from './journey';
import { projectTexture } from './textures';

/** Screen-space ellipse height / width. Each panel's ellipse passes through its reference position. */
const TILT = 0.62;
const SPEED = 0.06; // radians per second

export function OrbitPanels({ journey }: { journey: MutableRefObject<JourneyState> }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const angle = useRef(0);
  const textures = useMemo(() => PROJECT_PANELS.map((p) => projectTexture(p.lines)), []);
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);

  const orbits = useMemo(() => {
  const original = PROJECT_PANELS.map(({ quad, z }) => {
    const cx = quad.reduce((a, c) => a + c[0], 0) / 4;
    const cy = quad.reduce((a, c) => a + c[1], 0) / 4;
    const dx = cx - ORBIT_CENTRE[0];
    const dy = (cy - ORBIT_CENTRE[1]) / TILT;

    return {
      radius: Math.hypot(dx, dy),
      z,
    };
  });

  // Give every card the same radius so they form one circular orbit.
  const commonRadius =
    original.reduce((sum, item) => sum + item.radius, 0) / original.length;

  return original.map(({ z }, i) => ({
    radius: commonRadius,
    start: -Math.PI / 2 + (i / original.length) * Math.PI * 2,
    z,
  }));
}, []);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = journey.current.s;
    // The orbit runs only while About is on screen, and resets while hidden.
    if (s < 0.12) angle.current = 0;
    else if (Math.abs(s - 1) < 0.05) angle.current += dt * SPEED;
    const t = clock.elapsedTime;
    const leave = smooth(1.06, 1.9, s);

    const portrait = journey.current.portrait;
    const tilt = portrait ? 1.08 : TILT;

    orbits.forEach((o, i) => {
      const g = refs.current[i];
      if (!g) return;
      const enter = smooth(0.18 + i * 0.035, 1, s);
      const theta = o.start + angle.current - (1 - enter) * 0.9;
      const radius = (portrait ? 262 : o.radius) * (1 + (1 - enter) * 0.42 + leave * 0.65);
      const depth = o.z + (Math.sin(theta) - Math.sin(o.start)) * 1.1;
      const p = toWorld(
        ORBIT_CENTRE[0] + Math.cos(theta) * radius,
        ORBIT_CENTRE[1] + Math.sin(theta) * radius * tilt,
        Math.min(depth, CAMERA_D / 3),
      );
      g.position.set(p[0], p[1] + Math.sin(t * 0.8 + i * 1.9) * 0.05, p[2] - (1 - enter) * 3.0 - leave * 3.2);
      // Turn slightly towards the camera relative to where it started.
      g.rotation.y = (Math.cos(theta) - Math.cos(o.start)) * -0.22 + Math.sin(t * 0.45 + i) * 0.04;
      g.rotation.z = Math.sin(t * 0.35 + i * 2.3) * 0.015;
      g.visible = enter > 0.001;
      g.scale.setScalar(portrait ? 1.2 : 1);
    });
  });

  return (
    <>
      {PROJECT_PANELS.map((p, i) => (
        <GlassPanel key={p.id} ref={(g) => void (refs.current[i] = g)} quad={p.quad} z={p.z} map={textures[i]} />
      ))}
    </>
  );
}
