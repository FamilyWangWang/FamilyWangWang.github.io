/* Atom- & Kernphysik – 3D set-ups (ES module). Physics, controls and 2D views from sims/nuclear.js.
   ruth : a round vacuum chamber (lid transparent) with the α source, the gold foil in the centre and a detector on a
          swivel arm at the angle θ.
   gm   : a rail with the source holder, an absorber plate in front of it and a Geiger–Müller tube at the distance r
          (1 cm = 0.06 units), wired to a counter.
   decay: an isotope generator, a small dish with the eluate under a vertical counter tube, a counter.
   dice : a tray with the dice that are still in the game. Registers window.Sims.nuclear3d(init). */
import { THREE, RoundedBoxGeometry, createBench, labCable, instrumentPanel } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: {
    ruth:  { de: 'Zählrate über dem Streuwinkel (logarithmisch)', zh: '计数率随散射角的变化（对数刻度）', en: 'Count rate against scattering angle (log scale)' },
    gm:    { de: 'Seitenansicht', zh: '侧视图', en: 'Side view' },
    decay: { de: 'Zählrate über der Zeit', zh: '计数率随时间的变化', en: 'Count rate against time' },
    dice:  { de: 'Würfel und Verlauf', zh: '骰子和变化过程', en: 'Dice and history' }
  }
};
const CU = 0.06, Y = 0.5;

function mesh(geo, mat, { cast = true, receive = true } = {}) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = receive; return m; }
function box(w, h, d, mat, r = 0.02) { return mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat); }
const M = {
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.18, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }),
  gold: new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.9, roughness: 0.25, side: THREE.DoubleSide }),
  red: new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.45 }),
  case: new THREE.MeshStandardMaterial({ color: 0xd9d4c7, roughness: 0.55 }),
  paper: new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.9 }),
  al: new THREE.MeshStandardMaterial({ color: 0xc9ced3, metalness: 0.6, roughness: 0.35 }),
  pb: new THREE.MeshStandardMaterial({ color: 0x55595e, metalness: 0.4, roughness: 0.6 }),
  tray: new THREE.MeshStandardMaterial({ color: 0x2f6b3a, roughness: 0.8 }),
  die: new THREE.MeshStandardMaterial({ color: 0xf6f3ea, roughness: 0.5 })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.3, 2.0, 3.4), target: new THREE.Vector3(0, 0.4, 0),
    fov: 36, minDistance: 1.5, maxDistance: 10, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const G = { ruth: new THREE.Group(), gm: new THREE.Group(), decay: new THREE.Group(), dice: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));
  const gmTube = () => { const g = new THREE.Group(); const b = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 20), M.steel); b.rotation.z = Math.PI / 2; b.position.x = 0.25; const w = mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.01, 20), M.dark); w.rotation.z = Math.PI / 2; g.add(b, w); return g; };

  /* ruth */
  const chBase = mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.08, 48), new THREE.MeshStandardMaterial({ color: 0x6b737c, metalness: 0.5, roughness: 0.4 })); chBase.position.y = 0.04;
  const chWall = mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.5, 48, 1, true), M.glass, { cast: false }); chWall.position.y = 0.33;
  const foil = mesh(new THREE.PlaneGeometry(0.22, 0.26), M.gold); foil.position.set(0, 0.35, 0); foil.rotation.y = Math.PI / 2;
  const foilFrame = mesh(new THREE.TorusGeometry(0.15, 0.015, 8, 24), M.steel); foilFrame.rotation.y = Math.PI / 2; foilFrame.position.copy(foil.position);
  const srcR = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 16), M.red); srcR.rotation.z = Math.PI / 2; srcR.position.set(-0.7, 0.35, 0);
  const arm = new THREE.Group(); arm.position.set(0, 0.12, 0);
  const armBar = mesh(new THREE.BoxGeometry(0.7, 0.03, 0.05), M.steel); armBar.position.x = 0.35;
  const det = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.16, 16), M.red.clone()); det.rotation.z = Math.PI / 2; det.position.set(0.68, 0.23, 0);
  arm.add(armBar, det);
  const beamR = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.64, 6), new THREE.MeshBasicMaterial({ color: 0xff8a65, transparent: true, opacity: 0.6 }), { cast: false }); beamR.rotation.z = Math.PI / 2; beamR.position.set(-0.34, 0.35, 0);
  G.ruth.add(chBase, chWall, foil, foilFrame, srcR, arm, beamR);
  det.material.color.set(0x2c63b8);
  const ruthLab = bench.label(det, { offset: new THREE.Vector3(0, 0.45, 0) });

  /* gm */
  const rail = box(1.8, 0.04, 0.12, M.dark, 0.01); rail.position.set(0.5, 0.02, 0);
  const srcG = new THREE.Group(); const sDisk = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 20), M.red); sDisk.rotation.z = Math.PI / 2; const sStem = mesh(new THREE.CylinderGeometry(0.015, 0.015, Y, 8), M.dark); sStem.position.y = -Y / 2; srcG.add(sDisk, sStem); srcG.position.set(-0.3, Y, 0);
  const absPlate = mesh(new THREE.BoxGeometry(1, 0.22, 0.22), M.paper);
  const tubeG = gmTube(); const tStem = mesh(new THREE.CylinderGeometry(0.015, 0.015, Y, 8), M.dark); tStem.position.set(0.25, -Y / 2, 0); tubeG.add(tStem);
  const counter = box(0.5, 0.25, 0.35, M.case); counter.position.set(1.2, 0.13, 0.45);
  G.gm.add(rail, srcG, absPlate, tubeG, counter);
  { const p = instrumentPanel(0.5, 0.25); p.position.set(1.2, 0.13, 0.626); G.gm.add(p); }
  let gmCable = null;
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const gmLab = bench.label(counter, { offset: new THREE.Vector3(0, 0.28, 0), className: 'is-big' });
  const srcLab = bench.label(sDisk, { offset: new THREE.Vector3(0, 0.18, 0) });

  /* decay */
  const gen = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.3, 20), M.steel); gen.position.set(-0.7, 0.15, 0.2);
  const dish = mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.03, 24), M.steel); dish.position.set(0, 0.06, 0);
  const dishStand = box(0.3, 0.05, 0.3, M.dark, 0.01); dishStand.position.set(0, 0.025, 0);
  const vTube = gmTube(); vTube.rotation.z = Math.PI / 2; vTube.position.set(0, 0.12, 0);
  const vStem = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.75, 8), M.dark); vStem.position.set(0.2, 0.37, 0);
  const vArm = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 8), M.dark); vArm.rotation.z = Math.PI / 2; vArm.position.set(0.1, 0.5, 0);
  const counter2 = box(0.5, 0.25, 0.35, M.case); counter2.position.set(0.9, 0.13, 0.3);
  G.decay.add(gen, dish, dishStand, vTube, vStem, vArm, counter2);
  { const p = instrumentPanel(0.5, 0.25); p.position.set(0.9, 0.13, 0.476); G.decay.add(p);
    G.decay.add(labCable(V3(0, 0.63, 0), V3(0.81, 0.06, 0.48), 0x222222, { lift: 0.15 })); }
  const decLab = bench.label(counter2, { offset: new THREE.Vector3(0, 0.28, 0), className: 'is-big' });

  /* dice */
  const tray = box(2.2, 0.05, 1.2, M.tray, 0.02); tray.position.set(0, 0.025, 0);
  const NDICE = 600, dsz = 0.045;
  const dice = new THREE.InstancedMesh(new RoundedBoxGeometry(dsz, dsz, dsz, 2, 0.008), M.die, NDICE);
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  let seed = 3; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < NDICE; i++) { e.set(0, rnd() * Math.PI, 0); q.setFromEuler(e); mtx.compose(new THREE.Vector3(-1.0 + (i % 40) * 0.052 + (rnd() - 0.5) * 0.01, 0.05 + dsz / 2, -0.5 + Math.floor(i / 40) * 0.07 + (rnd() - 0.5) * 0.01), q, new THREE.Vector3(1, 1, 1)); dice.setMatrixAt(i, mtx); }
  dice.castShadow = true;
  G.dice.add(tray, dice);
  const diceLab = bench.label(tray, { offset: new THREE.Vector3(0, 0.35, 0), className: 'is-big' });

  const allLabs = { ruth: [ruthLab], gm: [gmLab, srcLab], decay: [decLab], dice: [diceLab] };
  function sync() {
    const st = flat.state, m = st.mode;
    Object.keys(G).forEach(k => { G[k].visible = k === m; });
    Object.keys(allLabs).forEach(k => allLabs[k].forEach(l => l.show(k === m)));
    const last = st.last && st.last.mode === m ? st.last : null;
    if (m === 'ruth') {
      arm.rotation.y = -st.theta * Math.PI / 180;
      ruthLab.text = `θ = ${st.theta}°` + (last ? ` · N = ${last.N}` : '');
    } else if (m === 'gm') {
      srcG.visible = st.src !== 'none';
      const x = -0.3 + st.r * CU;
      tubeG.position.set(x, Y, 0);
      if (gmCable) { G.gm.remove(gmCable); gmCable.geometry.dispose(); }
      gmCable = labCable(V3(x + 0.5, Y, 0), V3(1.11, 0.06, 0.63), 0x222222); G.gm.add(gmCable);
      absPlate.visible = st.abs !== 'none';
      const th = { paper: 0.004, al5: 0.012, pb5: 0.02, pb10: 0.035, pb20: 0.06 }[st.abs] || 0.01;
      absPlate.scale.set(th, 1, 1); absPlate.position.set(-0.3 + Math.min(1, st.r / 2) * CU, Y, 0);
      absPlate.material = st.abs === 'paper' ? M.paper : st.abs === 'al5' ? M.al : M.pb;
      gmLab.text = st.busy > 0 ? '…' : last ? `${last.N} / 60 s` : '–';
      srcLab.text = st.src === 'none' ? '' : { am: 'Am-241', sr: 'Sr-90', co: 'Co-60' }[st.src];
    } else if (m === 'decay') {
      const p = st.pts.length ? st.pts[st.pts.length - 1][1] : null;
      decLab.text = p == null ? '–' : `${p} / 10 s`;
      dish.material = st.run || st.pts.length ? M.gold : M.steel;
    } else {
      dice.count = st.dice; dice.instanceMatrix.needsUpdate = true;
      diceLab.text = `${st.dice}`;
    }
  }
  bench.onFrame(() => { const st = flat.state; if (st.mode === 'decay' && st.run) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.nuclear3d = function (init) {
  const flat = window.Sims.nuclear(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { hint.textContent = T(STR.view); schemTitle.textContent = T(STR.schem[flat.state.mode]); };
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
