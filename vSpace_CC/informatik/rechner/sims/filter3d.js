/* Picture filters – lesson IR-C10, built on mathe/idee/sims/kit3d.js (ES module).
   key bild 'rein' (bright square) | 'stoer' (with three wrong pixels); filter 'nichts' | 'weich' (mean of nine) | 'kante' (nine times the middle minus the sum, without sign, divided by 3) | 'mitte' (middle one of the nine sorted values)
   pos 0…143 = pixel under the window (left picture in front: input, right: result up to pos)      seen 'f:<filter>:<bild>' at 143, 'p:<filter>:<pos>'
   Registers window.Sims.filter3d(init). */
import { THREE, T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { BILD, STOER, fenster, rechne, filtern } from '../../shared/algo.js';
const B = s => (s.bild === 'rein' ? BILD : STOER), mem = {}, E = s => (mem[s.filter + s.bild] ??= filtern(B(s), s.filter)), NF = { weich: L3('weichzeichnen', '模糊', 'blur'), kante: L3('Kanten finden', '找边缘', 'find edges'), mitte: L3('mittlerer Wert', '中位数', 'middle value') }, grau = v => { const c = Math.round(30 + v / 9 * 225); return (c << 16) | (c << 8) | c; }, hgrau = v => { const c = Math.round(30 + v / 9 * 225); return `rgb(${c},${c},${c})`; };
const modell = {
  cam: [V(0.0, 1.45, 1.5), V(0, 0.05, 0)], schem: L3('Das Fenster', '窗口', 'The window'),
  init: { bild: 'rein', filter: 'weich', pos: 0 },
  ctl: { filter: { t: 'seg', many: true, label: L3('Filter', '滤镜', 'Filter'), opts: Object.entries(NF), on: s => { s.pos = 0; } }, pos: { t: 'sl', min: 0, max: 143, step: 1, fmt: v => `${v + 1} / 144`, label: L3('Fenster', '窗口位置', 'Window') } },
  see: s => (s.hide ? [] : [`p:${s.filter}:${s.pos}`, ...(s.pos === 143 ? [`f:${s.filter}:${s.bild}`] : [])]),
  ro: s => fill(L3('Neuer Wert: {v}', '新的值：{v}', 'New value: {v}'), { v: nz(E(s)[Math.floor(s.pos / 12)][s.pos % 12], 1) }),
  draw(s, g) {
    const z = Math.floor(s.pos / 12), c = s.pos % 12, W = fenster(B(s), z, c), v = rechne[s.filter](W); W.forEach((x, i) => { const X = 24 + (i % 3) * 38, Y = 26 + Math.floor(i / 3) * 38; g.rect(X, Y, 36, 36, `fill:${hgrau(x)};stroke:${i === 4 ? COL.red : 'var(--line)'};stroke-width:${i === 4 ? 3 : 1}`); g.tx(X + 18, Y + 23, nz(x), 13, 'middle', x > 4.5 ? '#111' : '#fff', 700); }); const sum = W.reduce((a, b) => a + b, 0); const Z = s.filter === 'weich' ? [T(L3('Summe', '总和', 'sum')) + ` = ${sum}`, `${sum} : 9 =`] : s.filter === 'kante' ? [`9 · ${W[4]} − ${sum} = ${nz(9 * W[4] - sum)}`, T(L3('ohne Vorzeichen, : 3', '去掉符号，: 3', 'without sign, : 3'))] : [T(L3('sortiert:', '排序：', 'sorted:')), [...W].sort((a, b) => a - b).join(' ')]; if (s.hide) Z.fill(''); g.tx(240, 48, Z[0], 12, 'middle', 'var(--text)', 600); g.tx(240, 74, Z[1], 12, 'middle', 'var(--text)', 600); g.tx(240, 122, s.hide ? '?' : nz(v, 1), 28, 'middle', s.hide ? COL.red : COL.gold, 700);
  },
  build(s, k) {
    const z0 = Math.floor(s.pos / 12), c0 = s.pos % 12, d = 0.068, feld = (A, x0, bis) => { const n = 144, geo = new THREE.BoxGeometry(d * 0.94, 1, d * 0.94), m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.8 }), n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), F = new THREE.Color(); for (let i = 0; i < n; i++) { const v = i <= bis ? A[Math.floor(i / 12)][i % 12] : 0, h = i <= bis ? 0.02 + v * 0.022 : 0.006; M.compose(V(x0 + (i % 12 - 5.5) * d, 0.03 + h / 2, (Math.floor(i / 12) - 5.5) * d), q, V(1, h, 1)); m.setMatrixAt(i, M); m.setColorAt(i, F.setHex(i <= bis ? grau(v) : 0x5a7488)); } k.dyn.add(m); };
    k.box(0.88, 0.03, 0.9, 0x2f4a5e, -0.47, 0.015, 0); k.box(0.88, 0.03, 0.9, 0x2f4a5e, 0.47, 0.015, 0); feld(B(s), -0.47, 143); feld(E(s), 0.47, s.hide ? -1 : s.pos); k.label(V(-0.47, 0.0, 0.52), T(L3('vorher', '之前', 'before'))); k.label(V(0.47, 0.0, 0.52), T(L3('nachher', '之后', 'after'))); const X = -0.47 + (c0 - 5.5) * d, Y = (z0 - 5.5) * d, r = 1.5 * d, h = 0.25; [[-r, -r, r, -r], [r, -r, r, r], [r, r, -r, r], [-r, r, -r, -r]].forEach(([a, b, e, f]) => k.rod(V(X + a, h, Y + b), V(X + e, h, Y + f), 0.007, 0xd23b2a)); if (s.hide) k.label(V(0.47, 0.15, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.filter3d = makeSim({ modell });
