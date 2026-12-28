/* Technik – 3D machine parts for sims built on mathe/idee/sims/kit3d.js (ES module). k = the 3D kit of the sim. */
import { THREE, V } from '../../mathe/idee/sims/kit3d.js';
/** empty group at p; everything put into it is disposed with the next build */
export const gruppe = (k, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); k.dyn.add(g); return g; };
/** move objects made by the kit into group g, keeping their local coordinates */
export const hinein = (g, ...o) => { o.flat().forEach(x => x && g.add(x)); return g; };
/** arrow whose shaft and tip can both be moved into a group */
export const pfeil = (k, a, b, r, m) => { const n = k.dyn.children.length; k.arrow(a, b, r, m); return k.dyn.children.slice(n); };
const umriss = (r, z, h) => { const s = new THREE.Shape(), a = 2 * Math.PI / z; for (let i = 0; i < z; i++) [[-0.27, r - h], [-0.15, r + h * 0.9], [0.15, r + h * 0.9], [0.27, r - h]].forEach(([u, q], j) => { const w = (i + u) * a, x = q * Math.cos(w), y = q * Math.sin(w); i || j ? s.lineTo(x, y) : s.moveTo(x, y); }); s.closePath(); return s; };
/** spur gear in the x-y plane (axis z), pitch radius r, z teeth, width b; loch = radius of the bore */
export function zahnrad(k, { r, z, b = 0.05, m, x = 0, y = 0, tz = 0, loch = 0.02, h, speichen = 0 }) {
  const s = umriss(r, z, h || r * 2.4 / z), L = (px, py, q) => { const p = new THREE.Path(); p.absarc(px, py, q, 0, 2 * Math.PI, true); s.holes.push(p); };
  L(0, 0, loch); if (speichen) for (let i = 0; i < speichen; i++) { const w = 2 * Math.PI * i / speichen + 0.4; L(r * 0.52 * Math.cos(w), r * 0.52 * Math.sin(w), r * 0.21); }
  const g = new THREE.ExtrudeGeometry(s, { depth: b, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, -b / 2);
  return k.add(g, m, x, y, tz);
}
/** bevel gear: axis +x, large end at x = 0, tapering towards +x; r = radius of the large end, z teeth */
export function kegelrad(k, { r, z, b = 0.1, m, verj = 0.62 }) {
  const g = new THREE.ExtrudeGeometry(umriss(r, z, r * 2.2 / z), { depth: b, bevelEnabled: false }), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const f = 1 - (1 - verj) * p.getZ(i) / b; p.setXY(i, p.getX(i) * f, p.getY(i) * f); }
  g.computeVertexNormals(); g.rotateY(Math.PI / 2); return k.add(g, m, 0, 0, 0);
}
/** ring gear with inner teeth, axis z: pitch radius r, z teeth, outer radius ra, width b; a gap of the ring lies half a tooth away from angle 0 */
export function hohlrad(k, { r, z, ra, b = 0.06, m }) {
  const s = new THREE.Shape(); s.absarc(0, 0, ra, 0, 2 * Math.PI, false); const w = Math.PI / z, c = Math.cos(w), q = Math.sin(w), P = umriss(r, z, r * 2.4 / z).getPoints().map(p => new THREE.Vector2(p.x * c - p.y * q, p.x * q + p.y * c)).reverse(); s.holes.push(new THREE.Path(P));
  const g = new THREE.ExtrudeGeometry(s, { depth: b, bevelEnabled: false, curveSegments: 60 }); g.translate(0, 0, -b / 2); return k.add(g, m, 0, 0, 0);
}
const ZUG = new THREE.Color(0xc01808), DRUCK = new THREE.Color(0x0b45a8);
/** beam along x, centred at (0, y0, 0), bent by w(x) ≥ 0 downwards and coloured by stress: spann(x, v) from −1 (pushed, blue) to +1 (pulled, red).
    ring / loch = outlines [[u, v], …] in the cross-section (u sideways, v up) */
export function balken(k, { ring, loch, L, y0, w, spann, farbe, N = 48 }) {
  const fein = P => P.flatMap((p, i) => { const q = P[(i + 1) % P.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.012)); return [...Array(n)].map((_, j) => new THREE.Vector2(p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n)); });
  const s = new THREE.Shape(fein(ring)); if (loch) s.holes.push(new THREE.Path(fein(loch)));
  const g = new THREE.ExtrudeGeometry(s, { depth: L, steps: N, bevelEnabled: false }); g.translate(0, 0, -L / 2); g.rotateY(Math.PI / 2);
  const p = g.attributes.position, c = new Float32Array(p.count * 3), f0 = new THREE.Color(farbe), f = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), v = p.getY(i), t = Math.max(-1, Math.min(1, spann(x, v))); f.copy(f0).lerp(t > 0 ? ZUG : DRUCK, Math.min(1, Math.abs(t) * 1.5)); c.set([f.r, f.g, f.b], i * 3); p.setY(i, y0 + v - w(x)); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); return k.add(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }), 0, 0, 0);
}
export { V, THREE };
