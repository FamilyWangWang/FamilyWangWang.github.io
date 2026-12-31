/* The longship – lesson HT-B11, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'spalten' (n 0…5 rounds of splitting) | 'gang' (d 60…120 cm diameter of the trunk) | 'fahrt' (art 'segel' | 'riemen', b 0…180° angle between course and wind)
   seen 'n:<n>' · 'd:<d>' · 'k:<art>:<b>'. numbers from geschichte/shared/zahlen.js. Registers window.Sims.langschiff3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch, gruppe } from '../../shared/figuren.js';
const w = x => s => s.teil === x, PI = Math.PI, EICHE = 0xb98a55, RINDE = 0x5b4028, SPLINT = 0xe2c897;
const ART = { segel: L3('Segel', '帆', 'sail'), riemen: L3('60 Riemen', '60 支桨', '60 oars') };
const woher = b => (b < 45 ? L3('von vorn', '迎面', 'from ahead') : b < 75 ? L3('schräg von vorn', '斜前方', 'from ahead at an angle') : b < 110 ? L3('von der Seite', '侧面', 'from the side') : b < 160 ? L3('schräg von hinten', '斜后方', 'from behind at an angle') : L3('von hinten', '正后方', 'from behind'));
/** hull surface: u −1…1 from stern to bow, q 0…1 from keel to gunwale */
const rumpf = (u, q, y = 1) => { const a = Math.abs(u), kiel = -0.05 + 0.34 * a ** 6, bord = 0.13 + 0.42 * a ** 5; return V(u * 1.05, kiel + (bord - kiel) * q ** 1.25, y * 0.17 * (1 - a ** 2.6) * q ** 0.5); };
function schiff(k, s) {
  const o = [], N = 8; for (const e of [-1, 1]) for (let i = 0; i < N; i++) { const p = [], ix = [], M = 44; for (let j = 0; j <= M; j++) { const u = -1 + 2 * j / M, A = rumpf(u, i / N, e), B = rumpf(u, Math.min(1, (i + 1.12) / N), e); B.z += e * 0.006 * (1 - Math.abs(u) ** 4); p.push(A.x, A.y, A.z, B.x, B.y, B.z); if (j) { const c = 2 * j; ix.push(c - 2, c - 1, c, c, c - 1, c + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); o.push(k.add(g, new THREE.MeshStandardMaterial({ color: i % 2 ? 0x7a5230 : 0x8f6239, roughness: 0.7, side: THREE.DoubleSide }), 0, 0, 0)); }
  o.push(k.tube([-1, -0.97, -0.9, -0.8].map(u => rumpf(u, 1, 0)), 0.014, 0x4b321c), k.tube([1, 0.97, 0.9, 0.8].map(u => rumpf(u, 1, 0)), 0.014, 0x4b321c)); o.push(k.box(1.3, 0.008, 0.24, 0xa57c4c, 0, 0.06, 0));
  if (s.art === 'segel') { o.push(k.rod(V(0, 0.02, 0), V(0, 0.92, 0), 0.014, 0x5b4028)); const b = s.b, dreh = s.hide || b >= 170 ? 0 : (180 - b) / 120 * 55 * Z.RAD, S = []; const zu = !s.hide && Z.langKn('segel', b) === 0; for (let i = 0; i < 8; i++) { const ge = new THREE.BoxGeometry(0.006, zu ? 0.05 : 0.5, 0.078); const m = k.add(ge, i % 2 ? 0xb83a2c : 0xf0e6d2, zu ? 0.03 : 0.02 + 0.05 * (1 - ((i - 3.5) / 4) ** 2), zu ? 0.84 : 0.6, (i - 3.5) * 0.079); S.push(m); } S.push(k.rod(V(0.02, 0.87, -0.34), V(0.02, 0.87, 0.34), 0.01, 0x5b4028)); const g = gruppe(k, S); g.rotation.y = -dreh; o.push(g); }
  else for (const e of [-1, 1]) for (let i = 0; i < 30; i++) { const u = -0.72 + i * 0.05, a = rumpf(u, 0.86, e); o.push(k.rod(V(a.x, a.y, a.z * 0.9), V(a.x - 0.05, -0.035, a.z + e * 0.3), 0.005, 0xd9b27c)); }
  return gruppe(k, o);
}
const modell = {
  cam: [V(0.75, 1.35, 2.95), V(0, 0.33, 0)], schem: s => ({ spalten: L3('Der Stamm von vorn', '树干的截面', 'The trunk from the front'), gang: L3('Plankengänge an einer Seite', '一侧船板的行数', 'Rows of planks on one side'), fahrt: L3('Kurs und Wind', '航向与风', 'Course and wind') })[s.teil],
  init: { teil: 'spalten', n: 0, d: 60, art: 'segel', b: 180 },
  ctl: {
    n: { t: 'sl', min: 0, max: 5, step: 1, fmt: v => String(v), label: L3('So oft halbiert', '对半劈开的次数', 'Times split in half'), vis: w('spalten') },
    d: { t: 'sl', min: 60, max: 120, step: 10, fmt: v => v + ' cm', label: L3('Durchmesser des Stamms', '树干直径', 'Diameter of the trunk'), vis: w('gang') },
    art: { t: 'seg', label: L3('Antrieb', '动力', 'Drive'), opts: Object.entries(ART), vis: w('fahrt') }, b: { t: 'sl', min: 0, max: 180, step: 15, fmt: v => v + '°', label: L3('Wind gegen den Kurs (0° = von vorn)', '风向与航向的夹角（0° = 迎面）', 'Wind against the course (0° = from ahead)'), vis: w('fahrt') }
  },
  see: s => (s.hide ? [] : [s.teil === 'spalten' ? 'n:' + s.n : s.teil === 'gang' ? 'd:' + s.d : `k:${s.art}:${s.b}`]),
  ro(s) {
    if (s.teil === 'spalten') return s.n ? fill(L3('{n}-mal halbiert: {t} Teile, jedes ein Keil von {w}°.', '对半劈 {n} 次：{t} 块，每块是 {w}° 的楔形。', 'Split in half {n} times: {t} pieces, each a wedge of {w}°.'), { n: s.n, t: 2 ** s.n, w: nz(360 / 2 ** s.n, 2) }) : T(L3('Ein ganzer Stamm.', '一整根树干。', 'A whole trunk.'));
    if (s.teil === 'gang') return fill(L3('Nutzbare Plankenbreite: {w} cm. Nötig: {g} Gänge pro Seite (Modell).', '可用板宽：{w} cm。每侧需要 {g} 行船板（模型）。', 'Usable width of a plank: {w} cm. Needed: {g} rows per side (model).'), { w: Z.plankenBreite(s.d), g: Z.plankenGaenge(s.d) });
    const v = Z.langKn(s.art, s.b); return fill(L3('Wind {w}. ', '风从{w}吹来。', 'Wind {w}. '), { w: T(woher(s.b)) }) + (v ? fill(L3('Etwa {v} Knoten, das sind {k} km/h (Modell).', '约 {v} 节，即 {k} km/h（模型）。', 'About {v} knots, that is {k} km/h (model).'), { v: nz(v, 1), k: nz(v * 1.852, 0) }) : T(L3('So hoch am Wind trägt das Segel nicht. Das Schiff kommt nicht voran.', '这么逆风，帆使不上力，船无法前进。', 'So close to the wind the sail does not work. The ship makes no headway.')));
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'spalten') { const N = 2 ** s.n, r = 74, c = [110, 90]; g.s.el('circle', { cx: c[0], cy: c[1], r, style: 'fill:#b98a55;stroke:#5b4028;stroke-width:5' }); [22, 42, 60].forEach(q => g.s.el('circle', { cx: c[0], cy: c[1], r: q, style: 'fill:none;stroke:#8a6238;stroke-width:1' })); if (s.n) for (let i = 0; i < N; i++) { const a = i / N * 2 * PI; g.line(c[0], c[1], c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), 'stroke:#2a2018;stroke-width:2'); } g.tx(262, 88, String(N), 34, 'middle', COL.red, 700); g.tx(262, 112, T(N === 1 ? L3('Stamm', '根树干', 'trunk') : L3('Teile', '块', 'pieces')), 13, 'middle', 'var(--text)', 700); return; }
    if (s.teil === 'gang') { const n = Z.plankenGaenge(s.d), h = 140 / n; for (let i = 0; i < n; i++) g.rect(70 + (i % 2) * 5, 18 + i * h, 24, h + 2, `fill:${i % 2 ? '#8f6239' : '#b98a55'};stroke:#2a2018;stroke-width:.8`); g.tx(225, 74, String(n), 36, 'middle', n <= 16 ? COL.green : COL.red, 700); g.tx(225, 98, T(L3('Gänge pro Seite', '行（每侧）', 'rows per side')), 13, 'middle', 'var(--text)', 700); g.tx(225, 126, T(L3('Ziel: höchstens 16', '目标：最多 16', 'goal: at most 16')), 12, 'middle', 'var(--muted)', 700); return; }
    const a = g.axes({ x0: 0, x1: 185, y0: 0, y1: 10, xs: [0, 45, 90, 135, 180], ys: [0, 2, 4, 6, 8], xl: '°', yl: 'kn' }); a.fn(b => (b < 60 ? 0 : Z.langKn('segel', b)), COL.red, 2.6, 0, 180); a.fn(b => Z.langKn('riemen', b), COL.blue, 2.6, 0, 180); a.txt(100, 9.2, T(ART.segel), COL.red, 12, 'end', 0, 0); a.txt(8, 4.2, T(ART.riemen), COL.blue, 12, 'start', 0, 0); a.dot(s.b, Z.langKn(s.art, s.b), s.art === 'segel' ? COL.red : COL.blue, 6);
  },
  build(s, k) {
    if (s.teil === 'spalten') {
      k.box(2.5, 0.04, 1.6, 0x93a468, 0, -0.02, 0); const N = 2 ** (s.hide ? 1 : s.n), R = 0.36, L = 1.5, aus = N === 1 ? 0 : 0.05 + 0.012 * N ** 0.6, c = V(0, R + aus + 0.05, 0); for (let i = 0; i < N; i++) { const a0 = i / N * 2 * PI, a1 = (i + 1) / N * 2 * PI, am = (a0 + a1) / 2, sh = (r0, r1) => { const q = new THREE.Shape(); if (N === 1) { q.absarc(0, 0, r1, 0, 2 * PI, false); return q; } q.moveTo(r0 * Math.cos(a0), r0 * Math.sin(a0)); q.absarc(0, 0, r1, a0, a1, false); if (r0) q.absarc(0, 0, r0, a1, a0, true); else q.lineTo(0, 0); q.closePath(); return q; }; const G = gruppe(k, [[0, R * 0.8, i === 0 && N >= 8 ? 0xd98a3a : EICHE, 0], [R * 0.8, R * 0.95, SPLINT, 0.001], [R * 0.95, R, RINDE, 0.002]].filter(x => N > 1 || true).map(([r0, r1, m, e]) => { if (N === 1) { const y = k.cyl(r1, L - e * 6 - (r1 < R ? -0.01 * (1 - r1 / R) - 0.004 : 0), m, 0, 0, 0, 48); y.rotation.x = PI / 2; return y; } return k.add(new THREE.ExtrudeGeometry(sh(r0, r1), { depth: L - e * 2, bevelEnabled: false, curveSegments: 16 }), m, 0, 0, -L / 2 + e); })); G.position.set(c.x + (N === 1 ? 0 : aus * Math.cos(am)), c.y + (N === 1 ? 0 : aus * Math.sin(am)), 0); }
      mensch(k, 0.85, 0, 0.35, 0.44, 0x4a6e52); if (s.hide) k.label(V(0, 1.0, 0), '?'); return;
    }
    if (s.teil === 'gang') {
      k.box(2.5, 0.04, 1.4, 0xb9b2a4, 0, -0.02, 0); const n = Z.plankenGaenge(s.d), f = q => V(0.72 * Math.sin(q * PI / 2) ** 0.8, 0.1 + 0.72 * (1 - Math.cos(q * PI / 2)) ** 0.9, 0), P = Array.from({ length: n + 1 }, (_, i) => f(i / n)); for (const e of [-1, 1]) for (let i = 0; i < n; i++) { const A = P[i], B = P[i + 1], dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy), o = k.box(l * 1.14, 0.022, 0.9, i % 2 ? 0x8f6239 : EICHE, e * ((A.x + B.x) / 2 + 0.012 * (i % 2)), (A.y + B.y) / 2 - 0.012 * (i % 2), 0); o.rotation.z = e * Math.atan2(dy, dx); if (i) for (let j = 0; j < 6; j++) { const b = k.ball(0.011, 0x30343a, e * (A.x + 0.02), A.y - 0.012, -0.38 + j * 0.152); b.castShadow = false; } }
      k.box(0.07, 0.13, 0.96, RINDE, 0, 0.07, 0); if (!s.hide) k.label(V(0, 1.0, 0), fill(L3('{g} Gänge pro Seite', '每侧 {g} 行', '{g} rows per side'), { g: n })); k.label(V(0.05, 0.02, 0.62), T(L3('Kiel', '龙骨', 'keel'))); return;
    }
    const W = k.cyl(1.35, 0.03, k.glass(0x3f7fa8, 0.75), 0, -0.03, 0, 64); W.castShadow = false; k.cyl(1.35, 0.02, 0x2c5f80, 0, -0.06, 0, 64); schiff(k, s); const a = s.b * Z.RAD, r = V(Math.cos(a), 0, -Math.sin(a)); if (true) { [-0.18, 0, 0.18].forEach(q => { const o = V(-r.z * q, 0.42, r.x * q); k.arrow(o.clone().addScaledVector(r, 1.3), o.clone().addScaledVector(r, 0.95), 0.013, 0x2f6fae); }); k.label(V(r.x * 1.2, 0.56, r.z * 1.2), T(L3('Wind', '风', 'wind'))); } k.arrow(V(0.62, 0.02, 0.62), V(1.0, 0.02, 0.62), 0.014, 0xc44832); k.label(V(0.8, 0.03, 0.64), T(L3('Kurs', '航向', 'course')));
  }
};
window.Sims = window.Sims || {};
window.Sims.langschiff3d = makeSim({ modell });
