/* Mechanik – 3D pressure (ES module).
   A block of soft foam on the table; iron blocks stand on it and press a dent into its top (a subdivided plane whose
   vertices are pushed down under the footprint). Spare blocks lie next to the foam. Clicking the stack turns it
   onto the next face; clicking a spare block stacks it on top. Physics, controls and 2D from sims/pressure.js.
   Registers window.Sims.pressure3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { mesh } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Klick auf den Quader: drehen · Klick auf einen Quader daneben: draufstellen · ziehen: Ansicht drehen', zh: '点击铁块：换一个面 · 点击旁边的铁块：叠放上去 · 拖动：旋转视角', en: 'Click the block: turn it · click a block beside: stack it · drag: rotate view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Druck und Eindrucktiefe', zh: '压强与凹陷深度', en: 'Pressure and depth of the dent' }
};

const U = 0.1;                    // units per cm
const FW = 2.6, FD = 1.8, FH = 0.6;    // foam 26 cm × 18 cm × 6 cm
const FX = -0.4;                  // foam centre x
const MM = 0.01;                  // units per mm; the dent is drawn 1.6 × deeper to be visible
const DENT_SCALE = 1.6;

function foamTex() {
  return makeCanvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#f2d36b'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      const r = Math.random() * 2.2;
      c.fillStyle = `rgba(150,110,20,${0.12 + Math.random() * 0.2})`;
      c.beginPath(); c.arc(Math.random() * w, Math.random() * h, r, 0, Math.PI * 2); c.fill();
    }
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.6, 4.3, 7.6), target: new THREE.Vector3(0.2, 1.35, 0),
    fov: 34, minDistance: 3.5, maxDistance: 18, designAspect: 1.5, exposure: 1.0
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  // foam: sides as an open box, top as a subdivided plane
  const tex = foamTex();
  const foamMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 1.0 });
  const body = mesh(new THREE.BoxGeometry(FW, FH, FD), [foamMat, foamMat, new THREE.MeshBasicMaterial({ visible: false }), foamMat, foamMat, foamMat]);
  body.position.set(FX, FH / 2, 0);
  const topGeo = new THREE.PlaneGeometry(FW, FD, 104, 72);
  topGeo.rotateX(-Math.PI / 2);
  const base = topGeo.attributes.position.array.slice();
  const top = mesh(topGeo, foamMat);
  top.position.set(FX, FH, 0);
  scene.add(body, top);

  // iron blocks (10 × 5 × 2.5 cm), geometry along x = 10, z = 5, y = 2.5 cm
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x5b636c, metalness: 0.75, roughness: 0.38 });
  const makeBlock = () => mesh(new RoundedBoxGeometry(1.0, 0.25, 0.5, 2, 0.02), ironMat);
  const stack = new THREE.Group();
  const stackBlocks = [0, 1, 2].map(() => { const b = makeBlock(); stack.add(b); return b; });
  scene.add(stack);
  const spares = [0, 1].map(i => {
    const b = makeBlock();
    b.position.set(1.9, 0.125, -0.45 + i * 0.75);
    b.rotation.y = 0.15 - i * 0.2;
    scene.add(b);
    return b;
  });
  bench.pickable(stack, () => flat.turn(), { isEnabled: () => !flat.state.locked.includes('face') });
  spares.forEach(b => bench.pickable(b, () => flat.setN(flat.state.n + 1), { isEnabled: () => !flat.state.locked.includes('n') }));

  const dLab = bench.label(new THREE.Vector3(FX - FW / 2 + 0.3, FH, FD / 2), { offset: new THREE.Vector3(0, 0.05, 0), className: 'is-mark' });
  const aLab = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0, 0.25, 0) });

  let shownD = 0, key = '';
  function dent(d, f) {
    // push the top vertices down under the footprint (a × b cm) with a soft edge
    const pos = topGeo.attributes.position;
    const a = f.a / 2 * U, b = f.b / 2 * U, depth = d * MM * DENT_SCALE;
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3], z = base[i * 3 + 2];
      const ox = Math.max(0, Math.abs(x) - a), oz = Math.max(0, Math.abs(z) - b);
      const out = Math.hypot(ox, oz);
      pos.array[i * 3 + 1] = -depth * Math.exp(-((out / 0.14) ** 2));
    }
    pos.needsUpdate = true;
    topGeo.computeVertexNormals();
  }

  bench.onFrame(dt => {
    const st = flat.state, r = st.res, f = flat.FACES[st.face];
    shownD += (r.d - shownD) * Math.min(1, dt * 7);
    if (Math.abs(r.d - shownD) < 0.01) shownD = r.d;
    const k = st.face + st.n + ':' + shownD.toFixed(3);
    if (k === key) return;
    key = k;
    dent(shownD, f);
    const sink = shownD * MM * DENT_SCALE;
    // orient the blocks so that the chosen face is down
    stackBlocks.forEach((b, i) => {
      if (st.face === 'large') b.rotation.set(0, 0, 0);
      else if (st.face === 'medium') b.rotation.set(Math.PI / 2, 0, 0);        // 10 cm along x, 2.5 cm along z, 5 cm high
      else b.rotation.set(0, Math.PI / 2, Math.PI / 2);                        // 5 cm along x, 2.5 cm along z, 10 cm high
      b.position.set(0, (i + 0.5) * f.h * U, 0);
      b.visible = true;
    });
    stack.position.set(FX, FH - sink, 0);
    aLab.retarget(new THREE.Vector3(FX, FH - sink + st.n * f.h * U, 0));
  });

  function sync() {
    const st = flat.state, r = st.res;
    stackBlocks.forEach((b, i) => b.traverse(o => o.layers.set(i < st.n ? 0 : 1)));
    spares.forEach((b, i) => b.traverse(o => o.layers.set(i < 3 - st.n ? 0 : 1)));
    dLab.text = `d = ${I18N.num(r.d, 1)} mm`;
    aLab.text = `p = ${I18N.num(r.p, 2)} N/cm²`;
    key = '';
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.pressure3d = function (init) {
  const flat = window.Sims.pressure(init);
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
