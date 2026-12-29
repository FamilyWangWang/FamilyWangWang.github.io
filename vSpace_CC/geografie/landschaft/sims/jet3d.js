/* Jet stream – lesson D-D01, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'wind' (K 20…50, contrast equator – pole) | 'welle' (n 3…8 waves round the Earth) | 'wetter' (n, tag 0…8 at 10° E)
   seen 'k:<K>' · 'n:<n>' · 'w:<n>:<tag>'
   numbers from geografie/shared/hoch.js. Registers window.Sims.jet3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { gruppe, hinein } from '../../../technik/shared/teile.js';
import * as W from '../../shared/hoch.js';
import { karte, kugel, ort3, ring } from '../../shared/welt.js';
const w = x => s => s.teil === x, uhr = { t: 0 }, PI = Math.PI, R = 0.6, Y = 0.68, L0 = 10;
const lage = s => W.wetter(s.n, s.tag), ART = v => (v > 0.4 ? L3('Hochdruckrücken: warme Luft aus Süden, trocken', '高压脊：来自南方的暖空气，干燥', 'ridge: warm air from the south, dry') : v < -0.4 ? L3('Trog: kalte Luft aus Norden, Regen', '低压槽：来自北方的冷空气，有雨', 'trough: cold air from the north, rain') : L3('Übergang: windig und wechselhaft', '过渡：多风多变', 'transition: windy and changeable'));
const modell = {
  cam: [V(0, 2.1, 1.95), V(0, 0.78, 0)], schem: s => (s.teil === 'wind' ? L3('Gegensatz und Wind', '温差与风速', 'Contrast and wind') : s.teil === 'welle' ? L3('Wie schnell wandern die Wellen?', '波移动得多快？', 'How fast do the waves move?') : L3('Wetter in Hamburg', '汉堡的天气', 'Weather in Hamburg')),
  init: { teil: 'wind', K: 20, n: 6, tag: 0 },
  ctl: { K: { t: 'sl', min: 20, max: 50, step: 5, fmt: v => `${v} °C`, label: L3('Unterschied zwischen Tropen und Polargebiet', '热带与极地的温差', 'Difference between tropics and polar region'), vis: w('wind') }, n: { t: 'sl', min: 3, max: 8, step: 1, fmt: v => String(v), label: L3('Wellen rund um die Erde', '绕地球一圈的波数', 'Waves round the Earth'), vis: s => s.teil !== 'wind' }, tag: { t: 'sl', min: 0, max: 8, step: 1, fmt: v => String(v), label: L3('Tag', '天', 'Day'), vis: w('wetter') } },
  see: s => (s.hide ? [] : s.teil === 'wind' ? ['k:' + s.K] : s.teil === 'welle' ? ['n:' + s.n] : [`w:${s.n}:${s.tag}`]),
  ro(s) { if (s.teil === 'wind') return fill(L3('{k} °C Unterschied: rund {v} km/h in 10 km Höhe', '温差 {k} °C：10 km 高处约 {v} km/h', '{k} °C difference: about {v} km/h at a height of 10 km'), { k: s.K, v: W.jet(s.K) }); if (s.teil === 'wetter') return fill(L3('Tag {t}: {a}', '第 {t} 天：{a}', 'Day {t}: {a}'), { t: s.tag, a: T(ART(lage(s))) }); const g = W.gradTag(s.n); return fill(Math.abs(g) < 1 ? L3('{n} Wellen: Sie stehen fast still.', '{n} 个波：几乎静止不动。', '{n} waves: they stand almost still.') : g > 0 ? L3('{n} Wellen: Sie wandern {g}° pro Tag nach Osten.', '{n} 个波：每天向东移动 {g}°。', '{n} waves: they move {g}° per day to the east.') : L3('{n} Wellen: Sie wandern {g}° pro Tag nach Westen.', '{n} 个波：每天向西移动 {g}°。', '{n} waves: they move {g}° per day to the west.'), { n: s.n, g: nz(Math.abs(g), 0) }); },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'wind') { const a = g.axes({ x0: 0, x1: 55, y0: 0, y1: 220, xs: [0, 10, 20, 30, 40, 50], ys: [0, 100, 200], xl: '°C', yl: 'km/h' }); a.fn(W.jet, COL.blue, 2.4); a.dot(s.K, W.jet(s.K), COL.gold, 5.5); return; }
    if (s.teil === 'welle') { const a = g.axes({ x0: 2.6, x1: 8.4, y0: -18, y1: 16, xs: [3, 4, 5, 6, 7, 8], ys: [-10, 0, 10], xl: T(L3('Wellen', '波数', 'waves')), yl: T(L3('° / Tag', '°/天', '° / day')) }); g.line(a.X(2.6), a.Y(0), a.X(8.4), a.Y(0), 'stroke:var(--text);stroke-width:1'); [3, 4, 5, 6, 7, 8].forEach(n => { if (n === s.n || s.seen.includes('n:' + n)) a.dot(n, W.gradTag(n), n === s.n ? COL.gold : COL.blue, n === s.n ? 6 : 4); }); return; }
    const a = g.axes({ x0: 0, x1: 8, y0: -1.2, y1: 1.2, xs: [0, 2, 4, 6, 8], ys: [], xl: T(L3('Tag', '天', 'day')), yl: '' }); g.line(a.X(0), a.Y(0), a.X(8), a.Y(0), 'stroke:var(--line);stroke-width:1.2'); a.fn(t => W.wetter(s.n, t), COL.blue, 2.4, 0, s.tag); a.dot(s.tag, lage(s), COL.gold, 5.5); a.txt(0.3, 1.02, T(L3('warm, trocken', '暖，干燥', 'warm, dry')), COL.red, 10); a.txt(0.3, -1.1, T(L3('kühl, Regen', '凉，有雨', 'cool, rain')), COL.blue, 10);
  },
  build(s, k) {
    uhr.t = 0; const KK = s.hide ? 35 : s.K, tex = karte((g, X, Yy) => { if (s.teil !== 'wind') return; const f = (KK - 15) / 35; for (let i = 0; i < 18; i++) { const la = 90 - i * 5, c = la > 50 ? `rgba(60,120,230,${0.55 * f * (la - 50) / 40 + 0.1})` : la > 0 ? `rgba(230,90,40,${0.5 * f * (50 - la) / 50 + 0.05})` : 'rgba(230,90,40,0.4)'; g.fillStyle = c; g.fillRect(0, Yy(la), 1024, Yy(la - 5) - Yy(la)); } }); kugel(k, R, L0, tex, Y);
    const G = gruppe(k, 0, Y, 0), r = R * 1.07, n = s.teil === 'wind' ? 5 : s.n, A = s.teil === 'wind' ? 3 : 11, L = l => ort3(r, 50 + A * Math.cos(n * (l - 10) * PI / 180), l, L0, 0);
    if (s.hide && s.teil !== 'wind') { hinein(G, ring(k, r, 50, L0, 0.012, 0xd8e6f2)); k.label(V(0, Y + 0.95, 0), '?'); return null; }
    for (let i = 0; i < 120; i++) { const a = i * 3, v = Math.cos(n * (a + 1.5 - 10) * PI / 180), c = s.teil === 'wind' ? 0xf4f7fa : new THREE.Color(0x3f7fe0).lerp(new THREE.Color(0xe0502a), (v + 1) / 2); hinein(G, k.rod(L(a), L(a + 3.3), s.teil === 'wind' ? 0.007 + 0.013 * (KK - 20) / 30 : 0.016, k.mat(c, { emissive: c, emissiveIntensity: 0.25 }))); }
    const F = []; for (let i = 0; i < 14; i++) { const o = k.add(new THREE.ConeGeometry(0.028, 0.08, 12), 0xffd24a, 0, 0, 0); hinein(G, o); F.push(o); } if (s.hide) k.label(V(0, Y + 0.95, 0), '?');
    if (s.teil === 'wetter') { G.rotation.y = W.gradTag(s.n) * s.tag * PI / 180; const p = ort3(R, 53.5, 10, L0, Y), q = ort3(R * 1.3, 53.5, 10, L0, Y); k.rod(p, q, 0.006, 0x202428); k.ball(0.03, lage(s) > 0.4 ? 0xe0502a : lage(s) < -0.4 ? 0x3f7fe0 : 0xe8c040, q.x, q.y, q.z); k.label(q.clone().add(V(0, 0.08, 0)), 'Hamburg'); }
    return { G, F, L, v: s.teil === 'wind' ? KK / 30 : 1 };
  },
  frame(s, dt, r) { if (!r) return; uhr.t += Math.min(dt, 0.05); r.F.forEach((o, i) => { const l = uhr.t * 22 * r.v + i * 360 / 14, p = r.L(l), q = r.L(l + 2); o.position.copy(p); o.quaternion.setFromUnitVectors(V(0, 1, 0), q.sub(p).normalize()); }); if (s.teil === 'welle' && !s.hide) r.G.rotation.y = W.gradTag(s.n) * uhr.t * 0.8 * PI / 180; }
};
window.Sims = window.Sims || {};
window.Sims.jet3d = makeSim({ modell });
