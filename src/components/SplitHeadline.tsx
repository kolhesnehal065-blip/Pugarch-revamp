'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

import { isCompactScreen, playOnEnter } from './motion/revealOnEnter';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface SplitHeadlineProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  style?: React.CSSProperties;
  immediate?: boolean;
  mode?: 'lines' | 'words';
}

/**
 * Masked line-by-line or word-by-word headline reveal using GSAP SplitText.
 */
export function SplitHeadline({
  children,
  as: Tag = 'h2',
  className = '',
  style,
  immediate = false,
  mode = 'lines',
}: SplitHeadlineProps) {
  const elRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let split: SplitText | null = null;
    let tween: gsap.core.Tween | null = null;

    const compact = !immediate && isCompactScreen();
    let stopWatching: (() => void) | undefined;

    const ctx = gsap.context(() => {
      split = new SplitText(el, {
        type: mode,
        linesClass: 'split-line-item',
        ...(mode === 'lines' ? { mask: 'lines' as const } : {}),
      });

      const targets = mode === 'words' ? split.words : split.lines;

      const animConfig: gsap.TweenVars =
        mode === 'words'
          ? {
              y: 18,
              opacity: 0,
              duration: 0.6,
              ease: 'power3.out',
              stagger: 0.05,
              clearProps: 'transform,opacity',
            }
          : {
              yPercent: 100,
              duration: 0.75,
              ease: 'power3.out',
              stagger: 0.08,
            };

      if (compact) {
        animConfig.paused = true;
      } else if (!immediate) {
        animConfig.scrollTrigger = {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none',
        };
      }

      tween = gsap.from(targets, animConfig);
      if (compact) stopWatching = playOnEnter(tween, el);
    }, el);

    return () => {
      stopWatching?.();
      tween?.kill();
      split?.revert();
      ctx.revert();
    };
  }, [immediate, mode]);

  return (
    <Tag ref={elRef} className={className} style={style}>
      {children}
    </Tag>
  );
}
