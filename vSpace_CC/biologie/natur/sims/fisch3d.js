/* Fish: gills and swim bladder – lesson J-B04, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'kiemen' | 'blase'
   kiemen: strom 'gegen' (blood against the water) | 'gleich' (both the same way), equal flows, N = 5 transfer units (model)
           against: uptake N/(1+N) = 83 % · same way: (1 − e^(−2N))/2 = 50 %                               seen 'k:<strom>'
   blase:  body without bladder 525 g, 500 ml; gas = volume of the gas at the surface 15…75 ml step 5; tiefe 0 | 10 | 20 m
           volume at depth = gas/(1 + tiefe/10); density = 525/(500 + V); floats at V = 25 ml               seen 'b:<gas>:<tiefe>'
   Registers window.Sims.fisch3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const N = 5; export const vol = s => s.gas / (1 + s.tiefe / 10), dichte = s => 525 / (500 + vol(s)), was = s => { const d = vol(s) - 25; return Math.abs(d) < 0.01 ? 0 : d > 0 ? 1 : -1; };
/* oxygen share along the way x 0…1 of the water: [water, blood] */
export const o2 = (strom, x) => (strom === 'gegen' ? [1 - N * x / (1 + N), N * (1 - x) / (1 + N)] : [(1 + Math.exp(-2 * N * x)) / 2, (1 - Math.exp(-2 * N * x)) / 2]);
const ki = s => s.teil === 'kiemen', LAGE = { '1': L3('steigt auf', '上浮', 'rises'), '0': L3('schwebt', '悬浮', 'floats'), '-1': L3('sinkt', '下沉', 'sinks') }; let uhr = 0; const zuf = i => { const x = Math.sin(i * 29.7 + 1.9) * 43758.5453; return x - Math.floor(x); };
function fisch(k, C, S, o) { // body along x, head at +x
  const P = (x, y, z) => V(C.x + x * S, C.y + y * S, C.z + z * S), pr = []; for (let i = 0; i <= 50; i++) { const u = i / 50; pr.push(new THREE.Vector2(Math.max(0.001, 0.2 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.78)), 0.8) * (u < 0.12 ? 0.75 + 2 * u : 1)) * S, (-0.55 + 1.05 * u) * S)); }
  const m = o.glas ? k.glass(0x8fb3bf, 0.34) : k.mat(0x7fa0ab, { roughness: 0.35 }), b = k.add(new THREE.LatheGeometry(pr, 44), m, C.x, C.y, C.z, !o.glas); b.rotation.z = -Math.PI / 2; b.scale.set(1.12, 1, 0.55); if (o.glas) b.renderOrder = 6;
  const fl = (pts, z = 0, c = 0x5f8794) => { const s = new THREE.Shape(); s.moveTo(pts[0][0] * S, pts[0][1] * S); pts.slice(1).forEach(p => s.lineTo(p[0] * S, p[1] * S)); s.closePath(); return k.add(new THREE.ExtrudeGeometry(s, { depth: 0.012 * S, bevelEnabled: false }), k.mat(c), C.x, C.y, C.z + z * S); };
  fl([[-0.5, 0], [-0.74, 0.2], [-0.68, 0], [-0.74, -0.2]]); fl([[0.08, 0.2], [-0.02, 0.33], [-0.24, 0.28], [-0.22, 0.17]]); fl([[-0.16, -0.17], [-0.22, -0.28], [-0.34, -0.24], [-0.3, -0.13]]); [-1, 1].forEach(q => { const e = P(0.39, 0.055, q * 0.072); k.ball(0.026 * S, k.mat(0xf2efe2), e.x, e.y, e.z); const f = P(0.396, 0.055, q * 0.09); k.ball(0.014 * S, k.mat(0x16191b), f.x, f.y, f.z); }); return { P, body: b };
}
const modell = {
  cam: [V(0.35, 0.95, 1.95), V(0, 0.52, 0)], schem: L3('Verlauf', '变化', 'Course'),
  init: { teil: 'kiemen', strom: 'gegen', gas: 25, tiefe: 0 },
  ctl: {
    strom: { t: 'seg', label: L3('Blut fließt', '血液流向', 'Blood flows'), opts: [['gegen', L3('dem Wasser entgegen', '与水相反', 'against the water')], ['gleich', L3('in dieselbe Richtung', '与水相同', 'the same way')]], vis: ki },
    gas: { t: 'sl', min: 15, max: 75, step: 5, fmt: v => v + ' ml', label: L3('Gasmenge (Volumen an der Oberfläche)', '气体量（在水面时的体积）', 'Amount of gas (volume at the surface)'), vis: s => !ki(s) },
    tiefe: { t: 'seg', label: L3('Tiefe', '深度', 'Depth'), opts: [[0, L3('Oberfläche', '水面', 'surface')], [10, '10 m'], [20, '20 m']], vis: s => !ki(s) }
  },
  see: s => (s.hide ? [] : [ki(s) ? 'k:' + s.strom : `b:${s.gas}:${s.tiefe}`]),
  ro: s => (ki(s) ? fill(L3('Das Blut nimmt {p} % des Sauerstoffs aus dem Wasser auf.', '血液从水中吸收了 {p} % 的氧气。', 'The blood takes up {p} % of the oxygen in the water.'), { p: sg(100 * (1 - o2(s.strom, 1)[0])) }) : fill(L3('Schwimmblase {v} ml, Dichte des Fisches {d} g/ml → der Fisch {l}', '鱼鳔 {v} ml，鱼的密度 {d} g/ml → 鱼{l}', 'swim bladder {v} ml, density of the fish {d} g/ml → the fish {l}'), { v: nz(vol(s), 1), d: sg(dichte(s), 3), l: T(LAGE[was(s)]) })),
  draw(s, g) {
    if (ki(s)) { const A = g.axes({ x0: 0, x1: 1, y0: 0, y1: 100, xs: [], ys: [0, 25, 50, 75, 100], xl: '', yl: '', t: 26, b: 152 }); g.tx(180, 14, T(L3('Sauerstoffgehalt in %', '含氧量（%）', 'oxygen content in %')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Weg des Wassers durch die Kieme →', '水流过鳃的路程 →', 'path of the water through the gill →')), 9, 'end'); if (s.hide) return; const fu = i => x => 100 * o2(s.strom, x)[i]; A.fn(fu(0), COL.blue, 2.3); A.fn(fu(1), COL.red, 2.3); A.txt(0.03, fu(0)(0.03), T(L3('Wasser', '水', 'water')), COL.blue, 9.5, 'start', 26, 2); const x = s.strom === 'gegen' ? 0.55 : 0.6; A.txt(x, fu(1)(x), T(L3('Blut', '血液', 'blood')), COL.red, 9.5, 'end', -4, 14); if (s.strom === 'gegen') A.dot(0, fu(1)(0), COL.red, 5); else A.dot(1, fu(1)(1), COL.red, 5); return; }
    g.tx(170, 16, T(L3('Volumen der Schwimmblase', '鱼鳔的体积', 'volume of the swim bladder')), 10, 'middle', 'var(--text)', 700); const X = v => 40 + v * 3.6; g.rect(X(0), 60, 75 * 3.6, 34, 'fill:var(--line);opacity:.5'); [0, 25, 50, 75].forEach(v => { g.line(X(v), 94, X(v), 99, 'stroke:var(--text);stroke-width:1'); g.tx(X(v), 110, v + ' ml', 9); }); g.line(X(25), 48, X(25), 100, `stroke:${COL.green};stroke-width:2`); g.tx(X(25), 42, T(L3('hier schwebt der Fisch', '在这里鱼悬浮', 'here the fish floats')), 9, 'middle', COL.green, 700); if (s.hide) return g.tx(170, 142, '?', 14, 'middle', 'var(--text)', 700);
    g.rect(X(0), 64, vol(s) * 3.6, 26, `fill:${COL.blue}`); g.tx(170, 144, sg(dichte(s), 3) + ' g/ml  ' + ({ '1': '<', '0': '=', '-1': '>' }[was(s)]) + '  ' + sg(1, 3) + ' g/ml', 12, 'middle', 'var(--text)', 700); g.tx(100, 162, T(L3('Fisch', '鱼', 'fish')), 9); g.tx(240, 162, T(L3('Wasser', '水', 'water')), 9);
  },
  build(s, k) {
    if (!ki(s)) { // aquarium
      k.box(1.7, 0.03, 0.75, 0xcdbb92, 0, 0.015, 0); const w = k.box(1.62, 1.0, 0.68, k.glass(0x6fb0cf, 0.2), 0, 0.53, 0); w.renderOrder = 8; for (let i = 0; i < 5; i++) { const x = -0.7 + i * 0.13 + zuf(i) * 0.05, z = -0.22 + zuf(i + 9) * 0.2; k.tube([V(x, 0.03, z), V(x + 0.03, 0.16, z), V(x - 0.02, 0.3 + zuf(i + 4) * 0.15, z)], 0.01, k.mat(0x3f7f4a)); }
      const vor = new Set(k.dyn.children), f = fisch(k, V(0, 0.52, 0), 0.85, { glas: true }), v = s.hide ? 25 : vol(s), r = Math.cbrt(v / 25) * 0.075, b = k.add(new THREE.SphereGeometry(1, 30, 20), k.mat(0xf4f1e6, { transparent: true, opacity: 0.92, roughness: 0.2 }), -0.03, 0.555, 0); b.scale.set(r * 2.3, r, r * 0.8); b.renderOrder = 4; k.tube([V(-0.4, 0.55, 0), V(-0.1, 0.63, 0), V(0.28, 0.59, 0)], 0.011, k.mat(0xe6dcc2)); k.label(V(-0.55, 1.0, 0.3), T(L3('weiß: Schwimmblase', '白色：鱼鳔', 'white: swim bladder'))); const G = new THREE.Group(); k.dyn.children.filter(o => !vor.has(o)).forEach(o => G.add(o)); k.dyn.add(G); return { G, fi: true, dir: s.hide ? 0 : was(s) }; }
    /* fish and an enlarged gill plate */
    k.box(1.75, 0.03, 0.7, 0x59636b, 0, 0.015, 0); k.rod(V(-0.42, 0.03, -0.12), V(-0.42, 0.72, -0.12), 0.012, k.mat(0x59636b)); const f = fisch(k, V(-0.42, 0.8, -0.12), 0.7, { glas: true }); for (let i = 0; i < 4; i++) { const x = 0.17 + i * 0.034, p = []; for (let j = 0; j <= 10; j++) { const a = -1.1 + 2.2 * j / 10; p.push(f.P(x - 0.035 * Math.cos(a), 0.1 * Math.sin(a), 0.06)); } k.tube(p, 0.009, k.mat(0xc4302b)); } k.label(f.P(0.24, 0.17, 0.08), T(L3('Kiemen', '鳃', 'gills')));
    k.rod(f.P(0.23, -0.1, 0.07), V(0.02, 0.6, 0.12), 0.003, k.mat(0x2b2f33)); k.rod(f.P(0.25, 0.09, 0.07), V(0.72, 0.6, 0.12), 0.003, k.mat(0x2b2f33));
    const X0 = -0.12, X1 = 0.72, n = 28; for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = X0 + (X1 - X0) * u, [w, b] = s.hide ? [0.5, 0.5] : o2(s.strom, u); k.box((X1 - X0) / n * 1.02, 0.12, 0.2, k.mat(new THREE.Color(0x5a2f6b).lerp(new THREE.Color(0xe8362c), b).getHex(), { emissive: new THREE.Color(0x5a2f6b).lerp(new THREE.Color(0xe8362c), b).getHex(), emissiveIntensity: 0.25 }), x, 0.22, 0.12); const wa = k.box((X1 - X0) / n * 1.02, 0.17, 0.2, k.mat(new THREE.Color(0xc3cdd2).lerp(new THREE.Color(0x2f8fe0), w).getHex(), { transparent: true, opacity: 0.6, depthWrite: false }), x, 0.38, 0.12); wa.renderOrder = 3; }
    k.box(X1 - X0, 0.012, 0.21, 0xe7bfa8, (X0 + X1) / 2, 0.288, 0.12); k.arrow(V(X0 - 0.17, 0.38, 0.12), V(X0 - 0.02, 0.38, 0.12), 0.012, k.mat(0x2f6fae)); if (!s.hide) { const g = s.strom === 'gegen'; k.arrow(V(g ? X1 + 0.17 : X0 - 0.17, 0.22, 0.12), V(g ? X1 + 0.02 : X0 - 0.02, 0.22, 0.12), 0.012, k.mat(0xb02a26)); }
    k.label(V(0.3, 0.47, 0.22), T(L3('Wasser', '水', 'water'))); k.label(V(0.3, 0.12, 0.24), T(L3('Blut', '血液', 'blood'))); return null;
  },
  frame(s, dt, r) { if (!r.fi) return; uhr += dt; const y = 0.52 + (r.dir ? r.dir * 0.23 * (1 - Math.exp(-(r.t0 = (r.t0 || 0) + dt) * 0.8)) : 0) + 0.012 * Math.sin(uhr * 1.4); r.G.position.y = y - 0.52; }
};
window.Sims = window.Sims || {};
window.Sims.fisch3d = makeSim({ modell });
