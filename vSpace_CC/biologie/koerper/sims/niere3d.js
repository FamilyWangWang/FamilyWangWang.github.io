/* The kidney – lesson Y-C04, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'filter' (one nephron, p 0…100 step 25 along the way) | 'bilanz' (water balance of a day)
   filter: 0 blood · 25 filter · 50 taking back · 75 collecting · 100 urine                       seen 'f:<p>'
   bilanz: trink 0.5…4 l step 0.5, schw extra sweat 0…2 l step 0.5; 180 l primary urine a day
           urine = max(0.5, trink − schw); balance = trink − schw − urine (negative: the body dries out)     seen 'b:<trink>:<schw>'
   Registers window.Sims.niere3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const urin = s => Math.max(0.5, s.trink - s.schw), fehlt = s => s.trink - s.schw - urin(s);
const fil = s => s.teil === 'filter', STU = [L3('im Blut', '在血液里', 'in the blood'), L3('durch den Filter', '通过滤器', 'through the filter'), L3('nach dem Zurückholen', '重吸收之后', 'after taking back'), L3('im Sammelrohr', '在集合管里', 'in the collecting tube'), L3('Urin', '尿液', 'urine')];
/* rows: name, colour, present at the five stations */
const STOFF = [[L3('Blutzellen', '血细胞', 'blood cells'), '#c4302b', [1, 0, 0, 0, 0]], [L3('Eiweiße', '蛋白质', 'proteins'), '#7a4fa3', [1, 0, 0, 0, 0]], [L3('Traubenzucker', '葡萄糖', 'glucose'), '#e0a92e', [1, 1, 0, 0, 0]], [L3('Wasser', '水', 'water'), '#2f7fd6', [1, 1, 0.4, 0.2, 0.2]], [L3('Harnstoff', '尿素', 'urea'), '#2e8a6e', [1, 1, 0.6, 0.6, 0.6]]];
let uhr = 0; const zuf = i => { const x = Math.sin(i * 63.3 + 2.7) * 43758.5453; return x - Math.floor(x); };
const WEG = new THREE.CatmullRomCurve3([[-0.42, 0.93], [-0.28, 0.93], [-0.2, 1.02], [-0.1, 0.9], [-0.03, 1.01], [0.04, 0.86], [0.05, 0.6], [0.05, 0.3], [0.1, 0.2], [0.15, 0.3], [0.16, 0.6], [0.18, 0.88], [0.27, 1.0], [0.36, 0.9], [0.46, 0.98], [0.56, 0.86], [0.57, 0.5], [0.57, 0.12]].map(p => V(p[0], p[1], 0)));
const modell = {
  cam: [V(0.15, 0.95, 2.15), V(0, 0.6, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'filter', p: 0, trink: 1.5, schw: 0 },
  ctl: {
    p: { t: 'sl', min: 0, max: 100, step: 25, fmt: v => T(STU[v / 25]), label: L3('Station', '位置', 'Station'), vis: fil },
    trink: { t: 'sl', min: 0.5, max: 4, step: 0.5, fmt: v => nz(v) + ' l', label: L3('Trinken am Tag', '每天喝水', 'Drinking per day'), vis: s => !fil(s) },
    schw: { t: 'sl', min: 0, max: 2, step: 0.5, fmt: v => nz(v) + ' l', label: L3('Schwitzen beim Sport', '运动出汗', 'Sweating during sport'), vis: s => !fil(s) }
  },
  see: s => (s.hide ? [] : [fil(s) ? 'f:' + s.p : `b:${s.trink}:${s.schw}`]),
  ro: s => (fil(s) ? T(STU[s.p / 25]) + ': ' + STOFF.filter(x => x[2][s.p / 25]).map(x => T(x[0])).join(', ') : fill(L3('180 l gefiltert − {z} l zurückgeholt = {u} l Urin', '过滤 180 l − 收回 {z} l = 尿液 {u} l', '180 l filtered − {z} l taken back = {u} l of urine'), { z: sg(180 - urin(s), 1), u: nz(urin(s)) }) + (fehlt(s) < 0 ? ' · ' + fill(L3('dem Körper fehlen {f} l', '身体缺水 {f} l', 'the body lacks {f} l'), { f: nz(-fehlt(s)) }) : '')),
  draw(s, g) {
    if (fil(s)) { const X = [132, 178, 224, 270, 316]; [L3('Blut', '血液', 'blood'), L3('Filter', '滤过', 'filter'), L3('zurück', '收回', 'back'), L3('Rohr', '集合管', 'tube'), L3('Urin', '尿', 'urine')].forEach((h, i) => { if (s.p / 25 === i) g.rect(X[i] - 21, 8, 42, 166, 'fill:var(--line);opacity:.5'); g.tx(X[i], 22, T(h), 9, 'middle', 'var(--text)', 700); });
      STOFF.forEach((z, r) => { const y = 48 + r * 28; g.dot(16, y - 3, z[1], 5); g.tx(28, y + 1, T(z[0]), 10, 'start', 'var(--text)', 600); X.forEach((x, i) => { const k = !s.hide && s.seen.includes('f:' + i * 25); if (!k) return g.tx(x, y + 1, '?', 10); const v = z[2][i]; if (v) g.dot(x, y - 3, z[1], 3 + 6 * v); else g.tx(x, y + 1, '–', 11); }); }); return; }
    g.tx(170, 16, T(L3('Wasser an einem Tag (Rest ausgeglichen)', '一天的水（其余部分已平衡）', 'water in one day (the rest is balanced)')), 9.5, 'middle', 'var(--text)', 700); const f = 170 / 4;
    [[L3('trinken', '喝水', 'drinking'), s.trink, COL.blue], [L3('Sport-Schweiß', '运动出汗', 'sweat'), s.schw, COL.gold], [L3('Urin', '尿液', 'urine'), urin(s), COL.green], [L3('fehlt', '缺少', 'missing'), -fehlt(s), COL.red]].forEach(([n, v, c], i) => { const y = 44 + i * 32, k = !s.hide || i < 2; g.tx(96, y + 4, T(n), 10, 'end', 'var(--text)', 700); if (!k) return g.tx(106, y + 4, '?', 11, 'start'); g.rect(102, y - 9, Math.max(1, v * f), 18, 'fill:' + c); g.tx(108 + v * f, y + 4, nz(v) + ' l', 10, 'start', 'var(--text)', 700); });
  },
  build(s, k) {
    k.box(1.6, 0.03, 0.55, 0x59636b, 0, 0.015, 0);
    if (!fil(s)) { // two kidneys, bladder, jug
      const no = k.mat(0x9a3b34, { roughness: 0.4 }); [-1, 1].forEach(q => { const pts = []; for (let i = 0; i <= 20; i++) { const a = -1.15 + 2.3 * i / 20; pts.push(V(q * (0.12 + 0.13 * Math.cos(a)) - 0.32, 0.86 + 0.14 * Math.sin(a), 0)); } const o = k.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.075, 20, false), no, 0, 0, 0); o.castShadow = true; [0, 20].forEach(i => k.ball(0.075, no, pts[i].x, pts[i].y, 0)); k.tube([V(q * 0.15 - 0.32, 0.86, 0), V(q * 0.1 - 0.32, 0.66, 0.02), V(q * 0.05 - 0.32, 0.4, 0)], 0.013, k.mat(0xd9b64a)); });
      k.tube([V(-0.34, 1.12, -0.03), V(-0.34, 0.6, -0.03)], 0.024, k.mat(0xc4302b)); k.tube([V(-0.29, 1.12, -0.03), V(-0.29, 0.6, -0.03)], 0.026, k.mat(0x2f5fc4)); const u = s.hide ? 0.8 : urin(s), r = 0.075 + 0.028 * u, bl = k.ball(r, k.mat(new THREE.Color(0xc98a1c).lerp(new THREE.Color(0xf6ec9f), Math.min(1, (u - 0.5) / 2.5)).getHex(), { roughness: 0.3 }), -0.32, 0.36 - r * 0.5, 0); bl.scale.y = 0.9;
      const gl = k.cyl(0.13, 0.62, k.glass(0xbcd6e2, 0.3), 0.42, 0.34, 0, 40); gl.renderOrder = 5; k.cyl(0.122, 0.14 * s.trink, k.mat(0x4f9fd8, { transparent: true, opacity: 0.75 }), 0.42, 0.035 + 0.07 * s.trink, 0, 40);
      k.label(V(-0.62, 1.06, 0), T(L3('Nieren', '肾脏', 'kidneys'))); k.label(V(-0.1, 0.24, 0.08), T(L3('Harnblase', '膀胱', 'bladder'))); k.label(V(0.42, 0.72, 0), T(L3('getrunken', '喝的水', 'drunk'))); return null; }
    /* nephron */
    k.tube(WEG.getPoints(150), 0.034, k.glass(0xe8c79a, 0.42)); const ka = k.add(new THREE.SphereGeometry(0.17, 36, 24), k.glass(0xe8c79a, 0.3), -0.5, 0.93, 0, false); ka.renderOrder = 4;
    const kn = []; for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 9, r = 0.105 * Math.sin(Math.PI * i / 90) + 0.012; kn.push(V(-0.5 + r * Math.cos(a), 0.93 + 0.1 * Math.cos(Math.PI * i / 90), r * Math.sin(a))); } k.tube([V(-0.78, 1.1, 0), V(-0.62, 1.08, 0), ...kn, V(-0.6, 0.76, 0), V(-0.35, 0.68, 0.02)], 0.014, k.mat(0xc4302b));
    k.tube(new THREE.CatmullRomCurve3([V(-0.35, 0.68, 0.02), V(-0.08, 0.72, 0.09), V(0.0, 0.5, 0.09), V(0.1, 0.12, 0.09), V(0.24, 0.45, 0.09), V(0.3, 0.75, 0.09), V(0.46, 0.7, 0.09), V(0.42, 0.4, 0.09), V(0.36, 0.1, 0.09)]).getPoints(120), 0.013, k.mat(0x2f5fc4));
    k.label(V(-0.52, 1.13, 0), T(L3('Filter', '滤过处', 'filter'))); k.label(V(0.33, 0.4, 0.1), T(L3('Blutgefäß', '血管', 'blood vessel'))); k.label(V(0.63, 0.24, 0.02), T(L3('Sammelrohr', '集合管', 'collecting tube')));
    if (s.hide) return null; const i0 = s.p / 25, O = V(0, 0, 0), D = [], zent = [V(-0.76, 1.1, 0), V(-0.4, 0.93, 0), WEG.getPointAt(0.55), WEG.getPointAt(0.86), WEG.getPointAt(0.99)][i0];
    STOFF.forEach((z, r) => { const n = Math.round([5, 6, 8, 14, 7][r] * z[2][i0]); for (let i = 0; i < n; i++) { const o = k.ball([0.024, 0.017, 0.013, 0.01, 0.013][r], k.mat(z[1]), 0, 0, 0); o.material.depthTest = false; o.renderOrder = 9; o.userData = { u: zuf(r * 31 + i), w: zuf(r * 17 + i + 90) * 6.28 }; D.push(o); } });
    return { D, i0, zent };
  },
  frame(s, dt, r) {
    if (!r.D) return; uhr += dt; const [a, b] = [[0, 0], [0, 0.16], [0.42, 0.62], [0.78, 0.93], [0.94, 1]][r.i0]; r.D.forEach(o => { const v = (o.userData.u + uhr * 0.09) % 1; const p = r.i0 ? WEG.getPointAt(Math.min(1, a + (b - a) * v)) : V(-0.86 + 0.24 * v, 1.11 - 0.03 * v, 0); o.position.set(p.x + 0.017 * Math.cos(o.userData.w), p.y + 0.017 * Math.sin(o.userData.w), 0.02); });
  }
};
window.Sims = window.Sims || {};
window.Sims.niere3d = makeSim({ modell });
