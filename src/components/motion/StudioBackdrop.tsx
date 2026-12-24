'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------------------- */
/* ArchitecturalReveal                                                        */
/* -------------------------------------------------------------------------- */

interface ArchitecturalRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function ArchitecturalReveal({
  children,
  delay = 0,
  className = '',
}: ArchitecturalRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* FloatingCubes (Deterministic Coordinates + Parallax)                       */
/* -------------------------------------------------------------------------- */

const DEFAULT_CUBES = [
  { id: 'fc-1', top: '14%', left: '5%', size: 18, rotate: 18, opacity: 0.72 },
  { id: 'fc-2', top: '26%', right: '6%', size: 22, rotate: -24, opacity: 0.65 },
  { id: 'fc-3', top: '68%', left: '4%', size: 14, rotate: 32, opacity: 0.55 },
  { id: 'fc-4', top: '76%', right: '5%', size: 16, rotate: -15, opacity: 0.6 },
  { id: 'fc-5', top: '44%', left: '8%', size: 12, rotate: 45, opacity: 0.45 },
  { id: 'fc-6', top: '50%', right: '8%', size: 13, rotate: -38, opacity: 0.48 },
];

export function FloatingCubes({
  targetRef,
}: {
  targetRef?: React.RefObject<HTMLElement | null>;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll(
    mounted && targetRef ? { target: targetRef, offset: ['start end', 'end start'] } : {}
  );
  const y = useTransform(scrollYProgress, [0, 1], [32, -32]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ y: prefersReducedMotion ? 0 : y }}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {DEFAULT_CUBES.map((cube) => (
        <div
          key={cube.id}
          className="hidden sm:block absolute rounded-[4px] bg-[#2A2E35] border border-white/20 shadow-md"
          style={{
            top: cube.top,
            left: cube.left,
            right: cube.right,
            width: cube.size,
            height: cube.size,
            opacity: cube.opacity,
            transform: `rotate(${cube.rotate}deg)`,
          }}
        />
      ))}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* StudioBackdrop (grid | ribbon | slabs)                                     */
/* -------------------------------------------------------------------------- */

export function StudioBackdrop({
  variant,
  targetRef,
}: {
  variant: 'grid' | 'ribbon' | 'slabs';
  targetRef?: React.RefObject<HTMLElement | null>;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll(
    mounted && targetRef ? { target: targetRef, offset: ['start end', 'end start'] } : {}
  );
  const ribbonY = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  if (variant === 'grid') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255,0.65) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255,0.65) 1px, transparent 1px)',
          backgroundSize: '56px 36px',
          transform: 'perspective(520px) rotateX(58deg)',
          transformOrigin: 'bottom center',
          maskImage: 'linear-gradient(to top, black 0%, transparent 92%)',
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 92%)',
        }}
      />
    );
  }

  if (variant === 'ribbon') {
    return (
      <motion.div
        aria-hidden="true"
        style={{ y: prefersReducedMotion ? 0 : ribbonY }}
        className="pointer-events-none absolute inset-x-0 top-[30%] flex justify-center overflow-hidden"
      >
        <svg viewBox="0 0 1440 220" fill="none" className="w-[1440px] max-w-none h-[200px] opacity-65">
          <path
            d="M-80 155 C 260 20, 560 220, 920 95 C 1180 5, 1340 130, 1520 70"
            stroke="rgba(255, 255, 255,0.65)"
            strokeWidth="44"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    );
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-10 w-44 h-28 md:w-64 md:h-36 rotate-[-14deg] rounded-xl opacity-80"
        style={{ background: 'linear-gradient(135deg, #2A2E35 0%, #4B515C 100%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -right-10 w-44 h-28 md:w-64 md:h-36 rotate-[14deg] rounded-xl opacity-75"
        style={{ background: 'linear-gradient(135deg, #8C929C 0%, #2A2E35 100%)' }}
      />
    </>
  );
}
