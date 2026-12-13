'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ServiceOfficeCanvasProps {
  scrollProgressRef: React.RefObject<number>;
  onStationArrivalChange: (stationIdx: number | null) => void;
  onWalkingStateChange: (isWalking: boolean) => void;
  className?: string;
}

interface PovStop {
  pStart: number;
  pEnd: number;
  pos: THREE.Vector3;
  lookAt: THREE.Vector3;
  stationIdx: number | null;
}

const POV_STOPS: PovStop[] = [
  {
    pStart: 0.0,
    pEnd: 0.08,
    pos: new THREE.Vector3(0, 1.65, 2.5),
    lookAt: new THREE.Vector3(0, 1.4, -12.0),
    stationIdx: null,
  },
  {
    pStart: 0.14,
    pEnd: 0.28,
    pos: new THREE.Vector3(-0.9, 1.62, -2.6),
    lookAt: new THREE.Vector3(-2.4, 1.25, -4.0),
    stationIdx: 0,
  },
  {
    pStart: 0.38,
    pEnd: 0.52,
    pos: new THREE.Vector3(0.9, 1.62, -11.6),
    lookAt: new THREE.Vector3(2.4, 1.25, -13.0),
    stationIdx: 1,
  },
  {
    pStart: 0.62,
    pEnd: 0.76,
    pos: new THREE.Vector3(-0.9, 1.62, -20.6),
    lookAt: new THREE.Vector3(-2.4, 1.25, -22.0),
    stationIdx: 2,
  },
  {
    pStart: 0.84,
    pEnd: 1.0,
    pos: new THREE.Vector3(0, 1.85, -27.2),
    lookAt: new THREE.Vector3(0, 1.15, -32.2),
    stationIdx: 3,
  },
];

function createRoleBadgeTexture(label: string, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 512, 128);

  // Subtle drop shadow
  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;

  // Pill background
  const x = 24;
  const y = 24;
  const w = 464;
  const h = 76;
  const r = 38;

  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();

  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  // 2px crisp accent border
  ctx.lineWidth = 3;
  ctx.strokeStyle = accentHex;
  ctx.stroke();

  // Colored status dot
  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.arc(x + 38, y + h / 2, 10, 0, Math.PI * 2);
  ctx.fill();

  // Bold #0F172A label
  ctx.fillStyle = '#0F172A';
  ctx.font = '700 32px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 64, y + h / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createScreenTexture(
  drawFn: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  width = 256,
  height = 160
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  drawFn(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

interface CharacterHandles {
  group: THREE.Group;
  torso: THREE.Mesh;
  head: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  typingOffset: number;
  isSpeaking: boolean;
  baseYaw: number;
}

export function ServiceOfficeCanvas({
  scrollProgressRef,
  onStationArrivalChange,
  onWalkingStateChange,
  className = '',
}: ServiceOfficeCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const arrivalCbRef = useRef(onStationArrivalChange);
  const walkingCbRef = useRef(onWalkingStateChange);

  useEffect(() => {
    arrivalCbRef.current = onStationArrivalChange;
  }, [onStationArrivalChange]);

  useEffect(() => {
    walkingCbRef.current = onWalkingStateChange;
  }, [onWalkingStateChange]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfafafc);
    scene.fog = new THREE.FogExp2(0xfafafc, 0.028);

    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 90);
    camera.position.copy(POV_STOPS[0].pos);
    const currentLookAt = POV_STOPS[0].lookAt.clone();
    camera.lookAt(currentLookAt);

    // Studio Daylight Rig
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe2e8f0, 1.25);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(12, 18, 10);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 65;
    keyLight.shadow.camera.left = -16;
    keyLight.shadow.camera.right = 16;
    keyLight.shadow.camera.top = 18;
    keyLight.shadow.camera.bottom = -28;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Architectural Materials
    const matWhite = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0.04 });
    const matFloor = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.72, metalness: 0.02 });
    const matPartition = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.65 });
    const matSeam = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.7 });
    const matWalkway = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.65 });
    const matAluminum = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.72 });
    const matDarkSlate = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.1 });
    const matSkin = new THREE.MeshStandardMaterial({ color: 0xf1d2b6, roughness: 0.65 });
    const matTrousers = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 });
    const matGlass = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.32,
      roughness: 0.2,
      metalness: 0.1,
    });
    const matGreen = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.75 });
    const matBlue = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x2563eb,
      emissiveIntensity: 0.35,
      roughness: 0.35,
    });
    const matCrimson = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      emissive: 0xe11d48,
      emissiveIntensity: 0.35,
      roughness: 0.35,
    });
    const cadEdgeMat = new THREE.LineBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.15,
    });

    const disposables: { dispose: () => void }[] = [
      matWhite,
      matFloor,
      matPartition,
      matSeam,
      matWalkway,
      matAluminum,
      matDarkSlate,
      matSkin,
      matTrousers,
      matGlass,
      matGreen,
      matBlue,
      matCrimson,
      cadEdgeMat,
    ];

    const addCadEdges = (mesh: THREE.Mesh) => {
      const edges = new THREE.EdgesGeometry(mesh.geometry);
      disposables.push(edges);
      mesh.add(new THREE.LineSegments(edges, cadEdgeMat));
    };

    const makeBox = (w: number, h: number, d: number, mat: THREE.Material, withEdges = false) => {
      const geo = new THREE.BoxGeometry(w, h, d);
      disposables.push(geo);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      if (withEdges) addCadEdges(mesh);
      return mesh;
    };

    // Reusable Procedural Stylized Seated 3D Character Builder
    const characters: CharacterHandles[] = [];
    const createSeatedCharacter = (options: {
      shirtColor: number;
      accentColor: number;
      isSpeaking?: boolean;
      typingOffset?: number;
      baseYaw?: number;
    }): CharacterHandles => {
      const {
        shirtColor,
        accentColor,
        isSpeaking = false,
        typingOffset = 0,
        baseYaw = 0,
      } = options;

      const group = new THREE.Group();
      group.rotation.y = baseYaw;

      const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.65 });
      const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.5 });
      disposables.push(shirtMat, accentMat);

      // Ergonomic Task Chair
      const chairSeat = makeBox(0.48, 0.07, 0.46, matDarkSlate);
      chairSeat.position.set(0, 0.45, 0);
      group.add(chairSeat);

      const chairBack = makeBox(0.44, 0.52, 0.06, matDarkSlate);
      chairBack.position.set(0, 0.74, -0.22);
      group.add(chairBack);

      const chairStem = makeBox(0.06, 0.42, 0.06, matAluminum);
      chairStem.position.set(0, 0.22, 0);
      group.add(chairStem);

      const chairBase = makeBox(0.42, 0.04, 0.42, matAluminum);
      chairBase.position.set(0, 0.02, 0);
      group.add(chairBase);

      // Seated Legs (thighs + calves + shoes)
      for (const side of [-0.11, 0.11]) {
        const thighGeo = new THREE.CapsuleGeometry(0.068, 0.26, 4, 8);
        disposables.push(thighGeo);
        const thigh = new THREE.Mesh(thighGeo, matTrousers);
        thigh.rotation.x = Math.PI / 2;
        thigh.position.set(side, 0.51, 0.18);
        thigh.castShadow = true;
        group.add(thigh);

        const calfGeo = new THREE.CapsuleGeometry(0.056, 0.3, 4, 8);
        disposables.push(calfGeo);
        const calf = new THREE.Mesh(calfGeo, matTrousers);
        calf.position.set(side, 0.25, 0.32);
        calf.castShadow = true;
        group.add(calf);

        const shoe = makeBox(0.11, 0.07, 0.19, matDarkSlate);
        shoe.position.set(side, 0.04, 0.36);
        group.add(shoe);
      }

      // Torso
      const torsoGeo = new THREE.CapsuleGeometry(0.16, 0.32, 6, 12);
      disposables.push(torsoGeo);
      const torso = new THREE.Mesh(torsoGeo, shirtMat);
      torso.position.set(0, 0.78, -0.02);
      torso.scale.set(1.08, 1, 0.74);
      torso.castShadow = true;
      group.add(torso);

      // Head Group (head + minimal hair/headset silhouette)
      const headGroup = new THREE.Group();
      headGroup.position.set(0, 1.14, 0.02);
      group.add(headGroup);

      const headGeo = new THREE.SphereGeometry(0.135, 16, 16);
      disposables.push(headGeo);
      const headMesh = new THREE.Mesh(headGeo, matSkin);
      headMesh.castShadow = true;
      headGroup.add(headMesh);

      const hairGeo = new THREE.SphereGeometry(0.142, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55);
      disposables.push(hairGeo);
      const hairMesh = new THREE.Mesh(hairGeo, accentMat);
      hairMesh.position.y = 0.015;
      hairMesh.rotation.x = -0.18;
      headGroup.add(hairMesh);

      // Articulated Arms
      const makeArm = (sideSign: number) => {
        const armGroup = new THREE.Group();
        armGroup.position.set(sideSign * 0.21, 0.92, -0.02);

        const upperGeo = new THREE.CapsuleGeometry(0.045, 0.2, 4, 8);
        disposables.push(upperGeo);
        const upper = new THREE.Mesh(upperGeo, shirtMat);
        upper.position.set(0, -0.11, 0.05);
        upper.rotation.x = -0.38;
        upper.castShadow = true;
        armGroup.add(upper);

        const foreGeo = new THREE.CapsuleGeometry(0.038, 0.22, 4, 8);
        disposables.push(foreGeo);
        const fore = new THREE.Mesh(foreGeo, matSkin);
        fore.position.set(-sideSign * 0.03, -0.2, 0.22);
        fore.rotation.x = Math.PI / 2 - 0.15;
        fore.castShadow = true;
        armGroup.add(fore);

        group.add(armGroup);
        return armGroup;
      };

      const leftArm = makeArm(-1);
      const rightArm = makeArm(1);

      const handle: CharacterHandles = {
        group,
        torso,
        head: headGroup,
        leftArm,
        rightArm,
        typingOffset,
        isSpeaking,
        baseYaw,
      };
      characters.push(handle);
      return handle;
    };

    // ============================================================
    // 1. STUDIO ARCHITECTURE & CORRIDOR FLOORPLATE
    // ============================================================
    const floor = makeBox(18, 0.2, 48, matFloor);
    floor.position.set(0, -0.1, -17);
    floor.castShadow = false;
    scene.add(floor);

    // Subtle tile grid seams + central walkway inlay
    for (let z = 6; z >= -40; z -= 2) {
      const seam = makeBox(16, 0.01, 0.04, matSeam);
      seam.position.set(0, 0.005, z);
      seam.castShadow = false;
      scene.add(seam);
    }
    const walkwayInlay = makeBox(1.8, 0.012, 38, matWalkway);
    walkwayInlay.position.set(0, 0.008, -15);
    walkwayInlay.castShadow = false;
    scene.add(walkwayInlay);

    // Floor zone beacon strips in #2563EB & #E11D48
    const zoneMarkers: [number, number, THREE.Material][] = [
      [-1.1, -4.0, matBlue],
      [1.1, -13.0, matCrimson],
      [-1.1, -22.0, matBlue],
      [0, -28.0, matCrimson],
    ];
    for (const [zx, zz, zMat] of zoneMarkers) {
      const strip = makeBox(0.55, 0.016, 0.14, zMat);
      strip.position.set(zx, 0.01, zz);
      strip.castShadow = false;
      scene.add(strip);
    }

    // Structural columns & acoustic glass partitions along studio gallery
    for (const zCol of [-0.5, -8.5, -17.5, -26.5, -36.5]) {
      for (const xCol of [-5.2, 5.2]) {
        const col = makeBox(0.32, 3.2, 0.32, matPartition, true);
        col.position.set(xCol, 1.6, zCol);
        scene.add(col);
      }
      const glassWallL = makeBox(0.06, 2.4, 7.6, matGlass);
      glassWallL.position.set(-5.2, 1.2, zCol - 4.0);
      glassWallL.castShadow = false;
      scene.add(glassWallL);

      const glassWallR = makeBox(0.06, 2.4, 7.6, matGlass);
      glassWallR.position.set(5.2, 1.2, zCol - 4.0);
      glassWallR.castShadow = false;
      scene.add(glassWallR);
    }

    // Studio Planters along the walkway
    for (const [px, pz] of [
      [-4.2, -0.5],
      [4.2, -8.5],
      [-4.2, -17.5],
      [4.2, -26.5],
    ]) {
      const pot = makeBox(0.65, 0.45, 0.65, matPartition, true);
      pot.position.set(px, 0.225, pz);
      scene.add(pot);
      const bushGeo = new THREE.DodecahedronGeometry(0.34, 0);
      disposables.push(bushGeo);
      const bush = new THREE.Mesh(bushGeo, matGreen);
      bush.position.set(px, 0.66, pz);
      bush.castShadow = true;
      scene.add(bush);
    }

    // 4 Overhead Studio Pendant Lights
    const stationLights: THREE.PointLight[] = [];
    const lightPositions: [number, number, number][] = [
      [-2.4, 2.9, -4.0],
      [2.4, 2.9, -13.0],
      [-2.4, 2.9, -22.0],
      [0, 3.1, -32.0],
    ];
    for (const [lx, ly, lz] of lightPositions) {
      const cord = makeBox(0.03, 0.7, 0.03, matAluminum);
      cord.position.set(lx, ly + 0.35, lz);
      scene.add(cord);
      const shade = makeBox(0.45, 0.08, 0.45, matDarkSlate);
      shade.position.set(lx, ly, lz);
      scene.add(shade);

      const ptLight = new THREE.PointLight(0xffffff, 0.4, 9.5, 1.4);
      ptLight.position.set(lx, ly - 0.15, lz);
      scene.add(ptLight);
      stationLights.push(ptLight);
    }

    // ============================================================
    // STATION 01 — Website Development (x = -2.4, z = -4.0)
    // ============================================================
    const st1 = new THREE.Group();
    st1.position.set(-2.4, 0, -4.0);
    st1.rotation.y = 0.42;
    scene.add(st1);

    const d1Top = makeBox(2.2, 0.07, 0.95, matWhite, true);
    d1Top.position.set(0, 0.76, 0);
    st1.add(d1Top);
    for (const [lx, lz] of [[-1.0, -0.4], [1.0, -0.4], [-1.0, 0.4], [1.0, 0.4]]) {
      const leg = makeBox(0.06, 0.74, 0.06, matAluminum);
      leg.position.set(lx, 0.37, lz);
      st1.add(leg);
    }

    const webTex = createScreenTexture((ctx, w, h) => {
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(14, 14, w - 28, 28);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 14px monospace';
      ctx.fillText('WEB ENGINEERING // 99ms', 22, 33);
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(14, 52, 110, 90);
      ctx.fillStyle = '#E11D48';
      ctx.fillRect(134, 52, 108, 42);
      ctx.fillStyle = '#334155';
      ctx.fillRect(134, 102, 108, 40);
    });
    disposables.push(webTex);
    const webMat = new THREE.MeshBasicMaterial({ map: webTex });
    disposables.push(webMat);

    const m1Frame = makeBox(1.18, 0.56, 0.05, matDarkSlate, true);
    m1Frame.position.set(0.1, 1.18, -0.22);
    st1.add(m1Frame);
    const m1Scr = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.48), webMat);
    disposables.push(m1Scr.geometry);
    m1Scr.position.set(0.1, 1.18, -0.193);
    st1.add(m1Scr);

    const m1Vert = makeBox(0.36, 0.6, 0.05, matDarkSlate, true);
    m1Vert.position.set(-0.72, 1.18, -0.14);
    m1Vert.rotation.y = 0.25;
    st1.add(m1Vert);

    const tower1 = makeBox(0.22, 0.46, 0.42, matPartition, true);
    tower1.position.set(0.92, 1.03, -0.12);
    st1.add(tower1);

    const char1 = createSeatedCharacter({
      shirtColor: 0x2563eb,
      accentColor: 0x0f172a,
      typingOffset: 0.2,
      baseYaw: Math.PI,
    });
    char1.group.position.set(0.05, 0, 0.62);
    st1.add(char1.group);

    // ============================================================
    // STATION 02 — Mobile Application Development (x = 2.4, z = -13.0)
    // ============================================================
    const st2 = new THREE.Group();
    st2.position.set(2.4, 0, -13.0);
    st2.rotation.y = -0.42;
    scene.add(st2);

    const d2Top = makeBox(2.2, 0.07, 0.95, matWhite, true);
    d2Top.position.set(0, 0.76, 0);
    st2.add(d2Top);
    for (const [lx, lz] of [[-1.0, -0.4], [1.0, -0.4], [-1.0, 0.4], [1.0, 0.4]]) {
      const leg = makeBox(0.06, 0.74, 0.06, matAluminum);
      leg.position.set(lx, 0.37, lz);
      st2.add(leg);
    }

    const mobileTex = createScreenTexture((ctx, w, h) => {
      ctx.fillStyle = '#FAFAFC';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(0, 0, w, 34);
      ctx.fillStyle = '#E11D48';
      ctx.fillRect(14, 50, w - 28, 30);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(14, 92, w - 28, 52);
    }, 128, 220);
    disposables.push(mobileTex);
    const mobileMat = new THREE.MeshBasicMaterial({ map: mobileTex });
    disposables.push(mobileMat);

    // Developer monitor + 3-phone testing dock
    const m2Frame = makeBox(0.95, 0.5, 0.05, matDarkSlate, true);
    m2Frame.position.set(-0.35, 1.15, -0.22);
    st2.add(m2Frame);

    const dockBase = makeBox(0.92, 0.06, 0.38, matPartition, true);
    dockBase.position.set(0.55, 0.83, -0.1);
    st2.add(dockBase);
    for (let i = 0; i < 3; i++) {
      const ph = makeBox(0.18, 0.34, 0.03, matDarkSlate, true);
      ph.position.set(0.28 + i * 0.27, 1.04, -0.1);
      ph.rotation.x = -0.2;
      st2.add(ph);
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.29), mobileMat);
      disposables.push(scr.geometry);
      scr.position.set(0.28 + i * 0.27, 1.04, -0.083);
      scr.rotation.x = -0.2;
      st2.add(scr);
    }

    const char2 = createSeatedCharacter({
      shirtColor: 0xe11d48,
      accentColor: 0x0f172a,
      typingOffset: 1.4,
      baseYaw: Math.PI,
    });
    char2.group.position.set(-0.15, 0, 0.62);
    st2.add(char2.group);

    // ============================================================
    // STATION 03 — Customized Web App Development (x = -2.4, z = -22.0)
    // ============================================================
    const st3 = new THREE.Group();
    st3.position.set(-2.4, 0, -22.0);
    st3.rotation.y = 0.42;
    scene.add(st3);

    const d3Top = makeBox(2.2, 0.07, 0.95, matWhite, true);
    d3Top.position.set(0, 0.76, 0);
    st3.add(d3Top);
    for (const [lx, lz] of [[-1.0, -0.4], [1.0, -0.4], [-1.0, 0.4], [1.0, 0.4]]) {
      const leg = makeBox(0.06, 0.74, 0.06, matAluminum);
      leg.position.set(lx, 0.37, lz);
      st3.add(leg);
    }

    const rbacTex = createScreenTexture((ctx, w, h) => {
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('RBAC ACTIVE // ENTERPRISE', 16, 22);
      const heights = [42, 74, 58, 96, 80, 108];
      heights.forEach((bh, idx) => {
        ctx.fillStyle = idx % 2 === 0 ? '#2563EB' : '#E11D48';
        ctx.fillRect(20 + idx * 36, h - 18 - bh, 22, bh);
      });
    });
    disposables.push(rbacTex);
    const rbacMat = new THREE.MeshBasicMaterial({ map: rbacTex });
    disposables.push(rbacMat);

    // Triple curved monitors
    for (const [mx, mz, ry] of [
      [-0.68, -0.14, 0.32],
      [0, -0.24, 0],
      [0.68, -0.14, -0.32],
    ]) {
      const mGroup = new THREE.Group();
      mGroup.position.set(mx, 1.15, mz);
      mGroup.rotation.y = ry;
      mGroup.add(makeBox(0.6, 0.42, 0.04, matDarkSlate, true));
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.36), rbacMat);
      disposables.push(scr.geometry);
      scr.position.z = 0.022;
      mGroup.add(scr);
      st3.add(mGroup);
    }

    // Adjacent Server Rack Tower with animated LED blades
    const rack = makeBox(0.55, 1.5, 0.55, matDarkSlate, true);
    rack.position.set(-1.45, 0.75, -0.1);
    st3.add(rack);
    const rackLeds: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i++) {
      const led = makeBox(0.32, 0.035, 0.02, i % 2 === 0 ? matBlue : matCrimson);
      led.position.set(-1.45, 0.35 + i * 0.22, 0.19);
      st3.add(led);
      rackLeds.push(led);
    }

    const char3 = createSeatedCharacter({
      shirtColor: 0x0f172a,
      accentColor: 0x2563eb,
      typingOffset: 2.5,
      baseYaw: Math.PI,
    });
    char3.group.position.set(0, 0, 0.62);
    st3.add(char3.group);

    // ============================================================
    // STATION 04 — GD Conference Table (x = 0, z = -32.0)
    // ============================================================
    const st4 = new THREE.Group();
    st4.position.set(0, 0, -32.0);
    scene.add(st4);

    // Large Designer Conference Table (3.8 x 1.8) - completely clear tabletop
    const gdTableTop = makeBox(3.8, 0.09, 1.8, matWhite, true);
    gdTableTop.position.set(0, 0.76, 0);
    st4.add(gdTableTop);
    for (const px of [-1.25, 1.25]) {
      const ped = makeBox(0.28, 0.74, 0.9, matPartition, true);
      ped.position.set(px, 0.37, 0);
      st4.add(ped);
    }

    // Back-Wall Architectural Presentation Display (z = -35.2 world -> -3.2 local, y = 2.1)
    const gdTex = createScreenTexture((ctx, w, h) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, w, 34);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 12px monospace';
      ctx.fillText('DEDICATED PODS // ON-DEMAND', 14, 21);
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(14, 48, 108, 42);
      ctx.fillStyle = '#E11D48';
      ctx.fillRect(134, 48, 108, 42);
      ctx.fillStyle = '#F1F5F9';
      ctx.fillRect(14, 102, 228, 44);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('Full-Stack · UI/UX · QA & DevOps', 24, 128);
    });
    disposables.push(gdTex);
    const gdMat = new THREE.MeshBasicMaterial({ map: gdTex });
    disposables.push(gdMat);

    const gdWallBacking = makeBox(4.2, 2.8, 0.14, matPartition, true);
    gdWallBacking.position.set(0, 1.4, -3.3);
    st4.add(gdWallBacking);

    const gdScreenFrame = makeBox(3.1, 1.35, 0.08, matDarkSlate, true);
    gdScreenFrame.position.set(0, 2.42, -3.2);
    st4.add(gdScreenFrame);
    const gdScreenPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.94, 1.2), gdMat);
    disposables.push(gdScreenPlane.geometry);
    gdScreenPlane.position.set(0, 2.42, -3.155);
    st4.add(gdScreenPlane);

    // Sleek laptops on GD table (zero center obstruction)
    for (const [lx, lz, lrot] of [
      [-1.0, 0.48, 0.25],
      [1.0, 0.48, -0.25],
      [-1.1, -0.45, 2.6],
      [1.1, -0.45, -2.6],
      [0, -0.55, Math.PI],
    ]) {
      const lap = makeBox(0.38, 0.025, 0.26, matAluminum);
      lap.position.set(lx, 0.82, lz);
      lap.rotation.y = lrot;
      st4.add(lap);
    }

    // 5-Seat Symmetrical Arrangement Around the Table + Overhead Role Badges
    const gdTeamConfigs: {
      pos: [number, number, number];
      yaw: number;
      shirt: number;
      accent: number;
      offset: number;
      roleLabel: string;
      badgeAccent: string;
      badgeHeight: number;
    }[] = [
      {
        pos: [-1.15, 0, 1.12],
        yaw: Math.PI - 0.35,
        shirt: 0x2563eb,
        accent: 0x0f172a,
        offset: 0.0,
        roleLabel: 'Full-Stack Dev',
        badgeAccent: '#2563EB',
        badgeHeight: 0.38,
      },
      {
        pos: [-1.58, 0, -0.55],
        yaw: Math.PI / 2 - 0.35,
        shirt: 0x1e293b,
        accent: 0x2563eb,
        offset: 1.2,
        roleLabel: 'UI/UX Designer',
        badgeAccent: '#E11D48',
        badgeHeight: 0.7,
      },
      {
        pos: [0, 0, -1.45],
        yaw: 0,
        shirt: 0x2563eb,
        accent: 0x0f172a,
        offset: 2.4,
        roleLabel: 'Solution Architect',
        badgeAccent: '#2563EB',
        badgeHeight: 0.54,
      },
      {
        pos: [1.58, 0, -0.55],
        yaw: -Math.PI / 2 + 0.35,
        shirt: 0x334155,
        accent: 0xe11d48,
        offset: 3.6,
        roleLabel: 'QA & DevOps',
        badgeAccent: '#E11D48',
        badgeHeight: 0.7,
      },
      {
        pos: [1.15, 0, 1.12],
        yaw: Math.PI + 0.35,
        shirt: 0xe11d48,
        accent: 0x0f172a,
        offset: 4.8,
        roleLabel: 'Mobile Engineer',
        badgeAccent: '#2563EB',
        badgeHeight: 0.38,
      },
    ];

    const gdCharacters: CharacterHandles[] = [];
    const roleBadges: {
      sprite: THREE.Sprite;
      material: THREE.SpriteMaterial;
      char: CharacterHandles;
      basePos: THREE.Vector3;
      currentScale: number;
    }[] = [];

    for (const cfg of gdTeamConfigs) {
      const c = createSeatedCharacter({
        shirtColor: cfg.shirt,
        accentColor: cfg.accent,
        isSpeaking: true,
        typingOffset: cfg.offset,
        baseYaw: cfg.yaw,
      });
      c.group.position.set(...cfg.pos);
      st4.add(c.group);
      gdCharacters.push(c);

      const badgeTex = createRoleBadgeTexture(cfg.roleLabel, cfg.badgeAccent);
      const badgeMat = new THREE.SpriteMaterial({
        map: badgeTex,
        transparent: true,
        opacity: 0,
        depthTest: false,
        depthWrite: false,
      });
      disposables.push(badgeTex, badgeMat);

      const sprite = new THREE.Sprite(badgeMat);
      sprite.renderOrder = 20;
      const basePos = new THREE.Vector3(cfg.pos[0], 1.14 + cfg.badgeHeight, cfg.pos[2]);
      sprite.position.copy(basePos);
      sprite.scale.set(0, 0, 1);
      st4.add(sprite);

      roleBadges.push({
        sprite,
        material: badgeMat,
        char: c,
        basePos,
        currentScale: 0,
      });
    }

    // ============================================================
    // POV WALKING PATH & VR HEAD-LOOK PARALLAX
    // ============================================================
    const headLook = { targetYaw: 0, targetPitch: 0, yaw: 0, pitch: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || isCoarsePointer || reducedMotion) return;
      const rect = mount.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      headLook.targetYaw = -nx * THREE.MathUtils.degToRad(7);
      headLook.targetPitch = -ny * THREE.MathUtils.degToRad(4);
    };
    const onPointerLeave = () => {
      headLook.targetYaw = 0;
      headLook.targetPitch = 0;
    };

    if (!isCoarsePointer && !reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      mount.addEventListener('pointerleave', onPointerLeave);
    }

    const handleResize = () => {
      const rect = mount.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w < 768 ? 62 : 52;
      camera.updateProjectionMatrix();
    };
    handleResize();

    const ro = new ResizeObserver(handleResize);
    ro.observe(mount);

    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();
    let elapsed = 0;
    let bobPhase = 0;
    let lastReportedStation: number | null = null;
    let lastReportedWalking = false;

    const desiredPos = new THREE.Vector3().copy(POV_STOPS[0].pos);
    const desiredLook = new THREE.Vector3().copy(POV_STOPS[0].lookAt);
    const prevCamPos = new THREE.Vector3().copy(POV_STOPS[0].pos);
    const lookDir = new THREE.Vector3();
    const lookEuler = new THREE.Euler(0, 0, 0, 'YXZ');

    const samplePov = (progress: number) => {
      const p = Math.min(1, Math.max(0, progress));
      // Station 04: Orbital POV walk around the GD Conference Table (0.84 -> 1.00)
      if (p >= 0.84) {
        const orbitT = Math.min(1, (p - 0.84) / 0.16);
        const theta = THREE.MathUtils.lerp(-0.62, 0.62, orbitT);
        const orbitRadius = 4.9;
        desiredPos.set(
          Math.sin(theta) * orbitRadius,
          2.08 + Math.sin(orbitT * Math.PI) * 0.14,
          -32.0 + Math.cos(theta) * orbitRadius
        );
        desiredLook.set(Math.sin(theta) * 0.35, 1.16, -32.15);
        return 3;
      }

      for (let i = 0; i < POV_STOPS.length; i++) {
        const stop = POV_STOPS[i];
        if (p >= stop.pStart && p <= stop.pEnd) {
          desiredPos.copy(stop.pos);
          desiredLook.copy(stop.lookAt);
          return stop.stationIdx;
        }
        const next = POV_STOPS[i + 1];
        if (next && p > stop.pEnd && p < next.pStart) {
          const rawT = (p - stop.pEnd) / Math.max(next.pStart - stop.pEnd, 0.0001);
          const t = rawT * rawT * (3 - 2 * rawT);
          // Smoothly blend into the start of Station 04's orbital arc (-0.62 rad)
          if (next.stationIdx === 3) {
            const startTheta = -0.62;
            const orbitRadius = 4.9;
            const targetPos = new THREE.Vector3(
              Math.sin(startTheta) * orbitRadius,
              2.08,
              -32.0 + Math.cos(startTheta) * orbitRadius
            );
            const targetLook = new THREE.Vector3(Math.sin(startTheta) * 0.35, 1.16, -32.15);
            desiredPos.lerpVectors(stop.pos, targetPos, t);
            desiredLook.lerpVectors(stop.lookAt, targetLook, t);
          } else {
            desiredPos.lerpVectors(stop.pos, next.pos, t);
            desiredLook.lerpVectors(stop.lookAt, next.lookAt, t);
          }
          return null;
        }
      }
      return null;
    };

    const tick = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;
      elapsed += dt;

      const progress = scrollProgressRef.current ?? 0;
      const targetStation = samplePov(progress);

      const camLerp = reducedMotion ? 1 : 0.075;
      prevCamPos.copy(camera.position);
      camera.position.lerp(desiredPos, camLerp);
      currentLookAt.lerp(desiredLook, camLerp);

      const moveSpeed = camera.position.distanceTo(prevCamPos) / Math.max(dt, 0.008);
      const isWalking = moveSpeed > 0.35 && targetStation === null;
      if (isWalking !== lastReportedWalking) {
        lastReportedWalking = isWalking;
        walkingCbRef.current(isWalking);
      }

      // Subtle Walking Head-Bob
      let bobY = 0;
      let bobX = 0;
      if (!reducedMotion && moveSpeed > 0.12) {
        bobPhase += dt * Math.min(moveSpeed * 2.2, 11);
        const amp = Math.min(moveSpeed / 5.5, 1) * 0.025;
        bobY = Math.sin(bobPhase) * amp;
        bobX = Math.cos(bobPhase * 0.5) * amp * 0.5;
      }

      // Subtle VR Head-Look Parallax
      headLook.yaw = THREE.MathUtils.lerp(headLook.yaw, headLook.targetYaw, 0.06);
      headLook.pitch = THREE.MathUtils.lerp(headLook.pitch, headLook.targetPitch, 0.06);

      // Apply camera position + bob + head-look
      const renderPos = camera.position.clone();
      renderPos.y += bobY;
      renderPos.x += bobX;

      lookDir.subVectors(currentLookAt, renderPos).normalize();
      lookEuler.setFromQuaternion(
        new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, -1), lookDir),
        'YXZ'
      );
      lookEuler.y += headLook.yaw;
      lookEuler.x += headLook.pitch;

      const finalTarget = renderPos.clone().add(
        new THREE.Vector3(0, 0, -1).applyEuler(lookEuler).multiplyScalar(4)
      );
      camera.position.copy(renderPos);
      camera.lookAt(finalTarget);
      // Restore base position without bob for next lerp frame
      camera.position.y -= bobY;
      camera.position.x -= bobX;

      // Proximity Arrival Detection
      let arrivedStation: number | null = null;
      if (targetStation !== null) {
        if (targetStation === 3) {
          if (camera.position.z < -26.8) {
            arrivedStation = 3;
          }
        } else {
          const stop = POV_STOPS.find((s) => s.stationIdx === targetStation);
          if (stop && camera.position.distanceTo(stop.pos) < 0.72) {
            arrivedStation = targetStation;
          }
        }
      }
      if (arrivedStation !== lastReportedStation) {
        lastReportedStation = arrivedStation;
        arrivalCbRef.current(arrivedStation);
      }

      // Overhead pendant lamp intensity
      for (let i = 0; i < stationLights.length; i++) {
        const targetInt = i === arrivedStation ? 1.8 : 0.4;
        stationLights[i].intensity = THREE.MathUtils.lerp(
          stationLights[i].intensity,
          targetInt,
          0.08
        );
      }

      // Idle Character & Station Animations
      if (!reducedMotion) {
        for (const ch of characters) {
          // Gentle breathing
          ch.torso.position.y = 0.78 + Math.sin(elapsed * 2.0 + ch.typingOffset) * 0.015;

          if (!ch.isSpeaking) {
            // PC Workstation typing + monitor glance
            ch.leftArm.rotation.x = Math.sin(elapsed * 9.5 + ch.typingOffset) * 0.06;
            ch.rightArm.rotation.x = Math.cos(elapsed * 10.2 + ch.typingOffset) * 0.06;
            ch.head.rotation.y = Math.sin(elapsed * 0.65 + ch.typingOffset) * 0.14;
          }
        }

        // GD Table Conversational Choreography (5 seated members)
        const speakerIdx = Math.floor(elapsed / 2.8) % gdCharacters.length;
        gdCharacters.forEach((ch, idx) => {
          const isSpeaker = idx === speakerIdx;
          const targetHeadYaw = isSpeaker
            ? Math.sin(elapsed * 2.2) * 0.28
            : (idx - speakerIdx) * 0.12;
          ch.head.rotation.y = THREE.MathUtils.lerp(ch.head.rotation.y, targetHeadYaw, 0.05);
          ch.torso.rotation.x = THREE.MathUtils.lerp(
            ch.torso.rotation.x,
            isSpeaker ? 0.08 : 0.02,
            0.05
          );
          if (isSpeaker) {
            ch.rightArm.rotation.x = -0.35 + Math.sin(elapsed * 4.5) * 0.18;
            ch.leftArm.rotation.x = -0.2 + Math.cos(elapsed * 3.8) * 0.12;
          } else {
            ch.rightArm.rotation.x = THREE.MathUtils.lerp(ch.rightArm.rotation.x, 0, 0.06);
            ch.leftArm.rotation.x = THREE.MathUtils.lerp(ch.leftArm.rotation.x, 0, 0.06);
          }
        });

        // Station 03 server LEDs
        const activeLed = Math.floor(elapsed * 4) % rackLeds.length;
        rackLeds.forEach((led, idx) => {
          led.scale.x = idx === activeLed ? 1.15 : 0.65;
        });
      }

      // Scroll-Driven Overhead Role Badges (0.80 -> 0.98)
      roleBadges.forEach((badge, idx) => {
        const startP = 0.8 + idx * 0.028;
        const endP = startP + 0.04;
        const targetReveal = Math.min(1, Math.max(0, (progress - startP) / (endP - startP)));
        badge.currentScale = reducedMotion
          ? targetReveal
          : THREE.MathUtils.lerp(badge.currentScale, targetReveal, 0.1);

        const s = badge.currentScale;
        badge.sprite.scale.set(0.84 * s, 0.21 * s, 1);
        badge.material.opacity = s;

        const hoverY = !reducedMotion && s > 0.05 ? Math.sin(elapsed * 2.2 + idx * 1.1) * 0.03 : 0;
        const headBobOffset = (badge.char.torso.position.y - 0.78) * 0.8;
        badge.sprite.position.set(
          badge.basePos.x,
          badge.basePos.y + headBobOffset + s * 0.15 + hoverY,
          badge.basePos.z
        );
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(mount);

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      if (!isCoarsePointer && !reducedMotion) {
        window.removeEventListener('pointermove', onPointerMove);
        mount.removeEventListener('pointerleave', onPointerLeave);
      }

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
        }
      });
      for (const d of disposables) {
        d.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return <div ref={mountRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
}
