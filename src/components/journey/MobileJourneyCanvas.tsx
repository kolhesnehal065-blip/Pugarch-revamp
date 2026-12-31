'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { smooth } from './design';
import { fragmentShader, vertexShader } from './Ribbons';

const RIBBON_SEGMENTS = 36;

/** [nx (-1..1), ny (-1..1), z, relative half-width] */
type MobileRibbonKey = [number, number, number, number];

interface MobileRibbonDef {
  opacity: number;
  hero: MobileRibbonKey[];
  mid: MobileRibbonKey[];
  work: MobileRibbonKey[];
}

/**
 * Two viewport-responsive silver-chrome ribbons that sweep behind the stacked
 * mobile/tablet sections without competing with foreground typography.
 */
const MOBILE_RIBBONS: MobileRibbonDef[] = [
  {
    opacity: 0.72,
    hero: [
      [-1.35, -0.58, -0.6, 0.055],
      [-0.72, -0.34, -0.2, 0.072],
      [-0.12, -0.18, 0.1, 0.082],
      [0.46, 0.06, -0.1, 0.076],
      [0.94, 0.34, -0.5, 0.064],
      [1.38, 0.48, -0.8, 0.048],
    ],
    mid: [
      [-1.35, 0.5, -0.7, 0.052],
      [-0.65, 0.24, -0.2, 0.074],
      [0.02, -0.06, 0.15, 0.085],
      [0.54, -0.32, -0.1, 0.078],
      [0.98, -0.46, -0.4, 0.064],
      [1.38, -0.32, -0.7, 0.048],
    ],
    work: [
      [-1.35, -0.44, -0.7, 0.05],
      [-0.68, -0.12, -0.3, 0.07],
      [-0.02, 0.24, 0.05, 0.082],
      [0.56, 0.32, -0.15, 0.076],
      [1.02, 0.16, -0.45, 0.062],
      [1.38, -0.06, -0.75, 0.046],
    ],
  },
  {
    opacity: 0.42,
    hero: [
      [-1.35, 0.56, -2.4, 0.03],
      [-0.62, 0.32, -2.1, 0.044],
      [0.08, 0.08, -1.8, 0.052],
      [0.64, -0.22, -2.0, 0.048],
      [1.06, -0.44, -2.3, 0.038],
      [1.38, -0.52, -2.6, 0.028],
    ],
    mid: [
      [-1.35, -0.46, -2.5, 0.032],
      [-0.58, -0.18, -2.0, 0.046],
      [0.14, 0.18, -1.7, 0.054],
      [0.7, 0.42, -1.9, 0.048],
      [1.08, 0.52, -2.2, 0.038],
      [1.38, 0.38, -2.6, 0.028],
    ],
    work: [
      [-1.35, 0.36, -2.5, 0.03],
      [-0.64, 0.08, -2.1, 0.044],
      [0.04, -0.24, -1.8, 0.052],
      [0.62, -0.36, -2.0, 0.046],
      [1.04, -0.2, -2.3, 0.036],
      [1.38, 0.08, -2.6, 0.028],
    ],
  },
];

/** [nx, ny, z, relativeSize, parallaxSpeed] — placed along peripheral margins to frame text. */
const MOBILE_CUBES: [number, number, number, number, number][] = [
  [-0.86, 0.68, -0.6, 0.052, 0.85],
  [0.84, 0.54, -1.1, 0.062, 1.05],
  [-0.92, 0.14, -1.8, 0.04, 0.65],
  [0.9, -0.08, -0.4, 0.056, 1.2],
  [-0.82, -0.42, -0.9, 0.064, 0.95],
  [0.82, -0.58, -1.5, 0.044, 0.75],
  [-0.96, 0.98, -1.4, 0.046, 1.1],
  [0.94, 0.92, -0.8, 0.048, 0.9],
  [-0.78, -0.92, -1.2, 0.05, 1.15],
  [0.88, -0.96, -0.7, 0.058, 0.85],
  [-0.74, 0.42, -2.4, 0.034, 0.55],
  [0.76, -0.34, -2.2, 0.036, 0.6],
];

function createMobileRibbon(def: MobileRibbonDef) {
  const count = def.hero.length;
  const control = Array.from({ length: count }, () => new THREE.Vector3());
  const widths = new Array<number>(count).fill(0);
  const curve = new THREE.CatmullRomCurve3(control, false, 'centripetal');

  const geometry = new THREE.BufferGeometry();
  const positions = new THREE.BufferAttribute(new Float32Array((RIBBON_SEGMENTS + 1) * 6), 3);
  const uvs = new Float32Array((RIBBON_SEGMENTS + 1) * 4);
  const index: number[] = [];
  for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
    uvs.set([i / RIBBON_SEGMENTS, 0, i / RIBBON_SEGMENTS, 1], i * 4);
    if (i < RIBBON_SEGMENTS) {
      index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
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

  const update = (progress: number, time: number, vw: number, vh: number) => {
    const a = smooth(0, 0.52, progress);
    const b = smooth(0.48, 1, progress);
    const halfW = vw * 0.5;
    const halfH = vh * 0.5;
    const widthUnit = Math.min(vw, vh);

    for (let i = 0; i < count; i++) {
      const h = def.hero[i];
      const m = def.mid[i];
      const w = def.work[i];

      const nx1 = h[0] + (m[0] - h[0]) * a;
      const ny1 = h[1] + (m[1] - h[1]) * a;
      const nz1 = h[2] + (m[2] - h[2]) * a;
      const rw1 = h[3] + (m[3] - h[3]) * a;

      const nx = nx1 + (w[0] - nx1) * b;
      const ny = ny1 + (w[1] - ny1) * b;
      const nz = nz1 + (w[2] - nz1) * b;
      const rw = rw1 + (w[3] - rw1) * b;

      const wave = Math.sin(time * 0.65 + i * 0.95) * 0.08;
      control[i].set(nx * halfW, ny * halfH + wave, nz);
      widths[i] = rw * widthUnit;
    }

    const scrollTwist = Math.sin(progress * Math.PI) * 0.75;
    for (let i = 0; i <= RIBBON_SEGMENTS; i++) {
      const u = i / RIBBON_SEGMENTS;
      curve.getPoint(u, point);
      curve.getTangent(u, tangent);
      side.crossVectors(forward, tangent);
      if (side.lengthSq() < 1e-6) {
        side.set(0, 1, 0);
      } else {
        side.normalize();
      }
      const twist = Math.sin(u * 6.5 + time * 0.28) * (0.35 + scrollTwist) + 0.22;
      side.applyAxisAngle(tangent, twist);

      const f = u * (count - 1);
      const k = Math.min(count - 2, Math.floor(f));
      const half = widths[k] + (widths[k + 1] - widths[k]) * (f - k);

      positions.setXYZ(
        i * 2,
        point.x + side.x * half,
        point.y + side.y * half,
        point.z + side.z * half,
      );
      positions.setXYZ(
        i * 2 + 1,
        point.x - side.x * half,
        point.y - side.y * half,
        point.z - side.z * half,
      );
    }

    positions.needsUpdate = true;
    geometry.computeVertexNormals();
    material.uniforms.uTime.value = time;
  };

  return { mesh, geometry, material, update };
}

function MobileRibbons({ scrollProgress }: { scrollProgress: MutableRefObject<number> }) {
  const ribbons = useMemo(() => MOBILE_RIBBONS.map(createMobileRibbon), []);
  const smoothScroll = useRef(0);
  const lastUpdate = useRef({ scroll: -1, time: -1 });

  useEffect(
    () => () => {
      ribbons.forEach((r) => {
        r.geometry.dispose();
        r.material.dispose();
      });
    },
    [ribbons],
  );

  useFrame(({ clock, viewport }, delta) => {
    smoothScroll.current = THREE.MathUtils.damp(
      smoothScroll.current,
      scrollProgress.current,
      5.0,
      Math.min(delta, 0.05),
    );
    const t = clock.elapsedTime;
    const needsGeometry =
      Math.abs(smoothScroll.current - lastUpdate.current.scroll) > 0.002 ||
      t - lastUpdate.current.time > 0.06;
    if (needsGeometry) {
      lastUpdate.current.scroll = smoothScroll.current;
      lastUpdate.current.time = t;
      ribbons.forEach((r) => r.update(smoothScroll.current, t, viewport.width, viewport.height));
    } else {
      ribbons.forEach((r) => {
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

function MobileCubes({ scrollProgress }: { scrollProgress: MutableRefObject<number> }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const smoothScroll = useRef(0);

  useEffect(() => {
    const mesh = meshRef.current;
    if (mesh) {
      const accent = new THREE.Color('#B81020');
      const chrome = new THREE.Color('#7d808c');
      const deep = new THREE.Color('#4b4e59');
      MOBILE_CUBES.forEach((_, i) => {
        // Echo desktop's signature crimson accent cubes alongside metallic chrome.
        const col = i === 1 || i === 4 || i === 9 ? accent : i % 2 === 0 ? chrome : deep;
        mesh.setColorAt(i, col);
      });
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
    return () => {
      mesh?.geometry.dispose();
      if (mesh && !Array.isArray(mesh.material)) {
        mesh.material.dispose();
      }
    };
  }, []);

  useFrame(({ clock, viewport }, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    smoothScroll.current = THREE.MathUtils.damp(
      smoothScroll.current,
      scrollProgress.current,
      4.5,
      Math.min(delta, 0.05),
    );
    const t = clock.elapsedTime;
    const halfW = viewport.width * 0.5;
    const halfH = viewport.height * 0.5;
    const sizeBase = Math.min(viewport.width, viewport.height);

    MOBILE_CUBES.forEach(([nx, ny, z, relSize, speed], i) => {
      const parallaxY = (smoothScroll.current - 0.5) * speed * halfH * 0.65;
      const bobY = Math.sin(t * 0.72 + i * 1.35) * 0.12;
      const driftX = Math.cos(t * 0.45 + i * 1.7) * 0.06;

      dummy.position.set(nx * halfW + driftX, ny * halfH + parallaxY + bobY, z);
      dummy.rotation.set(
        0.45 + Math.sin(t * 0.24 + i) * 0.32,
        0.6 + t * 0.14 * (i % 2 ? 1 : -1),
        0.12 + Math.cos(t * 0.2 + i) * 0.14,
      );
      dummy.scale.setScalar(sizeBase * relSize);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, MOBILE_CUBES.length]} frustumCulled={false}>
      <boxGeometry />
      <meshStandardMaterial color="#ffffff" metalness={0.86} roughness={0.16} transparent opacity={0.88} />
    </instancedMesh>
  );
}

/** Subtle white architectural arcs with travelling light orbs behind the chrome ribbons. */
function MobileArcs() {
  const groupRef = useRef<THREE.Group>(null);
  const orbsRef = useRef<(THREE.Mesh | null)[]>([]);

  const arcs = useMemo(() => {
    const defs: [number, number, number][][] = [
      [
        [-5.2, 2.8, -3.2],
        [-2.0, 1.4, -2.8],
        [1.4, -0.9, -2.9],
        [5.2, -2.6, -3.4],
      ],
      [
        [-5.2, -2.4, -3.4],
        [-1.6, -0.6, -3.0],
        [2.2, 1.5, -2.9],
        [5.2, 3.0, -3.5],
      ],
    ];
    return defs.map((pts) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
      const geometry = new THREE.TubeGeometry(curve, 48, 0.012, 5, false);
      return { curve, geometry };
    });
  }, []);

  useEffect(
    () => () => {
      arcs.forEach((a) => a.geometry.dispose());
    },
    [arcs],
  );

  useFrame(({ clock, viewport }) => {
    if (groupRef.current) {
      groupRef.current.scale.set(viewport.width / 8.5, viewport.height / 8.5, 1);
    }
    const t = clock.elapsedTime;
    arcs.forEach((a, i) => {
      const orb = orbsRef.current[i];
      if (orb) a.curve.getPointAt((t * 0.065 + i * 0.45) % 1, orb.position);
    });
  });

  return (
    <group ref={groupRef}>
      {arcs.map((a, i) => (
        <group key={i}>
          <mesh geometry={a.geometry}>
            <meshBasicMaterial color="#ffffff" transparent opacity={0.55} toneMapped={false} />
          </mesh>
          <mesh ref={(m) => void (orbsRef.current[i] = m)}>
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshBasicMaterial color="#ffffff" toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function MobileLighting() {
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
      <fog attach="fog" args={['#e6e8ef', 10, 26]} />
      <hemisphereLight args={['#ffffff', '#9a9ca8', 0.75]} />
      <directionalLight position={[5, 8, 9]} intensity={1.15} />
    </>
  );
}

function ReadyBeacon({ onReady }: { onReady?: () => void }) {
  const frames = useRef(0);
  const done = useRef(false);

  useFrame(({ scene }) => {
    if (done.current) return;
    frames.current += 1;
    if ((scene.environment && frames.current >= 2) || frames.current >= 6) {
      done.current = true;
      onReady?.();
    }
  });

  return null;
}

export default function MobileJourneyCanvas({
  scrollProgress,
  active,
  onReady,
}: {
  scrollProgress: MutableRefObject<number>;
  active: boolean;
  onReady?: () => void;
}) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      flat
      dpr={1}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 42, near: 0.1, far: 45, position: [0, 0, 12] }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <MobileLighting />
      <MobileArcs />
      <MobileRibbons scrollProgress={scrollProgress} />
      <MobileCubes scrollProgress={scrollProgress} />
      <ReadyBeacon onReady={onReady} />
    </Canvas>
  );
}
