/* Geografie – helpers for block models (ES module), used with the k of mathe/idee/sims/kit3d.js.
   relief(k, o)            landscape from a height function: o = { x0, x1, z0, z1, nx, nz, H(x, z), y0, color(x, z, y) → hex, side: hex }
                           (coloured top surface plus four side walls down to y0)
   block(k, hi, lo, a, e, z0, z1, m, n)   body between two curves lo(x) and hi(x), extruded in z
   band(k, pts, d, z0, z1, m)             band of thickness d along a curve in the xy plane (e.g. a plate that bends down)
   glow(k, r, x, y, z, c)                 glowing ball;  wuerfel(i) fixed pseudo-random number 0…1 */
import { THREE, V } from '../../mathe/idee/sims/kit3d.js';
export const wuerfel = i => { const x = Math.sin(i * 91.7 + 1.3) * 43758.5453; return x - Math.floor(x); };
export function relief(k, o) {
  const { x0, x1, z0, z1, nx = 80, nz = 40, H, y0 = 0, color, side = 0x9a8468 } = o, P = [], C = [], I = [], c = new THREE.Color();
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = x0 + (x1 - x0) * i / nx, z = z0 + (z1 - z0) * j / nz, y = H(x, z); P.push(x, y, z); c.set(color(x, z, y)); C.push(c.r, c.g, c.b); }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
  const top = k.add(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }), 0, 0, 0);
  const wall = (n, f) => { const Q = [], J = []; for (let i = 0; i <= n; i++) { const [x, z] = f(i / n); Q.push(x, H(x, z), z, x, y0, z); if (i < n) { const a = 2 * i; J.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } } const w = new THREE.BufferGeometry(); w.setAttribute('position', new THREE.Float32BufferAttribute(Q, 3)); w.setIndex(J); w.computeVertexNormals(); k.add(w, new THREE.MeshStandardMaterial({ color: side, roughness: 0.9, side: THREE.DoubleSide }), 0, 0, 0); };
  wall(nx, u => [x0 + (x1 - x0) * u, z1]); wall(nx, u => [x1 - (x1 - x0) * u, z0]); wall(nz, u => [x1, z1 - (z1 - z0) * u]); wall(nz, u => [x0, z0 + (z1 - z0) * u]);
  return top;
}
export const block = (k, hi, lo, a, e, z0, z1, m, n = 90) => (e - a > 1e-3 ? k.slab(hi, lo, a, e, (x, y) => ({ x, y }), z0, z1, m, n) : null);
export function band(k, pts, d, z0, z1, m) {
  const A = [], B = []; pts.forEach((p, i) => { const q = pts[Math.min(i + 1, pts.length - 1)], r = pts[Math.max(i - 1, 0)], L = Math.hypot(q[0] - r[0], q[1] - r[1]) || 1, nx = -(q[1] - r[1]) / L, ny = (q[0] - r[0]) / L; A.push([p[0] + nx * d / 2, p[1] + ny * d / 2]); B.unshift([p[0] - nx * d / 2, p[1] - ny * d / 2]); });
  const s = new THREE.Shape(); [...A, ...B].forEach((p, i) => (i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]))); s.closePath();
  return k.add(new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false }), m, 0, 0, z0);
}
export function glow(k, r, x, y, z, c = 0xff6a1f, i = 0.9) { const o = k.ball(r, new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: 0.6 }), x, y, z); o.castShadow = false; return o; }
export { V, THREE };
