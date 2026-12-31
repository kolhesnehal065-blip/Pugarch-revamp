'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RibbonKey, RIBBONS, smooth, toWorld, ZONES } from './design';
import type { JourneyState } from './journey';

const SEGMENTS = 180;

export const vertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vView = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

/** Lavender chrome with banded studio reflections, bright edges and a travelling light. */
export const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vView;
  void main() {
    vec3 n = normalize(vNormalW);
    if (!gl_FrontFacing) n = -n;
    vec3 r = reflect(-normalize(vView), n);
    float bands = smoothstep(-0.2, 0.9, sin(r.y * 5.0 + r.x * 3.0 + vUv.x * 9.0));
    float fresnel = pow(1.0 - abs(dot(n, normalize(vView))), 2.0);
    vec3 plumReflection = vec3(0.31, 0.16, 0.36);
    vec3 silverReflection = vec3(0.78, 0.76, 0.77);
    vec3 crimsonReflection = vec3(0.62, 0.07, 0.13);
    vec3 col = mix(plumReflection, silverReflection, bands);
    col = mix(col, crimsonReflection, smoothstep(0.78, 0.98, sin(r.x * 4.0 + vUv.x * 5.0)) * 0.34);
    col = mix(col, vec3(0.98, 0.97, 0.97), fresnel * 0.65);
    float edge = smoothstep(0.90, 0.99, abs(vUv.y * 2.0 - 1.0));
    float travel = pow(max(0.0, 1.0 - abs(fract(vUv.x - uTime * 0.07) - 0.5) * 9.0), 3.0);
    col = mix(col, vec3(1.0), max(edge, travel * 0.85));
    float alpha = uOpacity * (0.76 + 0.24 * max(edge, fresnel));
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

const worldKeys = (keys: RibbonKey[], zone: number) =>
  keys.map(([px, py, z, w]) => {
    const p = toWorld(px, py, z);
    const o = ZONES[zone];
    return { p: new THREE.Vector3(p[0] + o[0], p[1] + o[1], p[2] + o[2]), w: w / 100 };
  });

function createRibbon(def: (typeof RIBBONS)[number], segments = SEGMENTS) {
  const states = [
    worldKeys(def.about, 1),
    worldKeys(def.wrap, 1),
    worldKeys(def.final, 2),
    worldKeys(def.work, 3),
  ];
  const count = def.about.length;
  const control = Array.from({ length: count }, () => new THREE.Vector3());
  const widths = new Array<number>(count).fill(0);
  const curve = new THREE.CatmullRomCurve3(control, false, 'centripetal');

  const geometry = new THREE.BufferGeometry();
  const positions = new THREE.BufferAttribute(new Float32Array((segments + 1) * 6), 3);
  const uvs = new Float32Array((segments + 1) * 4);
  const index: number[] = [];
  for (let i = 0; i <= segments; i++) {
    uvs.set([i / segments, 0, i / segments, 1], i * 4);
    if (i < segments) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  geometry.setAttribute('position', positions);
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(index);

  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: { uTime: { value: 0 }, uOpacity: { value: def.opacity } },
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;

  const point = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const side = new THREE.Vector3();
  const forward = new THREE.Vector3(0, 0, 1);

  const update = (s: number, workScroll: number, time: number) => {
    // about -> wrap -> final (scene 3) -> work (scene 4) seamlessly without swapping meshes.
    const a = smooth(1.02, 1.45, s);
    const b = smooth(1.45, 2, s);
    const c = smooth(2.05, 3, s);
    for (let i = 0; i < count; i++) {
      control[i]
        .lerpVectors(states[0][i].p, states[1][i].p, a)
        .lerp(states[2][i].p, b)
        .lerp(states[3][i].p, c);
      control[i].y += Math.sin(time * 0.6 + i * 0.9) * 0.05 - workScroll * 0.14 * c;
      const w1 = states[0][i].w + (states[1][i].w - states[0][i].w) * a;
      const w2 = w1 + (states[2][i].w - w1) * b;
      widths[i] = w2 + (states[3][i].w - w2) * c;
    }
    const moving12 = Math.sin(Math.min(1, Math.max(0, s - 1)) * Math.PI);
    const moving23 = Math.sin(Math.min(1, Math.max(0, s - 2)) * Math.PI);
    const moving = Math.max(moving12, moving23 * 0.85);
    for (let i = 0; i <= segments; i++) {
      const u = i / segments;
      curve.getPoint(u, point);
      curve.getTangent(u, tangent);
      side.crossVectors(forward, tangent).normalize();
      // Twist around the direction of travel: gentle at rest, stronger mid-flight.
      const twist = Math.sin(u * 7 + time * 0.25) * (0.35 + moving * 1.5) + 0.25;
      side.applyAxisAngle(tangent, twist);
      const f = u * (count - 1);
      const k = Math.min(count - 2, Math.floor(f));
      const half = widths[k] + (widths[k + 1] - widths[k]) * (f - k);
      positions.setXYZ(i * 2, point.x + side.x * half, point.y + side.y * half, point.z + side.z * half);
      positions.setXYZ(i * 2 + 1, point.x - side.x * half, point.y - side.y * half, point.z - side.z * half);
    }
    positions.needsUpdate = true;
    geometry.computeVertexNormals();
    material.uniforms.uTime.value = time;
    material.uniforms.uOpacity.value = def.opacity * smooth(0.45, 0.9, s);
  };

  return { mesh, geometry, material, update };
}

/** One set of ribbons that lives across scenes 2, 3 and 4 and is never swapped. */
export function Ribbons({ journey }: { journey: MutableRefObject<JourneyState> }) {
  const isPortrait = !!journey.current.portrait;
  const segments = isPortrait ? 64 : SEGMENTS;
  const ribbons = useMemo(() => RIBBONS.map((def) => createRibbon(def, segments)), [segments]);
  const lastUpdate = useRef({ s: -1, workScroll: -1, time: -1 });
  useEffect(
    () => () =>
      ribbons.forEach((r) => {
        r.geometry.dispose();
        r.material.dispose();
      }),
    [ribbons],
  );
  useFrame(({ clock }) => {
    const { s, workScroll } = journey.current;
    const t = clock.elapsedTime;
    const visible = s > 0.45;
    if (!visible) {
      ribbons.forEach((r) => {
        r.mesh.visible = false;
      });
      return;
    }
    const needsGeometry =
      !isPortrait ||
      Math.abs(s - lastUpdate.current.s) > 0.002 ||
      Math.abs(workScroll - lastUpdate.current.workScroll) > 0.002 ||
      t - lastUpdate.current.time > 0.045;
    if (needsGeometry) {
      lastUpdate.current.s = s;
      lastUpdate.current.workScroll = workScroll;
      lastUpdate.current.time = t;
      ribbons.forEach((r) => {
        r.mesh.visible = true;
        r.update(s, workScroll, t);
      });
    } else {
      ribbons.forEach((r) => {
        r.mesh.visible = true;
        r.material.uniforms.uTime.value = t;
      });
    }
  });
  return (
    <>
      {ribbons.map((r, i) => (
        <primitive key={i} object={r.mesh} />
      ))}
    </>
  );
}
