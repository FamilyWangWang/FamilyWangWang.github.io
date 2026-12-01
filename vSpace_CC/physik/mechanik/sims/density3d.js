/* Mechanik – 3D density lab (ES module).
   Electronic balance with a live display, a 100 ml measuring cylinder with 50 ml water and a set of bodies on the table.
   Click a body: table → balance → cylinder → table. The water rises by the volume that is under water; wood floats
   unless the needle pushes it under. Physics, controls and the m–V graph from sims/density.js.
   Registers window.Sims.density3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { MAT, mesh } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Ziehen: drehen · Klicken: Körper weiterstellen · Scrollen: zoomen', zh: '拖动：旋转视角 · 点击：移动物体 · 滚轮：缩放', en: 'Drag: rotate · Click: move a body on · Scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  graph: { de: 'Diagramm', zh: '图像', en: 'Graph' }
};

const SC = 0.3;                         // world units per cm
const R_BODY = 1.2 * SC;                // bodies are cylinders with 2.4 cm diameter (the stone is a lump)
const CYL = { x: 2.3, z: -1.0, r: 1.6 * SC, y0: 0.32 };   // measuring cylinder, inner Ø 3.2 cm
const ML = (1 / (Math.PI * 1.6 * 1.6)) * SC;              // height per ml (units)
const SCALE = { x: -2.4, z: -1.0, top: 0.8 };
const LIFT = 4.9;                       // carry height when moving a body

const BODY_MAT = {
  alu: new THREE.MeshStandardMaterial({ color: 0xc3cad2, metalness: 0.85, roughness: 0.35 }),
  iron: new THREE.MeshStandardMaterial({ color: 0x4a525a, metalness: 0.8, roughness: 0.45 }),
  wood: new THREE.MeshStandardMaterial({ color: 0xc08a4c, roughness: 0.75 }),
  stone: new THREE.MeshStandardMaterial({ color: 0x8a8174, roughness: 0.95, flatShading: true }),
  x: new THREE.MeshStandardMaterial({ color: 0x7a3fb0, roughness: 0.55 })
};

function bodyHeight(V) { return (V / (Math.PI * 1.2 * 1.2)) * SC; }

function makeBody(key, b) {
  const g = new THREE.Group();
  let h;
  if (b.mat === 'stone') {
    const req = Math.cbrt((3 * b.V) / (4 * Math.PI)) * SC;
    const geo = new THREE.IcosahedronGeometry(req, 1);
    const p = geo.attributes.position;
    let seed = 3;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const bump = new Map();
    for (let i = 0; i < p.count; i++) {
      const k = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
      if (!bump.has(k)) bump.set(k, 0.85 + rnd() * 0.3);
      const f = bump.get(k);
      p.setXYZ(i, p.getX(i) * f * 0.78, p.getY(i) * f * 1.45, p.getZ(i) * f * 0.82);
    }
    geo.computeVertexNormals();
    const m = mesh(geo, BODY_MAT.stone);
    h = req * 1.45 * 2 * 0.98;
    m.position.y = h / 2;
    g.add(m);
  } else {
    h = bodyHeight(b.V);
    const m = mesh(new THREE.CylinderGeometry(R_BODY, R_BODY, h, 36), BODY_MAT[b.mat]);
    m.position.y = h / 2;
    g.add(m);
    if (b.mat === 'wood') {
      // year rings on the top face
      const tex = makeCanvasTexture(128, 128, (c, w) => {
        c.fillStyle = '#c99556'; c.fillRect(0, 0, w, w);
        c.strokeStyle = 'rgba(110,70,30,.5)';
        for (let r = 6; r < 64; r += 7) { c.lineWidth = 2; c.beginPath(); c.arc(w / 2 + 6, w / 2 - 4, r, 0, Math.PI * 2); c.stroke(); }
      });
      const top = new THREE.Mesh(new THREE.CircleGeometry(R_BODY * 0.995, 36), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }));
      top.rotation.x = -Math.PI / 2; top.position.y = h + 0.002;
      g.add(top);
    }
    if (b.mat === 'x') {
      const tex = makeCanvasTexture(128, 128, (c, w) => {
        c.fillStyle = '#7a3fb0'; c.fillRect(0, 0, w, w);
        c.fillStyle = '#fff'; c.font = '700 84px "Segoe UI", Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('X', w / 2, w / 2 + 4);
      });
      const top = new THREE.Mesh(new THREE.CircleGeometry(R_BODY * 0.995, 36), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 }));
      top.rotation.x = -Math.PI / 2; top.position.y = h + 0.002;
      g.add(top);
    }
  }
  g.userData = { key, h };
  return g;
}

function makeBalance() {
  const g = new THREE.Group();
  const body = mesh(new RoundedBoxGeometry(3.6, 0.62, 3.4, 3, 0.12), new THREE.MeshStandardMaterial({ color: 0xe9ecef, roughness: 0.5 }));
  body.position.y = 0.31;
  const pan = mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.08, 48), MAT.steel);
  pan.position.set(0, SCALE.top - 0.04, -0.35);
  const neck = mesh(new THREE.CylinderGeometry(0.25, 0.3, 0.16, 20), MAT.dark);
  neck.position.set(0, 0.66, -0.35);
  // display on a sloping front panel, so it stays visible above the bodies on the table
  const disp = new THREE.Group();
  disp.position.set(0, 0.66, 1.2);
  disp.rotation.x = -0.85;
  const panel = mesh(new RoundedBoxGeometry(2.4, 0.62, 0.2, 2, 0.05), MAT.dark);
  const tex = makeCanvasTexture(512, 128, () => {});
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.5), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  lcd.position.z = 0.105;
  disp.add(panel, lcd);
  g.add(body, pan, neck, disp);
  g.userData = { tex, shown: null };
  return g;
}
function drawLcd(bal, m) {
  const key = m == null ? 'x' : m.toFixed(1) + I18N.locale;
  if (bal.userData.shown === key) return;
  bal.userData.shown = key;
  const c = bal.userData.tex.image.getContext('2d'), w = 512, h = 128;
  c.fillStyle = '#b9d7a8'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#18240f';
  c.font = '700 92px "Consolas", "Courier New", monospace';
  c.textAlign = 'right'; c.textBaseline = 'middle';
  c.fillText(I18N.num(m == null ? 0 : m, 1), w - 110, h / 2 + 4);
  c.font = '700 64px "Segoe UI", Arial, sans-serif';
  c.fillText('g', w - 40, h / 2 + 4);
  bal.userData.tex.needsUpdate = true;
}

function makeCylinder() {
  const g = new THREE.Group();
  const foot = mesh(new THREE.CylinderGeometry(0.95, 1.0, 0.16, 6), new THREE.MeshStandardMaterial({ color: 0x2f6fb0, roughness: 0.5 }));
  foot.position.y = 0.08;
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.04, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
  const H = 4.6;
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(CYL.r + 0.04, CYL.r + 0.04, H - 0.16, 48, 1, true), glassMat);
  tube.position.y = 0.16 + (H - 0.16) / 2;
  tube.renderOrder = 6;
  const bottom = new THREE.Mesh(new THREE.CylinderGeometry(CYL.r + 0.04, CYL.r + 0.04, CYL.y0 - 0.16, 48), glassMat);
  bottom.position.y = 0.16 + (CYL.y0 - 0.16) / 2;
  const rim = mesh(new THREE.TorusGeometry(CYL.r + 0.05, 0.03, 8, 48), glassMat, { cast: false });
  rim.rotation.x = Math.PI / 2; rim.position.y = H;
  // graduation printed on the glass: 2 ml ticks, numbers every 10 ml (0 … 100 ml)
  const span = 100 * ML;
  const tex = makeCanvasTexture(256, 1280, (c, w, h) => {
    const top = 40, len = h - 80;   // 100 ml from y = top (100) to y = top + len (0)
    c.fillStyle = '#10305a';
    c.font = '700 40px "Segoe UI", Arial, sans-serif';
    for (let v = 0; v <= 100; v += 2) {
      const y = top + len * (1 - v / 100);
      const L = v % 10 === 0 ? 92 : v % 5 === 0 ? 64 : 40;
      c.fillRect(0, y - 2, L, 4);
      if (v % 10 === 0 && v > 0) c.fillText(String(v), 104, y + 14);
    }
    c.font = '700 36px "Segoe UI", Arial, sans-serif';
    c.fillText('ml', 150, top + len * 0.5 + 12);
  });
  const stripH = span * 1280 / (1280 - 80);
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.62, stripH), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  strip.position.set(0.08, CYL.y0 + span / 2, CYL.r + 0.05);
  strip.renderOrder = 7;
  const water = new THREE.Mesh(new THREE.CylinderGeometry(CYL.r, CYL.r, 1, 48),
    new THREE.MeshPhysicalMaterial({ color: 0x6ab6ea, roughness: 0.1, transparent: true, opacity: 0.45, depthWrite: false }));
  water.renderOrder = 4;
  const surface = new THREE.Mesh(new THREE.CircleGeometry(CYL.r, 48), new THREE.MeshStandardMaterial({ color: 0x9fd2f4, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }));
  surface.rotation.x = -Math.PI / 2;
  surface.renderOrder = 5;
  g.add(foot, tube, bottom, rim, strip, water, surface);
  g.userData = { water, surface };
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.0, 8.4, 12.6), target: new THREE.Vector3(-0.1, 1.7, 0.4),
    fov: 34, minDistance: 4, maxDistance: 18, designAspect: 1.4, exposure: 1.0
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const balance = makeBalance();
  balance.position.set(SCALE.x, 0, SCALE.z);
  const cyl = makeCylinder();
  cyl.position.set(CYL.x, 0, CYL.z);
  scene.add(balance, cyl);
  const needle = mesh(new THREE.CylinderGeometry(0.012, 0.012, 3.2, 8), MAT.steel);
  const knob = mesh(new THREE.SphereGeometry(0.07, 12, 10), new THREE.MeshStandardMaterial({ color: 0xd0331f, roughness: 0.4 }));
  const needleG = new THREE.Group();
  needle.position.y = 1.6; knob.position.y = 3.2;
  needleG.add(needle, knob);
  scene.add(needleG);
  bench.pickable(needleG, () => flat.togglePin(), { isEnabled: () => !flat.state.locked.includes('pin') });

  const keys = Object.keys(flat.BODIES);
  const bodies = {}, home = {};
  keys.forEach((k, i) => {
    const b = makeBody(k, flat.BODIES[k]);
    home[k] = new THREE.Vector3(-3.5 + i * 1.12, 0, 2.3);
    b.position.copy(home[k]);
    scene.add(b);
    bodies[k] = b;
    bench.pickable(b, () => flat.cycle(k));
  });
  const selLab = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0, 0.25, 0), className: 'is-name' });
  let level = flat.V0;

  function targetOf(k) {
    const st = flat.state, b = bodies[k], h = b.userData.h;
    if (st.onScale === k) return new THREE.Vector3(SCALE.x, SCALE.top, SCALE.z - 0.35);
    if (st.inCyl === k) {
      const lvlY = CYL.y0 + st.res.level * ML;
      const B = flat.BODIES[k];
      let y = CYL.y0;
      if (B.m / B.V < 1) y = st.pin ? lvlY - h - 0.06 : lvlY - h * (B.m / B.V);   // floating: m/ρ_w under water
      return new THREE.Vector3(CYL.x, y, CYL.z);
    }
    return home[k];
  }

  bench.onFrame(dt => {
    const st = flat.state;
    let arrivedScale = false;
    keys.forEach(k => {
      const b = bodies[k], tgt = targetOf(k), p = b.position;
      const dx = tgt.x - p.x, dz = tgt.z - p.z, dxz = Math.hypot(dx, dz);
      const v = 9 * dt;
      // only bodies going into or out of the cylinder need to be lifted over its rim
      const lift = st.inCyl === k || Math.hypot(p.x - CYL.x, p.z - CYL.z) < 0.9 ? LIFT : 1.9;
      if (dxz > 0.01) {
        if (p.y < lift - 0.01) p.y = Math.min(lift, p.y + v);
        else { const f = Math.min(1, v / dxz); p.x += dx * f; p.z += dz * f; }
      } else {
        p.x = tgt.x; p.z = tgt.z;
        const dy = tgt.y - p.y;
        p.y += Math.sign(dy) * Math.min(Math.abs(dy), (st.inCyl === k ? 3 : 9) * dt);
      }
      if (st.onScale === k && p.distanceTo(tgt) < 0.01) arrivedScale = true;
    });
    // water follows the body that is really in the cylinder
    let want = flat.V0;
    if (st.inCyl) {
      const b = bodies[st.inCyl], B = flat.BODIES[st.inCyl], h = b.userData.h;
      const lvlFull = CYL.y0 + st.res.level * ML;
      const inside = Math.hypot(b.position.x - CYL.x, b.position.z - CYL.z) < 0.02;
      if (inside) {
        // volume below the final water line, scaled by how far the body has sunk in
        const sub = Math.max(0, Math.min(h, lvlFull - b.position.y)) / h;
        want = flat.V0 + (B.m / B.V < 1 && !st.pin ? Math.min(sub * B.V, st.res.shift) : sub * B.V);
      }
    }
    level += (want - level) * Math.min(1, dt * 10);
    const hW = level * ML;
    cyl.userData.water.scale.y = hW;
    cyl.userData.water.position.y = CYL.y0 + hW / 2;
    cyl.userData.surface.position.y = CYL.y0 + hW + 0.001;
    drawLcd(balance, arrivedScale ? flat.BODIES[st.onScale].m : 0);
    // needle
    const wood = st.inCyl && flat.BODIES[st.inCyl].mat === 'wood';
    needleG.visible = !!wood;
    if (wood) needleG.position.set(CYL.x + 0.05, bodies[st.inCyl].position.y + bodies[st.inCyl].userData.h, CYL.z);
    const sb = bodies[st.sel];
    selLab.retarget(new THREE.Vector3(sb.position.x, sb.position.y + sb.userData.h, sb.position.z));
  });

  function sync() {
    const st = flat.state;
    selLab.text = T(flat.BODIES[st.sel].name);
    keys.forEach(k => { bodies[k].visible = true; });
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.density3d = function (init) {
  const flat = window.Sims.density(init);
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
      schemTitle.textContent = T(STR.graph);
      if (view) view.sync();
    }
  };
};
