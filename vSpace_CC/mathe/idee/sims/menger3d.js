/* Mathematische Intuition – der Menger-Schwamm / 门格海绵 / the Menger sponge (ES module).
   A unit cube is cut into 27 small cubes; the middle one and the 6 face middles are taken away (20 remain).
   The same is done with each remaining cube, again and again. Level n: 20ⁿ cubes of edge 1/3ⁿ,
   volume (20/27)ⁿ → 0, surface Aₙ = 2·(20/9)ⁿ + 4·(8/9)ⁿ → ∞ (checked against a brute-force face count for n ≤ 3).
   Going up one level animates the 7·20ⁿ⁻¹ removed cubes shrinking away.
   apply(cfg) keys: n (0…3), area (show the surface column), reset, locked
   seen: 'level-1' … 'level-3' (removal finished at that level), 'area-3' (surface shown at level 3)
   Registers window.Sims.menger3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from './wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  n: { de: 'Stufe', zh: '步数', en: 'Level' },
  next: { de: '▶ Nächster Schritt', zh: '▶ 下一步', en: '▶ Next step' },
  area: { de: 'Oberfläche anzeigen', zh: '显示表面积', en: 'Show the surface area' },
  head: [{ de: 'Stufe', zh: '步数', en: 'level' }, { de: 'Würfel', zh: '小正方体', en: 'cubes' }, { de: 'Volumen', zh: '体积', en: 'volume' }, { de: 'Oberfläche', zh: '表面积', en: 'surface' }],
  info: { de: 'Stufe {n}: {N} Würfel mit Kantenlänge {a} · Volumen {V}', zh: '第 {n} 步：{N} 个棱长为 {a} 的小正方体 · 体积 {V}', en: 'Level {n}: {N} cubes of edge {a} · volume {V}' },
  infoA: { de: ' · Oberfläche {A}', zh: ' · 表面积 {A}', en: ' · surface {A}' },
  schem: { de: 'Ausgangswürfel: Kantenlänge 1, Volumen 1, Oberfläche 6', zh: '起始正方体：棱长 1，体积 1，表面积 6', en: 'Starting cube: edge 1, volume 1, surface 6' }
};
export const count = n => 20 ** n;
export const volume = n => (20 / 27) ** n;
export const surface = n => 2 * (20 / 9) ** n + 4 * (8 / 9) ** n;
const fmt = (x, d = 2) => I18N.lang === 'de' ? x.toFixed(d).replace('.', ',') : x.toFixed(d);
const fmtN = x => I18N.lang === 'de' ? x.toLocaleString('de-DE') : x.toLocaleString('en-US');

function makeFlat(init) {
  const st = Object.assign({ n: 0, t: 1, area: false, target: null, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, btnNext;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const animT = animator(st, 't', 0.8, () => update());
  // a row is shown once that level (or a higher one) has been reached
  const done = k => k === 0 || [1, 2, 3].some(j => j >= k && st.seen.includes('level-' + j));
  function compute() {
    const fin = st.t >= 0.999 && st.target == null;
    if (st.n >= 1 && fin) see('level-' + st.n);
    if (st.n === 3 && fin && st.area) see('area-3');
  }
  function goUp() { if (locked('n') || st.target != null || st.n >= 3) return; st.n++; st.t = 0; animT(1); update(); }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'menger-svg');
    stage.append(svg);
    ctl.n = Controls.stepper({ label: () => T(STR.n), min: 0, max: 3, value: st.n,
      onChange: v => { if (locked('n') || st.target != null) { ctl.n.set(st.n); return; } if (v > st.n) { st.n = v - 1; goUp(); } else { st.n = v; st.t = 1; update(); } } });
    btnNext = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: goUp });
    ctl.area = Controls.toggle({ label: () => T(STR.area), value: st.area, onChange: v => { if (locked('area')) { ctl.area.set(st.area); return; } st.area = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(el('div', { class: 'lens-ctl' }, ctl.n.el, btnNext, ctl.area.el), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 190');
    const cols = [30, 112, 206, 296];
    STR.head.forEach((h, i) => s.txt(cols[i], 18, T(h), 11, 'middle', 'var(--muted)', 600));
    for (let k = 0; k <= 4; k++) {
      const y = 46 + k * 32, inf = k === 4;
      const shown = inf ? done(3) : done(k), cur = !inf && k === st.n;
      if (cur) s.el('rect', { x: 4, y: y - 20, width: 332, height: 28, rx: 5, style: 'fill:rgba(46,138,110,.14)' });
      s.txt(cols[0], y, inf ? 'n → ∞' : String(k), 13, 'middle', 'var(--text)', cur ? 700 : 500);
      if (!shown) { [1, 2, 3].forEach(c => s.txt(cols[c], y, '·', 14, 'middle', 'var(--muted)', 500)); continue; }
      const wt = cur ? 700 : 500;
      s.txt(cols[1], y, inf ? '→ ∞' : fmtN(count(k)), 14, 'middle', 'var(--text)', wt);
      s.txt(cols[2], y, inf ? '→ 0' : fmt(volume(k)), 14, 'middle', '#2f6fae', wt);
      s.txt(cols[3], y, st.area ? (inf ? '→ ∞' : fmt(surface(k))) : '?', 14, 'middle', '#c44832', wt);
    }
  }
  function update() {
    compute();
    const busy = st.target != null;
    ctl.n.set(st.n); ctl.n.disable(locked('n') || busy);
    btnNext.textContent = T(STR.next); btnNext.disabled = locked('n') || busy || st.n >= 3;
    ctl.area.set(st.area); ctl.area.disable(locked('area'));
    const k = st.n;
    if (done(k)) {
      let r = T(STR.info).replace('{n}', k).replace('{N}', fmtN(count(k))).replace('{a}', k === 0 ? '1' : '1/' + 3 ** k).replace('{V}', fmt(volume(k)));
      if (st.area) r += T(STR.infoA).replace('{A}', fmt(surface(k)));
      readout.textContent = r;
    } else readout.textContent = '…';
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('n' in cfg) { st.n = cfg.n; st.t = 1; st.target = null; }
      if ('area' in cfg) st.area = !!cfg.area;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    finish() { if (st.target != null) { st.t = st.target; st.target = null; update(); } },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const SIZE = 0.8, CY = SIZE / 2 + 0.01;
// cells of level n as [i, j, k] on a 3ⁿ grid; removed(n) = cells taken away when going from level n−1 to n
function cells(n) {
  let list = [[0, 0, 0]];
  for (let l = 0; l < n; l++) {
    const next = [];
    list.forEach(([i, j, k]) => { for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) if ((a === 1) + (b === 1) + (c === 1) < 2) next.push([3 * i + a, 3 * j + b, 3 * k + c]); });
    list = next;
  }
  return list;
}
function removed(n) {
  const out = [];
  cells(n - 1).forEach(([i, j, k]) => { for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) if ((a === 1) + (b === 1) + (c === 1) >= 2) out.push([3 * i + a, 3 * j + b, 3 * k + c]); });
  return out;
}

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(1.25, 1.25, 1.75), target: V3(0, 0.38, 0), fov: 34, minDistance: 0.9, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const keep = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55 }), 8000);
  const gone = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: 0xc44832, roughness: 0.5, transparent: true, opacity: 0.85 }), 2800);
  keep.castShadow = true; keep.receiveShadow = true; keep.frustumCulled = gone.frustumCulled = false;
  scene.add(keep, gone);
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color();
  const cA = new THREE.Color(0x2e8a6e), cB = new THREE.Color(0xe0d3a6);
  const cache = {};
  const get = (key, f) => cache[key] || (cache[key] = f());
  let shownN = -1;

  function place(mesh, list, n, scale, colour) {
    const S = 3 ** n, a = SIZE / S;
    list.forEach(([i, j, k], idx) => {
      const p = V3((i + 0.5) * a - SIZE / 2, CY + (j + 0.5) * a - SIZE / 2, (k + 0.5) * a - SIZE / 2);
      const s = a * scale;
      mtx.compose(p, q, V3(s, s, s)); mesh.setMatrixAt(idx, mtx);
      if (colour) { col.copy(cA).lerp(cB, (j + 0.5) / S * 0.75); mesh.setColorAt(idx, col); }
    });
    mesh.count = list.length;
    mesh.instanceMatrix.needsUpdate = true;
    if (colour && mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }
  function sync() {
    const st = flat.state, n = st.n;
    if (shownN !== n) { place(keep, get('k' + n, () => cells(n)), n, n === 0 ? 1 : 0.995, true); shownN = n; }
    const t = st.t, sm = t * t * (3 - 2 * t);
    if (n >= 1 && t < 0.999) { place(gone, get('r' + n, () => removed(n)), n, (1 - sm) * 0.98, false); gone.visible = true; }
    else gone.visible = false;
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.menger3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
