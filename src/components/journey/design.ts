/**
 * Single source of truth for the three approved compositions.
 * All coordinates are pixels taken from the 1672 x 941 reference images; the
 * black header occupies the top 66px, so the animated stage is 1672 x 875.
 */
export const FRAME_W = 1672;
export const FRAME_H = 875;
export const HEADER_IN_REF = 66;
export const CAMERA_D = 13.9;

export type Px = [number, number];
export type Quad = [Px, Px, Px, Px]; // top-left, top-right, bottom-right, bottom-left
export type Vec3 = [number, number, number];

/** World origin of each scene. The camera sits CAMERA_D in front of each one. */
export const ZONES: Vec3[] = [
  [0, 0, 0],
  [0, -6, -22],
  [0, -14, -44],
  [0, -22, -66],
];

/** Reference pixel + depth -> world units that project back onto that exact pixel. */
export function toWorld(px: number, py: number, z = 0): Vec3 {
  const k = (CAMERA_D - z) / CAMERA_D;
  return [
    ((px - FRAME_W / 2) / 100) * k,
    ((HEADER_IN_REF + FRAME_H / 2 - py) / 100) * k,
    z,
  ];
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const HERO_PANELS: { id: string; quad: Quad; z: number }[] = [
  { id: 'code', quad: [[84, 142], [409, 251], [408, 455], [80, 408]], z: 0.2 },
  { id: 'tag', quad: [[372, 379], [497, 411], [496, 512], [372, 479]], z: 1.2 },
  { id: 'globe', quad: [[1340, 250], [1612, 164], [1612, 448], [1340, 502]], z: -0.6 },
  { id: 'chart', quad: [[1250, 430], [1389, 401], [1389, 505], [1250, 529]], z: 0.9 },
  { id: 'blank', quad: [[263, 90], [332, 118], [332, 166], [263, 141]], z: -2.5 },
];


export const PROJECT_PANELS: { id: string; lines: string[]; quad: Quad; z: number }[] = [
  {
    id: 'enterprise-portal',
    lines: ['Enterprise Portal', 'Scalable Web & Cloud'],
    quad: [[827, 265], [952, 226], [973, 325], [850, 362]],
    z: 0.1,
  },
  {
    id: 'mobile-field',
    lines: ['Mobile & Field', 'Android & iOS Native'],
    quad: [[787, 394], [924, 421], [934, 504], [799, 490]],
    z: 0.5,
  },
  {
    id: 'gis-intelligence',
    lines: ['GIS Intelligence', 'Spatial & KML Telemetry'],
    quad: [[1451, 323], [1604, 273], [1615, 382], [1466, 430]],
    z: -0.3,
  },
  {
    id: 'erp-workflows',
    lines: ['ERP & Workflows', 'Unified Operations'],
    quad: [[754, 532], [902, 579], [909, 679], [761, 632]],
    z: 1.0,
  },
  {
    id: 'offline-first',
    lines: ['Offline-First Apps', 'Zero-Drop Field Sync'],
    quad: [[1025, 614], [1272, 577], [1286, 685], [1039, 708]],
    z: 1.4,
  },
  {
    id: 'ai-automation',
    lines: ['AI & Automation', 'Biometric & Smart Ops'],
    quad: [[1368, 551], [1563, 487], [1579, 601], [1387, 661]],
    z: 0.7,
  },
  {
    id: 'cloud-infra',
    lines: ['Cloud Infra', 'High-Availability APIs'],
    quad: [[600, 220], [760, 230], [770, 330], [610, 320]],
    z: 0.2,
  },
];


export const LAPTOP_LID: Quad = [[1023, 363], [1308, 259], [1351, 450], [1054, 527]];
export const LAPTOP_BASE: Quad = [[1054, 527], [1351, 450], [1242, 517], [935, 589]];
export const ORBIT_CENTRE: Px = [1190, 470];

export const FOUNDATION_PANELS: Quad[] = [
  [[120, 218], [560, 304], [560, 520], [120, 470]],
  [[642, 468], [1072, 438], [1072, 686], [642, 682]],
  [[1110, 358], [1535, 278], [1535, 502], [1110, 558]],
];

/** [px, py, depth, half-width in px] */
export type RibbonKey = [number, number, number, number];

/**
 * Each ribbon has three states with equal point counts, so it morphs continuously:
 * about (scene 2 resting) -> wrap (around the laptop) -> final (scene 3 reference).
 */
export const RIBBONS: { about: RibbonKey[]; wrap: RibbonKey[]; final: RibbonKey[]; work: RibbonKey[]; opacity: number }[] = [
  {
    opacity: 0.92,
    about: [[-160, 700, 0, 30], [40, 780, 0.5, 48], [230, 850, 1, 56], [420, 930, 1, 56], [560, 1000, 0.5, 46], [700, 1060, 0, 30], [820, 1100, 0, 20], [940, 1140, 0, 10]],
    wrap: [[-160, 720, 0, 30], [260, 800, 1, 55], [800, 700, 2, 60], [1420, 540, 0, 55], [1500, 330, -3, 50], [1050, 240, -4, 48], [700, 520, -1, 55], [1100, 1060, 2, 60]],
    final: [[-160, 262, -1, 36], [190, 305, -0.8, 40], [430, 440, -0.6, 48], [690, 560, -1, 52], [950, 625, -0.6, 58], [1180, 590, -0.4, 66], [1430, 470, -0.8, 70], [1820, 300, -1, 70]],
    work: [[-160, 740, -1.2, 34], [140, 650, -1.4, 42], [440, 535, -1.6, 46], [760, 440, -1.8, 52], [1080, 380, -1.4, 58], [1360, 460, -1.2, 62], [1590, 560, -1.0, 64], [1820, 410, -1.2, 64]],
  },
  {
    opacity: 0.6,
    about: [[-160, 780, -1, 12], [120, 870, -1, 16], [420, 880, -1, 18], [700, 830, -2, 20], [980, 870, -2, 20], [1250, 850, -2, 20], [1500, 800, -2, 16], [1820, 740, -2, 12]],
    wrap: [[-160, 640, -1, 14], [500, 620, 1, 30], [1000, 690, 2, 34], [1520, 480, 0, 34], [1250, 180, -3, 30], [800, 330, -3, 32], [950, 800, 1, 36], [1820, 780, 0, 24]],
    final: [[1820, 190, -3, 26], [760, 440, -2.5, 24], [250, 380, -2, 30], [110, 440, -1.5, 36], [420, 580, -1.5, 40], [780, 690, -1.5, 46], [1200, 650, -1.5, 52], [1820, 410, -2, 56]],
    work: [[-160, 220, -2.5, 22], [220, 290, -2.4, 28], [580, 390, -2.2, 32], [900, 560, -2.2, 38], [1180, 690, -2.0, 44], [1460, 660, -2.0, 48], [1660, 520, -2.2, 46], [1820, 320, -2.5, 44]],
  },
  {
    opacity: 0.35,
    about: [[500, 1100, -3, 8], [760, 800, -3, 10], [900, 700, -4, 12], [1100, 760, -4, 14], [1350, 720, -4, 14], [1500, 620, -4, 12], [1650, 500, -4, 10], [1820, 430, -4, 8]],
    wrap: [[-160, 500, -3, 10], [400, 360, -2, 18], [900, 820, 0, 22], [1500, 700, 1, 22], [1600, 300, -2, 20], [1100, 130, -4, 18], [600, 400, -3, 20], [-160, 900, -2, 14]],
    final: [[-160, 560, -3, 10], [420, 500, -3, 14], [250, 620, -2, 30], [330, 720, -2, 32], [640, 745, -2.5, 26], [980, 700, -3, 22], [1400, 420, -3.5, 16], [1820, 80, -4, 12]],
    work: [[-160, 440, -3.2, 12], [240, 480, -3.0, 18], [560, 640, -2.8, 26], [860, 760, -2.8, 28], [1140, 710, -3.0, 24], [1400, 520, -3.2, 20], [1620, 340, -3.4, 16], [1820, 190, -3.8, 12]],
  },
];

/** [scene, px, py, depth, size in px] */
export const CUBES: [number, number, number, number, number][] = [
  [0, 238, 566, 1.4, 56], [0, 468, 624, -1, 18], [0, 416, 700, -0.5, 24], [0, 445, 769, 0.8, 36],
  [0, 1268, 262, 0.4, 28], [0, 1200, 540, 0, 24], [0, 1137, 647, -1, 18], [0, 1481, 602, 1.6, 46], [0, 1511, 744, 0.5, 24],
  [1, 788, 269, -0.5, 25], [1, 725, 485, 0.4, 20], [1, 850, 747, 1, 24], [1, 1012, 152, -1, 20], [1, 1096, 222, -0.5, 28],
  [1, 1365, 283, -1.5, 16], [1, 1413, 458, 0.5, 22], [1, 1615, 470, 1, 36], [1, 1636, 209, 0, 36], [1, 1532, 718, 1.2, 34], [1, 1316, 645, -0.4, 20],
  [2, 289, 187, -2, 16], [2, 122, 570, 0.5, 38], [2, 353, 590, -1, 22], [2, 553, 697, 0.8, 42],
  [2, 1341, 213, 0, 34], [2, 1223, 289, -0.5, 27], [2, 1079, 525, -1, 18], [2, 1462, 672, 0.9, 44],
  [3, 72, 240, -0.8, 26], [3, 558, 215, -1.6, 20], [3, 46, 610, 0.6, 36], [3, 564, 760, -0.4, 24],
  [3, 1585, 225, 0.2, 32], [3, 1628, 495, -0.6, 22], [3, 1556, 705, 1.0, 40], [3, 1060, 182, -1.8, 18],
];
