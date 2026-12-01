/* Wärmelehre – 3D heat transport (ES module).
   'cond': a cross of four rods (copper, aluminium, iron, glass) on a stand, wax beads along them, a Bunsen burner under
           the centre; beads drop to the table once their place reaches 55 °C.
   'conv': an upright rectangular glass loop full of water, a burner under the lower (or a heater at the upper) right
           corner and purple dye that travels with the water.
   'rad':  an infrared lamp in a reflector and three cans (black, white, shiny) with thermometer displays.
   Click the burner / lamp to start or pause. Physics, controls and the 2D graphs from sims/transfer.js.
   Registers window.Sims.transfer3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture, glowTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Klick auf Brenner / Lampe: Start und Pause · ziehen: drehen', zh: '点击燃烧器或灯：开始 / 暂停 · 拖动：旋转视角', en: 'Click the burner / lamp: start and pause · drag: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Diagramm', zh: '图像', en: 'Graph' }
};
const RU = 0.12;    // units per cm of rod

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  dark: new THREE.MeshStandardMaterial({ color: 0x24282d, roughness: 0.45 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc3c8ce, metalness: 0.9, roughness: 0.25 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc9a04a, metalness: 0.85, roughness: 0.3 }),
  wax: new THREE.MeshStandardMaterial({ color: 0xf3e6b0, roughness: 0.6 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.05, transparent: true, opacity: 0.25, depthWrite: false }),
  water: new THREE.MeshPhysicalMaterial({ color: 0x6ab6ea, roughness: 0.1, transparent: true, opacity: 0.35, depthWrite: false }),
  dye: new THREE.MeshStandardMaterial({ color: 0x8e2a8f, roughness: 0.4, transparent: true, opacity: 0.85 })
};
const ROD_COL = { cu: 0xc8743a, al: 0xb9c0c8, fe: 0x5d646c, glass: 0xbfe0f0 };

function burner() {
  const g = new THREE.Group();
  const base = mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.1, 24), M.dark); base.position.y = 0.05;
  const pipe = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 16), M.brass); pipe.position.y = 0.45;
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.45, 18, 1, true), new THREE.MeshBasicMaterial({ color: 0x5a8cff, transparent: true, opacity: 0.75, depthWrite: false }));
  flame.position.y = 0.8 + 0.22;
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.2, 0.7), new THREE.MeshBasicMaterial({ visible: false })); grip.position.y = 0.6;
  g.add(base, pipe, flame, grip);
  g.userData.flame = flame;
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 4.2, 6.6), target: new THREE.Vector3(0, 1.0, 0),
    fov: 36, minDistance: 2.5, maxDistance: 18, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);
  const G = { cond: new THREE.Group(), conv: new THREE.Group(), rad: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));
  const toggle = () => flat.toggle();

  /* ---- conduction cross ---- */
  const H = 1.35;
  const hub = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 20), M.brass); hub.position.y = H;
  G.cond.add(hub);
  const stand = mesh(new THREE.CylinderGeometry(0.03, 0.03, H, 10), M.steel); stand.position.set(0, H / 2, -0.25);
  G.cond.add(stand);
  const dirs = { cu: [1, 0], al: [0, -1], fe: [-1, 0], glass: [0, 1] };
  const beads = [];
  Object.entries(dirs).forEach(([k, [dx, dz]]) => {
    const rod = mesh(new THREE.CylinderGeometry(0.035, 0.035, 20 * RU, 12), new THREE.MeshStandardMaterial({ color: ROD_COL[k], metalness: k === 'glass' ? 0 : 0.8, roughness: 0.3, transparent: k === 'glass', opacity: k === 'glass' ? 0.6 : 1 }));
    rod.rotation.set(dz ? Math.PI / 2 : 0, 0, dx ? Math.PI / 2 : 0);
    rod.position.set(dx * 10 * RU + dx * 0.16, H, dz * 10 * RU + dz * 0.16);
    G.cond.add(rod);
    flat.BEADS.forEach(cm => {
      const b = mesh(new THREE.SphereGeometry(0.05, 12, 8), M.wax);
      const home = new THREE.Vector3(dx * (cm * RU + 0.16), H - 0.07, dz * (cm * RU + 0.16));
      b.position.copy(home);
      G.cond.add(b);
      beads.push({ m: b, k, cm, home, y: home.y, vy: 0 });
    });
  });
  const b1 = burner(); b1.position.set(0, 0, 0); b1.scale.set(1, 1.05, 1);
  G.cond.add(b1);
  bench.pickable(b1, toggle, { isEnabled: () => !locked('run') && flat.state.mode === 'cond' });
  const rodLabs = Object.entries(dirs).map(([k, [dx, dz]]) => { const l = bench.label(new THREE.Vector3(dx * 2.75, H + 0.15, dz * 2.75), { offset: new THREE.Vector3(0, 0, 0) }); l.k = k; return l; });

  /* ---- convection loop ---- */
  const LW = 3.0, LH = 2.2, LY = 0.6;
  const loopPts = [[LW / 2, LY], [LW / 2, LY + LH], [-LW / 2, LY + LH], [-LW / 2, LY]];
  const curve = new THREE.CurvePath();
  for (let i = 0; i < 4; i++) { const a = loopPts[i], b = loopPts[(i + 1) % 4]; curve.add(new THREE.LineCurve3(new THREE.Vector3(a[0], a[1], 0), new THREE.Vector3(b[0], b[1], 0))); }
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 200, 0.14, 16, true), M.glass); tube.renderOrder = 6;
  const water = new THREE.Mesh(new THREE.TubeGeometry(curve, 200, 0.12, 12, true), M.water); water.renderOrder = 4;
  G.conv.add(tube, water);
  [-LW / 2, LW / 2].forEach(x => { const s = mesh(new THREE.CylinderGeometry(0.03, 0.03, LY + 0.3, 10), M.steel); s.position.set(x, (LY + 0.3) / 2 - 0.15, -0.2); G.conv.add(s); });
  const dyeDots = Array.from({ length: 40 }, () => { const d = mesh(new THREE.SphereGeometry(0.07, 10, 8), M.dye, { cast: false }); d.renderOrder = 5; G.conv.add(d); return d; });
  const b2 = burner();
  G.conv.add(b2);
  bench.pickable(b2, toggle, { isEnabled: () => !locked('run') && flat.state.mode === 'conv' });

  /* ---- radiation ---- */
  const lamp = new THREE.Group();
  const lstand = mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 10), M.steel); lstand.position.y = 0.7;
  const lbase = mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.06, 24), M.dark); lbase.position.y = 0.03;
  const refl = mesh(new THREE.CylinderGeometry(0.45, 0.2, 0.45, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0xd8dde2, metalness: 0.9, roughness: 0.2, side: THREE.DoubleSide }));
  refl.rotation.z = -Math.PI / 2; refl.position.set(0.25, 1.4, 0);
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0x552222, emissive: 0x000000 });
  const bulb = mesh(new THREE.SphereGeometry(0.2, 20, 14), bulbMat); bulb.position.set(0.2, 1.4, 0);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xff5530, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  glow.scale.setScalar(1.6); glow.position.set(0.35, 1.4, 0);
  const lgrip = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.6, 0.8), new THREE.MeshBasicMaterial({ visible: false })); lgrip.position.y = 0.9;
  lamp.add(lstand, lbase, refl, bulb, glow, lgrip);
  G.rad.add(lamp);
  G.rad.rotation.y = -0.75;   // turn the row of cans across the view so they do not hide each other
  bench.pickable(lamp, toggle, { isEnabled: () => !locked('run') && flat.state.mode === 'rad' });
  const CAN_MAT = { black: new THREE.MeshStandardMaterial({ color: 0x1b1b1b, roughness: 0.9 }), white: new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.8 }), shiny: new THREE.MeshStandardMaterial({ color: 0xf4f7fa, metalness: 0.75, roughness: 0.22, envMapIntensity: 1.6 }) };
  const cans = Object.keys(CAN_MAT).map((k, i) => {
    const c = new THREE.Group();
    const body = mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.9, 28), CAN_MAT[k]); body.position.y = 0.45;
    const probe = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.6, 8), M.steel); probe.position.set(0.1, 1.05, 0);
    c.add(body, probe);
    c.userData.k = k;
    c.userData.z = (i - 1) * 1.15;
    G.rad.add(c);
    return c;
  });
  const canLabs = cans.map((c, i) => bench.label(c, { offset: new THREE.Vector3(0, [2.35, 1.85, 1.35][i], 0) }));   // staggered so they never overlap

  function labels() {
    const st = flat.state, mode = st.mode;
    rodLabs.forEach(l => { l.show(mode === 'cond'); l.text = `${T(flat.RODS[l.k].name)}`; });
    canLabs.forEach((l, i) => { l.show(mode === 'rad'); const k = cans[i].userData.k; l.text = `${T(flat.CANS[k].name)}: ${I18N.num(st.res.T ? st.res.T[k] : 20, 1)} °C`; });
  }
  bench.onFrame(dt => {
    const st = flat.state, mode = st.mode;
    Object.entries(G).forEach(([k, g]) => { g.visible = k === mode; });
    labels();
    if (mode === 'cond') {
      b1.userData.flame.visible = st.run;
      beads.forEach(b => {
        const melted = flat.rodT(b.k, b.cm, st.t) >= 55;
        if (melted) { if (b.y > 0.05) { b.vy -= 9.8 * dt; b.y = Math.max(0.05, b.y + b.vy * dt); } }
        else { b.y = b.home.y; b.vy = 0; }
        b.m.position.set(b.home.x, b.y, b.home.z);
      });
    }
    if (mode === 'conv') {
      const top = st.heatAt === 'top';
      b2.position.set(LW / 2, top ? LY + LH - 1.1 : LY - 1.08, 0);
      b2.visible = true;
      b2.userData.flame.visible = st.run;
      const per = 2 * (LW + LH);
      const at = s => {
        s = ((s % per) + per) % per;
        if (s < LH) return [LW / 2, LY + s];
        s -= LH; if (s < LW) return [LW / 2 - s, LY + LH];
        s -= LW; if (s < LH) return [-LW / 2, LY + LH - s];
        s -= LH; return [-LW / 2 + s, LY];
      };
      const ph = st.phase / 100 * 1.0;          // 2D px → loop units (approx.)
      const spread = Math.min(per * 0.9, ph * 0.9 + 0.2);
      dyeDots.forEach((d, i) => { const [x, y] = at(LH + LW + ph - i / 40 * spread); d.position.set(x, y, 0); });
    }
    if (mode === 'rad') {
      const on = st.run && st.start === 'cold';
      bulbMat.emissive.setRGB(on ? 1 : 0, on ? 0.25 : 0, on ? 0.1 : 0);
      glow.material.opacity = on ? 0.9 : 0;
      cans.forEach(c => c.position.set(-1.6 + st.d * 7.5, 0, c.userData.z));   // 20 cm → 1.5 units from the lamp
      lamp.position.set(-2.2, 0, 0);
    }
  });

  function sync() { labels(); }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.transfer3d = function (init) {
  const flat = window.Sims.transfer(init);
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
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      hint.textContent = T(STR.view);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      schemTitle.textContent = T(STR.schem);
      if (view) view.sync();
    }
  };
};
