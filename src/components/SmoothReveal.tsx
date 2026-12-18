'use client';

import React, { useEffect, useRef, useState } from 'react';

interface SmoothRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function SmoothReveal({
  children,
  className = '',
  delay = 0,
}: SmoothRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [enterFrom, setEnterFrom] = useState<'down' | 'up'>('down');
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    lastScrollYRef.current = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollYRef.current + 1) {
        setEnterFrom('down');
      } else if (currentY < lastScrollYRef.current - 1) {
        setEnterFrom('up');
      }
      lastScrollYRef.current = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return () => window.removeEventListener('scroll', onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setVisible(true);
        } else {
          // Reset off-screen direction based on where the element exited
          const rect = entry.boundingClientRect;
          setEnterFrom(rect.top < 0 ? 'up' : 'down');
          setVisible(false);
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const hiddenTransform =
    enterFrom === 'down'
      ? 'opacity-0 translate-y-8 scale-[0.985]'
      : 'opacity-0 -translate-y-8 scale-[0.985]';

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible && delay ? `${delay * 1000}ms` : undefined,
      }}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
        visible ? 'opacity-100 translate-y-0 scale-100' : hiddenTransform
      } ${className}`}
    >
      {children}
    </div>
  );
}
