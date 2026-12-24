'use client';

import React, { useEffect, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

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
            'linear-gradient(to right, rgba(255,255,255,0.65) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.65) 1px, transparent 1px)',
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
            stroke="rgba(255,255,255,0.65)"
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
