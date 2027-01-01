/* Checks the open challenges (werkstatt/): node tools/check-werkstatt.js
   – texts in three languages with the same {…}, lessons exist, medal limits in order;
   – rounds 4 and 5: the best known designs still win gold, and random designs only give reasons that have a text. */
'use strict';
const fs = require('fs'), path = require('path'), url = require('url'), W = path.join(__dirname, '..'), lies = f => fs.readFileSync(path.join(W, f), 'utf8');
global.window = global; global.CC = { I18N: { num: (x, d) => Number(x).toFixed(d || 0), t: o => o.de } }; window.CURRICULA = {};
fs.readdirSync(W).filter(d => fs.existsSync(path.join(W, d, 'curriculum.js'))).forEach(d => (0, eval)(lies(d + '/curriculum.js')));
const ids = new Set(Object.values(window.CURRICULA).flatMap(c => c.fields.flatMap(f => (f.lessons || []).map(l => f.prefix + '-' + l[0])))), fehler = [], sag = x => fehler.push(x);
['', 2, 3, 4, 5].forEach(n => (0, eval)(lies(`werkstatt/liste${n}.js`)));
const L = window.WERKSTATT, ph = s => (s.match(/\{\w+\}/g) || []).sort().join();
const geh = (o, p) => { if (!o || typeof o !== 'object') return; if ('de' in o) { ['zh', 'en'].forEach(l => { if (!o[l]) sag(`${p}: no ${l}`); else if (ph(o[l]) !== ph(o.de)) sag(`${p}: {…} differ in ${l}`); }); return; } Object.keys(o).forEach(k => geh(o[k], p + '.' + k)); };
if (new Set(L.map(c => c.id)).size !== L.length) sag('ids not unique'); L.forEach(c => { geh(c, c.id); c.mehr.forEach(m => ids.has(m) || sag(`${c.id}: no lesson ${m}`)); c.levels.forEach((z, i) => z.gold < z.silber || sag(`${c.id}.${i}: gold limit not below silver`)); });
const reihe = (k, a) => Object.fromEntries(a.map((x, i) => [k + i, x]));
(async () => {
  const lade = f => import(url.pathToFileURL(path.join(W, f)).href), A = await lade('werkstatt/regeln4.js'), B = await lade('werkstatt/regeln5.js'), S = B.SUCHE;
  const r = (a, b, s) => a + Math.round(Math.random() * (b - a) / s) * s, aus = R => Object.fromEntries(Object.entries(R).map(([k, x]) => [k, r(...x)])), misch = n => [...Array(n).keys()].sort(() => Math.random() - 0.5);
  const T = {
    mobile: [A.pruefeMobile, [{ l0: 12, r0: 9.5, l1: 6.5, r1: 6.5, l2: 4.5, r2: 3, p0: 3, p1: 2, p2: 0, p3: 1 }, { l0: 12.5, r0: 19, l1: 6.5, r1: 4.5, l2: 13.5, r2: 6, l3: 5, r3: 10, p0: 3, p1: 4, p2: 1, p3: 2, p4: 0 }], lv => ({ ...reihe('p', misch(4 + lv)), ...aus(Object.fromEntries([0, 1, 2, 3].flatMap(i => [['l' + i, [2, 40, 0.5]], ['r' + i, [2, 40, 0.5]]]))) })],
    garten: [A.pruefeGarten, [reihe('a', [6, 6, 6, 5, 5, 4]), { ...reihe('a', [0, 1, 2, 3, 3, 3]), q: 4 }], () => aus({ a0: [0, 7, 1], a1: [0, 7, 1], a2: [0, 7, 1], a3: [0, 7, 1], a4: [0, 7, 1], a5: [0, 7, 1], q: [1, 6, 1] })],
    kanne: [A.pruefeKanne, [{ d: 9.6, s: 1.8, b: 2.9 }, { d: 6.1, n: 3, h: 3.5, g: 2, v: 3, m: 1 }], () => aus({ d: [5, 14, 0.1], s: [0.2, 6, 0.1], b: [0.2, 6, 0.1], n: [3, 7, 0.1], h: [1, 10, 0.1], g: [2, 20, 1], v: [0, 3, 1], m: [0, 2, 1] })],
    mars: [A.pruefeMars, [{ D: 12, h: 5.4, r: 530, F: 7.5 }, { D: 20, h: 2.2, r: 330, F: 8.5 }], () => aus({ D: [4, 24, 0.5], h: [0.5, 14, 0.1], r: [20, 1000, 10], F: [4, 40, 0.5] })],
    tropf: [A.pruefeTropf, [{ ...reihe('r', [8.6, 10.4, 11.7, 12.4, 13.4]), o: 2.45 }, { a: 7, b: 12.5, ha: 29.5, hb: 7, oa: 0.75, ob: 1 }], () => aus({ r0: [2, 14, 0.1], r1: [2, 14, 0.1], r2: [2, 14, 0.1], r3: [2, 14, 0.1], r4: [2, 14, 0.1], o: [0.5, 5, 0.05], a: [4, 16, 0.5], b: [4, 16, 0.5], ha: [5, 30, 0.5], hb: [5, 30, 0.5], oa: [0.5, 4, 0.05], ob: [0.5, 4, 0.05] })],
    kran: [B.pruefeKran, [{ g: 9.5, c: 20, b: 6.25, z: 0, j: 1.6, w: 0.9 }, { g: 38.5, c: 9, b: 4.5, z: 7, j: 0.8, w: 0.8 }], () => aus({ g: [0, 50, 0.5], c: [4, 24, 0.5], b: [2, 12, 0.25], z: [0, 120, 1], j: [0.5, 4, 0.1], w: [0.8, 4, 0.1] })],
    bergauto: [B.pruefeBerg, [{ i1: 8, i2: 3, D: 9.5, x: 0.4 }, { i1: 10, i2: 4, i3: 2, D: 8, x: 0.2 }], () => aus({ i1: [2, 40, 0.5], i2: [2, 40, 0.5], i3: [2, 40, 0.5], D: [4, 12, 0.5], x: [0, 1, 0.05] })],
    schiff: [B.pruefeSchiff, [{ k: [9, 4, 0, -1, 7, -1, 3, -1, 8, -1, 2, -1, 5, -1, 6, -1, 1, -1] }, { k: [6, -1, 0, 7, 11, 3, 9, -1, 4, -1, 8, -1, 2, 10, 1, -1, 5, -1] }], lv => ({ k: misch(18).map(q => (q < 10 + 2 * lv ? q : -1)) })],
    xylo: [B.pruefeXylo, [{ t: 23, l0: 436, l1: 411, l2: 388, l3: 356, l4: 308 }, { L: 474, a: 14.5, w: 78 }], lv => aus(S(lv).xylo()[1])],
    magnet: [B.pruefeMagnet, [{ D: 13, n: 330, d: 1.3, h: 2.5 }, { D: 18, n: 380, d: 2.7, h: 6.5 }], () => aus({ D: [4, 30, 0.5], n: [50, 2000, 10], d: [0.5, 5, 0.1], h: [2, 20, 0.5] })]
  };
  for (const id in T) { const c = L.find(x => x.id === id), [f, best, zufall] = T[id], da = {}; best.forEach((d, lv) => {
    const q = f(d, lv), z = c.levels[lv]; if (!q.ok || q.wert > z.gold) sag(`${id}.${lv}: best design gives ${q.grund || q.wert}, gold ${z.gold}`);
    for (let i = 0; i < (id === 'xylo' && lv ? 40 : 300); i++) { const e = f(zufall(lv), lv), g = e.grund; da[g || 'ok'] = (da[g || 'ok'] || 0) + 1; if (e.ok === !!g) sag(`${id}.${lv}: ok and reason disagree`); if (g && !c.grund[g]) sag(`${id}: no text for ${g}`); if (!Number.isFinite(e.wert)) sag(`${id}.${lv}: score ${e.wert}`); const w = c.werte(e), t = g ? c.grund[g] : c.gut; (t && t.de.match(/\{(\w+)\}/g) || []).forEach(p => { const v = w[p.slice(1, -1)]; if (v === undefined || v === '' || /NaN|undefined|Infinity/.test(v)) sag(`${id}.${lv}: ${p} = ${v} in ${g || 'gut'}`); }); } });
    if (process.argv[2] === 'show') console.log(id, JSON.stringify(da)); }
  console.log(fehler.length ? [...new Set(fehler)].slice(0, 40).join('\n') : `ok: ${L.length} challenges, ${L.reduce((s, c) => s + c.levels.length, 0)} levels`); process.exit(fehler.length ? 1 : 0);
})();
