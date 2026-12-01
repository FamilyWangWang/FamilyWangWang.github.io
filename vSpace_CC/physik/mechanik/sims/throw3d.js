/* Mechanik – 3D projectile set-up (ES module). A long landing box with sand and a cm scale; its sand surface is at the
   height of the launcher's muzzle (oblique throw), or 80 cm below the muzzle on a tall stand (horizontal throw, with a
   second ball held beside the first). The flight leaves a stroboscope picture (ghost balls every 0.05 s).
   Click the launcher to fire. Physics, run, controls and graph from sims/throw.js. Registers window.Sims.throw3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { MAT, mesh } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Klick auf das Wurfgerät: abschießen · ziehen: drehen', zh: '点击发射器：发射 · 拖动：旋转视角', en: 'Click the launcher: fire · drag: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Diagramm', zh: '图像', en: 'Graph' }
};

const U = 0.05;              // units per cm
const R = 2 * U;             // ball radius
const SAND = 0.8;            // sand surface
const LX = -2.5;             // launch point x
const BALL_Y = SAND + R;     // ball centre on landing
const NGHOST = 30;

function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

function scaleTex() {
  return makeCanvasTexture(2048, 64, (c, w, h) => {
    c.fillStyle = '#f3efe2'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#2b2f34';
    const px = w / 105;
    for (let d = 0; d <= 105; d++) c.fillRect(d * px - 1, 0, 2, d % 10 === 0 ? 34 : d % 5 === 0 ? 24 : 14);
    c.font = '700 26px "Segoe UI", Arial, sans-serif';
    c.textAlign = 'center';
    for (let d = 10; d <= 100; d += 10) c.fillText(String(d), d * px, 60);
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(-0.5, 3.9, 11.8), target: new THREE.Vector3(-0.5, 2.55, 0),
    fov: 36, minDistance: 4, maxDistance: 22, designAspect: 1.7, exposure: 1.0, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  /* ---------- landing box with sand and scale ---------- */
  const boxL = 5.5, boxX = LX - 0.05 + boxL / 2;
  const box = mesh(new THREE.BoxGeometry(boxL, SAND - 0.03, 0.9), MAT.wood);
  box.position.set(boxX, (SAND - 0.03) / 2, 0);
  const sand = mesh(new THREE.BoxGeometry(boxL - 0.1, 0.03, 0.8), new THREE.MeshStandardMaterial({ color: 0xd8bf86, roughness: 1 }));
  sand.position.set(boxX, SAND - 0.015, 0);
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(105 * U, 0.16), new THREE.MeshStandardMaterial({ map: scaleTex(), roughness: 0.6 }));
  strip.rotation.x = -Math.PI / 2;
  strip.position.set(LX + 105 * U / 2, SAND + 0.004, 0.32);
  scene.add(box, sand, strip);

  /* ---------- balls and stroboscope ghosts ---------- */
  const ballMat = new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.35, metalness: 0.2 });
  const ball2Mat = new THREE.MeshStandardMaterial({ color: 0x5b6670, roughness: 0.35, metalness: 0.4 });
  const geo = new THREE.SphereGeometry(R, 24, 16);
  const ball = mesh(geo, ballMat), ball2 = mesh(geo, ball2Mat);
  scene.add(ball, ball2);
  const ghostMat = new THREE.MeshBasicMaterial({ color: 0xc0392b, transparent: true, opacity: 0.35, depthWrite: false });
  const ghost2Mat = new THREE.MeshBasicMaterial({ color: 0x5b6670, transparent: true, opacity: 0.35, depthWrite: false });
  const ghosts = [], ghosts2 = [];
  for (let i = 0; i < NGHOST; i++) {
    const a = new THREE.Mesh(geo, ghostMat), b = new THREE.Mesh(geo, ghost2Mat);
    scene.add(a, b); ghosts.push(a); ghosts2.push(b);
  }
  const landLab = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0, 0.25, 0) });

  /* ---------- horizontal launcher on a tall stand ---------- */
  const hRig = new THREE.Group();
  const yTop = BALL_Y + flat.H * 100 * U;
  const sBase = mesh(new RoundedBoxGeometry(1.0, 0.1, 0.9, 2, 0.03), MAT.dark);
  sBase.position.set(LX - 0.8, 0.05, -0.75);
  const sRod = mesh(new THREE.CylinderGeometry(0.06, 0.06, yTop + 0.6, 16), MAT.steel);
  sRod.position.set(LX - 0.8, (yTop + 0.6) / 2, -0.75);
  const arm = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.8, 12), MAT.steel);
  arm.rotation.x = Math.PI / 2;
  arm.position.set(LX - 0.8, yTop + 0.2, -0.4);
  const hBody = mesh(new RoundedBoxGeometry(0.7, 0.32, 0.5, 2, 0.04), new THREE.MeshStandardMaterial({ color: 0x2c6fbb, roughness: 0.45 }));
  hBody.position.set(LX - 0.5, yTop + 0.1, -0.05);
  const hTube = mesh(new THREE.CylinderGeometry(R + 0.02, R + 0.02, 0.35, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0x9aa3ab, metalness: 0.6, roughness: 0.3, side: THREE.DoubleSide }));
  hTube.rotation.z = Math.PI / 2;
  hTube.position.set(LX - 0.12, yTop, 0);
  const holder = mesh(new THREE.BoxGeometry(0.08, 0.2, 0.3), MAT.dark);
  holder.position.set(LX, yTop + 0.18, -0.25);
  hRig.add(sBase, sRod, arm, hBody, hTube, holder);
  scene.add(hRig);

  /* ---------- oblique launcher on the table ---------- */
  const oRig = new THREE.Group();
  const oBase = mesh(new RoundedBoxGeometry(0.9, 0.12, 0.8, 2, 0.03), MAT.dark);
  oBase.position.set(LX - 0.5, 0.06, 0);
  const oPost = mesh(new THREE.BoxGeometry(0.14, SAND, 0.14), MAT.dark);
  oPost.position.set(LX - 0.5, SAND / 2, -0.25);
  const barrel = new THREE.Group();
  barrel.position.set(LX, BALL_Y, 0);
  const oTube = mesh(new THREE.CylinderGeometry(R + 0.03, R + 0.03, 0.7, 20), new THREE.MeshStandardMaterial({ color: 0x2c6fbb, roughness: 0.45 }));
  oTube.rotation.z = Math.PI / 2;
  oTube.position.x = -0.35;
  barrel.add(oTube);
  const dial = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 32, 1, false, 0, Math.PI), new THREE.MeshStandardMaterial({ color: 0xf3efe2, roughness: 0.6 }));
  dial.rotation.x = Math.PI / 2;
  dial.position.set(LX - 0.5, SAND - 0.1, -0.2);
  oRig.add(oBase, oPost, barrel, dial);
  scene.add(oRig);

  const canFire = () => !flat.state.locked.includes('start') && flat.state.res.phase === 'idle';
  bench.pickable(hRig, () => flat.start(), { isEnabled: canFire });
  bench.pickable(oRig, () => flat.start(), { isEnabled: canFire });
  bench.pickable(ball, () => flat.start(), { isEnabled: canFire });

  const toWorld = (x, y) => new THREE.Vector3(LX + x * 100 * U, BALL_Y + y * 100 * U, 0);
  bench.onFrame(() => {
    const st = flat.state, r = st.res;
    const k = flat.kin();
    ball.position.copy(toWorld(r.x, Math.max(0, r.y)));
    const showDrop = st.mode === 'horiz' && st.drop;
    setOn(ball2, showDrop);
    if (showDrop) ball2.position.set(LX, BALL_Y + Math.max(0, r.yDrop) * 100 * U, -0.25);
    let n = 0;
    if (r.phase !== 'idle') {
      for (let t = flat.STROBE; t < r.t - 1e-9 && n < NGHOST; t += flat.STROBE, n++) {
        const q = flat.posAt(k, t);
        ghosts[n].position.copy(toWorld(q.x, q.y));
        ghosts2[n].position.set(LX, BALL_Y + (flat.H - 0.5 * 9.81 * t * t) * 100 * U, -0.25);
      }
    }
    ghosts.forEach((gm, i) => setOn(gm, i < n));
    ghosts2.forEach((gm, i) => setOn(gm, showDrop && i < n));
    landLab.show(r.phase === 'done');
    if (r.meas) { landLab.retarget(toWorld(r.R, 0)); landLab.text = `${I18N.num(r.meas.R, 0)} cm`; }
  });

  function sync() {
    const st = flat.state;
    setOn(hRig, st.mode === 'horiz');
    setOn(oRig, st.mode === 'oblique');
    barrel.rotation.z = st.alpha * Math.PI / 180;
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.throw3d = function (init) {
  const flat = window.Sims.throw(init);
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
