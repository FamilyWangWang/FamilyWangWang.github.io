/* Roman frontier (Limes) – lesson HA-B04, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'sicht' (huegel 0…20 m, oben: tower on the hill) | 'kette' (km 5…30, sek seconds per tower '15' | '30' | '60' | '120') | 'dicht' (abst 200…1200 m)
   seen 's:<huegel>:<0|1>' · 'k:<km>:<sek>' · 'd:<abst>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.limes3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch, stumpf } from '../../shared/figuren.js';
const w = x => s => s.teil === x, AUGE = 8, HOLZ = 0x7a5230, frei = s => s.oben || Z.frei(AUGE, s.huegel);
const zeit = s => Z.signal(s.km, 500, +s.sek), zahl = d => Math.round(Z.LIMES.km * 1000 / d);
/** watchtower: base at y, height h to the gallery */
function turm(k, x, y, z, h, feuer) { const b = h * 0.24; k.box(2 * b, h, 2 * b, 0xe6dcc4, x, y + h / 2, z); k.box(2.9 * b, h * 0.035, 2.9 * b, HOLZ, x, y + h * 0.8, z); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([p, q], i, A) => { const [p2, q2] = A[(i + 1) % 4]; k.rod(V(x + p * 1.4 * b, y + h * 0.92, z + q * 1.4 * b), V(x + p2 * 1.4 * b, y + h * 0.92, z + q2 * 1.4 * b), h * 0.012, HOLZ); }); stumpf(k, 1.45 * b, 0.001, h * 0.3, 0xa8492c, x, y + h, z); if (feuer) { k.rod(V(x + b, y + h * 0.88, z + b), V(x + 2.2 * b, y + h * 1.02, z + 1.6 * b), h * 0.018, HOLZ); k.ball(h * 0.09, k.mat(0xff7a1f, { emissive: 0xff6a10, emissiveIntensity: 1 }), x + 2.25 * b, y + h * 1.08, z + 1.65 * b); } }
const modell = {
  cam: [V(0.3, 0.95, 2.35), V(0, 0.2, 0)], schem: s => (s.teil === 'sicht' ? L3('Sehen sich die Türme?', '两座塔互相看得见吗？', 'Can the towers see each other?') : s.teil === 'kette' ? L3('Zeit bis zum Kastell', '消息传到兵营的时间', 'Time to the fort') : L3('Zahl der Türme', '塔的数量', 'Number of towers')),
  init: { teil: 'sicht', huegel: 0, oben: false, km: 20, sek: '30', abst: 1200 },
  ctl: { huegel: { t: 'sl', min: 0, max: 20, step: 4, fmt: v => nz(v) + ' m', label: L3('Höhe des Hügels', '小山的高度', 'Height of the hill'), vis: w('sicht') }, oben: { t: 'tog', label: L3('Dritter Turm auf dem Hügel', '在山上再建一座塔', 'Third tower on the hill'), vis: w('sicht') }, km: { t: 'sl', min: 5, max: 30, step: 5, fmt: v => nz(v) + ' km', label: L3('Weg bis zum Kastell', '到兵营的距离', 'Distance to the fort'), vis: w('kette') }, sek: { t: 'seg', many: true, label: L3('Sekunden pro Turm', '每座塔用的秒数', 'Seconds per tower'), opts: ['15', '30', '60', '120'].map(v => [v, v]), vis: w('kette') }, abst: { t: 'sl', min: 200, max: 1200, step: 200, fmt: v => nz(v, 0) + ' m', label: L3('Abstand der Türme', '塔与塔的距离', 'Distance between towers'), vis: w('dicht') } },
  see: s => (s.hide ? [] : s.teil === 'sicht' ? [`s:${s.huegel}:${s.oben ? 1 : 0}`] : s.teil === 'kette' ? [`k:${s.km}:${s.sek}`] : ['d:' + s.abst]),
  ro(s) {
    if (s.teil === 'sicht') return T(s.oben ? L3('Der Turm auf dem Hügel gibt das Zeichen weiter.', '山上的塔把信号传下去。', 'The tower on the hill passes the signal on.') : frei(s) ? L3('Freie Sicht: Das Feuerzeichen kommt an.', '视线畅通：火光信号能传到。', 'Clear view: the fire signal arrives.') : L3('Der Hügel verdeckt die Sicht. Das Zeichen kommt nicht an.', '小山挡住视线，信号传不到。', 'The hill blocks the view. The signal does not arrive.'));
    if (s.teil === 'kette') return fill(L3('{n} Türme geben weiter: {t} Minuten. Ein Reiter braucht {r} Minuten.', '{n} 座塔接力：{t} 分钟。骑手要 {r} 分钟。', '{n} towers pass it on: {t} minutes. A rider needs {r} minutes.'), { n: s.km * 2, t: nz(zeit(s), 1), r: nz(Z.reiter(s.km), 0) });
    return fill(L3('Alle {a} m ein Turm: {n} Türme auf 550 km, {m} Soldaten bei fünf pro Turm.', '每 {a} m 一座塔：550 km 要 {n} 座；每塔五人，共 {m} 名士兵。', 'A tower every {a} m: {n} towers on 550 km, {m} soldiers with five per tower.'), { a: nz(s.abst, 0), n: nz(zahl(s.abst), 0), m: nz(zahl(s.abst) * 5, 0) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'sicht') { const X = x => 170 + x * 150, Y = h => 150 - h * 4, p = []; for (let i = 0; i <= 80; i++) { const x = -1 + i / 40; p.push([X(x), Y(s.huegel * Math.exp(-((x / 0.33) ** 2)))]); } const f = frei(s); if (s.oben) { g.line(X(-0.85), Y(AUGE), X(0), Y(s.huegel + AUGE), `stroke:${COL.green};stroke-width:2`); g.line(X(0), Y(s.huegel + AUGE), X(0.85), Y(AUGE), `stroke:${COL.green};stroke-width:2`); } else g.line(X(-0.85), Y(AUGE), X(0.85), Y(AUGE), `stroke:${f ? COL.green : COL.red};stroke-width:2;stroke-dasharray:6 4`); g.poly([...p, [X(1), 172], [X(-1), 172]], 'fill:#7f9a5a'); [-0.85, 0.85, ...(s.oben ? [0] : [])].forEach(x => g.rect(X(x) - 6, Y((x ? 0 : s.huegel) + AUGE), 12, AUGE * 4, 'fill:var(--muted)')); g.tx(170, 16, T(L3('Augenhöhe auf dem Turm: 8 m', '塔上眼睛高度：8 m', 'eye level on the tower: 8 m')), 10); return; }
    if (s.teil === 'kette') { const m = 90, B = [[L3('Feuerzeichen', '火光信号', 'fire signals'), zeit(s), COL.gold], [L3('Reiter, 20 km/h', '骑手，20 km/h', 'rider, 20 km/h'), Z.reiter(s.km), COL.blue]]; B.forEach(([n, t, c], i) => { const y = 44 + i * 62; g.tx(20, y, T(n), 11, 'start', 'var(--text)', 700); g.rect(20, y + 8, Math.min(250, t / (m * 1.4) * 250), 18, 'fill:' + c); g.tx(26 + Math.min(250, t / (m * 1.4) * 250), y + 21, nz(t, 1) + ' min', 11, 'start', 'var(--text)', 700); }); return; }
    const a = g.axes({ x0: 0, x1: 1300, y0: 0, y1: 3000, xs: [0, 200, 400, 600, 800, 1000, 1200], ys: [0, 1000, 2000, 3000], xl: 'm', yl: T(L3('Türme', '塔数', 'towers')) }); a.fn(d => Z.LIMES.km * 1000 / d, COL.blue, 2.4, 185, 1300); a.dot(s.abst, zahl(s.abst), COL.gold, 5.5);
  },
  build(s, k) {
    const pal = (x0, x1, z, H) => { const n = Math.round((x1 - x0) / 0.032); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; k.cyl(0.011, 0.09, 0x8a6238, x, H(x) + 0.045, z, 7); } };
    if (s.teil === 'sicht') {
      const m = 0.026, hh = s.hide ? 12 : s.huegel, H = x => 0.03 + hh * m * Math.exp(-((x / 0.33) ** 2)); k.slab(H, () => 0, -1.1, 1.1, (x, y) => ({ x, y }), -0.4, 0.4, 0x8fa866, 120); pal(-1.08, 1.08, -0.3, H); const f = frei(s), a = V(-0.85, 0.03 + AUGE * m, 0.06), b = V(0.85, 0.03 + AUGE * m, 0.06);
      turm(k, -0.85, H(-0.85), 0, 0.26, true); turm(k, 0.85, H(0.85), 0, 0.26, !s.hide && f); if (s.oben && !s.hide) { turm(k, 0, H(0) - 0.01, 0, 0.26, true); const c = V(0, H(0) + AUGE * m, 0.06); k.rod(a, c, 0.005, 0x2e8a6e); k.rod(c, b, 0.005, 0x2e8a6e); }
      else if (!s.hide) { if (f) k.rod(a, b, 0.005, 0x2e8a6e); else { let q = -0.85; while (q < 0 && H(q) < a.y) q += 0.005; k.rod(a, V(q, a.y, 0.06), 0.005, 0xc44832); k.ball(0.022, 0xc44832, q, a.y, 0.06); } } return;
    }
    if (s.teil === 'kette') {
      k.box(2.3, 0.02, 1.3, 0x8fa866, 0, -0.01, 0); const n = s.hide ? 5 : 2 + s.km / 5, x = i => -1 + 1.75 * i / n; for (let i = 0; i < n; i++) { turm(k, x(i), 0, -0.25, 0.24, !s.hide); if (i) k.rod(V(x(i - 1), 0.22, -0.2), V(x(i), 0.22, -0.2), 0.0035, 0xe89a3a); } pal(-1.12, 1.12, -0.5, () => 0);
      k.box(0.4, 0.09, 0.05, 0xb9ab90, 0.92, 0.045, -0.2); k.box(0.4, 0.09, 0.05, 0xb9ab90, 0.92, 0.045, 0.2); [0.72, 1.12].forEach(q => k.box(0.05, 0.13, 0.44, 0xb9ab90, q, 0.065, 0)); k.box(0.14, 0.09, 0.2, 0xa8492c, 0.92, 0.045, 0); k.label(V(0.92, 0.18, 0), T(L3('Kastell', '兵营', 'fort')));
      k.box(1.6, 0.006, 0.1, 0xc7b083, -0.2, 0.003, 0.32); const u = s.hide ? 0 : Math.min(1, zeit(s) / Z.reiter(s.km)), rx = -0.95 + 1.5 * u; k.box(0.11, 0.045, 0.04, 0x6b4226, rx, 0.08, 0.32); [-0.04, 0.04].forEach(q => [-0.012, 0.012].forEach(p => k.cyl(0.007, 0.06, 0x5a3620, rx + q, 0.03, 0.32 + p, 8))); k.rod(V(rx + 0.05, 0.09, 0.32), V(rx + 0.085, 0.14, 0.32), 0.012, 0x6b4226); k.ball(0.018, 0x6b4226, rx + 0.1, 0.142, 0.32); mensch(k, rx - 0.01, 0.1, 0.32, 0.1, 0xa33a2a);
      if (!s.hide) k.label(V(rx, 0.24, 0.32), T(u >= 1 ? L3('Der Reiter ist schon da.', '骑手已经到了。', 'The rider is already there.') : L3('Reiter, wenn das Zeichen ankommt', '信号到达时骑手的位置', 'rider when the signal arrives'))); k.label(V(-0.4, 0.4, -0.25), T(L3('gezeichnet: nur einige Türme', '图中只画了几座塔', 'only some towers are drawn'))); return;
    }
    k.box(2.3, 0.02, 1.1, 0x8fa866, 0, -0.01, 0); pal(-1.12, 1.12, -0.3, () => 0); const d = (s.hide ? 1200 : s.abst) / 2400 * 2.2, n = Math.floor(2.2001 / d); for (let i = 0; i <= n; i++) { const x = -1.1 + i * d; turm(k, x, 0, -0.1, 0.17, false); if (!s.hide) for (let q = 0; q < 5; q++) mensch(k, x - 0.05 + q * 0.025, 0, 0.12 + (q % 2) * 0.03, 0.05, 0xa33a2a); } k.arrow(V(-1.1, 0.02, 0.38), V(1.1, 0.02, 0.38), 0.006, 0x4a4a4a); k.label(V(0, 0.05, 0.4), T(L3('ein Stück von 2400 m', '2400 m 长的一段', 'a stretch of 2400 m')));
  }
};
window.Sims = window.Sims || {};
window.Sims.limes3d = makeSim({ modell });
