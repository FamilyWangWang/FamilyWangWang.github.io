/* Suspension bridge – lesson TB-C02, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'seil' (rope with gew 'eins' one weight | 'viele' nine equal weights) | 'bruecke' (span 200 m, deck 10 000 kN; hang 10…50 m sag; anker 'mit' | 'ohne')
   seen 's:<gew>' · 'f:<hang>' (with anchors) · 'a:<anker>'      forces from technik/shared/mechanik.js
   Registers window.Sims.haenge3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { seilkraft } from '../../shared/mechanik.js';
const kN = v => `${nz(Math.round(v), 0)} kN`;
const modell = {
  cam: [V(0.55, 0.75, 2.25), V(0, 0.34, 0)], schem: L3('Kräfte im Tragseil', '主缆的受力', 'Forces in the main cable'),
  init: { teil: 'seil', gew: 'eins', hang: 40, anker: 'mit' },
  ctl: {
    gew: { t: 'seg', label: L3('Am Seil hängen', '绳子上挂着', 'On the rope hang'), opts: [['eins', L3('ein Gewicht', '一个重物', 'one weight')], ['viele', L3('neun gleiche Gewichte', '九个相同的重物', 'nine equal weights')]], vis: s => s.teil === 'seil' },
    hang: { t: 'sl', min: 10, max: 50, step: 5, fmt: v => `${v} m`, label: L3('Durchhang des Seils', '主缆垂度', 'Sag of the cable'), vis: s => s.teil === 'bruecke' },
    anker: { t: 'seg', label: L3('Seile zu den Ankerblöcken', '通向锚碇的缆', 'Cables to the anchor blocks'), opts: [['mit', L3('gespannt', '拉紧', 'tight')], ['ohne', L3('gelöst', '松开', 'released')]], vis: s => s.teil === 'bruecke' }
  },
  see: s => (s.hide ? [] : s.teil === 'seil' ? ['s:' + s.gew] : ['a:' + s.anker, ...(s.anker === 'mit' ? ['f:' + s.hang] : [])]),
  ro(s) {
    if (s.teil === 'seil') return T(s.gew === 'eins' ? L3('Zwei gerade Stücke mit einem Knick.', '两段直线，中间一个折角。', 'Two straight pieces with a kink.') : L3('Neun kleine Knicke: fast eine Parabel.', '九个小折角：几乎是抛物线。', 'Nine small kinks: almost a parabola.'));
    return s.anker === 'ohne' ? T(L3('Die Pfeiler kippen nach innen, die Fahrbahn stürzt ab.', '桥塔向里倒，桥面掉下去。', 'The towers topple inwards, the deck falls.')) : fill(L3('Zug in der Seilmitte: {h}', '主缆中点的拉力：{h}', 'Pull in the middle of the cable: {h}'), { h: kN(seilkraft(s.hang).H) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'seil') { const X = x => 170 + x * 120, Y = y => 40 + y * 100, f = x => (s.gew === 'eins' ? 1 - Math.abs(x) : 1 - x * x), P = s.gew === 'eins' ? [-1, 0, 1] : [...Array(11)].map((_, i) => -1 + i / 5); g.path(P.map(x => [X(x), Y(f(x))]), 'stroke:var(--text);stroke-width:2.4'); P.slice(1, -1).forEach(x => g.dot(X(x), Y(f(x)), COL.red, 4)); g.dot(X(-1), Y(0), 'var(--muted)', 5); g.dot(X(1), Y(0), 'var(--muted)', 5); return; }
    if (s.anker === 'ohne') { g.tx(170, 92, T(L3('nichts hält dagegen', '没有东西拉住', 'nothing pulls back')), 12, 'middle', COL.red, 700); return; }
    const w = seilkraft(s.hang), R = [[L3('Zug in der Seilmitte', '主缆中点的拉力', 'pull in the middle of the cable'), w.H, COL.red], [L3('halbes Gewicht der Fahrbahn', '桥面重量的一半', 'half the weight of the deck'), 5000, COL.blue]]; R.forEach(([n, v, c], i) => { const y = 34 + i * 56; g.tx(14, y, T(n), 10, 'start', 'var(--text)', 700); g.rect(14, y + 8, v / 25000 * 230, 16, `fill:${c}`); g.tx(20 + v / 25000 * 230, y + 21, kN(v), 10, 'start', 'var(--text)', 700); });
    g.tx(14, 154, fill(L3('Pfeiler über der Fahrbahn: {h} m', '桥塔高出桥面：{h} m', 'Towers above the deck: {h} m'), { h: s.hang + 5 }), 10, 'start', 'var(--muted)', 700);
  },
  build(s, k) {
    if (s.teil === 'seil') {
      k.box(1.9, 0.03, 0.5, 0x5b6670, 0, 0.015, 0); [-1, 1].forEach(i => { k.rod(V(i * 0.75, 0.03, 0), V(i * 0.75, 0.95, 0), 0.022, 0x8a5a2c); k.rod(V(i * 0.75, 0.9, 0), V(i * 0.93, 0.03, 0), 0.008, 0x555555); }); if (s.hide) { k.label(V(0, 0.9, 0), '?'); return null; }
      const f = x => 0.92 - 0.42 * (s.gew === 'eins' ? 1 - Math.abs(x) : 1 - x * x), P = s.gew === 'eins' ? [-1, 0, 1] : [...Array(11)].map((_, i) => -1 + i / 5); P.forEach((x, i) => { if (i) k.rod(V(P[i - 1] * 0.75, f(P[i - 1]), 0), V(x * 0.75, f(x), 0), 0.007, 0x222222); if (i && i < P.length - 1) { const e = s.gew === 'eins'; k.rod(V(x * 0.75, f(x), 0), V(x * 0.75, f(x) - 0.09, 0), 0.003, 0x222222); k.cyl(e ? 0.075 : 0.032, e ? 0.12 : 0.06, 0xb8372a, x * 0.75, f(x) - (e ? 0.15 : 0.12), 0); } }); return null;
    }
    const m = 0.006, X = 0.6, D = 0.3, h = s.hang * m, top = D + h + 0.03, z = 0.11, weg = s.anker === 'ohne' && !s.hide, H = seilkraft(s.hang).H, r = s.hide ? 0.007 : 0.004 + H / 25000 * 0.009, A = 1.05;
    k.box(2.6, 0.02, 0.9, 0x4f93b8, 0, 0.01, 0); [-1, 1].forEach(i => { k.box(0.44, 0.27, 0.7, 0x8d9a6a, i * 1.08, 0.135, 0); k.box(0.16, 0.1, 0.34, 0x8a857b, i * A, 0.31, 0); k.box(0.1, 0.05, 0.36, 0x8a857b, i * X, 0.035, 0); });
    const kipp = weg ? 0.5 : 0, P = i => V(i * X - i * Math.sin(kipp) * top, Math.cos(kipp) * top, 0);
    [-1, 1].forEach(i => { const p = P(i); [-z, z].forEach(zz => k.rod(V(i * X, 0.05, zz), V(p.x, p.y, zz), 0.017, 0xb5452f)); k.rod(V(p.x, p.y - 0.02, -z), V(p.x, p.y - 0.02, z), 0.013, 0xb5452f); });
    const yd = weg ? 0.05 : D, seil = x => (weg ? P(1).y - 0.05 - (P(1).y - 0.09) * (1 - (x / P(1).x) ** 2) : D + 0.02 + (h + 0.01) * (x / X) ** 2), xm = weg ? P(1).x : X;
    if (weg) { [-0.35, 0, 0.36].forEach((x, i) => { const o = k.box(0.36, 0.016, 0.24, 0x6b7178, x, 0.06 + i * 0.02, 0); o.rotation.z = [0.2, -0.12, -0.22][i]; }); } else k.box(2 * X + 0.55, 0.018, 0.24, 0x6b7178, 0, yd, 0);
    [-z, z].forEach(zz => { k.tube([...Array(25)].map((_, i) => { const x = -xm + 2 * xm * i / 24; return V(x, seil(x), zz); }), r, 0x2b2f33); [-1, 1].forEach(i => { if (weg) k.tube([V(P(i).x, P(i).y, zz), V(i * 0.66, 0.36, zz), V(i * 0.8, 0.29, zz)], r, 0x2b2f33); else k.rod(V(i * X, top, zz), V(i * A, 0.34, zz), r, 0x2b2f33); }); if (!weg) for (let i = 1; i < 16; i++) { const x = -X + 2 * X * i / 16; k.rod(V(x, seil(x), zz), V(x, yd, zz), 0.0025, 0x555b61); } });
    if (s.hide) k.label(V(0, top + 0.14, 0), '?'); else if (!weg) { k.label(V(0, D + 0.05, z), kN(H)); k.arrow(V(X + 0.06, top + 0.04, 0), V(X + 0.06 + 0.06 + H / 25000 * 0.2, top + 0.04, 0), 0.008, 0xc93f2c); k.arrow(V(X - 0.06, top + 0.04, 0), V(X - 0.12 - H / 25000 * 0.2, top + 0.04, 0), 0.008, 0xc93f2c); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.haenge3d = makeSim({ modell });
