/* Elektrik – 3D board for AND / OR circuits and two-way switching (ES module). Logic and 2D view from
   sims/logic.js. A wooden board with a 4.5 V flat battery, two lever switches (click them) and a lamp in a socket
   that really glows; the wires are laid out like the circuit diagram. Registers window.Sims.logic3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Schalter anklicken · sonst ziehen: drehen', zh: '点击开关 · 拖动其他地方：旋转视角', en: 'Click a switch · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Schaltplan', zh: '电路图', en: 'Circuit diagram' }
};
const Y = 0.06;

function mesh(geo, mat, { cast = true, receive = true } = {}) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = receive; return m; }
function box(w, h, d, mat, r = 0.02) { return mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat); }
const M = {
  board: new THREE.MeshStandardMaterial({ color: 0xcaa774, roughness: 0.7 }),
  batt: new THREE.MeshStandardMaterial({ color: 0x2c63b8, roughness: 0.5 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc9a444, metalness: 0.85, roughness: 0.3 }),
  lever: new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.45 }),
  wire: new THREE.MeshStandardMaterial({ color: 0xd84315, roughness: 0.6 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, roughness: 0.05, emissive: 0xffd27a, emissiveIntensity: 0 })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 2.3, 2.6), target: new THREE.Vector3(0, 0.1, 0),
    fov: 36, minDistance: 1.5, maxDistance: 8, designAspect: 1.6, maxPolar: 1.35
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);
  const board = box(2.6, 0.06, 1.6, M.board, 0.01); board.position.y = 0.03; scene.add(board);
  // battery (bottom middle), lamp (right)
  const batt = box(0.5, 0.18, 0.2, M.batt, 0.02); batt.position.set(0, Y + 0.09, 0.55); scene.add(batt);
  const battLab = bench.label(batt, { offset: new THREE.Vector3(0, 0.22, 0) });
  const lamp = new THREE.Group(); lamp.position.set(1.0, Y, 0.0);
  const sock = mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.1, 20), M.dark); sock.position.y = 0.05;
  const bulb = mesh(new THREE.SphereGeometry(0.09, 24, 16), M.glass, { cast: false }); bulb.position.y = 0.19;
  const fil = mesh(new THREE.TorusGeometry(0.03, 0.004, 6, 16, Math.PI), new THREE.MeshBasicMaterial({ color: 0x553311 })); fil.position.y = 0.18;
  const light = new THREE.PointLight(0xffd27a, 0, 3); light.position.y = 0.25;
  lamp.add(sock, bulb, fil, light); scene.add(lamp);
  // switches
  function makeSwitch() {
    const g = new THREE.Group();
    const base = box(0.22, 0.04, 0.18, M.dark, 0.01); base.position.y = 0.02;
    const pivot = new THREE.Group(); pivot.position.set(-0.07, 0.05, 0);
    const lv = mesh(new THREE.BoxGeometry(0.16, 0.015, 0.03), M.lever); lv.position.x = 0.08; pivot.add(lv);
    const c1 = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.03, 10), M.brass); c1.position.set(-0.07, 0.05, 0);
    const c2 = c1.clone(); c2.position.set(0.08, 0.05, 0.06);
    const c3 = c1.clone(); c3.position.set(0.08, 0.05, -0.06);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.25, 0.3), new THREE.MeshBasicMaterial({ visible: false }));
    g.add(base, pivot, c1, c2, c3, grip); g.userData = { pivot, c2, c3, grip };
    scene.add(g);
    return g;
  }
  const S = [makeSwitch(), makeSwitch()];
  S.forEach((s, i) => bench.pickable(s.userData.grip, () => flat.flip(i + 1), { isEnabled: () => !locked('s' + (i + 1)) }));
  const sLabs = S.map((s, i) => { const l = bench.label(s, { offset: new THREE.Vector3(0, 0.22, 0) }); l.text = `S${i + 1}`; return l; });
  let wires = [], builtMode = '';
  function wire(pts) {
    const v = pts.map(([x, z]) => new THREE.Vector3(x, Y + 0.012, z));
    const path = new THREE.CurvePath();
    for (let i = 0; i < v.length - 1; i++) path.add(new THREE.LineCurve3(v[i], v[i + 1]));
    const m = mesh(new THREE.TubeGeometry(path, 16 * v.length, 0.012, 6, false), M.wire, { receive: false });
    scene.add(m); wires.push(m);
  }
  function layout(m) {
    wires.forEach(w => { scene.remove(w); w.geometry.dispose(); }); wires = [];
    const bl = -0.25, br = 0.25, bz = 0.55;
    if (m === 'and') {
      S[0].position.set(-0.45, Y, -0.45); S[1].position.set(0.25, Y, -0.45);
      wire([[bl, bz], [-1.0, bz], [-1.0, -0.45], [-0.52, -0.45]]);
      wire([[-0.37, -0.45], [0.18, -0.45]]);
      wire([[0.33, -0.45], [1.0, -0.45], [1.0, -0.05]]);
      wire([[br, bz], [1.0, bz], [1.0, 0.05]]);
    } else if (m === 'or') {
      S[0].position.set(0, Y, -0.6); S[1].position.set(0, Y, -0.15);
      wire([[bl, bz], [-1.0, bz], [-1.0, -0.38], [-0.5, -0.38]]);
      wire([[-0.5, -0.6], [-0.5, -0.15]]); wire([[-0.5, -0.6], [-0.07, -0.6]]); wire([[-0.5, -0.15], [-0.07, -0.15]]);
      wire([[0.08, -0.6], [0.5, -0.6], [0.5, -0.15], [0.08, -0.15]]);
      wire([[0.5, -0.38], [1.0, -0.38], [1.0, -0.05]]);
      wire([[br, bz], [1.0, bz], [1.0, 0.05]]);
    } else {
      S[0].position.set(-0.6, Y, -0.4); S[1].position.set(0.45, Y, -0.4); S[1].rotation.y = Math.PI;
      wire([[bl, bz], [-1.0, bz], [-1.0, -0.4], [-0.67, -0.4]]);
      wire([[-0.52, -0.46], [0.37, -0.46]]); wire([[-0.52, -0.34], [0.37, -0.34]]);
      wire([[0.52, -0.4], [1.0, -0.4], [1.0, -0.05]]);
      wire([[br, bz], [1.0, bz], [1.0, 0.05]]);
    }
    if (m !== 'toggle') S[1].rotation.y = 0;
  }

  function sync() {
    const st = flat.state;
    if (builtMode !== st.mode) { builtMode = st.mode; layout(st.mode); }
    [st.s1, st.s2].forEach((v, i) => {
      const u = S[i].userData;
      if (st.mode === 'toggle') { u.c3.visible = true; u.pivot.rotation.set(0, (v ? 0.38 : -0.38) * (i === 1 ? -1 : 1), 0); }   // S2 is turned round
      else { u.c3.visible = false; u.c2.position.z = 0; u.pivot.rotation.set(0, 0, v ? 0 : 0.6); }
      if (st.mode === 'toggle') u.c2.position.z = 0.06;
    });
    M.glass.emissiveIntensity = st.lamp ? 2.2 : 0; light.intensity = st.lamp ? 1.6 : 0;
    fil.material.color.set(st.lamp ? 0xfff1b0 : 0x553311);
    battLab.text = `${I18N.num(4.5, 1)} V`;
    sLabs.forEach((l, i) => { l.text = `S${i + 1}`; });
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.logic3d = function (init) {
  const flat = window.Sims.logic(init);
  let view = null, hint, resetBtn, schemTitle;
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
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      hint.textContent = T(STR.view); schemTitle.textContent = T(STR.schem);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
