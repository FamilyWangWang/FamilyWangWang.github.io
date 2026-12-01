/* Wärmelehre – 3D bench for internal energy and thermodynamics (ES module). Physics, controls and 2D view
   (thermometer / p–V diagram) from sims/thermodyn.js.
   shot    : a cardboard tube with lead or copper shot on a pivot stand (1 m = 1.6 units); click it to turn it over.
             A digital thermometer is wired to a probe in the lower stopper.
   process : a glass cylinder with a piston (V = 1 L ↔ 0.8 units of height) and gas particles whose speed grows
             with √T. Isochoric: the piston is clamped; isobaric: a weight rests on it; isothermal: a water bath;
             adiabatic: foam insulation. The hot plate glows red while heat flows in, blue while heat flows out.
   stirling: the same cylinder as a hot-air engine: heater at the bottom, cooling jacket at the top, the piston drives
             a flywheel through a connecting rod. Click the flywheel to start or stop it.
   Registers window.Sims.thermodyn3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  shot:     { de: 'Rohr anklicken: umdrehen · sonst ziehen: drehen', zh: '点击管子：翻转 · 拖动其他地方：旋转视角', en: 'Click the tube: turn it over · drag elsewhere: rotate' },
  process:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  stirling: { de: 'Schwungrad anklicken: starten / anhalten · sonst ziehen: drehen', zh: '点击飞轮：启动 / 停止 · 拖动其他地方：旋转视角', en: 'Click the flywheel: start / stop · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: {
    shot:     { de: 'Fallrohr und Thermometer', zh: '落管和温度计', en: 'Shot tube and thermometer' },
    process:  { de: 'p-V-Diagramm', zh: 'p-V 图', en: 'p-V diagram' },
    stirling: { de: 'p-V-Diagramm des Kreisprozesses', zh: '循环过程的 p-V 图', en: 'p-V diagram of the cycle' }
  }
};
const CB = 0.12, HS = 0.8, CR = 0.38;   // cylinder base, units of height per litre, radius

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
function box(w, h, d, mat, r = 0.03) { return mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat); }
const M = {
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 }),
  case: new THREE.MeshStandardMaterial({ color: 0xd9d4c7, roughness: 0.55 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc4cad1, metalness: 0.85, roughness: 0.3 }),
  card: new THREE.MeshStandardMaterial({ color: 0x8c4b3a, roughness: 0.85 }),
  cork: new THREE.MeshStandardMaterial({ color: 0x5a3127, roughness: 0.8 }),
  lead: new THREE.MeshStandardMaterial({ color: 0x9aa2ab, metalness: 0.6, roughness: 0.4 }),
  copper: new THREE.MeshStandardMaterial({ color: 0xc87533, metalness: 0.7, roughness: 0.35 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.18, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }),
  water: new THREE.MeshPhysicalMaterial({ color: 0x5fa8d8, transparent: true, opacity: 0.3, roughness: 0.1, depthWrite: false }),
  foam: new THREE.MeshStandardMaterial({ color: 0xf2f0ea, roughness: 0.95, transparent: true, opacity: 0.85 }),
  gas: new THREE.MeshStandardMaterial({ color: 0x4aa3ff, roughness: 0.4, emissive: 0x103060 }),
  plate: new THREE.MeshStandardMaterial({ color: 0x3a3f46, roughness: 0.5, emissive: 0xff4020, emissiveIntensity: 0 }),
  red: new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.45 }),
  heater: new THREE.MeshStandardMaterial({ color: 0x55301f, roughness: 0.5, emissive: 0xff4a1a, emissiveIntensity: 0.6 }),
  jacket: new THREE.MeshPhysicalMaterial({ color: 0x6fb6e8, transparent: true, opacity: 0.45, roughness: 0.2 }),
  wheel: new THREE.MeshStandardMaterial({ color: 0x8a1f1f, metalness: 0.5, roughness: 0.4 })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.6, 2.7, 5.9), target: new THREE.Vector3(0.15, 1.2, 0),
    fov: 36, minDistance: 2, maxDistance: 12, designAspect: 1.5, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);
  const G = { shot: new THREE.Group(), process: new THREE.Group(), stirling: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));

  /* ---------- shot tube ---------- */
  const PIV = 1.15;
  const sfoot = box(0.8, 0.06, 0.5, M.dark, 0.02); sfoot.position.set(-0.4, 0.03, 0);
  const spost = mesh(new THREE.CylinderGeometry(0.03, 0.03, PIV, 10), M.steel); spost.position.set(-0.4, PIV / 2, -0.15);
  const saxle = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.2, 10), M.steel); saxle.rotation.x = Math.PI / 2; saxle.position.set(-0.4, PIV, -0.06);
  G.shot.add(sfoot, spost, saxle);
  const tube = new THREE.Group(); tube.position.set(-0.4, PIV, 0.05);
  const tubeBody = mesh(new THREE.CylinderGeometry(0.1, 0.1, 1, 24), M.card);
  const capA = mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.06, 24), M.cork), capB = capA.clone();
  const tgrip = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 1.9, 8), new THREE.MeshBasicMaterial({ visible: false }));
  tube.add(tubeBody, capA, capB, tgrip);
  const shotGroup = new THREE.Group(); tube.add(shotGroup);
  const shotGeo = new THREE.SphereGeometry(0.018, 8, 6);
  G.shot.add(tube);
  bench.pickable(tgrip, () => flat.turn(1), { isEnabled: () => flat.state.mode === 'shot' && !locked('turn') });
  const thermo = box(0.6, 0.35, 0.3, M.case); thermo.position.set(1.0, 0.18, 0.2);
  const thScr = mesh(new THREE.PlaneGeometry(0.44, 0.14), new THREE.MeshStandardMaterial({ color: 0x0d1a10, emissive: 0x0b2a12 })); thScr.position.set(1.0, 0.22, 0.352);
  G.shot.add(thermo, thScr);
  const thLab = bench.label(thScr, { offset: new THREE.Vector3(0, 0.28, 0), className: 'is-big' });
  const tubeLab = bench.label(saxle, { offset: new THREE.Vector3(0, 0.0, 0.55) });
  let shotKey = '';

  /* ---------- process cylinder (shared with stirling) ---------- */
  function cylinderSet(group, withAcc) {
    const g = {};
    g.plate = box(1.1, 0.1, 1.1, M.plate, 0.02); g.plate.position.set(0, 0.05, 0);
    g.glass = mesh(new THREE.CylinderGeometry(CR, CR, 2.2, 40, 1, true), M.glass, { cast: false }); g.glass.position.set(0, CB + 1.1, 0);
    g.bottom = mesh(new THREE.CylinderGeometry(CR + 0.02, CR + 0.02, 0.04, 40), M.steel); g.bottom.position.set(0, CB, 0);
    g.piston = mesh(new THREE.CylinderGeometry(CR - 0.01, CR - 0.01, 0.08, 40), M.steel);
    g.rod = mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 10), M.steel);
    group.add(g.plate, g.glass, g.bottom, g.piston, g.rod);
    g.parts = [];
    for (let i = 0; i < 36; i++) { const p = mesh(new THREE.SphereGeometry(0.035, 10, 8), M.gas, { cast: false }); p.userData = { x: (Math.random() - 0.5) * 0.5, y: Math.random(), z: (Math.random() - 0.5) * 0.5, vx: Math.random() - 0.5, vy: Math.random() - 0.5, vz: Math.random() - 0.5 }; group.add(p); g.parts.push(p); }
    if (withAcc) {
      g.clamp = mesh(new THREE.BoxGeometry(1.0, 0.06, 0.12), M.red);
      g.clampPosts = [-1, 1].map(s => { const p = mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.4, 8), M.steel); p.position.set(s * 0.48, CB + 1.2, 0); group.add(p); return p; });
      g.weight = box(0.4, 0.22, 0.4, M.dark, 0.03);
      g.bath = mesh(new THREE.BoxGeometry(1.2, 1.4, 1.2), M.water, { cast: false }); g.bath.position.set(0, CB + 0.7, 0);
      g.foam = mesh(new THREE.CylinderGeometry(CR + 0.12, CR + 0.12, 2.3, 32, 1, true), M.foam); g.foam.position.set(0, CB + 1.15, 0);
      group.add(g.clamp, g.weight, g.bath, g.foam);
    }
    return g;
  }
  const P = cylinderSet(G.process, true);
  const pLab = bench.label(P.glass, { offset: new THREE.Vector3(0.75, 0.4, 0) });
  let lastQ = 0, glow = 0;

  /* ---------- stirling ---------- */
  const S = cylinderSet(G.stirling, false);
  S.plate.material = M.dark;
  const heater = mesh(new THREE.CylinderGeometry(CR + 0.05, CR + 0.05, 0.3, 40, 1, true), M.heater); heater.position.set(0, CB + 0.15, 0);
  const jacket = mesh(new THREE.CylinderGeometry(CR + 0.07, CR + 0.07, 0.3, 40, 1, true), M.jacket, { cast: false }); jacket.position.set(0, CB + 0.62, 0);
  S.glass.scale.y = 0.5; S.glass.position.y = CB + 0.55;
  const WX = 0.85, WY = CB + 1.55;
  const wheel = new THREE.Group(); wheel.position.set(WX, WY, 0.1);
  const rim = mesh(new THREE.TorusGeometry(0.34, 0.045, 12, 48), M.wheel);
  const disk = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 40), M.wheel); disk.rotation.x = Math.PI / 2;
  const spoke = mesh(new THREE.BoxGeometry(0.62, 0.05, 0.04), M.steel);
  const crankPin = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 10), M.steel); crankPin.rotation.x = Math.PI / 2; crankPin.position.set(0.22, 0, 0.06);
  const wgrip = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.2, 16), new THREE.MeshBasicMaterial({ visible: false })); wgrip.rotation.x = Math.PI / 2;
  wheel.add(rim, disk, spoke, crankPin, wgrip);
  const wpost = mesh(new THREE.CylinderGeometry(0.035, 0.035, WY, 10), M.steel); wpost.position.set(WX, WY / 2, -0.05);
  const conrod = mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 8), M.steel);
  /* Crank geometry with a rigid connecting rod: choose crank radius CRK and rod length LROD so that the piston top
     (x = 0) moves exactly between V = 0.5 L and 1.0 L. The flywheel angle is then computed back from the piston
     height – the ideal Stirling cycle is not sinusoidal, so the wheel rests during the two isochoric steps. */
  const yTopOf = V => CB + V * HS + 0.08, Y_LO = yTopOf(0.5), Y_HI = yTopOf(1.0);
  const NA = 1440, yAt = (a, r, L) => { const px = WX + r * Math.cos(a), py = WY + r * Math.sin(a); return py - Math.sqrt(L * L - px * px); };
  let CRK = 0.22, LROD = 1.3;
  for (let it = 0; it < 40; it++) {
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < NA; i++) { const y = yAt(i / NA * 2 * Math.PI, CRK, LROD); lo = Math.min(lo, y); hi = Math.max(hi, y); }
    CRK *= (Y_HI - Y_LO) / (hi - lo);
    LROD += (lo + hi) / 2 - (Y_LO + Y_HI) / 2;
  }
  crankPin.position.x = CRK;
  const yTab = Array.from({ length: NA }, (_, i) => yAt(i / NA * 2 * Math.PI, CRK, LROD));
  const iHi = yTab.indexOf(Math.max(...yTab)), iLo = yTab.indexOf(Math.min(...yTab));
  // the wheel turns clockwise (angle decreasing): expansion runs iLo → iHi, compression iHi → iLo
  function crankAngle(y, expanding) {
    const from = expanding ? iLo : iHi, to = expanding ? iHi : iLo;
    y = Math.min(yTab[iHi], Math.max(yTab[iLo], y));
    const steps = (from - to + NA) % NA;
    for (let k = 0; k < steps; k++) {
      const i0 = (from - k + NA) % NA, i1 = (from - k - 1 + NA) % NA, y0 = yTab[i0], y1 = yTab[i1];
      if ((y - y0) * (y - y1) <= 0) { const f = y1 === y0 ? 0 : (y - y0) / (y1 - y0); return (from - k - f) / NA * 2 * Math.PI; }
    }
    return to / NA * 2 * Math.PI;
  }
  G.stirling.add(heater, jacket, wheel, wpost, conrod);
  bench.pickable(wgrip, () => flat.toggleRun(), { isEnabled: () => flat.state.mode === 'stirling' && !locked('run') });
  const sLab = bench.label(S.glass, { offset: new THREE.Vector3(-0.9, 0.2, 0) });

  function moveParts(g, height, T, dt) {
    const sp = 0.25 * Math.sqrt(T / 300);
    g.parts.forEach(p => {
      const u = p.userData;
      u.x += u.vx * sp * dt * 3; u.y += u.vy * sp * dt * 3 / Math.max(0.3, height); u.z += u.vz * sp * dt * 3;
      if (Math.abs(u.x) > 0.28) { u.vx *= -1; u.x = Math.sign(u.x) * 0.28; }
      if (Math.abs(u.z) > 0.28) { u.vz *= -1; u.z = Math.sign(u.z) * 0.28; }
      if (u.y < 0) { u.y = 0; u.vy *= -1; } if (u.y > 1) { u.y = 1; u.vy *= -1; }
      p.position.set(u.x, CB + 0.06 + u.y * (height - 0.12), u.z);
    });
  }
  function placePiston(g, V) {
    const h = V * HS;
    g.piston.position.set(0, CB + h + 0.04, 0);
    return h;
  }

  let lastTime = performance.now();
  bench.onFrame(() => {
    const st = flat.state, now = performance.now(), dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    if (st.mode === 'shot') {
      tube.rotation.z = st.flip * Math.PI;
    } else if (st.mode === 'process') {
      const h = placePiston(P, st.V);
      P.rod.scale.y = 2.45 - h; P.rod.position.set(0, CB + h + 0.08 + (2.45 - h) / 2, 0);
      moveParts(P, h, st.T, dt);
      glow += ((lastQ > 0.5 ? 1 : lastQ < -0.5 ? -1 : 0) - glow) * Math.min(1, dt * 4);
      M.plate.emissive.set(glow >= 0 ? 0xff4020 : 0x2080ff); M.plate.emissiveIntensity = Math.abs(glow) * 0.9;
    } else {
      const s = flat.stirState(st.ph);
      const h = placePiston(S, s.V);
      moveParts(S, h, s.T, dt);
      // crank: piston top ↔ crank pin on the wheel (angle from the phase)
      const k = st.ph % 4, yT = CB + h + 0.08;
      wheel.rotation.z = k < 1 ? crankAngle(yT, true) : k < 2 ? iHi / NA * 2 * Math.PI : k < 3 ? crankAngle(yT, false) : iLo / NA * 2 * Math.PI;
      wheel.updateMatrixWorld();
      const top = new THREE.Vector3(0, CB + h + 0.08, 0), pin = wheel.localToWorld(crankPin.position.clone());
      const mid = top.clone().add(pin).multiplyScalar(0.5), len = top.distanceTo(pin);
      conrod.position.copy(mid); conrod.scale.y = len; conrod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pin.clone().sub(top).normalize());
      S.rod.visible = false;
      M.heater.emissiveIntensity = 0.3 + 0.7 * (st.Th - 400) / 400;
    }
  });

  function sync() {
    const st = flat.state, m = st.mode, r = st.res || {};
    Object.keys(G).forEach(k => { G[k].visible = k === m; });
    thLab.show(m === 'shot'); tubeLab.show(m === 'shot'); pLab.show(m === 'process'); sLab.show(m === 'stirling');
    if (m === 'shot') {
      const key = st.mat + '|' + st.m + '|' + st.L;
      if (key !== shotKey) {
        shotKey = key;
        const Lu = st.L * 1.6;
        tubeBody.scale.y = Lu; capA.position.y = Lu / 2 + 0.03; capB.position.y = -Lu / 2 - 0.03; tgrip.scale.y = Lu / 1.9 + 0.2;
        shotGroup.clear();
        const ns = st.m === 200 ? 140 : 70, mat = st.mat === 'pb' ? M.lead : M.copper;
        let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
        for (let i = 0; i < ns; i++) { const a = rnd() * 2 * Math.PI, rr = Math.sqrt(rnd()) * 0.075; const b = new THREE.Mesh(shotGeo, mat); b.position.set(rr * Math.cos(a), -Lu / 2 + 0.02 + Math.floor(i / 20) * 0.028 + rnd() * 0.01, rr * Math.sin(a)); shotGroup.add(b); }
      }
      thLab.text = `${I18N.num(r.Tshown, 1)} °C`;
      tubeLab.text = `L = ${I18N.num(st.L, 1)} m · ${st.m} g`;
    } else if (m === 'process') {
      const h = st.V * HS;
      P.clamp.visible = st.proc === 'V'; P.clampPosts.forEach(p => { p.visible = st.proc === 'V'; });
      P.clamp.position.set(0, CB + h + 0.12, 0);
      P.weight.visible = st.proc === 'p'; P.weight.position.set(0, CB + h + 0.19, 0);
      P.bath.visible = st.proc === 'T'; P.foam.visible = st.proc === 'Q';
      lastQ = r.Q || 0;
      pLab.text = `p = ${I18N.num(r.p, 2)} bar · T = ${I18N.num(st.T, 0)} K`;
    } else {
      sLab.text = `T_h = ${st.Th} K`;
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.thermodyn3d = function (init) {
  const flat = window.Sims.thermodyn(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { const m = flat.state.mode; hint.textContent = T(STR[m]); schemTitle.textContent = T(STR.schem[m]); };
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
      flat.mount(schemBody, controls, { changed: () => { labels(); if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat);
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); labels(); if (view) view.sync(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
