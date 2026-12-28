/* Game of Life – lesson IN-C06, built on mathe/idee/sims/kit3d.js (ES module).
   muster 'paar' dies | 'winkel' becomes a block | 'block' stays | 'blinker' turns every time | 'gleiter' same shape one cell on after four rounds
   g 0…12 rounds; turm: all rounds stacked, time goes upwards      seen '<muster>:<g>', with the tower also 'turm'
   Registers window.Sims.leben3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { generation } from '../../shared/algo.js';
const N = 11, A = 0.115, O = { gleiter: [-3, -3] }, zellen = (m, g) => generation(m, g).map(([x, y]) => [x + (O[m] || [0, 0])[0], y + (O[m] || [0, 0])[1]]), NM = [['paar', L3('Paar', '一对', 'pair')], ['winkel', L3('Winkel', '直角', 'corner')], ['block', L3('Block', '方块', 'block')], ['blinker', L3('Blinker', '闪烁器', 'blinker')], ['gleiter', L3('Gleiter', '滑翔机', 'glider')]];
const modell = {
  cam: [V(0.35, 1.35, 1.6), V(0, 0.22, 0)], schem: L3('Lebende Zellen', '活细胞数', 'Living cells'),
  init: { muster: 'paar', g: 0, turm: false },
  ctl: { muster: { t: 'seg', many: true, label: L3('Anfang', '开始图案', 'Beginning'), opts: NM, on: s => { s.g = 0; } }, g: { t: 'sl', min: 0, max: 12, step: 1, fmt: v => String(v), label: L3('Runde', '代数', 'Round') }, turm: { t: 'tog', label: L3('Runden stapeln', '把各代叠起来', 'Stack the rounds') } },
  see: s => (s.hide ? [] : [`${s.muster}:${s.g}`, ...(s.turm && s.g >= 8 ? ['turm:' + s.muster] : [])]),
  ro: s => { const n = zellen(s.muster, s.g).length; return fill(n ? L3('Runde {g}: {n} lebende Zellen', '第 {g} 代：{n} 个活细胞', 'round {g}: {n} living cells') : L3('Runde {g}: alles ausgestorben', '第 {g} 代：全部死亡', 'round {g}: everything has died out'), { g: s.g, n }); },
  draw(s, g) {
    const a = g.axes({ x0: 0, x1: 12.4, y0: 0, y1: 6, xs: [0, 2, 4, 6, 8, 10, 12], ys: [0, 1, 2, 3, 4, 5], xl: T(L3('Runde', '代', 'round')), l: 34, t: 14, b: 146 }); for (let i = 0; i <= (s.hide ? 0 : s.g); i++) { const n = zellen(s.muster, i).length; a.seg(i, 0, i, n, `stroke:${i === s.g ? COL.gold : COL.green};stroke-width:9`); if (!n) g.tx(a.X(i), a.Y(0) - 5, '0', 10, 'middle', COL.red, 700); }
  },
  build(s, k) {
    k.box(N * A + 0.08, 0.03, N * A + 0.08, 0x3a4650, 0, 0.015, 0); const z = [], fl = (m, L, f) => { if (!L.length) return; const im = new THREE.InstancedMesh(new THREE.BoxGeometry(A * 0.9, m, A * 0.9), k.mat(f), L.length), M = new THREE.Matrix4(); L.forEach(([x, y, h], i) => im.setMatrixAt(i, M.makeTranslation(x * A, h, y * A))); im.castShadow = im.receiveShadow = true; k.dyn.add(im); }; for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) z.push([x, y, 0.034]); fl(0.01, z, 0xdfe6e2); const g = s.hide ? 0 : s.g, da = L => L.filter(([x, y]) => Math.abs(x) <= 5 && Math.abs(y) <= 5);
    if (s.turm && !s.hide) { const h = 0.055; for (let i = 0; i <= g; i++) { const c = new THREE.Color().setHSL(0.36 + 0.24 * i / 12, 0.6, 0.45); fl(h * 0.9, da(zellen(s.muster, i)).map(([x, y]) => [x, y, 0.07 + i * h]), i === g ? 0xf2a92a : c.getHex()); } k.arrow(V(0.62, 0.05, -0.72), V(0.62, 0.05 + 0.055 * 12, -0.72), 0.008, 0x333333); k.label(V(0.62, 0.74, -0.72), T(L3('Zeit', '时间', 'time'))); return null; }
    fl(0.06, da(zellen(s.muster, g)).map(([x, y]) => [x, y, 0.07]), 0x2e9a5e); if (g) { const j = new Set(zellen(s.muster, g).map(String)); da(zellen(s.muster, g - 1)).filter(p => !j.has(String(p))).forEach(([x, y]) => k.box(A * 0.9, 0.004, A * 0.9, 0xb9a9a0, x * A, 0.042, y * A)); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.leben3d = makeSim({ modell });
