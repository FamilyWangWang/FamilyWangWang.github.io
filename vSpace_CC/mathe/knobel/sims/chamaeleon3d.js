/* Invariants – lesson MK-B04, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'insel' (start i 'A' = 3 red, 4 green, 7 blue | 'B' = 3, 4, 5; c 'r,g,b' = current numbers, zuege; two of different colour meet → both take the third colour)
        | 'tafel' (t = numbers on the board '1,2,…', m = marked place or −1; two tapped numbers are replaced by their difference)
   invariants: the three remainders on division by 3 as a set; the parity of the sum
   seen 'gleich:<i>' · 'versuch' (six meetings on island B) · 'ende:<number>'. Registers window.Sims.chamaeleon3d(init). */
import { T, L3, V, COL, THREE, fill, makeSim } from '../../idee/sims/kit3d.js';
import { gruppe, hinein } from '../../../technik/shared/teile.js';
const w = x => s => s.teil === x, ST = { A: [3, 4, 7], B: [3, 4, 5] }, C = s => (s.c ? s.c.split(',').map(Number) : ST[s.i]), FA = [0xd64f3a, 0x3fa05a, 0x2f6fae], CS = [COL.red, COL.green, COL.blue], START = '1,2,3,4,5,6', A = s => s.t.split(',').map(Number);
const neu = s => { s.c = ''; s.zuege = 0; }, neuT = s => { s.t = START; s.m = -1; };
const treff = (a, b) => s => { const c = C(s).slice(), d = 3 - a - b; if (!c[a] || !c[b]) return; c[a]--; c[b]--; c[d] += 2; s.c = c.join(','); s.zuege++; }, NAM = [L3('Rot', '红', 'red'), L3('Grün', '绿', 'green'), L3('Blau', '蓝', 'blue')], lb = (a, b) => L3(`${NAM[a].de} trifft ${NAM[b].de}`, `${NAM[a].zh}遇${NAM[b].zh}`, `${NAM[a].en} meets ${NAM[b].en}`);
const tipp = i => s => { const a = A(s); if (a.length < 2) return; if (s.m === i) { s.m = -1; return; } if (s.m < 0) { s.m = i; return; } const d = Math.abs(a[i] - a[s.m]), lo = Math.min(i, s.m), hi = Math.max(i, s.m); a.splice(hi, 1); a[lo] = d; s.t = a.join(','); s.m = -1; };
function tier(k, f, x, z, r) { const g = gruppe(k, x, 0.03, z), b = k.ball(0.07, f, 0, 0.075, 0), h = k.ball(0.045, f, 0.095, 0.1, 0), c = k.add(new THREE.ConeGeometry(0.04, 0.07, 10), f, 0.07, 0.15, 0), t = k.add(new THREE.TorusGeometry(0.035, 0.013, 8, 18, 5), f, -0.115, 0.07, 0); b.scale.set(1.35, 0.85, 0.75); c.rotation.z = 0.5; hinein(g, b, h, c, t, [1, -1].flatMap(q => [k.ball(0.018, 0xffffff, 0.115, 0.118, q * 0.034), k.ball(0.009, 0x1c1f22, 0.128, 0.12, q * 0.042), k.box(0.018, 0.06, 0.018, f, 0.045, 0.03, q * 0.045), k.box(0.018, 0.06, 0.018, f, -0.045, 0.03, q * 0.045)])); g.rotation.y = r; return g; }
const modell = {
  cam: [V(0.1, 1.35, 2.2), V(0, 0.1, 0)], schem: s => (s.teil === 'insel' ? L3('Anzahl und Rest beim Teilen durch 3', '只数与除以 3 的余数', 'Number and remainder on division by 3') : L3('Zwei Zahlen antippen', '点两个数', 'Tap two numbers')),
  init: { teil: 'insel', i: 'A', c: '', zuege: 0, t: START, m: -1 }, act: { k01: treff(0, 1), k02: treff(0, 2), k12: treff(1, 2), neu, neuT }, reset: s => { neu(s); neuT(s); }, hint: L3('Ziehen: drehen · Zahlen: antippen', '拖动：旋转 · 数字：点击', 'Drag: rotate · numbers: tap'),
  ctl: {
    i: { t: 'seg', label: L3('Insel', '岛', 'Island'), opts: [['A', 'A: 3 · 4 · 7'], ['B', 'B: 3 · 4 · 5']], on: neu, vis: w('insel') }, k01: { t: 'btn', label: lb(0, 1), vis: w('insel') }, k02: { t: 'btn', label: lb(0, 2), vis: w('insel') }, k12: { t: 'btn', label: lb(1, 2), vis: w('insel') }, neu: { t: 'btn', label: L3('von vorn', '重新开始', 'start again'), vis: w('insel') },
    neuT: { t: 'btn', label: L3('von vorn', '重新开始', 'start again'), vis: w('tafel') }
  },
  see(s) { if (s.hide) return []; if (s.teil === 'tafel') return A(s).length === 1 ? ['ende:' + s.t] : []; const c = C(s); return [c.filter(x => x).length === 1 && 'gleich:' + s.i, s.i === 'B' && s.zuege >= 6 && 'versuch'].filter(Boolean); },
  ro(s) {
    if (s.teil === 'tafel') { const a = A(s), S = a.reduce((x, y) => x + y, 0); return fill(a.length === 1 ? L3('Übrig bleibt die {z}.', '最后剩下 {z}。', 'What remains is {z}.') : L3('Summe der Zahlen: {s} ({g}).', '各数之和：{s}（{g}）。', 'Sum of the numbers: {s} ({g}).'), { z: a[0], s: S, g: T(S % 2 ? L3('ungerade', '奇数', 'odd') : L3('gerade', '偶数', 'even')) }); }
    const c = C(s); return c.filter(x => x).length === 1 ? fill(L3('Nach {z} Treffen sind alle 14 gleich!', '{z} 次相遇后，14 只全部同色！', 'After {z} meetings all 14 are the same!'), { z: s.zuege }) : fill(L3('Treffen: {z}. Rot {r}, Grün {g}, Blau {b}.', '相遇 {z} 次。红 {r}，绿 {g}，蓝 {b}。', 'Meetings: {z}. Red {r}, green {g}, blue {b}.'), { z: s.zuege, r: c[0], g: c[1], b: c[2] });
  },
  draw(s, g) {
    if (s.teil === 'tafel') { const a = A(s); g.rect(14, 24, 312, 92, 'rx:6;fill:#24443a'); a.forEach((z, i) => { const x = 170 + (i - (a.length - 1) / 2) * 50, e = g.s.el('g', {}); const t = g.tx(x, 79, z, 26, 'middle', s.m === i ? '#ffd34d' : '#fff', 700); e.append(g.rect(x - 21, 46, 42, 46, `rx:5;fill:transparent;stroke:${s.m === i ? '#ffd34d' : 'rgba(255,255,255,.35)'};stroke-width:2`), t); g.tap(e, tipp(i), String(z)); }); const S = a.reduce((x, y) => x + y, 0); g.tx(170, 148, s.hide ? '?' : fill(L3('Summe {s}', '和 {s}', 'sum {s}'), { s: S }), 15, 'middle', 'var(--text)', 700); return; }
    const c = C(s), m = 14; c.forEach((z, i) => { const y = 26 + i * 48; g.rect(20, y, 220, 26, 'fill:none;stroke:var(--line)'); g.rect(20, y, z / m * 220, 26, 'fill:' + CS[i]); for (let j = 3; j <= z; j += 3) g.line(20 + j / m * 220, y, 20 + j / m * 220, y + 26, 'stroke:#fff;stroke-width:2'); g.tx(256, y + 19, z, 16, 'middle', 'var(--text)', 700); g.tx(304, y + 19, s.hide ? '?' : T(L3('Rest ', '余 ', 'rem. ')) + z % 3, 12.5, 'middle', COL.violet, 700); });
  },
  build(s, k) {
    if (s.teil === 'tafel') { k.box(1.95, 0.7, 0.05, 0x24443a, 0, 0.5, -0.1); k.box(2.05, 0.06, 0.1, 0x8a5a36, 0, 0.13, -0.08); k.box(2.05, 0.06, 0.08, 0x8a5a36, 0, 0.87, -0.1); const a = A(s); a.forEach((z, i) => { const x = (i - (a.length - 1) / 2) * 0.3, o = k.box(0.24, 0.3, 0.03, s.m === i ? 0xe0a030 : 0xf4f1e6, x, 0.5, s.m === i ? 0.02 : -0.05); k.tap(o, tipp(i)); k.label(V(x, 0.47, 0.03), String(z)); }); return null; }
    k.cyl(1.15, 0.05, 0xe6d3a0, 0, 0, 0, 48); k.cyl(1.02, 0.02, 0x9fc27e, 0, 0.022, 0, 48); const c = C(s); let n = 0; c.forEach((z, i) => { const w0 = -Math.PI / 2 + i * 2 * Math.PI / 3, cx = 0.56 * Math.cos(w0), cz = 0.56 * Math.sin(w0); for (let j = 0; j < z; j++, n++) { const r = j === 0 && z < 8 ? 0 : 0.115 * Math.sqrt(j + 0.3), a = j * 2.4 + i, f = z > 9 ? 1.25 : 1; tier(k, FA[i], (z > 9 ? 0 : cx) + r * f * 1.25 * Math.cos(a), (z > 9 ? 0 : cz * 0.95) + r * f * 1.25 * Math.sin(a), a * 1.3); } if (z) k.label(V(z > 9 ? 0 : cx, 0.3, z > 9 ? 0 : cz), String(z)); }); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.chamaeleon3d = makeSim({ modell });
