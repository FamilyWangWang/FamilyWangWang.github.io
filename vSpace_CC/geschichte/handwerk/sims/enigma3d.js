/* Enigma: three rotors and a reflector – lesson HT-C03, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'tippen' (n presses of the key A 0…5) | 'zurueck' (st start of the receiver 'AAA' | 'AAB' | 'BAA') | 'wort' (v place of the guessed word 0…9)
   seen 't:<n>' · 'z:<st>' · 'w:<v>'
   wiring in geschichte/shared/zahlen.js (rotors I II III, reflector B, no plugboard). Registers window.Sims.enigma3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
const w = x => s => s.teil === x, ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', CODE = Z.enigma('AAAAA').aus, G = Z.geheim(), W = Z.FUNK.wort;
const lauf = s => (s.teil === 'tippen' ? Z.enigma('A'.repeat(s.hide ? 0 : s.n)) : s.teil === 'zurueck' ? Z.enigma(s.hide ? '' : CODE, s.st) : Z.enigma(''));
const modell = {
  cam: [V(0.5, 0.95, 2.0), V(0.02, 0.42, 0)], schem: s => (s.teil === 'wort' ? L3('Passt das Wort hierher?', '这个词能放在这里吗？', 'Does the word fit here?') : L3('Taste → Lampe', '按键 → 灯', 'Key → lamp')),
  init: { teil: 'tippen', n: 0, st: 'AAB', v: 0 },
  ctl: { n: { t: 'sl', min: 0, max: 5, step: 1, label: L3('So oft wird A gedrückt', '按 A 的次数', 'How often A is pressed'), vis: w('tippen') }, st: { t: 'seg', label: L3('Anfangsstellung beim Empfänger', '收信方的起始位置', 'Start position of the receiver'), opts: ['AAA', 'AAB', 'BAA'].map(v => [v, v]), vis: w('zurueck') }, v: { t: 'sl', min: 0, max: 9, step: 1, fmt: v => nz(v), label: L3('Das Wort beginnt nach so vielen Buchstaben', '这个词前面有几个字母', 'Letters before the word begins'), vis: w('wort') } },
  see: s => (s.hide ? [] : s.teil === 'tippen' ? ['t:' + s.n] : s.teil === 'zurueck' ? ['z:' + s.st] : ['w:' + s.v]),
  ro(s) {
    if (s.teil === 'wort') { const n = Z.stoesse(s.v).filter(x => x).length; return n ? fill(L3('{n} Buchstabe(n) stünden unter sich selbst: Diese Stelle ist unmöglich.', '有 {n} 个字母正对着自己：这个位置不可能。', '{n} letter(s) would stand below themselves: this place is impossible.'), { n }) : T(L3('Kein Buchstabe steht unter sich selbst: Diese Stelle ist möglich.', '没有字母正对着自己：这个位置有可能。', 'No letter stands below itself: this place is possible.')); }
    const r = lauf(s); return s.teil === 'tippen' ? fill(L3('Getippt: {a}  Geheim: {b}', '输入：{a}  密文：{b}', 'Typed: {a}  Secret: {b}'), { a: 'A'.repeat(s.n) || '–', b: r.aus || '–' }) : fill(L3('Getippt: {a}  Ergebnis: {b}', '输入：{a}  结果：{b}', 'Typed: {a}  Result: {b}'), { a: CODE, b: r.aus });
  },
  draw(s, g) {
    if (s.teil === 'wort') { const f = 13.6, x = i => 20 + i * f + f / 2, st = Z.stoesse(s.v); [...G].forEach((c, i) => { g.rect(20 + i * f + 0.7, 50, f - 1.4, 24, 'fill:none;stroke:var(--line)'); g.tx(x(i), 67, c, 11, 'middle', 'var(--text)', 700); }); if (s.hide) { g.tx(170, 118, W, 13, 'middle', COL.blue, 700); g.tx(170, 150, '?', 22, 'middle', COL.red, 700); return; } [...W].forEach((c, i) => { const q = 20 + (s.v + i) * f; g.rect(q + 0.7, 86, f - 1.4, 24, 'fill:' + (st[i] ? COL.red : 'none') + ';stroke:' + (st[i] ? COL.red : COL.blue)); g.tx(q + f / 2, 103, c, 11, 'middle', st[i] ? '#fff' : COL.blue, 700); }); return; }
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    const r = lauf(s), e = s.teil === 'tippen' ? 'A'.repeat(s.n) : CODE, f = 46; [...e].forEach((c, i) => { const x = 78 + i * f; g.rect(x - 16, 32, 32, 32, 'fill:none;stroke:var(--text);stroke-width:1.6'); g.tx(x, 54, c, 17, 'middle', 'var(--text)', 700); g.line(x, 70, x, 98, 'stroke:var(--muted);stroke-width:1.6'); g.s.el('circle', { cx: x, cy: 120, r: 17, style: 'fill:' + COL.gold }); g.tx(x, 126, r.aus[i], 17, 'middle', '#1d1812', 700); });
  },
  build(s, k) {
    const r = lauf(s), last = r.wege[r.wege.length - 1], y = 0.62, R = 0.24, P = (x, i, q = R * 0.8) => V(x, y + q * Math.cos(i / 26 * 2 * Math.PI), q * Math.sin(i / 26 * 2 * Math.PI)); k.box(1.7, 0.05, 0.95, 0x4a3524, 0, 0.0, 0.08);
    const scheibe = (x, d, c, o) => { const m = k.cyl(R, d, k.glass(c, o), x, y, 0, 52); m.rotation.z = Math.PI / 2; return m; };
    [0.3, 0, -0.3].forEach((x, i) => { scheibe(x, 0.13, 0xb8bcc2, 0.4); const ring = k.add(new THREE.TorusGeometry(R + 0.004, 0.014, 8, 60), 0x555a60, x + 0.055, y, 0); ring.rotation.y = Math.PI / 2; for (let j = 0; j < 26; j += 2) { const p = P(x + 0.067, j); k.ball(0.007, 0xc79a3f, p.x, p.y, p.z); } k.label(V(x, y + R + 0.05, 0), r.stand[2 - i]); }); scheibe(-0.54, 0.07, 0x7a5230, 0.75); k.rod(V(-0.62, y, 0), V(0.62, y, 0), 0.012, 0x777777); [-0.62, 0.62].forEach(x => k.rod(V(x, 0, 0), V(x, y, 0), 0.02, 0x4a3524));
    if (last && s.teil !== 'wort') { const X = [0.6, 0.15, -0.15, -0.45], hin = [0, 1, 2, 3].map(i => P(X[i], last[i])), her = [4, 5, 6, 7].map((q, i) => P(X[3 - i], last[q])); for (let i = 0; i < 3; i++) { k.rod(hin[i], hin[i + 1], 0.009, 0xc44832); k.rod(her[i], her[i + 1], 0.009, 0xe0b040); } k.rod(hin[3], her[0], 0.009, 0xe07a30); }
    const REIHE = ['QWERTZUIO', 'ASDFGHJK', 'PYXCVBNML'], an = r.aus ? r.aus[r.aus.length - 1] : null; REIHE.forEach((z, j) => [...z].forEach((c, i) => { const x = (i - (z.length - 1) / 2) * 0.15, q = 0.22 + j * 0.13, l = k.cyl(0.045, 0.03, c === an ? 0xffd34d : 0x2b2b2b, x, 0.04, q, 20); l.castShadow = false; })); if (an) { REIHE.forEach((z, j) => { const i = z.indexOf(an); if (i >= 0) k.label(V((i - (z.length - 1) / 2) * 0.15, 0.08, 0.22 + j * 0.13), an); }); }
  }
};
window.Sims = window.Sims || {};
window.Sims.enigma3d = makeSim({ modell });
