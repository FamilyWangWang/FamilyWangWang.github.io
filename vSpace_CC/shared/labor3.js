/* Glassware and bench helpers for the competition experiments (ES module). k = kit3d helper object, sizes in scene units (1 ≈ 10–40 cm).
   tisch, becher, rohr, buerette, staender, tropfen, etikett – every function only adds meshes to k. */
import { THREE, V } from '../mathe/idee/sims/kit3d.js';
export const GLAS = 0xcfe6ee;
export const tisch = (k, b = 2, t = 0.95, c = 0xc79a63) => k.box(b, 0.03, t, c, 0, -0.011, 0);
/** open beaker with liquid: r radius, h height, f filling 0…1, c colour, o opacity of the liquid */
export function becher(k, x, y, z, r, h, f, c, o = 0.75) {
  k.cyl(r, 0.012, k.glass(GLAS, 0.5), x, y + 0.006, z, 36);
  if (f > 0) { const m = k.glass(c, o); m.side = THREE.FrontSide; k.cyl(r - 0.008, h * f, m, x, y + 0.012 + h * f / 2, z, 36).renderOrder = 1; }
  const w = k.add(new THREE.CylinderGeometry(r, r, h, 36, 1, true), k.glass(GLAS, 0.28), x, y + h / 2, z); w.renderOrder = 3; return w;
}
/** test tube standing upright */
export function rohr(k, x, y, z, r, h, f, c, o = 0.85) {
  if (f > 0) { const m = k.glass(c, o); m.side = THREE.FrontSide; const b = k.ball(r - 0.006, m, x, y + r, z); b.renderOrder = 1; k.cyl(r - 0.006, h * f, m, x, y + r + h * f / 2, z, 24).renderOrder = 1; }
  const g = k.glass(GLAS, 0.28), p = []; for (let i = 0; i <= 8; i++) p.push(new THREE.Vector2(Math.sin(i / 8 * Math.PI / 2) * r + 1e-4, r - Math.cos(i / 8 * Math.PI / 2) * r)); p.push(new THREE.Vector2(r, h));
  const w = k.add(new THREE.LatheGeometry(p, 24), g, x, y, z); w.renderOrder = 3; return w;
}
/** conical flask */
export function kolben(k, x, y, z, r, h, f, c, o = 0.8) {
  const R = q => (q < 0.7 ? r * (1 - 0.7 * q / 0.7) : r * 0.3), lathe = (a, e, d, m) => { const p = [new THREE.Vector2(1e-4, a * h)]; for (let i = 0; i <= 14; i++) { const q = a + (e - a) * i / 14; p.push(new THREE.Vector2(Math.max(1e-4, R(q) - d), q * h)); } return k.add(new THREE.LatheGeometry(p, 32), m, x, y, z); };
  if (f > 0) { const m = k.glass(c, o); lathe(0.01, f, 0.006, m).renderOrder = 1; k.cyl(Math.max(0.01, R(f) - 0.007), 0.004, m, x, y + f * h, z, 32).renderOrder = 1; }
  const w = lathe(0, 1, 0, k.glass(GLAS, 0.28)); w.renderOrder = 3; return w;
}
/** stand with clamp, burette above (x, z); f = filling 0…1 */
export function buerette(k, x, y, z, f, c = 0xe8f1f4) {
  k.box(0.34, 0.025, 0.24, 0x59626a, x + 0.16, 0.012, z - 0.08); k.rod(V(x + 0.24, 0, z - 0.12), V(x + 0.24, y + 0.62, z - 0.12), 0.012, 0x8a9299);
  [0.12, 0.42].forEach(h => k.rod(V(x + 0.24, y + h, z - 0.12), V(x + 0.02, y + h, z), 0.008, 0x59626a));
  const H = 0.55, m = k.glass(c, 0.8); m.side = THREE.FrontSide; k.cyl(0.02, H * f, m, x, y + H * f / 2, z).renderOrder = 1;
  k.add(new THREE.CylinderGeometry(0.026, 0.026, H, 24, 1, true), k.glass(GLAS, 0.3), x, y + H / 2, z).renderOrder = 3;
  for (let i = 0; i <= 10; i++) k.box(i % 5 ? 0.012 : 0.022, 0.002, 0.002, 0x33414a, x - 0.004, y + 0.03 + i * 0.05, z + 0.027);
  k.rod(V(x, y, z), V(x, y - 0.09, z), 0.007, 0xb9c6cc); k.rod(V(x - 0.03, y - 0.03, z), V(x + 0.03, y - 0.03, z), 0.011, 0x2f6fae);
}
/** rack for test tubes at the given x positions */
export function gestell(k, xs, z = 0, h = 0.16) {
  const a = Math.min(...xs) - 0.12, e = Math.max(...xs) + 0.12, w = e - a, m = (a + e) / 2;
  k.box(w, 0.025, 0.2, 0xa87b48, m, 0.013, z); [-0.075, 0.075].forEach(d => k.box(w, 0.025, 0.03, 0xa87b48, m, h, z + d)); [a, e].forEach(x => k.box(0.025, h, 0.2, 0xa87b48, x, h / 2, z));
}
/** mixes two hex colours, q = 0…1 */
export const misch = (a, b, q) => { const f = s => Math.round(((a >> s) & 255) * (1 - q) + ((b >> s) & 255) * q) << s; return f(16) | f(8) | f(0); };
