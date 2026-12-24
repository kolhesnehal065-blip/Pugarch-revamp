'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { PrototypeKey, RouteKey } from '../data/pugarchData';

interface HeroMatrix3DProps {
  onSelectPrototype?: (proto: PrototypeKey) => void;
  onNavigate?: (route: RouteKey) => void;
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uHover;
  uniform vec2 uResolution;

  varying vec2 vUv;

  // Smooth 2D value noise for silky fluid domain warping
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Interactive pointer swirl & gentle ripple
    vec2 ptr = (uPointer - 0.5) * vec2(aspect, 1.0);
    float distToPtr = length(p - ptr);
    float ptrInfluence = exp(-distToPtr * 3.2) * uHover;
    vec2 swirl = vec2(-(p.y - ptr.y), p.x - ptr.x) * ptrInfluence * 0.45;
    p += swirl;

    float t = uTime * 0.28;

    // Domain-warped liquid silk flow
    vec2 q = vec2(
      fbm(p * 1.6 + vec2(t * 0.6, t * 0.3)),
      fbm(p * 1.6 + vec2(-t * 0.4, t * 0.5) + 4.2)
    );

    vec2 r = vec2(
      fbm(p * 1.8 + 2.2 * q + vec2(t * 0.35, -t * 0.25) + 1.7),
      fbm(p * 1.8 + 2.2 * q + vec2(-t * 0.3, t * 0.4) + 8.3)
    );

    float f = fbm(p * 1.4 + 2.0 * r);
    float ribbon = sin((p.x + p.y) * 2.6 + f * 4.5 - t * 1.4) * 0.5 + 0.5;

    // Light Vision PugArch Palette: Pure White, Lavender Mist, Royal Purple, Crimson
    vec3 cWhite = vec3(1.0, 1.0, 1.0);
    vec3 cLavender = vec3(0.945, 0.918, 0.976);   // #F1EAF9
    vec3 cPurple = vec3(0.365, 0.161, 0.490);     // #6C44D9
    vec3 cCrimson = vec3(0.737, 0.094, 0.137);    // #6C44D9
    vec3 cRose = vec3(0.992, 0.935, 0.942);       // #FDEEF0

    vec3 col = mix(cWhite, cLavender, smoothstep(0.15, 0.7, f));
    col = mix(col, cRose, smoothstep(0.35, 0.85, q.x) * 0.65);
    col = mix(col, cPurple, smoothstep(0.42, 0.88, f * ribbon) * 0.72);
    col = mix(col, cCrimson, smoothstep(0.55, 0.95, r.y * ribbon) * 0.52);

    // Specular silk sheen along fluid crests
    float crest = smoothstep(0.72, 0.98, ribbon * (0.6 + 0.4 * f));
    col = mix(col, cWhite, crest * 0.48);

    // Interactive pointer luminous highlight
    col = mix(col, cWhite, ptrInfluence * 0.25);

    // Soft radial mask so the fluid melts seamlessly into the white hero background
    float edgeDist = length((uv - 0.5) * vec2(1.05, 1.15));
    float alpha = 1.0 - smoothstep(0.32, 0.54, edgeDist);

    gl_FragColor = vec4(col, alpha * 0.92);
  }
`;

export function HeroMatrix3D(_props: HeroMatrix3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 420;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 2.0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uResolution: { value: new THREE.Vector2(width, height) },
    };

    const geom = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geom, mat);
    scene.add(mesh);

    const targetPointer = new THREE.Vector2(0.5, 0.5);
    let targetHover = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetPointer.x = (e.clientX - rect.left) / rect.width;
      targetPointer.y = 1.0 - (e.clientY - rect.top) / rect.height;
      targetHover = 1;
    };

    const onPointerLeave = () => {
      targetHover = 0;
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      uniforms.uResolution.value.set(w, h);
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let isVisible = true;
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
        },
        { rootMargin: '80px 0px' }
      );
      observer.observe(container);
    }

    let disposed = false;
    let rafId = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      if (disposed) return;

      if (isVisible && !document.hidden) {
        if (!reducedMotion) {
          uniforms.uTime.value = 2.0 + clock.getElapsedTime();
          uniforms.uPointer.value.lerp(targetPointer, 0.07);
          uniforms.uHover.value = THREE.MathUtils.lerp(uniforms.uHover.value, targetHover, 0.06);
        }
        renderer.render(scene, camera);
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      geom.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[360px] sm:h-[430px] lg:h-[470px] flex items-center justify-center">
      <div
        ref={containerRef}
        className="relative w-full h-full cursor-pointer"
        aria-label="Interactive liquid silk fluid animation"
      />
    </div>
  );
}
