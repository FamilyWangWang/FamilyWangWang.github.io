/* Small people and building parts for the history models (ES module, used with the kit of mathe/idee/sims/kit3d.js). */
import { THREE, V } from '../../mathe/idee/sims/kit3d.js';
/** standing person, s = height in scene units */
export function mensch(k, x, y, z, s = 0.08, c = 0x3f5f8f) { k.cyl(s * 0.17, s * 0.72, c, x, y + s * 0.36, z, 12); return k.ball(s * 0.14, 0xd9a987, x, y + s * 0.86, z); }
/** half-round arch (opening of radius r, thickness d, depth t) standing on y, in the x-y plane */
export function bogen(k, x, y, z, r, d, t, m) { const sh = new THREE.Shape(); sh.absarc(0, 0, r + d, 0, Math.PI, false); sh.absarc(0, 0, r, Math.PI, 0, true); sh.closePath(); const o = k.add(new THREE.ExtrudeGeometry(sh, { depth: t, bevelEnabled: false, curveSegments: 20 }), m, x, y, z - t / 2); return o; }
/** wall with battlements along x */
export function mauer(k, x0, x1, h, z0, z1, m) { k.box(x1 - x0, h, z1 - z0, m, (x0 + x1) / 2, h / 2, (z0 + z1) / 2); const n = Math.max(1, Math.round((x1 - x0) / 0.11)), w = (x1 - x0) / n; for (let i = 0; i < n; i++) k.box(w * 0.55, 0.045, 0.028, m, x0 + (i + 0.5) * w, h + 0.022, z1 - 0.014); }
/** frustum of a square pyramid: half sides a (bottom), b (top) */
export function stumpf(k, a, b, h, m, x = 0, y = 0, z = 0) { const g = new THREE.CylinderGeometry(b * Math.SQRT2, a * Math.SQRT2, h, 4, 1); const o = k.add(g, m, x, y + h / 2, z); o.rotation.y = Math.PI / 4; if (o.material.flatShading !== undefined) { o.material.flatShading = true; o.material.needsUpdate = true; } return o; }
/** wedge rising along +x from x0 (height 0) to x1 (height h) */
export function keil(k, x0, x1, h, z0, z1, m) { const sh = new THREE.Shape(); sh.moveTo(x0, 0); sh.lineTo(x1, 0); sh.lineTo(x1, h); sh.closePath(); return k.add(new THREE.ExtrudeGeometry(sh, { depth: z1 - z0, bevelEnabled: false }), m, 0, 0, z0); }
export { V, THREE };
/** group the given meshes so that they can be turned and moved together */
export function gruppe(k, ...o) { const G = new THREE.Group(); o.flat().forEach(x => x && G.add(x)); k.dyn.add(G); return G; }
/** spoked wheel in the x-y plane around the origin, axis along z */
export function speichenrad(k, r, b, m, n = 8, nabe = 0.12) { const o = [], ring = k.add(new THREE.TorusGeometry(r - b * 0.35, b * 0.42, 10, 48), m, 0, 0, 0); o.push(ring); for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI; o.push(k.rod(V(0, 0, 0), V((r - b * 0.4) * Math.cos(a), (r - b * 0.4) * Math.sin(a), 0), b * 0.2, m)); } const h = k.cyl(r * nabe, b * 1.5, m, 0, 0, 0, 16); h.rotation.x = Math.PI / 2; o.push(h); return gruppe(k, o); }
/** gear wheel in the x-y plane around the origin with n pointed teeth, middle radius r, thickness b */
export function zahnrad(k, n, r, b, m) { const sh = new THREE.Shape(), h = Math.min(r * 0.12, Math.PI * r / n * 0.9); for (let i = 0; i < 2 * n; i++) { const a = i / n * Math.PI, q = r + (i % 2 ? -h : h); sh[i ? 'lineTo' : 'moveTo'](q * Math.cos(a), q * Math.sin(a)); } sh.closePath(); const o = [k.add(new THREE.ExtrudeGeometry(sh, { depth: b, bevelEnabled: false }), m, 0, 0, -b / 2)]; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; const l = k.cyl(r * 0.17, b * 1.06, 0x3a3326, r * 0.52 * Math.cos(a), r * 0.52 * Math.sin(a), 0, 16); l.rotation.x = Math.PI / 2; l.castShadow = false; o.push(l); } const s = k.box(r * 0.16, r * 0.05, b * 1.2, 0xc44832, r * 0.84, 0, 0); s.castShadow = false; o.push(s); return gruppe(k, o); }
