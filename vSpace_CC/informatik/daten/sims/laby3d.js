/* Searching a maze – lesson IN-C05, built on mathe/idee/sims/kit3d.js (ES module).
   art 't' depth first (go on until a dead end, then back; 27 cells, way of 24 steps) | 'b' breadth first (all ways at once; 47 cells, shortest way of 16 steps)
   n 0…51 visited cells, zu: the goal is walled in (nothing found: all cells that can be reached are visited)      seen '<art>:<0|1>:<n>', at the end also '<art>:<0|1>:ende'
   Registers window.Sims.laby3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { LABY, LS, LZ, TUER, labyrinth } from '../../shared/algo.js';
const E = Object.fromEntries(['b', 't'].flatMap(a => [false, true].map(z => [a + +z, labyrinth(a, z)]))), lauf = s => E[s.art + +s.zu], max = s => lauf(s).folge.length, n_ = s => Math.min(s.n, max(s)), A = 0.115, P = ([x, y], h = 0.05) => V((x - 5) * A, h, (y - 5) * A), NM = { t: L3('Tiefensuche', '深度优先', 'depth first'), b: L3('Breitensuche', '广度优先', 'breadth first') };
const klemme = s => { s.n = n_(s); };
const modell = {
  cam: [V(0.12, 1.35, 1.05), V(0, 0, 0.02)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { art: 't', n: 0, zu: false },
  ctl: { art: { t: 'seg', label: L3('Verfahren', '方法', 'Method'), opts: [['t', L3('bis zur Sackgasse', '走到死路为止', 'to the dead end')], ['b', L3('überall zugleich', '各处同时', 'everywhere at once')]], vis: () => true, on: s => { s.n = 0; } }, zu: { t: 'tog', label: L3('Ziel zugemauert', '终点被墙封死', 'Goal walled in'), on: s => { s.n = 0; } }, n: { t: 'sl', min: 0, max: 48, step: 1, fmt: v => String(v), label: L3('Besuchte Felder', '走过的格子', 'Visited cells'), on: klemme } },
  see: s => { if (s.hide) return []; const p = `${s.art}:${+s.zu}:`; return n_(s) === max(s) ? [p + n_(s), p + 'ende'] : [p + n_(s)]; },
  ro: s => { const r = lauf(s), n = n_(s); return n < max(s) ? fill(L3('{a}: {n} Felder besucht', '{a}：走过 {n} 格', '{a}: {n} cells visited'), { a: T(NM[s.art]), n }) : r.weg ? fill(L3('Ziel gefunden nach {n} Feldern. Der Weg hat {w} Schritte.', '走过 {n} 格后找到终点。路线长 {w} 步。', 'Goal found after {n} cells. The way has {w} steps.'), { n, w: r.weg.length - 1 }) : fill(L3('Alle {n} erreichbaren Felder besucht. Es gibt keinen Weg.', '能到的 {n} 格都走过了。没有路。', 'All {n} cells that can be reached were visited. There is no way.'), { n }); },
  draw(s, g) {
    [L3('Verfahren', '方法', 'method'), L3('besuchte Felder', '走过的格子', 'visited cells'), L3('Länge des Weges', '路线长度', 'length of the way')].forEach((t, i) => g.tx([70, 175, 275][i], 26, T(t), 10, 'middle', 'var(--text)', 700)); g.line(14, 34, 326, 34, 'stroke:var(--text);stroke-width:1'); ['t', 'b'].forEach((a, i) => { const y = 66 + i * 40, r = E[a + +s.zu], da = !s.hide && s.seen.includes(`${a}:${+s.zu}:ende`); if (a === s.art) g.rect(14, y - 21, 312, 32, 'rx:4;fill:' + COL.gold + ';opacity:.22'); g.tx(70, y, T(NM[a]), 11, 'middle', 'var(--text)', 700); g.tx(175, y, da ? r.folge.length : '?', 15, 'middle', da ? COL.blue : COL.red, 700); g.tx(275, y, da ? (r.weg ? r.weg.length - 1 : T(L3('kein Weg', '没有路', 'no way'))) : '?', 15, 'middle', da ? COL.green : COL.red, 700); }); if (s.zu) g.tx(170, 150, T(L3('Ziel zugemauert', '终点被墙封死', 'goal walled in')), 10.5, 'middle', COL.red, 700);
  },
  build(s, k) {
    k.box(1.36, 0.03, 1.36, 0x6d5a48, 0, 0.015, 0); const wand = [], bau = (x, y, f) => k.box(A, 0.11, A, f, (x - 5) * A, 0.085, (y - 5) * A); LABY.forEach((z, y) => [...z].forEach((c, x) => { if (c === '#') wand.push([x, y]); })); const im = new THREE.InstancedMesh(new THREE.BoxGeometry(A, 0.11, A), k.mat(0x8c9aa3), wand.length), M = new THREE.Matrix4(); wand.forEach(([x, y], i) => im.setMatrixAt(i, M.makeTranslation((x - 5) * A, 0.085, (y - 5) * A))); im.castShadow = im.receiveShadow = true; k.dyn.add(im); if (s.zu) TUER.forEach(t => { const [x, y] = t.split(',').map(Number); bau(x, y, 0xb0452f); });
    const r = lauf(s), n = s.hide ? 0 : n_(s), fertig = !s.hide && n === max(s), c = new THREE.Color(); r.folge.slice(0, n).forEach((p, i) => { c.setHSL(0.58 - 0.5 * i / 47, 0.7, 0.55); const q = P(p, 0.036); k.box(A * 0.92, 0.012, A * 0.92, k.mat(c.getHex()), q.x, q.y, q.z); }); if (n && !fertig) { const q = P(r.folge[n - 1], 0.075); k.ball(0.036, 0x222222, q.x, q.y, q.z); } if (fertig && r.weg) for (let i = 1; i < r.weg.length; i++) k.rod(P(r.weg[i - 1], 0.065), P(r.weg[i], 0.065), 0.013, 0xffffff);
    [[LS, L3('Start', '起点', 'start'), 0x2e9a5e], [LZ, L3('Ziel', '终点', 'goal'), 0xd23b2a]].forEach(([p, t, f]) => { const q = P(p, 0.05); k.cyl(0.04, 0.02, f, q.x, 0.05, q.z); k.label(V(q.x, 0.14, q.z), T(t)); }); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.laby3d = makeSim({ modell });
