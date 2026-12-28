import * as THREE from 'three';

function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d')!);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function frame(c: CanvasRenderingContext2D, w: number, h: number, dark: boolean) {
  const g = c.createLinearGradient(0, 0, w, h);
  if (dark) {
    g.addColorStop(0, 'rgba(46, 26, 86, 0.96)');
    g.addColorStop(1, 'rgba(80, 40, 112, 0.92)');
  } else {
    g.addColorStop(0, 'rgba(184, 16, 32, 0.68)');
    g.addColorStop(1, 'rgba(224, 80, 106, 0.44)');
  }
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(247, 243, 245, 0.95)';
  c.lineWidth = 8;
  c.strokeRect(4, 4, w - 8, h - 8);
  c.fillStyle = 'rgba(233, 220, 235, 0.72)';
  c.fillRect(24, 26, 34, 6);
}

export function heroTexture(id: string) {
  return canvasTexture(512, 384, (c) => {
    frame(c, 512, 384, false);
    c.fillStyle = '#fff';
    if (id === 'code') {
      c.font = '30px ui-monospace, Menlo, monospace';
      ['01', '02', '03', '04', '05'].forEach((n, i) => c.fillText(n, 40, 100 + i * 52));
      [['def innovate():', 0], ['return build_better()', 1], ['', 0], ['while future:', 0], ['create_impact()', 1]].forEach(
        ([text, indent], i) => c.fillText(text as string, 110 + (indent as number) * 40, 100 + i * 52),
      );
    } else if (id === 'tag') {
      c.font = '600 150px ui-monospace, Menlo, monospace';
      c.textAlign = 'center';
      c.fillText('</>', 256, 245);
    } else if (id === 'chart') {
      [70, 120, 95, 160, 230, 200].forEach((v, i) => c.fillRect(80 + i * 62, 320 - v, 34, v));
    }
  });
}

export function projectTexture(lines: string[]) {
  return canvasTexture(512, 288, (c) => {
    frame(c, 512, 288, true);
    c.strokeStyle = '#fff';
    c.fillStyle = '#fff';
    c.lineWidth = 7;
    c.strokeRect(46, 118, 52, 52);
    c.beginPath();
    c.moveTo(58, 146);
    c.lineTo(70, 158);
    c.lineTo(88, 132);
    c.stroke();
    c.font = '600 44px Inter, system-ui, sans-serif';
    const top = lines.length === 1 ? 160 : 136;
    lines.forEach((line, i) => c.fillText(line, 122, top + i * 52, 360));
  });
}

export const PUGARCH_LOGO_SRC = '/assets/aistudio/image_1b6b2826.png';
export const PUGARCH_LOGO_ASPECT = 694 / 285;
export const PUGARCH_LOGO_BADGE_ASPECT = 1024 / 460;

let logoImageCache: HTMLImageElement | null = null;
let logoImagePromise: Promise<HTMLImageElement> | null = null;

function loadPugArchLogo(): Promise<HTMLImageElement> {
  if (logoImageCache?.complete && logoImageCache.naturalWidth > 0) {
    return Promise.resolve(logoImageCache);
  }
  if (!logoImagePromise) {
    logoImagePromise = new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        logoImageCache = img;
        resolve(img);
      };
      img.onerror = (err) => {
        logoImagePromise = null;
        reject(err);
      };
      img.src = PUGARCH_LOGO_SRC;
    });
  }
  return logoImagePromise;
}

function drawLogoFitted(c: CanvasRenderingContext2D, img: HTMLImageElement, boxX: number, boxY: number, boxW: number, boxH: number) {
  const aspect = img.naturalWidth / img.naturalHeight || PUGARCH_LOGO_ASPECT;
  let w = boxW;
  let h = w / aspect;
  if (h > boxH) {
    h = boxH;
    w = h * aspect;
  }
  c.drawImage(img, boxX + (boxW - w) / 2, boxY + (boxH - h) / 2, w, h);
}

/** Real PugArch logo as a crisp luminous white silhouette with soft glow (no background box) for dark purple 3D surfaces. */
export function pugarchLogoBadgeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 460;
  const c = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const paint = (img?: HTMLImageElement) => {
    c.clearRect(0, 0, canvas.width, canvas.height);
    if (!img) {
      tex.needsUpdate = true;
      return;
    }

    const mask = document.createElement('canvas');
    mask.width = canvas.width;
    mask.height = canvas.height;
    const mc = mask.getContext('2d')!;
    drawLogoFitted(mc, img, 40, 34, canvas.width - 80, canvas.height - 68);
    mc.save();
    mc.globalCompositeOperation = 'source-in';
    mc.fillStyle = '#FFFFFF';
    mc.fillRect(0, 0, mask.width, mask.height);
    mc.restore();

    // Soft backlit halo around the exact logo letters, wifi arcs, dot and arrow.
    c.save();
    c.shadowColor = 'rgba(255, 255, 255, 0.85)';
    c.shadowBlur = 18;
    c.drawImage(mask, 0, 0);
    c.restore();

    // Crisp pure-white top pass so edges stay razor sharp.
    c.drawImage(mask, 0, 0);
    tex.needsUpdate = true;
  };

  paint(logoImageCache ?? undefined);
  if (!logoImageCache) {
    loadPugArchLogo().then(paint).catch(() => {});
  }
  return tex;
}

/** Real PugArch logo with transparent background (plus optional solid metallic silhouette core). */
export function pugarchLogoTexture(solidCoreColor?: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 421;
  const c = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const paint = (img?: HTMLImageElement) => {
    c.clearRect(0, 0, canvas.width, canvas.height);
    if (!img) {
      tex.needsUpdate = true;
      return;
    }
    drawLogoFitted(c, img, 12, 12, canvas.width - 24, canvas.height - 24);
    if (solidCoreColor) {
      c.save();
      c.globalCompositeOperation = 'source-in';
      c.fillStyle = solidCoreColor;
      c.fillRect(0, 0, canvas.width, canvas.height);
      c.restore();
    }
    tex.needsUpdate = true;
  };

  paint(logoImageCache ?? undefined);
  if (!logoImageCache) {
    loadPugArchLogo().then(paint).catch(() => {});
  }
  return tex;
}

/** The PugArch mark used on the laptop lid and the hero platform. */
export function markTexture() {
  return pugarchLogoBadgeTexture();
}

export function softShadowTexture() {
  return canvasTexture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(30,32,40,0.45)');
    g.addColorStop(1, 'rgba(30,32,40,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
}
