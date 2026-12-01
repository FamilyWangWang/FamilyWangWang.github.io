/* Mechanik – 3D pressure in liquids (ES module). A glass tank with a depth scale, a pressure probe (funnel with a red
   rubber membrane) on a glass tube held by a stand, a hose to a U-tube manometer with coloured water and a cm scale.
   Drag the probe up and down; click it to turn its opening (down → side → up). Physics and graph from sims/liqpress.js.
   Registers window.Sims.liqpress3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { MAT, mesh } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Sonde ziehen: Tiefe · Klick auf die Sonde: Öffnung drehen · sonst ziehen: drehen', zh: '拖动探头：改变深度 · 点击探头：转动开口 · 拖动其他地方：旋转视角', en: 'Drag the probe: depth · click the probe: turn the opening · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Diagramm', zh: '图像', en: 'Graph' }
};

const U = 0.1;
const TX = -1.3, TW = 3.0, TD = 1.6, TH = 3.0;   // tank centre x, inner width, depth, height
const SURF = 0.06 + 2.6;                         // liquid surface
const PX = TX + 0.2;                             // probe membrane x
const UX1 = 1.75, UX2 = 2.35, UBOT = 0.75, UTOP = 4.4, UREST = 2.55;   // U-tube

function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

function depthScaleTex() {
  return makeCanvasTexture(128, 1024, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = '#10305a';
    c.font = '700 40px "Segoe UI", Arial, sans-serif';
    const px = (h - 40) / 22;     // 0…22 cm downwards from 20 px
    for (let d = 0; d <= 22; d++) {
      const y = 20 + d * px;
      c.fillRect(0, y - 2, d % 5 === 0 ? 60 : 30, 4);
      if (d % 5 === 0) c.fillText(String(d), 66, y + 14);
    }
  });
}
function manoScaleTex() {
  return makeCanvasTexture(256, 1024, (c, w, h) => {
    c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#2b2f34';
    c.font = '700 34px "Segoe UI", Arial, sans-serif';
    const px = h / 34;            // ±17 cm around the rest level (centre)
    for (let d = -16; d <= 16; d++) {
      const y = h / 2 - d * px;
      const L = d % 5 === 0 ? 70 : 36;
      c.fillRect(w / 2 - L / 2, y - 1.5, L, 3);
      if (d % 5 === 0 && d !== 0) { c.textAlign = 'left'; c.fillText(String(Math.abs(d)), w / 2 + 42, y + 12); }
    }
    c.fillRect(0, h / 2 - 2, w, 4);
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.2, 4.4, 10.0), target: new THREE.Vector3(0.1, 2.3, 0),
    fov: 36, minDistance: 4, maxDistance: 22, designAspect: 1.5, exposure: 1.0, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  /* ---------- tank ---------- */
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.04, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false });
  const tank = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.BoxGeometry(TW + 0.06, TH, TD + 0.06), glassMat);
  shell.position.set(TX, 0.06 + TH / 2, 0);
  shell.renderOrder = 6;
  const tBase = mesh(new THREE.BoxGeometry(TW + 0.2, 0.06, TD + 0.2), MAT.dark);
  tBase.position.set(TX, 0.03, 0);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(TW + 0.06, TH, TD + 0.06)), new THREE.LineBasicMaterial({ color: 0x8fa3b3 }));
  edges.position.copy(shell.position);
  const liqMat = new THREE.MeshStandardMaterial({ color: 0x6ab6ea, roughness: 0.2, transparent: true, opacity: 0.5, depthWrite: false });
  const liquid = new THREE.Mesh(new THREE.BoxGeometry(TW, SURF - 0.06, TD), liqMat);
  liquid.position.set(TX, 0.06 + (SURF - 0.06) / 2, 0);
  liquid.renderOrder = 4;
  const scale = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 2.4), new THREE.MeshBasicMaterial({ map: depthScaleTex(), transparent: true, depthWrite: false }));
  // 0 cm at 20 px from the top of 1024 px, 22 cm over 984 px
  const sh = 22 * U * 1024 / 984;
  scale.geometry = new THREE.PlaneGeometry(0.3, sh);
  scale.position.set(PX + 0.55, SURF + 20 / 1024 * sh - sh / 2, TD / 2 + 0.04);
  scale.renderOrder = 7;
  const surfMat = new THREE.MeshStandardMaterial({ color: 0x6ab6ea, roughness: 0.15, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide });
  const surf = new THREE.Mesh(new THREE.PlaneGeometry(TW, TD), surfMat);
  surf.rotation.x = -Math.PI / 2;
  surf.position.set(TX, SURF, 0);
  surf.renderOrder = 5;
  tank.add(tBase, shell, edges, liquid, surf, scale);
  scene.add(tank);

  /* ---------- stand holding the probe ---------- */
  const sBase = mesh(new RoundedBoxGeometry(0.9, 0.1, 0.9, 2, 0.03), MAT.dark);
  sBase.position.set(TX - 0.6, 0.05, -1.4);
  const sRod = mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.2, 16), MAT.steel);
  sRod.position.set(TX - 0.6, 2.1, -1.4);
  scene.add(sBase, sRod);
  const clampArm = mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 10), MAT.steel);
  clampArm.rotation.x = Math.PI / 2;
  const clampBox = mesh(new RoundedBoxGeometry(0.16, 0.16, 0.16, 2, 0.03), MAT.dark);
  scene.add(clampArm, clampBox);

  /* ---------- probe ---------- */
  const probe = new THREE.Group();
  scene.add(probe);
  const tubeMat = new THREE.MeshPhysicalMaterial({ color: 0xdfe8ee, roughness: 0.15, transparent: true, opacity: 0.6 });
  let probeTube = new THREE.Mesh(new THREE.BufferGeometry(), tubeMat);
  const funnel = new THREE.Group();
  const cone = mesh(new THREE.CylinderGeometry(0.03, 0.22, 0.3, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0x3b4148, roughness: 0.4, side: THREE.DoubleSide }));
  cone.position.y = 0.15;
  const membrane = mesh(new THREE.CircleGeometry(0.22, 28), new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.6, side: THREE.DoubleSide }));
  membrane.rotation.x = Math.PI / 2;
  funnel.add(cone, membrane);
  // invisible grip for picking and dragging
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.2, 0.6), new THREE.MeshBasicMaterial({ visible: false }));
  probe.add(probeTube, funnel, grip);

  /* ---------- U-tube manometer ---------- */
  const board = mesh(new RoundedBoxGeometry(1.2, UTOP - UBOT + 0.5, 0.06, 2, 0.02), MAT.wood);
  board.position.set((UX1 + UX2) / 2, (UTOP + UBOT) / 2, -0.15);
  const scaleM = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 34 * U), new THREE.MeshStandardMaterial({ map: manoScaleTex(), roughness: 0.7 }));
  scaleM.position.set((UX1 + UX2) / 2, UREST, -0.115);
  const mFoot = mesh(new RoundedBoxGeometry(1.4, 0.1, 0.8, 2, 0.03), MAT.dark);
  mFoot.position.set((UX1 + UX2) / 2, 0.05, -0.1);
  const mPost = mesh(new THREE.BoxGeometry(0.1, UBOT + 0.3, 0.1), MAT.dark);
  mPost.position.set((UX1 + UX2) / 2, (UBOT + 0.3) / 2, -0.15);
  const uCurve = new THREE.CurvePath();
  uCurve.add(new THREE.LineCurve3(new THREE.Vector3(UX1, UTOP, 0), new THREE.Vector3(UX1, UBOT + 0.3, 0)));
  uCurve.add(new THREE.QuadraticBezierCurve3(new THREE.Vector3(UX1, UBOT + 0.3, 0), new THREE.Vector3((UX1 + UX2) / 2, UBOT - 0.3, 0), new THREE.Vector3(UX2, UBOT + 0.3, 0)));
  uCurve.add(new THREE.LineCurve3(new THREE.Vector3(UX2, UBOT + 0.3, 0), new THREE.Vector3(UX2, UTOP, 0)));
  const uGlass = new THREE.Mesh(new THREE.TubeGeometry(uCurve, 80, 0.07, 14, false), glassMat);
  uGlass.renderOrder = 6;
  const redMat = new THREE.MeshStandardMaterial({ color: 0xd0331f, roughness: 0.4 });
  const colL = mesh(new THREE.CylinderGeometry(0.055, 0.055, 1, 14), redMat);
  const colR = mesh(new THREE.CylinderGeometry(0.055, 0.055, 1, 14), redMat);
  const bend = mesh(new THREE.TubeGeometry(uCurve.curves[1], 30, 0.055, 12, false), redMat);
  scene.add(board, scaleM, mFoot, mPost, uGlass, colL, colR, bend);
  const dhLab = bench.label(new THREE.Vector3(UX2 + 0.25, UREST, 0), { offset: new THREE.Vector3(0.35, 0, 0) });
  const hLab = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0, 0, 0) });
  hLab.el.style.color = '#7a3fb0';

  /* ---------- hose ---------- */
  const hoseMat = new THREE.MeshStandardMaterial({ color: 0x8b3a2a, roughness: 0.7 });
  let hose = new THREE.Mesh(new THREE.BufferGeometry(), hoseMat);
  scene.add(hose);

  /* ---------- interaction ---------- */
  let h0 = 0, y0d = 0, moved = false;
  bench.draggable(probe, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { h0 = flat.state.h; y0d = p.y; moved = false; },
    onDrag: p => { if (Math.abs(p.y - y0d) > 0.05) moved = true; if (moved) flat.hTo(h0 - (p.y - y0d) / U); },
    onDragEnd: () => { if (!moved) flat.turn(); },
    isEnabled: () => !(flat.state.locked.includes('h') && flat.state.locked.includes('dir'))
  });

  const TOP_Y = 3.6;
  function rebuild() {
    const st = flat.state;
    const M = new THREE.Vector3(PX, SURF - st.h * U, 0);
    // funnel: membrane at M, opening along the chosen direction; the tube leaves from the narrow end
    let neck, pts;
    if (st.dir === 'down') {
      funnel.rotation.set(0, 0, 0);
      neck = M.clone().add(new THREE.Vector3(0, 0.3, 0));
      pts = [neck, new THREE.Vector3(PX, TOP_Y, 0)];
    } else if (st.dir === 'side') {
      funnel.rotation.set(0, 0, Math.PI / 2);       // opening towards +x
      neck = M.clone().add(new THREE.Vector3(-0.3, 0, 0));
      pts = [neck, neck.clone().add(new THREE.Vector3(-0.15, 0.02, 0)), new THREE.Vector3(PX - 0.5, M.y + 0.25, 0), new THREE.Vector3(PX - 0.5, TOP_Y, 0)];
    } else {
      funnel.rotation.set(Math.PI, 0, 0);           // opening up
      neck = M.clone().add(new THREE.Vector3(0, -0.3, 0));
      pts = [neck, neck.clone().add(new THREE.Vector3(0, -0.08, 0)), new THREE.Vector3(PX - 0.25, M.y - 0.47, 0), new THREE.Vector3(PX - 0.5, M.y - 0.2, 0), new THREE.Vector3(PX - 0.5, TOP_Y, 0)];
    }
    funnel.position.copy(M);
    const path = pts.length === 2 ? new THREE.LineCurve3(pts[0], pts[1]) : new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.2);
    probeTube.geometry.dispose();
    probeTube.geometry = new THREE.TubeGeometry(path, 60, 0.04, 10, false);
    const top = pts[pts.length - 1];
    grip.position.set(PX - 0.2, M.y + 0.3, 0);
    // clamp on the tube top
    clampBox.position.set(top.x, TOP_Y - 0.15, 0);
    clampArm.position.set(top.x, TOP_Y - 0.15, -0.7);
    sRod.position.x = sBase.position.x = top.x;
    // hose from the tube top over to the left column of the U-tube
    const hp = new THREE.CatmullRomCurve3([top.clone(), new THREE.Vector3(top.x, TOP_Y + 0.5, 0), new THREE.Vector3((top.x + UX1) / 2, TOP_Y + 1.15, 0), new THREE.Vector3(UX1, UTOP + 0.5, 0), new THREE.Vector3(UX1, UTOP, 0)]);
    hose.geometry.dispose();
    hose.geometry = new THREE.TubeGeometry(hp, 60, 0.06, 10, false);
  }

  function sync() {
    const st = flat.state, r = st.res;
    rebuild();
    const c = flat.LIQS[st.liq].color;
    liqMat.color.set(c);
    surfMat.color.set(c);
    const half = r.dh / 2 * U;
    const yl = UREST - half, yr = UREST + half, yb = UBOT + 0.3;
    colL.scale.y = yl - yb; colL.position.set(UX1, (yl + yb) / 2, 0);
    colR.scale.y = yr - yb; colR.position.set(UX2, (yr + yb) / 2, 0);
    dhLab.text = `Δh = ${I18N.num(r.dh, 1)} cm`;
    hLab.retarget(new THREE.Vector3(PX + 0.95, SURF - st.h * U, TD / 2 + 0.05));
    hLab.text = `h = ${I18N.num(st.h, 0)} cm`;
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.liqpress3d = function (init) {
  const flat = window.Sims.liqpress(init);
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
