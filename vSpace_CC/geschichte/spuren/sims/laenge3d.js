/* Longitude and the ship's clock – lesson HS-C02, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'stunde' (h hours the home clock is ahead at local noon 0…6) | 'gang' (g error of the clock in s per day 1…10) | 'breite' (b latitude 0…80)
   seen 'h:<h>' · 'g:<g>' · 'b:<b>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.laenge3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
const w = x => s => s.teil === x, TAGE = 42, uhr = (g, cx, cy, r, h, farbe) => { g.s.el('circle', { cx, cy, r, style: `fill:none;stroke:${farbe};stroke-width:3` }); for (let i = 0; i < 12; i++) { const a = i * 30 * Z.RAD; g.line(cx + r * 0.84 * Math.sin(a), cy - r * 0.84 * Math.cos(a), cx + r * 0.94 * Math.sin(a), cy - r * 0.94 * Math.cos(a), 'stroke:var(--muted);stroke-width:1.4'); } const a = h * 30 * Z.RAD, m = (h % 1) * 360 * Z.RAD; g.line(cx, cy, cx + r * 0.5 * Math.sin(a), cy - r * 0.5 * Math.cos(a), 'stroke:var(--text);stroke-width:4'); g.line(cx, cy, cx + r * 0.76 * Math.sin(m), cy - r * 0.76 * Math.cos(m), 'stroke:var(--text);stroke-width:2.4'); };
const fehlerKm = g => Z.gradFehler(Z.gangFehler(g, TAGE)) * Z.kmProGrad(0);
const modell = {
  cam: [V(0, 1.25, 1.9), V(0, 0.52, 0)], schem: s => (s.teil === 'stunde' ? L3('Zwei Uhren im selben Augenblick', '同一时刻的两只钟', 'Two clocks at the same moment') : s.teil === 'gang' ? L3('Fehler nach 42 Tagen', '42 天后的误差', 'Error after 42 days') : L3('Ein Grad nach Westen', '向西一度', 'One degree to the west')),
  init: { teil: 'stunde', h: 0, g: 10, b: 0 },
  ctl: { h: { t: 'sl', min: 0, max: 6, step: 0.5, fmt: v => fill(L3('{n} Stunden', '{n} 小时', '{n} hours'), { n: nz(v, 1) }), label: L3('Seit Mittag in Greenwich vergangen', '格林尼治正午过后', 'Time since noon in Greenwich'), vis: w('stunde') }, g: { t: 'sl', min: 1, max: 10, step: 1, fmt: v => fill(L3('{n} s am Tag', '每天 {n} 秒', '{n} s a day'), { n: v }), label: L3('Die Uhr geht falsch um', '钟的误差', 'The clock is wrong by'), vis: w('gang') }, b: { t: 'sl', min: 0, max: 80, step: 10, fmt: v => nz(v) + '°', label: L3('Geografische Breite', '纬度', 'Latitude'), vis: w('breite') } },
  see: s => (s.hide ? [] : s.teil === 'stunde' ? ['h:' + s.h] : s.teil === 'gang' ? ['g:' + s.g] : ['b:' + s.b]),
  ro(s) {
    if (s.teil === 'stunde') return s.h ? fill(L3('Auf dem Schiff ist Mittag, die Uhr aus Greenwich zeigt {h} Uhr: Das Schiff ist auf {l}° West.', '船上是正午，格林尼治的钟指向 {h} 点：船在西经 {l}°。', 'On the ship it is noon, the clock from Greenwich shows {h}: the ship is at {l}° west.'), { h: Math.floor(s.h) + ':' + (s.h % 1 ? '30' : '00'), l: nz(Z.laenge(s.h), 1) }) : T(L3('Mittag in Greenwich und Mittag auf dem Schiff: gleiche Länge.', '格林尼治和船上都是正午：经度相同。', 'Noon in Greenwich and noon on the ship: same longitude.'));
    if (s.teil === 'gang') return fill(L3('Nach 42 Tagen {s} s falsch: {d}°, am Äquator {k} km.', '42 天后差 {s} 秒：{d}°，在赤道上是 {k} km。', 'After 42 days {s} s wrong: {d}°, {k} km at the equator.'), { s: nz(Z.gangFehler(s.g, TAGE)), d: nz(Z.gradFehler(Z.gangFehler(s.g, TAGE)), 2), k: nz(fehlerKm(s.g), 0) });
    return fill(L3('Auf {b}° Breite ist ein Längengrad {k} km breit.', '在纬度 {b}° 处，一个经度宽 {k} km。', 'At latitude {b}° one degree of longitude is {k} km wide.'), { b: s.b, k: nz(Z.kmProGrad(s.b), 0) });
  },
  draw(s, g) {
    if (s.hide) { if (s.teil === 'stunde') { uhr(g, 95, 84, 52, 3, COL.gold); g.tx(95, 156, 'Greenwich', 10, 'middle', 'var(--text)', 700); uhr(g, 245, 84, 52, 12, COL.blue); g.tx(245, 156, T(L3('Schiff', '船上', 'ship')), 10, 'middle', 'var(--text)', 700); } else g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'stunde') { uhr(g, 95, 84, 52, s.h || 12, COL.gold); g.tx(95, 156, 'Greenwich', 10, 'middle', 'var(--text)', 700); uhr(g, 245, 84, 52, 12, COL.blue); g.tx(245, 156, T(L3('Schiff', '船上', 'ship')), 10, 'middle', 'var(--text)', 700); return; }
    if (s.teil === 'gang') { const d = Z.gradFehler(Z.gangFehler(s.g, TAGE)), f = 150; g.line(20, 92, 320, 92, 'stroke:var(--line);stroke-width:1'); g.rect(20, 74, d * f, 36, 'fill:' + (d <= 0.5 ? COL.green : COL.red)); g.line(20 + 0.5 * f, 54, 20 + 0.5 * f, 124, 'stroke:var(--text);stroke-width:2;stroke-dasharray:5 3'); g.tx(20 + 0.5 * f, 46, T(L3('Preis: ein halbes Grad', '奖金要求：半度', 'prize: half a degree')), 10, 'middle', 'var(--text)', 700); g.tx(20, 146, nz(d, 2) + '°', 13, 'start', 'var(--text)', 700); return; }
    const a = g.axes({ x0: 0, x1: 90, y0: 0, y1: 120, xs: [30, 60, 90], ys: [40, 80, 111], xl: T(L3('Breite in °', '纬度（°）', 'latitude in °')), yl: 'km', l: 40 }); a.fn(b => Z.kmProGrad(b), COL.blue, 2); a.dot(s.b, Z.kmProGrad(s.b), COL.red, 5);
  },
  build(s, k) {
    const R = 0.5, c = V(0, 0.56, 0), P = (lon, br, r = R) => V(c.x + r * Math.cos(br * Z.RAD) * Math.sin(lon * Z.RAD), c.y + r * Math.sin(br * Z.RAD), c.z + r * Math.cos(br * Z.RAD) * Math.cos(lon * Z.RAD)); const e = k.ball(R, 0x4c88b8, c.x, c.y, c.z); e.geometry = new THREE.SphereGeometry(R, 64, 40); k.rod(V(0, 0.02, 0), V(0, 1.14, 0), 0.008, 0x8a8a8a); k.cyl(0.2, 0.03, 0x7a5230, 0, 0.015, 0);
    const lon0 = 30, bogen = (f, a, b, r, m) => { const p = []; for (let i = 0; i <= 40; i++) p.push(f(a + (b - a) * i / 40)); return k.tube(p, r, m); }; for (let l = -90; l < 90; l += 15) bogen(t => P(l + lon0 - 30, t, R + 0.001), -88, 88, 0.0016, 0xe8eef2); [0, 30, 60, -30].forEach(b => bogen(t => P(t, b, R + 0.001), -110, 110, 0.0016, 0xe8eef2));
    const schiff = (p, m = 0xc44832) => { const n = p.clone().sub(c).normalize(), q = p.clone().addScaledVector(n, 0.035); k.ball(0.03, m, q.x, q.y, q.z); return q; };
    if (s.teil === 'breite') { const b = s.b, B = s.hide ? 0 : b, F = 15; bogen(t => P(-F / 2, t, R + 0.004), 0, 88, 0.005, 0xb8862b); bogen(t => P(F / 2, t, R + 0.004), 0, 88, 0.005, 0xb8862b); if (!s.hide) { bogen(t => P(t, B, R + 0.006), -F / 2, F / 2, 0.012, 0xc44832); k.label(P(F / 2 + 4, B, R + 0.05), nz(Z.kmProGrad(b), 0) + ' km'); } return; }
    const Gr = P(lon0, 51.5, R + 0.01); k.ball(0.02, 0xf2d24a, Gr.x, Gr.y, Gr.z); k.label(P(lon0 + 4, 51.5, R + 0.05), 'Greenwich'); bogen(t => P(lon0, t, R + 0.004), -80, 80, 0.005, 0xf2d24a);
    if (s.teil === 'gang') { const l = lon0 - 60, d = s.hide ? 0 : Z.gradFehler(Z.gangFehler(s.g, TAGE)) * 10; schiff(P(l, 18)); if (!s.hide) { schiff(P(l - d, 18), 0xb9b9b9); bogen(t => P(t, 18, R + 0.012), l - d, l + 0.01, 0.006, 0xc44832); k.label(P(l - d / 2, 25, R + 0.06), T(L3('Fehler, 10-fach gezeichnet', '误差，放大 10 倍', 'error, drawn 10 times larger'))); } return; }
    const h = s.hide ? 0 : s.h, l = lon0 - Z.laenge(h); if (!s.hide) { bogen(t => P(l, t, R + 0.004), -80, 80, 0.005, 0xc44832); schiff(P(l, 20)); const so = P(l, 0, 1.0); k.ball(0.07, 0xf2b632, so.x, 0.75, so.z); k.arrow(V(so.x, 0.75, so.z), P(l, 12, R + 0.09), 0.006, 0xf2b632); if (h) { bogen(t => P(t, 0, R + 0.01), l, lon0, 0.008, 0x2e8a6e); k.label(P((l + lon0) / 2, -9, R + 0.05), nz(Z.laenge(h), 1) + '°'); } }
  }
};
window.Sims = window.Sims || {};
window.Sims.laenge3d = makeSim({ modell });
