/* Optik – 3D optical bench with up to two lenses (ES module).
   Rail, object (candle / luminous arrow / far tower), one or two lenses (converging or diverging),
   and a screen or an observer's eye. A light bundle from the object tip is traced through the lenses.
   Optics and controls from sims/lens2.js; building blocks from sims/lensbench3d.js.
   Registers window.Sims.lens2_3d(init) with the same interface as Sims.lens2. */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';
import { K, AH, RAIL_Y, RIDER_H, LENS_R, MAT, mesh, makeRail, makeRider, post, makeCandle, lensGeometry, makeLensHolder, makeScreen, coneMat } from './lensbench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Ziehen: drehen · Gegenstand / Linse 2 / Schirm ziehen: verschieben · Scrollen: zoomen', zh: '拖动空白处：旋转视角 · 拖动物体 / 透镜 2 / 光屏：移动 · 滚轮：缩放', en: 'Drag: rotate · Drag object / lens 2 / screen: move · Scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Strahlengang', zh: '光路图', en: 'Ray diagram' },
  tower: { de: 'Turm (weit weg)', zh: '塔（很远）', en: 'tower (far away)' },
  arrow: { de: 'Leuchtpfeil (1 cm)', zh: '发光箭头（1 cm）', en: 'luminous arrow (1 cm)' },
  lens1: { de: 'Linse 1', zh: '透镜 1', en: 'lens 1' },
  lens2: { de: 'Linse 2', zh: '透镜 2', en: 'lens 2' }
};

const wx = r => (r - 40) * K;     // rail mark → world x

function lensGeo(f) {
  return f > 0 ? lensGeometry(LENS_R, 0.04 + 0.9 / f, 0.02) : lensGeometry(LENS_R, 0.025, 0.04 + 0.9 / Math.abs(f));
}

function makeLensRider() {
  const g = makeRider();
  g.add(post(AH - LENS_R - 0.05 - RAIL_Y - RIDER_H, RAIL_Y + RIDER_H));
  const holder = makeLensHolder();
  g.add(holder);
  g.userData.lens = holder.userData.lens;
  g.userData.body.material = MAT.dark.clone();
  return g;
}

function makeArrowObject() {
  const g = makeRider();
  const top = RAIL_Y + RIDER_H;
  g.add(post(AH - 0.25 - top, top));
  const box = mesh(new RoundedBoxGeometry(0.16, 0.5, 0.5, 2, 0.02), MAT.dark);
  box.position.set(-0.06, AH, 0);
  g.add(box);
  // luminous arrow (1 cm) on the front face, pointing up, with a side mark
  const mat = new THREE.MeshBasicMaterial({ color: 0x7dff9a, toneMapped: false });
  const shaft = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 0.072), mat);
  shaft.position.set(0.021, AH + 0.036, 0);
  const head = new THREE.Mesh(new THREE.CircleGeometry(0.03, 3), mat);
  head.position.set(0.021, AH + 0.08, 0);
  head.rotation.z = Math.PI / 2;
  const mark = new THREE.Mesh(new THREE.PlaneGeometry(0.022, 0.009), mat);
  mark.position.set(0.021, AH + 0.03, -0.017);
  [shaft, head, mark].forEach(m => { m.rotation.y = Math.PI / 2; g.add(m); });
  g.userData.body.material = MAT.dark.clone();
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.6, AH, 0.7), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = AH / 2;
  g.add(hit);
  return g;
}

function makeTower() {
  const g = new THREE.Group();
  const stone = new THREE.MeshStandardMaterial({ color: 0xd9d2c3, roughness: 0.8 });
  const body = mesh(new THREE.CylinderGeometry(0.32, 0.38, 2.2, 24), stone);
  body.position.y = 1.1;
  const roof = mesh(new THREE.ConeGeometry(0.46, 0.7, 24), new THREE.MeshStandardMaterial({ color: 0xb5523a, roughness: 0.6 }));
  roof.position.y = 2.55;
  const pole = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 6), stone);
  pole.position.y = 3.1;
  const flag = mesh(new THREE.BoxGeometry(0.01, 0.16, 0.28), new THREE.MeshStandardMaterial({ color: 0xe0261b }));
  flag.position.set(0, 3.25, 0.15);
  g.add(body, roof, pole, flag);
  return g;
}

function makeEye() {
  const g = makeRider();
  g.add(post(AH - 0.22 - RAIL_Y - RIDER_H, RAIL_Y + RIDER_H));
  const eye = new THREE.Group();
  eye.position.y = AH;
  eye.add(mesh(new THREE.SphereGeometry(0.22, 32, 24), new THREE.MeshStandardMaterial({ color: 0xf7f5f0, roughness: 0.3 })));
  const iris = new THREE.Mesh(new THREE.CircleGeometry(0.1, 32), new THREE.MeshStandardMaterial({ color: 0x3a77b0 }));
  iris.position.x = -0.219; iris.rotation.y = -Math.PI / 2;
  const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.045, 24), new THREE.MeshBasicMaterial({ color: 0x050505 }));
  pupil.position.x = -0.221; pupil.rotation.y = -Math.PI / 2;
  eye.add(iris, pupil);
  g.add(eye);
  return g;
}

/** Ruled surfaces between consecutive rings of points (ring 0 may be a single apex point repeated). */
function bundleGeo(rings) {
  const pos = [], n = rings[0].length;
  for (let k = 0; k < rings.length - 1; k++) {
    const A = rings[k], B = rings[k + 1];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      pos.push(...A[i].toArray(), ...B[i].toArray(), ...A[j].toArray(), ...A[j].toArray(), ...B[i].toArray(), ...B[j].toArray());
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  return geo;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(-2.6, 4.6, 10.6), target: new THREE.Vector3(0.9, 1.2, 0),
    fov: 34, minDistance: 3, maxDistance: 20, designAspect: 1.55, exposure: 0.85, background: 0xc9c0ae
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  scene.add(makeRail());

  const candle = makeCandle();
  candle.userData.body.material = MAT.dark.clone();
  const arrow = makeArrowObject();
  const tower = makeTower();
  tower.position.set(-3.2, 0, -5);   // stands for a far-away tower: behind the start of the rail
  scene.add(candle, arrow, tower);
  const lens1 = makeLensRider(), lens2 = makeLensRider();
  scene.add(lens1, lens2);
  const scrCanvas = document.createElement('canvas');
  scrCanvas.width = scrCanvas.height = 384;
  const scrTex = new THREE.CanvasTexture(scrCanvas);
  scrTex.colorSpace = THREE.SRGBColorSpace;
  const screen = makeScreen(scrTex);
  screen.userData.body.material = MAT.dark.clone();
  const eye = makeEye();
  scene.add(screen, eye);
  const bundle = new THREE.Mesh(new THREE.BufferGeometry(), coneMat);
  bundle.renderOrder = 4;
  scene.add(bundle);

  const st = () => flat.state;
  const objDrag = { planeY: RAIL_Y, onDrag: p => flat.moveTo('g', p.x / K + 40), isEnabled: () => !st().locked.includes('g') };
  bench.draggable(candle, objDrag);
  bench.draggable(arrow, objDrag);
  bench.draggable(lens2, { planeY: RAIL_Y, onDrag: p => flat.moveTo('d', p.x / K + 40), isEnabled: () => st().two && !st().locked.includes('d') });
  bench.draggable(screen, { planeY: RAIL_Y, onDrag: p => flat.moveTo('s', p.x / K + 40), isEnabled: () => st().view === 'screen' && !st().locked.includes('s') });

  const labT = bench.label(tower, { offset: new THREE.Vector3(0, 3.7, 0), className: 'is-name' });
  const labA = bench.label(arrow, { offset: new THREE.Vector3(0, AH + 0.45, 0), className: 'is-name' });
  const lab1 = bench.label(lens1, { offset: new THREE.Vector3(0, AH + LENS_R + 0.25, 0), className: 'is-name' });
  const lab2 = bench.label(lens2, { offset: new THREE.Vector3(0, AH + LENS_R + 0.6, 0), className: 'is-name' });

  let keys = ['', ''];
  function sync() {
    const s = st(), res = s.res;
    candle.visible = s.obj === 'candle';
    arrow.visible = s.obj === 'arrow';
    tower.visible = s.obj === 'far';
    candle.position.x = arrow.position.x = wx(s.x1 - s.g);
    const lenses = flat.lensesOf();
    const L1 = lenses.find(l => l.id === 1), L2 = lenses.find(l => l.id === 2);
    lens1.position.x = wx(L1.x);
    lens2.visible = !!L2;
    if (L2) lens2.position.set(wx(L2.x) + (Math.abs(L2.x - L1.x) < 0.6 ? 0.07 : 0), 0, 0);
    [[lens1, L1, 0], [lens2, L2, 1]].forEach(([obj, L, i]) => {
      if (!L) return;
      const k = String(L.f);
      if (keys[i] !== k) { obj.userData.lens.geometry.dispose(); obj.userData.lens.geometry = lensGeo(L.f); keys[i] = k; }
    });
    screen.visible = s.view === 'screen';
    eye.visible = s.view === 'eye';
    if (screen.visible) {
      screen.position.x = wx(res.xs);
      flat.drawPreview(scrCanvas.getContext('2d'), 384, 384, 20);
      scrTex.needsUpdate = true;
    }
    if (eye.visible) eye.position.x = wx(res.xe) + 0.22;
    // light bundle from the object tip
    bundle.visible = s.rays;
    if (s.rays) {
      const n = 36, xEnd = s.view === 'screen' ? res.xs : res.xe;
      const planes = [];
      const rings = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2, hy = Math.cos(a) * flat.D_AP / 2, hz = Math.sin(a) * flat.D_AP / 2;
        const ry = flat.tipRay(hy);
        const ty = flat.trace(lenses, ry.x0, ry.y, ry.u, xEnd);
        // z: same optics, the object tip lies on z = 0
        const uz = s.obj === 'far' ? 0 : hz / s.g;
        const tz = flat.trace(lenses, ry.x0, s.obj === 'far' ? hz : 0, uz, xEnd);
        ty.pts.forEach(([x, y], k) => {
          (rings[k] = rings[k] || [])[i] = new THREE.Vector3(wx(x), AH + y * K, tz.pts[k][1] * K);
        });
      }
      bundle.geometry.dispose();
      bundle.geometry = bundleGeo(rings);
    }
    labT.show(s.obj === 'far'); labT.text = T(STR.tower);
    labA.show(s.obj === 'arrow'); labA.text = T(STR.arrow);
    lab1.show(!!L2); lab1.text = T(STR.lens1);
    lab2.show(!!L2); lab2.text = T(STR.lens2);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.lens2_3d = function (init) {
  const flat = window.Sims.lens2(init);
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
