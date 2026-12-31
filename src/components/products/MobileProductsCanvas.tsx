'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { smooth } from '../journey/design';
import { fragmentShader, vertexShader } from '../journey/Ribbons';

const RIBBON_SEGMENTS = 36;

/** [nx (-1..1), ny (-1..1), z, relative half-width] */
type ProductRibbonKey = [number, number, number, number];

interface ProductRibbonDef {
  opacity: number;
  start: ProductRibbonKey[];
  end: ProductRibbonKey[];
}

/**
 * Interlocking silver-chrome ribbons tailored to the Our Products section on
 * small screens, echoing ProductsScene's looping chrome bands without the heavy 3D islands.
 */
const PRODUCT_RIBBONS: ProductRibbonDef[] = [
  {
    opacity: 0.68,
    start: [
      [-1.35, 0.42, -0.8, 0.048],
      [-0.66, 0.14, -0.3, 0.068],
      [-0.04, -0.18, 0.05, 0.078],
      [0.54, -0.34, -0.15, 0.074],
      [0.98, -0.1, -0.5, 0.062],
      [1.38, 0.28, -0.85, 0.046],
    ],
    end: [
      [-1.35, -0.34, -0.85, 0.046],
      [-0.62, -0.02, -0.35, 0.068],
      [0.06, 0.26, 0.05, 0.078],
      [0.62, 0.18, -0.15, 0.072],
      [1.04, -0.16, -0.45, 0.06],
      [1.38, -0.42, -0.8, 0.044],
    ],
  },
  {
    opacity: 0.4,
    start: [
      [-1.35, -0.48, -2.5, 0.028],
      [-0.58, -0.22, -2.1, 0.042],
      [0.1, 0.16, -1.8, 0.05],
      [0.68, 0.38, -2.0, 0.044],
      [1.06, 0.22, -2.3, 0.036],
      [1.38, -0.18, -2.6, 0.026],
    ],
    end: [
      [-1.35, 0.32, -2.5, 0.028],
      [-0.6, 0.12, -2.1, 0.042],
      [0.04, -0.24, -1.8, 0.05],
      [0.64, -0.36, -2.0, 0.044],
      [1.04, -0.08, -2.3, 0.036],
      [1.38, 0.34, -2.6, 0.026],
    ],
  },
];

/** [nx, ny, z, relativeSize, parallaxSpeed] — peripheral silver-steel cubes framing product cards. */
const PRODUCT_CUBES: [number, number, number, number, number][] = [
  [-0.86, 0.62, -0.7, 0.054, 0.9],
  [0.86, 0.52, -1.1, 0.06, 1.05],
  [-0.92, 0.04, -1.6, 0.042, 0.7],
  [0.9, -0.12, -0.5, 0.056, 1.15],
  [-0.84, -0.54, -0.9, 0.058, 0.95],
  [0.84, -0.62, -1.4, 0.046, 0.8],
  [-0.78, 0.94, -1.5, 0.044, 1.0],
  [0.8, -0.94, -0.8, 0.05, 0.85],
];

function createProductRibbon(def: ProductRibbonDef) {
  const count = def.start.length;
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
    const p = smooth(0, 1, progress);
    const halfW = vw * 0.5;
    const halfH = vh * 0.5;
    const widthUnit = Math.min(vw, vh);

    for (let i = 0; i < count; i++) {
      const a = def.start[i];
      const b = def.end[i];
      const nx = a[0] + (b[0] - a[0]) * p;
      const ny = a[1] + (b[1] - a[1]) * p;
      const nz = a[2] + (b[2] - a[2]) * p;
      const rw = a[3] + (b[3] - a[3]) * p;
      const wave = Math.sin(time * 0.6 + i * 0.9) * 0.07;

      control[i].set(nx * halfW, ny * halfH + wave, nz);
      widths[i] = rw * widthUnit;
    }

    const scrollTwist = Math.sin(p * Math.PI) * 0.65;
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
      const twist = Math.sin(u * 7.2 + time * 0.26) * (0.32 + scrollTwist) + 0.2;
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

function ProductsMobileRibbons({ scrollProgress }: { scrollProgress: MutableRefObject<number> }) {
  const ribbons = useMemo(() => PRODUCT_RIBBONS.map(createProductRibbon), []);
  const smoothScroll = useRef(0);

  useEffect(
    () => () => {
      ribbons.forEach((r) => {
        r.geometry.dispose();
        r.material.dispose();
      });
    },
    [ribbons],
  );

  const lastUpdate = useRef({ scroll: -1, time: -1 });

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

/** Concentric tilted white orbital rings echoing ProductsScene's centrepiece halos. */
function ProductsMobileRings({ scrollProgress }: { scrollProgress: MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const smoothScroll = useRef(0);

  useFrame(({ clock, viewport }, delta) => {
    const g = groupRef.current;
    if (!g) return;
    smoothScroll.current = THREE.MathUtils.damp(
      smoothScroll.current,
      scrollProgress.current,
      4.5,
      Math.min(delta, 0.05),
    );
    const t = clock.elapsedTime;
    const scale = Math.min(viewport.width, viewport.height) * 0.24;
    g.scale.setScalar(scale);
    g.position.y = (smoothScroll.current - 0.5) * -viewport.height * 0.14;
    g.rotation.set(
      -1.22 + Math.sin(t * 0.35) * 0.08 + (smoothScroll.current - 0.5) * 0.22,
      Math.cos(t * 0.25) * 0.12,
      t * 0.08,
    );
  });

  return (
    <group ref={groupRef} position={[0, 0, -2.8]}>
      <mesh>
        <torusGeometry args={[1.65, 0.014, 6, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.55} toneMapped={false} />
      </mesh>
      <mesh rotation={[0.24, 0.18, 0]}>
        <torusGeometry args={[2.35, 0.01, 6, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.34} toneMapped={false} />
      </mesh>
    </group>
  );
}

function ProductsMobileCubes({ scrollProgress }: { scrollProgress: MutableRefObject<number> }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const smoothScroll = useRef(0);

  useEffect(() => {
    const mesh = meshRef.current;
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

    PRODUCT_CUBES.forEach(([nx, ny, z, relSize, speed], i) => {
      const parallaxY = (smoothScroll.current - 0.5) * speed * halfH * 0.55;
      const bobY = Math.sin(t * 0.68 + i * 1.4) * 0.11;
      const driftX = Math.cos(t * 0.42 + i * 1.6) * 0.05;

      dummy.position.set(nx * halfW + driftX, ny * halfH + parallaxY + bobY, z);
      dummy.rotation.set(
        0.5 + Math.sin(t * 0.22 + i) * 0.3,
        0.6 + t * 0.14 * (i % 2 ? 1 : -1),
        0.15 + Math.cos(t * 0.18 + i) * 0.12,
      );
      dummy.scale.setScalar(sizeBase * relSize);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PRODUCT_CUBES.length]} frustumCulled={false}>
      <boxGeometry />
      <meshStandardMaterial color="#8b8e99" metalness={0.85} roughness={0.14} transparent opacity={0.82} />
    </instancedMesh>
  );
}

function ProductsMobileLighting() {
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
      <fog attach="fog" args={['#e0e1e7', 10, 26]} />
      <hemisphereLight args={['#ffffff', '#8e909c', 0.8]} />
      <directionalLight position={[4, 8, 7]} intensity={1.2} />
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

export default function MobileProductsCanvas({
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
      <ProductsMobileLighting />
      <ProductsMobileRings scrollProgress={scrollProgress} />
      <ProductsMobileRibbons scrollProgress={scrollProgress} />
      <ProductsMobileCubes scrollProgress={scrollProgress} />
      <ReadyBeacon onReady={onReady} />
    </Canvas>
  );
}
