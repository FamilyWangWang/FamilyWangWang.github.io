/* A mountain and its contour lines – lesson D-B01, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'flut' (water rises in the tank, every 50 m the shore is drawn on the map) | 'weg' (walk from the summit to sea level)
   flut: pegel 0…250 m, step 50        seen 'h:<pegel>'
   weg:  richt 0…345° (north = 0, clockwise), step 15   seen 'r:<richt>'
   mountain: summit 300 m; h = 150·(1 + cos(π·r/R)), R(φ) = foot of the mountain: 600 m in the east, 1500 m in the west, a valley in the north-west
   slope of a way = height difference : horizontal distance.  Registers window.Sims.karte3d(init). */
import { THREE, T, L3, V, COL, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief } from '../../shared/relief.js';
export const GIPFEL = 300, fuss = a => { const r = a * Math.PI / 180, d = ((a - 315 + 540) % 360) - 180; return 1050 - 450 * Math.sin(r) + 200 * Math.cos(r) ** 2 - 380 * Math.exp(-((d / 13) ** 2)); }; // a = compass angle
export const rad = (a, h) => fuss(a) * Math.acos(Math.min(1, Math.max(-1, h / 150 - 1))) / Math.PI, prozent = a => GIPFEL / fuss(a) * 100;
const hh = (x, y) => { const r = Math.hypot(x, y), R = fuss((Math.atan2(x, y) * 180 / Math.PI + 360) % 360); return r >= R ? 0 : 150 * (1 + Math.cos(Math.PI * r / R)); }; // x east, y north in m
const WIND = [L3('Norden', '北', 'north'), L3('Nordosten', '东北', 'north-east'), L3('Osten', '东', 'east'), L3('Südosten', '东南', 'south-east'), L3('Süden', '南', 'south'), L3('Südwesten', '西南', 'south-west'), L3('Westen', '西', 'west'), L3('Nordwesten', '西北', 'north-west')];
const flut = s => s.teil === 'flut', M = 0.00049, HM = 0.0013, OX = 0.22, linie = (h, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const a = i / n * 360, r = rad(a, h), q = a * Math.PI / 180; return [r * Math.sin(q), r * Math.cos(q)]; });
const modell = {
  cam: [V(0.35, 1.5, 1.8), V(0, 0.16, 0.02)], schem: L3('Karte: der Berg von oben', '地图：从上面看这座山', 'Map: the mountain from above'),
  init: { teil: 'flut', pegel: 0, richt: 0, alle: false },
  flags: ['hideP'],
  ctl: {
    pegel: { t: 'sl', min: 0, max: 250, step: 50, fmt: v => v + ' m', label: L3('Wasserstand', '水位', 'Water level'), vis: flut },
    richt: { t: 'sl', min: 0, max: 345, step: 15, fmt: v => v + '°' + (v % 45 ? '' : ' ' + T(WIND[v / 45])), label: L3('Richtung des Weges (0° = Norden)', '下山方向（0° = 北）', 'Direction of the path (0° = north)'), vis: s => !flut(s) }
  },
  see: s => (s.hide ? [] : [flut(s) ? 'h:' + s.pegel : 'r:' + s.richt]),
  ro: s => (flut(s) ? fill(L3('Wasserstand {h} m: Die Uferlinie verbindet alle Punkte in {h} m Höhe', '水位 {h} m：岸线连接所有高 {h} m 的点', 'water level {h} m: the shoreline joins all points at a height of {h} m'), { h: s.pegel })
    : s.hideP ? '' : fill(L3('vom Gipfel zum Meer: 300 m hinunter auf {l} m waagerechter Strecke · Gefälle {p} %', '从山顶到海边：水平距离 {l} m，下降 300 m · 坡度 {p} %', 'from the summit to the sea: 300 m down over {l} m of horizontal distance · gradient {p} %'), { l: sg(fuss(s.richt)), p: sg(prozent(s.richt)) })),
  draw(s, g) {
    const X = x => 190 + x * 0.066, Y = y => 90 - y * 0.066; g.rect(74, 4, 192, 172, 'fill:var(--line);opacity:.22'); const da = h => !flut(s) || (!s.hide && s.seen.includes('h:' + h)) || s.alle;
    for (let h = 0; h <= 250; h += 50) if (da(h)) { g.path(linie(h).map(p => [X(p[0]), Y(p[1])]), `stroke:${h === 0 ? COL.blue : '#9a5a2a'};stroke-width:${h % 100 ? 1.1 : 1.9}`); if (h % 100 === 0) { const p = linie(h)[75]; g.tx(X(p[0]) - 2, Y(p[1]) + 8, h + '', 7.5, 'end', h ? '#9a5a2a' : COL.blue, 700); } }
    g.poly([[X(0), Y(0) - 4], [X(0) - 3.5, Y(0) + 3], [X(0) + 3.5, Y(0) + 3]], 'fill:var(--text)'); g.tx(X(0) + 6, Y(0) - 4, '300', 7.5, 'start', 'var(--text)', 700); g.line(252, 32, 252, 14, 'stroke:var(--text);stroke-width:1.4'); g.poly([[252, 9], [249, 16], [255, 16]], 'fill:var(--text)'); g.tx(259, 17, T(L3('N', '北', 'N')), 8, 'middle', 'var(--text)', 700);
    g.line(82, 168, 82 + 33, 168, 'stroke:var(--text);stroke-width:2'); g.tx(99, 163, '500 m', 8, 'middle', 'var(--text)');
    if (!flut(s) && !s.hide) { const q = s.richt * Math.PI / 180, R = fuss(s.richt); g.line(X(0), Y(0), X(R * Math.sin(q)), Y(R * Math.cos(q)), `stroke:${COL.red};stroke-width:2.2`); g.s.el('circle', { cx: X(R * Math.sin(q)), cy: Y(R * Math.cos(q)), r: 3, style: 'fill:' + COL.red }); }
  },
  build(s, k) {
    const U = 0.06, H = (x, z) => U + hh((x - OX) / M, -z / M) * HM, x0 = -0.62, x1 = 0.62, z0 = -0.65, z1 = 0.65;
    relief(k, { x0, x1, z0, z1, nx: 120, nz: 124, H, y0: 0.012, side: 0x9a8468, color: (x, z, y) => { const h = (y - U) / HM; return h < 1 ? 0xd8c690 : h > 235 ? 0x9b8f80 : h > 130 ? 0x86a055 : 0x6f9c4c; } });
    const ring = h => k.tube(linie(h).map(p => V(OX + p[0] * M, U + h * HM + 0.002, -p[1] * M)), h % 100 ? 0.004 : 0.006, k.mat(h ? 0x7a3f16 : 0x2468a8));
    for (let h = 0; h <= 250; h += 50) if (!flut(s) || s.alle || (!s.hide && s.seen.includes('h:' + h))) ring(h);
    if (flut(s)) { const w = s.hide ? 0 : s.pegel, y = U + w * HM; if (w) { const o = k.box(x1 - x0 + 0.004, y - U, z1 - z0 + 0.004, k.glass(0x3f86c9, 0.42), 0, (y + U) / 2, 0); o.receiveShadow = false; } const e = k.glass(0xbfe0f0, 0.14), hg = 0.5; [[0, z1 + 0.008, 1.26, 0.01], [0, z0 - 0.008, 1.26, 0.01]].forEach(([x, z, a, b]) => k.box(a, hg, b, e, x, hg / 2, z)); [x0 - 0.008, x1 + 0.008].forEach(x => k.box(0.01, hg, 1.31, e, x, hg / 2, 0)); }
    k.label(V(OX, U + 300 * HM + 0.01, 0), T(L3('Gipfel 300 m', '山顶 300 m', 'summit 300 m')));
    if (!flut(s) && !s.hide) { const q = s.richt * Math.PI / 180, R = fuss(s.richt), P = Array.from({ length: 41 }, (_, i) => { const r = R * i / 40, x = r * Math.sin(q), y = r * Math.cos(q); return V(OX + x * M, U + hh(x, y) * HM + 0.007, -y * M); }); k.tube(P, 0.009, 0xd2392b); k.ball(0.02, 0xd2392b, P[40].x, P[40].y + 0.01, P[40].z); }
    k.label(V(x0 + 0.05, 0.08, 0.1), T(L3('Westen', '西', 'west'))); k.label(V(x1 - 0.03, 0.08, 0.1), T(L3('Osten', '东', 'east'))); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.karte3d = makeSim({ modell });
