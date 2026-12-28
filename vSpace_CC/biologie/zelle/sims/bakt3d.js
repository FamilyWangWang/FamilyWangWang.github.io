/* Bacteria – lesson L-C07, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'wachsen' (doubling every 20 minutes) | 'resistenz' (what an antibiotic selects)
   wachsen:   stunde 0…8; number 2^(3·stunde)      seen 'w:<stunde>'
   resistenz: 400 bacteria, one of them resistant by chance; mittel = antibiotic given in every round; runde 0…3 (each: treat, then grow back to 400); resistant with antibiotic 1, 100, 390, 400, without 1      seen 'r:<0|1>:<runde>'
   Registers window.Sims.bakt3d(init). */
import { THREE, T, L3, V, COL, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const { I18N } = window.CC, w = x => s => s.teil === x, r01 = (i, a = 0) => { const q = Math.sin(i * 127.1 + a * 31.7 + 1.3) * 43758.5453; return q - Math.floor(q); };
export const zahl = h => 2 ** (3 * h), RES = [1, 100, 390, 400], res = (m, r) => (m ? RES[r] : 1);
const modell = {
  cam: [V(0.2, 1.35, 1.55), V(0, 0.12, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'wachsen', stunde: 0, mittel: false, runde: 0 },
  ctl: { stunde: { t: 'sl', min: 0, max: 8, step: 1, fmt: v => v + ' h', label: L3('Zeit', '时间', 'Time'), vis: w('wachsen') }, mittel: { t: 'tog', label: L3('Antibiotikum in jeder Runde', '每一轮都用抗生素', 'antibiotic in every round'), vis: w('resistenz') }, runde: { t: 'sl', min: 0, max: 3, step: 1, fmt: v => (v ? fill(L3('nach Runde {v}', '第 {v} 轮后', 'after round {v}'), { v }) : T(L3('am Anfang', '开始时', 'at the start'))), label: L3('Runden', '轮次', 'Rounds'), vis: w('resistenz') } },
  see: s => (s.hide ? [] : s.teil === 'wachsen' ? ['w:' + s.stunde] : [`r:${s.mittel ? 1 : 0}:${s.runde}`]),
  ro: s => (s.teil === 'wachsen' ? fill(L3('{n} Bakterien', '{n} 个细菌', '{n} bacteria'), { n: I18N.num(zahl(s.stunde), 0) }) + (zahl(s.stunde) > 1400 ? T(L3(' (im Bild nur ein kleiner Teil)', '（图中只画了一小部分）', ' (the picture shows only a small part)')) : '') : fill(L3('{r} von 400 sind resistent: {p} %', '400 个中有 {r} 个有抗药性：{p} %', '{r} of 400 are resistant: {p} %'), { r: res(s.mittel, s.runde), p: nz(res(s.mittel, s.runde) / 4, 2) })),
  draw(s, g) {
    if (s.teil === 'wachsen') { const A = g.axes({ x0: 0, x1: 8.4, y0: 0, y1: 7.6, xs: [2, 4, 6, 8], xl: '', l: 62, t: 26, b: 146 }); g.tx(190, 14, T(L3('Zahl der Bakterien', '细菌数量', 'Number of bacteria')), 9.5, 'middle', 'var(--text)', 700); [0, 2, 4, 6].forEach(e => { g.line(62, A.Y(e), 326, A.Y(e), 'stroke:var(--line);stroke-width:.6'); g.tx(58, A.Y(e) + 3, I18N.num(10 ** e, 0), 8, 'end'); }); g.tx(326, 172, T(L3('Stunden', '小时', 'hours')), 9, 'end'); if (!s.hide) s.seen.filter(x => x[0] === 'w').forEach(x => A.dot(+x.slice(2), Math.log10(zahl(+x.slice(2))), COL.red, 4.5)); return; }
    const A = g.axes({ x0: -0.2, x1: 3.3, y0: 0, y1: 105, xs: [1, 2, 3], ys: [0, 25, 50, 75, 100], xl: '', l: 36, t: 28, b: 146 }); g.tx(180, 14, T(L3('Anteil resistenter Bakterien in %', '抗药细菌所占比例（%）', 'Share of resistant bacteria in %')), 9.5, 'middle', 'var(--text)', 700); g.tx(110, 172, T(L3('mit Antibiotikum', '用抗生素', 'with antibiotic')), 9, 'middle', COL.red, 700); g.tx(230, 172, T(L3('ohne', '不用', 'without')), 9, 'middle', COL.blue, 700); if (!s.hide) s.seen.filter(x => x[0] === 'r').forEach(x => { const [, m, r] = x.split(':'); A.dot(+r, res(m === '1', +r) / 4, m === '1' ? COL.red : COL.blue, 4.5); });
  },
  build(s, k) {
    const R = 0.68, h = s.hide; k.cyl(R + 0.04, 0.03, k.glass(0xe6eef2, 0.6), 0, 0.015, 0, 64); const ra = k.add(new THREE.CylinderGeometry(R + 0.04, R + 0.04, 0.12, 64, 1, true), k.glass(0xcfe0e8, 0.4), 0, 0.06, 0); k.cyl(R, 0.03, k.mat(0xeed9a2, { roughness: 0.4 }), 0, 0.045, 0, 64);
    const res0 = s.teil === 'resistenz', n = res0 ? 400 : h ? 1 : Math.min(1400, zahl(s.stunde)), nr = res0 ? (h ? 1 : res(s.mittel, s.runde)) : 0, viel = !res0 && !h && s.stunde > 3, S = res0 ? 1 : viel ? Math.max(0.55, 1.2 - 0.09 * s.stunde) : 1.7, im = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.0085, 0.022, 4, 10), k.mat(0xffffff, { roughness: 0.5 }), n), O = new THREE.Object3D(), c = new THREE.Color(), sp = res0 ? R * 0.95 : h ? 0 : R * Math.min(0.96, 0.05 + 0.042 * Math.pow(n, 0.43)); im.castShadow = true; im.frustumCulled = false;
    const rang = Array.from({ length: n }, (_, i) => i).sort((a, b) => r01(a, 7) - r01(b, 7)), istR = new Set(rang.slice(0, nr)); for (let i = 0; i < n; i++) { const a = i * 2.39996, q = sp * Math.sqrt((i + 0.5) / n), stap = viel && s.stunde > 4 ? r01(i, 5) * 0.03 * (s.stunde - 4) * (1 - (q / R) ** 2) : 0; O.position.set(q * Math.cos(a), 0.072 + stap, q * Math.sin(a)); O.rotation.set(Math.PI / 2, 0, r01(i, 3) * 6.28); O.scale.setScalar(S); O.updateMatrix(); im.setMatrixAt(i, O.matrix); im.setColorAt(i, c.set(istR.has(i) ? 0xc0392b : res0 ? 0x5fa36a : 0x4f9a5f)); } k.dyn.add(im);
    if (res0) { const j = rang[0], a = j * 2.39996, q = sp * Math.sqrt((j + 0.5) / n); if (nr === 1) k.label(V(q * Math.cos(a), 0.1, q * Math.sin(a)), T(L3('resistent', '有抗药性', 'resistant'))); if (s.mittel && !h) { k.cyl(0.05, 0.022, 0xffffff, 0.82, 0.02, 0.35); k.cyl(0.05, 0.022, 0xe8eef2, 0.85, 0.03, 0.2).rotation.x = 0.3; k.label(V(0.83, 0.06, 0.32), T(L3('Antibiotikum', '抗生素', 'antibiotic'))); } } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.bakt3d = makeSim({ modell });
