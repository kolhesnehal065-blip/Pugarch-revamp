'use client';

import { RefObject, useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface CustomCursorProps {
  containerRef?: RefObject<HTMLDivElement | null>;
}

export function CustomCursor({ containerRef }: CustomCursorProps) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);

  useEffect(() => {
    const el = containerRef?.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      setPos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const clickable = target?.closest('a, button, input, select, textarea, [role="button"]');
      setIsHoveringClickable(Boolean(clickable));
    };

    const onLeave = () => setIsVisible(false);

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [containerRef]);

  if (!isVisible) return null;

  return (
    <motion.div
      aria-hidden="true"
      animate={{
        x: pos.x - (isHoveringClickable ? 14 : 6),
        y: pos.y - (isHoveringClickable ? 14 : 6),
        width: isHoveringClickable ? 28 : 12,
        height: isHoveringClickable ? 28 : 12,
        backgroundColor: isHoveringClickable
          ? 'rgba(217, 163, 95, 0.28)'
          : 'rgba(217, 163, 95, 0.95)',
        borderColor: 'rgba(217, 163, 95, 0.9)',
      }}
      transition={{ type: 'spring', stiffness: 450, damping: 28, mass: 0.4 }}
      className="pointer-events-none absolute top-0 left-0 z-50 rounded-full border shadow-[0_0_16px_rgba(217,163,95,0.45)]"
    />
  );
}
