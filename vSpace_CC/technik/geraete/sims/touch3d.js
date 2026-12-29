/* Touchscreen – lesson TG-B01, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'eins' (ding 'finger' | 'wolle' | 'stift' | 'leit' on the glass at x 0…40 mm; lines 5 mm apart) | 'zwei' (two fingers; art 'reihen' rows and columns only | 'kreuz' every crossing)
   seen 'd:<ding>' · 'x:<x>' with a finger · 'a:<art>'      numbers from technik/shared/geraete.js
   Registers window.Sims.touch3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { gruppe, hinein, pfeil } from '../../shared/teile.js';
import * as G from '../../shared/geraete.js';
const w = x => s => s.teil === x, F2 = [[2, 6], [6, 2]], N = 9, mm = 0.021, X = v => (v - 20) * mm, NAME = { finger: L3('Finger', '手指', 'finger'), wolle: L3('Wollhandschuh', '毛线手套', 'woollen glove'), stift: L3('Plastikstift', '塑料笔', 'plastic pen'), leit: L3('Handschuh mit Metallfäden', '含金属丝的手套', 'glove with metal threads') };
const orte = s => (s.art === 'kreuz' ? F2 : [...F2, [2, 2], [6, 6]]);
const modell = {
  cam: [V(0.35, 1.0, 1.35), V(0, 0.06, 0)], schem: s => (s.teil === 'eins' ? L3('Signal der senkrechten Leitungen', '各条竖线的信号', 'Signal of the vertical lines') : L3('Was der Bildschirm meldet', '屏幕报告的位置', 'What the screen reports')),
  init: { teil: 'eins', ding: 'finger', x: 20, art: 'reihen' },
  ctl: {
    ding: { t: 'seg', many: true, label: L3('Auf dem Glas', '放在玻璃上的', 'On the glass'), opts: Object.entries(NAME), vis: w('eins') },
    x: { t: 'sl', min: 0, max: 40, step: 0.5, fmt: v => `${nz(v, 1)} mm`, label: L3('Ort von links', '离左边的距离', 'Position from the left'), vis: w('eins') },
    art: { t: 'seg', label: L3('Gemessen wird', '测量方式', 'Measured is'), opts: [['reihen', L3('jede ganze Leitung', '每一整条线', 'every whole line')], ['kreuz', L3('jede Kreuzung einzeln', '逐个交叉点', 'every crossing by itself')]], vis: w('zwei') }
  },
  see: s => (s.hide ? [] : s.teil === 'eins' ? ['d:' + s.ding, ...(s.ding === 'finger' ? ['x:' + s.x] : [])] : ['a:' + s.art]),
  ro(s) { if (s.teil === 'zwei') return s.art === 'kreuz' ? T(L3('Zwei Finger, zwei Punkte: richtig erkannt.', '两根手指，两个点：识别正确。', 'Two fingers, two points: recognised correctly.')) : T(L3('Zwei Finger, vier mögliche Punkte: Zwei davon gibt es gar nicht.', '两根手指，四个可能的点：其中两个根本不存在。', 'Two fingers, four possible points: two of them do not exist at all.')); const p = G.schwerpunkt(G.signal(s.x, s.ding)); return p === null ? T(L3('Der Bildschirm merkt nichts.', '屏幕没有反应。', 'The screen notices nothing.')) : fill(L3('Berechneter Ort: {p} mm', '算出的位置：{p} mm', 'Calculated position: {p} mm'), { p: nz(p, 1) }); },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'eins') { const S = G.signal(s.x, s.ding), B = v => 34 + v * 6.8; S.forEach((v, i) => { g.rect(B(i * 5) - 10, 140 - v * 1.1, 20, v * 1.1, `fill:${v >= 10 ? COL.blue : COL.grey}`); if (v >= 5) g.tx(B(i * 5), 134 - v * 1.1, v, 9, 'middle', 'var(--text)', 700); g.tx(B(i * 5), 154, i * 5, 9); }); g.line(20, 140, 320, 140, 'stroke:var(--text);stroke-width:1'); g.tx(170, 170, T(L3('Ort der Leitung in mm', '线的位置（mm）', 'position of the line in mm')), 9); const p = G.schwerpunkt(S); if (p !== null) g.line(B(p), 18, B(p), 140, `stroke:${COL.red};stroke-width:2;stroke-dasharray:4 3`); return; }
    const X2 = i => 100 + i * 17, Y = j => 20 + j * 17; for (let i = 0; i < N; i++) { const an = F2.some(p => p[0] === i), bn = F2.some(p => p[1] === i), e = s.art === 'reihen'; g.line(X2(i), 14, X2(i), 162, `stroke:${e && an ? COL.blue : 'var(--line)'};stroke-width:${e && an ? 3 : 1}`); g.line(94, Y(i), 242, Y(i), `stroke:${e && bn ? COL.blue : 'var(--line)'};stroke-width:${e && bn ? 3 : 1}`); }
    orte(s).forEach(([i, j], k) => { g.dot(X2(i), Y(j), k < 2 ? COL.green : COL.red, 6); }); g.dot(20, 166, COL.green, 4); g.tx(28, 170, T(L3('Finger', '手指', 'finger')), 9, 'start'); if (s.art === 'reihen') { g.dot(20, 150, COL.red, 4); g.tx(28, 154, T(L3('Geisterpunkt', '假的点', 'ghost point')), 9, 'start'); }
  },
  build(s, k) {
    k.box(1.06, 0.05, 1.06, 0x23292f, 0, 0.025, 0); k.box(0.96, 0.006, 0.96, 0x101a24, 0, 0.053, 0); const S = s.teil === 'eins' && !s.hide ? G.signal(s.x, s.ding) : null;
    for (let i = 0; i < N; i++) { const v = S ? S[i] / 100 : 0, an = s.teil === 'zwei' && s.art === 'reihen' && !s.hide, a = an && F2.some(p => p[0] === i), b = an && F2.some(p => p[1] === i), c = t => new THREE.Color(0x5d7f95).lerp(new THREE.Color(0xffc02e), t); k.box(0.022, 0.004, 0.92, k.mat(c(a ? 1 : v), { emissive: c(a ? 1 : v), emissiveIntensity: 0.35 }), X(i * 5), 0.062, 0); k.box(0.92, 0.004, 0.022, k.mat(c(b ? 1 : 0), { emissive: c(b ? 1 : 0), emissiveIntensity: 0.25 }), 0, 0.075, X(i * 5)); }
    const gl = k.box(1.0, 0.018, 1.0, k.glass(0xbfe0f0, 0.22), 0, 0.1, 0); gl.renderOrder = 3; const finger = (x, z, c, r = 0.05) => { const o = k.add(new THREE.CapsuleGeometry(r, 0.26, 8, 18), c, x + 0.05, 0.11 + r + 0.13, z + 0.07); o.rotation.set(0.45, 0, -0.35); return o; };
    if (s.teil === 'eins') { const x = X(s.x); if (s.ding === 'stift') { k.rod(V(x, 0.11, 0), V(x + 0.14, 0.5, 0.12), 0.016, 0x2f6fae); k.ball(0.012, 0x222222, x, 0.118, 0); } else finger(x, 0, { finger: 0xe6b48f, wolle: 0x9a4a5a, leit: 0x6f7780 }[s.ding], s.ding === 'finger' ? 0.05 : 0.066); if (S) S.forEach((v, i) => { if (v >= 10) k.box(0.03, v * 0.0022, 0.03, 0xffc02e, X(i * 5), 0.053 + v * 0.0011, 0.56); }); }
    else { F2.forEach(([i, j]) => finger(X(i * 5), X(j * 5), 0xe6b48f)); if (!s.hide) orte(s).forEach(([i, j], q) => { const o = k.add(new THREE.TorusGeometry(0.06, 0.009, 10, 30), k.mat(q < 2 ? 0x35b36a : 0xe0442e, { emissive: q < 2 ? 0x35b36a : 0xe0442e, emissiveIntensity: 0.5 }), X(i * 5), 0.115, X(j * 5)); o.rotation.x = Math.PI / 2; }); }
    if (s.hide) k.label(V(0, 0.45, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.touch3d = makeSim({ modell });
