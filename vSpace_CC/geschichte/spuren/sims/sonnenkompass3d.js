/* A sun compass – lesson HS-B04, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'schatten' (dat 'maerz' | 'juni', h hour 8…16) | 'drehen' (dr turn of the disc −60…60° step 10) | 'spaeter' (tage 0…30 step 5)
   seen 's:<dat>:<h>' · 'd:<dr>' · 't:<tage>'. numbers from geschichte/shared/zahlen.js. Registers window.Sims.sonnenkompass3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch, gruppe } from '../../shared/figuren.js';
const w = x => s => s.teil === x, PI = Math.PI;
const DAT = { maerz: L3('Frühlingsanfang', '春分', 'start of spring'), juni: L3('Sommersonnenwende', '夏至', 'summer solstice') }, EPS = { maerz: 0, juni: 23.44 }, M = 0.17, C = Math.tan(Z.sonnenBreite * Z.RAD), RS = 0.72;
const dekl = s => (s.teil === 'schatten' ? EPS[s.dat] : s.teil === 'spaeter' ? Z.deklTage(s.tage) : 0), uhr = s => (s.teil === 'schatten' ? s.h : 9);
const modell = {
  cam: [V(0, 1.45, 1.35), V(0, 0.08, 0)], schem: L3('Die Scheibe von oben', '从上往下看圆盘', 'The disc from above'),
  init: { teil: 'schatten', dat: 'maerz', h: 12, dr: -60, tage: 0 },
  ctl: { dat: { t: 'seg', label: L3('Tag', '日期', 'Day'), opts: Object.entries(DAT), vis: w('schatten') }, h: { t: 'sl', min: 8, max: 16, step: 1, fmt: v => fill(L3('{h} Uhr', '{h} 点', '{h}:00'), { h: v }), label: L3('Sonnenzeit', '太阳时', 'Solar time'), vis: w('schatten') }, dr: { t: 'sl', min: -60, max: 60, step: 10, fmt: v => nz(v, 0) + '°', label: L3('Scheibe drehen', '转动圆盘', 'Turn the disc'), vis: w('drehen') }, tage: { t: 'sl', min: 0, max: 30, step: 5, fmt: v => fill(L3('{n} Tage', '{n} 天', '{n} days'), { n: v }), label: L3('Tage nach dem Ritzen der Linie', '刻线之后过了多少天', 'Days after the line was scratched'), vis: w('spaeter') } },
  see: s => (s.hide ? [] : s.teil === 'schatten' ? [`s:${s.dat}:${s.h}`] : s.teil === 'drehen' ? ['d:' + s.dr] : ['t:' + s.tage]),
  ro(s) {
    if (s.teil === 'schatten') { const p = Z.schatten(s.h, dekl(s)); return fill(L3('Die Sonne steht {a}° hoch. Der Schatten ist {l}-mal so lang wie der Stift.', '太阳高度 {a}°。影长是针长的 {l} 倍。', 'The Sun stands {a}° high. The shadow is {l} times as long as the pin.'), { a: nz(Z.sonneAn(s.h, dekl(s)).h, 0), l: nz(Math.hypot(...p), 1) }); }
    if (s.teil === 'drehen') return T(s.dr === 0 ? L3('Die Schattenspitze liegt auf der Linie. Die Kerbe zeigt genau nach Norden.', '影尖正好落在线上。缺口正指北方。', 'The tip of the shadow lies on the line. The notch points exactly north.') : L3('Die Schattenspitze liegt neben der Linie.', '影尖没有落在线上。', 'The tip of the shadow lies beside the line.'));
    const e = Z.kompassFehler(s.tage); return isNaN(e) ? T(L3('Der Schatten ist zu kurz und erreicht die Linie gar nicht mehr.', '影子太短，已经够不到那条线了。', 'The shadow is too short and no longer reaches the line at all.')) : fill(L3('Die Kerbe zeigt {e}° neben Norden. Auf 100 km Fahrt sind das {k} km.', '缺口偏离正北 {e}°。航行 100 km，就偏 {k} km。', 'The notch points {e}° away from north. Over 100 km of sailing that is {k} km.'), { e: nz(Math.abs(e), 0), k: nz(100 * Math.sin(Math.abs(e) * Z.RAD), 0) });
  },
  lage(s) { const p = Z.schatten(uhr(s), dekl(s)), e = s.teil === 'spaeter' ? Z.kompassFehler(s.tage) : 0; return { p, dreh: s.teil === 'drehen' ? s.dr : isNaN(e) ? 0 : e || 0 }; },
  linie: s => { const d = s.teil === 'schatten' ? EPS[s.dat] : 0, P = []; for (let h = 7; h <= 17.01; h += 0.1) { if (Z.sonneAn(h, d).h < 5) continue; const q = Z.schatten(h, d); if (Math.hypot(...q) * M < RS - 0.03) P.push(q); } return P; },
  draw(s, g) {
    const { p, dreh } = modell.lage(s), f = 17, X = 170, Y = 100, r = -dreh * Z.RAD, R = ([x, y]) => [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)], S = q => [X + q[0] * f, Y - q[1] * f]; g.s.el('circle', { cx: X, cy: Y, r: RS / M * f, style: 'fill:#d9b98a;stroke:#6a4527;stroke-width:2' }); if (s.hide) { g.tx(170, 108, '?', 30, 'middle', COL.red, 700); return; }
    g.path(modell.linie(s).map(q => S(R(q))), `stroke:${COL.red};stroke-width:2.4`); const N = S(R([0, RS / M])), N2 = S(R([0, RS / M - 0.8])); g.line(...N, ...N2, 'stroke:#1b1b1b;stroke-width:4'); g.line(X, Y, ...S(p), 'stroke:#1b1b1b;stroke-width:2.6'); g.dot(...S(p), COL.blue, 4.5); g.dot(X, Y, '#1b1b1b', 3); g.line(268, 60, 268, 28, 'stroke:var(--text);stroke-width:2'); g.poly([[263, 32], [273, 32], [268, 20]], 'fill:var(--text)'); g.tx(268, 76, T(L3('Nord', '北', 'north')), 11, 'middle', 'var(--text)', 700);
  },
  build(s, k) {
    const { p, dreh } = modell.lage(s), y = 0.075; k.box(2.4, 0.02, 1.7, 0x3f7fa8, 0, -0.004, 0); const D = gruppe(k, k.cyl(RS, 0.06, 0xc99f68, 0, 0.04, 0, 72)); D.rotation.y = -dreh * Z.RAD; if (!s.hide) { const l = k.tube(modell.linie(s).map(q => V(q[0] * M, y, -q[1] * M)), 0.007, 0xc44832); l.castShadow = false; D.add(l); } D.add(k.box(0.03, 0.07, 0.1, 0x2a2018, 0, 0.042, -RS + 0.045));
    k.cyl(0.012, M, 0x4a4a4a, 0, y + M / 2, 0, 12); k.arrow(V(1.02, 0.02, 0.1), V(1.02, 0.02, -0.35), 0.014, 0xffffff); k.label(V(1.02, 0.1, -0.48), T(L3('Nord', '北', 'North'))); if (s.hide) return;
    const e = V(p[0] * M, y + 0.003, -p[1] * M); const sch = k.rod(V(0, y + 0.002, 0), e, 0.006, 0x1b1b1b); sch.castShadow = false; k.ball(0.018, 0x2f6fae, e.x, e.y, e.z); const top = V(0, y + M, 0), r = top.clone().sub(e).normalize(); k.rod(top, top.clone().addScaledVector(r, 0.55), 0.004, 0xf2b632); k.ball(0.055, 0xf2b632, ...top.clone().addScaledVector(r, 0.6).toArray()); if (s.teil === 'spaeter' && s.tage && !isNaN(Z.kompassFehler(s.tage))) { const q = -dreh * Z.RAD; k.label(V(-Math.sin(q) * 0.88, 0.14, -Math.cos(q) * 0.88), nz(Math.abs(dreh), 0) + '°'); }
  }
};
window.Sims = window.Sims || {};
window.Sims.sonnenkompass3d = makeSim({ modell });
