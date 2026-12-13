'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface SplitHeadlineProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  style?: React.CSSProperties;
  immediate?: boolean;
}

/**
 * Masked line-by-line headline reveal using GSAP SplitText.
 * Lines are wrapped in overflow: hidden masks and glide upward
 * (yPercent: 100 -> 0, duration: 0.8s, ease: "power3.out").
 */
export function SplitHeadline({
  children,
  as: Tag = 'h2',
  className = '',
  style,
  immediate = false,
}: SplitHeadlineProps) {
  const elRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let split: SplitText | null = null;
    let tween: gsap.core.Tween | null = null;

    const ctx = gsap.context(() => {
      split = new SplitText(el, {
        type: 'lines',
        linesClass: 'split-line-item',
        mask: 'lines',
      });

      const animConfig: gsap.TweenVars = {
        yPercent: 100,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
      };

      if (!immediate) {
        animConfig.scrollTrigger = {
          trigger: el,
          start: 'top 88%',
          once: true,
        };
      }

      tween = gsap.from(split.lines, animConfig);
    }, el);

    return () => {
      tween?.kill();
      split?.revert();
      ctx.revert();
    };
  }, [immediate]);

  return (
    <Tag ref={elRef} className={className} style={style}>
      {children}
    </Tag>
  );
}
