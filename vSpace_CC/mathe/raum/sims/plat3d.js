/* Raumgeometrie – platonische Körper / 正多面体 / Platonic solids (ES module).
   n regular p-gons (p = 3…6, n = 3…6) meet at one corner. Laid flat they leave a gap (angle sum n·β < 360°), fit exactly
   (= 360°, flat – no corner) or overlap (> 360°). The slider 'fold' closes the gap: the edges move onto a cone until
   neighbouring faces touch. Fully folded (fold = 1) the complete Platonic solid appears, hanging from that corner.
   apply(cfg) keys: p, n, nmax (highest n the stepper allows, default 6), fold, all (table shows every cell), reset, locked
   seen: '<p>-<n>' for every combination visited, the solid's key ('tetra', 'okta', 'ikosa', 'wuerfel', 'dodeka') when folded
   Registers window.Sims.plat3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  p: { de: 'Fläche', zh: '面', en: 'Face' },
  poly: { 3: { de: 'Dreieck', zh: '三角形', en: 'triangle' }, 4: { de: 'Quadrat', zh: '正方形', en: 'square' }, 5: { de: 'Fünfeck', zh: '五边形', en: 'pentagon' }, 6: { de: 'Sechseck', zh: '六边形', en: 'hexagon' } },
  n: { de: 'Flächen an einer Ecke', zh: '一个顶点处的面数', en: 'Faces at one corner' },
  fold: { de: 'Zusammenklappen', zh: '折起来', en: 'Fold up' },
  gap: { de: '{n} · {b}° = {s}° → Lücke {g}°', zh: '{n} × {b}° = {s}° → 缺口 {g}°', en: '{n} · {b}° = {s}° → gap {g}°' },
  flat: { de: '{n} · {b}° = 360° → liegt flach, keine Ecke', zh: '{n} × {b}° = 360° → 铺平了，折不出顶点', en: '{n} · {b}° = 360° → lies flat, no corner' },
  over: { de: '{n} · {b}° = {s}° → {g}° zu viel, die Flächen überlappen', zh: '{n} × {b}° = {s}° → 多了 {g}°，面会重叠', en: '{n} · {b}° = {s}° → {g}° too much, the faces overlap' },
  solid: { de: '{name}: {E} Ecken, {K} Kanten, {F} Flächen', zh: '{name}：{E} 个顶点，{K} 条棱，{F} 个面', en: '{name}: {E} vertices, {K} edges, {F} faces' },
  folding: { de: 'Klappe ganz zusammen …', zh: '继续往上折……', en: 'Fold all the way …' },
  flatShort: { de: 'flach', zh: '平', en: 'flat' },
  schem: { de: 'Winkelsumme an einer Ecke', zh: '一个顶点处的角度和', en: 'Angle sum at one corner' },
  names: {
    tetra: { de: 'Tetraeder', zh: '正四面体', en: 'tetrahedron' },
    okta: { de: 'Oktaeder', zh: '正八面体', en: 'octahedron' },
    ikosa: { de: 'Ikosaeder', zh: '正二十面体', en: 'icosahedron' },
    wuerfel: { de: 'Würfel', zh: '正方体', en: 'cube' },
    dodeka: { de: 'Dodekaeder', zh: '正十二面体', en: 'dodecahedron' }
  }
};
/** solids: key → [E, K, F] */
export const SOLIDS = { '3-3': ['tetra', 4, 6, 4], '3-4': ['okta', 6, 12, 8], '3-5': ['ikosa', 12, 30, 20], '4-3': ['wuerfel', 8, 12, 6], '5-3': ['dodeka', 20, 30, 12] };
export const beta = p => 180 * (p - 2) / p;
export const kind = (p, n) => { const s = n * beta(p); return s < 359.999 ? 'gap' : s < 360.001 ? 'flat' : 'over'; };
const fmt = x => { const r = Math.round(x * 10) / 10, s = String(r); return I18N.lang === 'de' ? s.replace('.', ',') : s; };

function makeFlat(init) {
  const st = Object.assign({ p: 3, n: 3, nmax: 6, fold: 0, all: false, seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function compute() {
    see(st.p + '-' + st.n);
    const S = SOLIDS[st.p + '-' + st.n];
    if (S && st.fold >= 0.999) see(S[0]);
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'plat-svg');
    stage.append(svg);
    ctl.p = Controls.segmented({ label: () => T(STR.p), value: String(st.p), options: [3, 4, 5, 6].map(v => ({ value: String(v), label: () => T(STR.poly[v]) })),
      onChange: v => { if (locked('p')) { ctl.p.set(String(st.p)); return; } st.p = +v; update(); } });
    ctl.p.el.classList.add('ctl-wrap');
    ctl.n = Controls.stepper({ label: () => T(STR.n), min: 3, max: 6, value: st.n, onChange: v => { if (locked('n') || v > st.nmax) { ctl.n.set(st.n); return; } st.n = v; update(); } });
    ctl.fold = Controls.slider({ label: () => T(STR.fold), min: 0, max: 1, step: 0.05, value: st.fold, format: v => Math.round(v * 100) + ' %', onChange: v => { if (locked('fold')) return; st.fold = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.p.el, el('div', { class: 'lens-ctl' }, ctl.n.el), el('div', { class: 'lens-ctl' }, ctl.fold.el), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 178');
    const cx = n => 104 + (n - 3) * 66, ry = p => 46 + (p - 3) * 34;
    s.txt(10, 18, 'n →', 11, 'start', 'var(--muted)', 600);
    for (let n = 3; n <= 6; n++) s.txt(cx(n), 18, String(n), 12, 'middle', 'var(--muted)', 700);
    for (let p = 3; p <= 6; p++) {
      s.txt(8, ry(p) + 4, T(STR.poly[p]) + ' ' + beta(p) + '°', 10.5, 'start', 'var(--muted)', 600);
      for (let n = 3; n <= 6; n++) {
        const cur = p === st.p && n === st.n, shown = st.all || st.seen.includes(p + '-' + n), k = kind(p, n), S = SOLIDS[p + '-' + n];
        const fill = !shown ? 'rgba(127,127,127,.08)' : k === 'gap' ? 'rgba(61,140,90,.16)' : k === 'flat' ? 'rgba(127,127,127,.18)' : 'rgba(196,72,50,.14)';
        s.el('rect', { x: cx(n) - 31, y: ry(p) - 15, width: 62, height: 30, rx: 5, style: `fill:${fill};stroke:${cur ? '#2f6fae' : 'none'};stroke-width:2` });
        if (!shown) { s.txt(cx(n), ry(p) + 4, '·', 13, 'middle', 'var(--muted)', 600); continue; }
        const col = k === 'gap' ? '#2e7d4f' : k === 'flat' ? 'var(--muted)' : '#c44832';
        s.txt(cx(n), ry(p) - 1, n * beta(p) + '°', 11.5, 'middle', col, 700);
        const sub = S ? (st.seen.includes(S[0]) || st.all ? T(STR.names[S[0]]) : '?') : k === 'flat' ? T(STR.flatShort) : '✗';
        s.txt(cx(n), ry(p) + 11, sub, 9.5, 'middle', col, 600);
      }
    }
  }
  function update() {
    compute();
    ctl.p.set(String(st.p)); ctl.p.disable(locked('p'));
    ctl.n.set(st.n); ctl.n.disable(locked('n'));
    ctl.fold.set(st.fold); ctl.fold.disable(locked('fold'));
    const b = beta(st.p), sum = st.n * b, k = kind(st.p, st.n), S = SOLIDS[st.p + '-' + st.n];
    const rep = str => T(str).replace('{n}', st.n).replace('{b}', fmt(b)).replace('{s}', fmt(sum)).replace('{g}', fmt(Math.abs(360 - sum)));
    let txt = k === 'gap' ? rep(STR.gap) : k === 'flat' ? rep(STR.flat) : rep(STR.over);
    if (k === 'gap') txt += ' · ' + (st.fold >= 0.999 ? T(STR.solid).replace('{name}', T(STR.names[S[0]])).replace('{E}', S[1]).replace('{K}', S[2]).replace('{F}', S[3]) : T(STR.folding));
    readout.textContent = txt;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['p', 'n', 'fold'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.nmax = cfg.nmax || 6;
      st.all = !!cfg.all;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const S = 0.21, O = V3(0, 0.66, 0); // edge length in the scene, the corner
const GEO = { tetra: () => new THREE.TetrahedronGeometry(1), okta: () => new THREE.OctahedronGeometry(1), ikosa: () => new THREE.IcosahedronGeometry(1), wuerfel: () => new THREE.BoxGeometry(1, 1, 1), dodeka: () => new THREE.DodecahedronGeometry(1) };

/** the n faces around the corner: arrays of p points (corner first), plus the edge directions */
export function cornerFaces(p, n, fold) {
  const b = beta(p) * Math.PI / 180, k = kind(p, n);
  const g = k === 'gap' ? b + fold * (2 * Math.PI / n - b) : b;
  const sin2 = Math.min(1, (1 - Math.cos(b)) / (1 - Math.cos(g))), sa = Math.sqrt(sin2), ca = Math.sqrt(1 - sin2);
  const start = Math.PI / 2 + (2 * Math.PI - n * g) / 2;
  const dirs = []; for (let i = 0; i <= n; i++) { const f = start + i * g; dirs.push(V3(sa * Math.cos(f), -ca, sa * Math.sin(f))); }
  const Rc = S / (2 * Math.sin(Math.PI / p)), faces = [];
  for (let i = 0; i < n; i++) {
    const a = dirs[i], c = dirs[i + 1], u = a.clone().add(c).normalize(), w = c.clone().sub(a).normalize();
    const C = O.clone().addScaledVector(u, Rc), pts = [];
    for (let j = 0; j < p; j++) { const t = 2 * Math.PI * j / p; pts.push(C.clone().addScaledVector(u, -Rc * Math.cos(t)).addScaledVector(w, Rc * Math.sin(t))); }
    faces.push(pts);
  }
  return { faces, gapDir: V3(0, 0, 1), alpha: Math.acos(ca) };
}

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.05, 1.55, 1.2), target: V3(0, 0.4, 0), fov: 34, minDistance: 0.7, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const faceMesh = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, side: THREE.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false }));
  faceMesh.castShadow = true; scene.add(faceMesh);
  const lines = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x1d2b36 }));
  scene.add(lines);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.011, 16, 12), new THREE.MeshStandardMaterial({ color: 0x1d2b36 })); dot.position.copy(O); scene.add(dot);
  // the solids, each aligned so that one vertex sits at O with its edges matching the folded corner
  const solids = {};
  Object.keys(GEO).forEach(key => {
    const geo = GEO[key](), pos = geo.attributes.position, V = [];
    for (let i = 0; i < pos.count; i++) { const v = V3(pos.getX(i), pos.getY(i), pos.getZ(i)); if (!V.some(w => w.distanceTo(v) < 1e-4)) V.push(v); }
    let L = Infinity; V.forEach((v, i) => V.forEach((w, j) => { if (j > i) L = Math.min(L, v.distanceTo(w)); }));
    const v0 = V[0], nb = V.find(w => Math.abs(w.distanceTo(v0) - L) < 1e-4);
    const q1 = new THREE.Quaternion().setFromUnitVectors(v0.clone().normalize(), V3(0, 1, 0));
    const d = nb.clone().sub(v0).applyQuaternion(q1), az = Math.atan2(d.z, d.x), n = SOLIDS[Object.keys(SOLIDS).find(k => SOLIDS[k][0] === key)];
    const q2 = new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), az - Math.PI / 2), q = q2.multiply(q1), sc = S / L;
    const g = new THREE.Group();
    const body = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x8fb4d6, roughness: 0.35, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }));
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 1), new THREE.LineBasicMaterial({ color: 0x2f4f6e }));
    g.add(body, edges); g.quaternion.copy(q); g.scale.setScalar(sc);
    g.position.copy(O.clone().sub(v0.clone().applyQuaternion(q).multiplyScalar(sc)));
    g.visible = false; scene.add(g); solids[key] = g; void n;
  });
  const lab = bench.label(O.clone(), { offset: V3(0, 0, 0) });
  const COL = { gap: new THREE.Color(0x4f8fc8), flat: new THREE.Color(0x9a9a9a), over: new THREE.Color(0xd0644e) };
  let key = '';
  function sync() {
    const st = flat.state, k2 = [st.p, st.n, st.fold, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    const k = kind(st.p, st.n), { faces } = cornerFaces(st.p, st.n, st.fold);
    const P = [], C = [], Ls = [];
    faces.forEach((pts, i) => {
      const c = COL[k].clone().multiplyScalar(i % 2 ? 0.86 : 1);
      for (let j = 1; j < pts.length - 1; j++) [pts[0], pts[j], pts[j + 1]].forEach(v => { P.push(v.x, v.y, v.z); C.push(c.r, c.g, c.b); });
      pts.forEach((v, j) => { const w = pts[(j + 1) % pts.length]; Ls.push(v.x, v.y, v.z, w.x, w.y, w.z); });
    });
    faceMesh.geometry.dispose(); faceMesh.geometry = new THREE.BufferGeometry();
    faceMesh.geometry.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    faceMesh.geometry.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
    faceMesh.geometry.computeVertexNormals();
    lines.geometry.dispose(); lines.geometry = new THREE.BufferGeometry(); lines.geometry.setAttribute('position', new THREE.Float32BufferAttribute(Ls, 3));
    const Sd = SOLIDS[st.p + '-' + st.n];
    Object.keys(solids).forEach(n => { solids[n].visible = !!Sd && Sd[0] === n && st.fold >= 0.999; });
    const b = beta(st.p), sum = st.n * b;
    lab.retarget(V3(0, O.y + 0.02, S * (k === 'gap' && st.fold < 0.999 ? 1.35 : 0.2)));
    lab.text = k === 'gap' && st.fold >= 0.999 ? T(STR.names[Sd[0]]) : `${st.n} · ${fmt(b)}° = ${fmt(sum)}°`;
    lab.show(true);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.plat3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
