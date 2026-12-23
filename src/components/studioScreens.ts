import * as THREE from 'three';

export type LiveScreenType =
  | 'st1-primary'
  | 'st1-vertical'
  | 'st2-laptop'
  | 'st2-phone-1'
  | 'st2-phone-2'
  | 'st2-phone-3'
  | 'st3-center'
  | 'st3-left'
  | 'st3-right'
  | 'st4-laptop-fullstack'
  | 'st4-laptop-uiux'
  | 'st4-laptop-architect'
  | 'st4-laptop-qa'
  | 'st4-laptop-mobile'
  | 'st4-wall';

export interface LiveScreenController {
  stationIndex: number;
  texture: THREE.CanvasTexture;
  material: THREE.MeshStandardMaterial;
  update: (elapsedTime: number) => void;
}

const DARK_BG = '#0B1120';
const CARD_BG = '#131C31';
const BORDER = '#1E293B';
const TEXT_MAIN = '#F8FAFC';
const TEXT_MUTED = '#94A3B8';
const BLUE = '#3B82F6';
const CRIMSON = '#F43F5E';
const EMERALD = '#10B981';
const AMBER = '#F59E0B';

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill = CARD_BG,
  stroke = BORDER,
  r = 10
) {
  drawRoundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

function drawPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  bg: string,
  fg: string
) {
  ctx.font = 'bold 13px monospace';
  const tw = ctx.measureText(text).width;
  const pw = tw + 20;
  drawRoundRect(ctx, x, y, pw, 24, 12);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.fillStyle = fg;
  ctx.fillText(text, x + 10, y + 16);
}

function drawRadialGauge(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  score: number,
  label: string,
  color: string
) {
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 7;
  ctx.stroke();

  const endAngle = -Math.PI / 2 + (Math.PI * 2 * score) / 100;
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI / 2, endAngle);
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.stroke();

  ctx.fillStyle = TEXT_MAIN;
  ctx.font = 'bold 20px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(String(score), cx, cy + 7);
  ctx.fillStyle = TEXT_MUTED;
  ctx.font = '12px sans-serif';
  ctx.fillText(label, cx, cy + r + 18);
  ctx.textAlign = 'left';
}

function drawSparkline(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  phase: number,
  strokeColor: string,
  fillRgba: string
) {
  const pts = 24;
  ctx.beginPath();
  for (let i = 0; i <= pts; i++) {
    const px = x + (i / pts) * w;
    const norm =
      0.48 +
      0.24 * Math.sin(i * 0.45 + phase) +
      0.14 * Math.cos(i * 0.9 - phase * 0.6) +
      (i / pts) * 0.14;
    const py = y + h - Math.max(0.1, Math.min(0.95, norm)) * h;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fillStyle = fillRgba;
  ctx.fill();
}

export function createLiveScreenTexture(
  screenType: LiveScreenType,
  options: { stationIndex: number; maxAnisotropy: number }
): LiveScreenController {
  const isVertical =
    screenType === 'st1-vertical' ||
    screenType === 'st2-phone-1' ||
    screenType === 'st2-phone-2' ||
    screenType === 'st2-phone-3';

  const w = isVertical ? 512 : 1024;
  const h = isVertical ? 1024 : 576;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, Math.max(1, options.maxAnisotropy));

  const material = new THREE.MeshStandardMaterial({
    map: texture,
    emissiveMap: texture,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.85,
    roughness: 0.22,
    metalness: 0.04,
  });

  let lastDrawTime = -1;

  const draw = (t: number) => {
    const tick = Math.floor(t * 2);

    if (screenType === 'st1-primary') {
      ctx.fillStyle = DARK_BG;
      ctx.fillRect(0, 0, w, h);

      // Left Split (45%): Next.js / TypeScript Editor
      drawCard(ctx, 18, 18, 438, h - 36);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(20, 20, 434, 34);
      ctx.fillStyle = TEXT_MUTED;
      ctx.font = 'bold 13px monospace';
      ctx.fillText('src/app/page.tsx  •  Next.js 16', 34, 42);

      const codeLines: [string, string][] = [
        ['import type { Metadata } from "next";', '#94A3B8'],
        ['import { HeroSection } from "@/components";', BLUE],
        ['', TEXT_MAIN],
        ['export async function generateMetadata() {', '#C4535E'],
        ['  return { title: "PugArch Studio" };', EMERALD],
        ['}', '#C4535E'],
        ['', TEXT_MAIN],
        ['export default function Page() {', BLUE],
        ['  return (', TEXT_MAIN],
        ['    <main className="bg-alabaster">', TEXT_MAIN],
        ['      <HeroSection metrics={vitals} />', CRIMSON],
        ['    </main>', TEXT_MAIN],
        ['  );', TEXT_MAIN],
        ['}', BLUE],
      ];
      codeLines.forEach(([line, col], idx) => {
        const yPos = 86 + idx * 28;
        ctx.fillStyle = '#475569';
        ctx.font = '14px monospace';
        ctx.fillText(String(idx + 1).padStart(2, '0'), 32, yPos);
        ctx.fillStyle = col;
        ctx.fillText(line, 66, yPos);
      });

      // Status bar
      ctx.fillStyle = '#064E3B';
      ctx.fillRect(20, h - 54, 434, 34);
      ctx.fillStyle = '#A7F3D0';
      ctx.font = 'bold 13px monospace';
      ctx.fillText('● Build: 1.2s • 0 Errors • Turbopack', 34, h - 32);

      // Right Split (55%): Lighthouse & Core Web Vitals
      drawCard(ctx, 474, 18, 532, h - 36);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('Web Performance & Core Web Vitals Studio', 496, 52);
      drawPill(ctx, 886, 30, 'LIVE 99', '#064E3B', '#34D399');

      drawRadialGauge(ctx, 548, 145, 38, 99, 'Performance', EMERALD);
      drawRadialGauge(ctx, 676, 145, 38, 100, 'Accessibility', EMERALD);
      drawRadialGauge(ctx, 804, 145, 38, 100, 'Best Pract.', BLUE);
      drawRadialGauge(ctx, 932, 145, 38, 100, 'SEO', EMERALD);

      drawCard(ctx, 496, 232, 488, 200, '#0F172A');
      ctx.fillStyle = TEXT_MUTED;
      ctx.font = '13px sans-serif';
      ctx.fillText('Organic Traffic & Conversion Velocity', 514, 258);
      ctx.fillStyle = EMERALD;
      ctx.font = 'bold 20px monospace';
      ctx.fillText('+148% YoY', 865, 260);
      drawSparkline(ctx, 514, 275, 452, 140, t * 0.9, BLUE, 'rgba(59, 130, 246,0.18)');

      drawCard(ctx, 496, 448, 488, 70, '#0F172A');
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 16px monospace';
      ctx.fillText('LCP 0.8s   •   INP 38ms   •   CLS 0.00', 536, 490);
    } else if (screenType === 'st1-vertical') {
      // Light UI Mobile Breakpoint Preview
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, w, 72);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('390px Breakpoint • Light UI', 24, 44);

      // Mobile Hero Frame
      drawCard(ctx, 32, 98, w - 64, 520, '#FFFFFF', '#E2E8F0', 18);
      ctx.fillStyle = '#F1F5F9';
      ctx.fillRect(48, 114, w - 96, 54);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('PugArch Technology', 68, 148);

      ctx.fillStyle = '#2563EB';
      ctx.fillRect(48, 194, 140, 14);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 30px sans-serif';
      ctx.fillText('Enterprise Web', 48, 250);
      ctx.fillText('Built for Scale', 48, 288);

      ctx.fillStyle = '#F1F5F9';
      ctx.fillRect(48, 322, w - 96, 140);
      ctx.fillStyle = '#BE123C';
      drawRoundRect(ctx, 48, 488, 190, 48, 12);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 17px sans-serif';
      ctx.fillText('Explore Work →', 76, 518);

      // Bundle Breakdown Card
      drawCard(ctx, 32, 646, w - 64, 340, '#0B1120', '#1E293B', 18);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('Asset Bundle Breakdown', 58, 692);
      ctx.fillStyle = EMERALD;
      ctx.font = 'bold 22px monospace';
      ctx.fillText('JS: 68 kB gzipped', 58, 734);

      const bars: [string, number, string][] = [
        ['Main Chunk', 0.42, BLUE],
        ['Three.js Lazy', 0.72, EMERALD],
        ['CSS Tokens', 0.2, AMBER],
      ];
      bars.forEach(([lbl, pct, col], idx) => {
        const y = 780 + idx * 62;
        ctx.fillStyle = TEXT_MUTED;
        ctx.font = '16px sans-serif';
        ctx.fillText(lbl, 58, y);
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(58, y + 12, w - 116, 16);
        ctx.fillStyle = col;
        ctx.fillRect(58, y + 12, (w - 116) * pct, 16);
      });
    } else if (screenType === 'st2-laptop') {
      ctx.fillStyle = DARK_BG;
      ctx.fillRect(0, 0, w, h);

      drawCard(ctx, 20, 18, w - 40, 62);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('iOS 18 & Android 15 Release Pipeline • v4.2.0', 40, 56);
      drawPill(ctx, 860, 36, 'CI PASSED', '#064E3B', '#34D399');

      const kpis: [string, string, string][] = [
        ['Crash-Free Users', '99.96%', EMERALD],
        ['Daily Active Sessions', `${(48.2 + (tick % 3) * 0.1).toFixed(1)}K`, BLUE],
        ['API Sync Latency', `${62 + (tick % 5)}ms`, AMBER],
      ];
      kpis.forEach(([title, val, col], idx) => {
        const kx = 20 + idx * 334;
        drawCard(ctx, kx, 96, 316, 118);
        ctx.fillStyle = TEXT_MUTED;
        ctx.font = '15px sans-serif';
        ctx.fillText(title, kx + 20, 130);
        ctx.fillStyle = col;
        ctx.font = 'bold 34px monospace';
        ctx.fillText(val, kx + 20, 184);
      });

      // 7-day retention & offline-sync bar chart
      drawCard(ctx, 20, 232, 560, 324);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 17px sans-serif';
      ctx.fillText('7-Day Retention & Offline Sync Throughput', 40, 266);
      for (let i = 0; i < 7; i++) {
        const bx = 52 + i * 72;
        const bh = 110 + Math.sin(i * 0.9 + t * 1.4) * 45 + i * 10;
        ctx.fillStyle = i % 2 === 0 ? BLUE : CRIMSON;
        ctx.fillRect(bx, 510 - bh, 42, bh);
        ctx.fillStyle = TEXT_MUTED;
        ctx.font = '12px monospace';
        ctx.fillText(`D${i + 1}`, bx + 12, 532);
      }

      // Live Device Log Stream
      drawCard(ctx, 598, 232, 406, 324);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 17px sans-serif';
      ctx.fillText('Live Device Log Stream', 618, 266);
      const logs = [
        '[SYNC] SQLite offline queue flushed: 142 records',
        '[AUTH] Biometric token refreshed (18ms)',
        '[PUSH] APNs & FCM heartbeat healthy',
        '[GEO]  KML boundary cached: Sector 04',
        '[SYNC] Delta upload verified • SHA256 OK',
      ];
      logs.forEach((log, idx) => {
        const active = (idx + tick) % logs.length === 0;
        ctx.fillStyle = active ? EMERALD : TEXT_MUTED;
        ctx.font = '13px monospace';
        ctx.fillText(log.slice(0, 42), 618, 314 + idx * 42);
      });
    } else if (screenType === 'st2-phone-1') {
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(0, 0, w, 120);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('e-Procurement & Orders', 28, 72);

      drawCard(ctx, 28, 150, w - 56, 220, '#FFFFFF', '#E2E8F0', 20);
      ctx.fillStyle = '#64748B';
      ctx.font = '18px sans-serif';
      ctx.fillText('Order Fulfillment Today', 52, 198);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 46px monospace';
      ctx.fillText('₹14.8L Today', 52, 264);
      ctx.fillStyle = EMERALD;
      ctx.font = 'bold 22px monospace';
      ctx.fillText('● 98.4% On-Time Delivery', 52, 322);

      drawCard(ctx, 28, 396, w - 56, 580, '#FFFFFF', '#E2E8F0', 20);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('Revenue Trend (Live)', 52, 444);
      drawSparkline(ctx, 52, 480, w - 104, 340, t * 0.8, '#2563EB', 'rgba(37, 99, 235,0.14)');
    } else if (screenType === 'st2-phone-2') {
      ctx.fillStyle = DARK_BG;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText('AI Face-ID & Workforce', 32, 68);

      // Biometric verification frame
      drawCard(ctx, 48, 110, w - 96, 440, CARD_BG, EMERALD, 24);
      ctx.strokeStyle = EMERALD;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(w / 2, 300, 118, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = EMERALD;
      ctx.font = 'bold 24px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('Face Match: 99.4% • Verified', w / 2, 496);
      ctx.textAlign = 'left';

      drawCard(ctx, 48, 580, w - 96, 380);
      ctx.fillStyle = TEXT_MUTED;
      ctx.font = '20px sans-serif';
      ctx.fillText('Shift Clock-In Timer', 76, 636);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 48px monospace';
      const sec = String(Math.floor(t) % 60).padStart(2, '0');
      ctx.fillText(`04:18:${sec}`, 76, 706);
      ctx.fillStyle = BLUE;
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('Attendance: 100% On-Site', 76, 790);
      ctx.fillStyle = EMERALD;
      ctx.fillText('Geo-Fence: Verified (12m)', 76, 840);
    } else if (screenType === 'st2-phone-3') {
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(0, 0, w, h);
      // Vector topographic grid
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2;
      for (let g = 0; g < w; g += 48) {
        ctx.beginPath();
        ctx.moveTo(g, 0);
        ctx.lineTo(g, h);
        ctx.stroke();
      }
      for (let g = 0; g < h; g += 48) {
        ctx.beginPath();
        ctx.moveTo(0, g);
        ctx.lineTo(w, g);
        ctx.stroke();
      }

      // Patrol route in #3B82F6
      ctx.strokeStyle = BLUE;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(90, 820);
      ctx.lineTo(180, 620);
      ctx.lineTo(350, 480);
      ctx.lineTo(240, 280);
      ctx.lineTo(410, 160);
      ctx.stroke();

      for (const [wx, wy, col] of [
        [90, 820, BLUE],
        [350, 480, CRIMSON],
        [410, 160, EMERALD],
      ] as [number, number, string][]) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(wx, wy, 14, 0, Math.PI * 2);
        ctx.fill();
      }

      drawCard(ctx, 28, 32, w - 56, 92);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('Offline GIS Field App', 48, 72);
      drawPill(ctx, 320, 48, '100% Cached', '#064E3B', '#34D399');

      drawCard(ctx, 28, h - 150, w - 56, 114);
      ctx.fillStyle = TEXT_MUTED;
      ctx.font = '18px monospace';
      ctx.fillText('LAT 21.1458° N  •  LON 79.0882° E', 48, h - 96);
      ctx.fillStyle = BLUE;
      ctx.fillText('GPS Waypoints: 14 Synced', 48, h - 62);
    } else if (screenType === 'st3-center') {
      ctx.fillStyle = DARK_BG;
      ctx.fillRect(0, 0, w, h);

      drawCard(ctx, 20, 18, w - 40, 74);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 18px monospace';
      ctx.fillText('Active Workflows: 1,284   |   Automation Saved: 340 hrs/wk', 38, 62);
      drawPill(ctx, 790, 42, 'RBAC: ENFORCED', '#064E3B', '#34D399');

      drawCard(ctx, 20, 108, 560, 446);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 17px sans-serif';
      ctx.fillText('Workflow Throughput & SLA Compliance', 40, 142);
      for (let i = 0; i < 8; i++) {
        const bx = 46 + i * 64;
        const bh = 140 + Math.sin(i * 0.8 + t * 1.5) * 60 + 40;
        ctx.fillStyle = i % 2 === 0 ? BLUE : CRIMSON;
        ctx.fillRect(bx, 495 - bh, 36, bh);
      }

      drawCard(ctx, 598, 108, 406, 446);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 17px sans-serif';
      ctx.fillText('RBAC & Live Audit Table', 618, 142);
      const roles = ['Admin', 'Procurement Officer', 'Auditor', 'Field Supervisor'];
      roles.forEach((role, idx) => {
        const ry = 188 + idx * 82;
        drawCard(ctx, 616, ry, 370, 64, '#0F172A');
        ctx.fillStyle = TEXT_MAIN;
        ctx.font = 'bold 15px sans-serif';
        ctx.fillText(role, 632, ry + 38);
        drawPill(ctx, 868, ry + 20, '2FA + JWT', '#064E3B', '#34D399');
      });
    } else if (screenType === 'st3-left') {
      ctx.fillStyle = DARK_BG;
      ctx.fillRect(0, 0, w, h);
      drawCard(ctx, 20, 18, w - 40, 62);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('API Gateway & Microservices Telemetry', 40, 56);
      drawPill(ctx, 800, 36, `${1415 + (tick % 12)} req/s`, '#654351', '#93C5FD');

      const nodes = ['Auth Service', 'ERP Core', 'Payment Webhook', 'GIS Engine'];
      nodes.forEach((node, idx) => {
        const nx = 20 + idx * 248;
        drawCard(ctx, nx, 102, 232, 130);
        ctx.fillStyle = EMERALD;
        ctx.font = 'bold 14px monospace';
        ctx.fillText('● HEALTHY 99.99%', nx + 18, 138);
        ctx.fillStyle = TEXT_MAIN;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText(node, nx + 18, 182);
      });

      drawCard(ctx, 20, 254, w - 40, 300);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 18px monospace';
      ctx.fillText(`p95 Latency: ${40 + (tick % 4)}ms`, 40, 292);
      drawSparkline(ctx, 40, 314, w - 80, 215, t * 1.1, EMERALD, 'rgba(16, 185, 129,0.16)');
    } else if (screenType === 'st3-right') {
      ctx.fillStyle = DARK_BG;
      ctx.fillRect(0, 0, w, h);
      drawCard(ctx, 20, 18, w - 40, 62);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('Database & Cloud Deployment Pipeline', 40, 56);
      drawPill(ctx, 760, 36, 'Encrypted • 5m ago', '#064E3B', '#34D399');

      drawCard(ctx, 20, 102, w - 40, 180);
      ctx.fillStyle = TEXT_MUTED;
      ctx.font = '16px sans-serif';
      ctx.fillText('PostgreSQL Query Throughput', 40, 140);
      ctx.fillStyle = BLUE;
      ctx.font = 'bold 36px monospace';
      ctx.fillText(`${8420 + (tick % 45)} queries/sec`, 40, 198);

      drawCard(ctx, 20, 304, w - 40, 250);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('Zero-Downtime Kubernetes Container Rollout', 40, 342);
      for (let i = 0; i < 6; i++) {
        const y = 372 + i * 28;
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(40, y, w - 80, 16);
        ctx.fillStyle = i % 2 === 0 ? EMERALD : BLUE;
        const pct = 0.72 + Math.sin(t + i) * 0.12;
        ctx.fillRect(40, y, (w - 80) * pct, 16);
      }
    } else if (screenType === 'st4-laptop-fullstack') {
      ctx.fillStyle = DARK_BG;
      ctx.fillRect(0, 0, w, h);
      drawCard(ctx, 20, 20, 480, h - 40);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 18px monospace';
      ctx.fillText('PR #418  +214 / -38 lines', 40, 58);
      ctx.fillStyle = EMERALD;
      ctx.fillText('+ export async function syncOrder()', 40, 118);
      ctx.fillStyle = CRIMSON;
      ctx.fillText('- const legacySync = false;', 40, 158);
      drawCard(ctx, 520, 20, 484, h - 40);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 18px monospace';
      ctx.fillText('REST / GraphQL Test Runner', 544, 58);
      drawPill(ctx, 544, 96, '200 OK • 28ms', '#064E3B', '#34D399');
    } else if (screenType === 'st4-laptop-uiux') {
      ctx.fillStyle = '#F8FAFC';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText('Design System Tokens & Grid', 36, 62);
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(36, 108, 160, 120);
      ctx.fillStyle = '#E11D48';
      ctx.fillRect(220, 108, 160, 120);
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(404, 108, 160, 120);
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText('Aa Bb Cc  •  8px Spacing Grid', 36, 310);
    } else if (screenType === 'st4-laptop-architect') {
      ctx.fillStyle = DARK_BG;
      ctx.fillRect(0, 0, w, h);
      drawCard(ctx, 20, 20, w - 40, h - 40);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('System Architecture & Sprint 14 Velocity', 44, 62);
      drawPill(ctx, 720, 40, '94% Sprint Commitment', '#654351', '#93C5FD');
      drawSparkline(ctx, 44, 140, w - 88, 360, t * 0.6, BLUE, 'rgba(59, 130, 246,0.18)');
    } else if (screenType === 'st4-laptop-qa') {
      ctx.fillStyle = DARK_BG;
      ctx.fillRect(0, 0, w, h);
      drawCard(ctx, 20, 20, w - 40, h - 40);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 22px monospace';
      ctx.fillText('Playwright E2E Matrix: 186/186 Passed', 44, 66);
      drawPill(ctx, 760, 42, 'Cluster: 34% Load', '#064E3B', '#34D399');
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = EMERALD;
        ctx.fillRect(44, 130 + i * 60, 740, 26);
      }
    } else if (screenType === 'st4-laptop-mobile') {
      ctx.fillStyle = DARK_BG;
      ctx.fillRect(0, 0, w, h);
      drawCard(ctx, 20, 20, w - 40, h - 40);
      ctx.fillStyle = EMERALD;
      ctx.font = 'bold 28px monospace';
      ctx.fillText('Frame-Rate Profiler: 60 FPS Locked', 44, 72);
      drawSparkline(ctx, 44, 140, w - 88, 340, t * 1.2, EMERALD, 'rgba(16, 185, 129,0.2)');
    } else if (screenType === 'st4-wall') {
      ctx.fillStyle = DARK_BG;
      ctx.fillRect(0, 0, w, h);

      drawCard(ctx, 22, 18, w - 44, 64);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 20px monospace';
      ctx.fillText('DEDICATED ENGINEERING PODS // LIVE ANALYTICS', 44, 57);
      drawPill(ctx, 845, 38, 'PODS ACTIVE', '#064E3B', '#34D399');

      const metrics: [string, string, string][] = [
        ['Pod Onboarding SLA', '< 48 Hours', BLUE],
        ['Sprint Delivery Velocity', '+36%', EMERALD],
        ['Client Retention', '98%', CRIMSON],
      ];
      metrics.forEach(([lbl, val, col], idx) => {
        const mx = 22 + idx * 334;
        drawCard(ctx, mx, 100, 312, 134);
        ctx.fillStyle = TEXT_MUTED;
        ctx.font = '16px sans-serif';
        ctx.fillText(lbl, mx + 22, 138);
        ctx.fillStyle = col;
        ctx.font = 'bold 40px monospace';
        ctx.fillText(val, mx + 22, 200);
      });

      drawCard(ctx, 22, 254, w - 44, 300);
      ctx.fillStyle = TEXT_MAIN;
      ctx.font = 'bold 19px sans-serif';
      ctx.fillText('Capability Allocation Across Dedicated Engineering Pods', 44, 294);
      const segments: [string, number, string][] = [
        ['Full-Stack Engineering', 0.38, BLUE],
        ['UI/UX Product Design', 0.22, CRIMSON],
        ['Mobile (iOS / Android)', 0.22, EMERALD],
        ['QA & DevOps Automation', 0.18, AMBER],
      ];
      segments.forEach(([name, pct, col], idx) => {
        const y = 336 + idx * 52;
        ctx.fillStyle = TEXT_MAIN;
        ctx.font = '15px sans-serif';
        ctx.fillText(name, 44, y);
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(280, y - 15, 620, 22);
        ctx.fillStyle = col;
        ctx.fillRect(280, y - 15, 620 * pct, 22);
        ctx.fillStyle = TEXT_MUTED;
        ctx.font = 'bold 15px monospace';
        ctx.fillText(`${Math.round(pct * 100)}%`, 918, y);
      });
    }

    texture.needsUpdate = true;
  };

  draw(0);

  return {
    stationIndex: options.stationIndex,
    texture,
    material,
    update: (elapsedTime: number) => {
      if (lastDrawTime >= 0 && elapsedTime - lastDrawTime < 0.25) return;
      lastDrawTime = elapsedTime;
      draw(elapsedTime);
    },
  };
}
