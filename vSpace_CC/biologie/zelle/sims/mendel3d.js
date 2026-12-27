/* Mendel's peas – lesson L-C06, built on mathe/idee/sims/kit3d.js (ES module).
   keys a, b: genes of the two parents, 0 = GG, 1 = Gg, 2 = gg (G yellow, dominant; g green)
   n: number of peas harvested (button mehr +20, up to 200), neu: back to 0. Peas are drawn by a fixed pseudo-random row.
   seen 'k:<a><b>' (cross chosen, a ≤ b) · 'n:<a><b>:<n>'
   Registers window.Sims.mendel3d(init). */
import { THREE, T, L3, V, COL, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const GEN = ['GG', 'Gg', 'gg'], GELB = 0xe2b93b, GRUEN = 0x6f9f3f, key = s => [s.a, s.b].sort().join(''), zuf = i => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
export const pGruen = (a, b) => (a / 2) * (b / 2);
const gruen = (s, i) => { const h = (e, u) => (e === 1 ? u < 0.5 : e === 2); return h(s.a, zuf(i * 2 + 1)) && h(s.b, zuf(i * 2 + 2)); };
export const zahl = s => { let g = 0; for (let i = 0; i < s.n; i++) if (gruen(s, i)) g++; return g; };
const modell = {
  cam: [V(0.0, 1.45, 1.6), V(0, 0.2, 0.02)], schem: L3('Kreuzungsschema', '杂交表', 'Punnett square'),
  init: { a: 0, b: 2, n: 0 },
  ctl: {
    a: { t: 'seg', label: L3('Erste Pflanze', '第一株', 'First plant'), opts: GEN.map((x, i) => [i, L3(x, x, x)]), on: s => { s.n = 0; } },
    b: { t: 'seg', label: L3('Zweite Pflanze', '第二株', 'Second plant'), opts: GEN.map((x, i) => [i, L3(x, x, x)]), on: s => { s.n = 0; } },
    mehr: { t: 'btn', label: L3('20 Erbsen ernten', '收 20 粒豌豆', 'Harvest 20 peas'), vis: s => s.n < 200 },
    neu: { t: 'btn', label: L3('Schale leeren', '清空', 'Empty the tray'), vis: s => s.n > 0 }
  },
  reset: s => { s.n = 0; }, act: { mehr(s) { s.n = Math.min(200, s.n + 20); }, neu(s) { s.n = 0; } },
  see: s => (s.hide ? [] : ['k:' + key(s), ...(s.n ? [`n:${key(s)}:${s.n}`] : [])]),
  ro: s => (!s.n ? '' : fill(L3('{n} Erbsen: {y} gelb, {g} grün ({p} % gelb)', '{n} 粒豌豆：{y} 粒黄，{g} 粒绿（黄色占 {p} %）', '{n} peas: {y} yellow, {g} green ({p} % yellow)'), { n: s.n, y: s.n - zahl(s), g: zahl(s), p: sg((1 - zahl(s) / s.n) * 100) })),
  draw(s, g) {
    const x0 = 132, y0 = 50, w = 74, h = 50, A = [...GEN[s.a]], B = [...GEN[s.b]]; g.tx(x0 + w, 16, T(L3('Pollen: Gene der zweiten Pflanze', '花粉：第二株的基因', 'pollen: genes of the second plant')), 9, 'middle'); g.tx(14, y0 + h - 4, T(L3('Eizellen:', '卵细胞：', 'egg cells:')), 9, 'start'); g.tx(14, y0 + h + 10, T(L3('erste Pflanze', '第一株', 'first plant')), 9, 'start');
    B.forEach((e, j) => g.tx(x0 + w * (j + 0.5), y0 - 10, e, 14, 'middle', 'var(--text)', 700)); A.forEach((e, i) => g.tx(x0 - 14, y0 + h * (i + 0.5) + 5, e, 14, 'middle', 'var(--text)', 700));
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const q = [A[i], B[j]].sort().join(''), gr = q === 'gg'; g.rect(x0 + w * j, y0 + h * i, w, h, `fill:${s.hide ? 'none' : gr ? '#6f9f3f' : '#e2b93b'};fill-opacity:.85;stroke:var(--text);stroke-width:1`); g.tx(x0 + w * (j + 0.5), y0 + h * (i + 0.5) + 5, s.hide ? '?' : q, 14, 'middle', s.hide ? 'var(--muted)' : '#1d1a12', 700); }
    if (!s.hide) { const p = pGruen(s.a, s.b) * 100; g.tx(x0 + w, 170, fill(L3('erwartet: {y} % gelb, {g} % grün', '预期：{y} % 黄，{g} % 绿', 'expected: {y} % yellow, {g} % green'), { y: 100 - p, g: p }), 10, 'middle', 'var(--text)', 700); }
  },
  build(s, k) {
    const erbse = (e, x, gz) => { const pod = k.add(new THREE.CapsuleGeometry(0.085, 0.36, 10, 26, 1), k.glass(0x7fae4e, 0.38), x, 0.13, -0.42); pod.rotation.z = Math.PI / 2; pod.scale.z = 0.8; pod.renderOrder = 4; for (let i = 0; i < 4; i++) k.ball(0.062, k.mat(e === 2 ? GRUEN : GELB, { roughness: 0.4 }), x - 0.19 + i * 0.127, 0.13, -0.42); if (!s.hide) k.label(V(x, 0.26, -0.42), GEN[e]); };
    erbse(s.a, -0.42); erbse(s.b, 0.42);
    k.box(1.42, 0.03, 0.8, 0x6d5136, 0, 0.015, 0.16); [[1.42, 0.03, 0, 0.55], [1.42, 0.03, 0, -0.23]].forEach(q => k.box(q[0], 0.075, q[1], 0x7a5a3c, q[2], 0.037, q[3])); [-0.695, 0.695].forEach(x => k.box(0.03, 0.075, 0.8, 0x7a5a3c, x, 0.037, 0.16));
    if (s.hide || !s.n) return null;
    const geo = new THREE.SphereGeometry(0.029, 18, 12), M = new THREE.Matrix4(), im = new THREE.InstancedMesh(geo, k.mat(0xffffff, { roughness: 0.4 }), s.n), c = new THREE.Color(); for (let i = 0; i < s.n; i++) { im.setMatrixAt(i, M.makeTranslation(-0.627 + (i % 20) * 0.066, 0.058, 0.49 - Math.floor(i / 20) * 0.072)); im.setColorAt(i, c.set(gruen(s, i) ? GRUEN : GELB)); } im.castShadow = true; k.dyn.add(im); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.mendel3d = makeSim({ modell });
