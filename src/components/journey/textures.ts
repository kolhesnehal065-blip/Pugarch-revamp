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
    g.addColorStop(0, 'rgba(67, 45, 54, 0.96)');
    g.addColorStop(1, 'rgba(106, 71, 86, 0.92)');
  } else {
    g.addColorStop(0, 'rgba(92, 62, 86, 0.76)');
    g.addColorStop(1, 'rgba(150, 124, 145, 0.52)');
  }
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(249, 248, 249, 0.95)';
  c.lineWidth = 8;
  c.strokeRect(4, 4, w - 8, h - 8);
  c.fillStyle = 'rgba(233, 230, 232, 0.72)';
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

/** The PugArch mark used on the laptop lid and the hero platform. */
export function markTexture() {
  return canvasTexture(256, 256, (c) => {
    c.fillStyle = '#fff';
    c.shadowColor = '#fff';
    c.shadowBlur = 18;
    const p = new Path2D('M60 40H190L215 70V130L185 160H120V135H165L180 120V82L165 68H92V220L60 195Z');
    c.fill(p);
  });
}

export function softShadowTexture() {
  return canvasTexture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(42, 28, 34,0.45)');
    g.addColorStop(1, 'rgba(42, 28, 34,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
}
