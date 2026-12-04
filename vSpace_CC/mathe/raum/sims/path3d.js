/* Raumgeometrie – kürzeste Wege auf Oberflächen / 表面上的最短路径 / shortest paths on surfaces (ES module).
   'cube': an ant goes from one corner of a unit cube to the opposite one – along the edges (3), over a face diagonal
           and an edge (1 + √2), or straight over the net of two faces (√5).
   'room': Dudeney's spider and fly in a box 30 × 12 × 12: spider on one end wall 1 below the top, fly on the other
           1 above the bottom. The four routes are straight lines in four different nets (unfold.js): 42, 43.17, 40.72, 40.
   'can' : a band wound w times around a can (r = 4, h = 12): unrolled it is the diagonal of w rectangles.
   apply(cfg) keys: mode, route (cube: 'edges' / 'diag' / 'net'; room: 0…3), w (0.5 / 1 / 2 / 3), hide (lengths '?'), reset, locked
   seen: 'cube:<route>', 'room:<i>', 'can:<w>'
   Registers window.Sims.path3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
import { geodesic, unfold, apply as amap } from './unfold.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  mode: { de: 'Aufgabe', zh: '问题', en: 'Puzzle' },
  cube: { de: 'Ameise auf dem Würfel', zh: '正方体上的蚂蚁', en: 'Ant on a cube' },
  room: { de: 'Spinne und Fliege', zh: '蜘蛛和苍蝇', en: 'Spider and fly' },
  can: { de: 'Band um die Dose', zh: '缠在罐子上的带子', en: 'Band around a can' },
  route: { de: 'Weg', zh: '路线', en: 'Route' },
  edges: { de: 'an den Kanten', zh: '沿着棱', en: 'along the edges' },
  diag: { de: 'Diagonale + Kante', zh: '对角线 + 棱', en: 'diagonal + edge' },
  net: { de: 'schräg über zwei Flächen', zh: '斜着穿过两个面', en: 'slanting over two faces' },
  w: { de: 'Umdrehungen', zh: '圈数', en: 'Turns' },
  faces: { x0: { de: 'Stirnwand', zh: '端面', en: 'end wall' }, x1: { de: 'Stirnwand', zh: '端面', en: 'end wall' }, y0: { de: 'Boden', zh: '底面', en: 'bottom' }, y1: { de: 'Deckel', zh: '顶盖', en: 'lid' }, z0: { de: 'Seitenwand', zh: '侧面', en: 'side' }, z1: { de: 'Seitenwand', zh: '侧面', en: 'side' } },
  roomR: { de: 'Weg {i}', zh: '路线 {i}', en: 'Route {i}' },
  cubeInfo: { de: 'Kantenlänge 1 · {name}: Länge {L}', zh: '棱长 1 · {name}：长度 {L}', en: 'Edge 1 · {name}: length {L}' },
  roomInfo: { de: 'Karton 30 × 12 × 12 cm · über {f}: {L}', zh: '纸箱 30 × 12 × 12 cm · 经过{f}：{L}', en: 'Box 30 × 12 × 12 cm · over {f}: {L}' },
  canInfo: { de: 'r = 4 cm, h = 12 cm, Umfang u ≈ 25,1 cm · Länge = √(12² + ({w} · u)²) = {L}', zh: 'r = 4 cm，h = 12 cm，周长 u ≈ 25.1 cm · 长度 = √(12² + ({w} × u)²) = {L}', en: 'r = 4 cm, h = 12 cm, circumference u ≈ 25.1 cm · length = √(12² + ({w} · u)²) = {L}' },
  len: { de: 'Länge', zh: '长度', en: 'length' },
  schemN: { de: 'Das Netz: der Weg wird eine Strecke', zh: '展开图：路线变成一条线段', en: 'The net: the route becomes a segment' },
  schemC: { de: 'Der Mantel abgerollt', zh: '把侧面展开', en: 'The curved surface unrolled' }
};
const num = (x, d = 2) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toString(); return I18N.lang === 'de' ? s.replace('.', ',') : s; };
const F = (a, s) => ({ a, s });
/* cube: A on the front face (z = 1) at the bottom left, B on the top face (y = 1) at the back right */
const CUBE_D = [1, 1, 1], CA = [0, 0, 1], CB = [1, 1, 0], CF = [F(2, 1), F(1, 1)];
export const CUBE = {
  edges: { pts: [CA, [1, 0, 1], [1, 1, 1], CB], L: 3, txt: '3' },
  diag: { pts: [CA, [1, 1, 1], CB], L: 1 + Math.SQRT2, txt: '1 + √2 ≈ 2.41' },
  net: { pts: geodesic(CUBE_D, CF, CA, CB).pts, L: Math.sqrt(5), txt: '√5 ≈ 2.24' }
};
/* room: x = length 30, y = height 12, z = width 12 */
const ROOM_D = [30, 12, 12], RS = [0, 11, 6], RF = [30, 1, 6];
const ROOM_FACES = [[F(0, 0), F(1, 1), F(0, 1)], [F(0, 0), F(2, 0), F(0, 1)], [F(0, 0), F(1, 1), F(2, 0), F(0, 1)], [F(0, 0), F(1, 1), F(2, 0), F(1, 0), F(0, 1)]];
export const ROOM = ROOM_FACES.map(fs => Object.assign({ faces: fs }, geodesic(ROOM_D, fs, RS, RF)));
const CAN = { r: 4, h: 12 }, U = 2 * Math.PI * CAN.r;
export const canLen = w => Math.hypot(CAN.h, w * U);
const fkey = f => 'xyz'[f.a] + f.s;

function makeFlat(init) {
  const st = Object.assign({ mode: 'cube', route: 'edges', w: 1, hide: false, seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const rIdx = () => st.mode === 'room' ? Math.max(0, Math.min(3, +st.route || 0)) : 0;
  function compute() {
    if (st.hide) return;
    if (st.mode === 'cube' && CUBE[st.route]) see('cube:' + st.route);
    if (st.mode === 'room') see('room:' + rIdx());
    if (st.mode === 'can') see('can:' + st.w);
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'path-svg');
    stage.append(svg);
    ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode, options: ['cube', 'room', 'can'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('mode')) { ctl.mode.set(st.mode); return; } st.mode = v; st.route = v === 'cube' ? 'edges' : 0; update(); } });
    ctl.mode.el.classList.add('ctl-wrap');
    ctl.cr = Controls.segmented({ label: () => T(STR.route), value: 'edges', options: ['edges', 'diag', 'net'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('route') || st.mode !== 'cube') { ctl.cr.set(st.route); return; } st.route = v; update(); } });
    ctl.cr.el.classList.add('ctl-wrap');
    ctl.rr = Controls.segmented({ label: () => T(STR.route), value: '0', options: [0, 1, 2, 3].map(v => ({ value: String(v), label: () => String(v + 1) })),
      onChange: v => { if (locked('route') || st.mode !== 'room') { ctl.rr.set(String(rIdx())); return; } st.route = +v; update(); } });
    ctl.w = Controls.segmented({ label: () => T(STR.w), value: String(st.w), options: [0.5, 1, 2, 3].map(v => ({ value: String(v), label: () => v === 0.5 ? '½' : String(v) })),
      onChange: v => { if (locked('w')) { ctl.w.set(String(st.w)); return; } st.w = +v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mode.el, ctl.cr.el, ctl.rr.el, ctl.w.el, readout);
  }
  /** draws faces + polylines (already in 2D) scaled into the box */
  function fit(s, polys, lines, box) {
    const P = polys.flat().concat(lines.flatMap(l => l.pts));
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min(box.w / (x1 - x0 || 1), box.h / (y1 - y0 || 1));
    const ox = box.x + (box.w - k * (x1 - x0)) / 2, oy = box.y + (box.h + k * (y1 - y0)) / 2;
    const tr = p => [ox + (p[0] - x0) * k, oy - (p[1] - y0) * k];
    polys.forEach(pg => s.el('polygon', { points: pg.map(tr).map(q => q.join(',')).join(' '), style: 'fill:rgba(47,111,174,.1);stroke:var(--muted);stroke-width:1' }));
    lines.forEach(l => s.el('polyline', { points: l.pts.map(tr).map(q => q.join(',')).join(' '), style: `fill:none;stroke:${l.col};stroke-width:${l.w || 2.5};stroke-linejoin:round${l.dash ? ';stroke-dasharray:4 3' : ''}` }));
    return tr;
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 170');
    const box = { x: 10, y: 8, w: 320, h: 140 };
    if (st.mode === 'can') {
      const reps = Math.ceil(st.w), polys = [];
      for (let i = 0; i < reps; i++) polys.push([[i * U, 0], [(i + 1) * U, 0], [(i + 1) * U, CAN.h], [i * U, CAN.h]]);
      const tr = fit(s, polys, [{ pts: [[0, 0], [st.w * U, CAN.h]], col: '#c44832' }], box);
      const a = tr([0, 0]), b = tr([st.w * U, 0]);
      s.txt((a[0] + b[0]) / 2, 164, (st.w === 0.5 ? '½' : st.w) + ' · u', 12, 'middle', 'var(--muted)', 600);
      s.txt(a[0] - 4, (a[1] + tr([0, CAN.h])[1]) / 2 + 4, 'h', 12, 'end', 'var(--muted)', 600);
      return;
    }
    const D = st.mode === 'cube' ? CUBE_D : ROOM_D, faces = st.mode === 'cube' ? CF : ROOM[rIdx()].faces;
    const maps = unfold(D, faces), a0 = faces[0].a, ax = [0, 1, 2].filter(i => i !== a0), hz = ax.find(i => i !== 1), vt = ax.includes(1) ? 1 : ax[1];
    const to2 = p => [p[hz] * (st.mode === 'room' ? -1 : 1), p[vt]];
    const corners = f => { const o = [0, 1, 2].filter(i => i !== f.a), q = []; [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([u, v]) => { const p = [0, 0, 0]; p[f.a] = f.s * D[f.a]; p[o[0]] = u * D[o[0]]; p[o[1]] = v * D[o[1]]; q.push(p); }); return q; };
    const polys = faces.map((f, k) => corners(f).map(p => to2(amap(maps[k], p))));
    const onWhich = p => { for (let k = faces.length - 1; k >= 0; k--) { const f = faces[k]; if (Math.abs(p[f.a] - f.s * D[f.a]) < 1e-9) return k; } return 0; };
    const flatPts = pts => pts.map(p => to2(amap(maps[onWhich(p)], p)));
    const lines = [];
    if (st.mode === 'cube') {
      ['edges', 'diag', 'net'].forEach(r => { if (r !== st.route && st.seen.includes('cube:' + r)) lines.push({ pts: flatPts(CUBE[r].pts), col: 'var(--muted)', w: 1.5, dash: true }); });
      lines.push({ pts: flatPts(CUBE[st.route].pts), col: '#c44832' });
    } else lines.push({ pts: flatPts(ROOM[rIdx()].pts), col: '#c44832' });
    const tr = fit(s, polys, lines, box);
    const A = tr(lines[lines.length - 1].pts[0]), B = tr(lines[lines.length - 1].pts.slice(-1)[0]);
    s.el('circle', { cx: A[0], cy: A[1], r: 4, style: 'fill:#1d2b36' });
    s.el('circle', { cx: B[0], cy: B[1], r: 4, style: 'fill:#fff;stroke:#1d2b36;stroke-width:1.5' });
    if (st.mode === 'room') s.txt(170, 164, faces.map(f => T(STR.faces[fkey(f)])).join(' → '), 11, 'middle', 'var(--muted)', 600);
  }
  function lenText() {
    if (st.hide) return '?';
    if (st.mode === 'cube') { const t = CUBE[st.route].txt; return I18N.lang === 'de' ? t.replace('.', ',') : t; }
    if (st.mode === 'room') return num(ROOM[rIdx()].L) + ' cm';
    return '≈ ' + num(canLen(st.w), 1) + ' cm';
  }
  function update() {
    // a route that belongs to the other puzzle (e.g. a hidden button) falls back to the first route
    if (st.mode === 'cube' && !CUBE[st.route]) st.route = 'edges';
    if (st.mode === 'room' && !(st.route >= 0 && st.route <= 3)) st.route = 0;
    compute();
    const m = st.mode;
    ctl.mode.set(m); ctl.mode.disable(locked('mode'));
    ctl.cr.el.style.display = m === 'cube' ? '' : 'none'; ctl.rr.el.style.display = m === 'room' ? '' : 'none'; ctl.w.el.style.display = m === 'can' ? '' : 'none';
    if (m === 'cube') { ctl.cr.set(st.route); ctl.cr.disable(locked('route')); }
    if (m === 'room') { ctl.rr.set(String(rIdx())); ctl.rr.disable(locked('route')); }
    ctl.w.set(String(st.w)); ctl.w.disable(locked('w'));
    const L = lenText();
    if (m === 'cube') readout.textContent = T(STR.cubeInfo).replace('{name}', T(STR[st.route])).replace('{L}', L);
    else if (m === 'room') readout.textContent = T(STR.roomInfo).replace('{f}', ROOM[rIdx()].faces.slice(1, -1).map(f => T(STR.faces[fkey(f)])).join(' → ')).replace('{L}', L);
    else readout.textContent = T(STR.canInfo).replace('{w}', st.w === 0.5 ? '½' : st.w).replace('{L}', L);
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('mode' in cfg) { st.mode = cfg.mode; if (!('route' in cfg)) st.route = cfg.mode === 'cube' ? 'edges' : 0; }
      ['route', 'w'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.75, 0.9, 1.35), target: V3(0, 0.18, 0), fov: 34, minDistance: 0.6, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const glass = (c, o = 0.22) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.4, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false });
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x2f4f6e });
  const mkBox = (D, k, pos) => {
    const g = new THREE.Group(), geo = new THREE.BoxGeometry(D[0] * k, D[1] * k, D[2] * k);
    const m = new THREE.Mesh(geo, glass(0xc9a66b, 0.3)); m.castShadow = true;
    g.add(m, new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat));
    g.position.copy(pos); scene.add(g); return g;
  };
  const KC = 0.36, KR = 0.026; // scene scale: cube edge, room unit
  const cubeO = V3(-KC / 2, 0.001, -KC / 2), roomO = V3(-15 * KR, 0.001, -6 * KR);
  const cubeG = mkBox(CUBE_D, KC, cubeO.clone().add(V3(KC / 2, KC / 2, KC / 2)));
  const roomG = mkBox(ROOM_D, KR, roomO.clone().add(V3(15 * KR, 6 * KR, 6 * KR)));
  const KS = 0.03; // can: scene units per cm
  const canG = new THREE.Group(); scene.add(canG);
  const canBody = new THREE.Mesh(new THREE.CylinderGeometry(CAN.r * KS, CAN.r * KS, CAN.h * KS, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0xb9c2cc, roughness: 0.3, metalness: 0.6, side: THREE.DoubleSide }));
  canBody.position.y = CAN.h * KS / 2; canBody.castShadow = true; canG.add(canBody);
  const lid = new THREE.Mesh(new THREE.CircleGeometry(CAN.r * KS, 48), new THREE.MeshStandardMaterial({ color: 0x9aa4ae, roughness: 0.4, metalness: 0.6 }));
  lid.rotation.x = -Math.PI / 2; lid.position.y = CAN.h * KS + 0.0005; canG.add(lid);
  const pathMat = new THREE.MeshStandardMaterial({ color: 0xc44832, roughness: 0.5 });
  let pathMesh = null;
  const ant = new THREE.Mesh(new THREE.SphereGeometry(0.014, 16, 12), new THREE.MeshStandardMaterial({ color: 0x1d2b36 })); scene.add(ant);
  const goal = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.022), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 })); scene.add(goal);
  const lab = bench.label(V3(0, 0.3, 0), { offset: V3(0, 0.05, 0) });
  let key = '';
  function sync() {
    const st = flat.state, m = st.mode, k2 = [m, st.route, st.w, st.hide, I18N.lang].join('|');
    cubeG.visible = m === 'cube'; roomG.visible = m === 'room'; canG.visible = m === 'can';
    if (k2 === key) return; key = k2;
    let pts;
    if (m === 'cube') pts = CUBE[st.route].pts.map(p => cubeO.clone().add(V3(p[0], p[1], p[2]).multiplyScalar(KC)));
    else if (m === 'room') pts = ROOM[Math.max(0, Math.min(3, +st.route || 0))].pts.map(p => roomO.clone().add(V3(p[0], p[1], p[2]).multiplyScalar(KR)));
    else { pts = []; const R = CAN.r * KS * 1.012, N = Math.ceil(60 * st.w); for (let i = 0; i <= N; i++) { const t = i / N, a = 2 * Math.PI * st.w * t + Math.PI / 2; pts.push(V3(R * Math.cos(a), CAN.h * KS * t, R * Math.sin(a))); } }
    if (pathMesh) { scene.remove(pathMesh); pathMesh.geometry.dispose(); }
    const curve = new THREE.CurvePath(); for (let i = 0; i < pts.length - 1; i++) curve.add(new THREE.LineCurve3(pts[i], pts[i + 1]));
    pathMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(8, (pts.length - 1) * 6), 0.0045, 8, false), pathMat); scene.add(pathMesh);
    ant.position.copy(pts[0]); goal.position.copy(pts[pts.length - 1]);
    const mid = pts[Math.floor(pts.length / 2)];
    lab.retarget(mid.clone()); lab.text = flat.state.hide ? '?' : (m === 'cube' ? (I18N.lang === 'de' ? CUBE[st.route].txt.replace('.', ',') : CUBE[st.route].txt) : m === 'room' ? num(ROOM[Math.max(0, Math.min(3, +st.route || 0))].L) + ' cm' : '≈ ' + num(canLen(st.w), 1) + ' cm');
    lab.show(true);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.path3d = init => wrap3d(makeFlat(init), createView, st => st.mode === 'can' ? STR.schemC : STR.schemN);
