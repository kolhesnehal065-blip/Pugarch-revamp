'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ClientsWebGLSceneProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

function createCodePanelTexture(lines: string[], accent = '#C4535E'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext('2d')!;

  // Frosted alabaster glass background
  ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top bar dots
  const dots = ['#cbd5e1', '#cbd5e1', '#cbd5e1'];
  dots.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(28 + i * 18, 26, 5, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // Code lines
  ctx.font = '600 18px ui-monospace, SFMono-Regular, Menlo, monospace';
  lines.forEach((line, idx) => {
    const y = 74 + idx * 34;
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(String(idx + 1), 22, y);

    if (idx === 0) {
      ctx.fillStyle = accent;
      ctx.fillText(line, 56, y);
    } else {
      ctx.fillStyle = idx % 2 === 0 ? 'rgba(148, 163, 184,0.45)' : 'rgba(203, 213, 225,0.65)';
      const barW = 120 + ((idx * 67) % 240);
      ctx.fillRect(56, y - 12, barW, 10);
    }
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBinaryTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);
  ctx.font = '500 16px ui-monospace, monospace';
  ctx.fillStyle = 'rgba(100, 116, 139, 0.38)';
  const rows = [
    '1 0 1 1 0 1',
    '0 1 1 1 0 1',
    '1 1 0 1 0 1',
    '1 1 0 1 0 0',
    '0 1 0 1 1 0',
    '1 0 0 1 1 1',
  ];
  rows.forEach((r, i) => ctx.fillText(r, 16, 36 + i * 34));
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function ClientsWebGLScene({ sectionRef }: ClientsWebGLSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#EAEFF5', 0.032);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.4, 13.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight('#ffffff', 1.45);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight('#ffffff', 1.2);
    dirLight.position.set(6, 10, 8);
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight('#cbd5e1', 0.7);
    rimLight.position.set(-8, 4, -6);
    scene.add(rimLight);

    // 1. Perspective Floor Grid + Receding Data-Wave Pulse
    const gridHelper = new THREE.GridHelper(44, 44, '#cbd5e1', '#dce3ec');
    gridHelper.position.y = -2.8;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.55;
    scene.add(gridHelper);

    const pulseRingGeo = new THREE.RingGeometry(1.2, 1.32, 64);
    const pulseRingMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    const pulseRing = new THREE.Mesh(pulseRingGeo, pulseRingMat);
    pulseRing.rotation.x = -Math.PI / 2;
    pulseRing.position.y = -2.78;
    scene.add(pulseRing);

    // 2. Sinuous Orbital Light Curves + Moving Light Particles
    const orbitalCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-11, -1.2, -2),
      new THREE.Vector3(-5, 1.8, -1.5),
      new THREE.Vector3(0, 2.3, -2.5),
      new THREE.Vector3(6, 1.4, -1.2),
      new THREE.Vector3(11.5, -0.8, -2),
    ]);
    const tubeGeo = new THREE.TubeGeometry(orbitalCurve, 100, 0.028, 8, false);
    const tubeMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.85,
    });
    const orbitalTube = new THREE.Mesh(tubeGeo, tubeMat);
    scene.add(orbitalTube);

    const lowerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-12, -2.0, 0.5),
      new THREE.Vector3(-4, -2.35, 1.2),
      new THREE.Vector3(4, -2.3, 1.0),
      new THREE.Vector3(12, -1.9, 0.5),
    ]);
    const lowerTube = new THREE.Mesh(
      new THREE.TubeGeometry(lowerCurve, 80, 0.015, 8, false),
      new THREE.MeshBasicMaterial({ color: '#cbd5e1', transparent: true, opacity: 0.5 }),
    );
    scene.add(lowerTube);

    // Orbital particles
    const particleCount = 24;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: '#ffffff',
      size: 0.14,
      transparent: true,
      opacity: 0.9,
    });
    const orbitalParticles = new THREE.Points(particleGeo, particleMat);
    scene.add(orbitalParticles);

    // 3. Left-Side Translucent 3D Code Panels + Binary Streams
    const leftGroup = new THREE.Group();
    leftGroup.position.set(-6.4, 0.7, -1.2);
    scene.add(leftGroup);

    const mainCodeTex = createCodePanelTexture([
      'import { deploy }',
      'const cluster = init()',
      'await syncNodes(cluster)',
      'stream.pipe(telemetry)',
      'return { status: 200 }',
      '}',
    ]);
    const mainCodePanel = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 2.1),
      new THREE.MeshPhysicalMaterial({
        map: mainCodeTex,
        transparent: true,
        opacity: 0.92,
        roughness: 0.25,
        metalness: 0.05,
        side: THREE.DoubleSide,
      }),
    );
    mainCodePanel.rotation.y = 0.28;
    mainCodePanel.rotation.z = -0.04;
    leftGroup.add(mainCodePanel);

    const subCodePanel = new THREE.Mesh(
      new THREE.PlaneGeometry(1.7, 1.15),
      new THREE.MeshPhysicalMaterial({
        map: createCodePanelTexture(['{', '  mesh: true', '  fps: 60', '}'], '#475569'),
        transparent: true,
        opacity: 0.85,
        roughness: 0.3,
        side: THREE.DoubleSide,
      }),
    );
    subCodePanel.position.set(1.2, -0.85, 0.45);
    subCodePanel.rotation.y = 0.2;
    leftGroup.add(subCodePanel);

    const binaryPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, 2.2),
      new THREE.MeshBasicMaterial({
        map: createBinaryTexture(),
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
      }),
    );
    binaryPlane.position.set(0.3, 1.75, -0.6);
    leftGroup.add(binaryPlane);

    // 4. 3D Wireframe Network Nodes & Geometric Polyhedra
    const polyLeft = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.95, 1),
      new THREE.MeshBasicMaterial({
        color: '#94a3b8',
        wireframe: true,
        transparent: true,
        opacity: 0.45,
      }),
    );
    polyLeft.position.set(-4.3, 2.15, -2.2);
    scene.add(polyLeft);

    const polyRight = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.9, 1),
      new THREE.MeshBasicMaterial({
        color: '#94a3b8',
        wireframe: true,
        transparent: true,
        opacity: 0.4,
      }),
    );
    polyRight.position.set(7.4, 2.1, -2.4);
    scene.add(polyRight);

    // 5. Right-Side 3D Glass Server Stacks + Indicator Glows
    const rightGroup = new THREE.Group();
    rightGroup.position.set(6.3, 0.55, -1.0);
    scene.add(rightGroup);

    const serverLeds: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const unit = new THREE.Mesh(
        new THREE.BoxGeometry(1.45, 0.3, 1.1),
        new THREE.MeshPhysicalMaterial({
          color: '#f8fafc',
          transparent: true,
          opacity: 0.82,
          roughness: 0.2,
          metalness: 0.1,
        }),
      );
      unit.position.set(-1.3, -0.45 + i * 0.42, 0.2);
      unit.rotation.y = -0.45;
      rightGroup.add(unit);

      const led = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 8, 8),
        new THREE.MeshBasicMaterial({ color: '#64748b' }),
      );
      led.position.set(-1.82, -0.45 + i * 0.42, 0.68);
      rightGroup.add(led);
      serverLeds.push(led);
    }

    const rightCodePanel = new THREE.Mesh(
      new THREE.PlaneGeometry(2.7, 1.85),
      new THREE.MeshPhysicalMaterial({
        map: createCodePanelTexture(['{', '  nodes: 12', '  uptime: "99.9%"', '}'], '#334155'),
        transparent: true,
        opacity: 0.9,
        roughness: 0.25,
        side: THREE.DoubleSide,
      }),
    );
    rightCodePanel.position.set(0.85, 0.2, -0.1);
    rightCodePanel.rotation.y = -0.32;
    rightGroup.add(rightCodePanel);

    // 6. Scattered Translucent Glass & Matte Charcoal Micro-Cubes
    const cubes: { mesh: THREE.Mesh; speed: number; baseY: number; phase: number }[] = [];
    const cubeConfigs = [
      { pos: [-8.2, 2.2, 0.4], size: 0.34, dark: true },
      { pos: [-7.6, -1.3, 1.2], size: 0.26, dark: true },
      { pos: [8.4, 2.4, 0.2], size: 0.22, dark: true },
      { pos: [4.6, -1.1, 1.5], size: 0.42, dark: true },
      { pos: [6.8, -1.2, 1.1], size: 0.38, dark: false },
      { pos: [-3.2, -1.6, 1.8], size: 0.22, dark: false },
    ];

    cubeConfigs.forEach((cfg, i) => {
      const mat = cfg.dark
        ? new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.4, metalness: 0.25 })
        : new THREE.MeshPhysicalMaterial({
            color: '#ffffff',
            transparent: true,
            opacity: 0.78,
            roughness: 0.15,
            metalness: 0.05,
          });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(cfg.size, cfg.size, cfg.size), mat);
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      scene.add(mesh);
      cubes.push({ mesh, speed: 0.4 + i * 0.12, baseY: cfg.pos[1], phase: i * 1.1 });
    });

    // Parallax state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.7;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth scroll parallax
      let scrollProgress = 0;
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        scrollProgress = Math.max(-1, Math.min(1, (rect.top + rect.height * 0.5 - vh * 0.5) / vh));
      }

      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      camera.position.x = currentMouseX * 0.85;
      camera.position.y = 1.4 - scrollProgress * 0.75 - currentMouseY * 0.45;
      camera.lookAt(0, 0.1 - scrollProgress * 0.25, 0);

      // Animate orbital particles along curve
      const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        const u = ((t * 0.06 + i / particleCount) % 1 + 1) % 1;
        const pt = orbitalCurve.getPointAt(u);
        posAttr.setXYZ(i, pt.x, pt.y, pt.z);
      }
      posAttr.needsUpdate = true;

      // Receding floor data-wave pulse
      const wave = (t * 0.55) % 1;
      const scale = 1 + wave * 9;
      pulseRing.scale.set(scale, scale, 1);
      pulseRingMat.opacity = (1 - wave) * 0.42;

      // Gentle levitation for left & right tech groups
      leftGroup.position.y = 0.7 + Math.sin(t * 0.8) * 0.14;
      rightGroup.position.y = 0.55 + Math.cos(t * 0.75) * 0.14;

      // Rotate wireframe polyhedra
      polyLeft.rotation.x = t * 0.22;
      polyLeft.rotation.y = t * 0.3;
      polyRight.rotation.x = -t * 0.2;
      polyRight.rotation.y = t * 0.26;

      // Server LED pulse
      serverLeds.forEach((led, idx) => {
        const pulse = 0.5 + 0.5 * Math.sin(t * 3 + idx * 0.9);
        (led.material as THREE.MeshBasicMaterial).color.setRGB(
          0.35 + pulse * 0.35,
          0.45 + pulse * 0.35,
          0.6 + pulse * 0.35,
        );
      });

      // Tumble micro-cubes
      cubes.forEach((c) => {
        c.mesh.rotation.x += 0.004 * c.speed;
        c.mesh.rotation.y += 0.006 * c.speed;
        c.mesh.position.y = c.baseY + Math.sin(t * c.speed + c.phase) * 0.18;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [sectionRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1]"
    />
  );
}
