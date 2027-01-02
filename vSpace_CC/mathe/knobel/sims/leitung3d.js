/* Three houses and three works (K3,3) – lesson MK-B22, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'plan' (grid of 13 × 9 plots; r = finished pipes as lists of plots, akt = pipe being laid, m = message; tap a building, then plots on the way, then a building of the other kind; a tapped pipe is removed)
        | 'ring' (the closed walk through all six buildings; a, b, c = the three missing pipes: '0' none | 'i' inside | 'a' outside | 'b' bridge)
   seen 'n:<number of pipes>' · 'k:<crossings>:<bridges>' (all three laid). Registers window.Sims.leitung3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, NX = 13, NZ = 9, id = (x, z) => z * NX + x, BAU = [id(3, 2), id(6, 2), id(9, 2), id(3, 6), id(6, 6), id(9, 6)];
const FB = [0x2f6fae, 0xe0a030, 0x2e8a6e], FC = [COL.blue, '#d08f1f', COL.green], WN = [L3('Wasser', '水', 'water'), L3('Strom', '电', 'power'), L3('Gas', '气', 'gas')], HN = ['1', '2', '3'];
const nachbar = c => { const x = c % NX, z = Math.floor(c / NX); return [x > 0 && c - 1, x < NX - 1 && c + 1, z > 0 && c - NX, z < NZ - 1 && c + NX].filter(v => v !== false); };
export const wegZu = (s, von, nach) => { const zu = new Set([...BAU, ...s.r.flat(), ...s.akt]), q = [von], vor = { [von]: -1 }; zu.delete(nach); while (q.length) { const c = q.shift(); if (c === nach) { const p = []; for (let y = c; y !== von; y = vor[y]) p.unshift(y); return p; } for (const d of nachbar(c)) if (!(d in vor) && !zu.has(d)) { vor[d] = c; q.push(d); } } return null; };
const paar = p => { const a = BAU.indexOf(p[0]), b = BAU.indexOf(p[p.length - 1]); return [Math.min(a, b), Math.max(a, b)]; };
const tippe = c => s => {
  const b = BAU.indexOf(c), i = s.r.findIndex(p => p.includes(c)), von = s.akt[s.akt.length - 1]; s.m = '';
  if (b >= 0) { const a = BAU.indexOf(s.akt[0]); if (a < 0 || (a < 3) === (b < 3)) { s.akt = a === b ? [] : [c]; return; } if (s.r.some(p => paar(p).join() === [Math.min(a, b), Math.max(a, b)].join())) { s.m = 'doppelt'; return; } const p = wegZu(s, von, c); if (!p) { s.m = 'zu'; return; } s.r = [...s.r, [...s.akt, ...p]]; s.akt = []; return; }
  if (s.akt.length) { if (i >= 0 || s.akt.includes(c)) return; const p = wegZu(s, von, c); if (!p) { s.m = 'zu'; return; } s.akt = [...s.akt, ...p]; } else if (i >= 0) s.r = s.r.filter((_, j) => j !== i);
};
const neu = s => { s.r = []; s.akt = []; s.m = ''; s.a = s.b = s.c = '0'; };
/* ring: corner j at angle; houses 0 2 4, works 1 3 5; missing pipe d joins d and d + 3 */
const WI = [-90, -33, 28, 90, 152, 210], RI = j => { const a = WI[j] * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; }, RA = [1.3, 1.5, 1.7], D3 = s => [s.a, s.b, s.c];
const aussen = d => { const a = WI[d], e = WI[d + 3], p = [RI(d)]; for (let t = 0; t <= 24; t++) { const u = (a + (e - a) * t / 24) * Math.PI / 180; p.push([RA[d] * Math.cos(u), RA[d] * Math.sin(u)]); } p.push(RI(d + 3)); return p; };
const schnitt = (a, b, c, d) => { const x = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]), p = a[0] * b[1] - a[1] * b[0], q = c[0] * d[1] - c[1] * d[0]; return [(p * (c[0] - d[0]) - (a[0] - b[0]) * q) / x, (p * (c[1] - d[1]) - (a[1] - b[1]) * q) / x]; };
const kreuz = s => { const D = D3(s), r = []; for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (D[i] === D[j]) { if (D[i] === 'i') r.push(schnitt(RI(i), RI(i + 3), RI(j), RI(j + 3))); if (D[i] === 'a') { const u = WI[j] * Math.PI / 180; r.push([RA[i] * Math.cos(u), RA[i] * Math.sin(u)]); } } return r; };
const werk = j => [1, 3, 5].indexOf(j), haus = j => [0, 2, 4].indexOf(j), rohr = (i, j) => Math.max(werk(i), werk(j));
const OP = [['0', L3('fehlt', '没有', 'missing')], ['i', L3('innen', '里面', 'inside')], ['a', L3('außen', '外面', 'outside')], ['b', L3('Brücke', '架桥', 'bridge')]];
const modell = {
  cam: [V(0.05, 2.15, 1.55), V(0, 0, -0.03)], schem: s => (s.teil === 'plan' ? L3('Welche Leitungen liegen schon?', '哪些管线已经接好？', 'Which pipes are laid already?') : L3('Der Ring und die drei fehlenden Leitungen', '环线和三条缺少的管线', 'The ring and the three missing pipes')), hint: L3('Gebäude antippen, dann Felder, dann ein Werk', '先点房子，再点途经的格子，最后点工厂', 'Tap a building, then plots, then a works'),
  init: { teil: 'plan', r: [], akt: [], m: '', a: '0', b: '0', c: '0' }, act: { zurueck: s => { s.m = ''; if (s.akt.length) s.akt = []; else s.r = s.r.slice(0, -1); }, neu }, reset: neu,
  ctl: { zurueck: { t: 'btn', label: L3('letzte Leitung weg', '去掉最后一条', 'remove the last pipe'), vis: w('plan') }, neu: { t: 'btn', label: L3('alles wegräumen', '全部清除', 'clear everything'), vis: w('plan') }, a: { t: 'seg', label: L3('Haus 1 – Strom', '房子 1 – 电', 'House 1 – power'), opts: OP, vis: w('ring') }, b: { t: 'seg', label: L3('Wasser – Haus 3', '水 – 房子 3', 'Water – house 3'), opts: OP, vis: w('ring') }, c: { t: 'seg', label: L3('Haus 2 – Gas', '房子 2 – 气', 'House 2 – gas'), opts: OP, vis: w('ring') } },
  see(s) { if (s.hide) return []; if (s.teil === 'plan') return ['n:' + s.r.length]; const D = D3(s); return D.includes('0') ? [] : [`k:${kreuz(s).length}:${D.filter(x => x === 'b').length}`]; },
  ro(s) {
    if (s.teil === 'ring') { const D = D3(s), n = 6 + D.filter(x => x !== '0').length; return fill(L3('{n} von 9 Leitungen, Kreuzungen: {k}', '9 条管线中已有 {n} 条，交叉：{k} 处', '{n} of 9 pipes, crossings: {k}'), { n, k: kreuz(s).length }); }
    return (s.m ? T(s.m === 'zu' ? L3('Kein freier Weg dorthin. ', '没有空的路通到那里。', 'No free way to there. ') : L3('Diese Leitung gibt es schon. ', '这条管线已经有了。', 'This pipe exists already. ')) : '') + fill(s.akt.length ? L3('{n} von 9 Leitungen liegen. Die nächste ist angefangen.', '9 条管线中已接好 {n} 条。下一条已经开始。', '{n} of 9 pipes are laid. The next one has been started.') : L3('{n} von 9 Leitungen liegen, ohne Kreuzung.', '9 条管线中已接好 {n} 条，没有交叉。', '{n} of 9 pipes are laid, without a crossing.'), { n: s.r.length });
  },
  draw(s, g) {
    if (s.teil === 'plan') { const da = new Set(s.r.map(p => paar(p).join())); for (let j = 0; j < 3; j++) { g.rect(118 + j * 66, 12, 58, 24, `rx:4;fill:${FC[j]}`); g.tx(147 + j * 66, 28, T(WN[j]), 11, 'middle', '#fff', 700); } for (let i = 0; i < 3; i++) { g.tx(104, 64 + i * 42, fill(L3('Haus {i}', '房子 {i}', 'House {i}'), { i: i + 1 }), 12, 'end', 'var(--text)', 700); for (let j = 0; j < 3; j++) { const ok = da.has(i + ',' + (j + 3)); g.rect(118 + j * 66, 44 + i * 42, 58, 34, `rx:4;fill:${ok ? FC[j] : 'none'};fill-opacity:.3;stroke:${ok ? FC[j] : 'var(--line)'};stroke-width:1.5`); if (ok) g.tx(147 + j * 66, 67 + i * 42, '✓', 17, 'middle', 'var(--text)', 700); } } return; }
    const X = ([x, y]) => [170 + 50 * x, 92 + 48 * y], D = D3(s); for (let j = 0; j < 6; j++) g.line(...X(RI(j)), ...X(RI((j + 1) % 6)), `stroke:${FC[rohr(j, (j + 1) % 6)]};stroke-width:3.5`);
    if (!s.hide) { D.forEach((o, d) => { const c = FC[rohr(d, d + 3)]; if (o === 'i') g.line(...X(RI(d)), ...X(RI(d + 3)), `stroke:${c};stroke-width:3`); if (o === 'b') g.line(...X(RI(d)), ...X(RI(d + 3)), `stroke:${c};stroke-width:3;stroke-dasharray:7 4`); if (o === 'a') g.path(aussen(d).map(X), `stroke:${c};stroke-width:3`); }); kreuz(s).forEach(p => g.s.el('circle', { cx: X(p)[0], cy: X(p)[1], r: 8, style: `fill:none;stroke:${COL.red};stroke-width:3` })); }
    for (let j = 0; j < 6; j++) { const [x, y] = X(RI(j)), h = haus(j); g.dot(x, y, h >= 0 ? 'var(--text)' : FC[werk(j)], 11); g.tx(x, y + 4, h >= 0 ? HN[h] : T(WN[werk(j)])[0].toUpperCase(), 12, 'middle', h >= 0 ? 'var(--bg)' : '#fff', 700); }
  },
  build(s, k) {
    const bau = (x, z, h, j, f) => { const o = h >= 0 ? k.box(0.13, 0.11, 0.11, 0xf1e3c6, x, 0.085, z) : k.cyl(0.06, 0.13, FB[j], x, 0.095, z); if (f) k.tap(o, f); const d = h >= 0 ? k.box(0.15, 0.03, 0.13, 0xb0503a, x, 0.155, z) : k.cyl(0.035, 0.05, 0x3b4046, x, 0.18, z); if (f) k.tap(d, f); k.label(V(x, 0.2, z), h >= 0 ? HN[h] : T(WN[j])); };
    if (s.teil === 'plan') {
      const q = 0.168, X = c => [((c % NX) - (NX - 1) / 2) * q, (Math.floor(c / NX) - (NZ - 1) / 2) * q]; k.box(NX * q + 0.06, 0.03, NZ * q + 0.06, 0x8fae72, 0, 0, 0);
      const last = s.akt[s.akt.length - 1]; for (let c = 0; c < NX * NZ; c++) { const [x, z] = X(c); k.tap(k.box(q * 0.94, 0.012, q * 0.94, c === last ? 0xffffff : (c % NX + Math.floor(c / NX)) % 2 ? 0xa9c48b : 0xb4cd97, x, 0.02, z), tippe(c)).castShadow = false; }
      const leg = (p, c) => { for (let i = 1; i < p.length; i++) { const a = X(p[i - 1]), b = X(p[i]); k.rod(V(a[0], 0.05, a[1]), V(b[0], 0.05, b[1]), 0.021, c); } p.slice(1, -1).forEach(y => { const [x, z] = X(y); k.tap(k.ball(0.021, c, x, 0.05, z), tippe(y)); }); };
      s.r.forEach(p => leg(p, FB[paar(p)[1] - 3])); if (s.akt.length) { const b = BAU.indexOf(s.akt[0]); leg(s.akt, b > 2 ? FB[b - 3] : 0xffffff); const [x, z] = X(last); k.ball(0.035, 0xc44832, x, 0.055, z); }
      BAU.forEach((c, i) => { const [x, z] = X(c); bau(x, z, i < 3 ? i : -1, i - 3, tippe(c)); }); return null;
    }
    k.box(2.5, 0.03, 1.75, 0x9fbf82, 0, 0, 0); const M = 0.45, X = ([x, z]) => V(x * M * 1.25, 0.045, z * M), R = 0.018, lei = (p, c) => { for (let i = 1; i < p.length; i++) k.rod(X(p[i - 1]), X(p[i]), R, c); };
    for (let j = 0; j < 6; j++) lei([RI(j), RI((j + 1) % 6)], FB[rohr(j, (j + 1) % 6)]);
    if (!s.hide) { D3(s).forEach((o, d) => { const c = FB[rohr(d, d + 3)], a = RI(d), b = RI(d + 3); if (o === 'i') lei([a, b], c); if (o === 'a') lei(aussen(d), c); if (o === 'b') { const p = []; for (let t = 0; t <= 20; t++) { const v = X([a[0] + (b[0] - a[0]) * t / 20, a[1] + (b[1] - a[1]) * t / 20]); v.y += (0.3 + 0.13 * d) * Math.sin(Math.PI * t / 20); p.push(v); } k.tube(p, R, c); } }); kreuz(s).forEach(p => { const v = X(p); k.ball(0.04, 0xc44832, v.x, 0.06, v.z); }); }
    for (let j = 0; j < 6; j++) { const v = X(RI(j)); bau(v.x, v.z, haus(j), werk(j)); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.leitung3d = makeSim({ modell });
