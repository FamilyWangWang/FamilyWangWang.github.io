/* Eratosthenes measures the Earth – lesson HS-C01, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'form' (erde 'flach' | 'rund') | 'weit' (km 0…2000) | 'fehler' (grad 6.2…8.2, st stadion '157.5' | '185' m)
   seen 'f:<erde>' · 'w:<km>' · 'e:<grad>:<st>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.eratosthenes3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
const w = x => s => s.teil === x, tausend = x => nz(Math.round(x / 100) * 100, 0), WI = s => (s.teil === 'weit' ? Z.mittagswinkel(s.km) : s.teil === 'fehler' ? s.grad : s.erde === 'rund' ? 7.2 : 0);
const modell = {
  cam: [V(0.55, 1.05, 2.2), V(0.02, 0.62, 0)], schem: L3('Stab von 1 m und sein Schatten am Mittag', '1 m 高的竿子和它的正午影子', 'Stick of 1 m and its shadow at noon'),
  init: { teil: 'form', erde: 'flach', km: 0, grad: 7.2, st: '157.5' },
  ctl: { erde: { t: 'seg', label: L3('Annahme', '假设', 'Assumption'), opts: [['flach', L3('Erde flach', '大地是平的', 'flat Earth')], ['rund', L3('Erde rund', '地球是圆的', 'round Earth')]], vis: w('form') }, km: { t: 'sl', min: 0, max: 2000, step: 400, fmt: v => nz(v, 0) + ' km', label: L3('Entfernung nach Norden von Syene', '从赛伊尼往北的距离', 'Distance north of Syene'), vis: w('weit') }, grad: { t: 'sl', min: 6.2, max: 8.2, step: 0.5, fmt: v => nz(v, 1) + '°', label: L3('Gemessener Winkel', '测得的角度', 'Angle measured'), vis: w('fehler') }, st: { t: 'seg', label: L3('Länge eines Stadions', '一“斯塔德”有多长', 'Length of one stadion'), opts: [['157.5', L3('157,5 m', '157.5 m', '157.5 m')], ['185', L3('185 m', '185 m', '185 m')]], vis: w('fehler') } },
  see: s => (s.hide ? [] : s.teil === 'form' ? ['f:' + s.erde] : s.teil === 'weit' ? ['w:' + s.km] : [`e:${s.grad}:${s.st}`]),
  ro(s) {
    const a = WI(s); if (s.teil === 'fehler') return fill(L3('360° : {a}° · 5000 = {u} Stadien, also etwa {k} km.', '360° ÷ {a}° × 5000 = {u} 斯塔德，约 {k} km。', '360° : {a}° · 5000 = {u} stadia, so about {k} km.'), { a: nz(a, 1), u: tausend(Z.umfangStadien(a)), k: tausend(Z.umfangKm(a, +s.st)) });
    return a ? fill(L3('Sonnenstrahl und Stab bilden einen Winkel von {a}°. Schatten: {l} cm.', '阳光与竿子的夹角是 {a}°。影长 {l} cm。', 'Sunray and stick form an angle of {a}°. Shadow: {l} cm.'), { a: nz(a, 1), l: nz(100 * Math.tan(a * Z.RAD), 1) }) : T(s.teil === 'form' ? L3('Beide Stäbe zeigen genau zur Sonne: kein Schatten, nirgends.', '两根竿子都正对太阳：哪儿都没有影子。', 'Both sticks point exactly at the Sun: no shadow anywhere.') : L3('Die Sonne steht genau über dem Stab: kein Schatten.', '太阳正在竿子上方：没有影子。', 'The Sun stands exactly above the stick: no shadow.'));
  },
  draw(s, g) {
    g.line(40, 150, 310, 150, 'stroke:var(--text);stroke-width:1.4'); g.line(110, 150, 110, 30, 'stroke:#8a6238;stroke-width:5'); g.tx(98, 92, '1 m', 11, 'end', 'var(--text)', 700); if (s.hide) { g.tx(200, 100, '?', 30, 'middle', COL.red, 700); return; }
    const a = WI(s), l = 120 * Math.tan(a * Z.RAD); g.line(110 - 28 * Math.tan(a * Z.RAD), 2, 110 + l, 150, `stroke:${COL.gold};stroke-width:2`); if (a) { g.line(110, 151, 110 + l, 151, 'stroke:var(--text);stroke-width:5'); g.tx(120 + l, 142, nz(100 * Math.tan(a * Z.RAD), 1) + ' cm', 11, 'start', 'var(--text)', 700); g.tx(122, 26, nz(a, 1) + '°', 12, 'start', COL.gold, 700); } else g.tx(130, 100, T(L3('kein Schatten', '没有影子', 'no shadow')), 11, 'start', 'var(--text)', 700);
  },
  build(s, k) {
    const flach = s.teil === 'form' && s.erde === 'flach', a = s.hide ? 0 : WI(s), strahl = (x, y) => k.arrow(V(x, 1.5, 0), V(x, y, 0), 0.006, 0xf2b632), stab = 0.24;
    if (s.hide && s.teil === 'form' || flach) { k.box(1.7, 0.08, 0.8, 0xd8b878, 0, 0.42, 0); [-0.35, 0.35].forEach(x => { k.rod(V(x, 0.46, 0), V(x, 0.46 + stab, 0), 0.014, 0x7a4a28); if (!s.hide) strahl(x, 0.46 + stab + 0.01); }); k.label(V(-0.35, 0.36, 0.42), T(L3('Alexandria', '亚历山大', 'Alexandria'))); k.label(V(0.35, 0.36, 0.42), T(L3('Syene', '赛伊尼', 'Syene'))); return; }
    const R = 0.72, c = V(0.18, 0.2, 0); const kugel = k.add(new THREE.CylinderGeometry(R, R, 0.5, 96), k.glass(0x6fa8c8, 0.5), c.x, c.y, 0); kugel.rotation.x = Math.PI / 2; const P = (g, r) => V(c.x - r * Math.sin(g * Z.RAD), c.y + r * Math.cos(g * Z.RAD), 0); k.ball(0.016, 0x333333, c.x, c.y, 0.26); k.rod(P(0, R), P(0, R + stab), 0.012, 0x7a4a28); k.label(V(c.x + 0.16, c.y + R + 0.02, 0.1), T(L3('Syene', '赛伊尼', 'Syene')));
    if (s.hide && s.teil === 'weit') { k.label(P(20, R + 0.1), '?'); return; } if (s.hide) return;
    strahl(c.x, c.y + R + stab + 0.01); [-0.6, -0.45, -0.3, 0.2, 0.4].forEach(x => { const y = c.y + Math.sqrt(R * R - x * x); k.rod(V(c.x + x, 1.5, -0.12), V(c.x + x, y, -0.12), 0.003, 0xf2b632); });
    if (a) { const f = P(a, R), t = P(a, R + stab); k.rod(f, t, 0.012, 0x7a4a28); strahl(t.x, t.y + 0.01); const g2 = 2 * a, sch = P(g2 > 0 ? a + stab * Math.tan(a * Z.RAD) / R / Z.RAD : a, R + 0.004); k.rod(V(f.x, f.y, 0.01), V(sch.x, sch.y, 0.01), 0.012, 0x222222); k.rod(V(t.x, t.y, 0.01), V(sch.x, sch.y, 0.01), 0.003, 0xf2b632); k.rod(V(c.x, c.y, 0.26), V(f.x, f.y, 0.26), 0.004, 0xc44832); k.rod(V(c.x, c.y, 0.26), V(c.x, c.y + R, 0.26), 0.004, 0xc44832); k.label(V(c.x - 0.16, c.y + 0.24, 0.27), nz(a, 1) + '°'); k.label(V(f.x - 0.2, f.y + 0.02, 0.1), s.teil === 'weit' && s.km !== 800 ? nz(s.km, 0) + ' km' : T(L3('Alexandria', '亚历山大', 'Alexandria'))); }
  }
};
window.Sims = window.Sims || {};
window.Sims.eratosthenes3d = makeSim({ modell });
