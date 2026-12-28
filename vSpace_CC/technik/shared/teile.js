/* Technik – 3D machine parts for sims built on mathe/idee/sims/kit3d.js (ES module). k = the 3D kit of the sim. */
import { THREE, V } from '../../mathe/idee/sims/kit3d.js';
/** empty group at p; everything put into it is disposed with the next build */
export const gruppe = (k, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); k.dyn.add(g); return g; };
/** move objects made by the kit into group g, keeping their local coordinates */
export const hinein = (g, ...o) => { o.flat().forEach(x => x && g.add(x)); return g; };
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
export { V, THREE };
