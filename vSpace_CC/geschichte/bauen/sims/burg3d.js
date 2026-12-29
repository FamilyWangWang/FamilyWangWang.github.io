/* Castle – lesson HA-B01, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'winkel' (form 'ohne' | 'eckig' | 'rund') | 'leiter' (h 4…14 m) | 'vorrat' (men 20…200 people)
   seen 'w:<form>' · 'l:<h>' · 'v:<men>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.burg3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch, mauer } from '../../shared/figuren.js';
const w = x => s => s.teil === x, KORN = 12000, M = 0.042, { D, T: TT, R } = Z.BURG, STEIN = 0xb9ab90;
const zellen = {}; const tot = f => zellen[f] || (zellen[f] = (() => { const a = [], d = 0.5; for (let x = -20 + d / 2; x < 20; x += d) for (let y = d / 2; y < 13; y += d) if (Z.verdeckt(f, x, y)) a.push([x, y]); return a; })());
const spitze = f => (f === 'eckig' ? 10 : 8.33);
const modell = {
  cam: [V(0.85, 1.5, 2.05), V(0, 0.22, 0.05)], schem: s => (s.teil === 'winkel' ? L3('Grundriss: Was sieht niemand?', '平面图：哪里没人看得见？', 'Ground plan: what does nobody see?') : s.teil === 'leiter' ? L3('Leiterlänge', '梯子长度', 'Length of the ladder') : L3('Wie lange reicht das Korn?', '粮食够吃多久？', 'How long does the grain last?')),
  init: { teil: 'winkel', form: 'ohne', h: 6, men: 200 },
  ctl: { form: { t: 'seg', many: true, label: L3('Turm', '塔楼', 'Tower'), opts: [['ohne', L3('keiner', '没有', 'none')], ['eckig', L3('eckig', '方形', 'square')], ['rund', L3('rund', '圆形', 'round')]], vis: w('winkel') }, h: { t: 'sl', min: 4, max: 14, step: 1, fmt: v => nz(v) + ' m', label: L3('Höhe der Mauer', '城墙高度', 'Height of the wall'), vis: w('leiter') }, men: { t: 'sl', min: 20, max: 200, step: 20, fmt: v => nz(v), label: L3('Menschen in der Burg', '城堡里的人数', 'People in the castle'), vis: w('vorrat') } },
  see: s => (s.hide ? [] : s.teil === 'winkel' ? ['w:' + s.form] : s.teil === 'leiter' ? ['l:' + s.h] : ['v:' + s.men]),
  ro(s) {
    if (s.teil === 'winkel') return fill(L3('Rot: {a} m², die von oben niemand sieht.', '红色：{a} m²，从上面谁也看不见。', 'Red: {a} m² that nobody sees from above.'), { a: nz(Z.totesFeld(s.form), s.form === 'ohne' ? 0 : 1) });
    if (s.teil === 'leiter') return fill(L3('Für {h} m Mauer braucht man eine {l} m lange Leiter.', '{h} m 高的墙，需要 {l} m 长的梯子。', 'A wall of {h} m needs a ladder {l} m long.'), { h: nz(s.h), l: nz(Z.leiter(s.h), 1) });
    return fill(L3('12 000 kg Korn reichen {n} Menschen {t} Tage.', '12 000 kg 粮食够 {n} 人吃 {t} 天。', '12,000 kg of grain last {n} people {t} days.'), { n: nz(s.men), t: nz(Z.tage(s.men, KORN), 0) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'winkel') {
      const X = x => 170 + x * 7.6, Y = y => 34 + y * 9.5; g.rect(X(-20), 20, 304, 14, 'fill:var(--muted)'); tot(s.form).forEach(([x, y]) => g.rect(X(x - 0.25), Y(y - 0.25), 4, 5, `fill:${COL.red}`)); if (s.form === 'eckig') g.rect(X(-R), Y(0), 2 * R * 7.6, TT * 9.5, 'fill:var(--muted)'); if (s.form === 'rund') { g.rect(X(-R), Y(0), 2 * R * 7.6, (TT - R) * 9.5, 'fill:var(--muted)'); g.s.el('ellipse', { cx: X(0), cy: Y(TT - R), rx: R * 7.6, ry: R * 9.5, style: 'fill:var(--muted)' }); }
      if (s.form !== 'ohne') [-1, 1].forEach(q => g.line(X(q * D), Y(0), X(0), Y(spitze(s.form)), `stroke:${COL.gold};stroke-width:1.4`)); [-D, D].forEach(x => g.dot(X(x) - Math.sign(x) * 4, 27, COL.blue, 5)); g.tx(170, 172, T(L3('blau: Verteidiger', '蓝色：守卫', 'blue: defenders')), 10); return;
    }
    if (s.teil === 'leiter') { const a = g.axes({ x0: 0, x1: 15, y0: 0, y1: 16, xs: [0, 5, 10, 15], ys: [0, 5, 10, 15], xl: T(L3('Mauer in m', '墙高 m', 'wall in m')), yl: T(L3('Leiter in m', '梯长 m', 'ladder in m')) }); a.fn(Z.leiter, COL.blue, 2.4, 0, 15); a.dot(s.h, Z.leiter(s.h), COL.gold, 5.5); return; }
    const a = g.axes({ x0: 0, x1: 210, y0: 0, y1: 620, xs: [0, 50, 100, 150, 200], ys: [0, 200, 400, 600], xl: T(L3('Menschen', '人数', 'people')), yl: T(L3('Tage', '天', 'days')) }); a.fn(n => Z.tage(n, KORN), COL.green, 2.4, 20, 205); a.dot(s.men, Z.tage(s.men, KORN), COL.gold, 5.5);
  },
  build(s, k) {
    k.box(2.3, 0.02, 1.7, 0x9db27a, 0, -0.01, 0.15);
    if (s.teil === 'winkel') {
      const f = s.hide ? s.form : s.form, H = 0.42; mauer(k, -20 * M - 0.08, 20 * M + 0.08, H, -0.1, 0, STEIN);
      if (f === 'eckig') { k.box(2 * R * M, H + 0.12, TT * M + 0.1, 0xa99a7e, 0, (H + 0.12) / 2, TT * M / 2 - 0.05); [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1]].forEach(([a, b]) => k.box(0.05, 0.05, 0.05, 0xa99a7e, a * (R * M - 0.025), H + 0.145, TT * M / 2 + b * (TT * M / 2 - 0.025))); }
      if (f === 'rund') { k.box(2 * R * M, H + 0.1, (TT - R) * M + 0.1, 0xa99a7e, 0, (H + 0.1) / 2, (TT - R) * M / 2 - 0.05); k.cyl(R * M, H + 0.12, 0xa99a7e, 0, (H + 0.12) / 2, (TT - R) * M, 40); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.2; k.box(0.045, 0.05, 0.045, 0xa99a7e, Math.cos(a) * (R * M - 0.025), H + 0.145, (TT - R) * M + Math.sin(a) * (R * M - 0.025)); } }
      [-D, D].forEach(x => mensch(k, x * M, H, -0.05, 0.1)); if (f !== 'ohne') mensch(k, 0, H + 0.12, 0.12, 0.1);
      if (!s.hide) { tot(f).forEach(([x, y]) => k.box(0.5 * M, 0.008, 0.5 * M, 0xc44832, x * M, 0.006, y * M)); if (f !== 'ohne') [-1, 1].forEach(q => k.rod(V(q * D * M, H + 0.06, 0.002), V(0, 0.02, spitze(f) * M), 0.004, 0xd6a53a)); }
      return;
    }
    if (s.teil === 'leiter') { const m = 0.062, H = (s.hide ? 6 : s.h) * m; mauer(k, -0.8, 0.8, H, -0.22, 0, STEIN); mensch(k, 0.55, H, -0.1, 1.7 * m); const l = Z.leiter(H / m) * m, f = l * Math.cos(70 * Z.RAD); [-0.035, 0.035].forEach(x => k.rod(V(-0.2 + x, 0, f + 0.01), V(-0.2 + x, H, 0.01), 0.008, 0x7a5230)); const n = Math.round(l / 0.035); for (let i = 1; i < n; i++) { const u = i / n; k.rod(V(-0.235, H * u, (f + 0.01) * (1 - u) + 0.01 * u), V(-0.165, H * u, (f + 0.01) * (1 - u) + 0.01 * u), 0.005, 0x9a6b40); } [[-0.38, 0.4], [-0.05, 0.46], [0.12, 0.38]].forEach(([x, z]) => mensch(k, x, 0, z, 1.7 * m, 0x8a3b30)); if (!s.hide) k.label(V(-0.2, H * 0.55, f / 2 + 0.05), nz(Z.leiter(s.h), 1) + ' m'); return; }
    k.box(1.7, 0.36, 0.06, STEIN, 0, 0.18, -0.55); [-0.85, 0.85].forEach(x => { k.cyl(0.13, 0.56, 0xa99a7e, x, 0.28, -0.55, 32); k.box(0.06, 0.36, 1.1, STEIN, x, 0.18, 0); }); k.box(0.42, 0.7, 0.3, 0xa99a7e, -0.45, 0.35, -0.3);
    k.cyl(0.09, 0.09, 0x8f8672, 0.55, 0.045, 0.32, 24); k.cyl(0.07, 0.092, 0x3f8fc4, 0.55, 0.047, 0.32, 24); k.label(V(0.55, 0.13, 0.32), T(L3('Zisterne', '蓄水池', 'cistern')));
    for (let i = 0; i < 24; i++) k.box(0.075, 0.045, 0.055, 0xd9b45f, 0.12 + (i % 6) * 0.082, 0.023 + Math.floor(i / 12) * 0.046, -0.36 + Math.floor((i % 12) / 6) * 0.06); k.label(V(0.33, 0.13, -0.34), T(L3('12 000 kg Korn', '12 000 kg 粮食', '12,000 kg grain')));
    const n = (s.hide ? 200 : s.men) / 10; for (let i = 0; i < n; i++) mensch(k, -0.7 + (i % 10) * 0.115, 0, 0.12 + Math.floor(i / 10) * 0.14, 0.085, [0x3f5f8f, 0x8a3b30, 0x4d7a4a][i % 3]); k.label(V(-0.2, 0.12, 0.42), T(L3('jede Figur: 10 Menschen', '每个小人代表 10 人', 'each figure: 10 people')));
  }
};
window.Sims = window.Sims || {};
window.Sims.burg3d = makeSim({ modell });
