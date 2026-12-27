/* Optik – 3D colour experiments (ES module).
   Prism mode: a light box sends a narrow white beam through a glass prism; the spectrum fans out onto
   a white screen; optional colour filter in front of the light box.
   Mix mode: three spotlights (red, green, blue) shine onto a white screen with real additive lighting;
   a white rod in front of the screen casts coloured shadows.
   Geometry and controls from sims/colors.js. Registers window.Sims.colors3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Ziehen: drehen · Scrollen: zoomen', zh: '拖动：旋转视角 · 滚轮：缩放', en: 'Drag: rotate · Scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Ansicht von oben', zh: '俯视图', en: 'View from above' }
};

const K = 0.1;            // world units per cm
const BY = 0.5;           // beam height above the table
const W = ([x, z], y = BY) => new THREE.Vector3(x * K, y, z * K);

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const MAT = {
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x9aa1a9, metalness: 0.85, roughness: 0.3 }),
  white: new THREE.MeshStandardMaterial({ color: 0xf2f1ec, roughness: 0.95 }),
  prism: new THREE.MeshPhysicalMaterial({ color: 0xeef8ff, roughness: 0.02, transparent: true, opacity: 0.28, envMapIntensity: 1.5, side: THREE.DoubleSide, depthWrite: false })
};

/* ---------- beams ---------- */
const unitPlane = new THREE.PlaneGeometry(1, 1);
unitPlane.rotateX(-Math.PI / 2);
function beam(a, b, rgb, width, glow = 0.25, coreOp = 0.95) {
  const g = new THREE.Group();
  const len = a.distanceTo(b), mid = a.clone().lerp(b, 0.5), ang = Math.atan2(-(b.z - a.z), b.x - a.x);
  const col = new THREE.Color(rgb[0], rgb[1], rgb[2]);
  const core = new THREE.Mesh(unitPlane, new THREE.MeshBasicMaterial({ color: col, toneMapped: false, transparent: true, opacity: coreOp, depthWrite: false, blending: THREE.AdditiveBlending }));
  core.scale.set(len, 1, width);
  const halo = new THREE.Mesh(unitPlane, new THREE.MeshBasicMaterial({ color: col, toneMapped: false, transparent: true, opacity: glow, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.scale.set(len, 1, width * 4);
  [core, halo].forEach(m => { m.position.copy(mid); m.rotation.y = ang; m.renderOrder = 5; g.add(m); });
  return g;
}

function makeLightBox() {
  const g = new THREE.Group();
  const body = mesh(new RoundedBoxGeometry(0.9, 0.75, 0.6, 3, 0.06), new THREE.MeshStandardMaterial({ color: 0x2f3439, roughness: 0.45 }));
  body.position.y = 0.375;
  g.add(body);
  const slit = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.22), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
  slit.position.set(0.452, BY, 0);
  slit.rotation.y = Math.PI / 2;
  g.add(slit);
  return g;
}

function makePrism(tri) {
  const shape = new THREE.Shape(tri.map(([x, z]) => new THREE.Vector2(x * K, -z * K)));
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.75, bevelEnabled: false });
  geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, MAT.prism);
  m.renderOrder = 6;
  const g = new THREE.Group();
  g.add(m);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0xbfe0f5, transparent: true, opacity: 0.8 }));
  g.add(edges);
  return g;
}

function makeScreen(w, h, texture) {
  const g = new THREE.Group();
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.95, emissive: 0xffffff, emissiveMap: texture || null, emissiveIntensity: texture ? 1 : 0 }));
  face.position.y = h / 2 + 0.08;
  face.receiveShadow = true;
  g.add(face);
  const back = mesh(new THREE.BoxGeometry(w + 0.08, h + 0.08, 0.04), MAT.dark);
  back.position.set(0, h / 2 + 0.08, -0.03);
  g.add(back);
  const foot = mesh(new RoundedBoxGeometry(w * 0.7, 0.06, 0.5, 2, 0.02), MAT.dark);
  foot.position.y = 0.03;
  g.add(foot);
  g.userData.face = face;
  return g;
}

function makeSpot(rgb) {
  const g = new THREE.Group();
  const base = mesh(new THREE.CylinderGeometry(0.25, 0.28, 0.05, 28), MAT.dark);
  base.position.y = 0.025;
  const rod = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.9, 10), MAT.steel);
  rod.position.y = 0.45;
  const head = new THREE.Group();
  head.position.y = 1.0;
  const can = mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.45, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0x24272b, roughness: 0.45, side: THREE.DoubleSide }));
  can.rotation.x = Math.PI / 2;
  head.add(can);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.15, 28), new THREE.MeshBasicMaterial({ color: new THREE.Color(...rgb), toneMapped: false }));
  lens.position.z = 0.226;
  head.add(lens);
  const cap = new THREE.Mesh(new THREE.CircleGeometry(0.2, 28), new THREE.MeshStandardMaterial({ color: 0x24272b, roughness: 0.5 }));
  cap.position.z = -0.226;
  cap.rotation.y = Math.PI;
  head.add(cap);
  g.add(base, rod, head);
  g.traverse(o => { if (o.isMesh) o.castShadow = false; });
  const light = new THREE.SpotLight(new THREE.Color(...rgb), 40, 0, 0.1, 0.15, 2);
  light.position.set(0, 1.0, 0.25);
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  light.shadow.bias = -0.0015;
  g.add(light, light.target);
  g.userData = { head, lens, light, rgb };
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(-2.6, 8.4, 10.4), target: new THREE.Vector3(1.4, 0, 1.0),
    fov: 34, minDistance: 3, maxDistance: 18, designAspect: 1.55, exposure: 1.0, background: 0x2a2e34
  });
  const { scene, camera, controls } = bench;
  window.__bench = bench; // debugging aid
  scene.environment = null;
  scene.fog = null;
  scene.children.filter(o => o.isLight).forEach(l => { l.intensity *= l.isHemisphereLight ? 0.35 : 0.12; });

  /* prism set-up */
  const prismSet = new THREE.Group();
  scene.add(prismSet);
  const box = makeLightBox();
  box.position.copy(W(flat.SRC, 0)).addScaledVector(new THREE.Vector3(flat.IN_DIR[0], 0, flat.IN_DIR[1]), -0.45);
  box.rotation.y = Math.atan2(-flat.IN_DIR[1], flat.IN_DIR[0]);
  prismSet.add(box);
  prismSet.add(makePrism(flat.TRI));
  const scrCanvas = document.createElement('canvas');
  scrCanvas.width = 512; scrCanvas.height = 180;
  const scrTex = new THREE.CanvasTexture(scrCanvas);
  scrTex.colorSpace = THREE.SRGBColorSpace;
  const pScreen = makeScreen(flat.SCR_HALF * 2 * K, flat.SCR_HALF * 2 * K * 180 / 512, scrTex);
  pScreen.position.copy(W(flat.SCR_C, 0));
  pScreen.rotation.y = Math.atan2(flat.OUT_DIR[0], flat.OUT_DIR[1]) + Math.PI; // face back towards the prism
  prismSet.add(pScreen);
  const filter = mesh(new THREE.BoxGeometry(0.03, 0.6, 0.6), new THREE.MeshPhysicalMaterial({ color: 0xff0000, transparent: true, opacity: 0.6, roughness: 0.1 }), { cast: false });
  filter.position.copy(W(flat.FILTER_AT, BY));
  filter.rotation.y = Math.atan2(-flat.IN_DIR[1], flat.IN_DIR[0]);
  prismSet.add(filter);
  let beams = new THREE.Group();
  prismSet.add(beams);

  /* mix set-up */
  const mixSet = new THREE.Group();
  scene.add(mixSet);
  const SCR_Z = -3.0, LAMP_Z = SCR_Z + 6.0;
  const mScreen = makeScreen(2.4, 1.8);
  mScreen.position.set(0, 0, SCR_Z);
  mixSet.add(mScreen);
  const spots = {};
  ['r', 'g', 'b'].forEach(k => {
    const s = makeSpot(flat.SPOTS[k].c);
    s.position.set(flat.LAMP_X[k] * K, 0, LAMP_Z);
    const tgt = new THREE.Vector3(flat.SPOTS[k].u * K, 0.08 + 0.9 + flat.SPOTS[k].v * K, SCR_Z);
    s.userData.light.target.position.copy(tgt).sub(s.position);
    s.userData.head.lookAt(tgt);
    mixSet.add(s);
    spots[k] = s;
  });
  const stick = new THREE.Group();
  const sBase = mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.04, 24), MAT.dark);
  sBase.position.y = 0.02;
  const sRod = mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.7, 20), MAT.white);
  sRod.position.y = 0.89;
  stick.add(sBase, sRod);
  stick.position.set(0, 0, SCR_Z + flat.STICK_D * K);
  mixSet.add(stick);

  const views = {
    prism: { pos: new THREE.Vector3(-2.6, 8.4, 10.4), target: new THREE.Vector3(1.4, 0, 1.0) },
    mix: { pos: new THREE.Vector3(4.2, 4.4, 8.2), target: new THREE.Vector3(0, 0.7, -0.6) }
  };
  let mode = null;

  function sync() {
    const st = flat.state;
    if (st.mode !== mode) {
      mode = st.mode;
      camera.position.copy(views[mode].pos);
      controls.target.copy(views[mode].target);
      controls.update();
    }
    prismSet.visible = mode === 'prism';
    mixSet.visible = mode === 'mix';
    ['r', 'g', 'b'].forEach(k => {
      const on = mode === 'mix' && st[k];
      spots[k].userData.light.intensity = on ? 120 : 0;
      spots[k].userData.lens.material.color.setRGB(...spots[k].userData.rgb.map(v => (on ? v : v * 0.15)));
    });
    stick.visible = mode === 'mix' && st.stick;
    if (mode !== 'prism') return;
    // filter
    const fcol = { red: 0xe0261b, green: 0x1f9d3a, blue: 0x2456d6, redgreen: 0x4a3a10 }[st.filter];
    filter.visible = st.filter !== 'none';
    if (fcol) filter.material.color.setHex(fcol);
    // beams
    prismSet.remove(beams);
    beams = new THREE.Group();
    const pass = flat.FILTER[st.filter];
    const passing = flat.RAYS.filter(r => pass(r.l));
    const src = W(flat.SRC).addScaledVector(new THREE.Vector3(flat.IN_DIR[0], 0, flat.IN_DIR[1]), 0.02);
    if (st.filter === 'none') beams.add(beam(src, W(flat.AIM), [1, 1, 1], 0.045, 0.18));
    else {
      beams.add(beam(src, W(flat.FILTER_AT), [1, 1, 1], 0.045, 0.18));
      if (passing.length) beams.add(beam(W(flat.FILTER_AT), W(flat.AIM), flat.mixRGB(passing), 0.045, 0.18));
    }
    const k = 1 / Math.max(6, passing.length * 0.45);
    (st.hide ? [] : passing).forEach(r => {
      beams.add(beam(W(r.A), W(r.B), r.rgb.map(v => v * k * 3), 0.04, 0));
      beams.add(beam(W(r.B), W(r.Q, BY - 0.002), r.rgb, 0.035, 0.03, 0.42));
    });
    prismSet.add(beams);
    flat.drawScreen(scrCanvas.getContext('2d'), scrCanvas.width, scrCanvas.height);
    scrTex.needsUpdate = true;
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.colors3d = function (init) {
  const flat = window.Sims.colors(init);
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
