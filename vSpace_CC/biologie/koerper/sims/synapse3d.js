/* Synapse between nerve and muscle – lesson Y-D02, built on mathe/idee/sims/kit3d.js (ES module).
   keys: stoff 'ohne' | 'curare' (7 of 8 receptors blocked) | 'botox' (no release) | 'hemmer' (acetylcholinesterase blocked) · zeit 0…20 ms step 0.5
   Model: the impulse arrives at 0 ms, release at 0.5 ms; voltage of the muscle membrane above rest: A·(1 − e^(−x/0.3))·e^(−x/τ), x = t − 0.5
          normal A = 85 mV, τ = 2 ms; curare A = 85/8 ; botox 0; inhibitor τ = 15 ms; the muscle fibre contracts above 20 mV
   seen 's:<stoff>' at zeit ≥ 15
   Registers window.Sims.synapse3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const SCHW = 20, ST = { ohne: [85, 2], curare: [85 / 8, 2], botox: [0, 2], hemmer: [85, 15] };
export const epp = (s, t) => { const [A, q] = ST[s], x = t - 0.5; return x <= 0 ? 0 : A * (1 - Math.exp(-x / 0.3)) * Math.exp(-x / q); }; export const gipfel = s => { let m = 0; for (let t = 0; t <= 20; t += 0.01) m = Math.max(m, epp(s, t)); return m; }; export const dauer = s => { let n = 0; for (let t = 0; t <= 60; t += 0.01) if (epp(s, t) > SCHW) n++; return n / 100; };
const N = { ohne: L3('kein Zusatz', '不加药物', 'nothing added'), curare: L3('Curare', '箭毒', 'curare'), botox: L3('Botulinumtoxin', '肉毒毒素', 'botulinum toxin'), hemmer: L3('Enzymhemmer', '酶抑制剂', 'enzyme inhibitor') };
const modell = {
  cam: [V(0.45, 0.8, 1.9), V(0, 0.52, 0)], schem: L3('Spannung am Muskel', '肌肉上的电压', 'Voltage at the muscle'),
  init: { stoff: 'ohne', zeit: 0 },
  ctl: { stoff: { t: 'seg', many: true, label: L3('Stoff im Spalt', '间隙中的物质', 'Substance in the gap'), opts: Object.keys(N).map(x => [x, N[x]]), on: s => { s.zeit = 0; } }, zeit: { t: 'sl', min: 0, max: 20, step: 0.5, fmt: v => nz(v, 1) + ' ms', label: L3('Zeit seit Ankunft des Impulses', '神经冲动到达后的时间', 'Time since the impulse arrived') } },
  see: s => (!s.hide && s.zeit >= 15 ? ['s:' + s.stoff] : []),
  ro: s => { const u = epp(s.stoff, s.zeit), x = s.zeit; return fill(L3('{t} ms: {u} mV über der Ruhespannung · {m}', '{t} ms：比静息电压高 {u} mV · {m}', '{t} ms: {u} mV above the resting voltage · {m}'), { t: nz(x, 1), u: sg(u), m: T(u > SCHW ? L3('Muskelfaser wird erregt', '肌纤维兴奋', 'muscle fibre is excited') : L3('Muskelfaser bleibt ruhig', '肌纤维保持安静', 'muscle fibre stays at rest')) }); },
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 20, y0: 0, y1: 80, xs: [0, 5, 10, 15, 20], ys: [0, 20, 40, 60, 80], xl: '', yl: '', t: 24, b: 152 }); g.tx(180, 14, T(L3('Spannung über dem Ruhewert in mV', '高出静息值的电压（mV）', 'Voltage above the resting value in mV')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 176, T(L3('Zeit in ms', '时间（ms）', 'time in ms')), 9, 'end'); A.seg(0, SCHW, 20, SCHW, `stroke:${COL.green};stroke-width:1.4;stroke-dasharray:5 3`); g.tx(322, A.Y(SCHW) - 4, T(L3('Schwelle des Muskels', '肌肉的阈值', 'threshold of the muscle')), 8.5, 'end', COL.green, 700); if (s.hide) return A.dot(0, 0, COL.gold, 5);
    const C = { ohne: COL.gold, curare: COL.green, botox: COL.grey, hemmer: COL.red }; Object.keys(N).forEach(x => { const da = s.seen.includes('s:' + x), e = da ? 20 : x === s.stoff ? s.zeit : 0; if (e) A.fn(t => epp(x, t), C[x], x === s.stoff ? 2.6 : 1.3, 0, e); if (da) { const i = Object.keys(N).indexOf(x); g.tx(322, 34 + i * 12, T(N[x]), 9, 'end', C[x], 700); } }); A.dot(s.zeit, epp(s.stoff, s.zeit), C[s.stoff], 5);
  },
  build(s, k) {
    const t = s.hide ? 0 : s.zeit, st = s.hide ? 'ohne' : s.stoff, u = epp(st, t), zieh = u > SCHW, zf = i => { const x = Math.sin(i * 63.1 + 4.7) * 6143.9; return x - Math.floor(x); }, ACH = k.mat(0xe0862a); k.box(1.5, 0.03, 0.62, 0x59636b, 0, 0.015, 0);
    /* nerve ending, cut open */
    const pr = [[0.0005, 0.0], [0.24, 0.0], [0.33, 0.03], [0.36, 0.1], [0.33, 0.2], [0.2, 0.29], [0.095, 0.35], [0.085, 0.52]].map(p => new THREE.Vector2(p[0], p[1])), hu = new THREE.MeshStandardMaterial({ color: 0x6f9fc4, side: THREE.DoubleSide, roughness: 0.6 }), sp = new THREE.SplineCurve(pr.slice(1)).getPoints(50), nv = k.add(new THREE.LatheGeometry([pr[0], ...sp], 60, Math.PI * 0.4, Math.PI * 1.2), hu, 0, 0.6, 0); nv.castShadow = false;
    const an = t < 0.5 && !s.hide; k.rod(V(0, 1.12, 0), V(0, 0.98, 0), 0.03, k.mat(an ? 0xe8c12e : 0x6f9fc4, an ? { emissive: 0xb88a00 } : {})); if (an) k.arrow(V(0.16, 1.1, 0.02), V(0.16, 0.93, 0.02), 0.01, k.mat(0xe8c12e));
    /* vesicles: 9, five of them empty into the gap */
    const los = st !== 'botox' && t >= 0.5, vm = k.glass(0xf0e2b8, 0.55); [[-0.22, 0.09], [-0.11, 0.075], [0, 0.07], [0.11, 0.075], [0.22, 0.09], [-0.15, 0.19], [0, 0.185], [0.15, 0.19], [0, 0.29]].forEach(([x, y], i) => { const r = i < 5; if (r && los) { const o = k.add(new THREE.TorusGeometry(0.03, 0.007, 8, 24), 0xd9c48a, x, 0.606, 0.06); o.rotation.x = Math.PI / 2; return; } const v = k.add(new THREE.SphereGeometry(0.044, 24, 16), vm, x, 0.6 + y, 0.06, false); v.renderOrder = 4; for (let j = 0; j < 6; j++) { const a = j * 1.05; k.ball(0.0105, ACH, x + 0.022 * Math.cos(a), 0.6 + y + 0.022 * Math.sin(a), 0.06 + 0.012 * (j % 2)); } });
    /* muscle membrane with 8 receptors */
    const ym = 0.36, L = zieh ? 0.6 : 0.7, H = zieh ? 0.29 : 0.24; const mu = k.add(new THREE.CylinderGeometry(H / 2, H / 2, L * 2, 48), k.mat(zieh ? 0xc23b34 : 0xb8645a), 0, ym - 0.03 - H / 2 + (zieh ? 0.0 : 0), 0); mu.rotation.z = Math.PI / 2; mu.scale.z = 1.7; for (let i = -6; i <= 6; i++) { const r = k.add(new THREE.TorusGeometry(H / 2, 0.004, 6, 40), 0x7a2f2a, i * L / 6.6, ym - 0.03 - H / 2, 0); r.rotation.y = Math.PI / 2; r.scale.x = 1.7; } k.box(0.78, 0.05, 0.2, 0xb8645a, 0, ym - 0.028, 0.03);
    const q = u / (epp(st, 0.5 + 0.55) || 1), da = !los ? 0 : st === 'hemmer' ? Math.exp(-(t - 0.5) / 15) : Math.exp(-(t - 0.5) / 2), bel = los ? Math.round(8 * Math.min(1, da * 1.15)) : 0, gr = k.mat(0x2e8a6e), RX = i => (i - 3.5) * 0.093; for (let i = 0; i < 8; i++) { const x = RX(i), blk = st === 'curare' && i !== 3; [-1, 1].forEach(z => k.cyl(0.013, 0.075, gr, x + z * 0.019, ym + 0.02, 0.07, 14)); if (blk) k.ball(0.021, k.mat(0x2b2622), x, ym + 0.066, 0.07); else if (i < bel || (st === 'curare' && bel > 2)) k.ball(0.0125, ACH, x, ym + 0.062, 0.07); }
    /* free messenger and enzyme in the gap */
    const frei = los ? Math.round(30 * (st === 'curare' ? da : da * 0.75)) : 0, tief = Math.min(1, (t - 0.5) / 0.5); for (let i = 0; i < frei; i++) k.ball(0.0105, ACH, (zf(i) - 0.5) * 0.66, 0.585 - (0.03 + 0.13 * zf(i + 40)) * Math.max(0.15, tief), 0.03 + 0.11 * zf(i + 80)); if (st === 'hemmer') { [-0.28, 0, 0.28].forEach(x => { k.ball(0.028, k.mat(0x7a4fa3), x, ym + 0.115, -0.02); k.ball(0.016, k.mat(0x2b2622), x, ym + 0.142, 0.0); }); } else [-0.28, 0, 0.28].forEach(x => k.ball(0.028, k.mat(0x7a4fa3), x, ym + 0.115, -0.02));
    [-0.5, 0.5].forEach(x => k.rod(V(x, 0.03, 0), V(x, ym - 0.03 - H / 2, 0), 0.012, k.mat(0x59636b))); k.label(V(-0.42, 0.86, 0), T(L3('Nervenende', '神经末梢', 'nerve ending'))); k.label(V(0.55, 0.52, 0), T(L3('Spalt', '间隙', 'gap'))); k.label(V(0, 0.05, 0.3), T(zieh ? L3('Muskel zieht sich zusammen', '肌肉收缩', 'muscle contracts') : L3('Muskelfaser', '肌纤维', 'muscle fibre'))); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.synapse3d = makeSim({ modell });
