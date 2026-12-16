'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';
import { SplitHeadline } from './SplitHeadline';

interface SectorItem {
  name: string;
  subtitle: string;
  accent: 'red' | 'blue';
  telemetryType: 'kml' | 'pulse' | 'geofence' | 'route';
  icon: ReactNode;
}

const SECTORS: SectorItem[] = [
  {
    name: 'Government',
    subtitle: 'Public portals & GIS telemetry',
    accent: 'blue',
    telemetryType: 'kml',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 14L18 6l13 8H5z" />
        <path strokeLinecap="round" d="M8 14v12M14 14v12M22 14v12M28 14v12M4 26h28M3 30h30" />
      </svg>
    ),
  },
  {
    name: 'School',
    subtitle: 'Campus workflows & parent alerts',
    accent: 'red',
    telemetryType: 'pulse',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 6v4m0-4h5l-1 2.5 1 2.5h-5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l7-5 7 5v14H11V16z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 20h6v10H5V20zm20 0h6v10h-6V20z" />
        <circle cx="18" cy="18" r="2" />
        <path strokeLinecap="round" d="M16 30v-5h4v5" />
      </svg>
    ),
  },
  {
    name: 'Mining',
    subtitle: 'Site geofencing & safety logs',
    accent: 'blue',
    telemetryType: 'geofence',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 29L18 11l11 18H7z" />
        <path strokeLinecap="round" d="M14 29l4-8 4 8M23 11V7h6v12" />
        <circle cx="26" cy="11" r="1.8" />
        <path strokeLinecap="round" d="M5 29h26" />
      </svg>
    ),
  },
  {
    name: 'FMCG',
    subtitle: 'Beat routes & offline order sync',
    accent: 'red',
    telemetryType: 'route',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h4l3 14h16l3-10H9" />
        <circle cx="13" cy="27" r="2.2" />
        <circle cx="25" cy="27" r="2.2" />
        <path strokeLinecap="round" d="M13 15h11" />
      </svg>
    ),
  },
  {
    name: 'Security Guard',
    subtitle: 'AI Face-ID & 100m perimeter check',
    accent: 'red',
    telemetryType: 'geofence',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 4l11 4.5v8.8c0 7.2-4.6 12.7-11 14.7-6.4-2-11-7.5-11-14.7V8.5L18 4z" />
        <circle cx="18" cy="14" r="3" />
        <path strokeLinecap="round" d="M13 23c1.2-2.4 3.1-3.5 5-3.5s3.8 1.1 5 3.5" />
      </svg>
    ),
  },
  {
    name: 'Facility Management',
    subtitle: 'QR equipment & SLA maintenance',
    accent: 'blue',
    telemetryType: 'pulse',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
        <rect x="6" y="7" width="24" height="22" rx="3" />
        <path strokeLinecap="round" d="M6 13h24M12 10h2M22 10h2" />
        <circle cx="18" cy="21" r="3.2" />
        <path strokeLinecap="round" d="M18 16v1.5M18 24.5V26M13 21h1.5M21.5 21H23" />
      </svg>
    ),
  },
  {
    name: 'Agriculture',
    subtitle: 'Field data & spatial KML maps',
    accent: 'red',
    telemetryType: 'kml',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 22V11c0-3.5 3-5.5 7-5 0 4-2.5 7-7 7" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 15c-4 0-6.5-2.5-6.5-6 3.8-.5 6.5 1.5 6.5 6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 26h14c2.5 0 4.5-1.5 6.5-3.5-1.8-.8-4-.5-6.5.5H15c-2.5 0-5 1-8 3z" />
      </svg>
    ),
  },
  {
    name: 'Logistics',
    subtitle: 'GPS fleet beats & dispatch alerts',
    accent: 'blue',
    telemetryType: 'route',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 10h12v13H11V10zm12 4h5l3 4v5h-8v-9z" />
        <circle cx="15" cy="26" r="2.3" />
        <circle cx="27" cy="26" r="2.3" />
        <path strokeLinecap="round" d="M4 14h5M3 18h6M5 22h4" />
      </svg>
    ),
  },
];

interface CardBox {
  cx: number;
  cy: number;
  left: number;
  top: number;
  width: number;
  height: number;
}

interface CircuitEdge {
  from: number;
  to: number;
  points: { x: number; y: number }[];
  totalLen: number;
  color: string;
}

interface DataPulse {
  edgeIdx: number;
  t: number;
  speed: number;
  color: string;
}

interface AmbientNode {
  bx: number;
  by: number;
  x: number;
  y: number;
  r: number;
  isRed: boolean;
}

export function SectorTelemetryGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hoveredIdxRef = useRef<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    hoveredIdxRef.current = hoveredIdx;
  }, [hoveredIdx]);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let cardBoxes: CardBox[] = [];
    let edges: CircuitEdge[] = [];
    let pulses: DataPulse[] = [];
    let ambientNodes: AmbientNode[] = [];

    const pointer = { x: -9999, y: -9999, active: false };

    const buildOrthogonalEdge = (fromIdx: number, toIdx: number, boxes: CardBox[]): CircuitEdge | null => {
      const a = boxes[fromIdx];
      const b = boxes[toIdx];
      if (!a || !b) return null;

      const midX = (a.cx + b.cx) * 0.5;
      const midY = (a.cy + b.cy) * 0.5;
      const points =
        Math.abs(a.cy - b.cy) < 20
          ? [
              { x: a.cx, y: a.cy },
              { x: midX, y: a.cy - 14 },
              { x: midX, y: b.cy - 14 },
              { x: b.cx, y: b.cy },
            ]
          : [
              { x: a.cx, y: a.cy },
              { x: a.cx, y: midY },
              { x: b.cx, y: midY },
              { x: b.cx, y: b.cy },
            ];

      let totalLen = 0;
      for (let i = 1; i < points.length; i++) {
        totalLen += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
      }

      const color = SECTORS[fromIdx].accent === 'red' ? '#DC2626' : '#2563EB';
      return { from: fromIdx, to: toIdx, points, totalLen: Math.max(1, totalLen), color };
    };

    const measureLayout = () => {
      const secRect = section.getBoundingClientRect();
      width = Math.max(1, secRect.width);
      height = Math.max(1, secRect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      cardBoxes = cardRefs.current.map((el) => {
        if (!el) return { cx: 0, cy: 0, left: 0, top: 0, width: 0, height: 0 };
        const r = el.getBoundingClientRect();
        const left = r.left - secRect.left;
        const top = r.top - secRect.top;
        return {
          cx: left + r.width / 2,
          cy: top + r.height / 2,
          left,
          top,
          width: r.width,
          height: r.height,
        };
      });

      // Build orthogonal circuit connections between grid neighbors
      const nextEdges: CircuitEdge[] = [];
      const cols = width >= 768 ? 4 : 2;
      for (let i = 0; i < cardBoxes.length; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        if (col + 1 < cols && i + 1 < cardBoxes.length) {
          const e = buildOrthogonalEdge(i, i + 1, cardBoxes);
          if (e) nextEdges.push(e);
        }
        if (i + cols < cardBoxes.length) {
          const e = buildOrthogonalEdge(i, i + cols, cardBoxes);
          if (e) nextEdges.push(e);
        }
        // Subtle diagonal-stepped bus link on desktop row 0 -> row 1
        if (cols === 4 && row === 0 && col < 3 && i + 5 < cardBoxes.length && col % 2 === 0) {
          const e = buildOrthogonalEdge(i, i + 5, cardBoxes);
          if (e) nextEdges.push(e);
        }
      }
      edges = nextEdges;

      pulses = edges.flatMap((edge, idx) => [
        { edgeIdx: idx, t: (idx * 0.23) % 1, speed: 0.24 + (idx % 3) * 0.05, color: edge.color },
        {
          edgeIdx: idx,
          t: (idx * 0.23 + 0.5) % 1,
          speed: 0.24 + (idx % 3) * 0.05,
          color: edge.color === '#DC2626' ? '#2563EB' : '#DC2626',
        },
      ]);

      // Ambient radar grid nodes
      const nodes: AmbientNode[] = [];
      const spacing = width < 640 ? 64 : 76;
      for (let gx = spacing * 0.5; gx < width; gx += spacing) {
        for (let gy = spacing * 0.5; gy < height; gy += spacing) {
          nodes.push({
            bx: gx,
            by: gy,
            x: gx,
            y: gy,
            r: 1.35,
            isRed: (Math.round(gx + gy) % 2) === 0,
          });
        }
      }
      ambientNodes = nodes;
    };

    const samplePointOnEdge = (edge: CircuitEdge, t: number) => {
      const targetDist = t * edge.totalLen;
      let acc = 0;
      for (let i = 1; i < edge.points.length; i++) {
        const p0 = edge.points[i - 1];
        const p1 = edge.points[i];
        const seg = Math.hypot(p1.x - p0.x, p1.y - p0.y);
        if (acc + seg >= targetDist || i === edge.points.length - 1) {
          const localT = seg > 0 ? Math.min(1, Math.max(0, (targetDist - acc) / seg)) : 0;
          return {
            x: p0.x + (p1.x - p0.x) * localT,
            y: p0.y + (p1.y - p0.y) * localT,
          };
        }
        acc += seg;
      }
      return edge.points[0];
    };

    const drawHoveredMicroGraphic = (box: CardBox, sector: SectorItem, time: number) => {
      const color = sector.accent === 'red' ? '#DC2626' : '#2563EB';
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(box.left + 2, box.top + 2, box.width - 4, box.height - 4, 20);
      ctx.clip();

      if (sector.telemetryType === 'geofence') {
        const pulse = (time * 0.85) % 1;
        const maxR = Math.min(box.width, box.height) * 0.52;
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.24 * (1 - pulse);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(box.cx, box.cy, 18 + pulse * maxR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.globalAlpha = 0.16;
        ctx.beginPath();
        ctx.arc(box.cx, box.cy, maxR * 0.65, time * 1.4, time * 1.4 + Math.PI * 0.65);
        ctx.stroke();
      } else if (sector.telemetryType === 'kml') {
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.14;
        ctx.lineWidth = 1;
        const step = 22;
        for (let x = box.left; x < box.left + box.width; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, box.top);
          ctx.lineTo(x, box.top + box.height);
          ctx.stroke();
        }
        for (let y = box.top; y < box.top + box.height; y += step) {
          ctx.beginPath();
          ctx.moveTo(box.left, y);
          ctx.lineTo(box.left + box.width, y);
          ctx.stroke();
        }
        // KML polygon overlay
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(box.left + 26, box.top + 28);
        ctx.lineTo(box.left + box.width - 28, box.top + 42);
        ctx.lineTo(box.left + box.width - 40, box.top + box.height - 24);
        ctx.lineTo(box.left + 32, box.top + box.height - 34);
        ctx.closePath();
        ctx.stroke();
      } else if (sector.telemetryType === 'route') {
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.22;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(box.left + 18, box.top + box.height - 26);
        ctx.bezierCurveTo(
          box.left + box.width * 0.35,
          box.top + 24,
          box.left + box.width * 0.65,
          box.top + box.height - 20,
          box.left + box.width - 18,
          box.top + 30
        );
        ctx.stroke();
        ctx.setLineDash([]);

        const dotT = (time * 0.55) % 1;
        const dx = box.left + 18 + (box.width - 36) * dotT;
        const dy = box.cy + Math.sin(dotT * Math.PI * 2) * 26;
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(dx, dy, 3.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Live telemetry heartbeat bars
        ctx.fillStyle = color;
        const barCount = 10;
        const barW = 4;
        const gap = (box.width - 48) / barCount;
        for (let b = 0; b < barCount; b++) {
          const h = 10 + Math.abs(Math.sin(time * 3.2 + b * 0.7)) * 24;
          ctx.globalAlpha = 0.16;
          ctx.fillRect(box.left + 24 + b * gap, box.top + box.height - 14 - h, barW, h);
        }
      }

      ctx.restore();
    };

    const drawFrame = (time: number, dt: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const activeHover = hoveredIdxRef.current;

      // 1. Subtle architectural radar grid + magnetic cursor particle nodes
      for (const node of ambientNodes) {
        let targetX = node.bx;
        let targetY = node.by;
        let boost = 0;
        if (pointer.active && !reducedMotion) {
          const dx = pointer.x - node.bx;
          const dy = pointer.y - node.by;
          const dist = Math.hypot(dx, dy);
          if (dist < 160 && dist > 1) {
            const pull = (1 - dist / 160) * 10;
            targetX += (dx / dist) * pull;
            targetY += (dy / dist) * pull;
            boost = 1 - dist / 160;
          }
        }
        node.x += (targetX - node.x) * (reducedMotion ? 1 : 0.14);
        node.y += (targetY - node.y) * (reducedMotion ? 1 : 0.14);

        ctx.fillStyle =
          boost > 0.15
            ? node.isRed
              ? `rgba(220, 38, 38, ${0.18 + boost * 0.35})`
              : `rgba(37, 99, 235, ${0.18 + boost * 0.35})`
            : 'rgba(15, 23, 42, 0.08)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r + boost * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Magnetic cursor radar ring
      if (pointer.active && !reducedMotion) {
        ctx.save();
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.18)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 44 + Math.sin(time * 3) * 4, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(220, 38, 38, 0.14)';
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 72, time * 0.8, time * 0.8 + Math.PI * 1.4);
        ctx.stroke();
        ctx.restore();
      }

      // 3. Orthogonal circuit traces between sector cards
      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const isSurge = activeHover !== null && (edge.from === activeHover || edge.to === activeHover);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(edge.points[0].x, edge.points[0].y);
        for (let p = 1; p < edge.points.length; p++) {
          ctx.lineTo(edge.points[p].x, edge.points[p].y);
        }
        ctx.strokeStyle = isSurge
          ? edge.color
          : 'rgba(15, 23, 42, 0.1)';
        ctx.globalAlpha = isSurge ? 0.55 : 1;
        ctx.lineWidth = isSurge ? 2.2 : 1.2;
        ctx.stroke();
        ctx.restore();
      }

      // 4. Glowing Red & Blue data-pulse packets along circuit paths
      if (!reducedMotion) {
        for (const pulse of pulses) {
          const edge = edges[pulse.edgeIdx];
          if (!edge) continue;
          const isSurge = activeHover !== null && (edge.from === activeHover || edge.to === activeHover);
          pulse.t = (pulse.t + pulse.speed * (isSurge ? 2.1 : 1) * dt) % 1;
          const pt = samplePointOnEdge(edge, pulse.t);

          ctx.save();
          ctx.fillStyle = pulse.color;
          ctx.shadowColor = pulse.color;
          ctx.shadowBlur = isSurge ? 12 : 6;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, isSurge ? 3.4 : 2.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 5. Live micro-graphic inside/behind hovered sector card
      if (activeHover !== null && cardBoxes[activeHover]) {
        drawHoveredMicroGraphic(cardBoxes[activeHover], SECTORS[activeHover], time);
      }
    };

    measureLayout();
    const ro = new ResizeObserver(measureLayout);
    ro.observe(section);

    const onPointerMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;
      drawFrame(elapsed, dt);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    if (reducedMotion) {
      drawFrame(0, 0);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !reducedMotion && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(section);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-14 sm:py-20 bg-[#FAFAFC] border-t border-slate-200/80 overflow-hidden"
    >
      {/* Full-Section HTML5 2D Live Telemetry & Neural Circuit Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-0 w-full h-full"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="text-xs font-mono font-semibold text-[#DC2626] tracking-wider uppercase">
            05. Sector Deployments
          </div>
          <SplitHeadline
            as="h2"
            className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] mt-2 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            <span className="bg-gradient-to-r from-[#DC2626] to-[#2563EB] bg-clip-text text-transparent">
              Industries
            </span>{' '}
            We Serve
          </SplitHeadline>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Our solutions span across diverse industries, empowering businesses to operate smarter,
            faster, and more efficiently.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 items-stretch">
          {SECTORS.map((sector, idx) => {
            const isHovered = hoveredIdx === idx;
            const isRed = sector.accent === 'red';
            return (
              <div
                key={sector.name}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
                className={`p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white/80 backdrop-blur-[8px] border flex flex-col items-center text-center h-full transition-all duration-300 ${
                  isHovered
                    ? isRed
                      ? 'border-[#DC2626]/70 shadow-[0_14px_32px_-8px_rgba(220,38,38,0.18)] -translate-y-0.5'
                      : 'border-[#2563EB]/70 shadow-[0_14px_32px_-8px_rgba(37,99,235,0.18)] -translate-y-0.5'
                    : 'border-slate-200/90 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.06)]'
                }`}
              >
                <div className="relative z-10 flex flex-col items-center">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-4 border ${
                      isRed
                        ? 'bg-red-50/90 text-[#DC2626] border-red-200/70'
                        : 'bg-blue-50/90 text-[#2563EB] border-blue-200/70'
                    }`}
                  >
                    {sector.icon}
                  </div>
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#0F172A]">
                    {sector.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-1">{sector.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
