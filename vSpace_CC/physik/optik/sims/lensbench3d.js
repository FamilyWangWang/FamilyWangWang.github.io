/* Optik – 3D optical bench (ES module).
   An aluminium rail with a cm scale; riders carry a burning candle, a glass lens and a white screen.
   The picture on the screen is computed from the thin-lens model (sharpness, size, brightness).
   In eye mode the lens and the screen sit inside a cut-open eyeball model, with optional glasses.
   Physics, controls and the 2D construction come from sims/lensbench.js.
   Registers window.Sims.lensbench3d(init) with the same interface as Sims.lensbench. */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture, glowTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Ziehen: drehen · Kerze / Schirm ziehen: verschieben · Scrollen: zoomen', zh: '拖动空白处：旋转视角 · 拖动蜡烛 / 光屏：移动 · 滚轮：缩放', en: 'Drag: rotate · Drag candle / screen: move · Scroll: zoom' },
  viewEye: { de: 'Ziehen: drehen · Kerze ziehen: verschieben · Scrollen: zoomen', zh: '拖动空白处：旋转视角 · 拖动蜡烛：移动 · 滚轮：缩放', en: 'Drag: rotate · Drag the candle: move · Scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Konstruktion', zh: '光路图', en: 'Ray construction' },
  sharp: { de: '✓ scharf', zh: '✓ 清晰', en: '✓ sharp' },
  eyeLens: { de: 'Augenlinse', zh: '晶状体', en: 'eye lens' },
  retina:  { de: 'Netzhaut', zh: '视网膜', en: 'retina' },
  glasses: { de: 'Brillenglas', zh: '眼镜片', en: 'spectacle lens' }
};

const K = 0.1;               // world units per cm
const AH = 1.7;              // optical axis height
const RAIL_Y = 0.32;         // rail top
const RIDER_H = 0.2;
const LENS_R = 0.3;          // drawn lens radius (aperture 6 cm)

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const MAT = {
  alu: new THREE.MeshStandardMaterial({ color: 0xc3c8ce, metalness: 0.85, roughness: 0.32 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.45, metalness: 0.2 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x8c939b, metalness: 0.9, roughness: 0.25 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xf2fbff, roughness: 0.02, transmission: 0.97, thickness: 0.25, ior: 1.5, envMapIntensity: 1.3, transparent: true, opacity: 0.95, side: THREE.DoubleSide }),
  wax: new THREE.MeshPhysicalMaterial({ color: 0xf5efe0, roughness: 0.55, transmission: 0.15, thickness: 0.4, sheen: 0.4 })
};

/* ---------- rail ---------- */
function scaleTexture() {
  return makeCanvasTexture(4096, 128, (c, w, h) => {
    c.fillStyle = '#d6dadf'; c.fillRect(0, 0, w, h);
    const pxcm = w / 104; // rail is 104 cm long, the scale starts 2 cm in
    c.fillStyle = '#20252b';
    c.font = '600 46px "Segoe UI", Arial, sans-serif';
    c.textAlign = 'center';
    for (let r = 0; r <= 100; r++) {
      const x = (r + 2) * pxcm;
      const len = r % 10 === 0 ? 56 : r % 5 === 0 ? 38 : 22;
      c.fillRect(x - (r % 10 === 0 ? 2.5 : 1.5), 0, r % 10 === 0 ? 5 : 3, len);
      if (r % 10 === 0) c.fillText(String(r), x, 112);
    }
  });
}

function makeRail() {
  const g = new THREE.Group();
  const len = 10.4;
  const scaleMat = new THREE.MeshStandardMaterial({ map: scaleTexture(), metalness: 0.5, roughness: 0.45 });
  // BoxGeometry faces: +x, -x, +y, -y, +z (front, scale), -z
  const bar = mesh(new THREE.BoxGeometry(len, 0.14, 0.34), [MAT.alu, MAT.alu, MAT.alu, MAT.alu, scaleMat, MAT.alu]);
  bar.position.set(1, RAIL_Y - 0.07, 0);
  g.add(bar);
  const groove = mesh(new THREE.BoxGeometry(len, 0.02, 0.08), MAT.dark, { cast: false });
  groove.position.set(1, RAIL_Y + 0.001, 0);
  g.add(groove);
  [-4.1, 6.1].forEach(x => {
    const foot = mesh(new RoundedBoxGeometry(0.4, RAIL_Y - 0.14, 1.3, 2, 0.04), MAT.dark);
    foot.position.set(x, (RAIL_Y - 0.14) / 2, 0);
    g.add(foot);
  });
  return g;
}

function makeRider(width = 0.5) {
  const g = new THREE.Group();
  const body = mesh(new RoundedBoxGeometry(width, RIDER_H, 0.5, 2, 0.03), MAT.dark);
  body.position.y = RAIL_Y + RIDER_H / 2;
  g.add(body);
  const knob = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.16, 16), MAT.steel);
  knob.rotation.x = Math.PI / 2;
  knob.position.set(0, RAIL_Y + 0.1, 0.32);
  g.add(knob);
  // pointer showing the position on the scale
  const tick = mesh(new THREE.BoxGeometry(0.012, 0.09, 0.01), new THREE.MeshBasicMaterial({ color: 0xd42a20 }), { cast: false });
  tick.position.set(0, RAIL_Y - 0.03, 0.176);
  g.add(tick);
  g.userData.body = body;
  return g;
}

function post(h, y0) {
  const m = mesh(new THREE.CylinderGeometry(0.035, 0.035, h, 14), MAT.steel);
  m.position.y = y0 + h / 2;
  return m;
}

/* ---------- candle ---------- */
function makeCandle() {
  const g = makeRider();
  const top = RAIL_Y + RIDER_H;
  const plate = mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 28), MAT.steel);
  plate.position.y = top + 0.02;
  g.add(plate);
  const h = AH - top - 0.04;
  const candle = mesh(new THREE.CylinderGeometry(0.1, 0.1, h, 28), MAT.wax);
  candle.position.y = top + 0.04 + h / 2;
  g.add(candle);
  const wick = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.05, 6), new THREE.MeshBasicMaterial({ color: 0x1b1410 }), { cast: false });
  wick.position.y = AH + 0.015;
  g.add(wick);
  // flame: outer and inner teardrops + glow + light
  const prof = (w, h) => {
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      const r = w * Math.sin(Math.PI * Math.pow(t, 0.7)) * (1 - t * 0.35);
      pts.push(new THREE.Vector2(Math.max(0.0005, r), t * h));
    }
    return new THREE.LatheGeometry(pts, 24);
  };
  const flame = new THREE.Group();
  flame.position.y = AH;
  const outer = new THREE.Mesh(prof(0.07, 0.25), new THREE.MeshBasicMaterial({ color: 0xff9a2e, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
  const inner = new THREE.Mesh(prof(0.035, 0.15), new THREE.MeshBasicMaterial({ color: 0xfff3c4, toneMapped: false }));
  inner.position.y = 0.01;
  flame.add(outer, inner);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffb060, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 }));
  glow.scale.set(0.9, 0.9, 1);
  glow.position.y = 0.11;
  flame.add(glow);
  const light = new THREE.PointLight(0xffa850, 1.6, 4, 1.6);
  light.position.y = 0.12;
  flame.add(light);
  g.add(flame);
  g.userData.flame = flame;
  g.userData.light = light;
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.7, AH + 0.3, 0.8), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = (AH + 0.3) / 2;
  g.add(hit);
  return g;
}

/* ---------- lenses ---------- */
function lensGeometry(radius, tc, te) {
  // lathe profile around the y axis, then turned so the optical axis is x
  const pts = [], n = 20;
  const t = rho => te + (tc - te) * (1 - (rho / radius) ** 2);
  for (let i = 0; i <= n; i++) { const r = (i / n) * radius; pts.push(new THREE.Vector2(r, t(r) / 2)); }
  for (let i = n; i >= 0; i--) { const r = (i / n) * radius; pts.push(new THREE.Vector2(r, -t(r) / 2)); }
  const geo = new THREE.LatheGeometry(pts, 48);
  geo.rotateZ(Math.PI / 2);
  return geo;
}

function makeLensHolder(radius = LENS_R) {
  const g = new THREE.Group();
  const ring = mesh(new THREE.TorusGeometry(radius + 0.02, 0.028, 12, 48), MAT.dark);
  ring.rotation.y = Math.PI / 2;
  ring.position.y = AH;
  g.add(ring);
  const lens = new THREE.Mesh(lensGeometry(radius, 0.1, 0.02), MAT.glass);
  lens.position.y = AH;
  g.add(lens);
  g.userData.lens = lens;
  return g;
}

/* ---------- screen ---------- */
function makeScreen(texture) {
  const g = makeRider();
  const top = RAIL_Y + RIDER_H;
  const size = 2.0;
  g.add(post(AH - size / 2 - top + 0.02, top));
  const frame = mesh(new THREE.BoxGeometry(0.06, size + 0.08, size + 0.08), MAT.dark);
  frame.position.set(0.04, AH, 0);
  g.add(frame);
  const mat = new THREE.MeshStandardMaterial({ color: 0xe9e7e0, roughness: 0.92, emissive: 0xffffff, emissiveMap: texture, emissiveIntensity: 1.25 });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat);
  face.rotation.y = -Math.PI / 2;
  face.position.set(0.005, AH, 0);
  face.receiveShadow = true;
  g.add(face);
  const hit = new THREE.Mesh(new THREE.BoxGeometry(0.5, AH + size / 2, size), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = (AH + size / 2) / 2;
  g.add(hit);
  g.userData.face = face;
  return g;
}

/* ---------- eye model ---------- */
function makeEyeShell(sWorld) {
  const g = new THREE.Group();
  const rx = sWorld / 2 + 0.18, r = 1.12;
  const geo = new THREE.SphereGeometry(1, 64, 40, Math.PI, Math.PI); // back half (z < 0); front is cut open
  const shell = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: 0xf7f1ea, roughness: 0.45, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }));
  shell.scale.set(rx, r, r);
  shell.position.set(sWorld / 2 - 0.05, AH, 0);
  g.add(shell);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 96, Math.PI * 2), new THREE.MeshStandardMaterial({ color: 0xd9a99a, roughness: 0.6 }));
  rim.scale.set(rx, r, 1);
  rim.position.copy(shell.position);
  g.add(rim);
  const iris = new THREE.Mesh(new THREE.RingGeometry(LENS_R + 0.03, 0.62, 48), new THREE.MeshStandardMaterial({ color: 0x4f7fa8, roughness: 0.6, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }));
  iris.rotation.y = Math.PI / 2;
  iris.position.set(-0.06, AH, 0);
  g.add(iris);
  return g;
}

/* ---------- light bundle from the flame tip through the lens ---------- */
const coneMat = new THREE.MeshBasicMaterial({ color: 0xffb04a, transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false });
function bundleGeometry(tip, ring, far) {
  // tip → ring (incoming cone), ring → far (outgoing ruled surface)
  const pos = [];
  const n = ring.length;
  for (let i = 0; i < n; i++) {
    const a = ring[i], b = ring[(i + 1) % n];
    pos.push(tip.x, tip.y, tip.z, a.x, a.y, a.z, b.x, b.y, b.z);
    const c = far[i], d = far[(i + 1) % n];
    pos.push(a.x, a.y, a.z, c.x, c.y, c.z, b.x, b.y, b.z, b.x, b.y, b.z, c.x, c.y, c.z, d.x, d.y, d.z);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  return geo;
}

/* ---------- the view ---------- */
function createView(container, flat) {
  const st0 = flat.state;
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(-4.3, 3.5, 7.6),
    target: new THREE.Vector3(0.9, 1.3, 0),
    fov: 34, minDistance: 3, maxDistance: 18, designAspect: 1.55, exposure: 0.82, background: 0xc9c0ae
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  scene.add(makeRail());
  const LA = flat.LENS_AT;
  const xOf = r => (r - LA) * K;

  // lens on its rider
  const lensRider = makeRider();
  lensRider.add(post(AH - LENS_R - 0.05 - RAIL_Y - RIDER_H, RAIL_Y + RIDER_H));
  const lensHolder = makeLensHolder();
  lensRider.add(lensHolder);
  scene.add(lensRider);

  const candle = makeCandle();
  scene.add(candle);
  bench.draggable(candle, {
    planeY: RAIL_Y,
    onDrag: p => flat.setG(-p.x / K),
    isEnabled: () => !flat.state.locked.includes('g'),
    onHover: on => candle.userData.body.material.emissive?.setHex(on ? 0x22324a : 0x000000)
  });

  const scrCanvas = document.createElement('canvas');
  scrCanvas.width = scrCanvas.height = 512;
  const scrTex = new THREE.CanvasTexture(scrCanvas);
  scrTex.colorSpace = THREE.SRGBColorSpace;
  const screen = makeScreen(scrTex);
  scene.add(screen);
  bench.draggable(screen, {
    planeY: RAIL_Y,
    onDrag: p => flat.setS(p.x / K),
    isEnabled: () => flat.state.mode === 'bench' && !flat.state.locked.includes('s'),
    onHover: on => screen.userData.body.material.emissive?.setHex(on ? 0x22324a : 0x000000)
  });
  // riders share one dark material; give the movable ones their own so hover only lights one
  candle.userData.body.material = MAT.dark.clone();
  screen.userData.body.material = MAT.dark.clone();

  // glasses (eye mode)
  const glasses = new THREE.Group();
  const gRider = makeRider(0.3);
  gRider.position.x = -0.45;
  gRider.add(post(AH - LENS_R - 0.05 - RAIL_Y - RIDER_H, RAIL_Y + RIDER_H));
  const gHolder = makeLensHolder(LENS_R);
  gRider.add(gHolder);
  glasses.add(gRider);
  scene.add(glasses);

  let eyeShell = null, eyeKey = '';
  const bundle = new THREE.Mesh(new THREE.BufferGeometry(), coneMat);
  bundle.renderOrder = 4;
  scene.add(bundle);

  // labels
  const mk = cls => bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(), className: cls });
  const fLabels = ['F', "F'", '2F', "2F'"].map(t => { const l = mk('is-mark'); l.text = t; return l; });
  const fAnchors = fLabels.map(() => new THREE.Vector3());
  const sharpLab = mk('is-ok');
  const sharpAnchor = new THREE.Vector3();
  const nameLabs = { lens: mk('is-name'), retina: mk('is-name'), glasses: mk('is-name') };
  const nameAnchors = { lens: new THREE.Vector3(0, AH + LENS_R + 0.25, 0), retina: new THREE.Vector3(), glasses: new THREE.Vector3(-0.45, AH - LENS_R - 0.12, 0.35) };
  Object.keys(nameLabs).forEach(k => nameLabs[k].retarget(nameAnchors[k]));

  // flame flicker
  let tFl = 0;
  bench.onFrame(dt => {
    tFl += dt;
    const fl = candle.userData.flame;
    const k = 1 + 0.06 * Math.sin(tFl * 13) + 0.04 * Math.sin(tFl * 31 + 1);
    fl.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k));
    candle.userData.light.intensity = 1.5 + 0.25 * Math.sin(tFl * 17);
  });

  let lensKey = '';
  function sync() {
    const st = flat.state, res = st.res, eye = st.mode === 'eye';
    candle.position.x = xOf(LA - st.g);
    screen.position.x = xOf(LA + st.s);
    // lens shape follows the focal length (thicker = stronger)
    const key = eye ? st.f.toFixed(1) : String(st.f);
    if (key !== lensKey) {
      const tc = eye ? 0.04 + 1.2 / st.f : (st.f === 10 ? 0.15 : 0.1);
      lensHolder.userData.lens.geometry.dispose();
      lensHolder.userData.lens.geometry = lensGeometry(LENS_R, tc, 0.02);
      lensKey = key;
    }
    // eye model
    const ek = eye ? st.eye : '';
    if (ek !== eyeKey) {
      if (eyeShell) scene.remove(eyeShell);
      eyeShell = eye ? makeEyeShell(st.s * K) : null;
      if (eyeShell) scene.add(eyeShell);
      eyeKey = ek;
      screen.userData.face.material.color.setHex(eye ? 0xf0cfc6 : 0xe9e7e0);
    }
    glasses.visible = eye && !!st.glasses;
    if (glasses.visible) {
      const l = gHolder.userData.lens;
      l.geometry.dispose();
      l.geometry = st.glasses > 0 ? lensGeometry(LENS_R, 0.08, 0.02) : lensGeometry(LENS_R, 0.02, 0.1);
    }
    // screen picture
    flat.drawScreen(scrCanvas.getContext('2d'), 512, 512, true);
    scrTex.needsUpdate = true;
    // light bundle from the flame tip
    bundle.visible = st.rays;
    if (st.rays) {
      const tip = new THREE.Vector3(xOf(LA - st.g), AH + flat.G * K, 0);
      const ring = [], far = [], n = 40, rA = (flat.D / 2) * K;
      const q = 1 - st.s * res.invB;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        const c = new THREE.Vector3(0, AH + Math.cos(a) * rA, Math.sin(a) * rA);
        ring.push(c);
        // point on the screen: C·(1 − s/b) + (s, −G·s/g)
        far.push(new THREE.Vector3(st.s * K, AH + (c.y - AH) * q - flat.G * (st.s / st.g) * K, c.z * q));
      }
      bundle.geometry.dispose();
      bundle.geometry = bundleGeometry(tip, ring, far);
    }
    // labels
    fLabels.forEach((l, i) => {
      const k = [-1, 1, -2, 2][i];
      const r = LA + k * st.f;
      const show = !eye && r > 1 && r < 100 && !(k > 0 && Math.abs(k * st.f - st.s) < 2.5) && !(k < 0 && Math.abs(-k * st.f - st.g) < 2.5);
      l.show(show);
      fAnchors[i].set(xOf(r), RAIL_Y + 0.02, 0.2);
      l.retarget(fAnchors[i]);
    });
    sharpLab.show(res.sharp);
    sharpLab.text = T(STR.sharp);
    sharpAnchor.set(screen.position.x, AH + 1.15, 0);
    sharpLab.retarget(sharpAnchor);
    nameLabs.lens.show(eye); nameLabs.lens.text = T(STR.eyeLens);
    nameLabs.retina.show(eye); nameLabs.retina.text = T(STR.retina);
    nameAnchors.retina.set(screen.position.x + 0.25, AH - 1.25, 0);
    nameLabs.glasses.show(glasses.visible); nameLabs.glasses.text = T(STR.glasses);
  }

  return { sync, bench };
}

/* ---------- composite sim ---------- */
window.Sims = window.Sims || {};
window.Sims.lensbench3d = function (init) {
  const flat = window.Sims.lensbench(init);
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
      hint.textContent = T(flat.state.mode === 'eye' ? STR.viewEye : STR.view);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      schemTitle.textContent = T(STR.schem);
      if (view) view.sync();
    }
  };
};

// Building blocks shared with other optical-bench sims (e.g. sims/lens2_3d.js).
export { K, AH, RAIL_Y, RIDER_H, LENS_R, MAT, mesh, makeRail, makeRider, post, makeCandle, lensGeometry, makeLensHolder, makeScreen, coneMat };
