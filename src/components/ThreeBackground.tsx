'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createParticleGlowTexture(size = 64): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.85)');
    grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.22)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const isSoftwareGl = detectSoftwareGl();
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 1.2, 22);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe2e8f0, 0.95);
    scene.add(hemiLight);

    const dirLightBlue = new THREE.DirectionalLight(0x1d4ed8, 1.3);
    dirLightBlue.position.set(12, 16, 15);
    scene.add(dirLightBlue);

    const dirLightRed = new THREE.DirectionalLight(0xdc2626, 1.0);
    dirLightRed.position.set(-14, -10, 12);
    scene.add(dirLightRed);

    const ambientGroup = new THREE.Group();
    scene.add(ambientGroup);

    const glowTexture = createParticleGlowTexture(64);

    // 1. Dynamic 3D Architectural Particle Wave
    const cols = isSoftwareGl || isMobile ? 28 : 44;
    const rows = isSoftwareGl || isMobile ? 16 : 24;
    const waveCount = cols * rows;
    const wavePositions = new Float32Array(waveCount * 3);
    const waveColors = new Float32Array(waveCount * 3);
    const waveBaseXZ = new Float32Array(waveCount * 2);

    const cBlue = new THREE.Color('#6C44D9');
    const cSky = new THREE.Color('#3B82F6');
    const cIndigo = new THREE.Color('#6366F1');
    const cRed = new THREE.Color('#6C44D9');
    const tempColor = new THREE.Color();

    const widthSpan = 36;
    const depthSpan = 20;

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      const v = r / (rows - 1);
      const z = (v - 0.5) * depthSpan - 4;
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const x = (u - 0.5) * widthSpan;

        waveBaseXZ[idx * 2] = x;
        waveBaseXZ[idx * 2 + 1] = z;

        wavePositions[idx * 3] = x;
        wavePositions[idx * 3 + 1] = -3.8;
        wavePositions[idx * 3 + 2] = z;

        // Subtle brand gradient across the wave field
        const mix = (u * 0.7 + v * 0.3);
        if (mix < 0.45) {
          tempColor.copy(cBlue).lerp(cSky, mix / 0.45);
        } else if (mix < 0.82) {
          tempColor.copy(cSky).lerp(cIndigo, (mix - 0.45) / 0.37);
        } else {
          tempColor.copy(cIndigo).lerp(cRed, (mix - 0.82) / 0.18);
        }

        waveColors[idx * 3] = tempColor.r;
        waveColors[idx * 3 + 1] = tempColor.g;
        waveColors[idx * 3 + 2] = tempColor.b;
        idx++;
      }
    }

    const waveGeom = new THREE.BufferGeometry();
    const wavePosAttr = new THREE.BufferAttribute(wavePositions, 3);
    wavePosAttr.setUsage(THREE.DynamicDrawUsage);
    waveGeom.setAttribute('position', wavePosAttr);
    waveGeom.setAttribute('color', new THREE.BufferAttribute(waveColors, 3));

    const waveMat = new THREE.PointsMaterial({
      size: isMobile ? 0.24 : 0.28,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const wavePoints = new THREE.Points(waveGeom, waveMat);
    ambientGroup.add(wavePoints);

    // 2. Subtle Architectural Wireframe Terrain Mesh underneath the particle wave
    const terrainGeom = new THREE.PlaneGeometry(
      widthSpan,
      depthSpan,
      cols - 1,
      rows - 1
    );
    terrainGeom.rotateX(-Math.PI / 2);
    const terrainBasePos = new Float32Array(
      (terrainGeom.attributes.position as THREE.BufferAttribute).array.length
    );
    terrainBasePos.set(
      (terrainGeom.attributes.position as THREE.BufferAttribute).array as Float32Array
    );

    const terrainMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.075,
    });
    const terrainMesh = new THREE.Mesh(terrainGeom, terrainMat);
    terrainMesh.position.set(0, -4.15, -4);
    ambientGroup.add(terrainMesh);

    // 3. Ambient Floating Constellation Dust
    const pCount = isSoftwareGl || isMobile ? 55 : 110;
    const pPos = new Float32Array(pCount * 3);
    const pColors = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (((Math.sin(i * 12.9898) * 43758.5453) % 1) - 0.5) * 34;
      pPos[i * 3 + 1] = (((Math.cos(i * 78.233) * 24634.6345) % 1) - 0.5) * 22;
      pPos[i * 3 + 2] = -Math.abs(((Math.sin(i * 45.164) * 19283.11) % 1) * 14) - 2;

      const c = i % 5 === 0 ? cRed : i % 2 === 0 ? cBlue : cSky;
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }

    const pGeom = new THREE.BufferGeometry();
    pGeom.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeom.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.22,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeom, pMat);
    ambientGroup.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    let disposed = false;
    let isPageHidden = document.hidden;
    let frameId = 0;
    const clock = new THREE.Clock();

    const handleVisibilityChange = () => {
      isPageHidden = document.hidden;
      if (!isPageHidden && !disposed) {
        clock.getDelta();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;

      if (!isPageHidden) {
        const delta = Math.min(clock.getDelta(), 0.05);
        const t = clock.getElapsedTime();
        const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
        const scrollRatio = window.scrollY / maxScroll;

        // Smooth camera/group parallax from mouse & scroll
        ambientGroup.rotation.y +=
          (mouseX * 0.14 + scrollRatio * 0.35 - ambientGroup.rotation.y) *
          Math.min(1, delta * 3);
        ambientGroup.rotation.x +=
          (-mouseY * 0.08 + scrollRatio * 0.14 - ambientGroup.rotation.x) *
          Math.min(1, delta * 3);
        ambientGroup.position.y = scrollRatio * 3.2;

        // Update 3D Particle Wave
        const wAttr = waveGeom.attributes.position as THREE.BufferAttribute;
        const wArr = wAttr.array as Float32Array;
        for (let i = 0; i < waveCount; i++) {
          const x = waveBaseXZ[i * 2];
          const z = waveBaseXZ[i * 2 + 1];
          const waveY =
            Math.sin(x * 0.24 + t * 0.85) * 0.95 +
            Math.cos(z * 0.32 + t * 0.65) * 0.75 +
            Math.sin((x + z) * 0.16 - t * 0.5) * 0.45;
          wArr[i * 3 + 1] = -3.8 + waveY;
        }
        wAttr.needsUpdate = true;

        // Update Wireframe Terrain Mesh to track the wave
        const tAttr = terrainGeom.attributes.position as THREE.BufferAttribute;
        const tArr = tAttr.array as Float32Array;
        const tCount = tAttr.count;
        for (let i = 0; i < tCount; i++) {
          const bx = terrainBasePos[i * 3];
          const bz = terrainBasePos[i * 3 + 2] - 4;
          const waveY =
            Math.sin(bx * 0.24 + t * 0.85) * 0.95 +
            Math.cos(bz * 0.32 + t * 0.65) * 0.75 +
            Math.sin((bx + bz) * 0.16 - t * 0.5) * 0.45;
          tArr[i * 3 + 1] = waveY;
        }
        tAttr.needsUpdate = true;

        particles.rotation.y = t * 0.025 + scrollRatio * 0.25;
        particles.position.y = Math.sin(t * 0.25) * 0.4;

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);

      waveGeom.dispose();
      terrainGeom.dispose();
      pGeom.dispose();
      waveMat.dispose();
      terrainMat.dispose();
      pMat.dispose();
      glowTexture.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-85"
      aria-hidden="true"
    />
  );
}
