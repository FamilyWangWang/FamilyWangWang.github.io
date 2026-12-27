/* Redox: oxidation numbers and permanganate titration – lessons Z-C09, Z-D11, built on mathe/idee/sims/kit3d.js (ES module).
   init.mode:
   'oxz'  Z-C09 keys mol 'h2o'|'co2'|'ch4'|'nh4'|'h2o2'|'so4'|'mno4', x −4…7 (guess for the asked atom), zu (give the electron pairs to the more electronegative atom);
          seen 'x:<mol>' (sum fits the charge) 'z:<mol>'
   'perm' Z-D11 20 mL Fe²⁺ solution titrated with KMnO₄ 0,020 mol/L: keys probe 'A' (0,100 mol/L) | 'B' (0,060 mol/L), V in tenths of a mL (0…300), strahl (+1 mL), tropf (+0,1 mL), neu;
          seen 'e:<probe>' (first lasting pink, at most 0,15 mL too much) 'p:<probe>' (pink at all)
   Registers window.Sims.oxzahl3d(init). */
import { THREE, T, L3, V, COL, sg, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';

/* ---------- oxidation numbers ---------- */
/* a = asked atom (n of them), lig = the others with their known number; val = outer electrons, zug = electrons after giving the pairs away; b = bonds [i, j, order], at = [symbol, x, y, z] */
const td = [[0.62, 0.62, 0.62], [-0.62, -0.62, 0.62], [-0.62, 0.62, -0.62], [0.62, -0.62, -0.62]];
export const MOL = {
  h2o: { f: 'H₂O', a: 'O', n: 1, lig: ['H', 2, 1], q: 0, val: 6, zug: 8, at: [['O', 0, 0.1, 0], ['H', 0.72, -0.42, 0], ['H', -0.72, -0.42, 0]], b: [[0, 1, 1], [0, 2, 1]] },
  co2: { f: 'CO₂', a: 'C', n: 1, lig: ['O', 2, -2], q: 0, val: 4, zug: 0, at: [['C', 0, 0, 0], ['O', 1.1, 0, 0], ['O', -1.1, 0, 0]], b: [[0, 1, 2], [0, 2, 2]] },
  ch4: { f: 'CH₄', a: 'C', n: 1, lig: ['H', 4, 1], q: 0, val: 4, zug: 8, at: [['C', 0, 0, 0], ...td.map(p => ['H', ...p.map(v => v * 0.9)])], b: [1, 2, 3, 4].map(i => [0, i, 1]) },
  nh4: { f: 'NH₄⁺', a: 'N', n: 1, lig: ['H', 4, 1], q: 1, val: 5, zug: 8, at: [['N', 0, 0, 0], ...td.map(p => ['H', ...p.map(v => v * 0.88)])], b: [1, 2, 3, 4].map(i => [0, i, 1]) },
  h2o2: { f: 'H₂O₂', a: 'O', n: 2, lig: ['H', 2, 1], q: 0, val: 6, zug: 7, at: [['O', -0.5, 0, 0], ['O', 0.5, 0, 0], ['H', -0.75, 0.75, 0.35], ['H', 0.75, 0.75, -0.35]], b: [[0, 1, 1], [0, 2, 1], [1, 3, 1]] },
  so4: { f: 'SO₄²⁻', a: 'S', n: 1, lig: ['O', 4, -2], q: -2, val: 6, zug: 0, at: [['S', 0, 0, 0], ...td.map(p => ['O', ...p])], b: [[0, 1, 2], [0, 2, 2], [0, 3, 1], [0, 4, 1]] },
  mno4: { f: 'MnO₄⁻', a: 'Mn', n: 1, lig: ['O', 4, -2], q: -1, val: 7, zug: 0, at: [['Mn', 0, 0, 0], ...td.map(p => ['O', ...p])], b: [[0, 1, 2], [0, 2, 2], [0, 3, 2], [0, 4, 1]] }
};
export const oxz = m => (m.q - m.lig[1] * m.lig[2]) / m.n;
export const vz = v => (v > 0 ? '+' + v : v < 0 ? '−' + -v : '0');
const EN = { H: 2.2, C: 2.5, S: 2.6, N: 3.0, O: 3.4, Mn: 1.6 }, FARB = { H: 0xf1f1ee, C: 0x3a3f44, S: 0xe0b52e, N: 0x3a63b8, O: 0xc8372d, Mn: 0x8a5bb0 }, RAD = { H: 0.05, C: 0.075, S: 0.09, N: 0.072, O: 0.07, Mn: 0.1 };
const modeOxz = {
  cam: [V(0.3, 0.7, 1.35), V(0, 0.36, 0)], schem: L3('Summe der Oxidationszahlen und Ladung', '氧化数之和与电荷', 'Sum of the oxidation numbers and charge'),
  init: { mol: 'h2o', x: 0, zu: false },
  ctl: {
    mol: { t: 'seg', label: L3('Teilchen', '粒子', 'Particle'), opts: Object.keys(MOL).map(k => [k, MOL[k].f]), on: s => { s.x = 0; } },
    x: { t: 'sl', min: -4, max: 7, step: 1, fmt: v => vz(v), label: L3('Gesuchte Oxidationszahl', '所求的氧化数', 'Oxidation number asked for') },
    zu: { t: 'tog', label: L3('Elektronenpaare dem stärkeren Partner geben', '把电子对归给吸引力更强的一方', 'Give the electron pairs to the stronger partner') }
  },
  see(s) { const m = MOL[s.mol]; return [...(s.x === oxz(m) ? ['x:' + s.mol] : []), ...(s.zu ? ['z:' + s.mol] : [])]; },
  ro(s) {
    const m = MOL[s.mol], sum = m.n * s.x + m.lig[1] * m.lig[2], ok = sum === m.q, p = (n, v) => (n > 1 ? n + ' · ' : '') + '(' + vz(v) + ')';
    return m.f + ':  ' + p(m.n, s.x) + ' + ' + p(m.lig[1], m.lig[2]) + ' = ' + vz(sum) + '  ' + (ok ? '✓' : '✗') + fill(L3(' · Ladung: {q}', ' · 电荷：{q}', ' · charge: {q}'), { q: vz(m.q) }) + (s.zu ? fill(L3(' · {a}: {v} Außenelektronen, zugeteilt {z}', ' · {a}：{v} 个外层电子，分到 {z} 个', ' · {a}: {v} outer electrons, given {z}'), { a: m.a, v: m.val, z: m.zug }) : '');
  },
  draw(s, g) {
    const m = MOL[s.mol], A = g.axes({ x0: -9, x1: 9, y0: 0, y1: 4, xs: [-8, -6, -4, -2, 0, 2, 4, 6, 8], ys: [] });
    const arr = (a, c, y, col, txt) => { if (!c) return; const e = A.X(a + c), b = e - Math.sign(c) * 9; g.line(A.X(a), A.Y(y), b, A.Y(y), `stroke:${col};stroke-width:5`); g.poly([[b, A.Y(y) - 7], [b, A.Y(y) + 7], [e, A.Y(y)]], 'fill:' + col); g.tx((A.X(a) + e) / 2, A.Y(y) - 10, txt, 9, 'middle', col, 700); };
    A.seg(m.q, 0, m.q, 3.7, 'stroke:#2e8a6e;stroke-width:1.6;stroke-dasharray:4 3'); g.tx(A.X(m.q) + 5, 12, T(L3('Ladung ', '电荷 ', 'charge ')) + vz(m.q), 9, 'start', COL.green, 700);
    if (s.hide) return; const l = m.lig[1] * m.lig[2]; arr(0, l, 2.4, COL.blue, m.lig[1] + ' · ' + m.lig[0]); arr(l, m.n * s.x, 1, COL.red, (m.n > 1 ? m.n + ' · ' : '') + m.a); A.dot(l + m.n * s.x, 0.1, l + m.n * s.x === m.q ? COL.green : COL.red, 5);
  },
  build(s, k) {
    const m = MOL[s.mol], sc = 0.27, C = V(0, 0.4, 0), P = m.at.map(([, x, y, z]) => V(C.x + x * sc, C.y + y * sc, C.z + z * sc)); k.cyl(0.16, 0.02, 0x59636b, 0, 0.01, 0, 40); k.cyl(0.008, C.y - 0.06, k.glass(0xc9d3d8, 0.6), 0, (C.y - 0.06) / 2, 0);
    m.at.forEach(([e], i) => { k.ball(RAD[e], k.mat(FARB[e], { roughness: 0.4 }), P[i].x, P[i].y, P[i].z); if (!s.hide || e !== m.a) k.label(V(P[i].x, P[i].y + RAD[e] + 0.005, P[i].z), e + (s.hide ? '' : ' ' + (e === m.a ? vz(s.x) : vz(m.lig[2])))); });
    m.b.forEach(([i, j, o]) => {
      const a = P[i], b = P[j], d = b.clone().sub(a), ei = m.at[i][0], ej = m.at[j][0], n = V(-d.y, d.x, 0); if (n.length() < 1e-6) n.set(0, 1, 0); n.normalize(); for (let q = 0; q < o; q++) {
        const off = n.clone().multiplyScalar(o === 1 ? 0 : (q - 0.5) * 0.055); k.rod(a.clone().add(off), b.clone().add(off), 0.009, k.mat(0x8d979e)); const f = !s.zu || ei === ej ? 0.5 : EN[ei] > EN[ej] ? (RAD[ei] + 0.018) / d.length() : 1 - (RAD[ej] + 0.018) / d.length();
        [-1, 1].forEach(w => { const p = a.clone().addScaledVector(d, f).add(off).addScaledVector(n, w * 0.0135); if (s.zu && ei === ej) p.addScaledVector(d, w * 0.18); k.ball(0.0115, new THREE.MeshStandardMaterial({ color: 0xf2c81e, emissive: 0x7a5c00, emissiveIntensity: 0.5 }), p.x, p.y, p.z + 0.012); });
      }
    });
  }
};

/* ---------- permanganate titration ---------- */
export const CM = 0.02, V0 = 20, CFE = { A: 0.1, B: 0.06 }, VE = p => CFE[p] * V0 / 5 / CM;
export const perm = s => { const v = s.V / 10, nFe = CFE[s.probe] * V0, nMn = CM * v; return { v, fe: Math.max(0, nFe - 5 * nMn), mn: Math.max(0, nMn - nFe / 5), rosa: s.V > Math.round(VE(s.probe) * 10) }; };
const modePerm = {
  cam: [V(0.35, 0.95, 1.9), V(0, 0.52, 0)], schem: L3('Stoffmengen im Kolben in mmol', '锥形瓶中的物质的量（mmol）', 'Amounts in the flask in mmol'),
  init: { probe: 'A', V: 0 },
  ctl: {
    probe: { t: 'seg', label: L3('Probe (20,0 mL Eisen(II)-Lösung)', '样品（20.0 mL 亚铁溶液）', 'Sample (20.0 mL of iron(II) solution)'), opts: [['A', 'A'], ['B', 'B']], on: s => { s.V = 0; } },
    strahl: { t: 'btn', label: L3('1 mL zugeben', '加 1 mL', 'Add 1 mL') }, tropf: { t: 'btn', label: L3('0,1 mL zutropfen', '滴加 0.1 mL', 'Add 0.1 mL in drops') }, neu: { t: 'btn', label: L3('Neu beginnen', '重新开始', 'Start again') }
  },
  act: { strahl(s) { s.V = Math.min(300, s.V + 10); }, tropf(s) { s.V = Math.min(300, s.V + 1); }, neu(s) { s.V = 0; } },
  see(s) { const p = perm(s), d = s.V - Math.round(VE(s.probe) * 10); return p.rosa ? ['p:' + s.probe, ...(d <= 1 ? ['e:' + s.probe] : [])] : []; },
  ro(s) { const p = perm(s); return fill(L3('Zugegeben: {v} mL KMnO₄-Lösung (0,020 mol/L) · ', '已加入：{v} mL KMnO₄ 溶液（0.020 mol/L） · ', 'added: {v} mL of KMnO₄ solution (0.020 mol/L) · '), { v: sg(p.v, 1) }) + T(p.rosa ? L3('Die Lösung bleibt rosa bis violett.', '溶液保持粉红色到紫色。', 'The solution stays pink to violet.') : L3('Die Lösung entfärbt sich immer wieder.', '溶液每次都褪色。', 'The solution loses its colour again and again.')); },
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 30, y0: 0, y1: 2.2, xs: [0, 5, 10, 15, 20, 25, 30], ys: [0, 0.5, 1, 1.5, 2], xl: 'mL', yl: 'mmol' }); if (s.hide) return; const p = perm(s), n0 = CFE[s.probe] * V0, f = x => Math.max(0, n0 - 5 * CM * x), h = x => Math.max(0, CM * x - n0 / 5);
    A.fn(f, COL.green, 2.4, 0, Math.max(0.01, p.v)); A.fn(h, '#9b3fb5', 2.4, 0, Math.max(0.01, p.v)); A.dot(p.v, p.fe, COL.green, 4.5); A.dot(p.v, p.mn, '#9b3fb5', 4.5); g.tx(A.X(4), A.Y(f(4)) - 9, 'Fe²⁺', 10, 'start', COL.green, 700); if (p.rosa) g.tx(A.X(p.v), A.Y(p.mn) - 9, 'MnO₄⁻', 10, 'middle', '#9b3fb5', 700);
  },
  build(s, k) {
    const p = perm(s), vio = () => k.glass(0x6a1b8a, 0.85); k.box(0.5, 0.03, 0.34, 0x59636b, 0, 0.015, 0); k.cyl(0.012, 1.15, 0xaab4ba, -0.2, 0.6, -0.1); k.rod(V(-0.2, 0.8, -0.1), V(0.02, 0.8, 0), 0.009, k.mat(0xaab4ba));
    const yb = 0.5, yt = 1.1, fv = 1 - p.v / 50; k.add(new THREE.CylinderGeometry(0.026, 0.026, yt - yb, 24, 1, true), k.glass(0xdcecf2, 0.35), 0.02, (yt + yb) / 2, 0); k.cyl(0.022, (yt - yb - 0.03) * fv, vio(), 0.02, yb + (yt - yb - 0.03) * fv / 2, 0); k.cyl(0.007, 0.07, k.glass(0xdcecf2, 0.7), 0.02, 0.465, 0); k.rod(V(-0.03, 0.49, 0), V(0.07, 0.49, 0), 0.008, k.mat(0x2f6fae)); for (let i = 0; i <= 10; i++) k.box(0.018, 0.0025, 0.003, 0x26323a, 0.02, yb + (yt - yb - 0.03) * (1 - i / 10), 0.027);
    k.label(V(0.02, 1.1, 0), 'KMnO₄');
    const pr = [[0, 0.0], [0.15, 0.0], [0.155, 0.02], [0.05, 0.24], [0.042, 0.34], [0.05, 0.345]].map(([r, y]) => new THREE.Vector2(r, y)); k.add(new THREE.LatheGeometry(pr, 48), k.glass(0xdcecf2, 0.32), 0.02, 0.035, 0);
    const h = 0.075 + 0.05 * p.v / 30, rt = 0.152 - 0.105 * (h - 0.02) / 0.22, t = Math.min(1, p.mn / 0.12), col = p.rosa ? new THREE.Color(0xf2a8d0).lerp(new THREE.Color(0x7a1f9a), t) : new THREE.Color(0xdfeee0); const l = k.add(new THREE.CylinderGeometry(rt - 0.004, 0.148, h, 48), new THREE.MeshStandardMaterial({ color: s.hide ? 0xdfeee0 : col, transparent: true, opacity: p.rosa && !s.hide ? 0.8 : 0.55, roughness: 0.2 }), 0.02, 0.042 + h / 2, 0); l.castShadow = false;
    if (s.V && !s.hide) k.ball(0.008, vio(), 0.02, 0.41, 0); k.label(V(0.2, 0.06, 0.08), T(L3('Probe ', '样品 ', 'sample ')) + s.probe);
  }
};

window.Sims = window.Sims || {};
window.Sims.oxzahl3d = makeSim({ oxz: modeOxz, perm: modePerm });
