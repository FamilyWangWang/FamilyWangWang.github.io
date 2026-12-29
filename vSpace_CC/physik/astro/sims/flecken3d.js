/* Sunspots – lesson U-B09, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'drehen' (tag 0…30 days; three marks at latitudes 0°, 30°, 60°) | 'fleck' (nur look at the spot alone) | 'zyklus' (jahr 2000…2024)
   seen 't:<tag>' · 'n:<0|1>' · 'j:<jahr>'      numbers from weltraum.js
   Registers window.Sims.flecken3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { gruppe, hinein } from '../../../technik/shared/teile.js';
import * as W from './weltraum.js';
import { weltall } from './raum.js';
const w = x => s => s.teil === x, uhr = { t: 0 }, PI = Math.PI, BR = [0, 30, 60], F = [0xd23b2a, 0x2f6fae, 0x35b36a], FC = [COL.red, COL.blue, COL.green];
const modell = {
  cam: [V(0, 0.75, 2.1), V(0, 0.6, 0)], schem: s => (s.teil === 'drehen' ? L3('Wie weit gedreht?', '转了多少？', 'How far turned?') : s.teil === 'fleck' ? L3('Temperatur an der Oberfläche', '表面温度', 'Temperature at the surface') : L3('Sonnenflecken je Jahr', '各年的太阳黑子数', 'Sunspots per year')),
  init: { teil: 'drehen', tag: 0, nur: false, jahr: 2000 },
  ctl: { tag: { t: 'sl', min: 0, max: 30, step: 1, fmt: v => `${v}`, label: L3('Tage', '天数', 'Days'), vis: w('drehen') }, nur: { t: 'tog', label: L3('Übrige Sonne abdecken', '遮住太阳的其余部分', 'Cover the rest of the Sun'), vis: w('fleck') }, jahr: { t: 'sl', min: 2000, max: 2024, step: 2, fmt: v => String(v), label: L3('Jahr', '年份', 'Year'), vis: w('zyklus') } },
  see: s => (s.hide ? [] : s.teil === 'drehen' ? ['t:' + s.tag] : s.teil === 'fleck' ? ['n:' + (s.nur ? 1 : 0)] : ['j:' + s.jahr]),
  ro(s) { if (s.teil === 'drehen') return fill(L3('Nach {t} Tagen: Äquator {a}, 30° Breite {b}, 60° Breite {c} Umdrehungen', '{t} 天后：赤道 {a} 圈，纬度 30° {b} 圈，纬度 60° {c} 圈', 'After {t} days: equator {a}, latitude 30° {b}, latitude 60° {c} turns'), { t: s.tag, a: nz(s.tag / W.umlauf(0), 2), b: nz(s.tag / W.umlauf(30), 2), c: nz(s.tag / W.umlauf(60), 2) }); if (s.teil === 'fleck') return s.nur ? T(L3('Allein am Himmel würde der Fleck hell leuchten.', '单独在天上，黑子也会很亮。', 'Alone in the sky the spot would shine brightly.')) : T(L3('Neben der heißeren Umgebung wirkt der Fleck schwarz. Der blaue Punkt ist die Erde im selben Maßstab.', '和更热的周围相比，黑子显得很黑。蓝点是同一比例的地球。', 'Next to the hotter surroundings the spot looks black. The blue dot is the Earth on the same scale.')); return fill(L3('{j}: im Mittel {n} Flecken-Punkte', '{j} 年：平均黑子数 {n}', '{j}: sunspot number {n} on average'), { j: s.jahr, n: W.FLECKEN[s.jahr] }); },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'drehen') { const a = g.axes({ x0: 0, x1: 32, y0: 0, y1: 1.3, xs: [0, 10, 20, 30], ys: [0, 0.5, 1], xl: T(L3('Tage', '天', 'days')), yl: '' }); g.line(a.X(0), a.Y(1), a.X(32), a.Y(1), 'stroke:var(--line);stroke-dasharray:5 4'); BR.forEach((b, i) => { a.fn(x => x / W.umlauf(b), FC[i], 2.4); a.dot(s.tag, s.tag / W.umlauf(b), FC[i], 4.5); }); return; }
    if (s.teil === 'fleck') { [[L3('Oberfläche', '表面', 'surface'), 5500, COL.gold], [L3('Fleck', '黑子', 'spot'), 3700, COL.red], [L3('Glühdraht einer Lampe', '白炽灯丝', 'filament of a bulb'), 2500, COL.grey]].forEach(([n, v, c], i) => { const y = 24 + i * 50; g.tx(20, y, T(n), 11, 'start', 'var(--text)', 700); g.rect(20, y + 7, v / 5500 * 230, 18, 'fill:' + c); g.tx(28 + v / 5500 * 230, y + 21, `${nz(v, 0)} °C`, 11, 'start', 'var(--text)', 700); }); return; }
    const a = g.axes({ x0: 2000, x1: 2025, y0: 0, y1: 190, xs: [], ys: [0, 50, 100, 150], xl: '', yl: '' }), J = Object.keys(W.FLECKEN).map(Number).filter(j => s.seen.includes('j:' + j) || j === s.jahr); [2000, 2010, 2020].forEach(j => g.tx(a.X(j), 172, String(j), 10, 'middle', 'var(--muted)', 500)); J.length > 1 && g.path(J.map(j => [a.X(j), a.Y(W.FLECKEN[j])]), `stroke:${COL.gold};stroke-width:2`); J.forEach(j => a.dot(j, W.FLECKEN[j], j === s.jahr ? COL.red : COL.gold, j === s.jahr ? 5 : 3.5));
  },
  build(s, k) {
    uhr.t = 0; weltall(k); const R = s.teil === 'fleck' ? 0.62 : 0.55, y = 0.68, so = gruppe(k, 0, y, 0), auf = (b, l, r = R) => V(r * Math.cos(b) * Math.sin(l), r * Math.sin(b), r * Math.cos(b) * Math.cos(l)), hell = k.mat(0xffc93c, { emissive: 0xff9a10, emissiveIntensity: 0.55 }), fleck = (b, l, r, m1 = 0x1a0f08, m2 = 0x8a4a14) => [[r * 1.7, m2, 1.001], [r, m1, 1.004]].map(([q, m, f]) => { const p = auf(b, l, R * f), o = k.add(new THREE.CircleGeometry(q, 30), k.mat(m, { side: THREE.DoubleSide }), p.x, p.y, p.z); o.lookAt(p.clone().multiplyScalar(2)); return o; });
    if (s.teil === 'fleck' && s.nur && !s.hide) { hinein(so, k.add(new THREE.SphereGeometry(R, 64, 40), 0x0a0d12, 0, 0, 0), fleck(0.15, 0.1, 0.1, k.mat(0xffa040, { emissive: 0xff6a10, emissiveIntensity: 1, side: THREE.DoubleSide }), 0x0a0d12)); return null; }
    const ku = k.add(new THREE.SphereGeometry(R, 64, 40), hell, 0, 0, 0); ku.castShadow = false; hinein(so, ku);
    if (s.teil === 'fleck') { hinein(so, fleck(0.15, 0.1, 0.1)); k.ball(0.028, k.mat(0x3f8cd0, { emissive: 0x1f5c9a, emissiveIntensity: 0.6 }), 0.36, y + 0.12, R * 0.92); k.label(V(0.46, y + 0.24, R * 0.9), T(L3('Erde', '地球', 'Earth'))); if (s.hide) k.label(V(0, 1.4, 0), '?'); return null; }
    if (s.teil === 'zyklus') { const n = s.hide ? 0 : Math.round(W.FLECKEN[s.jahr] / 6); for (let i = 0; i < n; i++) hinein(so, fleck((i % 2 ? -1 : 1) * (0.12 + 0.38 * (i * 0.618 % 1)), -1.35 + 2.7 * (i * 0.414 % 1), 0.012 + 0.012 * (i * 0.77 % 1))); k.label(V(0, 1.38, 0), s.hide ? '?' : String(s.jahr)); return null; }
    BR.forEach((b, i) => { const g = gruppe(k, 0, 0, 0); hinein(g, fleck(b * PI / 180, 0, 0.035, F[i], 0xffffff)); hinein(so, g); g.rotation.y = s.hide ? 0 : s.tag / W.umlauf(b) * 2 * PI; }); k.rod(V(0, y - R - 0.12, 0), V(0, y + R + 0.12, 0), 0.006, 0x8793a0); if (s.hide) k.label(V(0.75, 1.2, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.flecken3d = makeSim({ modell });
