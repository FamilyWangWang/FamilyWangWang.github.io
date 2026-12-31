/* Making paper – lesson HT-B12, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'brei' (c 2…20 g of fibre per litre, step 2) | 'ruettel' (r 'gar' | 'laengs' | 'kreuz') | 'wasser' (i 0 vat, 1 sieve, 2 press, 3 dry)
   seen 'c:<c>' · 'r:<r>' · 'i:<i>'. numbers from geschichte/shared/zahlen.js. Registers window.Sims.papier3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch } from '../../shared/figuren.js';
const w = x => s => s.teil === x, HOLZ = 0x8a6238, FASER = 0xf3ead2;
const R = { gar: L3('nur in Fließrichtung', '只顺着流向', 'only with the flow'), laengs: L3('vor und zurück', '前后晃', 'to and fro'), kreuz: L3('vor, zurück und seitlich', '前后左右晃', 'to and fro and sideways') }, RL = { gar: L3('nicht rütteln', '不晃', 'no shaking'), laengs: R.laengs, kreuz: R.kreuz };
const I = [L3('in der Bütte', '在浆槽里', 'in the vat'), L3('auf dem Sieb', '在竹帘上', 'on the sieve'), L3('gepresst', '压榨后', 'pressed'), L3('getrocknet', '烘干后', 'dried')];
const URT = [L3('Zu dünn: Das Blatt reißt.', '太薄：纸会破。', 'Too thin: the sheet tears.'), L3('Gut zum Schreiben.', '适合书写。', 'Good for writing.'), L3('Zu dick: Das ist schon Karton.', '太厚：已经是纸板了。', 'Too thick: this is already cardboard.')];
const zuf = seed => { let x = seed; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
/** fibres on a sheet a × b at height y; streu = spread of the directions in radians */
function fasern(k, n, a, b, y, streu, dick = 0.0035, hoch = 0.012) { const q = zuf(4711); for (let i = 0; i < n; i++) { const x = (q() - 0.5) * a, z = (q() - 0.5) * b, t = (q() - 0.5) * 2 * streu, l = 0.07 + 0.07 * q(), c = l * Math.cos(t), d = l * Math.sin(t), k1 = v => Math.max(-a / 2, Math.min(a / 2, v)), k2 = v => Math.max(-b / 2, Math.min(b / 2, v)), h = y + q() * hoch; const o = k.rod(V(k1(x - c), h, k2(z - d)), V(k1(x + c), h + 0.002, k2(z + d)), dick, i % 3 ? FASER : 0xd9c79a); if (o) o.castShadow = false; } }
const STREU = { gar: 0.42, laengs: 0.3, kreuz: Math.PI / 2 };
const modell = {
  cam: [V(0.55, 1.35, 2.45), V(0, 0.3, 0)], schem: s => ({ brei: L3('Gewicht des Blattes', '纸的定量', 'Weight of the sheet'), ruettel: L3('Festigkeit in beiden Richtungen', '两个方向的强度', 'Strength in both directions'), wasser: L3('Wasser im Blatt', '纸中的水', 'Water in the sheet') })[s.teil],
  init: { teil: 'brei', c: 2, r: 'gar', i: 0 },
  ctl: { c: { t: 'sl', min: 2, max: 20, step: 2, fmt: v => v + ' g', label: L3('Fasern in einem Liter Brei', '每升纸浆中的纤维', 'Fibres in one litre of pulp'), vis: w('brei') }, r: { t: 'seg', label: L3('Das Sieb bewegen', '怎样晃帘', 'Moving the sieve'), opts: Object.entries(RL), vis: w('ruettel') }, i: { t: 'sl', min: 0, max: 3, step: 1, fmt: v => T(I[v]), label: L3('Arbeitsschritt', '工序', 'Step of the work'), vis: w('wasser') } },
  see: s => (s.hide ? [] : [s.teil === 'brei' ? 'c:' + s.c : s.teil === 'ruettel' ? 'r:' + s.r : 'i:' + s.i]),
  ro(s) {
    if (s.teil === 'brei') { const g = Z.blattGewicht(s.c); return fill(L3('Ein Quadratmeter wiegt trocken {g} g (Modell). {u}', '干燥后每平方米重 {g} g（模型）。{u}', 'One square metre weighs {g} g when dry (model). {u}'), { g, u: T(URT[Z.blattUrteil(g)]) }); }
    if (s.teil === 'ruettel') return fill(L3('Ein Streifen reißt längs bei {a} N, quer bei {b} N (Modell).', '纸条顺着拉 {a} N 断，横着拉 {b} N 断（模型）。', 'A strip tears at {a} N lengthways and at {b} N across (model).'), { a: Z.blattFest(s.r, 'laengs'), b: Z.blattFest(s.r, 'quer') });
    return fill(L3('Auf 80 g Fasern kommen {w} g Wasser (Modell). {t}', '80 g 纤维带着 {w} g 水（模型）。{t}', 'There are {w} g of water to 80 g of fibres (model). {t}'), { w: nz(Z.wasserImBlatt(s.i), 0), t: T([L3('Die Fasern schwimmen frei.', '纤维自由漂浮。', 'The fibres float freely.'), L3('Es hält kaum zusammen.', '几乎还不成形。', 'It hardly holds together.'), L3('Man kann es vorsichtig abheben.', '可以小心地揭起来。', 'It can be lifted off carefully.'), L3('Jetzt ist es Papier.', '现在是纸了。', 'Now it is paper.')][s.i]) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'brei') { const a = g.axes({ x0: 0, x1: 21, y0: 0, y1: 215, xs: [4, 8, 12, 16, 20], ys: [0, 40, 80, 120, 200], xl: 'g/l', yl: 'g/m²' }); a.area(() => 120, () => 40, 0, 21, `fill:${COL.green};opacity:.18`); a.fn(Z.blattGewicht, COL.red, 2.6); const p = Z.blattGewicht(s.c); a.dot(s.c, p, Z.blattUrteil(p) === 1 ? COL.green : COL.red, 6); return; }
    if (s.teil === 'ruettel') { [['laengs', L3('längs', '纵向', 'lengthways')], ['quer', L3('quer', '横向', 'across')]].forEach(([z, l], i) => { const v = Z.blattFest(s.r, z), y = 40 + i * 58; g.tx(12, y + 22, T(l), 13, 'start', 'var(--text)', 700); g.rect(100, y, v * 21, 32, `fill:${v >= 5 ? COL.green : COL.red}`); g.tx(108 + v * 21, y + 22, v + ' N', 14, 'start', 'var(--text)', 700); }); return; }
    [0, 1, 2, 3].forEach(i => { const v = Z.wasserImBlatt(i), h = 22 * Math.log10(v + 1), x = 56 + i * 76, an = i === s.i; g.rect(x - 24, 138 - h, 48, h, `fill:${an ? COL.blue : COL.grey}`); g.tx(x, 131 - h, nz(v, 0) + ' g', 12, 'middle', 'var(--text)', 700); g.tx(x, 158, T(I[i]), 10.5, 'middle', an ? COL.blue : 'var(--text)', 700); }); g.tx(334, 18, T(L3('Balken nicht maßstäblich', '柱高不按比例', 'bars not to scale')), 9.5, 'end', 'var(--muted)', 600);
  },
  build(s, k) {
    k.box(2.6, 0.04, 1.6, 0x9a8f7c, 0, -0.02, 0);
    const sieb = (y, x = 0) => { const a = 0.96, b = 0.66; [-1, 1].forEach(e => { k.box(a + 0.08, 0.05, 0.04, HOLZ, x, y, e * (b / 2 + 0.02)); k.box(0.04, 0.05, b + 0.08, HOLZ, x + e * (a / 2 + 0.02), y, 0); }); for (let i = 0; i < 33; i++) { const o = k.rod(V(x - a / 2, y - 0.012, -b / 2 + i * b / 32), V(x + a / 2, y - 0.012, -b / 2 + i * b / 32), 0.0045, 0xc7a765); o.castShadow = false; } [-0.3, 0, 0.3].forEach(q => k.rod(V(x + q, y - 0.014, -b / 2), V(x + q, y - 0.014, b / 2), 0.005, 0x7a5a2e)); };
    if (s.teil === 'brei') { sieb(0.36); const g = Z.blattGewicht(s.hide ? 8 : s.c); fasern(k, Math.round(g * 1.9), 0.92, 0.62, 0.36, Math.PI / 2, 0.004, 0.006 + g * 0.0002); [-1, 1].forEach(e => { [-1, 1].forEach(f => k.box(0.05, 0.33, 0.05, HOLZ, e * 0.5, 0.165, f * 0.35)); }); if (s.hide) k.label(V(0, 0.6, 0), '?'); else k.label(V(0, 0.52, 0), g + ' g/m²'); return; }
    if (s.teil === 'ruettel') { sieb(0.24); fasern(k, 190, 0.92, 0.62, 0.24, s.hide ? 0 : STREU[s.r], 0.0045); if (s.hide) { k.label(V(0, 0.5, 0), '?'); } else if (s.r !== 'gar') { k.arrow(V(0.62, 0.24, 0.0), V(0.9, 0.24, 0.0), 0.012, 0xc44832); k.arrow(V(-0.62, 0.24, 0.0), V(-0.9, 0.24, 0.0), 0.012, 0xc44832); if (s.r === 'kreuz') { k.arrow(V(0, 0.24, 0.42), V(0, 0.24, 0.68), 0.012, 0x2f6fae); k.arrow(V(0, 0.24, -0.42), V(0, 0.24, -0.68), 0.012, 0x2f6fae); } } k.label(V(-0.78, 0.32, 0), T(L3('längs', '纵向', 'lengthways'))); k.label(V(0.12, 0.3, 0.6), T(L3('quer', '横向', 'across'))); return; }
    const i = s.hide ? 0 : s.i; if (i === 0) { k.box(1.3, 0.05, 0.95, HOLZ, 0, 0.03, 0); [-1, 1].forEach(e => { k.box(1.3, 0.42, 0.04, HOLZ, 0, 0.21, e * 0.47); k.box(0.04, 0.42, 0.95, HOLZ, e * 0.65, 0.21, 0); }); const o = k.box(1.24, 0.3, 0.88, k.glass(0xbfd9df, 0.55), 0, 0.2, 0); o.castShadow = false; fasern(k, 120, 1.16, 0.8, 0.352, Math.PI / 2, 0.004, 0.004); mensch(k, 0.95, 0, 0.1, 0.62, 0x3f5f8f); }
    else if (i === 1) { sieb(0.42); fasern(k, 160, 0.92, 0.62, 0.42, Math.PI / 2, 0.0045); const q = zuf(99); for (let j = 0; j < 26; j++) { const o = k.ball(0.011, k.glass(0x4f9fc4, 0.8), (q() - 0.5) * 0.9, 0.05 + q() * 0.3, (q() - 0.5) * 0.6); o.scale.y = 1.7; } mensch(k, 0.95, 0, 0.1, 0.62, 0x3f5f8f); }
    else if (i === 2) { k.box(1.1, 0.06, 0.8, HOLZ, 0, 0.05, 0); for (let j = 0; j < 9; j++) k.box(0.94, 0.012, 0.64, j % 2 ? 0xece2c8 : 0xf6efdc, 0, 0.09 + j * 0.014, 0); k.box(1.06, 0.06, 0.76, HOLZ, 0, 0.245, 0); [-1, 1].forEach(e => k.box(0.07, 0.75, 0.07, 0x5f4227, e * 0.63, 0.37, 0)); k.box(1.4, 0.08, 0.09, 0x5f4227, 0, 0.74, 0); k.cyl(0.05, 0.46, 0x9a7b4f, 0, 0.5, 0, 20); k.rod(V(-0.38, 0.62, 0.12), V(0.38, 0.62, -0.12), 0.02, HOLZ); k.box(1.24, 0.01, 0.92, k.glass(0x4f9fc4, 0.6), 0, 0.012, 0); }
    else { k.box(1.4, 0.95, 0.12, 0xcfc6b4, 0, 0.47, -0.25); [-0.34, 0.34].forEach(x => { const p = k.box(0.58, 0.76, 0.006, 0xfaf5e6, x, 0.49, -0.184); p.castShadow = false; }); mensch(k, 0.92, 0, 0.1, 0.62, 0x3f5f8f); }
    if (s.hide) k.label(V(0, 0.72, 0), '?'); else k.label(V(i === 2 ? -0.95 : i === 3 ? -1.0 : 0, i > 1 ? 0.5 : 0.66, 0), T(I[i]));
  }
};
window.Sims = window.Sims || {};
window.Sims.papier3d = makeSim({ modell });
