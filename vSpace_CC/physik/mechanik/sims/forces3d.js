/* Mechanik – 3D bench for recognising forces (ES module). Physics and 2D view from sims/forces.js.
   move  : a smooth white board on the table (1 cm = 0.06 units), a steel ball, a bar magnet or a wooden block;
           click the ball to start it. A small stick shows the tap in 'push' and 'side'.
   deform: a stand with a coil spring, a foam cube and a ball of modelling clay; click the weight to put it on or
           take it off. Registers window.Sims.forces3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  move:   { de: 'Kugel anklicken: anstoßen · sonst ziehen: drehen', zh: '点击小球：推动 · 拖动其他地方：旋转视角', en: 'Click the ball: start it · drag elsewhere: rotate' },
  deform: { de: 'Wägestück anklicken: auflegen / wegnehmen · sonst ziehen: drehen', zh: '点击砝码：放上 / 拿走 · 拖动其他地方：旋转视角', en: 'Click the weight: put on / take off · drag elsewhere: rotate' },
  reset:  { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem:  { move: { de: 'Von oben', zh: '俯视图', en: 'From above' }, deform: { de: 'Seitenansicht', zh: '侧视图', en: 'Side view' } }
};
const U = 0.06, BY = 0.04;

function mesh(geo, mat, { cast = true, receive = true } = {}) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = receive; return m; }
function box(w, h, d, mat, r = 0.02) { return mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat); }
const M = {
  board: new THREE.MeshStandardMaterial({ color: 0xf1f1ee, roughness: 0.35 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xd0d5da, metalness: 0.95, roughness: 0.15 }),
  red: new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.45 }),
  green: new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.45 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x9a6a3a, roughness: 0.7 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 }),
  weight: new THREE.MeshStandardMaterial({ color: 0xa7adb3, metalness: 0.8, roughness: 0.3 }),
  foam: new THREE.MeshStandardMaterial({ color: 0xf2d16b, roughness: 0.95 }),
  clay: new THREE.MeshStandardMaterial({ color: 0x4caf50, roughness: 0.8 }),
  trail: new THREE.LineBasicMaterial({ color: 0x2850a0 })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 2.6, 3.2), target: new THREE.Vector3(0, 0.2, 0),
    fov: 36, minDistance: 1.5, maxDistance: 10, designAspect: 1.5, maxPolar: 1.4
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);
  const G = { move: new THREE.Group(), deform: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));

  /* move */
  const board = box(flat.W * U + 0.1, 0.04, flat.H * U + 0.1, M.board, 0.01); board.position.y = 0.02;
  const ball = mesh(new THREE.SphereGeometry(1.1 * U, 24, 16), M.steel);
  const bgrip = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), new THREE.MeshBasicMaterial({ visible: false })); ball.add(bgrip);
  const magnet = new THREE.Group();
  const mN = box(3 * U, 1.5 * U, 3 * U, M.red, 0.01); mN.position.x = -1.5 * U;
  const mS = box(3 * U, 1.5 * U, 3 * U, M.green, 0.01); mS.position.x = 1.5 * U;
  magnet.add(mN, mS); magnet.position.set(0, BY + 0.75 * U, -flat.MY * U);
  const block = box(8 * U, 6 * U, 16 * U, M.wood, 0.01); block.position.set((flat.XB + 4) * U, BY + 3 * U, 0);
  const stick = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 8), M.wood); stick.rotation.z = Math.PI / 2;
  const trailGeo = new THREE.BufferGeometry(); const trail = new THREE.Line(trailGeo, M.trail);
  G.move.add(board, ball, magnet, block, stick, trail);
  bench.pickable(bgrip, () => flat.start(), { isEnabled: () => flat.state.mode === 'move' && !locked('run') && !flat.state.run });
  const speedLab = bench.label(ball, { offset: new THREE.Vector3(0, 0.25, 0) });

  /* deform */
  const foot = box(1.6, 0.05, 0.6, M.dark, 0.01); foot.position.set(-0.3, 0.025, 0);
  const post = mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.05, 10), M.steel); post.position.set(-0.9, 0.525, 0);
  const arm = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.7, 10), M.steel); arm.rotation.z = Math.PI / 2; arm.position.set(-0.6, 1.0, 0);
  const springGroup = new THREE.Group(); springGroup.position.set(-0.3, 0.98, 0);
  const foam = box(6 * U, 6 * U, 6 * U, M.foam, 0.01); foam.position.set(0.3, 0, 0);
  const clay = mesh(new THREE.SphereGeometry(2.5 * U, 24, 16), M.clay); clay.position.set(0.3, 0, 0);
  const weight = new THREE.Group();
  const wBody = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.14, 24), M.weight);
  const wHook = mesh(new THREE.TorusGeometry(0.03, 0.008, 8, 16), M.steel); wHook.position.y = 0.1;
  const wgrip = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.3, 10), new THREE.MeshBasicMaterial({ visible: false }));
  weight.add(wBody, wHook, wgrip);
  G.deform.add(foot, post, arm, springGroup, foam, clay, weight);
  bench.pickable(wgrip, () => flat.toggleLoad(), { isEnabled: () => flat.state.mode === 'deform' && !locked('load') });
  const objLab = bench.label(weight, { offset: new THREE.Vector3(0.35, 0.1, 0) });
  let springLen = -1;
  function buildSpring(len) {
    springGroup.clear();
    const pts = [], n = 16, r = 0.05;
    for (let i = 0; i <= n * 24; i++) { const a = i / 24 * 2 * Math.PI; pts.push(new THREE.Vector3(r * Math.cos(a), -len * i / (n * 24), r * Math.sin(a))); }
    springGroup.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 0.007, 6, false), M.steel));
  }

  bench.onFrame(() => {
    const st = flat.state;
    if (st.mode !== 'move') return;
    ball.position.set(st.x * U, BY + 1.1 * U, -st.y * U);
    ball.rotation.z = -st.x * U / (1.1 * U); ball.rotation.x = -st.y * U / (1.1 * U);
    const pts = st.path.map(([x, y]) => new THREE.Vector3(x * U, BY + 0.002, -y * U));
    if (pts.length > 1) { trailGeo.setFromPoints(pts); trail.visible = true; } else trail.visible = false;
    const tapX = 0;
    stick.visible = (st.scen === 'push' || st.scen === 'side') && st.run && Math.abs(st.x - tapX) < 4;
    if (st.scen === 'push') { stick.rotation.set(0, 0, Math.PI / 2); stick.position.set((st.x - 6) * U, BY + 1.1 * U, -st.y * U); }
    else { stick.rotation.set(Math.PI / 2, 0, 0); stick.position.set(st.x * U, BY + 1.1 * U, (-st.y + 6) * U); }
    speedLab.text = `${I18N.num(Math.hypot(st.vx, st.vy), 0)} cm/s`;
  });

  function sync() {
    const st = flat.state, m = st.mode;
    Object.keys(G).forEach(k => { G[k].visible = k === m; });
    speedLab.show(m === 'move'); objLab.show(m === 'deform');
    magnet.visible = st.scen === 'magnet'; block.visible = st.scen === 'block';
    if (m === 'deform') {
      const d = flat.deformCm();
      springGroup.visible = st.obj === 'spring'; foam.visible = st.obj === 'foam'; clay.visible = st.obj === 'clay';
      if (st.obj === 'spring') {
        const len = (12 + d) * 0.04;   // the spring is drawn a bit smaller (1 cm = 0.04 units) so that it fits
        if (Math.abs(len - springLen) > 1e-6) { buildSpring(len); springLen = len; }
        weight.position.set(-0.3, 0.98 - len - 0.12, 0);
        if (!st.load) weight.position.set(0.4, 0.12, 0.2);
      } else {
        const s = st.obj === 'foam' ? 6 : 5, hgt = (s - d) * U, wid = (s + d * (st.obj === 'clay' ? 1.2 : 0.2)) * U;
        const obj = st.obj === 'foam' ? foam : clay;
        if (st.obj === 'foam') { foam.scale.set(wid / (6 * U), hgt / (6 * U), wid / (6 * U)); foam.position.y = 0.05 + hgt / 2; }
        else { clay.scale.set(wid / (5 * U), hgt / (5 * U), wid / (5 * U)); clay.position.y = 0.05 + hgt / 2; }
        weight.position.set(st.load ? obj.position.x : 0.8, st.load ? 0.05 + hgt + 0.07 : 0.12, st.load ? 0 : 0.2);
      }
      objLab.text = st.load ? '2 N' : '';
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.forces3d = function (init) {
  const flat = window.Sims.forces(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { const m = flat.state.mode; hint.textContent = T(STR[m]); schemTitle.textContent = T(STR.schem[m]); };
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
