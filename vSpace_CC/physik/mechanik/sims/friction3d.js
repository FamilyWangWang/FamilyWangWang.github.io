/* Mechanik – 3D friction (ES module).
   A long board (wood, sandpaper or smooth plastic) with a wooden block, optional 200 g weights on top and round
   rods underneath. A spring balance lies horizontally at the hook of the block; dragging it pulls the block.
   Physics, controls and 2D graph from sims/friction.js. Registers window.Sims.friction3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture, woodTexture } from '../../../shared/bench3d.js';
import { MAT, mesh, makeMeter, setMeterRange, setMeterExt } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Kraftmesser ziehen: Klotz ziehen · sonst ziehen: drehen · Scrollen: zoomen', zh: '拖动测力计：拉木块 · 拖动其他地方：旋转视角 · 滚轮：缩放', en: 'Drag the spring balance: pull the block · drag elsewhere: rotate · scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Kraft-Weg-Diagramm', zh: '力–距离图像', en: 'Force–distance graph' }
};

const U = 0.1;
const TOP = 0.32;          // top surface of the board
const X0 = -3.6;           // centre of the block at the start
const MS = 0.62;

function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

function sandTex() {
  return makeCanvasTexture(1024, 256, (c, w, h) => {
    c.fillStyle = '#6e5a3c'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 26000; i++) {
      const v = 60 + Math.random() * 110;
      c.fillStyle = `rgb(${v + 20},${v},${v - 30})`;
      c.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
    }
  });
}
function plasticTex() {
  return makeCanvasTexture(512, 128, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0, '#eef2f5'); gr.addColorStop(1, '#dfe6ec');
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(-1.7, 3.8, 6.1), target: new THREE.Vector3(-2.0, 0.45, 0),
    fov: 34, minDistance: 4, maxDistance: 20, designAspect: 1.6, exposure: 1.0
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  // board with interchangeable top
  const side = new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.6 });
  const tops = {
    wood: new THREE.MeshStandardMaterial({ map: woodTexture(), color: 0xb98a5a, roughness: 0.55 }),
    sand: new THREE.MeshStandardMaterial({ map: sandTex(), roughness: 0.95 }),
    plastic: new THREE.MeshStandardMaterial({ map: plasticTex(), roughness: 0.15, metalness: 0.0 })
  };
  const boardMats = [side, side, tops.wood, side, side, side];
  const board = mesh(new THREE.BoxGeometry(9.0, 0.16, 1.5), boardMats);
  board.position.set(-0.2, TOP - 0.08, 0);
  const stop = mesh(new RoundedBoxGeometry(0.2, 0.3, 1.5, 2, 0.03), side);
  stop.position.set(-4.6, TOP + 0.05, 0);
  scene.add(board, stop);
  // start mark
  const mark = mesh(new THREE.BoxGeometry(0.03, 0.005, 1.5), new THREE.MeshStandardMaterial({ color: 0xc0392b }), { cast: false });
  scene.add(mark);

  // block 10 × 6 × 4 cm with a hook on the right
  const blockG = new THREE.Group();
  const blockMat = new THREE.MeshStandardMaterial({ map: woodTexture(), color: 0xffe2b0, roughness: 0.55 });
  const block = mesh(new RoundedBoxGeometry(1.0, 0.4, 0.6, 2, 0.02), blockMat);   // large face down
  blockG.add(block);
  const hook = mesh(new THREE.TorusGeometry(0.05, 0.013, 8, 16), MAT.steel);
  blockG.add(hook);
  const weights = [];
  for (let i = 0; i < 2; i++) {
    const w = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 28), MAT.brass);
    blockG.add(w); weights.push(w);
  }
  scene.add(blockG);
  // round rods
  const rods = [-0.35, 0, 0.35].map(x => {
    const r = mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.35, 16), new THREE.MeshStandardMaterial({ color: 0xcfae7a, roughness: 0.5 }));
    r.rotation.x = Math.PI / 2;
    r.userData.dx = x;
    scene.add(r);
    return r;
  });

  // spring balance, lying horizontally
  const meterG = new THREE.Group();
  const meter = makeMeter();
  meter.scale.setScalar(MS);
  meterG.add(meter);
  meterG.rotation.z = -Math.PI / 2;
  scene.add(meterG);
  const fLab = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0, 0.35, 0), className: 'is-mark' });

  let h0 = 0, x0 = 0;
  bench.draggable(meterG, {
    planeY: TOP + 0.3,
    onDragStart: p => { h0 = flat.state.hand; x0 = p.x; },
    onDrag: p => flat.pullTo(Math.round((h0 + (p.x - x0) / U) * 2) / 2),
    isEnabled: () => !flat.state.locked.includes('hand')
  });

  let shownB = 0, ext = 0;
  bench.onFrame(dt => {
    const st = flat.state, r = st.res;
    shownB += (r.block - shownB) * Math.min(1, dt * 12);
    if (Math.abs(r.block - shownB) < 0.01) shownB = r.block;
    const wantExt = Math.min(1.08, r.F / r.range);
    ext += (wantExt - ext) * Math.min(1, dt * 12);
    if (Math.abs(wantExt - ext) < 1e-4) ext = wantExt;
    setMeterExt(meter, ext);

    const small = st.face === 'small';
    const lift = st.roll ? 0.12 : 0;
    const hgt = small ? 0.6 : 0.4;
    block.rotation.x = small ? Math.PI / 2 : 0;
    const bx = X0 + shownB * U;
    blockG.position.set(bx, TOP + lift + hgt / 2, 0);
    hook.position.set(0.55, 0, 0);
    weights.forEach((w, i) => w.position.set(0, hgt / 2 + 0.08 + i * 0.165, 0));
    rods.forEach(rd => {
      rd.position.set(bx + rd.userData.dx, TOP + 0.06, 0);
      rd.rotation.y = 0;
      rd.rotation.z = 0;
      rd.rotation.set(Math.PI / 2, -shownB * U / 0.06 * 0.5, 0, 'XYZ');
    });
    // meter: hook at the block hook, body to the right
    const hx = bx + 0.6, hy = TOP + lift + hgt / 2;
    meterG.position.set(hx + (2.53 + ext) * MS, hy, 0);
    fLab.retarget(new THREE.Vector3(hx + 1.4 * MS, hy + 0.1, 0));
  });

  function sync() {
    const st = flat.state, r = st.res;
    setMeterRange(meter, r.range);
    boardMats[2] = tops[st.surf];
    board.material = boardMats.slice();
    weights.forEach((w, i) => setOn(w, i < st.nW));
    rods.forEach(rd => setOn(rd, st.roll));
    mark.position.set(X0 - 0.5, TOP + 0.003, 0);
    fLab.text = `${I18N.num(r.F, 2)} N`;
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.friction3d = function (init) {
  const flat = window.Sims.friction(init);
  let view = null, hint, resetBtn, schemTitle;
  return {
    get state() { return flat.state; },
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
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      hint.textContent = T(STR.view);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      schemTitle.textContent = T(STR.schem);
      if (view) view.sync();
    }
  };
};
