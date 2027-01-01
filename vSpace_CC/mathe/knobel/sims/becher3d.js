/* Even or odd – lesson MK-B02, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'summe' (a, b 1 … 9 as strips two cubes wide) | 'becher' (n 6 | 7 cups, z = '0' upside down / '1' upright, two taps turn two cups, m = marked cup or −1, zuege)
        | 'zeichen' (nn 6 | 7: numbers 1 … nn, vz = string of + and −)
   seen 'p:gg' 'p:gu' 'p:uu' · 'fertig:<n>' · 'versuch' (four moves with seven cups) · 'null:<nn>' (sum 0) · 'eins:<nn>' (sum 1 or −1). Registers window.Sims.becher3d(init). */
import { T, L3, V, COL, THREE, fill, sg, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, Z = s => s.z.padEnd(s.n, '0').slice(0, s.n), oben = s => [...Z(s)].filter(x => x === '1').length, W = s => s.vz.padEnd(s.nn, '+').slice(0, s.nn), sum = s => [...W(s)].reduce((a, x, i) => a + (x === '+' ? i + 1 : -i - 1), 0);
const neu = s => { s.z = ''; s.m = -1; s.zuege = 0; }, neuV = s => { s.vz = ''; };
const tipp = i => s => { if (s.m === i) { s.m = -1; return; } if (s.m < 0) { s.m = i; return; } const a = [...Z(s)]; [i, s.m].forEach(j => { a[j] = a[j] === '1' ? '0' : '1'; }); s.z = a.join(''); s.m = -1; s.zuege++; };
const dreh = i => s => { const a = [...W(s)]; a[i] = a[i] === '+' ? '-' : '+'; s.vz = a.join(''); }, art = (a, b) => [a, b].map(x => (x % 2 ? 'u' : 'g')).sort().join('');
const modell = {
  cam: [V(0.15, 1.15, 2.3), V(0, 0.3, 0)], schem: s => ({ summe: L3('Zweierreihen', '排成两行', 'Rows of two'), becher: L3('Zwei Becher antippen: beide drehen sich', '点两个杯子：两个都翻转', 'Tap two cups: both turn over'), zeichen: L3('Zahl antippen: Vorzeichen wechselt', '点数字：正负号改变', 'Tap a number: its sign changes') }[s.teil]),
  hint: L3('Ziehen: drehen · Becher oder Türme: antippen', '拖动：旋转 · 杯子或方塔：点击', 'Drag: rotate · cups or towers: tap'), init: { teil: 'summe', a: 4, b: 6, n: 6, z: '', m: -1, zuege: 0, nn: 7, vz: '' }, act: { neu, neuV }, reset: s => { neu(s); neuV(s); },
  ctl: {
    a: { t: 'sl', min: 1, max: 9, step: 1, label: L3('Blaue Würfel', '蓝方块', 'Blue cubes'), vis: w('summe') }, b: { t: 'sl', min: 1, max: 9, step: 1, label: L3('Gelbe Würfel', '黄方块', 'Yellow cubes'), vis: w('summe') },
    n: { t: 'seg', label: L3('Becher', '杯子', 'Cups'), opts: [[6, '6'], [7, '7']], on: neu, vis: w('becher') }, neu: { t: 'btn', label: L3('von vorn', '重新开始', 'start again'), vis: w('becher') },
    nn: { t: 'seg', label: L3('Zahlen', '数字', 'Numbers'), opts: [[7, L3('1 bis 7', '1 到 7', '1 to 7')], [6, L3('1 bis 6', '1 到 6', '1 to 6')]], on: neuV, vis: w('zeichen') }, neuV: { t: 'btn', label: L3('alle auf +', '全部变成 +', 'all to +'), vis: w('zeichen') }
  },
  see(s) { if (s.hide) return []; if (s.teil === 'summe') return ['p:' + art(s.a, s.b)]; if (s.teil === 'becher') return [oben(s) === s.n && 'fertig:' + s.n, s.n === 7 && s.zuege >= 4 && 'versuch'].filter(Boolean); const x = Math.abs(sum(s)); return x === 0 ? ['null:' + s.nn] : x === 1 ? ['eins:' + s.nn] : []; },
  ro(s) {
    const gu = x => T(x % 2 ? L3('ungerade', '奇数', 'odd') : L3('gerade', '偶数', 'even'));
    if (s.teil === 'summe') return fill(L3('{a} ({x}) + {b} ({y}) = {c} ({z})', '{a}（{x}）+ {b}（{y}）= {c}（{z}）', '{a} ({x}) + {b} ({y}) = {c} ({z})'), { a: s.a, x: gu(s.a), b: s.b, y: gu(s.b), c: s.a + s.b, z: gu(s.a + s.b) });
    if (s.teil === 'becher') return fill(L3('Züge: {z}. Aufrecht: {o} ({g}), auf dem Kopf: {k} ({h}).', '步数：{z}。正放：{o} 个（{g}），倒扣：{k} 个（{h}）。', 'Moves: {z}. Upright: {o} ({g}), upside down: {k} ({h}).'), { z: s.zuege, o: oben(s), g: gu(oben(s)), k: s.n - oben(s), h: gu(s.n - oben(s)) });
    return fill(L3('Ergebnis: {s} ({g})', '结果：{s}（{g}）', 'Result: {s} ({g})'), { s: sg(sum(s)), g: gu(Math.abs(sum(s))) });
  },
  draw(s, g) {
    if (s.teil === 'summe') { const q = 17; [[s.a, COL.blue, 30], [s.b, COL.gold, 200]].forEach(([n, c, x]) => { for (let i = 0; i < n; i++) g.rect(x + Math.floor(i / 2) * (q + 3), 50 + (i % 2) * (q + 3), q, q, `rx:2;fill:${c}`); g.tx(x + 48, 36, n, 15, 'middle', c, 700); }); if (s.hide) g.tx(170, 140, '?', 28, 'middle', COL.red, 700); else for (let i = 0; i < s.a + s.b; i++) g.rect(75 + Math.floor(i / 2) * (q + 3), 116 + (i % 2) * (q + 3), q, q, `rx:2;fill:${i < s.a ? COL.blue : COL.gold}`); return; }
    if (s.teil === 'becher') { const z = Z(s), d = 300 / s.n; for (let i = 0; i < s.n; i++) { const x = 20 + d * (i + 0.5), auf = z[i] === '1', e = g.s.el('g', {}); e.append(g.rect(x - d / 2, 30, d, 110, 'fill:transparent'), g.s.el('polygon', { points: auf ? `${x - 17},62 ${x + 17},62 ${x + 12},112 ${x - 12},112` : `${x - 12},62 ${x + 12},62 ${x + 17},112 ${x - 17},112`, style: `fill:${auf ? COL.green : COL.red};stroke:${s.m === i ? 'var(--text)' : 'none'};stroke-width:3` })); g.tap(e, tipp(i), 'Becher ' + (i + 1)); } g.line(20, 113, 320, 113, 'stroke:var(--text);stroke-width:1'); g.tx(170, 158, fill(L3('aufrecht: {o} von {n}', '正放：{o} / {n}', 'upright: {o} of {n}'), { o: oben(s), n: s.n }), 13, 'middle', 'var(--text)', 700); return; }
    const d = 300 / s.nn, v = W(s); for (let i = 0; i < s.nn; i++) { const x = 20 + d * i, p = v[i] === '+', e = g.s.el('g', {}); const t = g.tx(x + d / 2, 86, (p ? '+' : '−') + (i + 1), 17, 'middle', '#fff', 700); e.append(g.rect(x + 3, 60, d - 6, 40, `rx:5;fill:${p ? COL.blue : COL.red}`), t); g.tap(e, dreh(i), String(i + 1)); } g.tx(170, 142, '= ' + (s.hide ? '?' : sg(sum(s))), 24, 'middle', 'var(--text)', 700);
  },
  build(s, k) {
    if (s.teil !== 'zeichen') k.box(2.3, 0.05, 1.3, 0xd9cfbd, 0, 0, 0);
    if (s.teil === 'summe') { const d = 0.115, c = (i, x, z, f) => k.box(0.105, 0.105, 0.105, f, x + Math.floor(i / 2) * d, 0.08, z + (i % 2) * d), L = Math.ceil((s.a + s.b) / 2); for (let i = 0; i < s.a; i++) c(i, -0.75, -0.3, 0x2f6fae); for (let i = 0; i < s.b; i++) c(i, 0.25, -0.3, 0xe0a030); k.label(V(-0.55, 0.2, -0.25), String(s.a)); k.label(V(0.45, 0.2, -0.25), String(s.b)); if (s.hide) { k.label(V(0, 0.12, 0.35), '?'); return null; } for (let i = 0; i < s.a + s.b; i++) c(i, -(L - 1) * d / 2, 0.25, i < s.a ? 0x2f6fae : 0xe0a030); k.label(V(0, 0.2, 0.3), String(s.a + s.b)); return null; }
    if (s.teil === 'becher') { const z = Z(s), pr = [[0.068, 0], [0.095, 0.26], [0.085, 0.26], [0.06, 0.015], [0, 0.015]].map(([x, y]) => new THREE.Vector2(x, y)); pr.unshift(new THREE.Vector2(0, 0)); for (let i = 0; i < s.n; i++) { const x = (i - (s.n - 1) / 2) * 0.29, auf = z[i] === '1', m = k.mat(auf ? 0x2e8a6e : 0xc44832); m.side = THREE.DoubleSide; const o = k.add(new THREE.LatheGeometry(pr, 32), m, x, auf ? 0.027 : 0.287, 0); if (!auf) o.rotation.x = Math.PI; if (s.m === i) o.position.y += 0.13; k.tap(o, tipp(i)); } return null; }
    const v = W(s), h = 0.066, g = k.box(2.1, 0.02, 0.6, 0xd9cfbd, 0, 0.35, 0); g.receiveShadow = true; for (let i = 0; i < s.nn; i++) { const x = (i - (s.nn - 1) / 2) * 0.28, p = v[i] === '+'; for (let j = 0; j <= i; j++) k.tap(k.box(0.17, h - 0.006, 0.17, p ? 0x2f6fae : 0xc44832, x, 0.35 + (p ? 1 : -1) * (0.012 + h * (j + 0.5)), 0), dreh(i)); k.label(V(x, p ? 0.37 + h * (i + 1) : 0.24 - h * (i + 1), 0.05), (p ? '+' : '−') + (i + 1)); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.becher3d = makeSim({ modell });
