import * as THREE from 'three';
import { Quad, toWorld, Vec3 } from './design';

/**
 * A subdivided quad defined by four reference pixels, centred on its own pivot.
 * Subdivision keeps the texture perspective from shearing along a diagonal.
 */
export function quadGeometry(quad: Quad, z: number, seg = 12) {
  const [tl, tr, br, bl] = quad;
  const centre: Vec3 = toWorld((tl[0] + tr[0] + br[0] + bl[0]) / 4, (tl[1] + tr[1] + br[1] + bl[1]) / 4, z);
  const pos: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let j = 0; j <= seg; j++) {
    const v = j / seg;
    for (let i = 0; i <= seg; i++) {
      const u = i / seg;
      const px = (tl[0] * (1 - u) + tr[0] * u) * (1 - v) + (bl[0] * (1 - u) + br[0] * u) * v;
      const py = (tl[1] * (1 - u) + tr[1] * u) * (1 - v) + (bl[1] * (1 - u) + br[1] * u) * v;
      const p = toWorld(px, py, z);
      pos.push(p[0] - centre[0], p[1] - centre[1], 0);
      uv.push(u, 1 - v);
    }
  }
  const row = seg + 1;
  for (let j = 0; j < seg; j++) {
    for (let i = 0; i < seg; i++) {
      const a = j * row + i;
      index.push(a, a + row, a + 1, a + 1, a + row, a + row + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();

  const outline = [tl, tr, br, bl, tl].map((c) => {
    const p = toWorld(c[0], c[1], z);
    return new THREE.Vector3(p[0] - centre[0], p[1] - centre[1], 0.01);
  });
  const edge = new THREE.BufferGeometry().setFromPoints(outline);
  return { geometry, edge, centre };
}
