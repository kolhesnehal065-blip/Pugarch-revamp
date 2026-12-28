'use client';

import { useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CAMERA_D, smooth, toWorld } from '../journey/design';
import { fragmentShader, vertexShader } from '../journey/Ribbons';
import { PUGARCH_LOGO_ASPECT, pugarchLogoTexture } from '../journey/textures';
import { PRODUCTS } from './data';

type Progress = MutableRefObject<number>;
/** Portrait only: [screenX, screenY, slotW?, slotH?] (CSS px in the stage) for each island (index 0..3) and the centre Mark (index 4). */
export type Anchors = MutableRefObject<number[][]>;
/** Portrait: reference pixels across the screen width. */
const PORTRAIT_W = 760;
/** toWorld() is centred on the journey frame; this reference is centred 33px higher. */
const world = (px: number, py: number, z = 0) => toWorld(px, py + 33, z);

const SILVER = '#D9D8DA';
const STEEL = '#85818A';
const DARK = '#3C1F50';

const materialCache = new Map<string, THREE.MeshStandardMaterial>();
function getMetalMaterial(color: string, rough: number) {
  const key = `${color}:${rough}`;
  let mat = materialCache.get(key);
  if (!mat) {
    mat = new THREE.MeshStandardMaterial({ color, metalness: 0.8, roughness: rough });
    materialCache.set(key, mat);
  }
  return mat;
}

function Metal({ color = SILVER, rough = 0.25 }: { color?: string; rough?: number }) {
  const material = useMemo(() => getMetalMaterial(color, rough), [color, rough]);
  return <primitive object={material} attach="material" />;
}

function useRounded(w: number, h: number, d: number) {
  const g = useMemo(() => new RoundedBoxGeometry(w, h, d, 2, Math.min(0.09, h / 2.2)), [w, h, d]);
  useEffect(() => () => g.dispose(), [g]);
  return g;
}

/** Layered platform that every product model stands on. Its top surface is y = 0. */
function Base({ width }: { width: number }) {
  const top = useRounded(width, 0.14, width * 0.56);
  const mid = useRounded(width * 1.02, 0.16, width * 0.58);
  const low = useRounded(width * 0.94, 0.1, width * 0.52);
  return (
    <group>
      <mesh geometry={top} position={[0, -0.07, 0]}><Metal /></mesh>
      <mesh geometry={mid} position={[0, -0.22, 0]}><Metal color={DARK} rough={0.18} /></mesh>
      <mesh geometry={low} position={[0, -0.36, 0]}><Metal color={STEEL} /></mesh>
    </group>
  );
}

function Tree({ x, z, s = 1 }: { x: number; z: number; s?: number }) {
  return (
    <group position={[x, 0, z]} scale={s}>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.025, 0.035, 0.2, 6]} />
        <meshStandardMaterial color={DARK} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 0.26 + i * 0.15, 0]}>
          <coneGeometry args={[0.2 - i * 0.045, 0.26, 9]} />
          <meshStandardMaterial color="#4a4d57" roughness={0.8} flatShading />
        </mesh>
      ))}
    </group>
  );
}

function SmallBuilding({ x, z, rotation = 0 }: { x: number; z: number; rotation?: number }) {
  return (
    <group position={[x, 0, z]} rotation={[0, rotation, 0]} name="field-building">
      {/* Plinth */}
      <mesh position={[0, 0.025, 0]}>
        <boxGeometry args={[0.48, 0.05, 0.36]} />
        <Metal color={DARK} />
      </mesh>
      {/* Main body */}
      <mesh position={[0, 0.24, 0]}>
        <boxGeometry args={[0.42, 0.38, 0.3]} />
        <Metal color="#a9acb8" rough={0.14} />
      </mesh>
      {/* Roof slab & small rooftop unit */}
      <mesh position={[0, 0.445, 0]}>
        <boxGeometry args={[0.47, 0.035, 0.35]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[-0.08, 0.495, -0.02]}>
        <boxGeometry args={[0.14, 0.065, 0.12]} />
        <Metal color={DARK} rough={0.18} />
      </mesh>
      {/* Door */}
      <mesh position={[0, 0.135, 0.155]}>
        <boxGeometry args={[0.095, 0.17, 0.02]} />
        <Metal color={DARK} rough={0.12} />
      </mesh>
      {/* Front windows */}
      {[-0.12, 0.12].map((wx) => (
        <mesh key={wx} position={[wx, 0.31, 0.155]}>
          <boxGeometry args={[0.085, 0.095, 0.02]} />
          <Metal color="#4d515d" rough={0.08} />
        </mesh>
      ))}
      {/* Mid floor trim */}
      <mesh position={[0, 0.235, 0.155]}>
        <boxGeometry args={[0.44, 0.02, 0.025]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function FieldMan({ x, z, rotation = 0 }: { x: number; z: number; rotation?: number }) {
  return (
    <group position={[x, 0, z]} rotation={[0, rotation, 0]} name="field-man">
      {/* Legs */}
      <mesh position={[-0.032, 0.085, 0]}>
        <capsuleGeometry args={[0.022, 0.11, 6, 12]} />
        <Metal color={DARK} rough={0.35} />
      </mesh>
      <mesh position={[0.032, 0.085, 0]}>
        <capsuleGeometry args={[0.022, 0.11, 6, 12]} />
        <Metal color={DARK} rough={0.35} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 0.23, 0]}>
        <capsuleGeometry args={[0.056, 0.1, 8, 16]} />
        <Metal color="#6d707c" rough={0.28} />
      </mesh>
      {/* Arms */}
      <mesh position={[-0.072, 0.22, 0]} rotation={[0, 0, 0.16]}>
        <capsuleGeometry args={[0.018, 0.09, 6, 10]} />
        <Metal color="#6d707c" rough={0.28} />
      </mesh>
      <mesh position={[0.072, 0.22, 0]} rotation={[0, 0, -0.16]}>
        <capsuleGeometry args={[0.018, 0.09, 6, 10]} />
        <Metal color="#6d707c" rough={0.28} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.375, 0]}>
        <sphereGeometry args={[0.052, 20, 16]} />
        <Metal color="#b8bbc4" rough={0.22} />
      </mesh>
    </group>
  );
}

function FieldModel() {
  const road = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      [[-1.5, 0.02, 0.7], [-0.6, 0.02, 0.1], [0.1, 0.02, 0.45], [0.7, 0.02, 0.1], [0.55, 0.02, -0.6]].map(
        (p) => new THREE.Vector3(...(p as [number, number, number])),
      ),
    );
    return new THREE.TubeGeometry(curve, 60, 0.035, 6, false);
  }, []);
  useEffect(() => () => road.dispose(), [road]);
  return (
    <group>
      {[[-1.2, -0.5, 0.55, 0.5], [-0.55, -0.65, 0.65, 0.65], [0.15, -0.7, 0.5, 0.4], [-1.45, 0.05, 0.4, 0.28]].map(
        ([x, z, r, h]) => (
          <mesh key={`${x}${z}`} position={[x, h / 2, z]}>
            <coneGeometry args={[r, h, 7]} />
            <meshStandardMaterial color="#9da0aa" roughness={0.9} flatShading />
          </mesh>
        ),
      )}
      <mesh geometry={road}><meshBasicMaterial color="#ffffff" /></mesh>
      {/* Vehicle */}
      <group position={[-0.05, 0.14, 0.35]} rotation={[0, -0.35, 0]}>
        <mesh><boxGeometry args={[0.56, 0.14, 0.28]} /><Metal color={STEEL} /></mesh>
        <mesh position={[-0.04, 0.13, 0]}><boxGeometry args={[0.3, 0.13, 0.26]} /><Metal color={DARK} rough={0.1} /></mesh>
        {[[-0.18, 0.14], [0.18, 0.14], [-0.18, -0.14], [0.18, -0.14]].map(([x, z]) => (
          <mesh key={`${x}${z}`} position={[x, -0.08, z]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.05, 14]} />
            <meshStandardMaterial color="#17181d" />
          </mesh>
        ))}
      </group>
      {/* Small building & field worker */}
      <SmallBuilding x={0.82} z={0.4} rotation={-0.28} />
      <FieldMan x={0.46} z={0.56} rotation={-0.2} />
      {/* Location pin */}
      <group position={[0.55, 1.05, -0.35]} name="pin">
        <mesh><torusGeometry args={[0.19, 0.09, 12, 28]} /><Metal color="#e3e4ea" /></mesh>
        <mesh position={[0, -0.39, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.2, 0.38, 20]} /><Metal color="#e3e4ea" /></mesh>
      </group>
      <Tree x={1.05} z={-0.15} s={1.15} />
      <Tree x={1.45} z={0.05} />
    </group>
  );
}

function FacilityModel() {
  const floors = [0.2, 0.44, 0.68, 0.92];
  return (
    <group>
      <mesh position={[-0.05, 0.58, -0.15]}><boxGeometry args={[1.55, 1.16, 0.7]} /><Metal color="#a9acb8" rough={0.12} /></mesh>
      <mesh position={[-0.45, 0.72, 0.02]}><boxGeometry args={[0.28, 1.44, 0.62]} /><Metal color={DARK} /></mesh>
      {floors.map((y) => (
        <group key={y}>
          <mesh position={[0.02, y + 0.11, 0.21]}><boxGeometry args={[1.66, 0.035, 0.04]} /><meshBasicMaterial color="#ffffff" /></mesh>
          {[-0.68, -0.18, 0.03, 0.24, 0.45, 0.66].map((x) => (
            <mesh key={x} position={[x, y, 0.205]}><boxGeometry args={[0.16, 0.16, 0.02]} /><Metal color="#4d515d" rough={0.08} /></mesh>
          ))}
        </group>
      ))}
      <mesh position={[0.3, 0.17, 0.3]}><boxGeometry args={[0.55, 0.06, 0.25]} /><Metal color={DARK} /></mesh>
      {[-1.4, -1.12, 1.08, 1.38].map((x, i) => (
        <Tree key={x} x={x} z={0.15 + (i % 2) * 0.2} s={0.7} />
      ))}
    </group>
  );
}

function Person({ x, z, s }: { x: number; z: number; s: number }) {
  return (
    <group position={[x, 0.22, z]} scale={s}>
      <mesh position={[0, 0.28, 0]}><capsuleGeometry args={[0.19, 0.26, 8, 20]} /><Metal color="#6d707c" /></mesh>
      <mesh position={[0, 0.82, 0]}><sphereGeometry args={[0.16, 28, 20]} /><Metal color="#6d707c" /></mesh>
    </group>
  );
}

function EmployeeModel() {
  return (
    <group>
      <mesh position={[0, 0.07, 0]}><cylinderGeometry args={[0.95, 0.98, 0.14, 48]} /><Metal color={STEEL} /></mesh>
      <mesh position={[0, 0.18, 0]}><cylinderGeometry args={[0.78, 0.8, 0.08, 48]} /><Metal /></mesh>
      <Person x={-0.5} z={0} s={0.82} />
      <Person x={0.5} z={0} s={0.82} />
      <Person x={0} z={0.15} s={1.12} />
      <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.35, 0.018, 8, 90]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function ForestModel() {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const coneRef = useRef<THREE.InstancedMesh>(null);
  const trees = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        // Deterministic scatter, so the forest looks the same on every visit.
        const r = (n: number) => Math.abs(Math.sin((i + 1) * n) * 43758.5453) % 1;
        return { x: -1.7 + (i % 8) * 0.48 + r(12.9) * 0.2, z: -0.75 + Math.floor(i / 8) * 0.62 + r(78.2) * 0.2, s: 0.65 + r(39.4) * 0.6 };
      }),
    [],
  );

  useEffect(() => {
    const trunks = trunkRef.current;
    const cones = coneRef.current;
    if (!trunks || !cones) return;
    const dummy = new THREE.Object3D();
    trees.forEach((t, i) => {
      dummy.position.set(t.x, 0.1 * t.s, t.z);
      dummy.scale.setScalar(t.s);
      dummy.updateMatrix();
      trunks.setMatrixAt(i, dummy.matrix);

      for (let j = 0; j < 3; j++) {
        const coneScale = (0.2 - j * 0.045) / 0.2;
        dummy.position.set(t.x, (0.26 + j * 0.15) * t.s, t.z);
        dummy.scale.set(t.s * coneScale, t.s, t.s * coneScale);
        dummy.updateMatrix();
        cones.setMatrixAt(i * 3 + j, dummy.matrix);
      }
    });
    trunks.instanceMatrix.needsUpdate = true;
    cones.instanceMatrix.needsUpdate = true;
  }, [trees]);

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[undefined, undefined, trees.length]}>
        <cylinderGeometry args={[0.025, 0.035, 0.2, 6]} />
        <meshStandardMaterial color={DARK} />
      </instancedMesh>
      <instancedMesh ref={coneRef} args={[undefined, undefined, trees.length * 3]}>
        <coneGeometry args={[0.2, 0.26, 9]} />
        <meshStandardMaterial color="#4a4d57" roughness={0.8} flatShading />
      </instancedMesh>
    </group>
  );
}

/** A product island: rises out of depth as its scroll beat arrives, then floats. */
function Island({ index, width, progress, anchors, children }: { index: number; width: number; progress: Progress; anchors?: Anchors; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const pinRef = useRef<THREE.Object3D | null>(null);
  const [x, y] = PRODUCTS[index].island;
  const home = useMemo(() => world(x, y), [x, y]);
  useEffect(() => {
    if (ref.current) pinRef.current = ref.current.getObjectByName('pin') ?? null;
  }, []);
  useFrame(({ clock, size }) => {
    const g = ref.current;
    if (!g) return;
    const enter = smooth(index * 0.09, 0.54 + index * 0.09, progress.current);
    g.visible = enter > 0.001;
    if (!g.visible) return;
    const anchor = anchors?.current[index];
    const fitScale = Math.min(size.width / PORTRAIT_W, size.height / 760);
    const unit = fitScale * 100;
    const px = anchor ? (anchor[0] - size.width / 2) / unit : home[0];
    const py = anchor ? (size.height / 2 - anchor[1]) / unit : home[1];
    // Fit every island cleanly inside its measured slot across phones and tablets.
    let portraitScale = index === 3 ? 0.72 : 0.84;
    if (anchor && anchor[2] && anchor[3]) {
      const slotWorldW = anchor[2] / unit;
      const slotWorldH = anchor[3] / unit;
      const modelH = index === 1 ? 1.92 : index === 0 ? 1.88 : index === 2 ? 1.62 : 1.28;
      const byW = (slotWorldW * 0.92) / (width * 1.02);
      const byH = (slotWorldH * 0.96) / modelH;
      portraitScale = Math.min(portraitScale, byW, byH);
      portraitScale = Math.max(0.36, portraitScale);
    }
    g.scale.setScalar(anchor ? portraitScale : 1);
    const rest = 1 - enter;
    const t = clock.elapsedTime;
    const side = px < 0 ? -1 : 1;
    // Match desktop entrance choreography (wide sweep + depth fly-in + spin) scaled proportionally on portrait.
    g.position.set(
      px + side * rest * (anchor ? 4.2 : 5),
      py - rest * (anchor ? 2.4 : 3) + Math.sin(t * 0.8 + index * 1.7) * 0.045,
      -rest * (anchor ? 6.5 : 8),
    );
    g.rotation.set(0.3, rest * side * -1.8 + Math.sin(t * 0.3 + index) * 0.07, 0);
    if (pinRef.current) pinRef.current.position.y = 1.05 + Math.sin(t * 2) * 0.08;
  });
  return (
    <group ref={ref}>
      <Base width={width} />
      {children}
    </group>
  );
}

/** The real PugArch logo floating in the centre with crisp 3D depth slices. */
function Mark({ progress, anchors }: { progress: Progress; anchors?: Anchors }) {
  const ref = useRef<THREE.Group>(null);
  const logoTex = useMemo(() => pugarchLogoTexture(), []);
  const coreTex = useMemo(() => pugarchLogoTexture('#d6d4e2'), []);
  useEffect(
    () => () => {
      logoTex.dispose();
      coreTex.dispose();
    },
    [logoTex, coreTex],
  );
  const home = world(845, 412);
  const rings = useRef<THREE.Group>(null);
  const logoW = 2.45;
  const logoH = logoW / PUGARCH_LOGO_ASPECT;
  const coreSlices = [-0.048, -0.032, -0.016, 0, 0.016, 0.032, 0.048];
  useFrame(({ clock, size }) => {
    if (!ref.current) return;
    const enter = smooth(0, 0.48, progress.current);
    // Portrait: the mark floats cleanly inside the measured centre slot between the two rows.
    const spot = anchors?.current[4];
    const unit = Math.min(size.width / PORTRAIT_W, size.height / 760) * 100;
    const x = spot ? (spot[0] - size.width / 2) / unit : home[0];
    const y = spot ? (size.height / 2 - spot[1]) / unit : home[1];
    let shrink = 1;
    if (spot) {
      if (spot[2] && spot[3]) {
        const slotW = spot[2] / unit;
        const slotH = spot[3] / unit;
        shrink = Math.min(0.86, (slotW * 0.65) / logoW, (slotH * 0.82) / logoH);
        shrink = Math.max(0.48, shrink);
      } else {
        shrink = 0.6;
      }
    }
    ref.current.position.set(x, y + Math.sin(clock.elapsedTime) * 0.08, 0);
    if (rings.current) {
      const base = world(845, 482, -0.5);
      rings.current.position.set(x - base[0] * shrink, y - 0.7 * shrink - base[1] * shrink, 0);
      rings.current.scale.setScalar(shrink);
    }
    ref.current.rotation.y = 0.22 + (1 - enter) * Math.PI * 2 + Math.sin(clock.elapsedTime * 0.5) * 0.2;
    ref.current.scale.setScalar((0.4 + enter * 0.6) * shrink);
  });
  return (
    <>
      <group ref={ref}>
        {coreSlices.map((z) => (
          <mesh key={z} position={[0, 0, z]}>
            <planeGeometry args={[logoW, logoH]} />
            <meshStandardMaterial map={coreTex} alphaTest={0.35} metalness={0.55} roughness={0.28} side={THREE.DoubleSide} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.062]}>
          <planeGeometry args={[logoW, logoH]} />
          <meshBasicMaterial map={logoTex} transparent alphaTest={0.05} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, -0.062]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[logoW, logoH]} />
          <meshBasicMaterial map={logoTex} transparent alphaTest={0.05} toneMapped={false} />
        </mesh>
      </group>
      <group ref={rings}>
      {[1.15, 1.75].map((r, i) => (
        <mesh key={r} position={world(845, 482, -0.5)} rotation={[-1.3, 0, 0]}>
          <torusGeometry args={[r, 0.012, 6, 100]} />
          <meshBasicMaterial color={i === 0 ? '#E0506A' : '#E9DCEB'} transparent opacity={i === 0 ? 0.55 : 0.7} />
        </mesh>
      ))}
      </group>
    </>
  );
}

/** Chrome ribbons weaving between the islands; they draw themselves as you scroll. */
const PATHS: [number, number, number][][] = [
  [[330, 330, -2], [170, 370, -0.5], [130, 440, 0.6], [240, 495, 1], [500, 490, 0.2], [700, 420, -2]],
  [[560, 610, -1], [300, 660, 0], [260, 720, 1.1], [420, 765, 1.2], [700, 720, 0], [860, 590, -2], [1150, 510, -1], [1440, 420, 0], [1600, 310, 0.3], [1540, 250, -1.5], [1330, 330, -3]],
];
const SEG = 56;

function Ribbons({ progress }: { progress: Progress }) {
  const ribbons = useMemo(
    () =>
      PATHS.map((pts) => {
        const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(...world(x, y, z))), false, 'centripetal');
        const geometry = new THREE.BufferGeometry();
        const positions = new THREE.BufferAttribute(new Float32Array((SEG + 1) * 6), 3);
        const uv = new Float32Array((SEG + 1) * 4);
        const index: number[] = [];
        for (let i = 0; i <= SEG; i++) {
          uv.set([i / SEG, 0, i / SEG, 1], i * 4);
          if (i < SEG) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
        }
        geometry.setAttribute('position', positions);
        geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
        geometry.setIndex(index);
        const material = new THREE.ShaderMaterial({
          vertexShader, fragmentShader,
          uniforms: { uTime: { value: 0 }, uOpacity: { value: 0.96 } },
          transparent: true, side: THREE.DoubleSide,
        });
        return { curve, geometry, positions, material };
      }),
    [],
  );
  useEffect(() => () => ribbons.forEach((r) => { r.geometry.dispose(); r.material.dispose(); }), [ribbons]);
  const tmp = useMemo(() => ({ p: new THREE.Vector3(), t: new THREE.Vector3(), side: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0) }), []);
  const lastUpdate = useRef({ drawn: -1, time: -1 });
  useFrame(({ clock }) => {
    const drawn = Math.max(0.001, smooth(0, 0.88, progress.current));
    const time = clock.elapsedTime;
    const needsGeometry = Math.abs(drawn - lastUpdate.current.drawn) > 0.0015 || time - lastUpdate.current.time > 0.066;
    if (needsGeometry) {
      lastUpdate.current.drawn = drawn;
      lastUpdate.current.time = time;
    }
    ribbons.forEach(({ curve, geometry, positions, material }, r) => {
      if (needsGeometry) {
        for (let i = 0; i <= SEG; i++) {
          const u = (i / SEG) * drawn;
          curve.getPoint(u, tmp.p);
          curve.getTangent(u, tmp.t);
          // A mostly upright band, like the chrome loops in the approved design.
          tmp.side.copy(tmp.up).applyAxisAngle(tmp.t, Math.sin(u * 9 + time * 0.3 + r) * 0.3);
          const half = 0.14 * Math.min(1, Math.min(i, SEG - i) / 12);
          const y = tmp.p.y + Math.sin(time * 0.6 + u * 8) * 0.04;
          positions.setXYZ(i * 2, tmp.p.x + tmp.side.x * half, y + tmp.side.y * half, tmp.p.z + tmp.side.z * half);
          positions.setXYZ(i * 2 + 1, tmp.p.x - tmp.side.x * half, y - tmp.side.y * half, tmp.p.z - tmp.side.z * half);
        }
        positions.needsUpdate = true;
        geometry.computeVertexNormals();
      }
      material.uniforms.uTime.value = time;
    });
  });
  return <>{ribbons.map((r, i) => <mesh key={i} geometry={r.geometry} material={r.material} frustumCulled={false} />)}</>;
}

const CUBES: [number, number, number, number][] = [
  [92, 290, 0, 46], [128, 697, 0.8, 48], [213, 812, 0.5, 34], [1618, 566, -0.5, 32], [1562, 700, 1, 56],
];

function Scenery({ progress, anchors }: { progress: Progress; anchors?: Anchors }) {
  const cubes = useRef<THREE.InstancedMesh>(null);
  const floorRef = useRef<THREE.Group>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const grid = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const push = (a: number, b: number, c: number, d: number) =>
      pts.push(new THREE.Vector3(...world(a, b, -3)), new THREE.Vector3(...world(c, d, -3)));
    for (let i = -6; i <= 6; i++) push(836 + i * 90, 730, 836 + i * 330, 1000);
    [745, 775, 825, 910].forEach((y) => push(-300, y, 1972, y));
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);
  useEffect(() => () => grid.dispose(), [grid]);
  useFrame(({ clock, size }) => {
    const rest = 1 - smooth(0, 0.72, progress.current);
    const t = clock.elapsedTime;
    const isPortrait = !!anchors;
    const unit = Math.min(size.width / PORTRAIT_W, size.height / 760) * 100;
    const halfW = size.width / unit / 2;
    const halfH = size.height / unit / 2;

    if (floorRef.current) {
      if (isPortrait) {
        // Anchor the silver platform, red orbital ring & perspective grid along the bottom edge,
        // matching the desktop composition edge-to-edge on phones and upright tablets.
        const floorScale = Math.min(0.76, Math.max(0.52, (halfW * 2) / 13.8));
        const floorHomeY = world(838, 825, -1)[1];
        const targetBottomY = -halfH + 0.38;
        floorRef.current.scale.setScalar(floorScale);
        floorRef.current.position.set(0, targetBottomY - floorHomeY * floorScale, 0);
      } else {
        floorRef.current.scale.setScalar(1);
        floorRef.current.position.set(0, 0, 0);
      }
    }

    const mesh = cubes.current;
    if (!mesh) return;
    CUBES.forEach(([px, py, z, sizePx], i) => {
      let hx: number;
      let hy: number;
      let sc: number;
      if (isPortrait) {
        // Place the 5 floating crimson cubes cleanly along the outer edges flanking the 2x2 islands & cards.
        const edgePositions: [number, number][] = [
          [-halfW * 0.89, halfH * 0.34],
          [-halfW * 0.86, -halfH * 0.24],
          [-halfW * 0.72, -halfH * 0.74],
          [halfW * 0.90, -halfH * 0.14],
          [halfW * 0.82, -halfH * 0.62],
        ];
        [hx, hy] = edgePositions[i];
        sc = (sizePx / 100) * 0.56;
      } else {
        const home = world(px, py, z);
        hx = home[0];
        hy = home[1];
        sc = (sizePx / 100) * 0.72;
      }
      dummy.position.set(hx * (1 + rest * 0.8), hy + Math.sin(t * 0.7 + i) * 0.12 - rest * (i + 1) * 0.5, z);
      dummy.rotation.set(0.5 + rest * 3, 0.6 + t * 0.15 * (i % 2 ? 1 : -1), 0.15);
      dummy.scale.setScalar(sc);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <group ref={floorRef}>
        <lineSegments geometry={grid}><lineBasicMaterial color="#E0506A" transparent opacity={0.34} /></lineSegments>
        <mesh position={world(838, 825, -1)} rotation={[0.13, 0, 0]}>
          <cylinderGeometry args={[4.1, 4.15, 0.12, 80]} />
          <Metal />
        </mesh>
        <mesh position={world(836, 790, -0.5)} rotation={[-1.45, 0, 0]} scale={[1, 0.55, 1]}>
          <torusGeometry args={[7.7, 0.014, 6, 180]} />
          <meshBasicMaterial color="#B81020" transparent opacity={0.55} />
        </mesh>
      </group>
      <instancedMesh ref={cubes} args={[undefined, undefined, CUBES.length]} frustumCulled={false}>
        <boxGeometry />
        <Metal color="#B81020" rough={0.18} />
      </instancedMesh>
    </>
  );
}

function World({ progress, anchors }: { progress: Progress; anchors?: Anchors }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const ribbonsRef = useRef<THREE.Group>(null);
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    // Pre-compile all shaders before the first scroll enters this section.
    gl.compile(scene, camera);
    return () => {
      scene.environment = null;
      target.dispose();
      room.dispose();
      pmrem.dispose();
    };
  }, [gl, scene, camera]);
  useFrame(({ camera, size }) => {
    const cam = camera as THREE.PerspectiveCamera;
    const scale = anchors
      ? Math.min(size.width / PORTRAIT_W, size.height / 760)
      : Math.min(size.width / 1672, size.height / 875);
    const fov = THREE.MathUtils.radToDeg(2 * Math.atan(size.height / scale / 200 / CAMERA_D));
    if (Math.abs(cam.fov - fov) > 0.001) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    if (ribbonsRef.current) {
      if (anchors) {
        const unit = scale * 100;
        const halfW = size.width / unit / 2;
        const spot = anchors.current[4];
        const rowTop = anchors.current[0];
        const rowBot = anchors.current[2];
        const centerY = spot ? (size.height / 2 - spot[1]) / unit : 0;
        const rowSpan =
          rowTop && rowBot ? Math.abs(rowBot[1] - rowTop[1]) / unit : 4.2;
        const xScale = Math.min(0.68, Math.max(0.48, (halfW * 2) / 14.4));
        const yScale = Math.min(1.35, Math.max(0.75, rowSpan / 3.4));
        ribbonsRef.current.scale.set(xScale, yScale, 1);
        ribbonsRef.current.position.set(0, centerY + 0.35 * yScale, 0);
      } else {
        ribbonsRef.current.scale.set(1, 1, 1);
        ribbonsRef.current.position.set(0, 0, 0);
      }
    }
  });
  return (
    <>
      <hemisphereLight args={['#ffffff', '#8e909c', 0.8]} />
      <directionalLight position={[4, 8, 7]} intensity={1.3} />
      <Scenery progress={progress} anchors={anchors} />
      <group ref={ribbonsRef}>
        <Ribbons progress={progress} />
      </group>
      <Mark progress={progress} anchors={anchors} />
      <Island anchors={anchors} index={0} width={3.3} progress={progress}><FieldModel /></Island>
      <Island anchors={anchors} index={1} width={3.1} progress={progress}><FacilityModel /></Island>
      <Island anchors={anchors} index={2} width={3.0} progress={progress}><EmployeeModel /></Island>
      <Island anchors={anchors} index={3} width={3.8} progress={progress}><ForestModel /></Island>
    </>
  );
}

export default function ProductsScene({ progress, active, anchors }: { progress: Progress; active: boolean; anchors?: Anchors }) {
  return (
    <Canvas
      flat
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 35, near: 0.1, far: 60, position: [0, 0, CAMERA_D] }}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
      aria-hidden="true"
    >
      <World progress={progress} anchors={anchors} />
    </Canvas>
  );
}
