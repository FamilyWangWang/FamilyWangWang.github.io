/* From gene to protein – lesson L-C05, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'ab' (transcription: build the mRNA with the buttons A U G C) | 'ueb' (translation at the ribosome, button weiter)
   Real sequence: the start of human beta-globin (haemoglobin) Met-Val-His-Leu-Thr-Pro-Glu-Glu; mut changes one letter of codon 7:
   'keine' GAG · 'still' GAA (Glu) · 'sinn' GUG (Val, sickle cell) · 'stopp' UAG (stop)
   seen 'ab' (first 9 letters right), 'fehler', 'u:<mut>' (all codons read or stop reached).  Registers window.Sims.protein3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const VOR = 'TACCACGTA', PAAR = { T: 'A', A: 'U', C: 'G', G: 'C' };
const BASIS = ['AUG', 'GUG', 'CAU', 'CUG', 'ACU', 'CCU', 'GAG', 'GAG'], MUT = { keine: 'GAG', still: 'GAA', sinn: 'GUG', stopp: 'UAG' };
const AS = { AUG: 'Met', GUG: 'Val', CAU: 'His', CUG: 'Leu', ACU: 'Thr', CCU: 'Pro', GAG: 'Glu', GAA: 'Glu', UAG: null };
const FA = { Met: 0xd8a92c, Val: 0x2e8a6e, His: 0x7a4fa3, Leu: 0xc06a2c, Thr: 0x3f9fb5, Pro: 0x8a5a44, Glu: 0xc83f36 }, FB = { A: 0x3f9b6c, U: 0xc0607f, T: 0xc84f38, G: 0xc2932e, C: 0x3a74b8 };
const hex = n => '#' + n.toString(16).padStart(6, '0'), codons = s => BASIS.map((c, i) => (i === 6 ? MUT[s.mut] : c));
const ende = s => { const c = codons(s), i = c.indexOf('UAG'); return i < 0 ? 8 : i; }, fertig = s => s.k >= (s.mut === 'stopp' ? 7 : 8);
function buchst(k, ch, x, y, z, w = 0.075) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'); q.fillStyle = hex(FB[ch]); q.fillRect(0, 0, 64, 64); q.fillStyle = '#fff'; q.font = 'bold 46px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(ch, 32, 35);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; k.box(w, w * 1.25, 0.07, k.mat(FB[ch]), x, y, z); const p = k.add(new THREE.PlaneGeometry(w * 0.96, w * 1.2), k.mat(0xffffff, { map: t }), x, y, z + 0.0365, false); return p;
}
function tippe(s, b) { if (s.n >= 9) return; if (PAAR[VOR[s.n]] === b) { s.n++; s.falsch = ''; } else { s.falsch = b; if (!s.seen.includes('fehler')) s.seen.push('fehler'); } }
const ab = s => s.teil === 'ab', btn = b => ({ t: 'btn', label: L3(b, b, b), vis: s => ab(s) && s.n < 9 });
const modell = {
  cam: [V(0.0, 0.92, 2.1), V(0, 0.48, 0)], schem: L3('Mitschrift', '记录', 'Record'),
  init: { teil: 'ab', n: 0, falsch: '', k: 0, mut: 'keine' },
  ctl: {
    bA: btn('A'), bU: btn('U'), bG: btn('G'), bC: btn('C'),
    mut: { t: 'seg', many: true, label: L3('7. Codon', '第 7 个密码子', '7th codon'), opts: [['keine', L3('GAG (normal)', 'GAG（正常）', 'GAG (normal)')], ['still', 'GAA'], ['sinn', 'GUG'], ['stopp', 'UAG']], vis: s => !ab(s), on: s => { s.k = Math.min(s.k, 6); } },
    weiter: { t: 'btn', label: L3('Nächstes Codon ablesen', '读下一个密码子', 'Read the next codon'), vis: s => !ab(s) && !fertig(s) },
    neu: { t: 'btn', label: L3('Von vorn', '重新开始', 'Start again'), vis: s => (ab(s) ? s.n > 0 : s.k > 0) }
  },
  act: { bA: s => tippe(s, 'A'), bU: s => tippe(s, 'U'), bG: s => tippe(s, 'G'), bC: s => tippe(s, 'C'), weiter: s => { if (!fertig(s)) s.k++; }, neu: s => { s.n = s.k = 0; s.falsch = ''; } },
  see: s => (s.hide ? [] : ab(s) ? (s.n >= 9 ? ['ab'] : []) : fertig(s) ? ['u:' + s.mut] : []),
  ro: s => {
    if (ab(s)) return s.falsch ? fill(L3('{b} passt nicht zu {v}.', '{b} 与 {v} 不配对。', '{b} does not pair with {v}.'), { b: s.falsch, v: VOR[s.n] }) : s.n >= 9 ? T(L3('Drei Codons sind abgeschrieben: AUG GUG CAU', '抄好了三个密码子：AUG GUG CAU', 'Three codons are copied: AUG GUG CAU')) : fill(L3('Als Nächstes steht {v} auf der Vorlage.', '模板上的下一个是 {v}。', 'Next on the template is {v}.'), { v: VOR[s.n] });
    if (!s.k) return T(L3('Das Ribosom sitzt am Anfang der mRNA.', '核糖体位于 mRNA 的开头。', 'The ribosome sits at the start of the mRNA.'));
    const c = codons(s)[s.k - 1], a = AS[c]; return a ? fill(L3('Codon {c} → {a}', '密码子 {c} → {a}', 'codon {c} → {a}'), { c, a }) + ' · ' + fill(L3('Kette: {n} Aminosäuren', '链长：{n} 个氨基酸', 'chain: {n} amino acids'), { n: Math.min(s.k, ende(s)) }) : T(L3('UAG heißt Stopp: Die Kette ist nach 6 Aminosäuren zu Ende.', 'UAG 表示停止：链到第 6 个氨基酸就结束了。', 'UAG means stop: the chain ends after 6 amino acids.'));
  },
  draw(s, g) {
    if (ab(s)) { [...VOR].forEach((b, i) => { const x = 74 + i * 27; g.rect(x - 11, 50, 22, 24, 'fill:' + hex(FB[b])); g.tx(x, 67, b, 13, 'middle', '#fff', 700); if (i < s.n) { const r = PAAR[b]; g.rect(x - 11, 96, 22, 24, 'fill:' + hex(FB[r])); g.tx(x, 113, r, 13, 'middle', '#fff', 700); g.line(x, 76, x, 94, 'stroke:var(--muted);stroke-width:1.4;stroke-dasharray:3 2'); } else g.rect(x - 11, 96, 22, 24, 'fill:none;stroke:var(--line);stroke-width:1.2'); }); g.tx(56, 67, 'DNA', 10, 'end', 'var(--text)', 700); g.tx(56, 113, 'mRNA', 10, 'end', 'var(--text)', 700); [0, 1, 2].forEach(i => { if (s.n >= (i + 1) * 3) { g.line(63 + i * 81, 128, 139 + i * 81, 128, 'stroke:var(--text);stroke-width:1.2'); g.tx(101 + i * 81, 142, 'Codon ' + (i + 1), 9); } }); return; }
    codons(s).forEach((c, i) => { const x = 30 + i * 40, m = i === 6 && s.mut !== 'keine'; g.tx(x, 40, String(i + 1), 8.5); g.tx(x, 64, c, 11.5, 'middle', m ? COL.red : 'var(--text)', 700); if (i === s.k - 1) g.rect(x - 18, 50, 36, 20, 'fill:none;stroke:' + COL.gold + ';stroke-width:1.6'); g.line(x, 74, x, 88, 'stroke:var(--line);stroke-width:1.2'); if (i < s.k && !s.hide) { const a = AS[c]; if (a) { g.dot(x, 108, hex(FA[a]), 16); g.tx(x, 112, a, 10, 'middle', '#fff', 700); } else g.tx(x, 112, T(L3('Stopp', '停止', 'stop')), 10, 'middle', COL.red, 700); } else g.tx(x, 112, '?', 11); });
    g.tx(12, 20, 'mRNA', 9.5, 'start', 'var(--text)', 700); g.tx(12, 152, T(L3('Kette der Aminosäuren', '氨基酸链', 'chain of amino acids')), 9.5, 'start', 'var(--text)', 700);
  },
  build(s, k) {
    if (ab(s)) {
      const X = i => -0.6 + i * 0.15; k.box(1.45, 0.03, 0.08, 0x9aa0a6, 0, 0.36, 0); [...VOR].forEach((b, i) => { buchst(k, b, X(i), 0.44, 0, 0.1); if (i < s.n) buchst(k, PAAR[b], X(i), 0.6, 0, 0.1); }); if (s.n) k.box(s.n * 0.15, 0.03, 0.08, 0x7a4fa3, X(0) + (s.n - 1) * 0.075, 0.68, 0);
      if (s.falsch && !s.hide) { const o = buchst(k, s.falsch, X(s.n), 0.74, 0.12, 0.1); }
      k.box(1.5, 0.04, 0.5, 0x59636b, 0, 0.02, 0); [-0.7, 0.7].forEach(x => k.rod(V(x, 0.04, 0), V(x, 0.36, 0), 0.012, 0x7d858c));
      if (s.n < 9) { const e = k.add(new THREE.SphereGeometry(0.17, 32, 24), k.glass(0x4f8fc0, 0.28), X(s.n), 0.53, 0, false); e.renderOrder = 6; k.label(V(X(s.n), 0.88, 0), T(L3('Enzym', '酶', 'enzyme'))); }
      k.label(V(-0.72, 0.3, 0.1), T(L3('DNA-Vorlage', 'DNA 模板', 'DNA template'))); return null;
    }
    const cs = codons(s), X = i => -0.81 + i * 0.0705, y = 0.36, akt = Math.max(1, s.k), xc = X((akt - 1) * 3 + 1); k.box(1.72, 0.018, 0.07, 0x7a4fa3, 0, y - 0.055, 0); cs.join('').split('').forEach((b, i) => buchst(k, b, X(i), y, 0, 0.062)); k.box(1.76, 0.03, 0.4, 0x59636b, 0, 0.015, 0); [-0.8, 0.8].forEach(x => k.rod(V(x, 0.03, 0), V(x, y - 0.06, 0), 0.01, 0x7d858c));
    const r1 = k.add(new THREE.SphereGeometry(1, 40, 28), k.glass(0xa98fc9, 0.3), xc, y - 0.1, -0.03, false); r1.scale.set(0.23, 0.12, 0.17); const r2 = k.add(new THREE.SphereGeometry(1, 40, 28), k.glass(0x8f79bf, 0.3), xc, y + 0.2, -0.05, false); r2.scale.set(0.26, 0.24, 0.19); r1.renderOrder = r2.renderOrder = 6;
    const n = Math.min(s.k, ende(s)), stop = s.k > ende(s);
    if (s.k && !stop) { const c = cs[s.k - 1]; [...c].forEach((b, i) => buchst(k, { A: 'U', U: 'A', G: 'C', C: 'G' }[b], xc + (i - 1) * 0.0705, y + 0.09, 0, 0.056)); k.tube([V(xc, y + 0.13, 0), V(xc - 0.02, y + 0.2, 0), V(xc + 0.05, y + 0.24, 0), V(xc, y + 0.3, 0)], 0.014, k.mat(0x6f7a80)); }
    if (s.k && !s.hide) { let p = V(xc, y + (stop ? 0.42 : 0.345), stop ? 0.1 : 0), alt = null; const dir = xc > 0 ? -1 : 1; for (let j = n - 1; j >= 0; j--) { const a = AS[cs[j]]; k.ball(0.042, k.mat(FA[a]), p.x, p.y, p.z); if (alt) k.rod(alt, p, 0.012, k.mat(0xbfb8a4)); alt = p.clone(); p = V(p.x + dir * (j % 2 ? 0.05 : 0.075), p.y + (j % 2 ? 0.075 : 0.02), p.z + 0.01); } if (n) k.label(alt.clone().add(V(0, 0.05, 0)), 'Met'); }
    k.label(V(xc, y - 0.2, 0.15), T(L3('Ribosom', '核糖体', 'ribosome'))); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.protein3d = makeSim({ modell });
