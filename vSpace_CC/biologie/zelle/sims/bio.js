/* Shared parts for the molecular scenes (ES module): lipid membrane, lumpy protein, DNA helix, sugar ring.
   Everything is added to k.dyn of mathe/idee/sims/kit3d.js and disposed with it. */
import { THREE, V } from '../../../mathe/idee/sims/kit3d.js';
export const zuf = i => { const x = Math.sin(i * 37.7 + 1.3) * 9301.7; return x - Math.floor(x); };
export const inst = (k, geo, m, L) => { const o = new THREE.InstancedMesh(geo, m, L.length), D = new THREE.Object3D(); L.forEach(([x, y, z, s = 1], i) => { D.position.set(x, y, z); D.scale.setScalar(s); D.updateMatrix(); o.setMatrixAt(i, D.matrix); }); o.castShadow = o.receiveShadow = true; (k.dyn || k).add(o); return o; };
export const kugeln = (k, r, m, L) => inst(k, new THREE.SphereGeometry(r, 14, 10), m, L);
/** two layers of lipids, w × d, middle at height y, thickness h; loch = [[x, z, r], …] stays free */
export function membran(k, { w = 1.8, d = 0.62, y = 0.42, h = 0.16, loch = [], kopf = 0xcfa35f, z0 = 0 }) {
  const H = [], S = [], a = 0.044, nx = Math.round(w / a), nz = Math.round(d / a); for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { const x = -w / 2 + i * w / nx, z = z0 - d / 2 + j * d / nz; if (loch.some(l => Math.hypot(x - l[0], z - l[1]) < l[2])) continue; const q = (zuf(i * 31 + j) - 0.5) * 0.008; H.push([x, y + h / 2 + q, z], [x, y - h / 2 - q, z]); S.push([x - 0.007, y + h / 4, z], [x + 0.007, y + h / 4, z], [x - 0.007, y - h / 4, z], [x + 0.007, y - h / 4, z]); }
  kugeln(k, 0.021, k.mat(kopf), H); inst(k, new THREE.CylinderGeometry(0.0035, 0.0035, h * 0.42, 5), k.mat(0xeadcb4), S);
}
/** lumpy protein: capsule with bumps; returns the group */
export function eiweiss(k, { x = 0, y = 0, z = 0, r = 0.08, h = 0.25, c = 0x4f9a5f, n = 26, m }) {
  const g = new THREE.Group(), M = m || k.mat(c, { roughness: 0.65 }), L = [], l = Math.max(0.001, h - 2 * r * 0.86); const o = new THREE.Mesh(new THREE.CapsuleGeometry(r * 0.86, l, 8, 20), M); o.castShadow = true; g.add(o);
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, t = i * 2.39996, yy = (u - 0.5) * h * 0.9, e = Math.max(0, Math.abs(yy) - l / 2), q = Math.sqrt(Math.max(0.02, 1 - (e / (r * 0.95)) ** 2)) * r * 0.72; L.push([q * Math.cos(t), yy, q * Math.sin(t), 0.8 + 0.5 * zuf(i + 7)]); } inst(g, new THREE.SphereGeometry(r * 0.36, 14, 10), M, L); g.position.set(x, y, z); k.dyn.add(g); return g;
}
/** double helix along x from x0 to x1; fa(i), fb(i) = colours of the two strands' units; cb(i) = colours of the pair [a, b] */
export function helix(k, { x0, x1, y, z = 0, r = 0.06, wdh = 0.36, ca = 0x2f6fae, cb = 0x2f6fae, paar = null, dick = 0.012, phase = 0 }) {
  const A = [], B = [], n = Math.max(2, Math.round((x1 - x0) / 0.02)), f = x => x / wdh * 6.2832 + phase; if (x1 - x0 < 0.03) return; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, w = f(x); A.push(V(x, y + r * Math.cos(w), z + r * Math.sin(w))); B.push(V(x, y + r * Math.cos(w + 2.5), z + r * Math.sin(w + 2.5))); } k.tube(A, dick, k.mat(ca)); k.tube(B, dick, k.mat(cb));
  for (let x = Math.ceil(x0 / 0.036) * 0.036; x < x1; x += 0.036) { const w = f(x), a = V(x, y + r * Math.cos(w), z + r * Math.sin(w)), b = V(x, y + r * Math.cos(w + 2.5), z + r * Math.sin(w + 2.5)), m = a.clone().add(b).multiplyScalar(0.5), i = Math.round(x / 0.036), P = paar ? paar(x, i) : [[0xc9b27a, 0x9aa7b0], [0x9aa7b0, 0xc9b27a]][Math.floor(zuf(i) * 2)]; k.rod(a, m, 0.0062, k.mat(P[0])); k.rod(m, b, 0.0062, k.mat(P[1])); }
}
/** sugar ring (hexagon); zwei = double sugar such as lactose */
export function zucker(k, x, y, z, c, zwei = false, s = 1) { const g = new THREE.Group(), M = k.mat(c); (zwei ? [-0.03, 0.03] : [0]).forEach(q => { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.027 * s, 0.027 * s, 0.016 * s, 6), M); o.position.x = q * s; o.castShadow = true; g.add(o); }); if (zwei) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.009 * s, 10, 8), k.mat(0xd2392b)); g.add(o); } g.position.set(x, y, z); g.rotation.x = 0.9; k.dyn.add(g); return g; }
