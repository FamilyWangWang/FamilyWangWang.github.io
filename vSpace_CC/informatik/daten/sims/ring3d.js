/* Negative binary numbers – lesson IN-B07, built on mathe/idee/sims/kit3d.js (ES module).
   Sixteen patterns of four bits on a ring; z 0…15 = position; vz: read with a sign (−8…7)
   buttons plus | minus | add (13 steps forward = pattern 1101)      seen 'z:<z>:<0|1>', 'plus:<from>', 'minus:<from>', 'add:<from>'
   Registers window.Sims.ring3d(init). */
import { T, L3, V, COL, fill, sg, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { mitVz } from '../../shared/algo.js';
const b4 = x => x.toString(2).padStart(4, '0'), W = i => Math.PI / 2 - i * Math.PI / 8, P = (i, r, h) => V(r * Math.cos(W(i)), h, -r * Math.sin(W(i))), geh = (n, t) => s => { s.von = s.z; s.z = (s.z + n + 16) % 16; s.tat = t + ':' + s.von; };
const modell = {
  cam: [V(0, 1.5, 1.15), V(0, 0, 0.04)], schem: L3('Vier Bits', '四个比特', 'Four bits'),
  init: { z: 0, vz: false, von: 0, tat: '' }, reset: s => { s.z = 0; s.tat = ''; }, act: { plus: geh(1, 'plus'), minus: geh(-1, 'minus'), add: geh(13, 'add') },
  ctl: { plus: { t: 'btn', label: L3('+ 1', '+ 1', '+ 1') }, minus: { t: 'btn', label: L3('− 1', '− 1', '− 1') }, add: { t: 'btn', label: L3('1101 addieren', '加上 1101', 'add 1101') }, vz: { t: 'tog', label: L3('mit Vorzeichen lesen', '按有符号数来读', 'read with a sign') } },
  see: s => (s.hide ? [] : [`z:${s.z}:${+s.vz}`, ...(s.tat ? [s.tat] : [])]),
  ro: s => { const o = { b: b4(s.z), z: sg(s.vz ? mitVz(s.z) : s.z) }; return fill(s.tat === 'plus:15' && !s.vz ? L3('{b} = {z}. Das fünfte Bit hat keinen Platz und fällt weg.', '{b} = {z}。第五个比特没有地方放，丢掉了。', '{b} = {z}. There is no room for the fifth bit, it drops out.') : L3('{b} bedeutet {z}', '{b} 表示 {z}', '{b} means {z}'), o); },
  draw(s, g) {
    const v = s.hide ? '????' : b4(s.z); [...v].forEach((c, i) => { g.rect(70 + i * 52, 30, 44, 48, `rx:6;stroke:var(--line);fill:${c === '1' ? COL.gold : 'none'}`); g.tx(92 + i * 52, 63, c, 24, 'middle', c === '1' ? '#fff' : c === '?' ? COL.red : 'var(--text)', 700); g.tx(92 + i * 52, 22, s.vz && i === 0 ? '−8' : 2 ** (3 - i), 10, 'middle', s.vz && i === 0 ? COL.red : 'var(--muted)', 600); });
    [[L3('ohne Vorzeichen', '无符号', 'without a sign'), s.z, !s.vz, COL.blue], [L3('mit Vorzeichen', '有符号', 'with a sign'), mitVz(s.z), s.vz, COL.red]].forEach(([t, z, an, c], i) => { const x = 95 + i * 150; if (an) g.rect(x - 66, 96, 132, 64, 'rx:6;fill:' + COL.gold + ';opacity:.2'); g.tx(x, 112, T(t), 10, 'middle', 'var(--text)', 600); g.tx(x, 146, an && !s.hide ? sg(z) : '?', 24, 'middle', an && !s.hide ? c : 'var(--muted)', 700); });
  },
  build(s, k) {
    k.cyl(0.66, 0.03, 0x4b5a66, 0, 0.015, 0, 48); for (let i = 0; i < 16; i++) { const p = P(i, 0.53, 0.05), neg = s.vz && i > 7, an = !s.hide && i === s.z; k.cyl(0.078, an ? 0.07 : 0.04, an ? 0xf2a92a : neg ? 0xc44832 : 0x2f6fae, p.x, an ? 0.065 : 0.05, p.z); const q = P(i, 0.53, an ? 0.09 : 0.06); k.label(V(q.x, q.y - 0.02, q.z), s.hide ? b4(i) : `${b4(i)} · ${sg(s.vz ? mitVz(i) : i)}`); } if (!s.hide) { k.arrow(V(0, 0.07, 0), P(s.z, 0.43, 0.07), 0.013, 0xffffff); k.cyl(0.04, 0.05, 0xffffff, 0, 0.055, 0); } if (s.vz && !s.hide) { const a = P(7.5, 0.3, 0.04), b = P(7.5, 0.66, 0.04); k.rod(a, b, 0.008, 0xffd45a); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.ring3d = makeSim({ modell });
