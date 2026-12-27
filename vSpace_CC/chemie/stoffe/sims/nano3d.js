/* Small things, large surface – lesson T-C09, built on mathe/idee/sims/kit3d.js (ES module).
   key mode (may change within the lesson):
   'teilen' keys k 0…6 (cube of 1 cm edge cut into cubes of edge 1 cm / 10^k); seen 'k:<k>'
   'atome'  keys n 3|5|10|20 (atoms along one edge of a cube-shaped particle, front corner cut open); seen 'n:<n>'
   Registers window.Sims.nano3d(init). */
import { THREE, T, L3, V, COL, sg, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';

export const KANTE = [L3('1 cm', '1 cm', '1 cm'), L3('1 mm', '1 mm', '1 mm'), L3('0,1 mm', '0.1 mm', '0.1 mm'), L3('10 µm', '10 µm', '10 µm'), L3('1 µm', '1 µm', '1 µm'), L3('100 nm', '100 nm', '100 nm'), L3('10 nm', '10 nm', '10 nm')];
const FL = [['6 cm²', L3('eine Briefmarke', '一张邮票', 'a postage stamp')], ['60 cm²', L3('eine halbe Postkarte', '半张明信片', 'half a postcard')], ['600 cm²', L3('ein Blatt DIN A4', '一张 A4 纸', 'a sheet of A4 paper')], [L3('0,6 m²', '0.6 m²', '0.6 m²'), L3('ein Schultisch', '一张课桌', 'a school desk')], ['6 m²', L3('ein kleines Badezimmer', '一间小浴室', 'a small bathroom')], ['60 m²', L3('ein Klassenzimmer', '一间教室', 'a classroom')], ['600 m²', L3('mehr als zwei Tennisplätze', '两个多网球场', 'more than two tennis courts')]];
const hoch = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
const inst = (k, geo, m, pos) => { const o = new THREE.InstancedMesh(geo, m, pos.length), M = new THREE.Matrix4(); pos.forEach((p, i) => { M.makeTranslation(p[0], p[1], p[2]); o.setMatrixAt(i, M); }); o.instanceMatrix.needsUpdate = true; o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; k.dyn.add(o); return o; };
const modeTeilen = {
  cam: [V(0.55, 0.75, 1.15), V(0, 0.24, 0)], schem: L3('Gesamte Oberfläche (jede Linie: 10-mal so viel)', '总表面积（每条线：10 倍）', 'Total surface (each line: 10 times as much)'),
  init: { k: 0 },
  ctl: { k: { t: 'sl', min: 0, max: 6, step: 1, fmt: v => T(KANTE[v]), label: L3('Kantenlänge der Stücke', '小块的棱长', 'Edge length of the pieces') } },
  see: s => ['k:' + s.k],
  ro: s => fill(L3('{n} Würfel · Volumen zusammen 1 cm³ · Oberfläche {o}, ungefähr wie {v}', '{n} 个小立方体 · 总体积 1 cm³ · 表面积 {o}，大约相当于{v}', '{n} cubes · volume together 1 cm³ · surface {o}, about as large as {v}'), { n: s.k ? (s.k === 1 ? '1000' : '10' + hoch(3 * s.k)) : 1, o: T(FL[s.k][0]), v: T(FL[s.k][1]) }),
  draw(s, g) {
    const A = g.axes({ x0: -0.4, x1: 6.5, y0: 0, y1: 7.4, xs: [], ys: [] }); g.tx(A.X(0) + 6, A.Y(7) - 4, T(L3('Oberfläche (jede Linie: 10-mal so viel)', '表面积（每条线：10 倍）', 'surface (each line: 10 times as much)')), 9, 'start', 'var(--muted)'); for (let i = 0; i <= 7; i++) { g.line(A.X(-0.4), A.Y(i), A.X(6.5), A.Y(i), 'stroke:var(--line);stroke-width:.6'); }
    [[0, '1 cm²'], [2, '100 cm²'], [4, '1 m²'], [6, '100 m²']].forEach(([i, n]) => g.tx(A.X(0) - 3, A.Y(i) - 3, n, 8, 'end', 'var(--muted)'));
    for (let i = 0; i <= 6; i++) { g.tx(A.X(i), A.Y(0) + 11, T(KANTE[i]), 7.5); if (!s.hide && i <= s.k) { const y = Math.log10(6) + i; g.rect(A.X(i) - 9, A.Y(y), 18, A.Y(0) - A.Y(y), `fill:${i === s.k ? COL.red : COL.blue};opacity:.8`); } }
  },
  build(s, k) {
    const a = 0.32, y0 = 0.05; k.cyl(0.34, 0.03, 0x59636b, 0, 0.015, 0, 48); const m = new THREE.MeshStandardMaterial({ color: 0xd6a21e, metalness: 0.55, roughness: 0.38 }); if (s.k === 0) { k.box(a, a, a, m, 0, y0 + a / 2, 0); k.label(V(0, y0 + a, 0), T(KANTE[0])); return; }
    const p = [], d = a / 10 * 1.12; for (let x = 0; x < 10; x++) for (let y = 0; y < 10; y++) for (let z = 0; z < 10; z++) if (x === 0 || y === 0 || z === 0 || x === 9 || y === 9 || z === 9) p.push([(x - 4.5) * d, y0 + (y + 0.5) * d, (z - 4.5) * d]);
    inst(k, new THREE.BoxGeometry(a / 10, a / 10, a / 10), m, p); k.label(V(0, y0 + 10 * d, 0), T(s.k === 1 ? L3('1000 Würfel, je 1 mm', '1000 个小立方体，棱长 1 mm', '1000 cubes, 1 mm each') : L3('Jeder kleine Würfel ist noch weiter geteilt', '每个小立方体又继续分割', 'Each small cube is divided further')));
    if (s.k > 1) { const u = 0.12, q = [], e = u / 10 * 1.12; for (let x = 0; x < 10; x++) for (let y = 0; y < 10; y++) for (let z = 0; z < 10; z++) if (x === 0 || y === 0 || z === 0 || x === 9 || y === 9 || z === 9) q.push([0.5 + (x - 4.5) * e, 0.06 + (y + 0.5) * e, 0.1 + (z - 4.5) * e]); k.cyl(0.12, 0.03, 0x59636b, 0.5, 0.015, 0.1, 40); inst(k, new THREE.BoxGeometry(u / 10, u / 10, u / 10), m.clone(), q); k.label(V(0.5, 0.2, 0.1), fill(L3('vergrößert: Stücke mit {a}', '放大：小块棱长 {a}', 'magnified: pieces of {a}'), { a: T(KANTE[s.k]) })); }
  }
};
export const anteil = n => 1 - Math.pow(Math.max(0, n - 2) / n, 3);
const modeAtome = {
  cam: [V(0.6, 0.72, 1.05), V(0, 0.25, 0)], schem: L3('Anteil der Atome an der Oberfläche', '位于表面的原子所占比例', 'Share of the atoms at the surface'),
  init: { n: 10 },
  ctl: { n: { t: 'seg', label: L3('Atome entlang einer Kante', '沿一条棱的原子数', 'Atoms along one edge'), opts: [[3, '3'], [5, '5'], [10, '10'], [20, '20']] } },
  see: s => ['n:' + s.n],
  ro: s => fill(L3('{g} Atome · davon {o} an der Oberfläche = {p} %', '共 {g} 个原子 · 其中 {o} 个在表面 = {p} %', '{g} atoms · {o} of them at the surface = {p} %'), { g: s.n ** 3, o: s.n ** 3 - (s.n - 2) ** 3, p: sg(100 * anteil(s.n)) }),
  draw(s, g) { const A = g.axes({ x0: 0, x1: 31, y0: 0, y1: 105, xs: [0, 5, 10, 15, 20, 25, 30], ys: [0, 20, 40, 60, 80, 100], xl: 'n', yl: '%' }); g.tx(A.X(30), A.Y(96), T(L3('Anteil der Atome außen', '表面原子的比例', 'share of atoms outside')), 9, 'end', 'var(--muted)'); if (s.hide) return; A.fn(x => 100 * anteil(x), COL.blue, 2.2, 2, 30); A.dot(s.n, 100 * anteil(s.n), COL.red, 5); },
  build(s, k) {
    const n = s.n, a = 0.38, d = a / n, O = [], I = [], cut = (x, y, z) => x >= n / 2 && y >= n / 2 && z >= n / 2; k.cyl(0.32, 0.03, 0x59636b, 0, 0.015, 0, 48);
    for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) { if (cut(x, y, z)) continue; const q = [(x - (n - 1) / 2) * d, 0.04 + (y + 0.5) * d, (z - (n - 1) / 2) * d]; if (x === 0 || y === 0 || z === 0 || x === n - 1 || y === n - 1 || z === n - 1) O.push(q); else if (cut(x + 1, y, z) || cut(x, y + 1, z) || cut(x, y, z + 1) || n < 6) I.push(q); }
    const geo = () => new THREE.SphereGeometry(d * 0.5, n > 10 ? 10 : 18, n > 10 ? 8 : 14); inst(k, geo(), k.mat(0xc44832, { roughness: 0.4 }), O); if (I.length) inst(k, geo(), k.mat(0x2f6fae, { roughness: 0.4 }), I);
    k.label(V(-0.24, 0.44, 0.1), T(L3('außen', '表面', 'outside'))); if (I.length) k.label(V(0.05, 0.22, 0.06), T(L3('innen', '内部', 'inside')));
  }
};
window.Sims = window.Sims || {};
/* one mode for the kit; the key `mode` switches between the two scenes inside one lesson */
const teil = s => (s.mode === 'atome' ? modeAtome : modeTeilen);
const nano = {
  cam: [V(0.6, 0.74, 1.12), V(0, 0.24, 0)], schem: L3('Teilchengröße und Oberfläche', '粒子大小与表面积', 'Particle size and surface'), init: { k: 0, n: 10 },
  ctl: { k: { ...modeTeilen.ctl.k, vis: s => s.mode !== 'atome' }, n: { ...modeAtome.ctl.n, vis: s => s.mode === 'atome' } },
  see: s => teil(s).see(s), ro: s => teil(s).ro(s), draw: (s, g) => teil(s).draw(s, g), build: (s, k) => teil(s).build(s, k)
};
window.Sims.nano3d = makeSim({ teilen: nano, atome: nano });
