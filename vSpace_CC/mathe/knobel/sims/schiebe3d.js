/* The sliding puzzle – lesson MK-B32, built on mathe/idee/sims/kit3d.js (ES module).
   anf = start position (nine numbers row by row, 0 = gap), f = position now, zug = number of moves, art '' | 'h' (sideways) | 'v' (up or down), d = change of the disorder in the last move
   Tap a tile next to the gap. Disorder = number of pairs of tiles in which the larger one comes first (reading order, without the gap).
   seen 'h' 'v' · 'dv:<d>' · 'u:<disorder>' · 'z:<moves>' · 'ziel'. Registers window.Sims.schiebe3d(init). */
import { T, L3, V, COL, fill, sg, makeSim } from '../../idee/sims/kit3d.js';
const ZIEL = '1,2,3,4,5,6,7,8,0', fehl = f => { const a = f.filter(x => x), o = []; for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) if (a[i] > a[j]) o.push([a[i], a[j]]); return o; };
const nachbar = (i, j) => (Math.floor(i / 3) === Math.floor(j / 3) && Math.abs(i - j) === 1 ? 'h' : Math.abs(i - j) === 3 ? 'v' : '');
const zieh = i => s => { const l = s.f.indexOf(0), a = nachbar(i, l); if (!a) return; const v = fehl(s.f).length, f = s.f.slice(); f[l] = f[i]; f[i] = 0; s.f = f; s.zug++; s.art = a; s.d = fehl(f).length - v; };
const neu = s => { s.f = s.anf.slice(); s.zug = 0; s.art = ''; s.d = 0; };
const modell = {
  cam: [V(0, 1.55, 1.25), V(0, 0.05, 0.03)], schem: L3('Alle Steine in einer Reihe gelesen', '把所有方块读成一行', 'All tiles read in one row'), hint: L3('Stein neben der Lücke antippen', '点空位旁边的方块', 'Tap a tile next to the gap'),
  init: { anf: [1, 2, 3, 4, 5, 6, 7, 8, 0], f: [1, 2, 3, 4, 5, 6, 7, 8, 0], zug: 0, art: '', d: 0 }, act: { neu }, ready: neu, ctl: { neu: { t: 'btn', label: L3('von vorn', '重新开始', 'start again') } },
  see(s) { if (s.hide) return []; return ['u:' + fehl(s.f).length, 'z:' + s.zug, s.art, s.art === 'v' && 'dv:' + s.d, s.f.join() === ZIEL && 'ziel'].filter(Boolean); },
  ro(s) { const u = fehl(s.f).length; return fill(L3('Züge: {z} · Fehlstände: {u} ({g})', '步数：{z} · 逆序数：{u}（{g}）', 'moves: {z} · disorder: {u} ({g})'), { z: s.zug, u, g: T(u % 2 ? L3('ungerade', '奇数', 'odd') : L3('gerade', '偶数', 'even')) }) + (s.art ? ' · ' + fill(s.art === 'h' ? L3('letzter Zug seitwärts: {d}', '上一步横移：{d}', 'last move sideways: {d}') : L3('letzter Zug senkrecht: {d}', '上一步竖移：{d}', 'last move up or down: {d}'), { d: (s.d > 0 ? '+' : '') + sg(s.d) }) : '') + (s.f.join() === ZIEL ? ' · ' + T(L3('geschafft!', '完成！', 'done!')) : ''); },
  draw(s, g) {
    const a = s.f.filter(x => x), X = i => 30 + i * 40; if (!s.hide) fehl(s.f).forEach(([p, q]) => { const x = X(a.indexOf(p)), y = X(a.indexOf(q)), h = 18 + (y - x) * 0.28; g.s.el('path', { d: `M${x},104 Q${(x + y) / 2},${104 - 2 * h} ${y},104`, style: `fill:none;stroke:${COL.red};stroke-width:1.5;stroke-opacity:.8` }); });
    a.forEach((n, i) => { g.rect(X(i) - 15, 106, 30, 30, `fill:${n % 2 ? COL.blue : COL.gold};fill-opacity:.55;stroke:var(--text)`); g.tx(X(i), 127, n, 16, 'middle', 'var(--text)', 700); }); if (!s.hide) g.tx(170, 160, fill(L3('jeder Bogen: die größere Zahl steht vor der kleineren', '每条弧：较大的数排在较小的前面', 'every arc: the larger number comes before the smaller one'), {}), 10);
  },
  build(s, k) {
    const q = 0.34; k.box(1.16, 0.04, 1.16, 0x6d5a41, 0, 0, 0); [[0, -0.56, 1.16, 0.06], [0, 0.56, 1.16, 0.06], [-0.56, 0, 0.06, 1.16], [0.56, 0, 0.06, 1.16]].forEach(([x, z, w, d]) => k.box(w, 0.12, d, 0x8a7454, x, 0.06, z));
    s.f.forEach((n, i) => { if (!n) return; const x = (i % 3 - 1) * q, z = (Math.floor(i / 3) - 1) * q; k.tap(k.box(q * 0.95, 0.09, q * 0.95, n % 2 ? 0x4f8fd0 : 0xe0b040, x, 0.07, z), zieh(i)); k.text(n, x, 0.118, z, 0.2, { color: '#22262b' }); }); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.schiebe3d = makeSim({ modell });
