/* Wärmelehre – 3D set-up for heating (ES module). A glass beaker on a cork mat with water, cooking oil or crushed ice,
   an immersion heater (glowing coil, handle and cable) plugged into an energy meter (LCD: kJ and W, click it to switch
   the heater on and off) and a digital thermometer whose probe dips into the beaker. Ice cubes shrink while melting,
   bubbles rise and steam leaves when the water boils, and the level drops as water boils away.
   Physics, controls and graph from sims/heater.js. Registers window.Sims.heater3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:   { de: 'Klick auf das Energiemessgerät: Tauchsieder ein/aus · ziehen: drehen', zh: '点击电能表：接通 / 断开电热器 · 拖动：旋转视角', en: 'Click the energy meter: heater on/off · drag: rotate' },
  reset:  { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem:  { de: 'Diagramm', zh: '图像', en: 'Graph' },
  thermo: { de: 'Thermometer', zh: '温度计', en: 'thermometer' },
  energy: { de: 'Energiemessgerät', zh: '电能表', en: 'energy meter' }
};

const U = 0.2;                       // scene units per cm
const BR = 3.0, BH = 13;             // beaker inner radius and height (cm)
const AREA = Math.PI * BR * BR;      // cm²
const RHO = { water: 1.0, oil: 0.92, ice: 0.92 };

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  dark:   new THREE.MeshStandardMaterial({ color: 0x24282d, roughness: 0.4 }),
  steel:  new THREE.MeshStandardMaterial({ color: 0xc3c8ce, metalness: 0.9, roughness: 0.25 }),
  cork:   new THREE.MeshStandardMaterial({ color: 0xa97c50, roughness: 0.9 }),
  white:  new THREE.MeshStandardMaterial({ color: 0xeceeef, roughness: 0.5 }),
  cable:  new THREE.MeshStandardMaterial({ color: 0x1b1d20, roughness: 0.6 }),
  glass:  new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.04, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
  ice:    new THREE.MeshPhysicalMaterial({ color: 0xe6f6ff, roughness: 0.15, transparent: true, opacity: 0.75, transmission: 0.2 }),
  bubble: new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, roughness: 0.1, depthWrite: false })
};

function lcd(w, h) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return { c, tex, mesh: new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })) };
}

function cable(pts, r = 0.035) {
  return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 80, r, 8), M.cable);
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.6, 4.9, 9.6), target: new THREE.Vector3(0.2, 1.9, 0),
    fov: 34, minDistance: 3.5, maxDistance: 18, designAspect: 1.5, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  /* ---------- beaker with contents ---------- */
  const beaker = new THREE.Group();
  const mat = mesh(new THREE.CylinderGeometry(BR * U + 0.35, BR * U + 0.35, 0.08, 48), M.cork);
  mat.position.y = 0.04;
  const r = BR * U + 0.03, bh = BH * U;
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(r, r, bh, 48, 1, true), M.glass);
  wall.position.y = 0.08 + bh / 2; wall.renderOrder = 6;
  const bottom = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.05, 48), M.glass);
  bottom.position.y = 0.105;
  const rim = mesh(new THREE.TorusGeometry(r, 0.025, 8, 48), M.glass, { cast: false });
  rim.rotation.x = Math.PI / 2; rim.position.y = 0.08 + bh;
  const liqMat = new THREE.MeshPhysicalMaterial({ color: 0x6ab6ea, roughness: 0.1, transparent: true, opacity: 0.45, depthWrite: false });
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(BR * U, BR * U, 1, 48), liqMat);
  liquid.renderOrder = 4;
  const surfMat = new THREE.MeshStandardMaterial({ color: 0x9fd2f4, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide });
  const surface = new THREE.Mesh(new THREE.CircleGeometry(BR * U, 48), surfMat);
  surface.rotation.x = -Math.PI / 2; surface.renderOrder = 5;
  beaker.add(mat, wall, bottom, rim, liquid, surface);
  const FLOOR = 0.13;
  // crushed ice: chunks with fixed random places
  const ice = new THREE.Group();
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const chunks = [];
  for (let i = 0; i < 26; i++) {
    const s = 0.16 + rnd() * 0.1;
    const c = mesh(new RoundedBoxGeometry(s, s * (0.8 + rnd() * 0.4), s, 2, 0.04), M.ice, { cast: false });
    const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * (BR * U - 0.2);
    c.userData = { x: Math.cos(a) * rr, z: Math.sin(a) * rr, layer: i / 26, s };
    c.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
    ice.add(c); chunks.push(c);
  }
  beaker.add(ice);
  scene.add(beaker);

  /* ---------- immersion heater ---------- */
  const heater = new THREE.Group();
  const coilPts = [];
  for (let i = 0; i <= 160; i++) { const t = i / 160, a = t * Math.PI * 2 * 4; coilPts.push(new THREE.Vector3(Math.cos(a) * 0.34, FLOOR + 0.12 + t * 0.32, Math.sin(a) * 0.34)); }
  const coilMat = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.8, roughness: 0.3, emissive: 0x000000 });
  const coil = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 320, 0.035, 8), coilMat);
  const rod = mesh(new THREE.CylinderGeometry(0.035, 0.035, bh + 0.2, 12), M.steel);
  rod.position.set(0.34, FLOOR + 0.44 + (bh + 0.2) / 2 - 0.1, 0);
  const handle = mesh(new RoundedBoxGeometry(0.22, 0.6, 0.22, 3, 0.06), M.dark);
  handle.position.set(0.34, FLOOR + 0.44 + bh + 0.3, 0);
  heater.add(coil, rod, handle);
  heater.position.set(-0.1, 0, 0.05);
  scene.add(heater);

  /* ---------- energy meter ---------- */
  const em = new THREE.Group();
  const emBody = mesh(new RoundedBoxGeometry(1.7, 1.0, 1.0, 4, 0.08), M.white);
  emBody.position.y = 0.5;
  const emLcd = lcd(1.3, 0.55);
  emLcd.mesh.position.set(0, 0.62, 0.505);
  const led = mesh(new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshStandardMaterial({ color: 0x441111, emissive: 0x000000 }));
  led.position.set(0.66, 0.2, 0.5);
  const btn = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 20), new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.4 }));
  btn.rotation.x = Math.PI / 2; btn.position.set(0.4, 0.2, 0.52);
  em.add(emBody, emLcd.mesh, led, btn);
  em.position.set(-3.0, 0, -0.4);
  em.rotation.y = 0.35;
  scene.add(em);
  const emLab = bench.label(em, { offset: new THREE.Vector3(0, 1.35, 0) });
  bench.pickable(em, () => flat.toggle(), { isEnabled: () => !flat.state.locked.includes('on') && !flat.state.stopped });

  /* ---------- thermometer ---------- */
  const th = new THREE.Group();
  const thBody = mesh(new RoundedBoxGeometry(1.1, 0.35, 0.75, 3, 0.08), new THREE.MeshStandardMaterial({ color: 0x2f6fb8, roughness: 0.45 }));
  thBody.position.y = 0.175;
  const thLcd = lcd(0.85, 0.42);
  thLcd.mesh.rotation.x = -Math.PI / 2;
  thLcd.mesh.position.set(0, 0.355, -0.05);
  th.add(thBody, thLcd.mesh);
  th.position.set(2.6, 0, 0.9);
  th.rotation.y = -0.4;
  scene.add(th);
  const thLab = bench.label(th, { offset: new THREE.Vector3(0, 0.75, 0) });
  // probe: steel rod leaning into the beaker
  const pTop = new THREE.Vector3(0.95, FLOOR + bh + 0.55, -0.2), pTip = new THREE.Vector3(-0.15, FLOOR + 0.35, -0.2);
  const probe = mesh(new THREE.CylinderGeometry(0.025, 0.025, pTop.distanceTo(pTip), 10), M.steel);
  probe.position.copy(pTop).lerp(pTip, 0.5);
  probe.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pTop.clone().sub(pTip).normalize());
  const grip = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.45, 12), M.dark);
  const dir = pTop.clone().sub(pTip).normalize();
  grip.position.copy(pTop).addScaledVector(dir, 0.2);
  grip.quaternion.copy(probe.quaternion);
  scene.add(probe, grip);
  scene.updateMatrixWorld(true);
  const gripEnd = pTop.clone().addScaledVector(dir, 0.42);
  scene.add(cable([gripEnd, gripEnd.clone().add(new THREE.Vector3(0.4, 0.3, 0)), new THREE.Vector3(2.4, 1.0, 0.6), new THREE.Vector3(2.4, 0.2, 0.7)], 0.025));
  const hTop = handle.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.3, 0));
  const emSock = em.localToWorld(new THREE.Vector3(-0.5, 0.5, 0.0));
  scene.add(cable([hTop, hTop.clone().add(new THREE.Vector3(-0.3, 0.2, 0)), new THREE.Vector3(-1.6, 1.9, -0.3), new THREE.Vector3(-2.3, 0.8, -0.3), emSock]));
  scene.add(cable([em.localToWorld(new THREE.Vector3(0.5, 0.3, -0.5)), new THREE.Vector3(-2.6, 0.05, -2.0), new THREE.Vector3(-4.0, 0.05, -3.5)], 0.04));

  /* ---------- bubbles and steam ---------- */
  const bubbles = [];
  const bGeo = new THREE.SphereGeometry(1, 10, 8);
  for (let i = 0; i < 40; i++) { const b = new THREE.Mesh(bGeo, M.bubble); b.visible = false; b.renderOrder = 5; beaker.add(b); bubbles.push({ m: b, live: false }); }
  const steamTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  const puffs = [];
  for (let i = 0; i < 24; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex, transparent: true, opacity: 0, depthWrite: false })); s.visible = false; scene.add(s); puffs.push({ s, live: false }); }

  let lastE = '', lastT = '';
  function drawLcds(st, res) {
    const e = `${res.E.toFixed(2)}|${st.on}`;
    if (e !== lastE) {
      lastE = e;
      const c = emLcd.c.getContext('2d');
      c.fillStyle = '#b9c7a8'; c.fillRect(0, 0, 512, 256);
      c.fillStyle = '#1d2418'; c.textBaseline = 'middle';
      c.font = 'bold 110px "Consolas", "Courier New", monospace'; c.textAlign = 'right'; c.fillText(res.E.toFixed(2), 380, 92);
      c.font = '700 50px "Segoe UI", Arial, sans-serif'; c.textAlign = 'left'; c.fillText('kJ', 395, 110);
      c.font = 'bold 64px "Consolas", "Courier New", monospace'; c.textAlign = 'right'; c.fillText(st.on ? '200' : '0', 380, 200);
      c.font = '700 44px "Segoe UI", Arial, sans-serif'; c.textAlign = 'left'; c.fillText('W', 395, 208);
      emLcd.tex.needsUpdate = true;
    }
    const t = res.Tshown.toFixed(1);
    if (t !== lastT) {
      lastT = t;
      const c = thLcd.c.getContext('2d');
      c.fillStyle = '#0d0f0e'; c.fillRect(0, 0, 512, 256);
      c.fillStyle = '#5dff8a'; c.textBaseline = 'middle';
      c.font = 'bold 140px "Consolas", "Courier New", monospace'; c.textAlign = 'right'; c.fillText(t, 390, 132);
      c.font = '600 60px "Segoe UI", Arial, sans-serif'; c.textAlign = 'left'; c.fillText('°C', 400, 150);
      thLcd.tex.needsUpdate = true;
    }
  }

  function labels() {
    const res = flat.state.res;
    emLab.text = `${T(STR.energy)}: ${I18N.num(res.E, 2)} kJ`;
    thLab.text = `${T(STR.thermo)}: ${I18N.num(res.Tshown, 1)} °C`;
  }

  bench.onFrame(dt => {
    const st = flat.state, res = st.res;
    drawLcds(st, res);
    labels();
    // contents
    const sub = st.sub;
    const water = sub !== 'oil';
    liqMat.color.setHex(sub === 'oil' ? 0xe0b43a : 0x6ab6ea);
    liqMat.opacity = sub === 'oil' ? 0.7 : 0.45;
    surfMat.color.setHex(sub === 'oil' ? 0xf0c850 : 0x9fd2f4);
    let iceMass = 0;
    if (sub === 'ice') iceMass = res.phase === 'solid' ? st.m : res.phase === 'melting' ? st.m * (1 - res.frac) : 0;
    const boiled = res.phase === 'boiling' ? res.frac : 0;
    const liqMass = (st.m - iceMass) * (1 - boiled);
    const level = liqMass / RHO[water ? 'water' : 'oil'] / AREA + iceMass / RHO.ice / AREA * 0.25;   // cm (ice under water displaces)
    const icePile = iceMass / RHO.ice / AREA * 1.0;                                              // cm, loose crushed ice
    liquid.visible = surface.visible = level > 0.05;
    liquid.scale.y = Math.max(0.01, level * U);
    liquid.position.y = FLOOR + level * U / 2;
    surface.position.y = FLOOR + level * U;
    const kIce = st.m ? Math.cbrt(iceMass / st.m) : 0;
    chunks.forEach(c => {
      const u = c.userData;
      c.visible = iceMass > 0.5 && u.layer < 0.35 + 0.65 * kIce;
      c.scale.setScalar(Math.max(0.05, kIce));
      const y = FLOOR + u.s / 2 + u.layer * Math.max(0.1, icePile * U - u.s);
      c.position.set(u.x, Math.max(y, Math.min(FLOOR + level * U - u.s * 0.3, y + 1)), u.z);
    });
    // heater glow
    const on = st.on;
    const k = on ? 0.9 : 0;
    coilMat.emissive.lerp(new THREE.Color(k, k * 0.25, 0), Math.min(1, dt * 3));
    led.material.emissive.setHex(on ? 0xff2a1a : 0x000000);
    // bubbles: few when hot, many when boiling
    const rate = on && res.phase === 'boiling' ? 60 : on && water && res.T > 70 ? (res.T - 70) * 0.6 : 0;
    bubbles.forEach(b => {
      if (!b.live && Math.random() < rate * dt / bubbles.length * 4) {
        const a = Math.random() * Math.PI * 2;
        b.m.position.set(Math.cos(a) * 0.34, FLOOR + 0.2 + Math.random() * 0.25, Math.sin(a) * 0.34);
        b.m.scale.setScalar(0.03 + Math.random() * 0.04);
        b.m.visible = true; b.live = true; b.v = 0.6 + Math.random() * 0.6;
      }
      if (b.live) {
        b.m.position.y += b.v * dt;
        b.m.position.x += (Math.random() - 0.5) * 0.02;
        if (b.m.position.y > surface.position.y - 0.02) { b.live = false; b.m.visible = false; }
      }
    });
    const steamRate = res.phase === 'boiling' && on ? 14 : 0;
    puffs.forEach(p => {
      if (!p.live && Math.random() < steamRate * dt / puffs.length * 3) {
        p.s.position.set((Math.random() - 0.5) * 0.6, FLOOR + bh + 0.05, (Math.random() - 0.5) * 0.6);
        p.s.scale.setScalar(0.4); p.age = 0; p.live = true; p.s.visible = true;
      }
      if (p.live) {
        p.age += dt;
        p.s.position.y += 0.5 * dt;
        p.s.scale.setScalar(0.4 + p.age * 0.7);
        p.s.material.opacity = Math.max(0, 0.45 * (1 - p.age / 2.2));
        if (p.age > 2.2) { p.live = false; p.s.visible = false; }
      }
    });
  });

  function sync() { labels(); }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.heater3d = function (init) {
  const flat = window.Sims.heater(init);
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
