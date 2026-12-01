/* Optik – 3D glass-plate mirror experiment (ES module).
   An upright glass plate stands on the table. In front of it a candle burns; behind it stands an unlit
   candle. The plate shows the mirror image of the burning candle (drawn as a faint copy behind the
   plate, visible from the front). Candles and observer can be dragged. Geometry from sims/mirror.js.
   Registers window.Sims.mirror3d(init) with the same interface as Sims.mirror. */
import { THREE, RoundedBoxGeometry, createBench, glowTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Ziehen: drehen · Kerzen / Auge ziehen: verschieben · Scrollen: zoomen', zh: '拖动空白处：旋转视角 · 拖动蜡烛 / 眼睛：移动 · 滚轮：缩放', en: 'Drag: rotate · Drag candles / eye: move · Scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Ansicht von oben', zh: '俯视图', en: 'View from above' },
  c1:    { de: 'Kerze 1', zh: '蜡烛 1', en: 'Candle 1' },
  c2:    { de: 'Kerze 2', zh: '蜡烛 2', en: 'Candle 2' }
};

const K = 0.1;           // world units per cm
const CANDLE_H = 0.85;   // candle body height
const FLAME_Y = 0.06 + CANDLE_H;

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const MAT = {
  wax: new THREE.MeshPhysicalMaterial({ color: 0xf5efe0, roughness: 0.55, transmission: 0.12, thickness: 0.4 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc9a04a, metalness: 0.85, roughness: 0.3 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x6b4a2b, roughness: 0.6 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xe8f6ff, roughness: 0.02, metalness: 0, transparent: true, opacity: 0.16, envMapIntensity: 2, side: THREE.DoubleSide, depthWrite: false })
};

function flameGeo(w, h) {
  const pts = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    pts.push(new THREE.Vector2(Math.max(0.0005, w * Math.sin(Math.PI * Math.pow(t, 0.7)) * (1 - t * 0.35)), t * h));
  }
  return new THREE.LatheGeometry(pts, 24);
}

function makeCandle({ lit, ghost = false }) {
  const g = new THREE.Group();
  const op = ghost ? { transparent: true, opacity: 0.38, depthWrite: false } : {};
  const dish = mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.04, 28), ghost ? new THREE.MeshStandardMaterial({ color: 0xc9a04a, metalness: 0.6, roughness: 0.3, ...op }) : MAT.brass, { cast: !ghost });
  dish.position.y = 0.02;
  g.add(dish);
  const body = mesh(new THREE.CylinderGeometry(0.1, 0.1, CANDLE_H, 28), ghost ? new THREE.MeshStandardMaterial({ color: 0xf5efe0, roughness: 0.6, ...op }) : MAT.wax, { cast: !ghost });
  body.position.y = 0.04 + CANDLE_H / 2;
  g.add(body);
  const wick = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.05, 6), new THREE.MeshBasicMaterial({ color: 0x1b1410, ...op }), { cast: false });
  wick.position.y = FLAME_Y - 0.01;
  g.add(wick);
  if (lit) {
    const flame = new THREE.Group();
    flame.position.y = FLAME_Y;
    flame.add(new THREE.Mesh(flameGeo(0.07, 0.25), new THREE.MeshBasicMaterial({ color: 0xff9a2e, transparent: true, opacity: ghost ? 0.7 : 0.85, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending })));
    const inner = new THREE.Mesh(flameGeo(0.035, 0.15), new THREE.MeshBasicMaterial({ color: 0xfff3c4, toneMapped: false, transparent: ghost, opacity: ghost ? 0.8 : 1 }));
    inner.position.y = 0.01;
    flame.add(inner);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffb060, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: ghost ? 0.45 : 0.8 }));
    glow.scale.set(0.8, 0.8, 1);
    glow.position.y = 0.11;
    flame.add(glow);
    if (!ghost) {
      const light = new THREE.PointLight(0xffa850, 1.2, 4, 1.6);
      light.position.y = 0.12;
      flame.add(light);
    }
    g.add(flame);
    g.userData.flame = flame;
  }
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.2, 0.6), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = 0.6;
  if (!ghost) g.add(hit);
  return g;
}

function makePlate() {
  const g = new THREE.Group();
  const W = 5.6, H = 1.7;
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.03, H, W), MAT.glass);
  glass.position.y = 0.12 + H / 2;
  glass.renderOrder = 6;
  g.add(glass);
  // thin dark edges and two wooden feet
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0x9fb6c4, roughness: 0.3 });
  [[0, 0.12 + H, W, 0.015], [0, 0.12, W, 0.015]].forEach(([x, y, w, h]) => {
    const e = mesh(new THREE.BoxGeometry(0.035, h, w), edgeMat, { cast: false });
    e.position.set(x, y, 0);
    g.add(e);
  });
  [-W / 2 + 0.4, W / 2 - 0.4].forEach(z => {
    const f = mesh(new RoundedBoxGeometry(0.8, 0.14, 0.3, 2, 0.03), MAT.wood);
    f.position.set(0, 0.07, z);
    g.add(f);
  });
  return g;
}

function makeEye() {
  const g = new THREE.Group();
  const base = mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.05, 28), MAT.dark);
  base.position.y = 0.025;
  const rod = mesh(new THREE.CylinderGeometry(0.02, 0.02, FLAME_Y), new THREE.MeshStandardMaterial({ color: 0x9aa1a9, metalness: 0.8, roughness: 0.3 }));
  rod.position.y = FLAME_Y / 2;
  g.add(base, rod);
  const eye = new THREE.Group();
  eye.position.y = FLAME_Y + 0.1;
  eye.add(mesh(new THREE.SphereGeometry(0.22, 32, 24), new THREE.MeshStandardMaterial({ color: 0xf7f5f0, roughness: 0.3 })));
  const iris = new THREE.Mesh(new THREE.CircleGeometry(0.1, 32), new THREE.MeshStandardMaterial({ color: 0x3a77b0 }));
  iris.position.z = 0.219;
  const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.045, 24), new THREE.MeshBasicMaterial({ color: 0x050505 }));
  pupil.position.z = 0.221;
  eye.add(iris, pupil);
  g.add(eye);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.3, 0.6), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = 0.65;
  g.add(hit);
  g.userData.eye = eye;
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(-6.4, 5.4, 6.6),
    target: new THREE.Vector3(-1.4, 0.4, 0.4),
    fov: 34, minDistance: 3, maxDistance: 18, designAspect: 1.55, exposure: 0.9, background: 0xa59d8e
  });
  const { scene, camera } = bench;
  window.__bench = bench; // debugging aid

  scene.add(makePlate());
  const c1 = makeCandle({ lit: true });
  const c2 = makeCandle({ lit: false });
  const ghost = makeCandle({ lit: true, ghost: true });
  const eye = makeEye();
  scene.add(c1, c2, ghost, eye);
  // a tiny flame on candle 2, shown only when it is exactly where the image is
  bench.draggable(c1, { planeY: 0.05, onDrag: p => flat.moveCandle1(-p.x / K), isEnabled: () => !flat.state.locked.includes('g') });
  bench.draggable(c2, { planeY: 0.05, onDrag: p => flat.moveCandle2(p.x / K, p.z / K), isEnabled: () => !(flat.state.locked.includes('b2') && flat.state.locked.includes('z2')) });
  bench.draggable(eye, { planeY: 0.05, onDrag: p => flat.moveEye(p.z / K), isEnabled: () => !flat.state.locked.includes('ez') });

  const lab1 = bench.label(c1, { offset: new THREE.Vector3(0, 1.45, 0), className: 'is-name' });
  const lab2 = bench.label(c2, { offset: new THREE.Vector3(0, 1.45, 0), className: 'is-name' });

  // light paths
  const rayMat = new THREE.LineBasicMaterial({ color: 0xff5030, toneMapped: false });
  const dashMat = new THREE.LineDashedMaterial({ color: 0xff8a60, dashSize: 0.1, gapSize: 0.08, toneMapped: false });
  let rays = new THREE.Group();
  scene.add(rays);

  let t = 0;
  bench.onFrame(dt => {
    t += dt;
    const k = 1 + 0.06 * Math.sin(t * 13) + 0.04 * Math.sin(t * 31 + 1);
    [c1, ghost].forEach(c => c.userData.flame.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k)));
    ghost.visible = camera.position.x < -0.2; // the image is only seen looking into the plate from the front
  });

  function sync() {
    const st = flat.state, res = st.res;
    c1.position.set(-st.g * K, 0, 0);
    ghost.position.set(st.g * K, 0, 0);
    c2.position.set(st.b2 * K, 0, st.z2 * K);
    eye.position.set(flat.EYE_X * K, 0, st.ez * K);
    // eye looks at the reflection point
    const P = res.refl[0].P, E = res.refl[0].E;
    eye.userData.eye.rotation.y = Math.atan2(P[0] - E[0], P[1] - E[1]);
    lab1.text = T(STR.c1); lab2.text = T(STR.c2);
    lab2.el.className = 'bench-label ' + (res.match ? 'is-ok' : 'is-name');
    scene.remove(rays);
    rays = new THREE.Group();
    if (st.rays) {
      const y = FLAME_Y + 0.1;
      const V = ([x, z]) => new THREE.Vector3(x * K, y, z * K);
      res.refl.forEach(({ E, P: Q }) => {
        rays.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([V([-st.g, 0]), V(Q), V(E)]), rayMat));
        const d = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(Q), V([st.g, 0])]), dashMat);
        d.computeLineDistances();
        rays.add(d);
      });
    }
    scene.add(rays);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.mirror3d = function (init) {
  const flat = window.Sims.mirror(init);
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
