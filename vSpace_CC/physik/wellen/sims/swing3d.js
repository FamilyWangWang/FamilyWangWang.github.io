/* Schwingungen & Wellen – 3D thread pendulum (ES module). A stand with a boom, a clamp (pivot) with a protractor
   behind it, a thread and a brass bob, and a light gate on a post at the bob's lowest point wired to a stopwatch box.
   Pull the bob aside (vertical drag) and let go: it swings and the timing starts. Click the clamp to change the length
   (25 → 50 → 75 → 100 cm), click the resting bob to change its mass. 1 m = 3 scene units; the bob is drawn larger
   than a real 50–200 g brass bob so it can be seen. Physics, controls and graph from sims/swing.js.
   Registers window.Sims.swing3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { makeGate } from '../../mechanik/sims/mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Pendelkörper zur Seite ziehen und loslassen · Klick auf die Klemme: Länge · Klick auf den Körper: anhalten / Masse · sonst ziehen: drehen', zh: '把摆球拉向一边再松开 · 点击夹子：摆长 · 点击摆球：停下 / 换质量 · 拖动其他地方：旋转视角', en: 'Pull the bob aside and let go · click the clamp: length · click the bob: stop / mass · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Diagramm', zh: '图像', en: 'Graph' },
  watch: { de: 'Stoppuhr', zh: '秒表', en: 'stopwatch' }
};
const S = 3, PY = 3.75, PX = 0;      // scene units per metre, pivot height / x
const BOB_R = { 50: 0.09, 100: 0.11, 200: 0.14 };

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  dark:  new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.45, metalness: 0.2 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.9, roughness: 0.25 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc9a04a, metalness: 0.85, roughness: 0.3 }),
  thread:new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.8 })
};
function protractorTex() {
  return makeCanvasTexture(512, 300, (c, w) => {
    const cx = w / 2, cy = 20, R = 250;
    c.fillStyle = 'rgba(255,255,255,0.82)'; c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, R, Math.PI * (0.5 - 0.25), Math.PI * (0.5 + 0.25)); c.closePath(); c.fill();
    c.strokeStyle = '#1d1f22'; c.fillStyle = '#1d1f22'; c.font = '700 22px "Segoe UI", Arial, sans-serif'; c.textAlign = 'center';
    for (let d = -40; d <= 40; d += 1) {
      const a = Math.PI / 2 + d * Math.PI / 180, L = d % 10 === 0 ? 36 : d % 5 === 0 ? 24 : 12;
      c.lineWidth = d % 5 === 0 ? 3 : 1.5;
      c.beginPath(); c.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); c.lineTo(cx + Math.cos(a) * (R - L), cy + Math.sin(a) * (R - L)); c.stroke();
      if (d % 10 === 0) c.fillText(String(Math.abs(d)), cx + Math.cos(a) * (R - 54), cy + Math.sin(a) * (R - 54) + 8);
    }
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.6, 3.1, 9.4), target: new THREE.Vector3(0.3, 2.1, 0),
    fov: 34, minDistance: 3, maxDistance: 20, designAspect: 1.6, maxPolar: 1.5
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);

  /* stand */
  const base = mesh(new RoundedBoxGeometry(1.4, 0.1, 1.0, 2, 0.03), M.dark); base.position.set(-1.0, 0.05, 0);
  const rod = mesh(new THREE.CylinderGeometry(0.05, 0.05, PY + 0.25, 16), M.steel); rod.position.set(-1.3, (PY + 0.25) / 2, 0);
  const arm = mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.45, 12), M.steel); arm.rotation.z = Math.PI / 2; arm.position.set(-0.6, PY + 0.05, 0);
  const muff = mesh(new RoundedBoxGeometry(0.18, 0.18, 0.18, 2, 0.03), M.dark); muff.position.set(-1.3, PY + 0.05, 0);
  scene.add(base, rod, arm, muff);
  const clamp = new THREE.Group();
  const cb = mesh(new RoundedBoxGeometry(0.22, 0.2, 0.2, 2, 0.03), M.dark); cb.position.y = 0.05;
  const cgrip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 0.4), new THREE.MeshBasicMaterial({ visible: false }));
  clamp.add(cb, cgrip);
  clamp.position.set(PX, PY, 0);
  scene.add(clamp);
  const clampLab = bench.label(clamp, { offset: new THREE.Vector3(-0.6, -0.22, 0) });
  bench.pickable(clamp, () => flat.nextL(), { isEnabled: () => !locked('l') });
  const prot = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2 * 300 / 512), new THREE.MeshBasicMaterial({ map: protractorTex(), transparent: true, depthWrite: false }));
  prot.position.set(PX, PY - 1.1 * 300 / 512 + 0.04, -0.12);
  scene.add(prot);

  /* thread and bob */
  const pend = new THREE.Group();
  pend.position.set(PX, PY, 0);
  const thread = mesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 6), M.thread, { cast: false });
  const bob = new THREE.Group();
  const ball = mesh(new THREE.SphereGeometry(1, 28, 20), M.brass);
  const hook = mesh(new THREE.TorusGeometry(0.03, 0.008, 6, 14), M.steel); hook.rotation.y = Math.PI / 2;
  const bgrip = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
  bob.add(ball, hook, bgrip);
  pend.add(thread, bob);
  scene.add(pend);
  const bobLab = bench.label(bob, { offset: new THREE.Vector3(0.0, -0.45, 0) });
  let moved = false;
  bench.draggable(bob, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: () => { moved = false; },
    onDrag: p => {
      const dx = p.x - PX, dy = PY - p.y;
      if (dy <= 0.05) return;
      const deg = Math.abs(Math.atan2(dx, dy)) * 180 / Math.PI;
      if (!moved && deg < 3) return;
      moved = true;
      flat.setAmp(Math.max(5, deg));
    },
    onDragEnd: () => { if (moved) flat.release(); else if (flat.state.phase === 'swing') flat.hold(); else flat.nextMass(); },
    isEnabled: () => !locked('amp') || !locked('run')
  });

  /* light gate on a post + stopwatch box */
  const gate = makeGate(0.7, 0.55, 0.3);
  const post = mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 10), M.steel);
  const gfoot = mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.05, 20), M.dark);
  gfoot.position.set(PX, 0.025, 0);
  scene.add(gate, post, gfoot);
  const watch = new THREE.Group();
  const wb = mesh(new RoundedBoxGeometry(1.5, 0.6, 0.9, 3, 0.06), new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.5 }));
  wb.position.y = 0.3;
  const wt = makeCanvasTexture(512, 200, () => {});
  const wl = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.5), new THREE.MeshBasicMaterial({ map: wt, toneMapped: false }));
  wl.position.set(0, 0.32, 0.455);
  watch.add(wb, wl);
  watch.position.set(2.2, 0, 0.4);
  watch.rotation.y = -0.35;
  scene.add(watch);
  const watchLab = bench.label(watch, { offset: new THREE.Vector3(0, 0.95, 0) });
  let wire = null;

  let shown = '';
  function drawWatch(v, n, done) {
    const key = v.toFixed(2) + '|' + n + '|' + done + I18N.locale;
    if (key === shown) return;
    shown = key;
    const c = wt.image.getContext('2d');
    c.fillStyle = '#1d2a1a'; c.fillRect(0, 0, 512, 200);
    c.fillStyle = done ? '#ffd36a' : '#7dff6a'; c.textBaseline = 'middle';
    c.font = '700 100px "Consolas", "Courier New", monospace'; c.textAlign = 'right'; c.fillText(I18N.num(v, 2), 420, 92);
    c.font = '700 54px "Segoe UI", Arial, sans-serif'; c.textAlign = 'left'; c.fillText('s', 436, 100);
    c.font = '600 38px "Segoe UI", Arial, sans-serif'; c.fillStyle = '#7dff6a'; c.fillText(`n = ${n} / 10`, 30, 168);
    wt.needsUpdate = true;
  }

  let layoutL = null;
  function relayout() {
    const st = flat.state;
    if (layoutL === st.l) return;
    layoutL = st.l;
    const yLow = PY - st.l * S;
    // fork upside down: the beam crosses the bob's lowest point, the bridge sits below the bob
    gate.rotation.x = Math.PI;
    gate.position.set(PX, yLow + 0.3, 0);
    const hPost = Math.max(0.05, yLow - 0.32);
    post.scale.y = hPost;
    post.position.set(PX, hPost / 2, 0);
    scene.updateMatrixWorld(true);
    if (wire) { scene.remove(wire); wire.geometry.dispose(); }
    const a = new THREE.Vector3(PX, yLow - 0.25, 0.4), b = watch.localToWorld(new THREE.Vector3(-0.6, 0.2, 0));
    wire = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, a.clone().add(new THREE.Vector3(0.2, 0.2, 0.2)), new THREE.Vector3(1.2, 0.05, 0.8), b], false, 'centripetal'), 60, 0.02, 6), M.dark);
    scene.add(wire);
  }

  bench.onFrame(() => {
    const st = flat.state;
    const L = st.l * S, r = BOB_R[st.m];
    pend.rotation.z = st.phi;
    thread.scale.y = L - r;
    thread.position.y = -(L - r) / 2;
    bob.position.y = -L;
    ball.scale.setScalar(r);
    hook.position.y = r + 0.01;
    // the gate is blocked while the bob is in the beam
    const x = Math.sin(st.phi) * L;
    gate.userData.setBlocked(Math.abs(x) < r);
    const m = st.meas;
    const v = !m || m.t0 == null ? 0 : m.t10 != null ? m.t10 : st.t - m.t0;
    drawWatch(v, m && m.t0 != null ? Math.min(10, Math.floor(m.n / 2)) : 0, !!(m && m.t10 != null));
  });

  function sync() {
    const st = flat.state;
    relayout();
    clampLab.text = `l = ${I18N.num(st.l * 100, 0)} cm`;
    bobLab.text = `${st.m} g`;
    const m = st.meas;
    watchLab.text = `${T(STR.watch)}: 10 T` + (m && m.t10 != null ? ` = ${I18N.num(m.t10, 2)} s` : '');
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.swing3d = function (init) {
  const flat = window.Sims.swing(init);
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
      hint.textContent = T(STR.view);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      schemTitle.textContent = T(STR.schem);
      if (view) view.sync();
    }
  };
};
