/* Oetzi and the carbon-14 clock – lesson HS-C03, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'fund' (d 'haut' | 'gras' | 'stiel' | 'klinge' | 'spitze') | 'uhr' (a age 0…12000 step 100) | 'eichung' (j year BC 3000…3500 step 10)
   seen 'd:<d>' · 'a:<a>' · 'j:<j>'. numbers from geschichte/shared/zahlen.js. Registers window.Sims.oetzi3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
const w = x => s => s.teil === x, PI = Math.PI, OE = Z.OETZI;
const FUND = { haut: L3('Haut', '皮肤', 'skin'), gras: L3('Grasmatte', '草席', 'grass mat'), stiel: L3('Axtstiel', '斧柄', 'axe handle'), klinge: L3('Axtklinge', '斧刃', 'axe blade'), spitze: L3('Pfeilspitze', '箭头', 'arrowhead') };
const WAS = {
  haut: L3('Haut: Kohlenstoff aus der Nahrung. Mit C-14 datierbar.', '皮肤：碳来自食物，可以用 C-14 测年。', 'Skin: carbon from food. Can be dated with C-14.'), gras: L3('Gras: Kohlenstoff aus der Luft. Mit C-14 datierbar.', '草：碳来自空气，可以用 C-14 测年。', 'Grass: carbon from the air. Can be dated with C-14.'),
  stiel: L3('Eibenholz: Kohlenstoff aus der Luft. Mit C-14 datierbar.', '紫杉木：碳来自空气，可以用 C-14 测年。', 'Yew wood: carbon from the air. Can be dated with C-14.'), klinge: L3('Kupfer: Metall, hat nie gelebt. Mit C-14 nicht datierbar.', '铜：金属，从来没有生命，不能用 C-14 测年。', 'Copper: a metal, it never lived. Cannot be dated with C-14.'),
  spitze: L3('Feuerstein: Gestein, hat nie als Pflanze Luft geatmet. Mit C-14 nicht datierbar.', '燧石：岩石，不曾像植物那样吸收空气中的碳，不能用 C-14 测年。', 'Flint: rock, it never took carbon from the air like a plant. Cannot be dated with C-14.')
};
const pro = a => nz(Z.c14Anteil(a), 0);
const modell = {
  cam: [V(0.2, 1.35, 2.35), V(0, 0.25, 0)], schem: s => ({ fund: L3('Lebte es einmal?', '它曾经有生命吗？', 'Was it once alive?'), uhr: L3('C-14 im Lauf der Zeit', 'C-14 随时间的变化', 'C-14 in the course of time'), eichung: L3('Eichkurve aus Jahresringen', '树轮校正曲线', 'Calibration curve from tree rings') })[s.teil],
  init: { teil: 'fund', d: 'haut', a: 0, j: 3500 },
  ctl: {
    d: { t: 'seg', many: true, label: L3('Fund', '发现物', 'Find'), opts: Object.entries(FUND), vis: w('fund') },
    a: { t: 'sl', min: 0, max: 12000, step: 100, fmt: v => nz(v, 0), label: L3('Jahre seit dem Tod', '死后经过的年数', 'Years since death'), vis: w('uhr') },
    j: { t: 'sl', min: 3000, max: 3500, step: 10, fmt: v => fill(L3('{j} v. Chr.', '公元前 {j} 年', '{j} BC'), { j: v }), label: L3('Kalenderjahr', '日历年份', 'Calendar year'), vis: w('eichung') }
  },
  see: s => (s.hide ? [] : [s.teil === 'fund' ? 'd:' + s.d : s.teil === 'uhr' ? 'a:' + s.a : 'j:' + s.j]),
  ro(s) {
    if (s.teil === 'fund') return T(WAS[s.d]);
    if (s.teil === 'uhr') return fill(L3('Nach {a} Jahren sind noch {p} % des C-14 da.', '{a} 年后，C-14 还剩 {p} %。', 'After {a} years {p} % of the C-14 is left.'), { a: nz(s.a, 0), p: pro(s.a) });
    const e = Z.eichWert(s.j); return fill(L3('Holz aus dem Jahr {j} v. Chr. zeigt ein Rohalter von {e} Jahren. Ötzi: {r}. {u}', '公元前 {j} 年的木头，测得的原始年龄是 {e} 年。奥茨：{r}。{u}', 'Wood from the year {j} BC shows a raw age of {e} years. Ötzi: {r}. {u}'), { j: s.j, e, r: OE.roh, u: T(Z.eichPasst(s.j) ? L3('Das passt.', '吻合。', 'That fits.') : L3('Das passt nicht.', '不吻合。', 'That does not fit.')) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'fund') { const ja = !['klinge', 'spitze'].includes(s.d); g.tx(170, 40, T(FUND[s.d]), 18, 'middle', 'var(--text)', 700); g.rect(40, 62, 260, 54, `fill:${ja ? COL.green : COL.grey}`); g.tx(170, 95, T(ja ? L3('hat einmal gelebt: enthält C-14', '曾经活着：含有 C-14', 'once alive: contains C-14') : L3('hat nie gelebt: keine C-14-Uhr', '从未活过：没有 C-14 时钟', 'never alive: no C-14 clock')), 13, 'middle', '#fff', 700); return; }
    if (s.teil === 'uhr') { const a = g.axes({ x0: 0, x1: 12000, y0: 0, y1: 105, xs: [0, 3000, 6000, 9000], ys: [0, 25, 50, 75, 100], xl: '', yl: '%' }); a.fn(Z.c14Anteil, COL.red, 2.6); a.seg(0, OE.anteil, 12000, OE.anteil, `stroke:${COL.blue};stroke-width:1.6;stroke-dasharray:5 4`); a.txt(12000, OE.anteil, T(L3('Ötzi: 57 %', '奥茨：57 %', 'Ötzi: 57 %')), COL.blue, 12, 'end', 0, -6); a.dot(s.a, Z.c14Anteil(s.a), COL.red, 6); return; }
    const a = g.axes({ x0: -3510, x1: -2990, y0: 4340, y1: 4720, xs: [], ys: [4400, 4550, 4700], xl: '', yl: '' }); a.area(() => OE.roh + OE.band, () => OE.roh - OE.band, -3510, -2990, `fill:${COL.blue};opacity:.2`); a.fn(x => { const u = Math.min(49.999, Math.max(0, (x + 3500) / 10)), i = Math.floor(u); return Z.INTCAL[i] + (u - i) * (Z.INTCAL[i + 1] - Z.INTCAL[i]); }, COL.red, 2.4, -3500, -3000); [3500, 3400, 3300, 3200, 3100, 3000].forEach(j => g.tx(a.X(-j), 175, String(j), 9.5, 'middle', 'var(--muted)', 600)); a.dot(-s.j, Z.eichWert(s.j), Z.eichPasst(s.j) ? COL.green : COL.red, 6); g.tx(322, 24, T(L3('blau: Ötzis Rohalter', '蓝色：奥茨的原始年龄', 'blue: Ötzi’s raw age')), 11, 'end', COL.blue, 700);
  },
  build(s, k) {
    if (s.teil === 'uhr') { const n = s.hide ? 57 : Math.round(Z.c14Anteil(s.a)); k.box(2.0, 0.04, 1.1, 0xb9b2a4, 0, -0.02, 0); for (let i = 0; i < 100; i++) { const q = (i * 37) % 100, x = i % 20, z = Math.floor(i / 20); k.ball(0.036, q < n ? 0xd0472f : 0x9fa6ad, (x - 9.5) * 0.09, 0.04, (z - 2) * 0.17); } k.label(V(0, 0.36, -0.3), s.hide ? T(L3('57 von 100 sind noch da', '100 个还剩 57 个', '57 of 100 are left')) : fill(L3('{n} von 100 C-14-Atomen', '100 个 C-14 原子还剩 {n} 个', '{n} of 100 C-14 atoms'), { n })); return; }
    if (s.teil === 'eichung') {
      const f = 0.75 / 380, X = j => (3250 - j) / 500 * 1.9, H = v => (v - 4340) * f; k.box(2.15, 0.04, 0.7, 0xb9b2a4, 0, -0.02, 0); Z.INTCAL.forEach((v, i) => { const j = 3500 - 10 * i, an = !s.hide && j === s.j, p = !s.hide && Z.eichPasst(j) && s.seen.includes('j:' + j); k.box(0.03, H(v), 0.26, an ? (Z.eichPasst(j) ? 0x2e8a6e : 0xc44832) : p ? 0x8cc7b4 : 0xb48a55, X(j), H(v) / 2, 0); });
      k.box(2.0, 2 * OE.band * f, 0.36, k.glass(0x2f6fae, 0.3), 0, H(OE.roh), 0); k.label(V(1.02, H(OE.roh), 0.2), '4550'); if (!s.hide) k.label(V(X(s.j), H(Z.eichWert(s.j)) + 0.07, 0), String(Z.eichWert(s.j))); else k.label(V(0, 0.8, 0), '?'); k.label(V(X(3500), -0.05, 0.42), fill(L3('{j} v. Chr.', '公元前 {j} 年', '{j} BC'), { j: 3500 })); k.label(V(X(3000), -0.05, 0.42), fill(L3('{j} v. Chr.', '公元前 {j} 年', '{j} BC'), { j: 3000 })); return;
    }
    // the hollow in the rock with melting ice, the man as a simple figure
    k.box(2.3, 0.06, 1.5, 0x7d7a74, 0, -0.03, 0); [[-1.0, 0.16, -0.5, 0.34], [-0.55, 0.12, -0.66, 0.28], [0.1, 0.2, -0.68, 0.36], [0.75, 0.15, -0.6, 0.32], [1.05, 0.13, -0.1, 0.28], [-1.08, 0.1, 0.15, 0.24]].forEach(([x, y, z, r], i) => { const o = k.add(new THREE.DodecahedronGeometry(r, 0), 0x6d6a66 + i * 0x020202, x, y * 0.5, z); o.scale.set(1, 0.7, 0.8); });
    const an = d => !s.hide && s.d === d, GELB = 0xf0b429, HAUT = an('haut') ? GELB : 0x8a5f42; k.box(1.5, 0.11, 0.62, k.glass(0xa8d4e6, 0.45), -0.12, 0.055, 0.0);
    k.rod(V(-0.42, 0.1, 0), V(0.05, 0.1, 0.02), 0.085, HAUT); k.ball(0.075, HAUT, -0.55, 0.13, 0); k.rod(V(0.05, 0.1, 0.06), V(0.5, 0.08, 0.1), 0.045, HAUT); k.rod(V(0.05, 0.1, -0.03), V(0.5, 0.08, -0.06), 0.045, HAUT); k.rod(V(-0.36, 0.13, 0.08), V(-0.1, 0.1, 0.24), 0.03, HAUT); k.rod(V(-0.36, 0.13, -0.08), V(-0.7, 0.11, -0.2), 0.03, HAUT);
    const gr = an('gras') ? GELB : 0xa9a052; for (let i = 0; i < 12; i++) k.rod(V(0.62, 0.02, -0.3 + i * 0.03), V(0.98, 0.03, -0.32 + i * 0.034), 0.009, gr); [0.7, 0.8, 0.9].forEach(x => k.rod(V(x, 0.035, -0.31), V(x, 0.035, 0.05), 0.007, gr));
    k.rod(V(-0.55, 0.05, 0.52), V(0.02, 0.05, 0.52), 0.017, an('stiel') ? GELB : 0x7a5230); k.rod(V(0.02, 0.05, 0.52), V(0.06, 0.05, 0.4), 0.016, an('stiel') ? GELB : 0x7a5230); const kl = k.box(0.045, 0.02, 0.11, an('klinge') ? GELB : 0xb8703a, 0.075, 0.05, 0.36);
    kl.rotation.y = 0.32; k.rod(V(0.3, 0.03, 0.52), V(0.82, 0.03, 0.42), 0.008, 0xb99a64); const sp = k.add(new THREE.ConeGeometry(0.028, 0.08, 4), an('spitze') ? GELB : 0x4b4f55, 0.86, 0.03, 0.412); sp.rotation.z = -PI / 2; sp.rotation.y = 0.19;
    const P = { haut: V(-0.2, 0.22, 0), gras: V(0.82, 0.08, -0.1), stiel: V(-0.3, 0.09, 0.52), klinge: V(0.09, 0.1, 0.36), spitze: V(0.88, 0.07, 0.42) }; if (s.hide) return; const p = P[s.d]; k.arrow(V(p.x, p.y + 0.32, p.z), V(p.x, p.y + 0.03, p.z), 0.011, 0xc44832); k.label(V(p.x, p.y + 0.34, p.z), T(FUND[s.d]));
  }
};
window.Sims = window.Sims || {};
window.Sims.oetzi3d = makeSim({ modell });
