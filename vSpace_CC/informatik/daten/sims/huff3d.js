/* Compression with a Huffman tree – lesson IN-C04, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'baum' (the two rarest pieces are joined, step 0…4) | 'text' (the word ANANASBANANE in bits) | 'lesen' (a ball runs down the tree, one bit at a time)
   lesen: p 0…8 bits read of 10010101 = ANAS      seen 'l:<p>'
   baum: schritt 0…4      seen 'b:<schritt>'
   text: code 'f' three bits for every letter = 36 | 'h' Huffman = 24 bits      seen 't:<code>'
   Registers window.Sims.huff3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { WORT, huffman, codes } from '../../shared/algo.js';
const w = x => s => s.teil === x, FEST = { A: '000', N: '001', S: '010', B: '011', E: '100' }, HUFF = codes(), XB = { N: -0.6, E: -0.3, S: 0, B: 0.3, A: 0.6 }, FA = { A: 0xd64f3a, N: 0x2f6fae, S: 0xe0a030, B: 0x2e9a6e, E: 0x8a4fb0 }, hx = z => '#' + FA[z].toString(16).padStart(6, '0');
/** the four joints in the order in which they arise: { n, x, y, l, r } */
const KN = (() => { const S = huffman(), alle = []; for (let i = 1; i < S.length; i++) alle.push(S[i].find(k => k.l && !S[i - 1].includes(k))); const m = new Map(), pos = k => (k.z ? { x: XB[k.z], y: 0.2 } : m.get(k)); alle.forEach((k, i) => { const a = pos(k.l), b = pos(k.r); m.set(k, { x: (a.x + b.x) / 2, y: 0.36 + i * 0.17 }); }); return alle.map(k => ({ n: k.n, ...m.get(k), l: pos(k.l), r: pos(k.r) })); })();
const BITS = '10010101', WURZ = KN[3], lies = p => { let k = WURZ, wort = '', am = WURZ; for (const b of BITS.slice(0, p)) { k = b === '0' ? k.l : k.r; am = k; const z = Object.keys(XB).find(x => XB[x] === k.x && k.y === 0.2); if (z) { wort += z; k = WURZ; } } return { wort, am }; };
const cod = s => (s.code === 'h' ? HUFF : FEST), bits = s => [...WORT].reduce((a, z) => a + cod(s)[z].length, 0), ANZ = z => [...WORT].filter(x => x === z).length;
const modell = {
  cam: [V(0.1, 0.95, 1.95), V(0, 0.42, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'baum', schritt: 0, code: 'f', p: 0 },
  ctl: { schritt: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => `${v} / 4`, label: L3('Verbindungen', '合并次数', 'Joints'), vis: w('baum') }, p: { t: 'sl', min: 0, max: 8, step: 1, fmt: v => `${v} / 8`, label: L3('Gelesene Bits', '已读比特', 'Bits read'), vis: w('lesen') }, code: { t: 'seg', label: L3('Code', '编码', 'Code'), opts: [['f', L3('immer 3 Bit', '一律 3 比特', 'always 3 bits')], ['h', L3('nach dem Baum', '按照树', 'from the tree')]], vis: w('text') } },
  see: s => (s.hide ? [] : [s.teil === 'lesen' ? 'l:' + s.p : s.teil === 'baum' ? 'b:' + s.schritt : 't:' + s.code]),
  ro: s => (s.teil === 'lesen' ? fill(L3('Gelesen: {b} · Wort bisher: {w}', '已读：{b} · 目前的词：{w}', 'Read: {b} · word so far: {w}'), { b: BITS.slice(0, s.p) || '–', w: lies(s.p).wort || '–' }) : s.teil === 'text' ? fill(L3('{w}: {b} Bit', '{w}：{b} 比特', '{w}: {b} bits'), { w: WORT, b: bits(s) }) : s.schritt === 0 ? T(L3('Fünf Buchstaben mit ihrer Häufigkeit', '五个字母及其出现次数', 'Five letters and how often they occur')) : s.schritt === 4 ? T(L3('Fertig. Der Weg von oben zum Buchstaben ist sein Code: links 0, rechts 1.', '完成。从顶端走到字母的路就是它的编码：左 0，右 1。', 'Finished. The way from the top to the letter is its code: left 0, right 1.')) : fill(L3('Die beiden seltensten Stücke wurden verbunden, zusammen kommen sie {n}-mal vor.', '把最少见的两块合并，合起来出现 {n} 次。', 'The two rarest pieces were joined, together they occur {n} times.'), { n: KN[s.schritt - 1].n })),
  draw(s, g) {
    if (s.teil === 'lesen') { [...BITS].forEach((b, i) => { const an = !s.hide && i < s.p; g.rect(30 + i * 36, 34, 32, 34, `rx:5;stroke:var(--line);fill:${an ? COL.gold : 'none'}`); g.tx(46 + i * 36, 57, b, 17, 'middle', an ? '#fff' : 'var(--text)', 700); }); g.tx(170, 100, T(L3('Wort', '词', 'word')), 10.5, 'middle', 'var(--text)', 700); g.tx(170, 136, s.hide ? '?' : lies(s.p).wort || '–', 26, 'middle', s.hide ? COL.red : COL.green, 700); return; }
    if (s.teil === 'baum') { [L3('Buchstabe', '字母', 'letter'), L3('kommt vor', '出现', 'occurs'), L3('Code', '编码', 'code')].forEach((t, i) => g.tx([70, 165, 265][i], 20, T(t), 10, 'middle', 'var(--text)', 700)); g.line(25, 27, 315, 27, 'stroke:var(--text);stroke-width:1'); 'ANBES'.split('').forEach((z, i) => { const y = 50 + i * 27; g.rect(57, y - 16, 26, 22, 'rx:4;fill:' + hx(z)); g.tx(70, y, z, 13, 'middle', '#fff', 700); g.tx(165, y, ANZ(z) + ' ×', 12, 'middle', 'var(--text)', 600); g.tx(265, y, s.hide || s.schritt < 4 ? '?' : HUFF[z], 13, 'middle', s.hide || s.schritt < 4 ? COL.red : 'var(--text)', 700); }); return; }
    ['f', 'h'].forEach((c, i) => { const y = 44 + i * 62, da = !s.hide && s.seen.includes('t:' + c), b = bits({ code: c }); g.tx(20, y - 8, T(modell.ctl.code.opts[i][1]), 10.5, 'start', c === s.code ? COL.red : 'var(--text)', 700); if (!da) return g.tx(28, y + 20, '?', 14, 'middle', COL.red, 700); let x = 20; [...WORT].forEach(z => { const l = cod({ code: c })[z].length * 7.6; g.rect(x, y, l - 1.5, 26, 'fill:' + hx(z)); g.tx(x + l / 2 - 0.7, y + 17, z, 9, 'middle', '#fff', 700); x += l; }); g.tx(x + 6, y + 18, b, 13, 'start', 'var(--text)', 700); });
  },
  build(s, k) {
    k.box(1.85, 0.04, 0.6, 0x5a636b, 0, 0.02, 0);
    if (s.teil !== 'text') { const les = s.teil === 'lesen', n = les ? 4 : s.hide ? 0 : s.schritt; if (les && !s.hide) { const { am } = lies(s.p); k.ball(0.05, 0xf04028, am.x, am.y + (am.y === 0.2 ? 0.05 : 0.02), 0.05); } Object.keys(XB).forEach(z => { const h = 0.16; k.box(0.16, h, 0.16, FA[z], XB[z], 0.04 + h / 2, 0); k.label(V(XB[z], 0.09, 0.1), `${z} · ${ANZ(z)}`); if (n === 4) k.label(V(XB[z], 0, 0.27), HUFF[z]); }); KN.slice(0, n).forEach((q, i) => { [[q.l, '0'], [q.r, '1']].forEach(([c, t]) => { k.rod(V(c.x, c.y, 0), V(q.x, q.y, 0), 0.011, 0xe8dcc0); if (n === 4) k.label(V((c.x + q.x) / 2, (c.y + q.y) / 2 - 0.03, 0), t); }); k.ball(0.042, i === n - 1 ? 0xf2b02a : 0x9aa6ae, q.x, q.y, 0); k.label(V(q.x, q.y + 0.03, 0), String(q.n)); }); return null; }
    const C = cod(s); [...WORT].forEach((z, i) => { const x = (i - 5.5) * 0.145; k.box(0.12, 0.05, 0.16, FA[z], x, 0.065, 0.12); k.label(V(x, 0.08, 0.2), z); if (!s.hide) [...C[z]].forEach((b, j) => k.box(0.1, 0.085, 0.1, b === '1' ? 0xffd45a : 0x39434b, x, 0.085 + j * 0.095, -0.08)); }); k.label(V(0, 0.55, -0.08), s.hide ? '?' : `${bits(s)} bit`); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.huff3d = makeSim({ modell });
