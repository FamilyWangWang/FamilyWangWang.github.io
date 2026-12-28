/* Gene switch: the lac operon – lesson L-D08, built on mathe/idee/sims/kit3d.js and bio.js (ES module).
   lak, glu = milk sugar / glucose in the food; m = 'ok' | 'r' (repressor broken) | 'o' (operator broken); kop = a second DNA piece with a healthy repressor gene
   repressor sits on the DNA ⇔ (m ≠ 'r' or kop) and no milk sugar and m ≠ 'o'; enzymes: blocked 0, free with glucose 5, free without glucose 100     seen '<m><kop>:<lak><glu>'
   Registers window.Sims.lac3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { helix, eiweiss, zucker, zuf } from './bio.js';
export const hatRep = s => s.m !== 'r' || s.kop, sitzt = s => hatRep(s) && !s.lak && s.m !== 'o', menge = s => (sitzt(s) ? 0 : s.glu ? 5 : 100); const key = s => s.m + (s.kop ? 1 : 0), Y = 0.3;
const FE = [[0, 0], [0, 1], [1, 1], [1, 0]];
const modell = {
  cam: [V(0.1, 0.9, 1.8), V(0, 0.4, 0)], schem: L3('Ergebnis', '结果', 'Result'),
  init: { lak: false, glu: true, m: 'ok', kop: false },
  ctl: {
    lak: { t: 'tog', label: L3('Milchzucker in der Nahrung', '培养液中有乳糖', 'Milk sugar in the food') }, glu: { t: 'tog', label: L3('Traubenzucker in der Nahrung', '培养液中有葡萄糖', 'Glucose in the food') },
    m: { t: 'seg', many: true, label: L3('Bakterium', '细菌', 'Bacterium'), opts: [['ok', L3('gesund', '正常', 'healthy')], ['r', L3('Repressor-Gen kaputt', '阻遏蛋白基因损坏', 'repressor gene broken')], ['o', L3('Operator kaputt', '操纵序列损坏', 'operator broken')]] },
    kop: { t: 'tog', label: L3('Zusätzliches gesundes Repressor-Gen', '额外加入正常的阻遏蛋白基因', 'Extra healthy repressor gene') }
  },
  see: s => (s.hide ? [] : [`${key(s)}:${s.lak ? 1 : 0}${s.glu ? 1 : 0}`]),
  ro: s => T(sitzt(s) ? L3('Der Repressor sitzt auf der DNA: kein Enzym.', '阻遏蛋白坐在 DNA 上：不产生酶。', 'The repressor sits on the DNA: no enzyme.') : s.glu ? L3('Der Weg ist frei, aber das Ablesen startet selten: wenig Enzym (5).', '道路畅通，但很少开始转录：酶很少（5）。', 'The way is clear, but reading rarely starts: little enzyme (5).') : L3('Der Weg ist frei, und CAP hilft beim Start: viel Enzym (100).', '道路畅通，CAP 又帮助启动：酶很多（100）。', 'The way is clear and CAP helps with the start: much enzyme (100).')),
  draw(s, g) {
    g.tx(170, 13, T(L3('Enzyme zum Spalten von Milchzucker', '分解乳糖的酶', 'Enzymes that split milk sugar')), 9.5, 'middle', 'var(--text)', 700); g.tx(12, 30, T(L3('Milchzucker', '乳糖', 'milk sugar')), 8.6, 'start'); g.tx(74, 30, T(L3('Traubenz.', '葡萄糖', 'glucose')), 8.6, 'start'); FE.forEach(([l, u], i) => { const y = 38 + i * 32, da = (s.lak ? 1 : 0) === l && (s.glu ? 1 : 0) === u, on = (da && !s.hide) || s.seen.includes(`${key(s)}:${l}${u}`), v = menge({ ...s, lak: !!l, glu: !!u }); if (da) g.rect(4, y - 2, 332, 28, 'fill:var(--line);opacity:.45'); g.tx(34, y + 16, l ? '✓' : '–', 12, 'middle', l ? COL.green : 'var(--muted)', 700); g.tx(94, y + 16, u ? '✓' : '–', 12, 'middle', u ? COL.green : 'var(--muted)', 700); if (on) { g.rect(124, y + 3, v * 1.75, 18, 'fill:' + COL.blue); g.tx(130 + v * 1.75, y + 17, v, 11, 'start', 'var(--text)', 700); } else g.tx(130, y + 17, '?', 11, 'start'); }); g.tx(170, 176, T(s.m === 'ok' ? L3('gesundes Bakterium', '正常细菌', 'healthy bacterium') : s.m === 'r' ? L3('Repressor-Gen kaputt', '阻遏蛋白基因损坏', 'repressor gene broken') : L3('Operator kaputt', '操纵序列损坏', 'operator broken')) + (s.kop ? ' + ' + T(L3('gesunde Kopie', '正常拷贝', 'healthy copy')) : ''), 9.5, 'middle', 'var(--text)', 700);
  },
  build(s, k) {
    const h = s.hide, zu = !h && sitzt(s), M = h ? 0 : menge(s), TE = [[-0.95, -0.6, 0x9aa3ab], [-0.6, -0.44, 0xb5703a], [-0.44, -0.2, 0x2e9a4e], [-0.2, -0.02, s.m === 'o' ? 0x3a3f45 : 0xd2392b], [-0.02, 0.44, 0x2f6fae], [0.44, 0.7, 0x5a93cf], [0.7, 0.95, 0x8fb8e0]], fa = x => TE.find(t => x <= t[1]) || TE[6]; k.box(2.0, 0.02, 0.8, 0x56616a, 0, 0.01, 0);
    TE.forEach(([a, b, c]) => helix(k, { x0: a, x1: b, y: Y, r: 0.05, ca: c, cb: c, wdh: 0.3, paar: () => [c, c], dick: 0.013 })); [[-0.32, L3('Startstelle', '启动子', 'promoter')], [-0.11, L3('Operator', '操纵序列', 'operator')], [0.42, L3('Gene für die Enzyme', '酶的基因', 'genes for the enzymes')]].forEach(([x, t]) => k.label(V(x, Y - 0.17, 0.08), T(t))); if (s.m === 'o') { k.rod(V(-0.17, Y - 0.07, 0.07), V(-0.05, Y + 0.07, 0.07), 0.009, k.mat(0xff5a3a)); k.rod(V(-0.17, Y + 0.07, 0.07), V(-0.05, Y - 0.07, 0.07), 0.009, k.mat(0xff5a3a)); }
    const rep = (x, y, z, kipp, kaputt) => { const c = kaputt ? k.glass(0x7a4fa3, 0.35) : k.mat(0x7a4fa3, { roughness: 0.65 }); [-0.045, 0.045].forEach((d, i) => { const o = eiweiss(k, { x: x + d, y, z, r: 0.05, h: 0.17, m: c, n: 16 }); o.rotation.z = (i ? -1 : 1) * (kipp ? 0.75 : 0.15); }); };
    if (h || (!hatRep(s))) { rep(-0.55, 0.72, -0.12, false, !hatRep(s)); k.label(V(-0.55, 0.84, -0.12), hatRep(s) ? 'Repressor' : T(L3('Repressor: kaputt', '阻遏蛋白：损坏', 'repressor: broken'))); } else if (zu) { rep(-0.11, Y + 0.08, 0, false); k.label(V(-0.11, Y + 0.2, 0), T(L3('Repressor', '阻遏蛋白', 'repressor'))); } else if (s.lak) { rep(-0.5, 0.72, 0.05, true); zucker(k, -0.5, 0.75, 0.13, 0xf2f2f2, true, 1.1); k.label(V(-0.5, 0.85, 0.05), T(L3('Repressor mit Zucker: passt nicht mehr', '结合了糖的阻遏蛋白：不再合适', 'repressor with sugar: no longer fits'))); } else { rep(-0.5, 0.7, 0.05, false); k.label(V(-0.5, 0.83, 0.05), T(L3('Repressor findet keinen Halt', '阻遏蛋白没有落脚点', 'repressor finds no hold'))); }
    if (s.kop) { [0, 1].forEach(i => { const o = k.add(new THREE.TorusGeometry(0.11, 0.011, 10, 60), i ? 0x9aa3ab : 0x7a4fa3, 0.72, 0.8, -0.2 + i * 0.03); }); k.label(V(0.72, 0.93, -0.2), T(L3('zusätzliche DNA', '额外的 DNA', 'extra DNA'))); }
    const nl = s.lak ? 9 : 0, ng = s.glu ? 11 : 0; for (let i = 0; i < nl; i++) zucker(k, -0.9 + 1.8 * zuf(i + 11), 0.1 + 0.05 * zuf(i + 2), 0.2 + 0.18 * zuf(i + 5), 0xf2f2f2, true, 0.8); for (let i = 0; i < ng; i++) zucker(k, -0.88 + 1.76 * zuf(i + 31), 0.08 + 0.05 * zuf(i + 22), 0.18 + 0.2 * zuf(i + 45), 0xf0a030, false, 0.95);
    if (!s.glu && !h) { eiweiss(k, { x: -0.5, y: Y + 0.03, z: 0, r: 0.065, h: 0.17, c: 0xe07b2a, n: 18 }); k.label(V(-0.56, Y - 0.17, 0.08), 'CAP'); }
    const pol = eiweiss(k, { x: -0.32, y: Y + 0.05, z: 0, r: 0.095, h: 0.24, m: k.mat(0xc9a13a, { transparent: true, opacity: 0.88, roughness: 0.6 }), n: 26 }); pol.rotation.z = 1.57; if (zu || h) k.label(V(-0.32, Y + 0.17, 0), T(L3('Polymerase', '聚合酶', 'polymerase')));
    let rna = null; if (M) { const P = []; for (let i = 0; i <= 30; i++) P.push(V(0.05 + i * 0.012, Y + 0.12 + i * 0.006 + 0.012 * Math.sin(i * 1.1), 0.05 + 0.012 * Math.cos(i * 1.1))); if (M === 100) { rna = k.tube(P, 0.007, k.mat(0xc44832)); k.label(V(0.42, Y + 0.32, 0.05), 'mRNA'); } }
    for (let i = 0, n = M === 100 ? 14 : M ? 1 : 0; i < n; i++) eiweiss(k, { x: 0.12 + (i % 7) * 0.125, y: 0.66 + 0.1 * Math.floor(i / 7), z: -0.05 - 0.05 * (i % 2), r: 0.034, h: 0.085, c: 0x2f6fae, n: 9 }); if (M) k.label(V(0.48, M === 100 ? 0.84 : 0.76, -0.1), T(L3('Enzym', '酶', 'enzyme')) + ' ' + M); return { pol, M, zu };
  },
  frame(s, dt, r) { const D = Math.min(dt, 0.05); r.u = (r.u || 0) + D; const T_ = r.M === 100 ? 2.4 : 9, u = (r.u % T_) / Math.min(T_, 2.4); r.pol.position.x = r.M ? (u < 1 ? -0.32 + 1.15 * u : -0.32) : -0.32 + (s.hide ? 0 : 0.01 * Math.abs(Math.sin(r.u * 3))); }
};
window.Sims = window.Sims || {};
window.Sims.lac3d = makeSim({ modell });
