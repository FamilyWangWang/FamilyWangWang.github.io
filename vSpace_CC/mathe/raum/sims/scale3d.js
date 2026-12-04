/* Raumgeometrie – ähnliche Körper / 相似的立体 / similar solids (ES module).
   A figure made of unit cubes (shape 'cube' 1, 'L' 4, 'stairs' 6 cubes) next to the same figure enlarged by k (1…4):
   every length × k. 'cubes' shows the unit cubes (volume × k³), 'skin' the unit squares of the surface (area × k²);
   both counts come from the voxel set itself (exterior faces counted one by one).
   apply(cfg) keys: shape, k, view ('cubes' / 'skin'), hide (['A'] / ['V'] → '?'), reset, locked
   seen: '<view>-<k>' and '<shape>:<view>-<k>'
   Registers window.Sims.scale3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  shape: { de: 'Figur', zh: '图形', en: 'Figure' },
  cube: { de: 'Würfel', zh: '正方体', en: 'Cube' },
  L: { de: 'L-Form', zh: 'L 形', en: 'L shape' },
  stairs: { de: 'Treppe', zh: '台阶', en: 'Stairs' },
  k: { de: 'Vergrößerung k', zh: '放大倍数 k', en: 'Enlargement k' },
  view: { de: 'Zählen', zh: '数一数', en: 'Count' },
  cubes: { de: 'Würfel (Volumen)', zh: '小方块（体积）', en: 'Cubes (volume)' },
  skin: { de: 'Quadrate der Oberfläche', zh: '表面的小正方形', en: 'Squares of the surface' },
  head: [{ de: 'k', zh: 'k', en: 'k' }, { de: 'Kante', zh: '棱长', en: 'edge' }, { de: 'Oberfläche', zh: '表面积', en: 'surface' }, { de: 'Volumen', zh: '体积', en: 'volume' }],
  info: { de: 'k = {k}: Oberfläche {A} Quadrate ({fa}), Volumen {V} Würfel ({fv})', zh: 'k = {k}：表面积 {A} 个小正方形（{fa}），体积 {V} 个小方块（{fv}）', en: 'k = {k}: surface {A} squares ({fa}), volume {V} cubes ({fv})' },
  times: { de: '{x}-fach', zh: '{x} 倍', en: '{x} times' },
  schem: { de: 'Alle Längen mal k – was passiert mit Fläche und Volumen?', zh: '所有长度乘以 k——面积和体积会怎样？', en: 'All lengths times k – what happens to area and volume?' }
};
const SHAPES = {
  cube: [[0, 0, 0]],
  L: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0]],
  stairs: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [1, 1, 0], [0, 2, 0]]
};
/** voxels of the shape enlarged by k, and its exterior unit faces [x, y, z, axis, sign] */
export function voxels(shape, k) {
  const V = [];
  SHAPES[shape].forEach(([a, b, c]) => { for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) for (let l = 0; l < k; l++) V.push([a * k + i, b * k + j, c * k + l]); });
  const set = new Set(V.map(v => v.join(','))), F = [];
  V.forEach(v => { for (let ax = 0; ax < 3; ax++) for (const sg of [-1, 1]) { const w = v.slice(); w[ax] += sg; if (!set.has(w.join(','))) F.push([...v, ax, sg]); } });
  return { V, F };
}

function makeFlat(init) {
  const st = Object.assign({ shape: 'cube', k: 1, view: 'skin', hide: [], seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const base = sh => voxels(sh, 1);
  function compute() { see(st.view + '-' + st.k); see(st.shape + ':' + st.view + '-' + st.k); }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'scale-svg');
    stage.append(svg);
    ctl.shape = Controls.segmented({ label: () => T(STR.shape), value: st.shape, options: ['cube', 'L', 'stairs'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('shape')) { ctl.shape.set(st.shape); return; } st.shape = v; update(); } });
    ctl.view = Controls.segmented({ label: () => T(STR.view), value: st.view, options: ['skin', 'cubes'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('view')) { ctl.view.set(st.view); return; } st.view = v; update(); } });
    ctl.k = Controls.stepper({ label: () => T(STR.k), min: 1, max: 4, value: st.k, onChange: v => { if (locked('k')) { ctl.k.set(st.k); return; } st.k = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.shape.el, ctl.view.el, el('div', { class: 'lens-ctl' }, ctl.k.el), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 175');
    const b = base(st.shape), A1 = b.F.length, V1 = b.V.length, hA = st.hide.includes('A'), hV = st.hide.includes('V');
    const cx = [30, 105, 190, 280];
    STR.head.forEach((h, i) => s.txt(cx[i], 18, T(h), 11, 'middle', 'var(--muted)', 600));
    for (let k = 1; k <= 4; k++) {
      const y = 44 + (k - 1) * 32, cur = k === st.k, wt = cur ? 700 : 500, shown = k === 1 || st.seen.some(x => x.endsWith('-' + k));
      if (cur) s.el('rect', { x: 4, y: y - 20, width: 332, height: 28, rx: 5, style: 'fill:rgba(47,111,174,.12)' });
      s.txt(cx[0], y, String(k), 13, 'middle', 'var(--text)', wt);
      s.txt(cx[1], y, '× ' + k, 13, 'middle', 'var(--text)', wt);
      s.txt(cx[2], y, !shown ? '·' : hA && k > 1 ? '?' : `${A1 * k * k} (× ${k * k})`, 13, 'middle', '#c44832', wt);
      s.txt(cx[3], y, !shown ? '·' : hV && k > 1 ? '?' : `${V1 * k ** 3} (× ${k ** 3})`, 13, 'middle', '#2f6fae', wt);
    }
  }
  function update() {
    compute();
    ctl.shape.set(st.shape); ctl.shape.disable(locked('shape'));
    ctl.view.set(st.view); ctl.view.disable(locked('view'));
    ctl.k.set(st.k); ctl.k.disable(locked('k'));
    const b = base(st.shape), k = st.k, hA = st.hide.includes('A') && k > 1, hV = st.hide.includes('V') && k > 1;
    const tx = x => T(STR.times).replace('{x}', x);
    readout.textContent = T(STR.info).replace('{k}', k).replace('{A}', hA ? '?' : b.F.length * k * k).replace('{fa}', hA ? '?' : tx(k * k))
      .replace('{V}', hV ? '?' : b.V.length * k ** 3).replace('{fv}', hV ? '?' : tx(k ** 3));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['shape', 'k', 'view'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = cfg.hide ? cfg.hide.slice() : [];
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const U = 0.058;

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.05, 1.0, 1.72), target: V3(-0.04, 0.3, 0.08), fov: 34, minDistance: 0.6, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const box = new THREE.BoxGeometry(1, 1, 1), sq = new THREE.PlaneGeometry(1, 1);
  const cubesBig = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55 }), 6 * 64);
  const cubesSmall = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55 }), 6);
  const tilesBig = new THREE.InstancedMesh(sq, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, side: THREE.DoubleSide }), 24 * 16);
  const tilesSmall = new THREE.InstancedMesh(sq, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, side: THREE.DoubleSide }), 24);
  [cubesBig, cubesSmall, tilesBig, tilesSmall].forEach(m => { m.castShadow = true; m.frustumCulled = false; scene.add(m); });
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color();
  const C1 = new THREE.Color(0x5b8fd0), C2 = new THREE.Color(0x2f6fae), R1 = new THREE.Color(0xe07a5f), R2 = new THREE.Color(0xc44832);
  const ROT = [new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0)), new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)), new THREE.Quaternion()];
  let key = '';
  function fill(cubes, tiles, shape, k, x0, view) {
    const { V, F } = voxels(shape, k);
    cubes.visible = view === 'cubes'; tiles.visible = view === 'skin';
    V.forEach((v, i) => {
      mtx.compose(V3(x0 + (v[0] + 0.5) * U, (v[1] + 0.5) * U + 0.001, (v[2] + 0.5) * U), q.identity(), V3(U * 0.94, U * 0.94, U * 0.94));
      cubes.setMatrixAt(i, mtx); cubes.setColorAt(i, (v[0] + v[1] + v[2]) % 2 ? C1 : C2);
    });
    cubes.count = V.length;
    F.forEach((f, i) => {
      const p = V3(x0 + (f[0] + 0.5) * U, (f[1] + 0.5) * U + 0.001, (f[2] + 0.5) * U); p.setComponent(f[3], p.getComponent(f[3]) + f[4] * U * 0.5);
      mtx.compose(p, ROT[f[3]], V3(U * 0.92, U * 0.92, 1)); tiles.setMatrixAt(i, mtx);
      tiles.setColorAt(i, (f[0] + f[1] + f[2]) % 2 ? R1 : R2);
    });
    tiles.count = F.length;
    [cubes, tiles].forEach(m => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
  }
  function sync() {
    const st = flat.state, k2 = [st.shape, st.k, st.view].join('|');
    if (k2 === key) return; key = k2;
    fill(cubesSmall, tilesSmall, st.shape, 1, -0.52, st.view);
    fill(cubesBig, tilesBig, st.shape, st.k, -0.28, st.view);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.scale3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
