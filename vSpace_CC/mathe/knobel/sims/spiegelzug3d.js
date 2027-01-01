/* Winning by symmetry – lesson MK-B06, built on mathe/idee/sims/kit3d.js (ES module). You always begin; whoever cannot move loses. The program plays as well as possible (Grundy numbers).
   keys teil 'haufen' (two piles A, B at the start; p 'a,b' = now, '' = start; a move takes any number from ONE pile)
        | 'reihe' (row of 8 places, f = string of 0 free, 1 yours, 2 computer's; a move covers two free neighbours)
        | 'tisch' (round table, t 0 … 9 coins laid: the first in the middle, then always opposite)
   seen 'sieg:haufen' · 'sieg:reihe' · 't:<t>'. Registers window.Sims.spiegelzug3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, P = s => (s.p ? s.p.split(',').map(Number) : [s.A, s.B]), LEER = '00000000', neu = s => { s.p = ''; s.f = LEER; s.aus = ''; s.msg = ''; };
const nimm = (h, z) => s => { const p = P(s).slice(); if (s.aus || z < 1 || z > p[h]) return; p[h] -= z; if (!p[0] && !p[1]) { s.p = '0,0'; s.aus = 'du'; return; } const d = p[0] - p[1]; let H, Z; if (d) { H = d > 0 ? 0 : 1; Z = Math.abs(d); } else { H = h; Z = 1; } p[H] -= Z; s.msg = Z + (H ? 'r' : 'l'); s.p = p.join(','); if (!p[0] && !p[1]) s.aus = 'pc'; };
const GR = [0, 0]; for (let n = 2; n <= 8; n++) { const S = new Set(); for (let i = 0; i <= n - 2; i++) S.add(GR[i] ^ GR[n - 2 - i]); let g = 0; while (S.has(g)) g++; GR.push(g); }
const wert = f => f.split(/[^0]+/).reduce((a, x) => a ^ GR[x.length], 0), frei = f => [0, 1, 2, 3, 4, 5, 6].filter(i => f[i] === '0' && f[i + 1] === '0'), setz = (f, i, c) => f.slice(0, i) + c + c + f.slice(i + 2);
const leg = platz => s => { let i = platz; if (s.aus) return; if (i > 6 || s.f[i] !== '0' || s.f[i + 1] !== '0') { i--; if (i < 0 || s.f[i] !== '0' || s.f[i + 1] !== '0') return; } let f = setz(s.f, i, '1'), F = frei(f); if (!F.length) { s.f = f; s.aus = 'du'; return; } const b = F.find(j => wert(setz(f, j, '2')) === 0); f = setz(f, b === undefined ? F[F.length >> 1] : b, '2'); s.f = f; if (!frei(f).length) s.aus = 'pc'; };
const WO = [[0, 0], [0.42, 0.3], [0.42, 1.7], [0.8, 1.0], [0.8, 2.55]], muenze = i => { const j = Math.ceil(i / 2), [r, a] = WO[j], q = i && i % 2 === 0 ? -1 : 1; return [q * r * Math.cos(a), q * r * Math.sin(a)]; };
const modell = {
  cam: [V(0.1, 1.35, 2.0), V(0, 0.12, 0)], schem: s => ({ haufen: L3('Münze antippen: sie und alle darüber', '点硬币：拿走它和上面的', 'Tap a coin: it and all above it'), reihe: L3('Platz antippen: deckt ihn und den rechts daneben', '点一格：盖住它和右边一格', 'Tap a place: covers it and the one to its right'), tisch: L3('Der Tisch von oben', '从上面看桌子', 'The table from above') }[s.teil]),
  hint: L3('Ziehen: drehen · Münzen oder Plätze: antippen', '拖动：旋转 · 硬币或格子：点击', 'Drag: rotate · coins or places: tap'), init: { teil: 'haufen', A: 7, B: 4, p: '', f: LEER, aus: '', msg: '', t: 0 }, act: { neu }, reset: neu,
  ctl: { neu: { t: 'btn', label: L3('neues Spiel', '新的一局', 'new game'), vis: s => s.teil !== 'tisch' }, t: { t: 'sl', min: 0, max: 9, step: 1, label: L3('Gelegte Münzen', '已放的硬币', 'Coins laid'), vis: w('tisch') } },
  see: s => (s.hide ? [] : s.teil === 'tisch' ? ['t:' + s.t] : s.aus === 'du' ? ['sieg:' + s.teil] : []),
  ro(s) {
    if (s.teil === 'tisch') return T(!s.t ? L3('Der Tisch ist leer. Blau beginnt.', '桌子是空的。蓝方先走。', 'The table is empty. Blue begins.') : s.t === 1 ? L3('Blau legt genau in die Mitte.', '蓝方正好放在中心。', 'Blue puts a coin exactly in the middle.') : s.t % 2 ? L3('Blau antwortet genau gegenüber.', '蓝方正好放在对面。', 'Blue answers exactly opposite.') : L3('Rot sucht sich irgendeinen freien Platz.', '红方随便找一个空位。', 'Red chooses any free place.'));
    if (s.aus) return T(s.aus === 'du' ? L3('Der Computer kann nicht mehr ziehen: gewonnen!', '电脑走不了了：你赢了！', 'The computer cannot move any more: you win!') : L3('Du kannst nicht mehr ziehen. Neues Spiel?', '你走不了了。再来一局？', 'You cannot move any more. New game?'));
    if (s.teil === 'reihe') return T(L3('Lege zwei Nachbarplätze zu. Wer nicht mehr kann, verliert.', '盖住两个相邻的格子。走不了的人输。', 'Cover two neighbouring places. Whoever cannot move loses.')); const p = P(s); return (s.msg ? fill(s.msg.endsWith('r') ? L3('Der Computer nimmt rechts {n}. ', '电脑从右边拿 {n} 枚。', 'The computer takes {n} on the right. ') : L3('Der Computer nimmt links {n}. ', '电脑从左边拿 {n} 枚。', 'The computer takes {n} on the left. '), { n: parseInt(s.msg, 10) }) : '') + fill(L3('Links {a}, rechts {b}. Du bist dran.', '左边 {a}，右边 {b}。轮到你。', 'Left {a}, right {b}. Your turn.'), { a: p[0], b: p[1] });
  },
  draw(s, g) {
    if (s.teil === 'haufen') { P(s).forEach((n, h) => { const x = 110 + h * 120; for (let j = 0; j < n; j++) g.tap(g.rect(x - 32, 138 - j * 17, 64, 14, `rx:6;fill:${h ? COL.gold : COL.blue}`), nimm(h, n - j), String(n - j)); g.line(x - 42, 154, x + 42, 154, 'stroke:var(--text);stroke-width:1.5'); g.tx(x, 172, n, 15, 'middle', 'var(--text)', 700); }); return; }
    if (s.teil === 'reihe') { for (let i = 0; i < 8; i++) { const c = s.f[i], r = g.rect(18 + i * 38, 70, 36, 44, `rx:4;fill:${c === '1' ? COL.blue : c === '2' ? COL.red : 'var(--bg)'};stroke:var(--line);stroke-width:1.5`); if (c === '0') g.tap(r, leg(i), String(i + 1)); } g.line(170, 52, 170, 132, 'stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 4'); g.dot(90, 156, COL.blue, 5); g.tx(100, 160, T(L3('du', '你', 'you')), 12, 'start', 'var(--text)', 600); g.dot(190, 156, COL.red, 5); g.tx(200, 160, T(L3('Computer', '电脑', 'computer')), 12, 'start', 'var(--text)', 600); return; }
    g.dot(170, 90, 'var(--line)', 84); g.dot(170, 90, 'var(--bg)', 82); for (let i = 0; i < s.t; i++) { const [x, y] = muenze(i); g.dot(170 + x * 82, 90 + y * 82, i % 2 ? COL.red : COL.blue, 15); g.tx(170 + x * 82, 95 + y * 82, i + 1, 13, 'middle', '#fff', 700); } if (s.t > 2) { const j = s.t % 2 ? s.t - 1 : s.t - 2, [x, y] = muenze(j), [u, v] = muenze(j - 1); g.line(170 + x * 82, 90 + y * 82, 170 + u * 82, 90 + v * 82, 'stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3'); }
  },
  build(s, k) {
    if (s.teil === 'tisch') { k.cyl(0.95, 0.06, 0xb98a5a, 0, 0.3, 0, 64); k.cyl(0.07, 0.3, 0x8a5a36, 0, 0.13, 0); for (let i = 0; i < s.t; i++) { const [x, y] = muenze(i); k.cyl(0.17, 0.035, i % 2 ? 0xc44832 : 0x2f6fae, x * 0.9, 0.35, y * 0.9, 40); k.label(V(x * 0.9, 0.36, y * 0.9), String(i + 1)); } return null; }
    k.box(2.3, 0.05, 1.2, 0xb98a5a, 0, 0, 0);
    if (s.teil === 'haufen') { P(s).forEach((n, h) => { const x = h ? 0.45 : -0.45; for (let j = 0; j < n; j++) k.tap(k.cyl(0.19, 0.062, h ? 0xe0a030 : 0x2f6fae, x, 0.058 + j * 0.07, 0, 40), nimm(h, n - j)); k.label(V(x, 0.07 + n * 0.07, 0), String(n)); }); return null; }
    for (let i = 0; i < 8; i++) k.tap(k.box(0.24, 0.03, 0.34, 0xf1ead9, (i - 3.5) * 0.255, 0.04, 0), leg(i)); for (let i = 0; i < 7; i++) if (s.f[i] !== '0' && s.f[i] === s.f[i + 1]) { k.box(0.48, 0.08, 0.3, s.f[i] === '1' ? 0x2f6fae : 0xc44832, (i - 3) * 0.255, 0.095, 0); i++; } k.box(0.006, 0.004, 0.8, 0x4a3323, 0, 0.028, 0); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.spiegelzug3d = makeSim({ modell });
