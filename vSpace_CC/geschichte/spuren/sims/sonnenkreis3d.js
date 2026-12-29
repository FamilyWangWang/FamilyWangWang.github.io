/* The circular enclosure of Goseck and the direction of sunrise – lesson HS-B03, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'jahr' (tag days after the winter solstice 0…182) | 'woche' (start 'winter' | 'mitte', tage 0…14) | 'ort' (br latitude '30' | '51' | '60')
   seen 'j:<tag>' · 'w:<start>:<tage>' · 'o:<br>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.sonnenkreis3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch } from '../../shared/figuren.js';
const w = x => s => s.teil === x, TOR = [0, 131, 229], BR = s => (s.teil === 'ort' && s.br !== '51' ? +s.br : Z.GOSECK.breite), START = { winter: 0, mitte: 91 }, tagVon = s => (s.teil === 'jahr' ? s.tag : s.teil === 'woche' ? START[s.start] + s.tage : 0), dir = (a, r, y = 0) => V(r * Math.sin(a * Z.RAD), y, -r * Math.cos(a * Z.RAD));
const LAND = { 30: L3('Ägypten, 30°', '埃及，北纬 30°', 'Egypt, 30°'), 51: L3('Goseck, 51°', '戈塞克，北纬 51°', 'Goseck, 51°'), 60: L3('Oslo, 60°', '奥斯陆，北纬 60°', 'Oslo, 60°') };
const modell = {
  cam: [V(0, 1.75, 2.0), V(0, 0.02, 0.04)], schem: L3('Horizont von Nord über Ost bis Süd', '地平线：北 → 东 → 南', 'Horizon from north over east to south'),
  init: { teil: 'jahr', tag: 91, start: 'winter', tage: 0, br: '51' },
  ctl: { tag: { t: 'sl', min: 0, max: 182, step: 14, fmt: v => fill(L3('{n} Tage', '{n} 天', '{n} days'), { n: v }), label: L3('Tage nach der Wintersonnenwende', '冬至之后的天数', 'Days after the winter solstice'), vis: w('jahr') }, start: { t: 'seg', label: L3('Beginn', '开始', 'Start'), opts: [['winter', L3('Wintersonnenwende', '冬至', 'winter solstice')], ['mitte', L3('Frühlingsanfang', '春分', 'start of spring')]], vis: w('woche') }, tage: { t: 'sl', min: 0, max: 14, step: 7, fmt: v => fill(L3('{n} Tage später', '{n} 天后', '{n} days later'), { n: v }), label: L3('Vergleich mit dem Sonnenaufgang', '与之比较的日出', 'Compare with the sunrise'), vis: w('woche') }, br: { t: 'seg', label: L3('Ort und geografische Breite', '地点与纬度', 'Place and latitude'), opts: ['30', '51', '60'].map(v => [v, LAND[v]]), vis: w('ort') } },
  see: s => (s.hide ? [] : s.teil === 'jahr' ? ['j:' + s.tag] : s.teil === 'woche' ? [`w:${s.start}:${s.tage}`] : ['o:' + s.br]),
  ro(s) {
    const a = Z.aufgang(tagVon(s), BR(s));
    if (s.teil === 'woche') { const d = Math.abs(a - Z.aufgang(START[s.start])); return s.tage ? fill(L3('Der Aufgangspunkt hat sich um {d}° verschoben. Die Sonne selbst ist 0,5° breit.', '日出点移动了 {d}°。太阳本身的宽度是 0.5°。', 'The point of sunrise has moved by {d}°. The Sun itself is 0.5° wide.'), { d: nz(d, 1) }) : T(L3('Der Aufgangspunkt am ersten Tag.', '第一天的日出点。', 'The point of sunrise on the first day.')); }
    const tor = Math.abs(a - 131) < 1.6; return fill(L3('Sonnenaufgang bei {a}°.', '日出方位：{a}°。', 'Sunrise at {a}°.'), { a: nz(a, 0) }) + ' ' + T(tor ? L3('Die Sonne steht im Südosttor.', '太阳正好在东南门。', 'The Sun stands in the south-east gate.') : L3('Dort ist kein Tor.', '那里没有门。', 'There is no gate there.'));
  },
  draw(s, g) {
    const X = a => 20 + a / 180 * 300; g.line(20, 120, 320, 120, 'stroke:var(--text);stroke-width:1.4'); [[0, 'N'], [90, T(L3('O', '东', 'E'))], [180, 'S']].forEach(([a, t]) => { g.line(X(a), 116, X(a), 124, 'stroke:var(--text);stroke-width:1.4'); g.tx(X(a), 138, a === 0 ? T(L3('N', '北', 'N')) : a === 180 ? T(L3('S', '南', 'S')) : t, 11, 'middle', 'var(--text)', 700); }); g.rect(X(131) - 4, 96, 8, 24, 'fill:#b98a5a'); g.tx(X(131), 158, T(L3('Tor bei 131°', '门：131°', 'gate at 131°')), 9, 'middle');
    if (s.hide) { g.tx(170, 70, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'woche' && s.tage) g.s.el('circle', { cx: X(Z.aufgang(START[s.start])), cy: 116, r: 7, style: `fill:none;stroke:${COL.gold};stroke-width:1.6;stroke-dasharray:3 2` }); const a = Z.aufgang(tagVon(s), BR(s)); g.dot(X(a), 116, COL.gold, 7); g.tx(X(a), 88, nz(a, s.teil === 'woche' ? 1 : 0) + '°', 11, 'middle', COL.gold, 700);
  },
  build(s, k) {
    k.cyl(1.22, 0.02, 0x9fae74, 0, -0.01, 0, 72); const ring = (r, q, c) => { const o = k.add(new THREE.TorusGeometry(r, q, 8, 90), c, 0, 0.002, 0); o.rotation.x = Math.PI / 2; o.scale.z = 0.35; o.castShadow = false; }; ring(0.74, 0.045, 0x6d5a3c);
    const frei = a => TOR.some(t => Math.abs(((a - t + 540) % 360) - 180) < 5); for (const r of [0.5, 0.6]) for (let a = 0; a < 360; a += r === 0.5 ? 4 : 3.4) if (!frei(a)) { const p = dir(a, r); k.cyl(0.011, 0.13, 0x8a6238, p.x, 0.065, p.z, 7); }
    TOR.forEach(a => { const p = dir(a, 0.74), o = k.box(0.09, 0.012, 0.13, 0x9fae74, p.x, 0.006, p.z); o.rotation.y = -a * Z.RAD; }); mensch(k, 0, 0, 0, 0.12); const n = dir(0, 0.92, 0.02); k.arrow(dir(0, 0.8, 0.02), dir(0, 1.0, 0.02), 0.007, 0x2f6fae); k.label(V(n.x, 0.06, n.z - 0.16), T(L3('Nord', '北', 'North')));
    if (s.hide) return;
    const sonne = (a, blass) => { const p = dir(a, 1.16, 0.05); k.ball(0.055, blass ? k.glass(0xe8b63a, 0.45) : 0xf2b632, p.x, p.y, p.z); if (!blass) k.rod(p, V(0, 0.05, 0), 0.005, 0xf2b632); return p; };
    if (s.teil === 'woche' && s.tage) sonne(Z.aufgang(START[s.start]), true); const a = Z.aufgang(tagVon(s), BR(s)), p = sonne(a); k.label(V(p.x, 0.13, p.z), nz(a, s.teil === 'woche' ? 1 : 0) + '°');
    if (s.teil === 'jahr') { const q = dir(360 - a, 1.16, 0.05); k.ball(0.055, 0xd9632e, q.x, q.y, q.z); k.rod(q, V(0, 0.05, 0), 0.005, 0xd9632e); k.label(V(q.x, 0.13, q.z), T(L3('Untergang', '日落', 'sunset'))); }
  }
};
window.Sims = window.Sims || {};
window.Sims.sonnenkreis3d = makeSim({ modell });
