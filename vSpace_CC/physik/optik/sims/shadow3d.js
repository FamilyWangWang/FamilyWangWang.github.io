/* Optik – 3D shadow bench (ES module).
   A darkened lab: one or two small lamps on stands cast real shadows of a ball onto a white screen.
   Slit mode: a black plate with a slit lets through a visible light bundle. See mode: an eye model
   looks at the ball; a piece of cardboard can block the light path.
   Geometry, controls and the 2D top view come from sims/shadow.js.
   Registers window.Sims.shadow3d(init) with the same interface as Sims.shadow. */
import { THREE, RoundedBoxGeometry, createBench, glowTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Ziehen: drehen · Ball ziehen: verschieben · Scrollen: zoomen', zh: '拖动空白处：旋转视角 · 拖动小球：移动 · 滚轮：缩放', en: 'Drag: rotate · Drag the ball: move · Scroll: zoom' },
  viewSlit: { de: 'Ziehen: drehen · Blende ziehen: verschieben · Scrollen: zoomen', zh: '拖动空白处：旋转视角 · 拖动狭缝板：移动 · 滚轮：缩放', en: 'Drag: rotate · Drag the slit plate: move · Scroll: zoom' },
  viewSee: { de: 'Ziehen: drehen · Scrollen: zoomen', zh: '拖动：旋转视角 · 滚轮：缩放', en: 'Drag: rotate · Scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Ansicht von oben', zh: '俯视图', en: 'View from above' }
};

const K = 1 / 20;            // world units per cm
const X0 = -3;               // lamp position
const AH = 1.2;              // height of lamps and ball centre
const wx = cm => X0 + cm * K;
const SLOT = 0.6;            // slot height (12 cm)

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const MAT = {
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x9aa1a9, metalness: 0.85, roughness: 0.3 }),
  ball: new THREE.MeshStandardMaterial({ color: 0xd63b2a, roughness: 0.4 }),
  white: new THREE.MeshStandardMaterial({ color: 0xf4f3ee, roughness: 0.92 }),
  card: new THREE.MeshStandardMaterial({ color: 0x9a7446, roughness: 0.9 }),
  plate: new THREE.MeshStandardMaterial({ color: 0x1d2024, roughness: 0.6 })
};

function stand(h) {
  const g = new THREE.Group();
  const base = mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.06, 32), MAT.dark);
  base.position.y = 0.03;
  g.add(base);
  const rod = mesh(new THREE.CylinderGeometry(0.022, 0.022, h, 12), MAT.steel);
  rod.position.y = h / 2;
  g.add(rod);
  return g;
}

function makeLamp() {
  const g = stand(AH - 0.12);
  const socket = mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.12, 20), MAT.dark);
  socket.position.y = AH - 0.1;
  g.add(socket);
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xffe2a0, emissiveIntensity: 2.5, roughness: 0.2 });
  const bulb = mesh(new THREE.SphereGeometry(0.07, 24, 16), bulbMat, { cast: false, receive: false });
  bulb.position.y = AH;
  g.add(bulb);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffd27a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.scale.set(0.9, 0.9, 1);
  glow.position.y = AH;
  g.add(glow);
  const light = new THREE.PointLight(0xfff0d0, 9, 0, 2);
  light.position.y = AH;
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  light.shadow.camera.near = 0.08;
  light.shadow.bias = -0.002;
  light.shadow.radius = 2;
  g.add(light);
  g.userData = { bulbMat, glow, light };
  // the lamp's own stand sits right below the bulb: it must not shadow the whole table
  g.traverse(o => { if (o.isMesh) o.castShadow = false; });
  return g;
}

function makeBall() {
  const g = stand(AH - 0.18);
  const ball = mesh(new THREE.SphereGeometry(4 * K, 40, 28), MAT.ball);
  ball.position.y = AH;
  g.add(ball);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.7, AH + 0.3, 0.7), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = (AH + 0.3) / 2;
  g.add(hit);
  return g;
}

function makePlate() {
  const g = new THREE.Group();
  const foot = mesh(new RoundedBoxGeometry(0.4, 0.08, 2.9, 2, 0.02), MAT.dark);
  foot.position.y = 0.04;
  g.add(foot);
  const left = mesh(new THREE.BoxGeometry(0.03, 2.6, 1), MAT.plate);
  const right = left.clone();
  // above and below the slot (between left and right)
  const top = mesh(new THREE.BoxGeometry(0.03, 1, 1), MAT.plate);
  const bottom = top.clone();
  g.add(left, right, top, bottom);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2.7, 2.8), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = 1;
  g.add(hit);
  g.userData = { left, right, top, bottom };
  return g;
}

function setSlit(plate, wcm) {
  const h = (wcm / 2) * K, W = 1.4;
  const { left, right, top, bottom } = plate.userData;
  [left, right].forEach((p, i) => {
    p.scale.z = W - h;
    p.position.set(0, 0.08 + 1.3, (i ? 1 : -1) * (h + (W - h) / 2));
  });
  const y0 = 0.08, y1 = 2.68, s0 = AH - SLOT / 2, s1 = AH + SLOT / 2;
  top.scale.set(1, y1 - s1, 2 * h + 0.002); top.position.set(0, (s1 + y1) / 2, 0);
  bottom.scale.set(1, s0 - y0, 2 * h + 0.002); bottom.position.set(0, (y0 + s0) / 2, 0);
}

function makeScreen(w, h) {
  const g = new THREE.Group();
  const panel = mesh(new THREE.BoxGeometry(0.04, h, w), MAT.white);
  panel.position.y = AH;
  g.add(panel);
  const frame = mesh(new THREE.BoxGeometry(0.06, h + 0.08, w + 0.08), MAT.dark);
  frame.position.set(0.03, AH, 0);
  g.add(frame);
  [-1, 1].forEach(s => {
    const leg = mesh(new THREE.BoxGeometry(0.05, AH - h / 2, 0.05), MAT.dark);
    leg.position.set(0.03, (AH - h / 2) / 2, s * (w / 2 - 0.1));
    g.add(leg);
    const foot = mesh(new RoundedBoxGeometry(0.5, 0.05, 0.12, 2, 0.02), MAT.dark);
    foot.position.set(0.03, 0.025, s * (w / 2 - 0.1));
    g.add(foot);
  });
  return g;
}

function makeEye() {
  const g = stand(AH - 0.2);
  const eye = new THREE.Group();
  eye.position.y = AH;
  const white = mesh(new THREE.SphereGeometry(0.28, 32, 24), new THREE.MeshStandardMaterial({ color: 0xf7f5f0, roughness: 0.3 }));
  eye.add(white);
  const iris = new THREE.Mesh(new THREE.CircleGeometry(0.13, 32), new THREE.MeshStandardMaterial({ color: 0x3a77b0, roughness: 0.4 }));
  iris.position.z = 0.279;
  eye.add(iris);
  const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.06, 24), new THREE.MeshBasicMaterial({ color: 0x050505 }));
  pupil.position.z = 0.281;
  eye.add(pupil);
  g.add(eye);
  return g;
}

const glowMat = new THREE.MeshBasicMaterial({ color: 0xffc94a, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false });
function solid(vertsList) {
  // list of polygons (arrays of Vector3) → triangle fan geometry
  const pos = [];
  vertsList.forEach(p => { for (let i = 1; i < p.length - 1; i++) pos.push(...p[0].toArray(), ...p[i].toArray(), ...p[i + 1].toArray()); });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  return geo;
}

function arrowBeam(a, b) {
  const g = new THREE.Group();
  const dir = b.clone().sub(a), len = dir.length();
  const mat = new THREE.MeshBasicMaterial({ color: 0xffcf3a, toneMapped: false });
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, len, 8), mat);
  rod.position.copy(a).addScaledVector(dir, 0.5);
  rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  g.add(rod);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 16), mat);
  tip.position.copy(a).addScaledVector(dir, 0.55);
  tip.quaternion.copy(rod.quaternion);
  g.add(tip);
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(-1.2, 3.9, 8.2),
    target: new THREE.Vector3(0, 0.9, 0),
    fov: 34, minDistance: 3, maxDistance: 16, designAspect: 1.55, exposure: 1.0, background: 0x2e3238
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  // darkened room: dim the bench lights and drop the environment reflections
  scene.environment = null;
  scene.fog = null;
  scene.children.filter(o => o.isLight).forEach(l => { l.intensity *= l.isHemisphereLight ? 0.35 : 0.12; });

  const lamps = [makeLamp(), makeLamp()];
  lamps.forEach(l => { l.position.x = X0; scene.add(l); });
  const ball = makeBall();
  scene.add(ball);
  const plate = makePlate();
  scene.add(plate);
  const W = flat.SCR_W * K, H = flat.SCR_H * K;
  const screen = makeScreen(W, H);
  screen.position.x = wx(flat.S) + 0.02;
  scene.add(screen);
  const eye = makeEye();
  scene.add(eye);
  const card = mesh(new THREE.BoxGeometry(0.03, 0.9, 0.8), MAT.card);
  scene.add(card);
  const beam = new THREE.Mesh(new THREE.BufferGeometry(), glowMat);
  beam.renderOrder = 4;
  scene.add(beam);
  let arrows = new THREE.Group();
  scene.add(arrows);

  const drag = { planeY: 0.05, onDrag: p => flat.setD((p.x - X0) / K), isEnabled: () => !flat.state.locked.includes('d') && flat.state.mode !== 'see' };
  bench.draggable(ball, drag);
  bench.draggable(plate, drag);


  function sync() {
    const st = flat.state, res = st.res, see = st.mode === 'see';
    // lamps
    const zs = see ? [0] : flat.lampsZ();
    lamps.forEach((l, i) => {
      const on = i < zs.length;
      l.visible = on;
      if (!on) { l.userData.light.intensity = 0; return; }
      l.position.z = zs[i] * K;
      const lit = st.on;
      l.userData.light.intensity = lit ? (zs.length === 2 ? 7 : 9) : 0;
      l.userData.bulbMat.emissiveIntensity = lit ? 2.5 : 0;
      l.userData.glow.visible = lit;
    });
    // ball / plate
    ball.visible = st.mode !== 'slit';
    plate.visible = st.mode === 'slit';
    ball.position.x = plate.position.x = wx(st.d);
    if (plate.visible) setSlit(plate, st.w);
    screen.visible = !see;
    eye.visible = see;
    const [ex, ez] = flat.EYE;
    eye.position.set(wx(st.d + ex), 0, ez * K);
    eye.rotation.y = Math.atan2(-ex, -ez);  // iris (+z) looks at the ball
    card.visible = see && st.card !== 'none';
    if (st.card === 'lamp') { card.position.set(wx(st.d / 2), AH, 0); card.rotation.y = 0; }
    if (st.card === 'eye') { card.position.set(wx(st.d + ex / 2), AH, ez * K / 2); card.rotation.y = Math.atan2(-ez, ex); }
    // light bundle through the slit
    beam.visible = st.mode === 'slit' && st.on;
    if (beam.visible) {
      const L = new THREE.Vector3(X0, AH, 0), h = (st.w / 2) * K, xp = wx(st.d), xs = wx(flat.S) - 0.01, k = res.k;
      const yb = AH - SLOT / 2, yt = AH + SLOT / 2;
      const proj = (y, z) => new THREE.Vector3(xs, Math.max(AH - H / 2, Math.min(AH + H / 2, AH + (y - AH) * k)), z * k);
      const a = [new THREE.Vector3(xp, yb, -h), new THREE.Vector3(xp, yb, h), new THREE.Vector3(xp, yt, h), new THREE.Vector3(xp, yt, -h)];
      const b = [proj(yb, -h), proj(yb, h), proj(yt, h), proj(yt, -h)];
      const faces = [];
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        faces.push([L, a[i], a[j]]);
        faces.push([a[i], b[i], b[j], a[j]]);
      }
      beam.geometry.dispose();
      beam.geometry = solid(faces);
    }
    // light paths in see mode
    scene.remove(arrows);
    arrows = new THREE.Group();
    if (see && st.on) {
      const B = new THREE.Vector3(wx(st.d), AH, 0), r = 4 * K;
      const stop = st.card === 'lamp' ? new THREE.Vector3(wx(st.d / 2) - 0.05, AH, 0) : B.clone().add(new THREE.Vector3(-r - 0.02, 0, 0));
      arrows.add(arrowBeam(new THREE.Vector3(X0 + 0.15, AH, 0), stop));
      if (res.lit) {
        const [ex, ez] = flat.EYE;
        const u = new THREE.Vector3(ex, 0, ez).normalize(), len = Math.hypot(ex, ez) * K;
        const reach = st.card === 'eye' ? len / 2 - 0.05 : len - 0.27;
        arrows.add(arrowBeam(B.clone().addScaledVector(u, r + 0.02), B.clone().addScaledVector(u, reach)));
        [[-0.7, 0.5, 0.5], [0.6, 0.6, 0.6], [0.8, 0.2, -0.3]].forEach(d => {
          const dir = new THREE.Vector3(...d).normalize();
          arrows.add(arrowBeam(B.clone().addScaledVector(dir, r + 0.02), B.clone().addScaledVector(dir, 0.75)));
        });
      }
    }
    scene.add(arrows);
  }

  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.shadow3d = function (init) {
  const flat = window.Sims.shadow(init);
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
      const m = flat.state.mode;
      hint.textContent = T(m === 'slit' ? STR.viewSlit : m === 'see' ? STR.viewSee : STR.view);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      schemTitle.textContent = T(STR.schem);
      if (view) view.sync();
    }
  };
};
