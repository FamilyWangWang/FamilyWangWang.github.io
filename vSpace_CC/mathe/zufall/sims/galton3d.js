/* Wahrscheinlichkeit – Galtonbrett in 3D (ES module). Logic, controls and chart from sims/galton.js.
   An upright wooden board with brass pegs in a triangle, a funnel on top and n + 1 bins at the bottom. Animated balls
   bounce from peg to peg along their random paths; the bins fill as columns of balls (height ∝ count, scaled to the
   fullest bin). With p = 0.7 the board is shown tilted to the right. Registers window.Sims.galton3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · Klick auf das Brett: 1 Kugel', zh: '拖动：旋转视角 · 点击板子：放 1 个球', en: 'Drag: rotate the view · click the board: 1 ball' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Verteilung auf die Fächer', zh: '各格中的分布', en: 'Distribution over the bins' }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const DX = 0.13, DY = 0.115, BIN_H = 0.42, PEG0 = 0.6, BALL = 0.024;
const M = {
  wood: new THREE.MeshStandardMaterial({ color: 0xc9a06a, roughness: 0.6 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x5c3b21, roughness: 0.6 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: 0.8, roughness: 0.3 }),
  ball: new THREE.MeshStandardMaterial({ color: 0xd8dde2, metalness: 0.9, roughness: 0.2 }),
  fill: new THREE.MeshStandardMaterial({ color: 0x9aa4ad, metalness: 0.6, roughness: 0.35 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.12, roughness: 0.05, depthWrite: false })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.25, 1.05, 2.75), target: V3(0, 0.72, 0),
    fov: 34, minDistance: 1.4, maxDistance: 8, designAspect: 1.6, maxPolar: 1.5
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const board = new THREE.Group(); scene.add(board);
  let built = 0, cols = [], hitBoard = null;
  const pegY = i => PEG0 + (flat.state.n - 1 - i) * DY;            // row i from the top
  const pegX = (i, j) => (j - i / 2) * DX;
  const binX = k => (k - flat.state.n / 2) * DX;

  function build() {
    const n = flat.state.n;
    board.clear(); cols = [];
    // large boards are scaled down as a whole so they still fit the view
    const Hn = PEG0 + (n - 1) * DY + 0.28, Wn = (n + 2) * DX;
    board.scale.setScalar(Math.min(1, 1.5 / Hn, 1.6 / Wn));
    if (hitBoard) bench.unpick(hitBoard);
    const W = (n + 2) * DX, Htop = pegY(0) + 0.28;
    const back = new THREE.Mesh(new RoundedBoxGeometry(W, Htop, 0.04, 2, 0.01), M.wood); back.position.set(0, Htop / 2, -0.04); back.receiveShadow = true;
    const foot = new THREE.Mesh(new RoundedBoxGeometry(W + 0.1, 0.04, 0.3, 2, 0.01), M.dark); foot.position.set(0, 0.02, 0.05);
    const front = new THREE.Mesh(new THREE.BoxGeometry(W, Htop, 0.005), M.glass); front.position.set(0, Htop / 2, 0.045);
    board.add(back, foot, front);
    for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.08, 10), M.brass); p.rotation.x = Math.PI / 2; p.position.set(pegX(i, j), pegY(i), 0); p.castShadow = true; board.add(p);
    }
    // funnel
    [-1, 1].forEach(s => { const f = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.012, 0.08), M.dark); f.position.set(s * 0.1, pegY(0) + 0.16, 0); f.rotation.z = s * 0.6; board.add(f); });
    // bins
    for (let k = 0; k <= n + 1; k++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.008, BIN_H, 0.08), M.dark); d.position.set(binX(k) - DX / 2, 0.04 + BIN_H / 2, 0); board.add(d); }
    for (let k = 0; k <= n; k++) { const c = new THREE.Mesh(new THREE.BoxGeometry(DX * 0.8, 1, 0.06), M.fill); c.position.set(binX(k), 0.04, 0); c.visible = false; board.add(c); cols.push(c); }
    hitBoard = back;
    bench.pickable(back, () => { if (!flat.state.locked.includes('drop')) flat.drop(1, true); });
    built = n;
  }

  // flying balls
  const flying = [];
  const pool = [];
  function spawn(paths) {
    const t0 = performance.now();
    paths.forEach((path, i) => {
      const m = pool.pop() || new THREE.Mesh(new THREE.SphereGeometry(BALL, 16, 12), M.ball);
      m.castShadow = true; m.visible = true; board.add(m);
      flying.push({ m, path, t0: t0 + i * 180 });
    });
  }
  const STEP = 0.14;
  function frame() {
    const now = performance.now(), n = flat.state.n;
    for (let f = flying.length - 1; f >= 0; f--) {
      const b = flying[f], t = (now - b.t0) / 1000;
      if (t < 0) { b.m.visible = false; continue; }
      b.m.visible = true;
      const i = Math.floor(t / STEP), u = t / STEP - i;
      let x = 0, rights = 0;
      for (let r = 0; r < Math.min(i, n); r++) rights += b.path[r];
      if (i < n) {
        const x0 = pegX(i, rights) , x1 = i + 1 < n ? pegX(i + 1, rights + b.path[i]) : binX(rights + b.path[i]);
        const y0 = pegY(i) + BALL + 0.011, y1 = i + 1 < n ? pegY(i + 1) + BALL + 0.011 : 0.3;
        x = x0 + (x1 - x0) * u;
        b.m.position.set(x, y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * 0.03, 0);
      } else {
        const fall = (t - n * STEP) / 0.25;
        b.m.position.set(binX(rights), 0.3 - Math.min(1, fall) * 0.2, 0);
        if (fall >= 1) { b.m.visible = false; board.remove(b.m); pool.push(b.m); flying.splice(f, 1); }
      }
    }
  }
  bench.onFrame(frame);

  let seenId = flat.state.dropId;
  function sync() {
    const st = flat.state;
    if (built !== st.n) { flying.forEach(b => { board.remove(b.m); pool.push(b.m); }); flying.length = 0; build(); }
    if (st.dropId !== seenId) { seenId = st.dropId; spawn(st.paths); }
    const max = Math.max(1, ...st.bins);
    cols.forEach((c, k) => { const h = st.bins[k] / max * (BIN_H - 0.04); c.visible = st.bins[k] > 0; c.scale.y = Math.max(h, 0.004); c.position.y = 0.04 + c.scale.y / 2; });
    board.rotation.z = st.p > 0.5 ? -0.12 : 0;
  }
  return { sync, bench, finish() { flying.forEach(b => { b.t0 = -1e9; }); frame(); } };
}

window.Sims = window.Sims || {};
window.Sims.galton3d = function (init) {
  const flat = window.Sims.galton(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { hint.textContent = T(STR.view); schemTitle.textContent = T(STR.schem); };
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
      const foot = el('div', { class: 'stage-foot is-wide' });
      foot.append(schem, controls);
      stage.append(benchEl, foot);
      flat.mount(schemBody, controls, { changed: () => { if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat);
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); if (view) view.sync(); },
    finish() { if (view) view.finish(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
