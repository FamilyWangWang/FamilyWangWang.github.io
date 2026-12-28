/* Cliff and beach – lesson D-B07, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'kliff' (a cliff retreats, a flat rock platform stays behind) | 'strand' (sand drifts along the beach, with or without groynes)
   kliff:  zeit 0…800 years, step 100; 0.25 m per year → rueck(zeit) m                seen 'k:<zeit>'
   strand: welle 'links' | 'gerade' | 'rechts' (waves come from there), buhnen (toggle); zigzag path of the sand   seen 's:<welle>:<0|1>'
   Registers window.Sims.kueste3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block, wuerfel } from '../../shared/relief.js';
export const rueck = z => 0.25 * z;
const w = x => s => s.teil === x, dir = s => ({ links: 1, gerade: 0, rechts: -1 }[s.welle]), WE = { links: L3('von links', '从左边', 'from the left'), gerade: L3('gerade auf den Strand', '正对海滩', 'straight at the beach'), rechts: L3('von rechts', '从右边', 'from the right') }, BU = [-0.42, 0, 0.42];
let uhr = 0;
const modell = {
  cam: [V(-0.35, 1.3, 1.85), V(0, 0.25, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'kliff', zeit: 0, welle: 'links', buhnen: false },
  ctl: {
    zeit: { t: 'sl', min: 0, max: 800, step: 100, fmt: v => fill(L3('{v} Jahre', '{v} 年', '{v} years'), { v }), label: L3('Vergangene Zeit', '经过的时间', 'Time passed'), vis: w('kliff') },
    welle: { t: 'seg', label: L3('Wellen kommen', '海浪的方向', 'Waves come'), opts: Object.keys(WE).map(x => [x, WE[x]]), vis: w('strand') },
    buhnen: { t: 'tog', label: L3('Buhnen (Dämme ins Meer)', '丁坝（伸入海中的堤）', 'Groynes (dams into the sea)'), vis: w('strand') }
  },
  see: s => (s.hide ? [] : s.teil === 'kliff' ? ['k:' + s.zeit] : [`s:${s.welle}:${+s.buhnen}`]),
  ro: s => { if (s.teil === 'kliff') return fill(L3('Kliff um {r} m zurückgewichen · flache Felsplattform {r} m breit', '海崖后退了 {r} m · 平坦的岩石平台宽 {r} m', 'cliff has retreated by {r} m · flat rock platform {r} m wide'), { r: sg(rueck(s.zeit)) });
    const d = dir(s); return T(!d ? L3('Der Sand geht nur vor und zurück.', '沙子只是来回移动。', 'The sand only moves back and forth.') : s.buhnen ? (d > 0 ? L3('Sand sammelt sich links von jeder Buhne, rechts fehlt er.', '沙子堆在每道丁坝的左侧，右侧缺沙。', 'Sand collects on the left of each groyne and is missing on the right.') : L3('Sand sammelt sich rechts von jeder Buhne, links fehlt er.', '沙子堆在每道丁坝的右侧，左侧缺沙。', 'Sand collects on the right of each groyne and is missing on the left.')) : d > 0 ? L3('Der Sand wandert im Zickzack nach rechts.', '沙子沿之字形向右移动。', 'The sand moves to the right in a zigzag.') : L3('Der Sand wandert im Zickzack nach links.', '沙子沿之字形向左移动。', 'The sand moves to the left in a zigzag.')); },
  draw(s, g) {
    if (s.teil === 'kliff') { const z = s.hide ? 0 : s.zeit, X = x => 90 + x * 0.95, r = rueck(z); g.tx(170, 16, T(L3('Querschnitt: gestrichelt die alte Küste', '剖面：虚线是原来的海岸', 'Cross-section: the old coast is dashed')), 9.5, 'middle', 'var(--text)', 700); g.poly([[20, 164], [20, 138], [X(0), 118], [X(r), 114], [X(r) - 5, 108], [X(r), 50], [320, 44], [320, 164]], 'fill:#cfc8b4;stroke:var(--text);stroke-width:1'); g.poly([[20, 110], [X(r) - 2, 110], [X(r), 114], [X(0), 118], [20, 138]], `fill:${COL.blue};opacity:.45`); if (z) g.path([[X(0), 118], [X(0), 52], [320, 44]], `stroke:${COL.red};stroke-width:1.4;stroke-dasharray:4 3`); if (r > 40) { g.line(X(0), 128, X(r), 128, `stroke:${COL.red};stroke-width:1.4`); g.tx(X(r / 2), 142, sg(r) + ' m', 9.5, 'middle', COL.red, 700); } return; }
    const d = s.hide ? 0 : dir(s); g.tx(170, 16, T(L3('Weg eines Sandkorns, von oben gesehen', '一粒沙的路线（俯视）', 'Path of a grain of sand, seen from above')), 9.5, 'middle', 'var(--text)', 700); g.rect(16, 30, 308, 56, 'fill:#dcc994'); g.rect(16, 86, 308, 66, `fill:${COL.blue};opacity:.4`); if (s.hide) { g.tx(170, 78, '?', 22); return; } const P = []; let x = d > 0 ? 40 : d < 0 ? 300 : 170; for (let i = 0; i < (d ? 8 : 3); i++) { P.push([x, 96]); x += d * 26; P.push([x, 62]); } P.push([x, 96]); g.path(P, `stroke:${COL.red};stroke-width:2`); g.dot(P[0][0], P[0][1], COL.red, 4); const e = P[P.length - 1]; g.dot(e[0], e[1], COL.red, 2.5); g.tx(170, 168, T(L3('Welle läuft schräg auf, Wasser fließt gerade zurück', '海浪斜着冲上来，水直着流回去', 'waves run up at a slant, water flows straight back')), 9, 'middle');
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.88 }, o)), O = new THREE.Object3D();
    if (s.teil === 'kliff') {
      const r = (s.hide ? 0 : rueck(s.zeit)) * 0.0042, xk = -0.32 + r, Z = 0.42, ym = 0.24, rau = z => 0.018 * Math.sin(z * 15 + r * 9) + 0.01 * Math.sin(z * 37), H = (x, z) => { const q = xk + rau(z); return x < q ? (x < -0.32 ? 0.2 - 0.18 * Math.min(1, (-0.32 - x) / 0.6) : 0.2 + 0.03 * (x + 0.32)) : 0.66 + 0.02 * Math.sin(x * 7 + z * 5); };
      relief(k, { x0: -0.85, x1: 0.85, z0: -Z, z1: Z, nx: 240, nz: 70, H, y0: 0.02, side: 0xe4dfd0, color: (x, z, y) => (y > 0.6 ? 0x7da356 : y > 0.24 ? 0xf0ecdf : 0xcfc8b4) }); [0.32, 0.42, 0.52].forEach(y => block(k, () => y + 0.004, () => y, xk + rau(Z) + 0.02, 0.85, Z, Z + 0.002, m(0x8d8878), 2));
      k.box(xk + 0.85, 0.22, 2 * Z - 0.004, k.glass(0x2f78bd, 0.45), (xk - 0.85) / 2, ym - 0.11, 0); for (let i = 0; i < 12; i++) { const z = (wuerfel(i) - 0.5) * 0.76, b = 0.018 + 0.03 * wuerfel(i + 20); const o = k.add(new THREE.IcosahedronGeometry(b, 0), m(0xe8e3d4), xk + rau(z) - 0.035 - 0.07 * wuerfel(i + 40), ym - 0.005, z); o.rotation.set(i, 2 * i, 0); }
      const xh = 0.42, yh = 0.68; if (xk < 0.37) { k.box(0.1, 0.07, 0.09, 0xe8d9bc, xh, yh + 0.035, 0); const d = k.add(new THREE.ConeGeometry(0.085, 0.05, 4), m(0xa8492c), xh, yh + 0.095, 0); d.rotation.y = Math.PI / 4; } k.label(V(xk + 0.05, 0.7, -0.15), T(L3('Kliff', '海崖', 'cliff'))); if (r > 0.2) k.label(V((xk - 0.32) / 2, ym, 0.2), T(L3('Felsplattform', '岩石平台', 'rock platform')));
      const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.009, 0.009, 2 * Z * 0.96, 8), m(0xf4fafd), 6); im.frustumCulled = false; k.dyn.add(im); return { im, xk, ym };
    }
    const d = s.hide ? 0 : dir(s), Z = 0.5, B = s.buhnen, ufer = x => { if (!B || !d) return 0.08; let v = 0; for (const b of [-0.84, ...BU, 0.84]) { const q = (b - x) * d; if (q > 0 && q < 0.42) v += 0.11 * Math.exp(-q / 0.1); if (q < 0 && q > -0.42) v -= 0.075 * Math.exp(q / 0.1); } return 0.08 + v; }, H = (x, z) => 0.24 - 0.13 * Math.tanh((z - ufer(x)) / 0.35) + (z < -0.3 ? 0.1 * Math.min(1, (-0.3 - z) / 0.12) : 0);
    relief(k, { x0: -0.85, x1: 0.85, z0: -Z, z1: Z, nx: 170, nz: 100, H, y0: 0.02, side: 0xc9b283, color: (x, z, y) => (z < -0.36 ? 0x8fb564 : y > 0.243 ? 0xe8d7a4 : 0xcdb98a) }); k.box(1.698, 0.002, 1, k.glass(0x2f78bd, 0.6), 0, 0.24, 0); block(k, () => 0.24, x => H(x, Z), -0.85, 0.85, Z, Z + 0.003, k.glass(0x2f78bd, 0.5), 80);
    if (B) BU.forEach(x => { for (let i = 0; i < 9; i++) k.cyl(0.016, 0.14, 0x6b4a2c, x, 0.23, -0.06 + i * 0.045); }); if (!s.hide || s.welle) { const a = { links: 0.5, gerade: 0, rechts: -0.5 }[s.welle], q = V(-Math.sin(a) * 0.3, 0.3, 0.42 + 0.0); k.arrow(q.clone().add(V(0, 0, 0.12)), q.clone().add(V(Math.sin(a) * 0.3, 0, 0.12 - 0.3 * Math.cos(a))), 0.012, 0xf4f4f0); }
    const wl = []; for (let i = 0; i < 5; i++) { const o = k.box(2.2, 0.012, 0.014, m(0xeaf6fb, { transparent: true, opacity: 0.75 }), 0, 0.243, 0); o.castShadow = false; wl.push(o); } const im = d || !s.hide ? new THREE.InstancedMesh(new THREE.SphereGeometry(0.013, 10, 8), m(0xc0392b), 14) : null; if (im) { im.frustumCulled = false; k.dyn.add(im); } return { wl, im, d, B, ufer, a: { links: 0.5, gerade: 0, rechts: -0.5 }[s.welle], strand: true };
  },
  frame(s, dt, r) {
    uhr += Math.min(dt, 0.1); const O = new THREE.Object3D(); if (!r.strand) { for (let i = 0; i < 6; i++) { const u = (uhr * 0.09 + i / 6) % 1; O.position.set(-0.84 + u * (r.xk + 0.8), r.ym + 0.004, 0); O.rotation.set(Math.PI / 2, 0, 0); O.scale.set(1, 1, 0.3 + u); O.updateMatrix(); r.im.setMatrixAt(i, O.matrix); } r.im.instanceMatrix.needsUpdate = true; return; }
    r.wl.forEach((o, i) => { const u = (uhr * 0.1 + i / 5) % 1; o.position.set(0, 0.243, 0.62 - 0.5 * u); o.rotation.y = -r.a * 0.45; o.scale.x = 1.698 / 2.2 * 0.98; o.material.opacity = 0.2 + 0.6 * u; }); if (!r.im) return;
    for (let i = 0; i < r.im.count; i++) { const v = uhr * 0.35 + wuerfel(i) * 40, n = Math.floor(v), f = v - n, st = 0.09 * r.d; let x = -0.8 + 1.6 * wuerfel(i + 9) + st * (n + Math.min(1, f * 2)); const sp = r.B && r.d ? 0.42 : 1.64, x0 = r.B && r.d ? -0.84 + 0.42 * Math.floor((-0.8 + 1.6 * wuerfel(i + 9) + 0.84) / 0.42) : -0.82; if (r.B && r.d) { const e = r.d > 0 ? x0 + sp - 0.03 : x0 + 0.03; x = r.d > 0 ? Math.min(e, x0 + 0.02 + (((x - x0) % 1.2) + 1.2) % 1.2) : Math.max(e, x0 + sp - 0.02 - (((x0 + sp - x) % 1.2) + 1.2) % 1.2); } else x = x0 + (((x - x0) % sp) + sp) % sp; const auf = f < 0.5 ? f * 2 : 2 - f * 2; O.position.set(x, 0.252, r.ufer(Math.max(-0.85, Math.min(0.85, x))) + 0.05 - 0.1 * auf); O.rotation.set(0, 0, 0); O.scale.setScalar(1); O.updateMatrix(); r.im.setMatrixAt(i, O.matrix); } r.im.instanceMatrix.needsUpdate = true;
  }
};
window.Sims = window.Sims || {};
window.Sims.kueste3d = makeSim({ modell });
