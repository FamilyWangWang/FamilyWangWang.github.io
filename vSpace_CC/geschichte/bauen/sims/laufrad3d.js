/* Medieval treadwheel crane – lesson HA-B06, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'stand' (th angle of the person in the wheel 0…60°) | 'rad' (R radius '1.5' | '2' | '2.5' m, p persons '1' | '2') | 'weg' (R, hub height 5…30 m)
   seen 's:<th>' · 'r:<R>:<p>' · 'w:<R>:<hub>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.laufrad3d(init). */
import { T, L3, V, THREE, COL, fill, nz, sg, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch, gruppe, speichenrad } from '../../shared/figuren.js';
const w = x => s => s.teil === x, HOLZ = 0x9a6b40, HELL = 0xc49a63, STEIN = 0xcfc5ae, W = s => (s.teil === 'stand' ? s.th : Z.KRAN.grad), RR = s => (s.teil === 'stand' ? 2 : +s.R), P = s => (s.teil === 'rad' ? +s.p : 1);
const modell = {
  cam: [V(0.6, 0.95, 2.45), V(0.12, 0.58, 0)], schem: s => (s.teil === 'weg' ? L3('Laufen und Heben', '走的路与升的高度', 'Walking and lifting') : L3('Zwei Hebelarme an einer Achse', '一根轴上的两条力臂', 'Two lever arms on one axle')),
  init: { teil: 'stand', th: 0, R: '1.5', p: '1', hub: 5 },
  ctl: { th: { t: 'sl', min: 0, max: 60, step: 10, fmt: v => nz(v) + '°', label: L3('So weit steigt die Person im Rad hinauf', '人在轮子里往上走多远', 'How far the person climbs in the wheel'), vis: w('stand') }, R: { t: 'seg', label: L3('Radius des Laufrads', '踏轮半径', 'Radius of the treadwheel'), opts: ['1.5', '2', '2.5'].map(v => [v, L3(v.replace('.', ',') + ' m', v + ' m', v + ' m')]), vis: s => s.teil !== 'stand' }, p: { t: 'seg', label: L3('Personen im Rad', '轮中人数', 'People in the wheel'), opts: [['1', '1'], ['2', '2']], vis: w('rad') }, hub: { t: 'sl', min: 5, max: 30, step: 5, fmt: v => nz(v) + ' m', label: L3('Der Stein soll steigen um', '石块要升高', 'The stone is to rise by'), vis: w('weg') } },
  see: s => (s.hide ? [] : s.teil === 'stand' ? ['s:' + s.th] : s.teil === 'rad' ? [`r:${s.R}:${s.p}`] : [`w:${s.R}:${s.hub}`]),
  ro(s) {
    if (s.teil === 'weg') return fill(L3('{h} m heben: {l} m laufen, das dauert etwa {t} min.', '升高 {h} m：要走 {l} m，大约 {t} 分钟。', 'Lifting {h} m: walking {l} m, that takes about {t} min.'), { h: s.hub, l: nz(Z.laufweg(+s.R, s.hub), 0), t: nz(Z.laufzeit(+s.R, s.hub), 1) });
    const k = Z.haltLast(RR(s), W(s), P(s)), arm = RR(s) * Math.sin(W(s) * Z.RAD);
    return s.teil === 'stand' ? fill(L3('Hebelarm {a} m: 70 kg halten {k} kg im Gleichgewicht.', '力臂 {a} m：70 kg 的人能平衡 {k} kg。', 'Lever arm {a} m: 70 kg balance {k} kg.'), { a: nz(arm, 2), k: nz(k, 0) }) : fill(L3('{p} × 70 kg im Rad halten {k} kg.', '轮中 {p} × 70 kg 能平衡 {k} kg。', '{p} × 70 kg in the wheel balance {k} kg.'), { p: s.p, k: nz(k, 0) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'weg') { const l = Z.laufweg(+s.R, s.hub), f = 270 / 375; g.tx(20, 44, T(L3('Der Stein steigt', '石块上升', 'The stone rises')), 11, 'start', 'var(--text)', 700); g.rect(20, 52, s.hub * f, 16, 'fill:' + COL.gold); g.tx(26 + s.hub * f, 65, s.hub + ' m', 11, 'start', 'var(--text)', 700); g.tx(20, 104, T(L3('Weg im Rad', '在轮中走的路', 'Way in the wheel')), 11, 'start', 'var(--text)', 700); g.rect(20, 112, l * f, 16, 'fill:' + COL.blue); g.tx(26 + l * f, 125, nz(l, 0) + ' m', 11, 'start', 'var(--text)', 700); return; }
    const R = RR(s), a = W(s) * Z.RAD, m = 32, cx = 170, cy = 88, x = R * Math.sin(a) * m, y = R * Math.cos(a) * m, r = 6.4; g.s.el('circle', { cx, cy, r: R * m, style: 'fill:none;stroke:#9a6b40;stroke-width:4' }); g.s.el('circle', { cx, cy, r, style: 'fill:#7a5230' }); g.line(cx - r, cy, cx - r, 168, 'stroke:var(--text);stroke-width:1.6'); g.rect(cx - r - 11, 156, 22, 14, 'fill:#b9ae94'); g.dot(cx + x, cy + y - 4, COL.blue, 6); g.line(cx, cy, cx + x, cy, `stroke:${COL.blue};stroke-width:3`); g.line(cx + x, cy, cx + x, cy + y, `stroke:${COL.blue};stroke-width:1;stroke-dasharray:3 3`); g.line(cx, cy, cx - r, cy, `stroke:${COL.red};stroke-width:3`); if (x > 6) g.tx(cx + x / 2, cy - 7, nz(R * Math.sin(a), 2) + ' m', 10, 'middle', COL.blue, 700); g.tx(cx - 12, cy - 9, L_r(), 10, 'end', COL.red, 700); g.tx(cx - 24, 166, nz(Z.haltLast(R, W(s), P(s)), 0) + ' kg', 11, 'end', 'var(--text)', 700);
  },
  build(s, k) {
    const m = 0.2, R = RR(s) * m, a = (s.hide ? 0 : W(s)) * Z.RAD, y0 = 0.62, x0 = -0.45, b = 0.26, zahl = P(s); k.box(2.3, 0.02, 1.3, 0xb7ab8a, 0, -0.01, 0);
    const dreh = s.teil === 'weg' ? s.hub / Z.KRAN.r : a, z = [-1, 1].map(q => { const G = speichenrad(k, R + 0.02, 0.05, HOLZ, 8, 0.1); G.position.set(x0, y0, q * b / 2); G.rotation.z = -dreh; return G; });
    for (let i = 0; i < 40; i++) { const t = i / 40 * 2 * Math.PI, o = k.box(2 * Math.PI * R / 40 * 0.8, 0.012, b, HELL, x0 + (R + 0.006) * Math.sin(t), y0 - (R + 0.006) * Math.cos(t), 0); o.rotation.z = t; if (Math.abs(Math.sin(t)) > 0.15 && Math.cos(t) < 0.2) { o.material.transparent = true; o.material.opacity = 0.35; } }
    const ax = k.cyl(Z.KRAN.r * m, 0.95, 0x7a5230, x0, y0, 0.28, 24); ax.rotation.x = Math.PI / 2; [-0.17, 0.72].forEach(q => { k.rod(V(x0 - 0.28, 0, q), V(x0, y0, q), 0.02, HOLZ); k.rod(V(x0 + 0.28, 0, q), V(x0, y0, q), 0.02, HOLZ); });
    for (let i = 0; i < zahl; i++) { const zz = zahl === 2 ? (i ? 0.06 : -0.06) : 0, px = x0 + R * Math.sin(a), py = y0 - R * Math.cos(a) + 0.012; mensch(k, px, py, zz, 0.32, i ? 0x4d7a4a : 0x3f5f8f); }
    const sx = 0.72, sy = 1.28, sz = 0.6, hub = s.teil === 'weg' ? (s.hide ? 0 : s.hub * 0.026) : 0.12, rr = Z.KRAN.r * m; const pz = sz - 0.06; k.rod(V(0.25, 0, pz), V(0.25, 1.05, pz), 0.028, HOLZ); k.rod(V(0.25, 0.95, pz), V(sx, sy, pz), 0.024, HOLZ); k.rod(V(0.25, 0.6, pz), V(0.55, 1.15, pz), 0.016, HOLZ); const zap = k.cyl(0.01, 0.12, 0x5b4630, sx, sy, sz - 0.03, 10); zap.rotation.x = Math.PI / 2; const ro = k.cyl(0.04, 0.03, HELL, sx, sy, sz, 20); ro.rotation.x = Math.PI / 2; for (let i = 0; i < 5; i++) { const o = k.add(new THREE.TorusGeometry(rr + 0.005, 0.006, 6, 24), 0xe6d8b0, x0, y0, sz - 0.03 + i * 0.013); o.castShadow = false; }
    k.rod(V(x0, y0 - rr - 0.005, sz), V(sx - 0.02, sy + 0.036, sz), 0.006, 0xe6d8b0); const L = s.hide ? 250 : s.teil === 'weg' ? 300 : Z.haltLast(RR(s), W(s), zahl), c = L ? 0.085 * Math.cbrt(L / 100) : 0, by = 0.03 + hub; k.rod(V(sx + 0.04, sy, sz), V(sx + 0.04, by + c, sz), 0.006, 0xe6d8b0); if (c) { k.box(c, c, c, STEIN, sx + 0.04, by + c / 2, sz); if (!s.hide && s.teil !== 'weg') k.label(V(sx + 0.04 + c / 2 + 0.06, by + c / 2, sz), nz(L, 0) + ' kg'); }
    if (s.teil === 'weg' && !s.hide) { k.arrow(V(sx + 0.24, 0.02, sz), V(sx + 0.24, 0.02 + hub, sz), 0.008, 0xb8862b); k.label(V(sx + 0.24, hub + 0.04, sz), s.hub + ' m'); k.label(V(x0, y0 - R - 0.1, 0.25), nz(Z.laufweg(+s.R, s.hub), 0) + ' m'); }
    if (s.teil !== 'weg' && !s.hide && a) k.rod(V(x0, y0, 0.16), V(x0 + R * Math.sin(a), y0, 0.16), 0.008, 0x2f6fae);
  }
};
function L_r() { return nz(Z.KRAN.r, 1) + ' m'; }
window.Sims = window.Sims || {};
window.Sims.laufrad3d = makeSim({ modell });
