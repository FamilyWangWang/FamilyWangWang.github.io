/* Roman aqueduct – lesson HA-B02, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'gefaelle' (i cm per km: '10' | '25' | '50' | '100' | '300') | 'tal' (hk height of the bridge channel 36…60 m) | 'stadt' (ew thousand people 20…100)
   seen 'g:<i>' · 't:<hk>' · 's:<ew>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.aquaedukt3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch, bogen } from '../../shared/figuren.js';
const w = x => s => s.teil === x, STEIN = 0xd2bb8c, SOLL = 48;
const URT = [L3('Zu langsam: Schlamm setzt sich ab.', '太慢：泥沙会沉积。', 'Too slow: mud settles.'), L3('Gutes Tempo.', '流速合适。', 'Good speed.'), L3('Zu schnell: Das Wasser schleift den Kanal aus.', '太快：水会磨坏渠道。', 'Too fast: the water wears the channel away.')];
const boden = x => 50 - 50 * Math.exp(-((x / 0.42) ** 4));                       // valley in metres, rims at 50 m
const lage = hk => (hk < SOLL ? -1 : hk > SOLL ? 1 : 0), liter = ew => Z.kanalQ(25) / ew;
const modell = {
  cam: [V(0.6, 1.1, 2.15), V(0, 0.25, 0)], schem: s => (s.teil === 'gefaelle' ? L3('Höhe verloren auf 50 km', '50 km 内下降的高度', 'Height lost over 50 km') : s.teil === 'tal' ? L3('Schnitt durch das Tal', '山谷剖面', 'Section through the valley') : L3('Wasser pro Mensch und Tag', '每人每天的水量', 'Water per person and day')),
  init: { teil: 'gefaelle', i: '10', hk: 36, ew: 100 },
  ctl: { i: { t: 'seg', many: true, label: L3('Gefälle in cm pro km', '坡度：每千米下降多少厘米', 'Gradient in cm per km'), opts: ['10', '25', '50', '100', '300'].map(v => [v, v]), vis: w('gefaelle') }, hk: { t: 'sl', min: 36, max: 60, step: 4, fmt: v => nz(v) + ' m', label: L3('Höhe der Rinne auf der Brücke', '桥上水渠的高度', 'Height of the channel on the bridge'), vis: w('tal') }, ew: { t: 'sl', min: 20, max: 100, step: 10, fmt: v => nz(v * 1000, 0), label: L3('Einwohner', '居民人数', 'Inhabitants'), vis: w('stadt') } },
  see: s => (s.hide ? [] : s.teil === 'gefaelle' ? ['g:' + s.i] : s.teil === 'tal' ? ['t:' + s.hk] : ['s:' + s.ew]),
  ro(s) {
    if (s.teil === 'gefaelle') return fill(L3('{v} m/s. {u} Auf 50 km sinkt die Rinne um {f} m.', '{v} m/s。{u}50 km 内水渠下降 {f} m。', '{v} m/s. {u} Over 50 km the channel drops {f} m.'), { v: nz(Z.kanalV(+s.i), 2), u: T(URT[Z.kanalUrteil(+s.i)]), f: nz(+s.i / 2, 1) });
    if (s.teil === 'tal') return T([L3('Zu tief: Drüben müsste das Wasser bergauf fließen.', '太低：到对岸，水就得往上流。', 'Too low: on the far side the water would have to flow uphill.'), L3('Genau richtig: Das Wasser läuft sanft hinüber.', '正好：水平缓地流过去。', 'Just right: the water runs across gently.'), L3('Zu hoch: Das Wasser kommt gar nicht erst auf die Brücke.', '太高：水根本上不了桥。', 'Too high: the water does not even get onto the bridge.')][lage(s.hk) + 1]);
    return fill(L3('{n} Einwohner: {l} Liter für jeden am Tag.', '{n} 名居民：每人每天 {l} 升。', '{n} inhabitants: {l} litres for each per day.'), { n: nz(s.ew * 1000, 0), l: nz(liter(s.ew), 0) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'gefaelle') { const a = g.axes({ x0: 0, x1: 50, y0: 0, y1: 160, xs: [0, 10, 20, 30, 40, 50], ys: [0, 50, 100, 150], xl: 'km', yl: 'm' }); a.fn(x => 150 - x * +s.i / 100, COL.blue, 2.6); a.seg(0, 150 - Z.NIMES.fall, 50, 150 - Z.NIMES.fall, `stroke:${COL.red};stroke-width:1.4;stroke-dasharray:4 4`); a.txt(0.5, 150 - Z.NIMES.fall, T(L3('Höhe der Stadt Nîmes', '尼姆城的高度', 'height of the town of Nîmes')), COL.red, 9, 'start', 4, 12); return; }
    if (s.teil === 'tal') { const X = x => 170 + x * 160, Y = h => 160 - h * 2.2, p = []; for (let i = 0; i <= 80; i++) { const x = -1 + i / 40; p.push([X(x), Y(boden(x))]); } g.poly([...p, [X(1), 172], [X(-1), 172]], 'fill:#b89b6a'); g.line(X(-0.42), Y(s.hk), X(0.42), Y(s.hk), `stroke:${lage(s.hk) ? COL.red : COL.green};stroke-width:4`); [-1, 1].forEach(q => g.line(X(q), Y(SOLL), X(q * 0.52), Y(SOLL), `stroke:${COL.blue};stroke-width:4`)); g.tx(170, Y(s.hk) - 8, nz(s.hk) + ' m', 11, 'middle', 'var(--text)', 700); return; }
    const B = [[L3('Nîmes, Römerzeit', '尼姆，古罗马时', 'Nîmes, Roman times'), liter(s.ew), COL.blue], [L3('Deutschland heute, Haushalt', '今天的德国家庭', 'Germany today, at home'), 125, COL.gold]]; B.forEach(([n, l, c], i) => { const y = 40 + i * 64; g.tx(20, y, T(n), 11, 'start', 'var(--text)', 700); g.rect(20, y + 8, Math.min(300, l / 2000 * 300), 18, 'fill:' + c); g.tx(26 + l / 2000 * 300, y + 21, nz(l, 0) + ' l', 11, 'start', 'var(--text)', 700); });
  },
  build(s, k) {
    if (s.teil === 'gefaelle') {
      const i = s.hide ? 25 : +s.i, u = Z.kanalUrteil(i), n = 0.02 + 0.16 * Math.log(i / 10) / Math.log(30), y = x => 0.32 - x * n, al = Math.atan(n), box = (h, d, m, dy, dz) => { const o = k.box(1.9, h, d, m, 0, 0, 0); o.rotation.z = -al; o.position.copy(V(Math.sin(al) * dy, 0.32 + dy * Math.cos(al), dz)); return o; };
      box(0.08, 0.6, STEIN, 0, 0); box(0.3, 0.1, STEIN, 0.19, -0.25); box(0.17, 0.1, STEIN, 0.125, 0.25); const wa = box(0.13, 0.4, k.glass(0x3f8fc4, 0.6), 0.105, 0); wa.renderOrder = 3; if (!s.hide && u === 0) box(0.05, 0.4, 0x6b5233, 0.062, 0); if (!s.hide && u === 2) for (let q = 0; q < 9; q++) k.ball(0.035, 0x7d6a48, -0.8 + q * 0.2, y(-0.8 + q * 0.2) + 0.05, 0.05 * ((q % 3) - 1)).scale.set(1.6, 0.35, 1);
      for (let q = -0.8; q <= 0.81; q += 0.4) k.box(0.12, y(q) - 0.02, 0.5, 0xb59c6d, q, (y(q) - 0.02) / 2, 0); k.box(2.2, 0.02, 1.2, 0x9db27a, 0, -0.01, 0); mensch(k, 0.75, 0, 0.46, 0.2); if (!s.hide) { const L = 0.08 + 0.32 * Z.kanalV(i); k.arrow(V(-0.3, y(-0.3) + 0.22, 0), V(-0.3 + L, y(-0.3 + L) + 0.22, 0), 0.012, 0x2f6fae); k.label(V(-0.3 + L / 2, y(0) + 0.3, 0), nz(Z.kanalV(i), 2) + ' m/s'); } k.label(V(0.7, y(0.7) + 0.3, -0.25), T(L3('Gefälle stark übertrieben', '坡度大大夸张', 'gradient greatly exaggerated'))); return;
    }
    if (s.teil === 'tal') {
      const m = 0.0125, hk = s.hide ? SOLL : s.hk, H = x => boden(x) * m; k.slab(H, () => 0, -1.1, 1.1, (x, y) => ({ x, y }), -0.45, 0.45, 0xa9b37c); const fl = k.box(0.24, 0.012, 0.9, 0x3f8fc4, 0, 0.006 + H(0), 0); fl.renderOrder = 2;
      const top = hk * m, teil = 0.14, stock = [0, 0.42 * top, 0.82 * top]; for (let e = 0; e < 3; e++) { const y0 = stock[e], y1 = e < 2 ? stock[e + 1] : top, t = 0.1 - e * 0.022, d = e === 2 ? teil / 2 : teil; for (let x = -0.56; x <= 0.561; x += d) { const g0 = Math.max(y0, H(x) - 0.01), r = d / 2 - (e === 2 ? 0.012 : 0.02); if (y1 - g0 > 0.03) k.box(e === 2 ? 0.024 : 0.04, y1 - g0 - 0.012, t, STEIN, x, (g0 + y1 - 0.012) / 2, 0); const mx = x + d / 2; if (mx < 0.56 && H(mx) < y1 - r - 0.03 && H(x) < y1 - 0.02 && H(x + d) < y1 - 0.02) bogen(k, mx, y1 - r - 0.026, 0, r, 0.012, t, STEIN); } k.box(1.16, 0.014, t + 0.012, 0xc4aa78, 0, y1 - 0.007, 0); }
      k.box(1.16, 0.026, 0.05, STEIN, 0, top + 0.013, 0); [-1, 1].forEach(q => { k.box(0.52, 0.03, 0.05, STEIN, q * 0.83, SOLL * m + 0.02, 0.0); k.box(0.52, 0.006, 0.03, 0x3f8fc4, q * 0.83, SOLL * m + 0.037, 0); }); const c = lage(hk); if (!s.hide) { if (c <= 0) k.box(1.16, 0.006, 0.03, 0x3f8fc4, 0, top + 0.029, 0); k.label(V(0, top + 0.05, 0), nz(hk) + ' m'); if (c) k.box(0.03, 0.12, 0.08, 0xc44832, c < 0 ? 0.575 : -0.575, (top + SOLL * m) / 2 + 0.03, 0); } k.label(V(-0.95, SOLL * m + 0.06, 0), T(L3('von der Quelle', '来自水源', 'from the spring'))); k.label(V(0.95, SOLL * m + 0.06, 0), T(L3('zur Stadt', '通往城市', 'to the town'))); return;
    }
    k.box(2.2, 0.02, 1.3, 0xcdbb95, 0, -0.01, 0); k.cyl(0.3, 0.24, STEIN, -0.65, 0.12, -0.15, 40); k.cyl(0.26, 0.245, 0x3f8fc4, -0.65, 0.124, -0.15, 40); k.label(V(-0.65, 0.3, -0.15), T(L3('Verteilerbecken', '分水池', 'distribution basin')));
    [[0.02, L3('Brunnen', '喷泉', 'fountains')], [0.38, L3('Thermen', '浴场', 'baths')], [0.74, L3('Häuser', '住宅', 'houses')]].forEach(([x, n], i) => { k.rod(V(-0.42, 0.05, -0.2 + i * 0.08), V(x, 0.05, -0.38), 0.018, 0x8a8f94); if (i === 0) { k.cyl(0.11, 0.06, STEIN, x, 0.03, -0.42); k.cyl(0.09, 0.062, 0x3f8fc4, x, 0.031, -0.42); k.cyl(0.02, 0.16, STEIN, x, 0.08, -0.42); } else if (i === 1) { k.box(0.26, 0.14, 0.2, 0xe8d9bc, x, 0.07, -0.45); k.ball(0.09, 0xa8492c, x, 0.14, -0.45); } else for (let q = 0; q < 3; q++) { k.box(0.09, 0.1, 0.1, 0xe8d9bc, x - 0.1 + q * 0.11, 0.05, -0.45); k.box(0.1, 0.02, 0.11, 0xa8492c, x - 0.1 + q * 0.11, 0.11, -0.45); } k.label(V(x, 0.2, -0.42), T(n)); });
    if (s.hide) return; const e = Math.round(liter(s.ew) / 50); for (let i = 0; i < e; i++) k.cyl(0.026, 0.05, 0x2f6fae, -0.15 + (i % 10) * 0.062, 0.025 + 0.052 * Math.floor(i / 20), 0.15 + (Math.floor(i / 10) % 2) * 0.065, 14); mensch(k, -0.3, 0, 0.2, 0.17); k.label(V(0.15, 0.16, 0.2), T(L3('für einen Menschen am Tag (je 50 l)', '一个人一天的水（每桶 50 升）', 'for one person a day (50 l each)')));
  }
};
window.Sims = window.Sims || {};
window.Sims.aquaedukt3d = makeSim({ modell });
