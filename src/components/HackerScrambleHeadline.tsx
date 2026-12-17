'use client';

import { useEffect, useState } from 'react';

export interface ScrambleLine {
  text: string;
  className?: string;
}

interface HackerScrambleHeadlineProps {
  lines: ScrambleLine[];
  className?: string;
  style?: React.CSSProperties;
  staggerMs?: number;
  lineDurationMs?: number;
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*';

function randomChar(): string {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
}

/**
 * Renders a multi-line headline with a left-to-right hacker/decoding scramble
 * animation on mount, using invisible sizer spans to prevent layout shift.
 */
export function HackerScrambleHeadline({
  lines,
  className = '',
  style,
  staggerMs = 300,
  lineDurationMs = 700,
}: HackerScrambleHeadlineProps) {
  const [decodedLines, setDecodedLines] = useState<string[]>(() =>
    lines.map((line) => line.text)
  );

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDecodedLines(lines.map((l) => l.text));
      return;
    }

    // Initialize with scrambled characters (preserving spaces) before decoding starts
    setDecodedLines(
      lines.map((line) =>
        line.text
          .split('')
          .map((ch) => (ch === ' ' ? ' ' : randomChar()))
          .join('')
      )
    );

    const startTime = performance.now();
    const totalDuration = (lines.length - 1) * staggerMs + lineDurationMs;
    let rafId = 0;
    let lastFrame = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;

      // Throttle scramble glyph updates (~20fps) so random characters stay legible while decoding
      if (now - lastFrame >= 50 || elapsed >= totalDuration) {
        lastFrame = now;

        setDecodedLines(
          lines.map((line, lineIdx) => {
            const lineElapsed = elapsed - lineIdx * staggerMs;
            if (lineElapsed <= 0) {
              return line.text
                .split('')
                .map((ch) => (ch === ' ' ? ' ' : randomChar()))
                .join('');
            }

            const progress = Math.min(1, lineElapsed / lineDurationMs);
            const lockedCount = Math.floor(progress * line.text.length);

            return line.text
              .split('')
              .map((ch, charIdx) => {
                if (ch === ' ') return ' ';
                if (charIdx < lockedCount) return ch;
                return randomChar();
              })
              .join('');
          })
        );
      }

      if (elapsed < totalDuration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDecodedLines(lines.map((l) => l.text));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [lines, staggerMs, lineDurationMs]);

  const fullText = lines.map((l) => l.text).join(' ');

  return (
    <h1 className={className} style={style}>
      <span className="sr-only">{fullText}</span>
      {lines.map((line, idx) => (
        <span key={line.text} className="relative block">
          {/* Invisible final text reserves exact width/height to prevent layout shift */}
          <span className="invisible select-none pointer-events-none" aria-hidden="true">
            {line.text}
          </span>
          <span
            aria-hidden="true"
            className={`absolute inset-0 overflow-hidden whitespace-nowrap ${line.className ?? ''}`}
          >
            {decodedLines[idx] ?? line.text}
          </span>
        </span>
      ))}
    </h1>
  );
}
