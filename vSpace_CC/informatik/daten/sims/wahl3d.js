/* Voting rules – lesson IN-B11, built on mathe/idee/sims/kit3d.js (ES module).
   30 children, Z = zoo, M = museum, S = lake; preferences (made up): 12 × Z>M>S, 10 × S>M>Z, 8 × M>S>Z
   computed: most votes Z 12 S 10 M 8; run-off S 18 : Z 12; duels M:Z 18:12, M:S 20:10, S:Z 18:12; points 2-1-0: M 38, S 28, Z 24
   circle: 10 × Z>M>S, 10 × M>S>Z, 10 × S>Z>M: every duel 20:10. tactics: m of the 8 museum fans vote for the lake.
   keys teil 'regel' (r 'mehr' | 'stich' | 'duell' | 'punkte') | 'kreis' (d 'ZM' | 'MS' | 'SZ') | 'taktik' (m 0 … 8)
   seen 'r:<r>' · 'd:<d>' · 'm:<m>'. Registers window.Sims.wahl3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, GR = { regel: [[12, 'ZMS'], [10, 'SMZ'], [8, 'MSZ']], kreis: [[10, 'ZMS'], [10, 'MSZ'], [10, 'SZM']] }, O = ['Z', 'M', 'S'], NAME = { Z: L3('Zoo', '动物园', 'Zoo'), M: L3('Museum', '博物馆', 'Museum'), S: L3('See', '湖边', 'Lake') }, CF = { Z: 0xb8862b, M: 0x7a4fa3, S: 0x2f6fae }, CS = { Z: '#b8862b', M: '#7a4fa3', S: '#2f6fae' };
const wahl = (G, aus) => { const r = {}; aus.forEach(x => { r[x] = 0; }); G.forEach(([n, p]) => { r[[...p].find(x => aus.includes(x))] += n; }); return r; }, punkte = G => { const r = { Z: 0, M: 0, S: 0 }; G.forEach(([n, p]) => [...p].forEach((x, i) => { r[x] += n * (2 - i); })); return r; };
const erg = s => { if (s.teil === 'taktik') return [[O, { Z: 12, M: 8 - s.m, S: 10 + s.m }]]; const G = GR[s.teil]; if (s.teil === 'kreis') return [[[...s.d], wahl(G, [...s.d])]]; if (s.r === 'mehr') return [[O, wahl(G, O)]]; if (s.r === 'stich') return [[['Z', 'S'], wahl(G, ['Z', 'S'])]]; if (s.r === 'punkte') return [[O, punkte(G)]]; return [['M', 'Z'], ['M', 'S'], ['S', 'Z']].map(d => [d, wahl(G, d)]); };
const sieger = s => (s.teil === 'regel' && s.r === 'duell' ? 'M' : (([L, r]) => { const m = Math.max(...L.map(x => r[x])), q = L.filter(x => r[x] === m); return q.length > 1 ? null : q[0]; })(erg(s)[0]));
const modell = {
  cam: [V(0.3, 1.55, 2.6), V(0, 0.3, 0)], schem: L3('Auszählung', '计票', 'The count'), init: { teil: 'regel', r: 'mehr', d: 'ZM', m: 0 },
  ctl: {
    r: { t: 'seg', many: true, label: L3('Regel', '规则', 'Rule'), opts: [['mehr', L3('meiste Stimmen', '得票最多', 'most votes')], ['stich', L3('Stichwahl', '第二轮决选', 'run-off')], ['duell', L3('alle Duelle', '两两对决', 'all duels')], ['punkte', L3('Punkte 2-1-0', '计分 2-1-0', 'points 2-1-0')]], vis: w('regel') },
    d: { t: 'seg', label: L3('Duell', '对决', 'Duel'), opts: [['ZM', L3('Zoo – Museum', '动物园–博物馆', 'zoo – museum')], ['MS', L3('Museum – See', '博物馆–湖边', 'museum – lake')], ['SZ', L3('See – Zoo', '湖边–动物园', 'lake – zoo')]], vis: w('kreis') },
    m: { t: 'sl', min: 0, max: 8, step: 1, label: L3('Museumsfans, die „See“ ankreuzen', '改投“湖边”的博物馆迷', 'Museum fans who tick “lake”'), vis: w('taktik') }
  },
  see: s => (s.hide ? [] : [s.teil === 'regel' ? 'r:' + s.r : s.teil === 'kreis' ? 'd:' + s.d : 'm:' + s.m]),
  ro(s) { const g = sieger(s); return g ? fill(L3('Gewonnen hat: {g}.', '获胜的是：{g}。', 'The winner is: {g}.'), { g: T(NAME[g]) }) : T(L3('Gleichstand!', '平局！', 'A tie!')); },
  draw(s, g) {
    const E = erg(s), G = s.teil === 'kreis' ? GR.kreis : GR.regel; G.forEach(([n, p], i) => { const x = 62 + i * 108; g.tx(x, 15, n + ' ' + T(L3('Kinder', '个孩子', 'children')), 10, 'middle', 'var(--muted)', 600); g.tx(x, 29, [...p].map(q => T(NAME[q])).join(' > '), 8.5, 'middle', 'var(--text)', 600); });
    if (s.hide) { g.tx(170, 112, '?', 30, 'middle', COL.red, 700); return; } const Z = E.length > 1 ? E.flatMap(([L, r], j) => L.map(x => [x, r[x], j])) : E[0][0].map(x => [x, E[0][1][x], 0]), h = Z.length > 3 ? 15 : 22; Z.forEach(([x, v, j], i) => { const y = 42 + i * (h + 3) + j * 8; g.tx(70, y + h / 2 + 4, T(NAME[x]), 10.5, 'end', 'var(--text)', 600); g.rect(76, y, v * 5.4, h, `fill:${CS[x]}`); g.tx(81 + v * 5.4, y + h / 2 + 4, v, 11, 'start', 'var(--text)', 700); });
  },
  build(s, k) {
    k.box(2.7, 0.04, 1.5, 0xd9cfbd, 0, 0, 0); const G = s.teil === 'kreis' ? GR.kreis : GR.regel, E = erg(s)[0], L = s.teil === 'regel' && s.r === 'duell' ? ['M', 'Z'] : s.teil === 'regel' && s.r === 'punkte' ? O : E[0], F = { 3: [-0.85, 0, 0.85], 2: [-0.6, 0.6] }[L.length], cnt = {}; L.forEach((x, i) => { cnt[x] = 0; k.box(0.74, 0.02, 1.1, CF[x], F[i], 0.03, 0.12); k.box(0.5, 0.2, 0.03, CF[x], F[i], 0.42, -0.58); k.box(0.03, 0.34, 0.03, 0x6d4f35, F[i], 0.19, -0.59); k.label(V(F[i], 0.4, -0.55), T(NAME[x])); });
    let nr = 0, taus = s.teil === 'taktik' && !s.hide ? s.m : 0; G.forEach(([n, p], gi) => { for (let i = 0; i < n; i++) { let z = [...p].find(x => L.includes(x)); if (s.teil === 'taktik' && gi === 2 && taus > 0) { z = 'S'; taus--; } const q = cnt[z]++, u = s.hide && s.teil !== 'taktik', i2 = nr++, x = u ? (i2 % 15 - 7) * 0.15 : F[L.indexOf(z)] + (q % 5 - 2) * 0.135, zz = u ? 0.5 - Math.floor(i2 / 15) * 0.25 : 0.58 - Math.floor(q / 5) * 0.2; k.cyl(0.036, 0.15, CF[p[0]], x, 0.115, zz, 12); k.ball(0.038, 0xe7b995, x, 0.225, zz); } });
    if (s.hide) k.label(V(0, 0.8, 0), '?'); else if (s.teil === 'regel' && s.r === 'punkte') L.forEach((x, i) => { const h = E[1][x] * 0.018; k.box(0.14, h, 0.1, CF[x], F[i] + 0.3, 0.04 + h / 2, -0.45); k.label(V(F[i] + 0.3, h + 0.08, -0.45), String(E[1][x])); }); else L.forEach((x, i) => k.label(V(F[i], 0.3, 0.1), String(cnt[x])));
    const g = s.hide ? null : sieger(s), i = L.indexOf(g); if (i >= 0) { k.cyl(0.05, 0.02, 0xd9a520, F[i], 0.62, -0.58); k.cyl(0.012, 0.08, 0xd9a520, F[i], 0.57, -0.58); k.ball(0.06, 0xf0c23a, F[i], 0.7, -0.58); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.wahl3d = makeSim({ modell });
