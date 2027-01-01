/* Measuring with two jugs – lesson MK-C02, built on mathe/idee/sims/kit3d.js (ES module).
   keys p 0 (3 l and 5 l) | 1 (4 l and 6 l) | 2 (4 l and 7 l); teil 'spiel' (u, v litres in the jugs, buttons fill / empty / pour, zuege)
        | 'plan' (always the same rule: fill the small jug, pour into the large one, empty the large one when full; k small jugs used: k·a mod b in the large one)
   seen 'l:<p>:<litres>' (one jug holds exactly that) · 'k:<p>:<k>' · 'versuch:<p>' (6 moves or more). Registers window.Sims.umfuellen3d(init). */
import { T, L3, V, COL, THREE, fill, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, PA = [[3, 5], [4, 6], [4, 7]], leer = s => { s.u = 0; s.v = 0; s.zuege = 0; s.weg = '0,0'; };
const zug = f => s => { const [a, b] = PA[s.p], o = [s.u, s.v]; f(s, a, b); if (o[0] !== s.u || o[1] !== s.v) { s.zuege++; s.weg += ' ' + s.u + ',' + s.v; } };
const A = { fa: zug((s, a) => { s.u = a; }), fb: zug((s, a, b) => { s.v = b; }), la: zug(s => { s.u = 0; }), lb: zug(s => { s.v = 0; }), ab: zug((s, a, b) => { const d = Math.min(s.u, b - s.v); s.u -= d; s.v += d; }), ba: zug((s, a) => { const d = Math.min(s.v, a - s.u); s.v -= d; s.u += d; }), neu: leer };
const N = { fa: L3('kleinen Krug füllen', '灌满小壶', 'fill the small jug'), fb: L3('großen Krug füllen', '灌满大壶', 'fill the large jug'), ab: L3('klein → groß', '小壶 → 大壶', 'small → large'), ba: L3('groß → klein', '大壶 → 小壶', 'large → small'), la: L3('kleinen leeren', '倒空小壶', 'empty the small one'), lb: L3('großen leeren', '倒空大壶', 'empty the large one'), neu: L3('von vorn', '重新开始', 'start again') };
const modell = {
  cam: [V(0.1, 0.85, 1.9), V(0, 0.32, 0)], schem: s => (s.teil === 'spiel' ? L3('Dein Weg im Plan der Füllstände', '水量图上的路线', 'Your path in the plan of the levels') : L3('Was nach jedem kleinen Krug im großen steht', '每倒一次小壶后大壶里的水量', 'What is in the large jug after each small one')), init: { teil: 'spiel', p: 0, u: 0, v: 0, zuege: 0, weg: '0,0', k: 0 }, reset: leer, act: A,
  ctl: { p: { t: 'seg', label: L3('Krüge', '水壶', 'Jugs'), opts: PA.map((q, i) => [i, L3(`${q[0]} l und ${q[1]} l`, `${q[0]} 升和 ${q[1]} 升`, `${q[0]} l and ${q[1]} l`)]), on: leer }, ...Object.fromEntries(Object.keys(N).map(x => [x, { t: 'btn', label: N[x], vis: w('spiel') }])), k: { t: 'sl', min: 0, max: 7, step: 1, label: L3('So oft den kleinen Krug gefüllt', '灌满小壶的次数', 'How often the small jug was filled'), vis: w('plan') } },
  see: s => (s.hide ? [] : s.teil === 'plan' ? [`k:${s.p}:${s.k}`] : [`l:${s.p}:${s.u}`, `l:${s.p}:${s.v}`, s.zuege >= 6 && 'versuch:' + s.p].filter(Boolean)),
  ro(s) {
    const [a, b] = PA[s.p]; if (s.teil === 'spiel') return fill(L3('Klein: {u} l, groß: {v} l. Züge: {z}', '小壶：{u} 升，大壶：{v} 升。步数：{z}', 'Small: {u} l, large: {v} l. Moves: {z}'), { u: s.u, v: s.v, z: s.zuege });
    const q = Math.floor(s.k * a / b); return fill(L3('{k} · {a} − {q} · {b} = {r}', '{k} × {a} − {q} × {b} = {r}', '{k} · {a} − {q} · {b} = {r}'), { k: s.k, a, q, b, r: s.k * a - q * b });
  },
  draw(s, g) {
    const [a, b] = PA[s.p];
    if (s.teil === 'spiel') { const q = Math.min(30, 130 / a), X = v => 62 + v * q, Y = u => 150 - u * q; for (let v = 0; v <= b; v++) { g.line(X(v), Y(0), X(v), Y(a), 'stroke:var(--line);stroke-width:1'); g.tx(X(v), 165, v, 11, 'middle', 'var(--text)', 600); } for (let u = 0; u <= a; u++) { g.line(X(0), Y(u), X(b), Y(u), 'stroke:var(--line);stroke-width:1'); g.tx(50, Y(u) + 4, u, 11, 'middle', 'var(--text)', 600); } g.tx(X(b) + 12, 165, T(L3('groß', '大壶', 'large')), 11, 'start', 'var(--muted)', 600); g.tx(50, Y(a) - 10, T(L3('klein', '小壶', 'small')), 11, 'middle', 'var(--muted)', 600); if (s.hide) return; const W = s.weg.split(' ').map(x => x.split(',').map(Number)).slice(-9); W.forEach(([u, v], i) => { if (i) { const [c, d] = W[i - 1]; g.line(X(d), Y(c), X(v), Y(u), `stroke:${COL.gold};stroke-width:3;opacity:${0.35 + 0.65 * i / W.length}`); } }); W.forEach(([u, v]) => g.dot(X(v), Y(u), COL.gold, 4)); g.dot(X(s.v), Y(s.u), COL.red, 7); return; }
    const q = 300 / 8; for (let k = 0; k <= 7; k++) { const r = k * a % b, x = 24 + k * q, da = k <= s.k && !s.hide, H = 110; g.rect(x, 26, q - 9, H, 'rx:3;fill:none;stroke:var(--line);stroke-width:1.5'); if (da) g.rect(x + 1, 26 + H - H * r / b, q - 11, H * r / b, 'fill:' + (k === s.k ? COL.gold : COL.blue)); g.tx(x + q / 2 - 4, 18, da ? r : '?', 14, 'middle', k === s.k ? COL.gold : 'var(--text)', 700); g.tx(x + q / 2 - 4, 153, k, 11, 'middle', 'var(--muted)', 600); }
  },
  build(s, k) {
    const [a, b] = PA[s.p], h = 0.082; k.box(2.0, 0.05, 1.1, 0xb98a5a, 0, 0, 0);
    const krug = (x, max, v, tapF) => { const r = 0.2, H = max * h; const g = k.add(zyl(r, H), k.glass(0x9fc4dc, 0.28), x, 0.04 + H / 2, 0, false); k.cyl(r, 0.012, 0xcfd8de, x, 0.032, 0, 40); if (v && !s.hide) k.cyl(r * 0.95, v * h, k.mat(0x3f8fd0, { transparent: true, opacity: 0.82 }), x, 0.04 + v * h / 2, 0, 40); for (let i = 1; i <= max; i++) { const m = k.add(ring(r), 0x4a5560, x, 0.04 + i * h, 0, false); m.rotation.x = Math.PI / 2; } k.label(V(x, 0.06 + H, 0), s.hide ? '?' : fill(L3('{v} von {m} l', '{v} / {m} 升', '{v} of {m} l'), { v, m: max })); if (tapF) k.tap(g, tapF); };
    if (s.teil === 'spiel') { krug(-0.42, a, s.u, s.u ? A.ab : A.fa); krug(0.42, b, s.v, s.v ? A.ba : A.fb); } else { krug(-0.42, a, a, null); krug(0.42, b, s.k * a % b, null); } return null;
  }
};
function zyl(r, H) { return new THREE.CylinderGeometry(r, r, H, 40, 1, true); }
function ring(r) { return new THREE.TorusGeometry(r, 0.0035, 6, 40); }
window.Sims = window.Sims || {};
window.Sims.umfuellen3d = makeSim({ modell });
