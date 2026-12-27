/* Schwingungen & Wellen – 3D sound-speed and echo bench (ES module). A 3 m rail with a metre scale, a sender at 0 m
   (clapper box with a loudspeaker; for ultrasound a small transducer), microphones on stands, a movable wall / curtain
   and an electronic timer. A wavefront ring travels (much slowed down) from the sender to microphone 2 or to the wall and
   back. Under water the rail lies in a long glass tank. Drag microphone 2 or the wall; click the sender to fire.
   Physics, controls and the 2D signal view from sims/echo.js. Registers window.Sims.echo3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Mikrofon 2 / Wand ziehen · Klick auf den Sender: Signal · sonst ziehen: drehen', zh: '拖动话筒 2 或墙 · 点击发声器：发出信号 · 拖动其他地方：旋转视角', en: 'Drag microphone 2 / the wall · click the sender: signal · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Signale', zh: '信号', en: 'Signals' },
  timer: { de: 'Zeitmessgerät', zh: '计时器', en: 'timer' }
};
const U = 1.3, X0 = -2.1, RY = 0.75;   // units per metre, x of 0 m, height of the sound path

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  dark:  new THREE.MeshStandardMaterial({ color: 0x24282d, roughness: 0.45 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc3c8ce, metalness: 0.9, roughness: 0.25 }),
  rail:  new THREE.MeshStandardMaterial({ color: 0xb9bfc6, metalness: 0.7, roughness: 0.35 }),
  wood:  new THREE.MeshStandardMaterial({ color: 0x8a6440, roughness: 0.6 }),
  wall:  new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.8 }),
  curtain: new THREE.MeshStandardMaterial({ color: 0x7a2e3a, roughness: 1.0, side: THREE.DoubleSide }),
  white: new THREE.MeshStandardMaterial({ color: 0xeceeef, roughness: 0.5 }),
  water: new THREE.MeshPhysicalMaterial({ color: 0x5aa8e0, transparent: true, opacity: 0.25, roughness: 0.1, depthWrite: false }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, transparent: true, opacity: 0.18, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false })
};
function scaleTex() {
  return makeCanvasTexture(2048, 96, (c, w, h) => {
    c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1d1f22'; c.font = '700 40px "Segoe UI", Arial, sans-serif';
    const px = w / 310;   // 0 … 310 cm
    for (let cm = 0; cm <= 310; cm += 5) {
      const x = cm * px, L = cm % 50 === 0 ? 54 : cm % 10 === 0 ? 34 : 18;
      c.fillRect(x - 2, 0, 4, L);
      if (cm % 50 === 0 && cm <= 300) { c.textAlign = cm === 0 ? 'left' : 'center'; c.fillText(`${cm / 100} m`, x, 90); }
    }
  });
}
function micStand() {
  const g = new THREE.Group();
  const foot = mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.04, 20), M.dark); foot.position.y = 0.02;
  const pole = mesh(new THREE.CylinderGeometry(0.02, 0.02, RY, 10), M.steel); pole.position.y = RY / 2;
  const head = mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.22, 16), M.dark); head.rotation.z = Math.PI / 2; head.position.y = RY;
  const ball = mesh(new THREE.SphereGeometry(0.06, 14, 10), M.steel); ball.position.set(-0.12, RY, 0);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.45, RY + 0.2, 0.45), new THREE.MeshBasicMaterial({ visible: false })); grip.position.y = RY / 2;
  g.add(foot, pole, head, ball, grip);
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(-2.4, 2.8, 4.9), target: new THREE.Vector3(0.2, 0.55, -0.3),
    fov: 36, minDistance: 2.5, maxDistance: 18, designAspect: 1.8, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);
  const xOf = m => X0 + m * U;

  const rail = mesh(new RoundedBoxGeometry(3.1 * U + 0.4, 0.06, 0.3, 2, 0.02), M.rail); rail.position.set(X0 + 1.55 * U, 0.03, 0.45);
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(3.1 * U, 0.2), new THREE.MeshStandardMaterial({ map: scaleTex(), roughness: 0.7 }));
  strip.rotation.x = -Math.PI / 2; strip.position.set(X0 + 1.55 * U, 0.062, 0.45);
  scene.add(rail, strip);

  // sender: clapper box with speaker, or ultrasonic transducer
  const sender = new THREE.Group();
  const box = mesh(new RoundedBoxGeometry(0.5, 0.6, 0.5, 3, 0.05), M.wood); box.position.y = 0.3 + RY - 0.3;
  const post = mesh(new THREE.CylinderGeometry(0.03, 0.03, RY - 0.3, 10), M.steel); post.position.y = (RY - 0.3) / 2;
  const cone = mesh(new THREE.CircleGeometry(0.18, 28), M.dark, { cast: false }); cone.rotation.y = Math.PI / 2; cone.position.set(0.252, RY, 0);
  const us = new THREE.Group();
  [-0.08, 0.08].forEach(z => { const c = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 18), M.steel); c.rotation.z = Math.PI / 2; c.position.set(0.29, RY, z); us.add(c); });
  sender.add(box, post, cone, us);
  sender.position.set(X0 - 0.27, 0, 0);
  scene.add(sender);
  bench.pickable(sender, () => flat.fire(), { isEnabled: () => !locked('fire') });

  const mic1 = micStand(); mic1.position.set(xOf(0) + 0.12, 0, 0);
  const mic2 = micStand();
  scene.add(mic1, mic2);
  bench.draggable(mic2, { onDrag: p => flat.setD((p.x - 0.12 - X0) / U), isEnabled: () => !locked('d') && flat.state.mode === 'speed' });
  const mic2Lab = bench.label(mic2, { offset: new THREE.Vector3(0, RY + 0.35, 0) });

  // wall / curtain
  const wall = new THREE.Group();
  const board = mesh(new RoundedBoxGeometry(0.08, 1.4, 1.4, 2, 0.02), M.wall); board.position.y = 0.72;
  const curtain = new THREE.Group();
  for (let i = 0; i < 9; i++) { const f = mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.4, 10, 1, true), M.curtain); f.position.set(0, 0.72, -0.62 + i * 0.155); curtain.add(f); }
  const foot = mesh(new THREE.BoxGeometry(0.5, 0.04, 1.2), M.dark); foot.position.y = 0.02;
  wall.add(board, curtain, foot);
  scene.add(wall);
  bench.draggable(wall, { onDrag: p => flat.setS((p.x - X0) / U), isEnabled: () => !locked('s') && flat.state.mode === 'echo' });
  const wallLab = bench.label(wall, { offset: new THREE.Vector3(0, 1.65, 0) });

  // water tank
  const tank = new THREE.Group();
  const tw = 3.4 * U, tx = X0 + 1.5 * U;
  const water = new THREE.Mesh(new THREE.BoxGeometry(tw, 1.45, 1.6), M.water); water.position.set(tx, 0.725, 0); water.renderOrder = 5;
  const glassBox = new THREE.Mesh(new THREE.BoxGeometry(tw + 0.05, 1.6, 1.65), M.glass); glassBox.position.set(tx, 0.8, 0); glassBox.renderOrder = 6;
  tank.add(water, glassBox);
  scene.add(tank);

  // timer
  const timer = new THREE.Group();
  const tb = mesh(new RoundedBoxGeometry(1.6, 0.6, 0.9, 3, 0.06), M.white); tb.position.y = 0.3;
  const tcv = makeCanvasTexture(512, 200, () => {});
  const tl = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.5), new THREE.MeshBasicMaterial({ map: tcv, toneMapped: false })); tl.position.set(0, 0.32, 0.455);
  timer.add(tb, tl);
  timer.position.set(0.2, 0, -1.6);
  scene.add(timer);
  const timerLab = bench.label(timer, { offset: new THREE.Vector3(0, 0.9, 0) });

  // travelling wavefront (two rings: out and back)
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x3d7be0, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide });
  const rings = [0, 1].map(() => { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 6, 48, Math.PI * 0.5), ringMat); r.rotation.y = 0; r.renderOrder = 7; r.visible = false; scene.add(r); return r; });

  let shown = '';
  bench.onFrame(() => {
    const st = flat.state, r = st.res;
    const echo = st.mode === 'echo';
    mic1.visible = !echo || st.sig !== 'us';
    mic1.position.set(xOf(0) + (echo ? -0.15 : 0.12), 0, echo ? 0.42 : 0);
    mic2.visible = !echo;
    mic2.position.set(xOf(st.d) + 0.12, 0, 0);
    wall.visible = echo;
    wall.position.set(xOf(st.s) + 0.04, 0, 0);
    board.visible = st.wall === 'hard'; curtain.visible = st.wall === 'soft';
    tank.visible = echo && st.med === 'water';
    us.visible = echo && st.sig === 'us'; cone.visible = !us.visible;
    // wavefront: arc in the vertical plane through the rail, centred on the sender (out) or on the wall image (back)
    const L = echo ? st.s * U : st.d * U;
    const k = st.fired ? st.anim : 0;
    rings.forEach(rg => { rg.visible = false; });
    if (st.fired && k < 1) {
      const travel = echo ? 2 * L : L;
      const pos = k * travel;
      const a = rings[0];
      if (!echo || pos <= L) {
        a.visible = true; a.position.set(xOf(0) + 0.05, RY, 0); a.rotation.set(0, 0, -Math.PI * 0.25); a.scale.setScalar(Math.max(0.05, pos));
      } else {
        const b = rings[1];
        b.visible = true; b.position.set(xOf(0) + 2 * L + 0.05, RY, 0); b.rotation.set(0, 0, Math.PI * 0.75); b.scale.setScalar(Math.max(0.05, pos));
        // the returning front is the mirror image: its radius from the image source is pos
      }
    }
    const v = st.fired && st.dt != null && (st.anim >= 1) ? st.dt.toFixed(2) : st.fired && (st.anim < 1 || st.dt == null) ? '…' : '0.00';
    const key = v + I18N.locale;
    if (key !== shown) {
      shown = key;
      const c = tcv.image.getContext('2d');
      c.fillStyle = '#1d2a1a'; c.fillRect(0, 0, 512, 200);
      c.fillStyle = '#7dff6a'; c.textBaseline = 'middle';
      c.font = '700 96px "Consolas", "Courier New", monospace'; c.textAlign = 'right';
      c.fillText(v === '…' ? '- - -' : I18N.num(Number(v), 2), 400, 104);
      c.font = '700 50px "Segoe UI", Arial, sans-serif'; c.textAlign = 'left'; c.fillText('ms', 414, 112);
      tcv.needsUpdate = true;
    }
  });

  function sync() {
    const st = flat.state;
    mic2Lab.text = `d = ${I18N.num(st.d, 2)} m`;
    wallLab.text = `s = ${I18N.num(st.s, 2)} m`;
    timerLab.text = T(STR.timer);
    mic2Lab.show(st.mode === 'speed');
    wallLab.show(st.mode === 'echo');
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.echo3d = function (init) {
  const flat = window.Sims.echo(init);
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
