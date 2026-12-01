/* Mechanik – 3D view of gravitation and orbits (ES module). A dark space scene with stars.
   'cannon': the Earth (procedural continents) with a high mountain and a cannon at the launch height r₀, the flight
   path as a glowing trail and the fired body. 'kepler': the Sun with a glow, the planet, its orbit and the areas
   swept in equal times. The whole picture is scaled so that the orbit fits; click the cannon / the Sun to start.
   Physics, controls and the 2D top view from sims/orbit.js. Registers window.Sims.orbit3d(init). */
import { THREE, createBench, makeCanvasTexture, glowTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Klick auf Kanone bzw. Sonne: Start · ziehen: drehen · Mausrad: zoomen', zh: '点击大炮或太阳：开始 · 拖动：旋转视角 · 滚轮：缩放', en: 'Click the cannon / the Sun: start · drag: rotate · wheel: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Draufsicht', zh: '俯视图', en: 'Top view' },
  earth: { de: 'Erde', zh: '地球', en: 'Earth' },
  sun:   { de: 'Sonne', zh: '太阳', en: 'Sun' }
};
const VIEW_R = 3.0;      // scene units the picture radius is scaled to

function earthTex() {
  return makeCanvasTexture(1024, 512, (c, w, h) => {
    c.fillStyle = '#1f5fae'; c.fillRect(0, 0, w, h);
    let seed = 5;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 46; i++) {
      const x = rnd() * w, y = h * (0.15 + rnd() * 0.7), r = 20 + rnd() * 70;
      c.fillStyle = rnd() > 0.35 ? '#4f8f45' : '#b59a62';
      c.beginPath();
      for (let k = 0; k <= 16; k++) { const a = k / 16 * Math.PI * 2, rr = r * (0.6 + rnd() * 0.5); c.lineTo(x + Math.cos(a) * rr * 1.4, y + Math.sin(a) * rr); }
      c.fill();
    }
    c.fillStyle = '#f2f6fa'; c.fillRect(0, 0, w, 10); c.fillRect(0, h - 10, w, 10);
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 7.2, 6.8), target: new THREE.Vector3(0, 0, -0.3),
    fov: 40, minDistance: 2, maxDistance: 40, designAspect: 1.3, background: 0x05070d, maxPolar: 1.5
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  bench.table.visible = false;
  scene.fog = null;
  const locked = k => flat.state.locked.includes(k);

  // stars
  const sp = [];
  let seed = 9;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 1400; i++) {
    const u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, r = 60;
    sp.push(Math.sqrt(1 - u * u) * Math.cos(a) * r, u * r, Math.sqrt(1 - u * u) * Math.sin(a) * r);
  }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, sizeAttenuation: true })));

  const world = new THREE.Group();     // scaled so the orbit fits
  scene.add(world);
  // physics (x, y) → scene: the launch point (0, r₀) lies on the left, the shot flies towards the viewer
  const map = (x, y) => new THREE.Vector3(-y, 0, x);

  /* --- Earth with mountain and cannon --- */
  const earthG = new THREE.Group();
  const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.8 }));
  earth.rotation.x = 1.1;
  earthG.add(earth);
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(1.03, 48, 32), new THREE.MeshBasicMaterial({ color: 0x7fb6ff, transparent: true, opacity: 0.12, side: THREE.BackSide }));
  earthG.add(atmo);
  world.add(earthG);
  const cannon = new THREE.Group();
  const mount = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.2, 18), new THREE.MeshStandardMaterial({ color: 0x8a7a66, roughness: 0.9 }));
  mount.position.y = 0.1;
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.14, 12), new THREE.MeshStandardMaterial({ color: 0x2b2f34, metalness: 0.6, roughness: 0.4 }));
  barrel.rotation.z = -Math.PI / 2; barrel.position.set(0.05, 0.215, 0);
  const cgrip = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), new THREE.MeshBasicMaterial({ visible: false }));
  cgrip.position.y = 0.15;
  cannon.add(mount, barrel, cgrip);
  world.add(cannon);
  bench.pickable(cannon, () => flat.fire(), { isEnabled: () => !locked('fire') });
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1, 8), new THREE.MeshStandardMaterial({ color: 0x9aa3ad, metalness: 0.5, roughness: 0.4 }));
  world.add(tower);
  const earthLab = bench.label(earthG, { offset: new THREE.Vector3(0, 0, 0.9) });

  /* --- Sun --- */
  const sunG = new THREE.Group();
  const sun = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), new THREE.MeshBasicMaterial({ color: 0xffd24a }));
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffb030, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.scale.setScalar(5);
  const sunLight = new THREE.PointLight(0xfff1d0, 3, 0, 0);
  sunG.add(sun, glow, sunLight);
  scene.add(sunG);
  bench.pickable(sunG, () => flat.fire(), { isEnabled: () => !locked('fire') });

  /* --- body, trail, sectors --- */
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshStandardMaterial({ color: 0xff5a4a, emissive: 0x401010, roughness: 0.5 }));
  scene.add(body);
  const MAXP = 8000;
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(MAXP * 3), 3));
  const trailMat = new THREE.LineBasicMaterial({ color: 0xffcc66 });
  const trail = new THREE.Line(trailGeo, trailMat);
  trail.frustumCulled = false;
  scene.add(trail);
  const secMats = [new THREE.MeshBasicMaterial({ color: 0xe0a03d, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false }),
    new THREE.MeshBasicMaterial({ color: 0x3d7be0, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false })];
  const secGroup = new THREE.Group();
  scene.add(secGroup);
  let secCount = -1, secKey = '';

  let scale = 1, lastExt = 0, lastLen = -1, lastFirst = null;
  function frameScale() {
    const st = flat.state;
    const p = flat.PLANETS[st.planet];
    const ext = st.mode === 'cannon' ? Math.max(1.6, st.r0 * 1.25, Math.min(40, maxR(st) * 1.08)) : p.a * (1 + p.e) * 1.1;
    if (Math.abs(ext - lastExt) / ext < 0.02) return;
    lastExt = ext;
    scale = VIEW_R / ext;
    lastLen = -1;
  }
  function maxR(st) { let m = 0; st.path.forEach(q => { m = Math.max(m, Math.hypot(q[0], q[1])); }); return m; }

  bench.onFrame(() => {
    const st = flat.state;
    const can = st.mode === 'cannon';
    frameScale();
    earthG.visible = cannon.visible = tower.visible = can;
    sunG.visible = !can;
    earthLab.show(can && scale < 1.2);
    if (can) {
      earthG.scale.setScalar(scale);
      earthG.position.set(0, 0, 0);
      world.scale.setScalar(1);
      const top = map(0, st.r0).multiplyScalar(scale);
      cannon.position.copy(top);
      cannon.scale.setScalar(Math.max(0.6, Math.min(2.2, scale)));
      cannon.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, -1, 0)));
      // tower from the surface to the launch height when r₀ > 1
      const h = (st.r0 - 1) * scale;
      tower.visible = st.r0 > 1;
      tower.scale.set(1, Math.max(0.001, h), 1);
      tower.position.copy(map(0, 1 + (st.r0 - 1) / 2).multiplyScalar(scale));
      tower.rotation.set(0, 0, Math.PI / 2);
      earthLab.text = T(STR.earth);
    } else {
      sunG.scale.setScalar(Math.max(0.08, Math.min(0.22, scale * 0.05)));
    }
    // body
    const bp = map(st.x, st.y).multiplyScalar(scale);
    body.position.copy(bp);
    body.scale.setScalar(can ? Math.max(0.04, Math.min(0.08, 0.05 * scale)) : 0.12);
    body.material.color.set(can ? 0xff5a4a : flat.PLANETS[st.planet].color);
    // trail
    const path = st.path;
    if (path.length !== lastLen || path[0] !== lastFirst) {
      lastLen = path.length; lastFirst = path[0];
      const arr = trailGeo.attributes.position.array;
      const n = Math.min(MAXP, path.length);
      for (let i = 0; i < n; i++) { const q = path[path.length - n + i]; const v = map(q[0], q[1]); arr[i * 3] = v.x * scale; arr[i * 3 + 1] = 0; arr[i * 3 + 2] = v.z * scale; }
      trailGeo.attributes.position.needsUpdate = true;
      trailGeo.setDrawRange(0, n);
    }
    trailMat.color.set(can ? 0xffcc66 : flat.PLANETS[st.planet].color);
    // Kepler sectors (triangle fans between equal-time marks)
    const key = st.mode + st.planet + scale.toFixed(4);
    if (!can && (st.sectors.length !== secCount || key !== secKey)) {
      secCount = st.sectors.length; secKey = key;
      secGroup.children.slice().forEach(m => { secGroup.remove(m); m.geometry.dispose(); });
      const sec = st.sectors;
      for (let i = 0; i + 1 < sec.length; i++) {
        const a0 = Math.atan2(sec[i][1], sec[i][0]);
        const nrm = z => (Math.atan2(z[1], z[0]) - a0 + 4 * Math.PI) % (2 * Math.PI);
        const span = nrm(sec[i + 1]) || 2 * Math.PI;
        const pts = [sec[i]].concat(st.path.filter(q => { const v = nrm(q); return v > 1e-6 && v < span; }).sort((p1, p2) => nrm(p1) - nrm(p2))).concat([sec[i + 1]]);
        const pos = [];
        for (let k = 0; k + 1 < pts.length; k++) { const a = map(pts[k][0], pts[k][1]).multiplyScalar(scale), b = map(pts[k + 1][0], pts[k + 1][1]).multiplyScalar(scale); pos.push(0, 0, 0, a.x, 0, a.z, b.x, 0, b.z); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        const m = new THREE.Mesh(g, secMats[i % 2]); m.renderOrder = 2;
        secGroup.add(m);
      }
    }
    secGroup.visible = !can;
  });

  function sync() { lastExt = 0; lastLen = -1; secCount = -1; earthLab.text = T(STR.earth); }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.orbit3d = function (init) {
  const flat = window.Sims.orbit(init);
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
