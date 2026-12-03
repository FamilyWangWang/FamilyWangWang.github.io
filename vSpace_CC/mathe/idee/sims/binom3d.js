/* Mathematische Intuition – binomische Formeln in 3D (ES module). Logic, controls and 2D view from sims/binom.js.
   The square / cube of side a + b always has the same size on the table (unit = 1.1 / (a + b)); the pieces carry a
   faint unit grid so the squares and cubes inside can be counted.
   Registers window.Sims.binom3d(init). */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { sq: { de: 'Das Quadrat in vier Teilen', zh: '分成四块的正方形', en: 'The square in four pieces' },
           cube: { de: 'Die acht Bausteine', zh: '八块积木', en: 'The eight blocks' } }
};
const COL = { A: '#2f6fae', AB: '#e0a530', ABB: '#5c9e6e', B: '#c44832' };
const NAME = { sq: { A: 'a²', AB: '2 · ab', B: 'b²' }, cube: { A: 'a³', AB: '3 · a²b', ABB: '3 · ab²', B: 'b³' } };
const SIZE = 1.1, TILE = 0.05;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const texCache = {};
function cellTex(col) {
  if (!texCache[col]) {
    texCache[col] = makeCanvasTexture(64, 64, (g, w, h) => {
      g.fillStyle = col; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(15,20,18,.28)'; g.lineWidth = 3; g.strokeRect(0, 0, w, h);
    });
    texCache[col].wrapS = texCache[col].wrapT = THREE.RepeatWrapping;
  }
  return texCache[col];
}
/** box dx × dy × dz (in units) with a unit grid on every face */
function gridBox(dx, dy, dz, u, col) {
  const face = (rx, ry) => { const t = cellTex(col).clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.55 }); };
  // BoxGeometry face order: +x, −x, +y, −y, +z, −z (each face: u along its first in-plane axis)
  const mats = [face(dz, dy), face(dz, dy), face(dx, dz), face(dx, dz), face(dx, dy), face(dx, dy)];
  const m = new THREE.Mesh(new THREE.BoxGeometry(dx * u * 0.985, dy * u * 0.985, dz * u * 0.985), mats);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(1.2, 2.5, 3.4), target: V3(0, 0.3, 0),
    fov: 34, minDistance: 1.4, maxDistance: 9, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const root = new THREE.Group(); scene.add(root);
  let built = '', pieces = [];
  const groupLabs = {};
  ['A', 'AB', 'ABB', 'B'].forEach(k => { groupLabs[k] = bench.label(V3(0, 0, 0), { offset: V3(0, 0.12, 0) }); groupLabs[k].el.style.color = COL[k]; });
  const totalLab = bench.label(V3(0, 0, 0), { offset: V3(0, 0.14, 0) });

  function build() {
    const st = flat.state, { a, b, mode } = st, n = a + b, u = SIZE / n;
    root.clear(); pieces = [];
    const cube = mode === 'cube';
    // segments along x, (y), z: 0 = a-part, 1 = b-part
    const combos = [];
    for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) for (let j = 0; j < (cube ? 2 : 1); j++) combos.push([i, j, k]);
    const len = s => (s ? b : a), start = s => (s ? a : 0);
    combos.forEach(([i, j, k]) => {
      const nb = i + k + (cube ? j : 0);
      const key = cube ? ['A', 'AB', 'ABB', 'B'][nb] : ['A', 'AB', 'B'][nb];
      const dx = len(i), dz = len(k), dy = cube ? len(j) : 0;
      const mesh = cube ? gridBox(dx, dy, dz, u, COL[key]) : gridBox(dx, TILE / u, dz, u, COL[key]);
      // assembled centre
      const cx = (start(i) + dx / 2 - n / 2) * u, cz = (start(k) + dz / 2 - n / 2) * u;
      const cy = cube ? (start(j) + dy / 2) * u : TILE / 2;
      // which way it moves when pulled apart
      const dir = V3(i ? 1 : -1, cube && j ? 1 : 0, k ? 1 : -1);
      // rotation for the sorted row: a²b → b vertical, ab² → a along x, flat ab tile → a along x
      let q = new THREE.Quaternion();
      if (cube && key === 'AB') { if (i) q.setFromAxisAngle(V3(0, 0, 1), Math.PI / 2); else if (k) q.setFromAxisAngle(V3(1, 0, 0), Math.PI / 2); }
      if (cube && key === 'ABB') { if (!j) q.setFromAxisAngle(V3(0, 0, 1), Math.PI / 2); else if (!k) q.setFromAxisAngle(V3(0, 1, 0), Math.PI / 2); }
      if (!cube && key === 'AB' && !k && i) q.setFromAxisAngle(V3(0, 1, 0), Math.PI / 2);
      root.add(mesh);
      pieces.push({ mesh, key, home: V3(cx, cy, cz), dir, q, size: V3(dx, cube ? dy : TILE / u, dz) });
    });
    // sorted layout: one column per kind (pieces side by side along z), kinds along x
    const kinds = cube ? ['A', 'AB', 'ABB', 'B'] : ['A', 'AB', 'B'];
    const gap = 0.12;
    const sortedSize = p => { const s = p.size.clone().applyQuaternion(p.q); return V3(Math.abs(s.x), Math.abs(s.y), Math.abs(s.z)); };
    let x = 0; const cols = [];
    kinds.forEach(kd => {
      const ps = pieces.filter(p => p.key === kd), w = Math.max(...ps.map(p => sortedSize(p).x)) * u;
      let z = 0; const depth = ps.reduce((s, p) => s + sortedSize(p).z * u, 0) + gap * (ps.length - 1);
      ps.forEach(p => { const s = sortedSize(p); p.sorted = V3(x + w / 2, s.y * u / 2, z + s.z * u / 2 - depth / 2); z += s.z * u + gap; });
      cols.push({ kd, x: x + w / 2, top: Math.max(...ps.map(p => sortedSize(p).y)) * u, depth });
      x += w + gap * 1.6;
    });
    const total = x - gap * 1.6;
    pieces.forEach(p => { p.sorted.x -= total / 2; });
    cols.forEach(c => { c.x -= total / 2; groupLabs[c.kd].retarget(V3(c.x, c.top, -c.depth / 2 - 0.02)); });
    built = `${mode}|${a}|${b}`;
  }

  function sync() {
    const st = flat.state, { a, b, mode } = st;
    if (built !== `${mode}|${a}|${b}`) build();
    const s = st.sort, e = st.explode, sm = s * s * (3 - 2 * s), gapE = 0.16;
    const qI = new THREE.Quaternion();
    pieces.forEach(p => {
      const ex = p.home.clone().add(V3(p.dir.x * gapE / 2 * e, p.dir.y * gapE * e, p.dir.z * gapE / 2 * e));
      p.mesh.position.copy(ex).lerp(p.sorted, sm);
      p.mesh.position.y += Math.sin(Math.PI * sm) * 0.35;
      p.mesh.quaternion.copy(qI).slerp(p.q, sm);
    });
    const kinds = mode === 'cube' ? ['A', 'AB', 'ABB', 'B'] : ['A', 'AB', 'B'];
    Object.keys(groupLabs).forEach(k => {
      const show = s > 0.98 && kinds.includes(k);
      groupLabs[k].show(show);
      if (show) groupLabs[k].text = NAME[mode][k] + ' = ' + st.res.terms.find(t => t.key === k).sum;
    });
    totalLab.retarget(V3(0, mode === 'cube' ? SIZE + gapE * e : TILE, mode === 'cube' ? 0 : -SIZE / 2 - gapE * e / 2));
    totalLab.show(s < 0.02);
    totalLab.text = `(${a} + ${b})${mode === 'cube' ? '³' : '²'} = ${flat.known ? st.res.total : '?'}`;
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.binom3d = function (init) {
  const flat = window.Sims.binom(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { hint.textContent = T(STR.view); schemTitle.textContent = T(STR.schem[flat.state.mode]); };
  return {
    get state() { return flat.state; },
    get flat() { return flat; },
    mount(stage, controls, api) {
      stage.classList.add('stage-3d');
      const benchEl = el('div', { class: 'bench' });
      const schem = el('div', { class: 'schematic' });
      schemTitle = el('div', { class: 'schematic-title' });
      const schemBody = el('div', { class: 'schematic-body' });
      schem.append(schemTitle, schemBody);
      hint = el('div', { class: 'bench-hint' });
      resetBtn = el('button', { type: 'button', class: 'bench-btn', onclick: () => view && view.bench.resetView() });
      benchEl.append(hint, resetBtn);
      const foot = el('div', { class: 'stage-foot' });
      foot.append(schem, controls);
      stage.append(benchEl, foot);
      flat.mount(schemBody, controls, { changed: () => { labels(); if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat);
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); labels(); if (view) view.sync(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
