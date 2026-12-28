/* Permafrost – lesson D-C09, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'boden' (thawed layer through the year, warmer climate) | 'haus' (heated house on the ground or on piles)
   boden: zeit 0 April | 1 June | 2 July | 3 September | 4 December; warm 0|2|4 °C; deepest thaw 1.1 | 1.5 | 2.2 m (= ln(18/|T|) for a mean T of −6, −4, −2 °C)
          thaw = deepest · [0, 0.35, 0.7, 1, 0], rounded to 0.1 m      seen 'b:<zeit>:<warm>'
   haus:  bau 'b' on the ground | 'p' on piles; jahre 0…30 step 10; sinks 0, 20, 40, 60 cm, thawed bowl 0, 2, 3.5, 5 m; on piles 0      seen 'h:<bau>:<jahre>'
   Registers window.Sims.permafrost3d(init). */
import { THREE, T, L3, V, COL, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { block, wuerfel as W } from '../../shared/relief.js';
const w = x => s => s.teil === x, ZE = [L3('April', '四月', 'April'), L3('Juni', '六月', 'June'), L3('Juli', '七月', 'July'), L3('September', '九月', 'September'), L3('Dezember', '十二月', 'December')], AN = [0, 0.35, 0.7, 1, 0];
export const tiefst = q => ({ 0: 1.1, 2: 1.5, 4: 2.2 })[q], tau = (z, q) => Math.round(tiefst(q) * AN[z] * 10 + 1e-6) / 10;
export const sinkt = (b, j) => (b === 'p' ? 0 : 2 * j), schale = (b, j) => (b === 'p' ? 0 : { 0: 0, 10: 2, 20: 3.5, 30: 5 }[j]);
const modell = {
  cam: [V(0.45, 1.15, 2.4), V(0, 0.52, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'boden', zeit: 0, warm: 0, bau: 'b', jahre: 0 },
  ctl: {
    zeit: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => T(ZE[v]), label: L3('Jahreszeit', '时间', 'Time of year'), vis: w('boden') },
    warm: { t: 'seg', label: L3('Klima', '气候', 'Climate'), opts: [[0, L3('wie früher', '和从前一样', 'as before')], [2, L3('+2 °C', '+2 °C', '+2 °C')], [4, L3('+4 °C', '+4 °C', '+4 °C')]], vis: w('boden') },
    bau: { t: 'seg', label: L3('Das Haus steht', '房子建在', 'The house stands'), opts: [['b', L3('auf dem Boden', '地面上', 'on the ground')], ['p', L3('auf Pfählen', '桩子上', 'on piles')]], vis: w('haus') },
    jahre: { t: 'sl', min: 0, max: 30, step: 10, fmt: v => fill(L3('{v} Jahre', '{v} 年', '{v} years'), { v }), label: L3('Beheizt seit', '供暖已有', 'Heated for'), vis: w('haus') }
  },
  see: s => (s.hide ? [] : s.teil === 'boden' ? [`b:${s.zeit}:${s.warm}`] : [`h:${s.bau}:${s.jahre}`]),
  ro: s => { if (s.teil === 'boden') { const d = tau(s.zeit, s.warm); return d ? fill(L3('Aufgetaut bis {d} m Tiefe, darunter bleibt es gefroren.', '融化到 {d} m 深，下面仍然冻着。', 'Thawed down to {d} m, below that it stays frozen.'), { d: nz(d, 1) }) : T(L3('Alles ist hart gefroren, bis an die Oberfläche.', '一直到地表都冻得硬邦邦。', 'Everything is frozen hard, right up to the surface.')); }
    const c = sinkt(s.bau, s.jahre); return c ? fill(L3('Boden unter dem Haus {t} m tief aufgetaut, Haus {c} cm eingesunken', '房子下面融化了 {t} m，房子下沉 {c} cm', 'ground thawed {t} m deep under the house, house has sunk {c} cm'), { t: nz(schale(s.bau, s.jahre), 1), c }) : T(L3('Der Boden ist fest, das Haus steht gerade.', '地面坚固，房子是正的。', 'The ground is firm, the house stands straight.')); },
  draw(s, g) {
    if (s.teil === 'boden') { const A = g.axes({ x0: 0, x1: 4, y0: -2.5, y1: 0, xs: [], ys: [-2.5, -2, -1.5, -1, -0.5, 0], xl: '', l: 40, t: 34, b: 148 }); g.tx(180, 14, T(L3('Auftautiefe in m', '融化深度（m）', 'Depth of thaw in m')), 9.5, 'middle', 'var(--text)', 700); ZE.forEach((z, i) => g.tx(Math.min(308, Math.max(52, A.X(i))), 27, T(z), 8, 'middle', i === s.zeit ? COL.red : 'var(--muted)', 600)); if (s.hide) return; [0, 2, 4].forEach((q, i) => { const c = [COL.blue, COL.gold, COL.red][i], P = AN.map((_, z) => (s.seen.includes(`b:${z}:${q}`) ? [z, -tau(z, q)] : null)); P.forEach((p, j) => { if (!p) return; A.dot(p[0], p[1], c, 4); if (P[j + 1]) A.seg(p[0], p[1], P[j + 1][0], P[j + 1][1], `stroke:${c};stroke-width:2`); }); g.tx(90 + i * 90, 168, q ? `+${q} °C` : T(L3('wie früher', '和从前一样', 'as before')), 9, 'middle', c, 700); }); return; }
    const A = g.axes({ x0: 0, x1: 30, y0: 0, y1: 80, xs: [10, 20, 30], ys: [0, 20, 40, 60, 80], xl: '', l: 36, t: 28, b: 148 }); g.tx(180, 14, T(L3('Das Haus ist eingesunken um … cm', '房子下沉（cm）', 'The house has sunk by … cm')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Jahre', '年', 'years')), 9, 'end'); if (s.hide) return; s.seen.filter(x => x[0] === 'h').forEach(x => { const [, b, j] = x.split(':'); A.dot(+j, sinkt(b, +j), b === 'p' ? COL.green : COL.red, 4.5); });
  },
  build(s, k) {
    const Z = 0.4, G = 0.62, h = s.hide, eis = k.mat(0x9fc2dc, { roughness: 0.5 }), erde = k.mat(0x7a5a3c, { roughness: 0.95 });
    if (s.teil === 'boden') {
      const M = 0.16, d = (h ? 0 : tau(s.zeit, s.warm)) * M, winter = s.zeit === 4 || s.zeit === 0, y = G - d;
      k.box(1.6, y - 0.06, 2 * Z, eis, 0, 0.06 + (y - 0.06) / 2, 0); if (d) k.box(1.6, d, 2 * Z, erde, 0, y + d / 2, 0);
      const dk = winter ? 0.03 : 0.012; k.box(1.6, dk, 2 * Z, k.mat(winter ? 0xf5f8fb : 0x8fae58, { roughness: 0.95 }), 0, G + dk / 2, 0);
      [[-0.42, 0.075], [0.18, 0.06], [0.58, 0.07]].forEach(([x, b]) => { const sh = new THREE.Shape(); const yt = Math.min(y, G - 0.17) ; sh.moveTo(x - b, yt); sh.lineTo(x + b, yt); sh.lineTo(x, yt - 0.28); sh.closePath(); k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false }), k.mat(0xeaf5fc, { roughness: 0.25 }), 0, 0, Z); });
      if (!winter && !h) { [[-0.4, 0.1, 0.13], [0.2, -0.15, 0.17], [0.55, 0.2, 0.09]].forEach(([x, z, r]) => { const q = k.cyl(r * (1 + s.warm * 0.14), 0.004, 0x3f86c4, x, G + 0.014, z, 36); q.castShadow = false; }); }
      for (let i = 0; i < 26; i++) { const x = (W(i) - 0.5) * 1.5, z = (W(i + 40) - 0.5) * 0.72; if (Math.hypot(x + 0.4, z - 0.1) < 0.22 || Math.hypot(x - 0.2, z + 0.15) < 0.28 || Math.hypot(x - 0.55, z - 0.2) < 0.17) continue; const c = k.add(new THREE.ConeGeometry(0.014, 0.05, 6), k.mat(winter ? 0xb9c4c0 : 0x5f8a3e), x, G + 0.035, z); if (!winter && !h && s.warm === 4) c.rotation.z = (W(i + 7) - 0.5) * 1.6; }
      const x = -0.86; k.rod(V(x, G, Z), V(x, G - 0.4, Z), 0.004, 0x333333); [0, 1, 2].forEach(m => { k.box(0.03, 0.004, 0.004, 0x333333, x, G - m * M, Z); k.label(V(x - 0.04, G - m * M - 0.03, Z), m + ' m'); });
      if (d) k.label(V(0.42, G - d / 2 - 0.03, Z + 0.02), T(L3('aufgetaut', '已融化', 'thawed'))); k.label(V(-0.12, 0.2, Z + 0.02), T(L3('Permafrost: immer gefroren', '永久冻土：一直冻着', 'permafrost: always frozen'))); k.label(V(0.58, G - 0.33, Z + 0.02), T(L3('Eiskeil', '冰楔', 'ice wedge'))); return null;
    }
    const j = h ? 0 : s.jahre, b = s.bau, M = 0.075, c = sinkt(b, j) / 100 * 0.12, t = schale(b, j) * M, bowl = x => G - (t ? t * Math.max(0, 1 - (x / 0.42) ** 2) : 0);
    k.slab(bowl, () => 0.06, -0.8, 0.8, (x, y) => ({ x, y }), -Z, Z, eis, 120); if (t) k.slab(x => G + 0.0005 - (Math.abs(x) < 0.34 ? c : 0), x => bowl(x), -0.42, 0.42, (x, y) => ({ x, y }), -Z, Z, erde, 120);
    [[-0.61, 0.38], [0.61, 0.38]].forEach(([x, br]) => k.box(br, 0.012, 2 * Z, k.mat(0x8fae58, { roughness: 0.95 }), x, G + 0.006, 0)); if (!t) k.box(0.84, 0.012, 2 * Z, k.mat(0x8fae58, { roughness: 0.95 }), 0, G + 0.006, 0);
    const p = b === 'p' ? 0.1 : 0, H = new THREE.Group(), add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; H.add(o); return o; };
    add(new THREE.BoxGeometry(0.5, 0.26, 0.34), k.mat(0xe3c98f), 0, 0.13, 0); const sh = new THREE.Shape(); sh.moveTo(-0.29, 0); sh.lineTo(0.29, 0); sh.lineTo(0, 0.15); sh.closePath(); add(new THREE.ExtrudeGeometry(sh, { depth: 0.38, bevelEnabled: false }), k.mat(0xa8492c), 0, 0.26, -0.19);
    [-0.16, 0, 0.16].forEach((x, i) => add(new THREE.BoxGeometry(i === 1 ? 0.07 : 0.08, i === 1 ? 0.16 : 0.08, 0.006), k.mat(i === 1 ? 0x6b4a2c : 0xffd978, i === 1 ? {} : { emissive: 0xffb93c, emissiveIntensity: 0.5 }), x, i === 1 ? 0.08 : 0.15, 0.172));
    H.position.set(0, G + 0.012 + p - c, 0.08); H.rotation.z = -c * 1.7; k.dyn.add(H);
    if (p) { [-0.2, 0, 0.2].forEach(x => [-0.05, 0.21].forEach(z => k.cyl(0.013, p + 0.4, 0x7b5b3a, x, G + p - (p + 0.4) / 2 + 0.012, z))); k.arrow(V(-0.5, G + 0.06, 0.28), V(-0.3, G + 0.06, 0.28), 0.007, 0x2f78bd); k.arrow(V(0.3, G + 0.06, 0.28), V(0.5, G + 0.06, 0.28), 0.007, 0x2f78bd); k.label(V(-0.5, G + 0.07, 0.3), T(L3('kalte Luft', '冷空气', 'cold air'))); }
    else k.arrow(V(0, G - 0.01 - c, Z + 0.02), V(0, G - 0.13 - c, Z + 0.02), 0.008, 0xd4552f), k.label(V(0.09, G - 0.13 - c, Z + 0.02), T(L3('Wärme', '热量', 'heat')));
    k.label(V(-0.55, 0.22, Z + 0.02), T(L3('Permafrost', '永久冻土', 'permafrost'))); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.permafrost3d = makeSim({ modell });
