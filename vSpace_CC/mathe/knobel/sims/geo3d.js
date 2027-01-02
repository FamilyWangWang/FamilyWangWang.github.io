/* Plane geometry for the competition lessons (ES module, no sim of its own): the same figure on a board in 3D and in the 340 × 180 diagram.
   brett(k, { q, x, y, w, d }) → scene helpers, q = scene units per length, (x, y) = point of the figure in the middle of the board
   blatt(g, { q, x, y }) → the same names for the diagram. Points are [x, y] with y upwards (away from the viewer).
   stab(a, b, color, r) rod · punkt(p, color) pin · name(p, text) label · platte(points, color) filled polygon · kreis(c, r, color) circle · bogen(c, r, from, to, color) arc in degrees */
import { V, COL, THREE } from '../../idee/sims/kit3d.js';
export const plus = (a, b, f = 1) => [a[0] + f * b[0], a[1] + f * b[1]], minus = (a, b) => [a[0] - b[0], a[1] - b[1]], weit = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const mitte = (a, b, f = 0.5) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], polar = (c, r, w) => [c[0] + r * Math.cos(w * Math.PI / 180), c[1] + r * Math.sin(w * Math.PI / 180)];
/** angle at s between the directions to a and b, degrees */
export const winkel = (a, s, b) => { const u = minus(a, s), v = minus(b, s); return Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)))) * 180 / Math.PI; };
/** turn p about c by w degrees */
export const dreh = (p, c, w) => { const s = Math.sin(w * Math.PI / 180), o = Math.cos(w * Math.PI / 180), d = minus(p, c); return [c[0] + d[0] * o - d[1] * s, c[1] + d[0] * s + d[1] * o]; };
/** foot of the perpendicular from p to the line a b */
export const fuss = (p, a, b) => { const d = minus(b, a), t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]); return plus(a, d, t); };
/** intersection of the lines a b and c d */
export const schnitt = (a, b, c, d) => { const u = minus(b, a), v = minus(d, c), n = u[0] * v[1] - u[1] * v[0], t = ((c[0] - a[0]) * v[1] - (c[1] - a[1]) * v[0]) / n; return plus(a, u, t); };
/** triangle with base from [0, 0] to [c, 0], a opposite the left corner: third corner */
export const spitze = (a, b, c) => { const x = (b * b + c * c - a * a) / (2 * c); return [x, Math.sqrt(Math.max(0, b * b - x * x))]; };
export function brett(k, { q = 0.1, x = 0, y = 0, w = 2.5, d = 1.5 } = {}) {
  if (w) k.box(w, 0.05, d, 0xd9cfbd, 0, -0.025, 0);
  const P = (p, h = 0.03) => V((p[0] - x) * q, h, -(p[1] - y) * q);
  return {
    P, q,
    stab: (a, b, m, r = 0.011, h = 0.03) => k.rod(P(a, h), P(b, h), r, m),
    punkt: (p, m = 0x333333, r = 0.024, h = 0.03) => k.ball(r, m, P(p).x, h, P(p).z),
    name: (p, t, h = 0.06) => k.label(P(p, h), t),
    platte(pts, m, op = 0.5, h = 0.006) { const s = new THREE.Shape(pts.map(p => new THREE.Vector2((p[0] - x) * q, (p[1] - y) * q))), o = k.add(new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false }), op < 1 ? k.glass(m, op) : m, 0, h, 0); o.rotation.x = -Math.PI / 2; return o; },
    kreis(c, r, m, dick = 0.009, h = 0.03) { const o = k.add(new THREE.TorusGeometry(r * q, dick, 10, 72), m, P(c).x, h, P(c).z); o.rotation.x = Math.PI / 2; return o; },
    scheibe(c, r, m, op = 0.4, h = 0.01) { return k.cyl(r * q, 0.012, op < 1 ? k.glass(m, op) : m, P(c).x, h, P(c).z, 64); },
    bogen(c, r, a, b, m, dick = 0.008, h = 0.035) { const pts = []; for (let i = 0; i <= 20; i++) pts.push(P(polar(c, r, a + (b - a) * i / 20), h)); return k.tube(pts, dick, m); }
  };
}
export function blatt(g, { q = 10, x = 0, y = 0, mx = 170, my = 90 } = {}) {
  const P = p => [mx + (p[0] - x) * q, my - (p[1] - y) * q];
  return {
    P, q,
    stab: (a, b, c = 'var(--text)', w = 1.6, dash = '') => g.line(...P(a), ...P(b), `stroke:${c};stroke-width:${w}` + (dash ? ';stroke-dasharray:' + dash : '')),
    punkt: (p, c = 'var(--text)', r = 2.6) => g.dot(...P(p), c, r),
    name: (p, t, dx = 0, dy = -6, c = 'var(--text)', size = 9.5) => g.tx(P(p)[0] + dx, P(p)[1] + dy, t, size, 'middle', c, 700),
    platte: (pts, c, op = 0.3) => g.poly(pts.map(P), `fill:${c};fill-opacity:${op}`),
    kreis: (c, r, col = COL.blue, w = 1.5, dash = '') => g.s.el('circle', { cx: P(c)[0], cy: P(c)[1], r: r * q, style: `fill:none;stroke:${col};stroke-width:${w}` + (dash ? ';stroke-dasharray:' + dash : '') }),
    bogen(c, r, a, b, col = COL.green, w = 1.5) { const pts = []; for (let i = 0; i <= 20; i++) pts.push(P(polar(c, r, a + (b - a) * i / 20))); g.path(pts, `stroke:${col};stroke-width:${w}`); }
  };
}
