/* Binary numbers – lesson IN-B01, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'lampen' (five lamps worth 16, 8, 4, 2, 1) | 'muster' (how many patterns n lamps can show)
   lampen: b16, b8, b4, b2, b1 on / off; number 0…31      seen 'z:<number>'
   muster: bits 1…8; 2^bits patterns, one tile for each, dark = 0 and bright = 1 for the leftmost bit      seen 'm:<bits>'
   Registers window.Sims.bin3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, WERT = [16, 8, 4, 2, 1], FARBE = [0xc44832, 0xd98a2b, 0xb8a020, 0x2e8a6e, 0x2f6fae];
export const zahl = s => WERT.reduce((a, v) => a + (s['b' + v] ? v : 0), 0);
const tog = v => ({ t: 'tog', label: L3('Lampe ' + v, '灯 ' + v, 'lamp ' + v), vis: w('lampen') });
const modell = {
  cam: [V(0.25, 0.95, 1.95), V(0, 0.28, 0)], schem: L3('Stellenwerte', '数位', 'Place values'),
  init: { teil: 'lampen', b16: false, b8: false, b4: false, b2: false, b1: false, bits: 1 },
  ctl: { b16: tog(16), b8: tog(8), b4: tog(4), b2: tog(2), b1: tog(1), bits: { t: 'sl', min: 1, max: 8, step: 1, fmt: v => v + ' Bit', label: L3('Zahl der Lampen', '灯的数量', 'Number of lamps'), vis: w('muster') } },
  see: s => (s.hide ? [] : s.teil === 'lampen' ? ['z:' + zahl(s)] : ['m:' + s.bits]),
  ro: s => { if (s.teil === 'muster') return fill(L3('{b} Lampen: {n} verschiedene Muster', '{b} 盏灯：{n} 种不同的图案', '{b} lamps: {n} different patterns'), { b: s.bits, n: 2 ** s.bits }); const a = WERT.filter(v => s['b' + v]); return WERT.map(v => (s['b' + v] ? 1 : 0)).join(' ') + ' = ' + (a.length > 1 ? a.join(' + ') + ' = ' : '') + zahl(s); },
  draw(s, g) {
    if (s.teil === 'lampen') { g.tx(170, 18, T(L3('Welche Stellen zählen mit?', '哪些数位算进去？', 'Which places count?')), 9.5, 'middle', 'var(--text)', 700); WERT.forEach((v, i) => { const x = 28 + i * 58, an = s['b' + v]; g.rect(x, 34, 50, 34, `rx:5;fill:${an ? '#' + FARBE[i].toString(16).padStart(6, '0') : 'none'};stroke:var(--line)`); g.tx(x + 25, 57, v, 15, 'middle', an ? '#fff' : 'var(--muted)', 700); g.tx(x + 25, 94, an ? '1' : '0', 20, 'middle', 'var(--text)', 700); }); if (!s.hide) g.tx(170, 146, '= ' + zahl(s), 24, 'middle', COL.gold, 700); return; }
    g.tx(170, 16, T(L3('Muster: jede Lampe verdoppelt', '图案数：每加一盏灯就翻倍', 'Patterns: each lamp doubles')), 9.5, 'middle', 'var(--text)', 700); for (let b = 1; b <= 8; b++) { const da = !s.hide && s.seen.includes('m:' + b), x = 24 + (b - 1) * 37, h = 2 ** b * 100 / 256; if (da) { g.rect(x, 146 - h, 28, h, `fill:${b === s.bits ? COL.gold : COL.blue}`); g.tx(x + 14, 141 - h, 2 ** b, 9.5, 'middle', 'var(--text)', 700); } else g.tx(x + 14, 140, '?', 11, 'middle', COL.red, 700); g.tx(x + 14, 161, b, 9.5, 'middle', b === s.bits ? COL.red : 'var(--text)', 600); } g.tx(334, 175, 'Bit', 8, 'end');
  },
  build(s, k) {
    if (s.teil === 'lampen') {
      k.box(1.62, 0.05, 0.62, 0x6d4f35, 0, 0.025, 0.02); WERT.forEach((v, i) => { const x = -0.62 + i * 0.31, an = s['b' + v], c = FARBE[i]; k.cyl(0.035, 0.05, 0x33373b, x, 0.075, 0.22); const l = k.ball(0.055, k.mat(an ? 0xffe27a : 0x6f777d, an ? { emissive: 0xffb400, emissiveIntensity: 1.1 } : {}), x, 0.145, 0.22); l.castShadow = !an;
        const m = an ? k.mat(c) : k.glass(0x9aa3a8, 0.18), a = 0.062, [nx, ny, nz] = { 16: [2, 4, 2], 8: [2, 2, 2], 4: [2, 2, 1], 2: [1, 2, 1], 1: [1, 1, 1] }[v]; for (let p = 0; p < nx; p++) for (let q = 0; q < ny; q++) for (let r = 0; r < nz; r++) k.box(a - 0.005, a - 0.005, a - 0.005, m, x + (p - (nx - 1) / 2) * a, 0.05 + a * (q + 0.5), -0.12 + (r - (nz - 1) / 2) * a); k.label(V(x, 0.05 + a * ny + 0.01, -0.12), String(v)); }); return null;
    }
    const b = s.hide ? 0 : s.bits, N = 2 ** b, cx = 2 ** Math.ceil(b / 2), cz = N / cx, a = Math.min(0.13, 1.25 / 16 + 0.012 * (8 - b)); k.box(1.62, 0.04, 1.0, 0x6d4f35, 0, 0.02, 0.0);
    if (!s.hide) { const im = new THREE.InstancedMesh(new THREE.BoxGeometry(a * 0.86, 0.05, a * 0.72), k.mat(0xffffff), N), O = new THREE.Object3D(), c = new THREE.Color(); im.castShadow = true; im.frustumCulled = false; for (let i = 0; i < N; i++) { O.position.set(((i % cx) - (cx - 1) / 2) * a, 0.066, (Math.floor(i / cx) - (cz - 1) / 2) * a * 0.72 / 0.86 - 0.08); O.updateMatrix(); im.setMatrixAt(i, O.matrix); im.setColorAt(i, c.set(i < N / 2 ? 0x2f6fae : 0xe0a030)); } k.dyn.add(im); }
    const n = s.bits; for (let i = 0; i < n; i++) k.ball(0.04, k.mat(0xffe27a, { emissive: 0xffb400, emissiveIntensity: 0.9 }), (i - (n - 1) / 2) * 0.13, 0.09, 0.42); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.bin3d = makeSim({ modell });
