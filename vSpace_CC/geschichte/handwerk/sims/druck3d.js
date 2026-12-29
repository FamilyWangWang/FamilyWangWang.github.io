/* Printing with movable type – lesson HT-B01, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'satz' (spiegel: letters mirrored, rueck: order from right to left) | 'kasten' (n letters on a page 500…2500) | 'menge' (ex copies 1…10)
   seen 'a:<0|1><0|1>' (spiegel, rueck) · 'k:<n>' · 'm:<ex>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.druck3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch } from '../../shared/figuren.js';
const w = x => s => s.teil === x, WORT = 'BERG', PAPIER = 0xf3ead2, BLEI = 0x9aa0a6;
/** plate with letters: cells of a canvas, each letter optionally mirrored */
function schrift(txt, spiegel, bg, fg) { const c = document.createElement('canvas'), n = txt.length; c.width = 128 * n; c.height = 160; const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height); x.fillStyle = fg; x.font = '700 130px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; [...txt].forEach((b, i) => { x.save(); x.translate(128 * i + 64, 86); if (spiegel) x.scale(-1, 1); x.fillText(b, 0, 0); x.restore(); }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const folge = r => (r ? [...WORT].reverse().join('') : WORT);
const ok = s => s.spiegel && s.rueck, stueck = (b, n) => Math.round(Z.HAEUFIG[b] * n / 100);
const modell = {
  cam: [V(0.1, 1.5, 1.8), V(0, 0.12, 0)], schem: s => (s.teil === 'satz' ? L3('Auf dem Papier steht', '纸上印出来的是', 'On the paper it says') : s.teil === 'kasten' ? L3('Lettern für eine Seite', '印一页要用的铅字', 'Types for one page') : L3('Arbeitstage', '工作日', 'Working days')),
  init: { teil: 'satz', spiegel: false, rueck: false, n: 500, ex: 1 },
  ctl: { spiegel: { t: 'tog', label: L3('Buchstaben spiegelverkehrt gießen', '把字母铸成镜像', 'Cast the letters mirrored'), vis: w('satz') }, rueck: { t: 'tog', label: L3('Von rechts nach links setzen', '从右往左排字', 'Set from right to left'), vis: w('satz') }, n: { t: 'sl', min: 500, max: 2500, step: 500, fmt: v => nz(v, 0), label: L3('Buchstaben auf der Seite', '一页的字母数', 'Letters on the page'), vis: w('kasten') }, ex: { t: 'sl', min: 1, max: 10, step: 1, fmt: v => nz(v), label: L3('Anzahl der Hefte', '小册子的份数', 'Number of booklets'), vis: w('menge') } },
  see: s => (s.hide ? [] : s.teil === 'satz' ? [`a:${s.spiegel ? 1 : 0}${s.rueck ? 1 : 0}`] : s.teil === 'kasten' ? ['k:' + s.n] : ['m:' + s.ex]),
  ro(s) {
    if (s.teil === 'satz') return T(ok(s) ? L3('Das Wort ist lesbar: Der Satz ist das ganze Spiegelbild des Drucks.', '能读了：排版正好是印刷结果的完整镜像。', 'The word is readable: the set type is the complete mirror image of the print.') : s.spiegel ? L3('Die Buchstaben stimmen, aber die Reihenfolge ist verkehrt.', '字母对了，但顺序反了。', 'The letters are right, but the order is reversed.') : s.rueck ? L3('Die Reihenfolge stimmt, aber jeder Buchstabe ist gespiegelt.', '顺序对了，但每个字母都是反的。', 'The order is right, but every letter is mirrored.') : L3('Alles ist spiegelverkehrt: Buchstaben und Reihenfolge.', '全是反的：字母和顺序都反了。', 'Everything is mirrored: letters and order.'));
    if (s.teil === 'kasten') return fill(L3('{n} Buchstaben Deutsch: etwa {e}-mal e, aber nur {x}-mal x.', '{n} 个字母的德语文章：约 {e} 个 e，x 只有 {x} 个。', '{n} letters of German: about {e} times e, but only {x} times x.'), { n: nz(s.n, 0), e: nz(stueck('e', s.n), 0), x: stueck('x', s.n) });
    return fill(L3('{n} Hefte: von Hand {h} Tage, gedruckt {d} Tage.', '{n} 份：手抄 {h} 天，印刷 {d} 天。', '{n} booklets: {h} days by hand, {d} days printed.'), { n: s.ex, h: nz(Z.handTage(s.ex)), d: nz(Z.druckTage(s.ex), 2) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'satz') { const o = s.rueck ? WORT : [...WORT].reverse().join(''); g.rect(40, 45, 260, 90, 'fill:#f3ead2;stroke:var(--line)'); [...o].forEach((b, i) => { const e = g.s.el('text', { x: 0, y: 0, 'text-anchor': 'middle', style: 'font:700 56px Georgia,serif;fill:#22201c' }); e.textContent = b; e.setAttribute('transform', `translate(${78 + i * 61},110)` + (s.spiegel ? '' : ' scale(-1,1)')); }); return; }
    if (s.teil === 'kasten') { Object.keys(Z.HAEUFIG).forEach((b, i) => { const n = stueck(b, s.n), x = 18 + i * 26.5; g.rect(x, 150 - n / 435 * 120, 18, Math.max(1, n / 435 * 120), `fill:${i > 9 ? COL.red : COL.gold}`); g.tx(x + 9, 166, b, 12, 'middle', 'var(--text)', 700); g.tx(x + 9, 145 - n / 435 * 120, nz(n, 0), 9, 'middle', 'var(--text)', 600); }); return; }
    const a = g.axes({ x0: 0, x1: 10.5, y0: 0, y1: 42, xs: [0, 2, 4, 6, 8, 10], ys: [0, 10, 20, 30, 40], xl: T(L3('Hefte', '份数', 'booklets')), yl: T(L3('Tage', '天', 'days')) }); a.fn(Z.handTage, COL.blue, 2.4, 0, 10.4); a.fn(Z.druckTage, COL.red, 2.4, 0, 10.4); a.txt(6.2, 25, T(L3('von Hand', '手抄', 'by hand')), COL.blue, 10, 'end', -4, -6); a.txt(8, 8, T(L3('gedruckt', '印刷', 'printed')), COL.red, 10, 'middle', 0, -8); a.dot(s.ex, Z.handTage(s.ex), COL.gold, 5); a.dot(s.ex, Z.druckTage(s.ex), COL.gold, 5);
  },
  build(s, k) {
    k.box(2.3, 0.04, 1.5, 0x9a6f45, 0, -0.02, 0);
    const platte = (tx, x, y, z, bw, bh) => { const p = k.add(new THREE.PlaneGeometry(bw, bh), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.7 }), x, y, z, false); p.rotation.x = -Math.PI / 2; return p; };
    if (s.teil === 'satz') {
      const f = folge(s.rueck), b = 0.2, h = 0.25; k.box(4 * b + 0.12, 0.05, h + 0.12, 0x6b4a2c, -0.55, 0.025, 0.05); [...f].forEach((c, i) => { const x = -0.55 + (i - 1.5) * b; k.box(b * 0.94, 0.17, h, BLEI, x, 0.115, 0.05); platte(schrift(c, s.spiegel, '#8d9399', '#17181a'), x, 0.2015, 0.05, b * 0.92, h * 0.98); }); k.label(V(-0.55, 0.27, -0.12), T(L3('Satz aus Blei, von oben gesehen', '铅字排版（从上往下看）', 'set type, seen from above')));
      k.box(0.98, 0.006, 0.5, PAPIER, 0.6, 0.003, 0.05); if (s.hide) k.label(V(0.6, 0.06, 0.05), '?'); else platte(schrift([...f].reverse().join(''), !s.spiegel, '#f3ead2', '#22201c'), 0.6, 0.0075, 0.05, 4 * b, h); k.label(V(0.6, 0.1, -0.2), T(L3('Papier nach dem Druck, umgedreht', '印好后翻过来的纸', 'paper after printing, turned over'))); k.arrow(V(-0.06, 0.16, 0.42), V(0.2, 0.1, 0.42), 0.01, 0x4a4a4a); return;
    }
    if (s.teil === 'kasten') { const B = Object.keys(Z.HAEUFIG); B.forEach((b, i) => { const x = -0.875 + (i % 6) * 0.35, z = -0.3 + Math.floor(i / 6) * 0.55, n = s.hide ? 0 : stueck(b, s.n); k.box(0.31, 0.02, 0.4, 0x7a5230, x, 0.01, z); [-1, 1].forEach(q => { k.box(0.012, 0.09, 0.4, 0x6b4526, x + q * 0.155, 0.045, z); k.box(0.31, 0.09, 0.012, 0x6b4526, x, 0.045, z + q * 0.2); }); const st = n ? Math.max(1, Math.round(n / 5)) : 0; for (let q = 0; q < st; q++) k.box(0.036, 0.022, 0.05, q % 2 ? BLEI : 0xb3b8bd, x - 0.11 + (q % 6) * 0.044, 0.032 + Math.floor(q / 30) * 0.024, z - 0.13 + (Math.floor(q / 6) % 5) * 0.064); k.label(V(x, 0.13, z - 0.2), b); }); return; }
    const haufen = (x, t, c, n) => { for (let i = 0; i < Math.ceil(t); i++) k.box(0.085, 0.03 * Math.min(1, t - i), 0.085, c, x - 0.2 + (i % 5) * 0.1, 0.015 + Math.floor(i / 10) * 0.034, 0.22 + (Math.floor(i / 5) % 2) * 0.1); k.label(V(x, 0.2, 0.26), n); };
    k.box(0.4, 0.03, 0.3, 0x7a5230, -0.6, 0.2, -0.3); [[-0.17, -0.12], [0.17, -0.12], [-0.17, 0.12], [0.17, 0.12]].forEach(([p, q]) => k.cyl(0.014, 0.19, 0x7a5230, -0.6 + p, 0.095, -0.3 + q, 8)); k.box(0.16, 0.012, 0.13, PAPIER, -0.6, 0.222, -0.27); mensch(k, -0.6, 0, -0.52, 0.36, 0x5a4632);
    [-0.2, 0.2].forEach(q => k.box(0.05, 0.62, 0.08, 0x7a5230, 0.6 + q, 0.31, -0.35)); k.box(0.48, 0.07, 0.1, 0x7a5230, 0.6, 0.6, -0.35); k.box(0.48, 0.05, 0.3, 0x7a5230, 0.6, 0.17, -0.3); k.box(0.24, 0.03, 0.18, BLEI, 0.6, 0.21, -0.32); k.box(0.26, 0.035, 0.2, 0x6b4a2c, 0.6, 0.29, -0.32); k.cyl(0.025, 0.3, 0x4a3320, 0.6, 0.45, -0.34, 14); k.rod(V(0.6, 0.42, -0.34), V(0.85, 0.42, -0.2), 0.012, 0x4a3320); mensch(k, 1.0, 0, -0.25, 0.36, 0x3f5f8f);
    if (s.hide) return; haufen(-0.6, Z.handTage(s.ex), 0x2f6fae, fill(L3('von Hand: {t} Tage', '手抄：{t} 天', 'by hand: {t} days'), { t: nz(Z.handTage(s.ex)) })); haufen(0.6, Z.druckTage(s.ex), 0xc44832, fill(L3('gedruckt: {t} Tage', '印刷：{t} 天', 'printed: {t} days'), { t: nz(Z.druckTage(s.ex), 1) }));
  }
};
window.Sims = window.Sims || {};
window.Sims.druck3d = makeSim({ modell });
