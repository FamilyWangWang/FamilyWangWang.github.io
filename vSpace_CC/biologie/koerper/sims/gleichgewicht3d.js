/* The organ of balance – lesson Y-C06, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'drei' (three canals) | 'dreh' (one canal on a turning chair) | 'lage' (stones on a jelly)
   drei: bew 'nein' (shake the head) | 'ja' (nod) | 'schulter' (tilt to the shoulder)            seen 'd:<bew>'
   dreh: t 0…60 s step 1; the chair starts at 5 s, turns evenly, stops at 35 s
         signal of the canal = e^(−(t−5)/6) from 5 s on, minus e^(−(t−35)/6) from 35 s on          seen 't:8' (6…12 s), 't:30' (25…34 s), 't:37' (36…42 s), 't:60'
   lage: w −60…60° step 15, force along the jelly = sin w                                         seen 'l:<w>'
   Registers window.Sims.gleichgewicht3d(init). */
import { THREE, T, L3, V, COL, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const signal = t => (t >= 5 ? Math.exp(-(t - 5) / 6) : 0) - (t >= 35 ? Math.exp(-(t - 35) / 6) : 0), dreht = t => t >= 5 && t < 35;
const BEW = { nein: [L3('Kopf schütteln („nein“)', '摇头（“不”）', 'shake the head (“no”)'), L3('waagerechter Bogengang', '水平半规管', 'horizontal canal'), COL.blue], ja: [L3('nicken („ja“)', '点头（“是”）', 'nod (“yes”)'), L3('vorderer und hinterer Bogengang', '前、后半规管', 'front and back canal'), COL.red], schulter: [L3('Kopf zur Schulter neigen', '把头歪向肩膀', 'tilt the head to the shoulder'), L3('vorderer und hinterer Bogengang', '前、后半规管', 'front and back canal'), COL.red] };
let uhr = 0; const fuehl = t => { const x = signal(t); return x > 0.1 ? L3('du spürst: Drehung nach links', '你感觉：向左转', 'you feel: turning left') : x < -0.1 ? L3('du spürst: Drehung nach rechts', '你感觉：向右转', 'you feel: turning right') : L3('du spürst: keine Drehung', '你感觉：没有转动', 'you feel: no turning'); };
const modell = {
  cam: [V(0.35, 1.25, 1.85), V(0, 0.5, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'drei', bew: 'nein', t: 0, w: 0 },
  ctl: {
    bew: { t: 'seg', many: true, label: L3('Bewegung', '动作', 'Movement'), opts: Object.keys(BEW).map(x => [x, BEW[x][0]]), vis: s => s.teil === 'drei' },
    t: { t: 'sl', min: 0, max: 60, step: 1, fmt: v => v + ' s', label: L3('Zeit', '时间', 'Time'), vis: s => s.teil === 'dreh' },
    w: { t: 'sl', min: -60, max: 60, step: 15, fmt: v => sg(v) + '°', label: L3('Kopf neigen', '头部倾斜', 'Tilt the head'), vis: s => s.teil === 'lage' }
  },
  see: s => (s.hide ? [] : s.teil === 'drei' ? ['d:' + s.bew] : s.teil === 'dreh' ? (s.t > 5 && s.t < 13 ? ['t:8'] : s.t > 24 && s.t < 35 ? ['t:30'] : s.t > 35 && s.t < 43 ? ['t:37'] : s.t === 60 ? ['t:60'] : []) : ['l:' + s.w]),
  ro: s => (s.teil === 'drei' ? T(BEW[s.bew][0]) + ' → ' + T(BEW[s.bew][1]) : s.teil === 'dreh' ? fill(L3('{t} s: Der Stuhl {d}, ', '{t} s：椅子{d}，', '{t} s: the chair {d}, '), { t: s.t, d: T(dreht(s.t) ? L3('dreht sich nach links', '在向左转', 'is turning left') : L3('steht', '静止', 'stands still')) }) + T(fuehl(s.t)) : fill(L3('Neigung {w}° → Kraft längs der Gallerte: {p} % des Gewichts der Steinchen', '倾斜 {w}° → 沿胶质方向的力：耳石重量的 {p} %', 'tilt {w}° → force along the jelly: {p} % of the weight of the stones'), { w: sg(s.w), p: sg(100 * Math.abs(Math.sin(s.w * Math.PI / 180))) })),
  draw(s, g) {
    if (s.teil === 'drei') { Object.keys(BEW).forEach((x, i) => { const y = 44 + i * 46, k = !s.hide && s.seen.includes('d:' + x); if (x === s.bew) g.rect(8, y - 22, 324, 38, 'fill:var(--line);opacity:.5'); g.tx(18, y - 5, T(BEW[x][0]), 10.5, 'start', 'var(--text)', 700); g.tx(18, y + 10, k ? '→ ' + T(BEW[x][1]) : '→ ?', 10, 'start', k ? BEW[x][2] : 'var(--muted)', 600); }); return; }
    if (s.teil === 'dreh') { const A = g.axes({ x0: 0, x1: 60, y0: -1.1, y1: 1.1, xs: [0, 10, 20, 30, 40, 50, 60], ys: [], xl: '', yl: '', l: 16, t: 26, b: 156 }); g.tx(326, 172, T(L3('Zeit in s', '时间（s）', 'time in s')), 9, 'end'); g.rect(16, 7, 9, 9, 'fill:' + COL.grey + ';opacity:.45'); g.tx(29, 15, T(L3('Stuhl dreht sich', '椅子在转', 'chair is turning')), 9.5, 'start', 'var(--text)', 600); g.rect(170, 7, 9, 9, 'fill:' + COL.red); g.tx(183, 15, T(L3('Meldung ans Gehirn', '发给大脑的信号', 'message to the brain')), 9.5, 'start', 'var(--text)', 600);
      g.rect(A.X(5), 26, A.X(35) - A.X(5), 130, 'fill:' + COL.grey + ';opacity:.22'); g.tx(322, 38, T(L3('nach links', '向左', 'left')), 8.5, 'end'); g.tx(322, 150, T(L3('nach rechts', '向右', 'right')), 8.5, 'end'); if (s.hide) return; const e = s.seen.includes('t:60') ? 60 : s.t; if (e) A.fn(signal, COL.red, 2.2, 0, e); A.dot(s.t, signal(s.t), COL.red, 5); return; }
    const A = g.axes({ x0: -60, x1: 60, y0: -100, y1: 100, xs: [-60, -30, 0, 30, 60], ys: [-100, -50, 0, 50, 100], xl: '', yl: '', t: 24, b: 160 }); g.tx(180, 14, T(L3('Kraft längs der Gallerte in % des Gewichts', '沿胶质方向的力（占重量的 %）', 'force along the jelly in % of the weight')), 9, 'middle', 'var(--text)', 700); if (s.hide) return; s.seen.filter(x => x.startsWith('l:')).forEach(x => { const w = +x.slice(2); A.dot(w, 100 * Math.sin(w * Math.PI / 180), COL.grey, 3.5); }); A.dot(s.w, 100 * Math.sin(s.w * Math.PI / 180), COL.red, 5);
  },
  build(s, k) {
    k.box(1.5, 0.03, 0.9, 0x59636b, 0, 0.015, 0);
    const ring = (G, R, r, m) => { const o = new THREE.Mesh(new THREE.TorusGeometry(R, r, 18, 80), m); G.add(o); return o; };
    if (s.teil === 'drei') { // three canals at right angles on a common sac
      const G = new THREE.Group(); G.position.set(0, 0.62, 0); k.dyn.add(G); const an = x => !s.hide && (x === 'h' ? s.bew === 'nein' : s.bew !== 'nein'), M = (x, c) => k.mat(an(x) ? c : 0xb9b6ad, { roughness: 0.35 });
      const h = ring(G, 0.24, 0.032, M('h', 0x2f6fae)); h.rotation.x = Math.PI / 2; h.position.set(0, -0.06, 0.24); const v = ring(G, 0.25, 0.032, M('v', 0xc44832)); v.rotation.y = Math.PI / 4; v.position.set(0.19, 0.2, -0.05); const q = ring(G, 0.25, 0.032, M('v', 0xc44832)); q.rotation.y = -Math.PI / 4; q.position.set(-0.19, 0.2, -0.05); [[0, -0.08, 0, 0.13], [0.02, -0.24, 0.02, 0.1]].forEach(([x, y, z, r]) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), k.mat(0xd9a58c, { roughness: 0.6 })); o.position.set(x, y, z); o.castShadow = true; G.add(o); }); k.rod(V(0.02, 0.03, 0.02), V(0.02, 0.34, 0.02), 0.014, k.mat(0x59636b));
      k.label(V(-0.27, 0.6, 0.3), T(L3('waagerechter Bogengang', '水平半规管', 'horizontal canal'))); k.label(V(0.36, 1.06, -0.2), T(L3('vorderer', '前', 'front'))); k.label(V(-0.36, 1.06, -0.2), T(L3('hinterer', '后', 'back'))); return { G, art: s.hide ? '' : s.bew }; }
    if (s.teil === 'dreh') { // canal lying flat on a turntable, seen from above
      const G = new THREE.Group(); G.position.y = 0.34; k.dyn.add(G); k.cyl(0.05, 0.3, 0x59636b, 0, 0.17, 0); const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = !m.transparent; o.receiveShadow = true; G.add(o); return o; };
      add(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 64), k.mat(0x8b969c), 0, 0, 0); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; add(new THREE.BoxGeometry(0.05, 0.012, 0.014), k.mat(0xf2eee2), 0.57 * Math.cos(a), 0.03, 0.57 * Math.sin(a)); }
      const gl = ring(G, 0.4, 0.075, k.glass(0x9ccbe0, 0.35)); gl.rotation.x = Math.PI / 2; gl.position.y = 0.13; gl.renderOrder = 6; const am = add(new THREE.SphereGeometry(0.125, 32, 24), k.glass(0x9ccbe0, 0.3), 0, 0.13, 0.4); am.renderOrder = 6;
      const x = s.hide ? 0 : signal(s.t), n = 10; /* flap: pushed against the direction of turning (turning left = counterclockwise seen from above) */ const P = []; for (let i = 0; i <= n; i++) { const u = i / n; P.push(V(-0.1 * x * Math.sin(Math.PI * u / 2) ** 2, 0.03 + 0.19 * u, 0.4)); } add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 24, 0.022, 12, false), k.mat(0xd9822b), 0, 0, 0).scale.z = 1; [-0.03, 0, 0.03].forEach(d => add(new THREE.CylinderGeometry(0.004, 0.004, 0.09, 6), k.mat(0x2b2f33), d - 0.01 * x, 0.075, 0.42));
      const D = []; for (let i = 0; i < 22; i++) D.push(add(new THREE.SphereGeometry(0.014, 12, 8), k.mat(0x2f6fae), 0, 0, 0)); D.forEach((o, i) => { const a = Math.PI / 2 + 0.38 + (i / 21) * (2 * Math.PI - 0.76) + 0.28 * x; o.position.set(0.4 * Math.cos(a), 0.13 + 0.03 * Math.sin(i * 2.1), 0.4 * Math.sin(a)); });
      k.label(V(0, 0.36, 0.4), T(L3('Klappe aus Gallerte', '胶质小瓣', 'flap of jelly'))); k.label(V(-0.42, 0.32, -0.12), T(L3('Flüssigkeit', '液体', 'fluid'))); return { G, art: s.hide ? '' : dreht(s.t) ? 'dreh' : '' }; }
    /* stones on a jelly, tilted around the z axis */
    const G = new THREE.Group(); G.position.set(0, 0.45, 0); G.rotation.z = -s.w * Math.PI / 180; k.dyn.add(G); const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = !m.transparent; o.receiveShadow = true; G.add(o); return o; }, d = s.hide ? 0 : 0.11 * Math.sin(s.w * Math.PI / 180), W = 0.72;
    add(new THREE.BoxGeometry(W, 0.06, 0.4), k.mat(0xd9a58c), 0, -0.13, 0); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const x = -0.29 + i * 0.116, z = -0.12 + j * 0.12; const c = add(new THREE.SphereGeometry(0.046, 20, 14), k.mat(0xe7bd7a), x, -0.07, z); c.scale.y = 1.2; const pts = [V(x, -0.02, z), V(x + d * 0.3, 0.05, z), V(x + d * 0.8, 0.12, z)]; add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.006, 6, false), k.mat(0x2b2f33), 0, 0, 0); }
    const je = add(new THREE.BoxGeometry(W, 0.17, 0.4), k.glass(0x9ccbe0, 0.35), d / 2, 0.08, 0); je.geometry.applyMatrix4(new THREE.Matrix4().makeShear(0, 0, d / 0.17, 0, 0, 0)); je.renderOrder = 6;
    for (let i = 0; i < 60; i++) { const zu = q => { const v = Math.sin(i * q) * 43758.5; return v - Math.floor(v); }; const o = add(new THREE.DodecahedronGeometry(0.024 + 0.012 * zu(3.1)), k.mat(0xf2ead6, { roughness: 0.8 }), d + (zu(1.7) - 0.5) * W * 0.95, 0.185 + 0.03 * zu(5.3), (zu(2.3) - 0.5) * 0.37); o.rotation.set(zu(7) * 6, zu(8) * 6, 0); }
    k.rod(V(0, 0.03, -0.32), V(0, 0.45, -0.32), 0.02, k.mat(0x59636b)); k.rod(V(0, 0.45, -0.32), V(0, 0.45, -0.18), 0.02, k.mat(0x59636b));
    const wo = (x, y, z) => V(x, y, z).applyEuler(G.rotation).add(G.position); k.label(wo(d, 0.25, 0), T(L3('Steinchen aus Kalk', '石灰质小石', 'little chalk stones'))); k.label(wo(0.42, 0.05, 0.1), T(L3('Gallerte', '胶质', 'jelly'))); k.label(wo(-0.4, -0.1, 0.15), T(L3('Sinneszellen', '感觉细胞', 'sense cells'))); return null;
  },
  frame(s, dt, r) { if (!r.G || !r.art) return; uhr += dt; const a = 0.28 * Math.sin(uhr * 2.2), R = r.G.rotation; if (r.art === 'dreh') R.y += dt * 1.1; else if (r.art === 'nein') R.y = a; else if (r.art === 'ja') R.x = a; else R.z = a; }
};
window.Sims = window.Sims || {};
window.Sims.gleichgewicht3d = makeSim({ modell });
