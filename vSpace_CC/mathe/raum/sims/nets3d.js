/* Raumgeometrie – Würfelnetze in 3D (ES module). Logic, controls and 2D view from sims/nets.js.
   Six card squares lie on the table; each one hangs on a hinge at the edge it shares with the square it was reached
   from and turns up by fold · 90°. The root square stays on the table, so a real net closes into a cube on it.
   Numbers (die net) are printed on both sides so they can be read flat and folded. Registers window.Sims.nets3d(init). */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · Klick auf das Netz: falten', zh: '拖动：旋转视角 · 点击展开图：折叠', en: 'Drag: rotate the view · click the net: fold' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Das Netz von oben', zh: '展开图（俯视）', en: 'The net from above' },
  cube:  { de: 'Würfel ✓', zh: '正方体 ✓', en: 'Cube ✓' },
  no:    { de: 'kein Würfel ✗', zh: '不是正方体 ✗', en: 'no cube ✗' }
};
const S = 0.5, TH = 0.012;

function faceTexture(color, num) {
  return makeCanvasTexture(256, 256, (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
    if (num) {
      g.fillStyle = '#1d2724'; g.font = '700 150px "Chakra Petch", "Inter", sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(num), w / 2, h / 2 + 8);
    }
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.35, 2.3, 2.75), target: new THREE.Vector3(0, 0.22, 0),
    fov: 34, minDistance: 2, maxDistance: 10, designAspect: 1.6, maxPolar: 1.4
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const root = new THREE.Group(); scene.add(root);
  const mark = new THREE.Object3D(); scene.add(mark);
  const verdict = bench.label(mark, { offset: new THREE.Vector3(0, 0, 0) });
  let built = null, plates = [], pivots = [];

  function build() {
    const st = flat.state, net = flat.NETS[st.net], an = flat.analyse(net);
    root.clear(); plates = []; pivots = [];
    const xs = net.cells.map(c => c[0]), ys = net.cells.map(c => c[1]);
    // centre halfway between the flat net and the root square (where the cube closes), so both stay in view
    const r0 = net.cells[net.root];
    const cx = ((Math.min(...xs) + Math.max(...xs)) / 2 + r0[0]) / 2, cy = ((Math.min(...ys) + Math.max(...ys)) / 2 + r0[1]) / 2;
    const groups = net.cells.map(() => new THREE.Group());
    net.cells.forEach((c, i) => {
      const col = flat.COLORS[i], num = net.nums ? net.nums[i] : i === net.root ? '▼' : null;
      const tex = faceTexture(col, num);
      const top = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75 });
      const side = new THREE.MeshStandardMaterial({ color: 0xf1ece0, roughness: 0.8 });
      const m = new THREE.Mesh(new THREE.BoxGeometry(S * 0.985, TH, S * 0.985), [side, side, top, top.clone(), side, side]);
      m.position.y = TH / 2; m.castShadow = true; m.receiveShadow = true;
      groups[i].add(m); plates.push(m);
      bench.pickable(m, () => { if (!flat.state.locked.includes('fold')) flat.toggle(); });
    });
    // root on the table, children hang on hinges
    const r = net.root;
    groups[r].position.set((net.cells[r][0] - cx) * S, 0.002, (net.cells[r][1] - cy) * S);
    root.add(groups[r]);
    net.cells.forEach((c, j) => {
      if (j === r) return;
      const i = an.parent[j], [dx, dy] = an.dir[j];
      const pivot = new THREE.Group();
      pivot.position.set(dx * S / 2, 0, dy * S / 2);
      const d = new THREE.Vector3(dx, 0, dy);
      pivot.userData.axis = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0, 1, 0)).normalize();
      groups[j].position.set(dx * S / 2, 0, dy * S / 2);
      pivot.add(groups[j]);
      groups[i].add(pivot);
      pivots.push(pivot);
    });
    mark.position.set((net.cells[r][0] - cx) * S, S * 1.45, (net.cells[r][1] - cy) * S);
    built = st.net;
  }

  function sync() {
    const st = flat.state;
    if (built !== st.net) build();
    const a = st.fold * Math.PI / 2;
    pivots.forEach(p => p.quaternion.setFromAxisAngle(p.userData.axis, a));
    const done = st.fold >= 0.999, dup = done ? st.res.dup : [];
    plates.forEach((m, i) => { const bad = dup.includes(i); m.material[2].color.set(bad ? 0xff8a80 : 0xffffff); m.material[3].color.set(bad ? 0xff8a80 : 0xffffff); });
    verdict.show(done);
    verdict.el.classList.toggle('is-ok', done && st.res.valid);
    verdict.text = st.res.valid ? T(STR.cube) : T(STR.no);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.nets3d = function (init) {
  const flat = window.Sims.nets(init);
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
      const foot = el('div', { class: 'stage-foot' });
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
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
