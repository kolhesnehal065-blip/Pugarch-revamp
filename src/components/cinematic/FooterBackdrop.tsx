
'use client';

import type { CSSProperties } from 'react';

function GlassCube({
  size,
  style,
}: {
  size: number;
  style?: CSSProperties;
}) {
  const half = size / 2;

  const faces = [
    `translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];

  return (
    <div
      data-ft="cube"
      className="absolute"
      style={{
        width: size,
        height: size,
        perspective: 700,
        ...style,
      }}
    >
      <div
        data-ft="cube-spin"
        className="relative h-full w-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {faces.map((transform, index) => (
          <span
            key={index}
            className="absolute inset-0"
            style={{
              transform,
              backfaceVisibility: 'hidden',
              border: '1px solid rgba(188,166,255,0.48)',
              background:
                'linear-gradient(135deg,rgba(255,255,255,.78),rgba(75,46,131,.42),rgba(245,242,255,.82))',
              boxShadow: 'inset 0 0 14px rgba(150,113,246,.18)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function FooterBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Lavender studio background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #E9DFFF 0%, #F5F2FF 48%, #E4D8FF 100%)',
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 25%,rgba(255,255,255,.9),transparent 75%)',
        }}
      />

      {/* Chrome ribbons */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1456 819"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="ftChromeA" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6C44D9" />
            <stop offset=".22" stopColor="#DDD0FF" />
            <stop offset=".42" stopColor="#FFFFFF" />
            <stop offset=".65" stopColor="#9671F6" />
            <stop offset=".85" stopColor="#EDE7FF" />
            <stop offset="1" stopColor="#6C44D9" />
          </linearGradient>

          <linearGradient id="ftChromeB" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7C56E0" />
            <stop offset=".4" stopColor="#F5F2FF" />
            <stop offset=".65" stopColor="#BCA6FF" />
            <stop offset="1" stopColor="#E6DCFF" />
          </linearGradient>

          <linearGradient id="ftDark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2E1A58" />
            <stop offset=".6" stopColor="#4B2E83" />
            <stop offset="1" stopColor="#9671F6" />
          </linearGradient>
        </defs>

        <g data-ft="ribbon-a">
          <path
            d="M-20 30 C120 5 300 50 470 -20 L620 -20 C430 70 230 120 -20 175 Z"
            fill="url(#ftChromeA)"
            stroke="rgba(255,255,255,.8)"
            strokeWidth="2"
          />

          <path
            d="M-20 250 C40 360 50 520 130 650 L-20 650 Z"
            fill="url(#ftChromeA)"
            opacity=".85"
          />
        </g>

        <g data-ft="ribbon-b">
          <path
            d="M1480 100 C1450 270 1340 430 1110 640 C1050 695 970 700 880 688 C1130 690 1330 590 1480 390 Z"
            fill="url(#ftChromeB)"
            stroke="rgba(255,255,255,.8)"
            strokeWidth="2"
          />
        </g>

        <g data-ft="slab">
          <path
            d="M-20 690 L-20 840 L430 840 C260 790 100 745 -20 690 Z"
            fill="url(#ftDark)"
          />
        </g>

        <g
          data-ft="lines"
          fill="none"
          stroke="rgba(188,166,255,0.42)"
          strokeWidth="1.2"
        >
          <path d="M330 140 C520 215 820 205 1190 40" />
          <path d="M968 0 L968 230" />
        </g>
      </svg>

      {/* Floating 3D glass cubes */}
      <GlassCube
        size={34}
        style={{ left: '43%', top: '15%' }}
      />

      <GlassCube
        size={42}
        style={{ left: '70%', top: '11%' }}
      />

      <GlassCube
        size={58}
        style={{ left: '90%', top: '5%' }}
      />

      {/* Reflective floor */}
      <div
        data-ft="floor"
        className="absolute inset-x-0 bottom-0 h-[34%]"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg,transparent,rgba(255,255,255,.55) 45%,rgba(214,218,228,.95))',
          }}
        />

        <div
          className="absolute inset-0 opacity-80"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg,transparent 0 74px,rgba(255,255,255,.85) 74px 78px,transparent 78px 150px)',
            maskImage:
              'linear-gradient(180deg,transparent,#000 35%,transparent)',
          }}
        />
      </div>
    </div>
  );
}
