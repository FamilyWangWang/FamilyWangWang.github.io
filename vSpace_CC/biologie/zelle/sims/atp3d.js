/* ATP synthase – lesson L-D02, built on mathe/idee/sims/kit3d.js (ES module).
   c = number of c subunits in the rotor: 8 (cattle, human mitochondria) | 10 (yeast) | 14 (spinach chloroplast); one turn = c protons = 3 ATP
   teil 'zaehl': p protons 0…280 step 10 → ATP = 3 p / c (280 → 105, 84, 60)                        seen 'n:<c>' at p = 280
   teil 'kraft': pmf 0…200 mV step 20; energy of c/3 protons = c/3 · F · pmf against 44 kJ/mol for one ATP (model value for the matrix)
                 turns forwards from 171, 137, 98 mV; below that backwards (splits ATP)               seen 'k:<c>:<pmf>'
   frame: the rotor turns; ATP and protons follow its angle.
   Registers window.Sims.atp3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const CC_ = [8, 10, 14], WO = { 8: L3('Mensch, Rind', '人、牛', 'human, cattle'), 10: L3('Hefe', '酵母', 'yeast'), 14: L3('Spinat (Chloroplast)', '菠菜（叶绿体）', 'spinach (chloroplast)') }; export const GP = 44, energie = s => s.c / 3 * 96.485 * s.pmf / 1000, atp = s => Math.floor(3 * s.p / s.c + 1e-9); const za = s => s.teil === 'zaehl'; let win = 0;
const modell = {
  cam: [V(0.7, 0.95, 1.85), V(0.05, 0.56, 0)], schem: L3('Bilanz', '收支', 'Balance'),
  init: { teil: 'zaehl', c: 8, p: 0, pmf: 180 }, reset: () => { win = 0; },
  ctl: {
    c: { t: 'seg', many: true, label: L3('Untereinheiten im Rotor', '转子的亚基数', 'Subunits in the rotor'), opts: CC_.map(c => [c, L3(c + ' · ' + WO[c].de, c + ' · ' + WO[c].zh, c + ' · ' + WO[c].en)]) },
    p: { t: 'sl', min: 0, max: 280, step: 10, label: L3('Durchgeströmte Protonen', '流过的质子数', 'Protons that have passed'), vis: za },
    pmf: { t: 'sl', min: 0, max: 200, step: 20, fmt: v => v + ' mV', label: L3('Antrieb durch das Protonengefälle', '质子梯度的推动力', 'Drive from the proton gradient'), vis: s => !za(s) }
  },
  see: s => (s.hide ? [] : za(s) ? (s.p === 280 ? ['n:' + s.c] : []) : [`k:${s.c}:${s.pmf}`]),
  ro: s => (za(s) ? fill(L3('{p} Protonen · {u} Umdrehungen · {a} ATP', '{p} 个质子 · 转 {u} 圈 · {a} 个 ATP', '{p} protons · {u} turns · {a} ATP'), { p: s.p, u: nz(s.p / s.c, 1), a: atp(s) }) : energie(s) > GP ? T(L3('Der Rotor dreht sich vorwärts: ATP entsteht.', '转子正转：生成 ATP。', 'The rotor turns forwards: ATP is made.')) : T(L3('Der Rotor dreht sich rückwärts: ATP wird gespalten, Protonen werden zurückgepumpt.', '转子反转：ATP 被分解，质子被泵回去。', 'The rotor turns backwards: ATP is split, protons are pumped back.'))),
  draw(s, g) {
    if (za(s)) { g.tx(170, 16, T(L3('ATP aus 280 Protonen', '280 个质子生成的 ATP', 'ATP from 280 protons')), 10, 'middle', 'var(--text)', 700); CC_.forEach((c, i) => { const y = 34 + i * 46, k = !s.hide && s.seen.includes('n:' + c), v = k ? 840 / c : c === s.c && !s.hide ? atp(s) : 0; g.tx(14, y + 12, T(L3('Rotor mit {c}', '{c} 个亚基', 'rotor of {c}')).replace('{c}', c), 9.5, 'start', c === s.c ? 'var(--text)' : 'var(--muted)', 700); g.rect(90, y, 220, 18, 'fill:var(--line);opacity:.45'); g.rect(90, y, v * 2, 18, 'fill:' + COL.gold); g.tx(96 + v * 2, y + 13, k || (c === s.c && !s.hide) ? sg(v) : '?', 11, 'start', 'var(--text)', 700); }); return; }
    const e = energie(s), X = v => 20 + v * 3; g.tx(170, 18, T(L3('Energie für 1 mol ATP in kJ', '生成 1 mol ATP 的能量（kJ）', 'Energy for 1 mol of ATP in kJ')), 10, 'middle', 'var(--text)', 700); g.tx(20, 44, fill(L3('liefern {h} Protonen', '{h} 个质子提供', 'supplied by {h} protons'), { h: nz(s.c / 3, 1) }), 9.5, 'start', COL.red, 700); g.rect(20, 50, s.hide ? 0 : e * 3, 24, 'fill:' + COL.red); g.tx(s.hide ? 26 : X(e) + 6, 67, s.hide ? '?' : nz(e, 0), 12, 'start', 'var(--text)', 700); g.tx(20, 104, T(L3('braucht das ATP', '生成 ATP 需要', 'needed for the ATP')), 9.5, 'start', COL.gold, 700); g.rect(20, 110, GP * 3, 24, 'fill:' + COL.gold); g.tx(X(GP) + 6, 127, String(GP), 12, 'start', 'var(--text)', 700); g.line(X(GP), 46, X(GP), 138, 'stroke:var(--text);stroke-width:1.2;stroke-dasharray:4 3');
  },
  build(s, k) {
    const n = s.c, R = 0.0095 * n + 0.045, ym = 0.34, H = 0.15, lip = k.glass(0xd9b77a, 0.4); k.box(1.3, 0.03, 0.8, 0x59636b, 0, 0.015, 0); // membrane with a gap for the rotor
    const S = new THREE.Shape(); S.moveTo(-0.62, -0.36); S.lineTo(0.62, -0.36); S.lineTo(0.62, 0.36); S.lineTo(-0.62, 0.36); S.closePath(); const lo = new THREE.Path(); lo.absarc(0, 0, R + 0.035, 0, 6.2832, true); S.holes.push(lo); [ym - H / 2 - 0.012, ym + H / 2 - 0.012].forEach(y => { const o = k.add(new THREE.ExtrudeGeometry(S, { depth: 0.026, bevelEnabled: false, curveSegments: 40 }), k.mat(0xcfa35f), 0, y, 0); o.rotation.x = -Math.PI / 2; }); const mi = k.add(new THREE.ExtrudeGeometry(S, { depth: H, bevelEnabled: false, curveSegments: 40 }), lip, 0, ym - H / 2, 0, false); mi.rotation.x = -Math.PI / 2; mi.renderOrder = 3; [[-0.55, 0.28], [0.55, 0.28], [-0.55, -0.28], [0.55, -0.28]].forEach(p => k.rod(V(p[0], 0.03, p[1]), V(p[0], ym - H / 2, p[1]), 0.01, k.mat(0x59636b)));
    const rot = new THREE.Group(); k.dyn.add(rot); const add = (geo, c, x, y, z) => { const o = new THREE.Mesh(geo, k.mat(c)); o.position.set(x, y, z); o.castShadow = true; rot.add(o); return o; };
    for (let i = 0; i < n; i++) { const a = i / n * 6.2832; add(new THREE.CapsuleGeometry(0.0285, H + 0.02, 6, 16), i ? 0x3f7fb8 : 0xd2392b, R * Math.sin(a), ym, R * Math.cos(a)); } add(new THREE.CylinderGeometry(0.026, 0.034, 0.44, 20), 0x2f5f8a, 0, ym + 0.29, 0); add(new THREE.SphereGeometry(0.05, 20, 14), 0x2f5f8a, 0.03, ym + 0.13, 0);
    for (let i = 0; i < 6; i++) { const a = i * 1.0472 + 0.26, o = k.add(new THREE.SphereGeometry(0.105, 30, 22), k.glass(i % 2 ? 0x4f9a5f : 0xd9a22e, 0.62), 0.115 * Math.sin(a), 0.79, 0.115 * Math.cos(a), false); o.scale.y = 1.25; o.renderOrder = 5; }
    k.box(0.075, H + 0.05, 0.1, 0x8a5cb8, -(R + 0.065), ym, 0); k.tube([V(-(R + 0.085), ym + 0.1, 0), V(-(R + 0.13), 0.6, 0), V(-0.26, 0.85, 0), V(-0.1, 0.95, 0)], 0.014, k.mat(0x8a5cb8)); // stator
    const zuf = i => { const x = Math.sin(i * 37.7 + 1.3) * 9301.7; return x - Math.floor(x); }, pm = k.mat(0xd2392b), viel = za(s) || s.hide ? 26 : Math.round(4 + s.pmf / 7); for (let i = 0; i < viel; i++) k.ball(0.016, pm, (zuf(i) - 0.5) * 1.15, 0.06 + 0.17 * zuf(i + 50), (zuf(i + 90) - 0.5) * 0.66); [[0.3, 0.6, -0.22], [0.5, 0.7, 0.02], [-0.42, 0.66, 0.2], [0.22, 0.52, 0.27]].forEach(p => k.ball(0.016, pm, ...p));
    const pr = [0, 1, 2].map(() => k.ball(0.018, pm, 0, -5, 0)), at = s.hide ? [] : [0, 1, 2].map(() => k.ball(0.034, k.mat(0xe8c12e, { emissive: 0x6b5200 }), 0, -5, 0));
    if (za(s) && !s.hide) { const m = k.mat(0xe8c12e); for (let i = 0; i < atp(s); i++) { const l = Math.floor(i / 36), q = i % 36; k.ball(0.0155, m, 0.36 + (q % 6) * 0.035, 0.45 + l * 0.032, -0.08 + Math.floor(q / 6) * 0.035); } k.label(V(0.45, 0.56, 0.06), atp(s) + ' ATP'); } k.label(V(0.42, 0.2, 0.34), T(L3('viele Protonen H⁺', '质子 H⁺ 多', 'many protons H⁺'))); k.label(V(-0.36, 0.47, 0.3), T(L3('wenige H⁺', 'H⁺ 少', 'few H⁺')));
    return { rot, pr, at, R, ym };
  },
  frame(s, dt, r) {
    const D = Math.min(dt, 0.05); if (za(s)) { const z = 6.2832 * s.p / s.c; win += Math.sign(z - win) * Math.min(Math.abs(z - win), D * Math.max(3, Math.abs(z - win) * 3)); } else if (!s.hide) win += D * Math.max(-3, Math.min(3, (energie(s) - GP) * 0.16 + Math.sign(energie(s) - GP) * 0.35)); r.rot.rotation.y = win;
    const steht = s.hide || (za(s) && Math.abs(6.2832 * s.p / s.c - win) < 0.01), f = x => x - Math.floor(x), q = win * s.c / 6.2832; r.pr.forEach((o, i) => { const u = f(q / 3 + i / 3); o.visible = !steht; o.position.set(-(r.R + 0.02), r.ym - 0.2 + 0.4 * u, 0.02); }); r.at.forEach((o, i) => { const u = f(win / 6.2832 + i / 3), a = i * 2.0944 + 1.3; o.visible = !steht; o.position.set((0.16 + 0.24 * u) * Math.sin(a), 0.8 + 0.06 * u, (0.16 + 0.24 * u) * Math.cos(a)); });
  }
};
window.Sims = window.Sims || {};
window.Sims.atp3d = makeSim({ modell });
