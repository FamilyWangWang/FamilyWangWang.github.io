/* The small intestine and its surface – lesson Y-B04, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'darm' (zoom steps) | 'finger' (patch of 1 mm² with fingers)
   darm:   stufe 0 smooth tube · 1 folds (×1.6) · 2 villi (×6.5) · 3 microvilli (×13); start 0.24 m² (3 m long, 2.5 cm wide)   seen 'd:<stufe>'
   finger: n fingers (0…25 step 5) of 0.15 mm diameter, height h in mm (0.1…0.8); area = 1 + n·π·0.15·h mm²   seen 'f:<n>:<h>'
   Registers window.Sims.darm3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const FL = [0.24, 0.24 * 1.6, 0.24 * 1.6 * 6.5, 0.24 * 1.6 * 6.5 * 13];
const FT = [0.24, 0.38, 2.5, 32], MAL = [null, 1.6, 6.5, 13];
export const flaeche = (n, h) => 1 + n * Math.PI * 0.15 * h;
const NAME = [L3('glattes Rohr', '光滑的管子', 'smooth tube'), L3('mit Falten', '有皱襞', 'with folds'), L3('mit Zotten', '有绒毛', 'with villi'), L3('mit Mikrovilli', '有微绒毛', 'with microvilli')];
const zuf = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const rosa = (k, o = {}) => k.mat(0xe39a8f, Object.assign({ roughness: 0.55, side: THREE.DoubleSide }, o));
function finger(r, h) { const p = [[r * 1.12, 0], [r, h * 0.15], [r * 0.95, h - r]]; for (let i = 1; i <= 8; i++) p.push([Math.max(0.0004, r * 0.95 * Math.cos(i / 8 * Math.PI / 2)), h - r + r * Math.sin(i / 8 * Math.PI / 2)]); return new THREE.LatheGeometry(p.map(q => new THREE.Vector2(q[0], q[1])), 20); }
function viele(k, geo, mt, P) { const im = new THREE.InstancedMesh(geo, mt, P.length), O = new THREE.Object3D(); P.forEach((p, i) => { O.position.set(p[0], p[1], p[2]); O.rotation.set(p[3] || 0, 0, p[4] || 0); O.scale.set(1, p[5] || 1, 1); O.updateMatrix(); im.setMatrixAt(i, O.matrix); }); im.castShadow = true; im.receiveShadow = true; k.dyn.add(im); }
function rohr(s, k) {
  const pr = [], N = 160; for (let i = 0; i <= N; i++) { const x = -0.6 + 1.2 * i / N, f = s.stufe ? 0.065 * Math.pow(Math.max(0, Math.cos((x + 0.6) / 1.2 * Math.PI * 2 * 9)), 4) : 0; pr.push(new THREE.Vector2(0.27 - f, x)); }
  const o = k.add(new THREE.LatheGeometry(pr, 60, Math.PI * 0.42, Math.PI * 1.16), rosa(k), 0, 0.42, 0); o.rotation.z = Math.PI / 2;
  const a = k.add(new THREE.CylinderGeometry(0.29, 0.29, 1.2, 60, 1, true, Math.PI * 0.42, Math.PI * 1.16), k.mat(0xb5584e, { side: THREE.DoubleSide }), 0, 0.42, 0); a.rotation.z = Math.PI / 2;
  [-0.45, 0.45].forEach(x => k.box(0.05, 0.13, 0.4, 0x59636b, x, 0.065, 0));
  if (!s.hide) k.label(V(0, 0.36, 0.1), T(s.stufe ? L3('Falten, etwa 1 cm hoch', '皱襞，约 1 cm 高', 'folds, about 1 cm high') : L3('Innenseite des Dünndarms', '小肠内壁', 'inside of the small intestine')));
}
function zotten(s, k) {
  k.box(1.24, 0.14, 0.72, rosa(k), 0, 0.17, 0); k.box(1.24, 0.1, 0.72, 0xb5584e, 0, 0.05, 0);
  const P = []; for (let i = 0; i < 11; i++) for (let j = 0; j < 6; j++) { if (i === 5 && j === 5) continue; const n = i * 6 + j; P.push([-0.55 + i * 0.11, 0.23, -0.3 + j * 0.12, (zuf(n) - 0.5) * 0.18, (zuf(n + 99) - 0.5) * 0.18, 0.85 + 0.3 * zuf(n + 50)]); }
  viele(k, finger(0.043, 0.4), rosa(k), P);
  const z = k.add(finger(0.06, 0.46), k.glass(0xf0b9b0, 0.45), 0, 0.23, 0.34); z.renderOrder = 4;
  k.tube([V(-0.03, 0.12, 0.34), V(-0.03, 0.5, 0.34), V(0, 0.65, 0.34), V(0.012, 0.6, 0.34)], 0.008, k.mat(0xc4302b)); k.tube([V(0.03, 0.12, 0.34), V(0.03, 0.5, 0.34), V(0.012, 0.62, 0.34)], 0.008, k.mat(0x2f5fc4)); k.tube([V(0, 0.12, 0.34), V(0, 0.3, 0.34), V(0, 0.5, 0.34)], 0.009, k.mat(0xd8c24a));
  if (!s.hide) { k.label(V(0.02, 0.72, 0.34), T(L3('Zotte mit Blutgefäßen', '绒毛和里面的血管', 'villus with blood vessels'))); k.label(V(-0.45, 0.68, 0), T(L3('etwa 0,5 mm hoch', '约 0.5 mm 高', 'about 0.5 mm high'))); }
}
function saum(s, k) {
  const P = []; for (let i = 0; i < 5; i++) { const x = -0.44 + i * 0.22; const b = k.box(0.21, 0.44, 0.3, k.mat(0xeeb3a8, { transparent: true, opacity: 0.82 }), x, 0.27, 0); b.castShadow = true; const n = k.ball(0.055, k.mat(0x7a4fa3), x, 0.2, 0.12); n.scale.y = 1.35; for (let a = 0; a < 9; a++) for (let c = 0; c < 12; c++) P.push([x - 0.092 + a * 0.023, 0.49, -0.135 + c * 0.0245]); }
  viele(k, finger(0.0075, 0.17), k.mat(0xd9776b), P); k.box(1.16, 0.05, 0.34, 0xb5584e, 0, 0.025, 0);
  if (!s.hide) { k.label(V(0.1, 0.68, 0), T(L3('Mikrovilli, etwa 0,001 mm hoch', '微绒毛，约 0.001 mm 高', 'microvilli, about 0.001 mm high'))); k.label(V(-0.44, 0.2, 0.18), T(L3('Zellkern', '细胞核', 'nucleus'))); }
}
function feld(s, k) {
  const E = 0.8, w = 0.8; k.box(w, 0.06, w, 0x9a4a42, 0, 0.12, 0); k.box(w, 0.012, w, rosa(k), 0, 0.156, 0); k.box(0.95, 0.09, 0.95, 0x59636b, 0, 0.045, 0);
  const P = []; for (let i = 0; i < 25; i++) { const j = (i * 7) % 25; if (i < s.n) P.push([(-0.4 + (j % 5) * 0.2) * E, 0.16, (-0.4 + Math.floor(j / 5) * 0.2) * E]); }
  if (P.length) { const h = s.h * E, g = new THREE.CylinderGeometry(0.075 * E, 0.075 * E, h, 28); g.translate(0, h / 2, 0); viele(k, g, k.mat(0xe88a7d), P); }
  k.label(V(0, 0.13, 0.47), '1 mm');
}
const darm = s => s.teil === 'darm';
const modell = {
  cam: [V(0.62, 1.25, 1.75), V(0, 0.36, 0)], schem: L3('Oberfläche', '表面积', 'Surface area'),
  init: { teil: 'darm', stufe: 0, n: 0, h: 0.3 },
  ctl: {
    stufe: { t: 'seg', many: true, label: L3('Genauer hinsehen', '看得更细', 'Look closer'), opts: NAME.map((n, i) => [i, n]), vis: darm },
    n: { t: 'sl', min: 0, max: 25, step: 5, label: L3('Anzahl der Finger', '小手指的个数', 'Number of fingers'), vis: s => !darm(s) },
    h: { t: 'sl', min: 0.1, max: 0.8, step: 0.1, fmt: v => nz(v) + ' mm', label: L3('Höhe der Finger', '小手指的高度', 'Height of the fingers'), vis: s => !darm(s) }
  },
  see: s => (s.hide ? [] : [darm(s) ? 'd:' + s.stufe : `f:${s.n}:${s.h}`]),
  ro: s => (darm(s) ? T(NAME[s.stufe]) + ': ' + (s.stufe ? fill(L3('Fläche mal {m} → rund {f} m²', '面积乘以 {m} → 约 {f} m²', 'area times {m} → about {f} m²'), { m: nz(MAL[s.stufe]), f: nz(FT[s.stufe]) }) : fill(L3('rund {f} m²', '约 {f} m²', 'about {f} m²'), { f: nz(FT[0]) }))
    : fill(L3('1 mm² Boden + {n} Finger mit je {s} mm² Seitenwand = {f} mm²', '底面 1 mm² + {n} 个小手指，每个侧面 {s} mm² = {f} mm²', '1 mm² floor + {n} fingers with {s} mm² of side wall each = {f} mm²'), { n: s.n, s: nz(Math.PI * 0.15 * s.h, 2), f: nz(flaeche(s.n, s.h), 1) })),
  draw(s, g) {
    if (darm(s)) {
      g.line(118, 12, 118, 168, 'stroke:var(--text);stroke-width:1');
      FL.forEach((f, i) => { const y = 32 + i * 38, z = !s.hide && s.seen.includes('d:' + i); g.tx(110, y + 4, T(NAME[i]), 9.5, 'end', i === s.stufe ? 'var(--text)' : 'var(--muted)', 700); if (!z) { g.tx(126, y + 4, '?', 11, 'start'); return; } g.rect(118, y - 9, Math.max(1.5, f / 32.5 * 165), 18, 'fill:' + (i === s.stufe ? COL.red : '#c98f86')); g.tx(118 + Math.max(1.5, f / 32.5 * 165) + 6, y + 4, nz(FT[i]) + ' m²', 10, 'start', 'var(--text)', 700); });
      return;
    }
    const A = g.axes({ x0: 0, x1: 0.8, y0: 0, y1: 11, xs: [0.2, 0.4, 0.6, 0.8], ys: [0, 2, 4, 6, 8, 10], xl: '', yl: 'mm²' });
    g.tx(326, 158, T(L3('Höhe der Finger in mm', '小手指的高度（mm）', 'height of the fingers in mm')), 8.5, 'end'); g.tx(180, 20, T(L3('Fläche von 1 mm² Boden mit Fingern', '1 mm² 底面加上小手指的面积', 'area of 1 mm² of floor with fingers')), 9.5, 'middle', 'var(--text)', 700);
    if (s.hide) return; A.fn(() => 6.5, COL.gold, 1.4, 0, 0.8, '4 3'); g.tx(40, A.Y(6.5) - 4, '6,5'.replace(',', nz(6.5)[1]), 9, 'start', COL.gold, 700); A.fn(h => flaeche(s.n, h), COL.red, 2); A.dot(s.h, flaeche(s.n, s.h), COL.red, 5);
  },
  build(s, k) { if (!darm(s)) feld(s, k); else if (s.stufe < 2) rohr(s, k); else if (s.stufe === 2) zotten(s, k); else saum(s, k); return null; }
};
window.Sims = window.Sims || {};
window.Sims.darm3d = makeSim({ modell });
