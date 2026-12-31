'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { HERO_PANELS, toWorld, ZONES } from './design';
import { GlassPanel } from './GlassPanel';
import type { JourneyState } from './journey';
import { portraitSqueeze } from './portrait';
import { heroTexture, pugarchLogoBadgeTexture, softShadowTexture } from './textures';

/** Portrait placement of the floating panels: [centre x, centre y, scale]. */
const PORTRAIT_PANELS: Record<string, [number, number, number]> = {
  code: [656, 390, 0.72],
  globe: [1016, 375, 0.72],
  tag: [642, 600, 0.8],
  chart: [1030, 600, 0.88],
  blank: [836, 310, 0.82],
};

const HERO_CX = 836;

/** Spreads portrait panels horizontally when the viewport is wider than a phone. */
function portraitPanelPlace(id: string, squeeze: number): [number, number, number] {
  const [x, y, s] = PORTRAIT_PANELS[id];
  const spread = 1 + Math.max(0, (squeeze - 0.5) / 0.5) * 0.65;
  return [HERO_CX + (x - HERO_CX) * spread, y, s];
}

function makeTube(points: [number, number, number][], radius: number) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(...toWorld(x, y, z))));
  return { curve, geometry: new THREE.TubeGeometry(curve, 160, radius, 6, false) };
}

/** Dotted rotating globe inside the right-hand panel. */
function Globe({
  portrait,
  squeeze,
  journey,
}: {
  portrait: boolean;
  squeeze: number;
  journey: MutableRefObject<JourneyState>;
}) {
  const ref = useRef<THREE.Points>(null);
  const globePlace = portraitPanelPlace('globe', squeeze);
  const home = useMemo(
    () => (portrait ? toWorld(globePlace[0], globePlace[1], -0.2) : toWorld(1492, 328, -0.2)),
    [portrait, globePlace[0], globePlace[1]],
  );
  const geometry = useMemo(() => {
    const count = 1400;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.39996;
      pos.set([Math.cos(a) * r * 1.05, y * 1.05, Math.sin(a) * r * 1.05], i * 3);
    }
    return new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3));
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame(({ clock }, delta) => {
    const pts = ref.current;
    if (!pts) return;
    pts.rotation.y += delta * 0.18;
    const away = Math.min(1, Math.max(0, journey.current.s));
    const push = 1 + away * away * 1.6;
    const t = clock.elapsedTime;
    // Track the right-hand glass panel as the camera flies straight through the center.
    pts.position.set(
      home[0] * push + Math.sin(t * 0.4 + 2) * 0.05,
      home[1] * push + Math.sin(t * 0.6 + 1.7) * 0.09,
      home[2],
    );
  });
  return (
    <points
      ref={ref}
      geometry={geometry}
      position={home}
      scale={portrait ? globePlace[2] : 1}
    >
      <pointsMaterial color="#ffffff" size={0.035} transparent opacity={0.95} />
    </points>
  );
}

/** Stacked illuminated platform with the real PugArch logo. */
function Platform() {
  const mark = useMemo(pugarchLogoBadgeTexture, []);
  const shadow = useMemo(softShadowTexture, []);
  useEffect(
    () => () => {
      mark.dispose();
      shadow.dispose();
    },
    [mark, shadow],
  );
  const layers: [number, number, number, string][] = [
    // width, height, y offset, colour
    [4.6, 0.12, -0.42, '#A574C8'],
    [4.2, 0.2, -0.22, '#502870'],
    [2.9, 0.2, 0.08, '#502870'],
  ];
  const [x, y] = toWorld(838, 735, 0);
  return (
    <group position={[x, y, -0.4]} rotation={[0.2, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.55, 0]}>
        <planeGeometry args={[7, 3.4]} />
        <meshBasicMaterial map={shadow} transparent depthWrite={false} />
      </mesh>
      {layers.map(([w, h, oy, color]) => (
        <group key={oy} position={[0, oy, 0]}>
          <mesh>
            <boxGeometry args={[w, h, w * 0.5]} />
            <meshStandardMaterial color={color} metalness={0.75} roughness={0.22} />
          </mesh>
          <mesh position={[0, -h / 2 - 0.015, 0]}>
            <boxGeometry args={[w * 1.01, 0.028, w * 0.505]} />
            <meshBasicMaterial color="#E0506A" toneMapped={false} />
          </mesh>
        </group>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.19, 0]}>
        <planeGeometry args={[2.0, 0.89]} />
        <meshBasicMaterial map={mark} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Perspective floor lines, towers, orbital paths and travelling lights. */
function Architecture({ extendFloor }: { extendFloor: boolean }) {
  const floor = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const push = (a: number, b: number, c: number, d: number) =>
      pts.push(new THREE.Vector3(...toWorld(a, b, -1)), new THREE.Vector3(...toWorld(c, d, -1)));
    // On mobile portrait (<768px), extend perspective rays & rows far past the bottom viewport
    // edge so the floor grid never stops mid-screen as a hard horizontal cutoff.
    const endY = extendFloor ? 1480 : 960;
    const t = (endY - 668) / (960 - 668);
    for (let i = -7; i <= 7; i++) {
      const startX = 836 + i * 55;
      const endX = startX + i * 275 * t;
      push(startX, 668, endX, endY);
    }
    const rows = extendFloor
      ? [672, 690, 718, 762, 832, 935, 1080, 1260, 1470]
      : [672, 690, 718, 762, 832, 935];
    const rowMinX = extendFloor ? -600 : -200;
    const rowMaxX = extendFloor ? 2272 : 1872;
    rows.forEach((py) => push(rowMinX, py, rowMaxX, py));
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [extendFloor]);
  const paths = useMemo(
    () => [
      makeTube([[330, 262, -1], [130, 290, 0], [34, 305, 0.4], [90, 370, 0.8], [330, 480, 0.6], [640, 580, -2], [900, 620, -4]], 0.014),
      makeTube([[720, 640, -4], [1150, 540, -2], [1400, 420, 0], [1600, 250, 0.6], [1700, 160, 0]], 0.014),
      makeTube([[-60, 790, 1], [500, 640, -2], [1100, 690, -1], [1740, 872, 1]], 0.012),
    ],
    [],
  );
  useEffect(
    () => () => {
      floor.dispose();
      paths.forEach((p) => p.geometry.dispose());
    },
    [floor, paths],
  );
  const lights = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(({ clock }) => {
    paths.forEach((p, i) => {
      const m = lights.current[i];
      if (m) p.curve.getPointAt((clock.elapsedTime * 0.07 + i * 0.33) % 1, m.position);
    });
  });
  const towers: [number, number, number, number, number][] = [
    // px, py (centre), width px, height px, depth
    [115, 580, 78, 200, -3], [40, 665, 130, 50, -2], [170, 668, 330, 40, -3.5],
    [1620, 570, 110, 225, -3], [1345, 678, 200, 34, -3.5],
  ];
  return (
    <group>
      <lineSegments geometry={floor}>
        <lineBasicMaterial color="#E0506A" transparent opacity={0.34} />
      </lineSegments>
      {towers.map(([px, py, w, h, z]) => (
        <mesh key={`${px}-${py}`} position={toWorld(px, py, z)}>
          <boxGeometry args={[(w / 100) * 1.2, (h / 100) * 1.2, 0.8]} />
          <meshStandardMaterial color="#A574C8" emissive="#502870" emissiveIntensity={0.08} metalness={0.55} roughness={0.22} transparent opacity={0.58} />
        </mesh>
      ))}
      {paths.map((p, i) => (
        <group key={i}>
          <mesh geometry={p.geometry}>
            <meshBasicMaterial color="#E0506A" transparent opacity={0.62} toneMapped={false} />
          </mesh>
          <mesh ref={(m) => void (lights.current[i] = m)}>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshBasicMaterial color="#B81020" toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function HeroWorld({ journey }: { journey: MutableRefObject<JourneyState> }) {
  const size = useThree((st) => st.size);
  const squeeze = journey.current.portrait ? portraitSqueeze(size.width, size.height) : 1;
  const root = useRef<THREE.Group>(null);
  const panels = useRef<(THREE.Group | null)[]>([]);
  const textures = useMemo(() => HERO_PANELS.map((p) => heroTexture(p.id)), []);
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);
  const homes = useMemo(() => new Map<THREE.Group, THREE.Vector3>(), []);
  const squeezeRef = useRef(squeeze);
  squeezeRef.current = squeeze;
  useEffect(() => {
    homes.clear();
  }, [squeeze, homes]);

  useFrame(({ clock }) => {
    const s = journey.current.s;
    if (!root.current) return;
    root.current.visible = s < 0.98;
    const t = clock.elapsedTime;
    const away = Math.min(1, Math.max(0, s));
    panels.current.forEach((g, i) => {
      if (!g) return;
      let home = homes.get(g);
      if (!home) {
        home = g.position.clone();
        const place = journey.current.portrait ? portraitPanelPlace(HERO_PANELS[i].id, squeezeRef.current) : undefined;
        if (place) {
          home.fromArray(toWorld(place[0], place[1], HERO_PANELS[i].z));
          g.scale.setScalar(place[2]);
        }
        homes.set(g, home);
      }
      // Float, then clear the camera's path sideways as it flies through.
      const push = 1 + away * away * 1.6;
      g.position.set(
        home.x * push + Math.sin(t * 0.4 + i * 2) * 0.05,
        home.y * push + Math.sin(t * 0.6 + i * 1.7) * 0.09,
        home.z,
      );
      g.rotation.y = Math.sin(t * 0.35 + i) * 0.07 + away * (home.x < 0 ? 0.7 : -0.7);
      g.rotation.x = Math.cos(t * 0.3 + i * 1.3) * 0.035;
    });
  });

  return (
    <group ref={root} position={ZONES[0]}>
      {HERO_PANELS.map((p, i) => (
        <GlassPanel key={p.id} ref={(g) => void (panels.current[i] = g)} quad={p.quad} z={p.z} map={textures[i]} />
      ))}
      <Globe portrait={!!journey.current.portrait} squeeze={squeeze} journey={journey} />
      <Platform />
      <group scale={[squeeze, 1, 1]}>
        <Architecture extendFloor={!!journey.current.portrait && size.width < 768} />
      </group>
    </group>
  );
}
