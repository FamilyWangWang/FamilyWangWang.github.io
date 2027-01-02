/* Counting with overlaps (inclusion–exclusion) – lesson MK-B24, built on mathe/idee/sims/kit3d.js (ES module).
   The numbers 1 … 30 as towers; the height is how often the number has been counted so far.
   keys teil 'zwei' (divisible by 2 or 3) | 'drei' (by 2, 3 or 5); za zb zc = add one kind, xab xac xbc = take away an overlap, zabc = add the common overlap
   seen 'g:<teil>:<terms, e.g. a+b-ab>' · 'ok:<teil>' (every wanted number counted exactly once). Registers window.Sims.mengen3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, N = 30, TE = { za: [2, 1], zb: [3, 1], zc: [5, 1], xab: [6, -1], xac: [10, -1], xbc: [15, -1], zabc: [30, 1] }, KEYS = { zwei: ['za', 'zb', 'xab'], drei: ['za', 'zb', 'zc', 'xab', 'xac', 'xbc', 'zabc'] };
const an = s => KEYS[s.teil].filter(k => s[k]), mal = (s, n) => an(s).reduce((a, k) => a + (n % TE[k][0] ? 0 : TE[k][1]), 0), soll = (s, n) => (n % 2 === 0 || n % 3 === 0 || (s.teil === 'drei' && n % 5 === 0) ? 1 : 0);
const ALLE = Array.from({ length: N }, (_, i) => i + 1), gut = s => ALLE.every(n => mal(s, n) === soll(s, n)), weg = s => { for (const k in TE) s[k] = false; };
const FC = v => (v === 0 ? '#8a8f94' : v === 1 ? COL.green : v === 2 ? '#d08f1f' : v > 2 ? COL.red : COL.violet), FB = v => (v === 0 ? 0xb9b4a8 : v === 1 ? 0x2e8a6e : v === 2 ? 0xe0a030 : v > 2 ? 0xc44832 : 0x7a4fa3);
const tog = (k, a, b, c, v) => ({ t: 'tog', label: L3(a, b, c), vis: v });
const modell = {
  cam: [V(0.1, 1.9, 2.3), V(0, 0.1, -0.08)], schem: L3('Wie oft ist jeder Bereich gezählt?', '每个区域被数了几次？', 'How often is each region counted?'), init: { teil: 'zwei' }, act: { weg }, reset: weg,
  ctl: {
    za: tog('za', '+ durch 2 teilbare (15)', '+ 2 的倍数（15 个）', '+ divisible by 2 (15)'), zb: tog('zb', '+ durch 3 teilbare (10)', '+ 3 的倍数（10 个）', '+ divisible by 3 (10)'), zc: tog('zc', '+ durch 5 teilbare (6)', '+ 5 的倍数（6 个）', '+ divisible by 5 (6)', w('drei')),
    xab: tog('xab', '− durch 2 und 3 teilbare (5)', '− 2 和 3 的公倍数（5 个）', '− divisible by 2 and 3 (5)'), xac: tog('xac', '− durch 2 und 5 teilbare (3)', '− 2 和 5 的公倍数（3 个）', '− divisible by 2 and 5 (3)', w('drei')), xbc: tog('xbc', '− durch 3 und 5 teilbare (2)', '− 3 和 5 的公倍数（2 个）', '− divisible by 3 and 5 (2)', w('drei')), zabc: tog('zabc', '+ durch 2, 3 und 5 teilbare (1)', '+ 2、3、5 的公倍数（1 个）', '+ divisible by 2, 3 and 5 (1)', w('drei')), weg: { t: 'btn', label: L3('alles zurück', '全部取消', 'undo everything') }
  },
  see: s => (s.hide ? [] : [`g:${s.teil}:${an(s).join('+')}`, gut(s) && 'ok:' + s.teil].filter(Boolean)),
  ro(s) { const K = an(s); if (!K.length) return T(L3('Noch nichts gezählt. Schalte die Teile ein.', '还什么都没数。打开各个部分。', 'Nothing counted yet. Switch on the parts.')); const t = K.map((k, i) => (TE[k][1] < 0 ? '− ' : i ? '+ ' : '') + Math.floor(N / TE[k][0])).join(' '), v = K.reduce((a, k) => a + TE[k][1] * Math.floor(N / TE[k][0]), 0); return fill(gut(s) ? L3('{t} = {v}. Jede gesuchte Zahl ist genau einmal gezählt.', '{t} = {v}。每个要找的数都恰好数了一次。', '{t} = {v}. Every wanted number is counted exactly once.') : L3('{t} = {v}. Manche Zahlen sind noch falsch oft gezählt.', '{t} = {v}。有些数被数的次数还不对。', '{t} = {v}. Some numbers are still counted the wrong number of times.'), { t, v }); },
  draw(s, g) {
    const kr = (x, y, c) => g.s.el('circle', { cx: x, cy: y, r: s.teil === 'zwei' ? 62 : 52, style: `fill:${c};fill-opacity:.12;stroke:${c};stroke-width:2` }), feld = (x, y, z, n) => { const v = mal(s, n); if (!s.hide) g.dot(x, y, FC(v), 13); g.tx(x, y + 5, s.hide ? z : v + '×', 12, 'middle', s.hide ? 'var(--text)' : '#fff', 700); };
    if (s.teil === 'zwei') { kr(135, 92, COL.blue); kr(205, 92, COL.red); g.tx(60, 30, L('durch 2', '÷2', 'by 2'), 12, 'middle', COL.blue, 700); g.tx(282, 30, L('durch 3', '÷3', 'by 3'), 12, 'middle', COL.red, 700); feld(104, 92, 10, 2); feld(170, 92, 5, 6); feld(236, 92, 5, 3); return; }
    kr(140, 66, COL.blue); kr(200, 66, COL.red); kr(170, 116, COL.gold); g.tx(68, 26, L('durch 2', '÷2', 'by 2'), 12, 'middle', COL.blue, 700); g.tx(274, 26, L('durch 3', '÷3', 'by 3'), 12, 'middle', COL.red, 700); g.tx(256, 166, L('durch 5', '÷5', 'by 5'), 12, 'middle', COL.gold, 700);
    feld(112, 54, 8, 2); feld(228, 54, 4, 3); feld(170, 146, 2, 5); feld(170, 44, 4, 6); feld(132, 101, 2, 10); feld(208, 101, 1, 15); feld(170, 84, 1, 30);
  },
  build(s, k) { k.box(2.5, 0.05, 1.35, 0xd9cfbd, 0, 0, 0); ALLE.forEach(n => { const x = ((n - 1) % 10 - 4.5) * 0.235, z = (Math.floor((n - 1) / 10) - 1) * 0.4, v = s.hide ? 0 : mal(s, n), h = v === 0 ? 0.02 : Math.abs(v) * 0.13; for (let i = 0; i < Math.max(1, Math.abs(v)); i++) k.box(0.17, v ? 0.124 : h, 0.26, v < 0 ? 0x7a4fa3 : FB(v), x, 0.026 + (v ? 0.13 * i + 0.065 : h / 2), z); k.text(n, x, 0.03 + h, z, 0.12); }); return null; }
};
function L(a, b, c) { return T(L3(a, b, c)); }
window.Sims = window.Sims || {};
window.Sims.mengen3d = makeSim({ modell });
