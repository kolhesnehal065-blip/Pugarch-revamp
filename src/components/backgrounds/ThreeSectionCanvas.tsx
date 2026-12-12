import { ReactNode, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';

export interface ResponsiveTier {
  isMobile: boolean;
  isTablet: boolean;
}

interface ThreeSectionCanvasProps {
  children: (tier: ResponsiveTier) => ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
}

function hasWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function ThreeSectionCanvas({
  children,
  cameraPosition = [0, 0, 12],
  fov = 45,
  className = '',
}: ThreeSectionCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [webglSupported] = useState(() =>
    typeof window !== 'undefined' ? hasWebGLSupport() : false
  );
  const [tier, setTier] = useState<ResponsiveTier>(() => {
    if (typeof window === 'undefined') {
      return { isMobile: false, isTablet: false };
    }
    const w = window.innerWidth;
    return {
      isMobile: w < 768,
      isTablet: w >= 768 && w < 1024,
    };
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const updateTier = () => {
      const w = window.innerWidth;
      setTier((prev) => {
        const next = {
          isMobile: w < 768,
          isTablet: w >= 768 && w < 1024,
        };
        if (prev.isMobile === next.isMobile && prev.isTablet === next.isTablet) {
          return prev;
        }
        return next;
      });
    };
    window.addEventListener('resize', updateTier, { passive: true });
    return () => window.removeEventListener('resize', updateTier);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (reducedMotion || !webglSupported) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
      aria-hidden="true"
    >
      <Canvas
        frameloop={isVisible ? 'always' : 'never'}
        dpr={tier.isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: cameraPosition, fov, near: 0.1, far: 100 }}
        gl={{
          alpha: true,
          antialias: !tier.isMobile,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
        style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
      >
        {children(tier)}
      </Canvas>
    </div>
  );
}
