/* Optik – 3D polarisation bench (ES module). Physics, controls and 2D view from sims/polar.js.
   filters : an optical rail with a lamp, filter holders P1, P3 (optional), P2 (optional) – grey discs with a yellow
             line along the transmission axis, turned to their angle – and a light meter; the beam gets dimmer.
   brewster: a glass plate on a table; the lamp shines at the angle φ onto it, the reflected beam goes through an
             analyser disc into the light meter (both arms placed at the matching angles).
   Registers window.Sims.polar3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { filters: { de: 'Blick entlang des Lichtwegs', zh: '沿光路方向看', en: 'Looking along the light path' }, brewster: { de: 'Seitenansicht', zh: '侧视图', en: 'Side view' } }
};
const Y = 0.75;

function mesh(geo, mat, { cast = true, receive = true } = {}) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = receive; return m; }
function box(w, h, d, mat, r = 0.02) { return mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat); }
const M = {
  rail: new THREE.MeshStandardMaterial({ color: 0x9aa2ab, metalness: 0.7, roughness: 0.35 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 }),
  lamp: new THREE.MeshStandardMaterial({ color: 0x3a3f46, roughness: 0.5 }),
  frame: new THREE.MeshStandardMaterial({ color: 0x1f2328, roughness: 0.5 }),
  foil: new THREE.MeshPhysicalMaterial({ color: 0x5a6570, transparent: true, opacity: 0.55, roughness: 0.3, side: THREE.DoubleSide, depthWrite: false }),
  axis: new THREE.MeshBasicMaterial({ color: 0xf1c40f }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xbfe6f2, transparent: true, opacity: 0.5, roughness: 0.05 }),
  case: new THREE.MeshStandardMaterial({ color: 0xd9d4c7, roughness: 0.55 })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(1.9, 2.0, 3.4), target: new THREE.Vector3(0, 0.7, 0),
    fov: 36, minDistance: 1.5, maxDistance: 10, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const G = { filters: new THREE.Group(), brewster: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));
  const beamMat = (c = 0xffc531) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.7, depthWrite: false });
  function beam(group) {   // bright core plus a soft halo, so the beam stays visible on the light table
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 12), beamMat());
    const halo = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 1, 16), beamMat(0xffe9a0));
    m.add(halo); m.userData.halo = halo; group.add(m); return m;
  }
  function setBeam(b, a, c, I) {
    const d = c.clone().sub(a), len = d.length();
    b.position.copy(a).add(c).multiplyScalar(0.5); b.scale.set(1, len, 1);
    b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    b.material.opacity = I <= 0.05 ? 0 : 0.15 + 0.8 * Math.min(1, I / 50);
    b.userData.halo.material.opacity = 0.3 * b.material.opacity;
  }
  function filterHolder(group) {
    const g = new THREE.Group();
    const ring = mesh(new THREE.TorusGeometry(0.2, 0.025, 10, 40), M.frame); ring.rotation.y = Math.PI / 2;
    const foil = mesh(new THREE.CircleGeometry(0.19, 40), M.foil, { cast: false }); foil.rotation.y = Math.PI / 2;
    const rot = new THREE.Group();
    const ax = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.36, 0.012), M.axis); ax.position.x = 0.002;
    rot.add(ax);
    const stem = mesh(new THREE.CylinderGeometry(0.02, 0.02, Y - 0.25, 10), M.dark); stem.position.y = -(Y - 0.25) / 2 - 0.2;
    g.add(ring, foil, rot, stem); g.userData.rot = rot;
    group.add(g);
    return g;
  }

  /* filters */
  const rail = box(3.4, 0.06, 0.16, M.rail, 0.01); rail.position.set(0, 0.06, 0);
  const lamp = box(0.35, 0.3, 0.3, M.lamp, 0.03); lamp.position.set(-1.5, Y, 0);
  const lens = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 24), new THREE.MeshBasicMaterial({ color: 0xfff2c0 })); lens.rotation.z = Math.PI / 2; lens.position.set(-1.32, Y, 0);
  const lstem = mesh(new THREE.CylinderGeometry(0.03, 0.03, Y - 0.2, 10), M.dark); lstem.position.set(-1.5, (Y - 0.2) / 2 + 0.09, 0);
  G.filters.add(rail, lamp, lens, lstem);
  const P1 = filterHolder(G.filters), P3 = filterHolder(G.filters), P2 = filterHolder(G.filters);
  P1.position.set(-0.7, Y, 0); P3.position.set(0, Y, 0); P2.position.set(0.7, Y, 0);
  const meter = box(0.3, 0.3, 0.3, M.case, 0.03); meter.position.set(1.5, Y, 0);
  const mstem = mesh(new THREE.CylinderGeometry(0.03, 0.03, Y - 0.2, 10), M.dark); mstem.position.set(1.5, (Y - 0.2) / 2 + 0.09, 0);
  const sensor = mesh(new THREE.CircleGeometry(0.09, 28), new THREE.MeshStandardMaterial({ color: 0x1d2b3a, roughness: 0.2, metalness: 0.3 }), { cast: false });
  sensor.rotation.y = -Math.PI / 2; sensor.position.set(1.349, Y, 0);
  G.filters.add(meter, mstem, sensor);
  const fb = [beam(G.filters), beam(G.filters), beam(G.filters), beam(G.filters)];
  const labs = [P1, P3, P2].map(p => bench.label(p, { offset: new THREE.Vector3(0, 0.33, 0) }));
  const meterLab = bench.label(meter, { offset: new THREE.Vector3(0, 0.33, 0), className: 'is-big' });

  /* brewster */
  const table = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.06, 40), M.dark); table.position.set(0, 0.4, 0);
  const tstem = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.37, 10), M.dark); tstem.position.set(0, 0.2, 0);
  const plate = mesh(new THREE.BoxGeometry(0.6, 0.03, 0.4), M.glass, { cast: false }); plate.position.set(0, 0.445, 0);
  const lampB = box(0.3, 0.22, 0.22, M.lamp, 0.03);
  const det = new THREE.Group();
  const anal = filterHolder(det); anal.position.set(0, 0, 0); anal.children[3].visible = false;
  const detBox = box(0.22, 0.22, 0.22, M.case, 0.03); detBox.position.set(0.3, 0, 0);
  det.add(detBox);
  G.brewster.add(table, tstem, plate, lampB, det);
  const bIn = beam(G.brewster), bOut = beam(G.brewster);
  const detLab = bench.label(detBox, { offset: new THREE.Vector3(0, 0.3, 0), className: 'is-big' });
  const phiLab = bench.label(lampB, { offset: new THREE.Vector3(0, 0.3, 0) });

  function sync() {
    const st = flat.state, m = st.mode, r = st.res || {};
    Object.keys(G).forEach(k => { G[k].visible = k === m; });
    labs.forEach(l => l.show(m === 'filters')); meterLab.show(m === 'filters'); detLab.show(m === 'brewster'); phiLab.show(m === 'brewster');
    const RAD = Math.PI / 180;
    if (m === 'filters') {
      P3.visible = st.p3; P2.visible = st.p2;
      P1.userData.rot.rotation.x = st.a1 * RAD; P3.userData.rot.rotation.x = st.a3 * RAD; P2.userData.rot.rotation.x = st.a2 * RAD;
      labs[0].text = `P1 ${st.a1}°`; labs[1].text = `P3 ${st.a3}°`; labs[2].text = `P2 ${st.a2}°`;
      labs[1].show(st.p3); labs[2].show(st.p2);
      const c2 = d => Math.cos(d * RAD) ** 2;
      let I = 50, pol = st.a1;
      const pts = [-1.32, -0.7];
      const Is = [100, 50];
      if (st.p3) { pts.push(0); I *= c2(st.a3 - pol); pol = st.a3; Is.push(I); }
      if (st.p2) { pts.push(0.7); I *= c2(st.a2 - pol); Is.push(I); }
      pts.push(1.35);
      fb.forEach((b, i) => {
        if (i < pts.length - 1) { b.visible = true; setBeam(b, new THREE.Vector3(pts[i], Y, 0), new THREE.Vector3(pts[i + 1], Y, 0), Is[i]); }
        else b.visible = false;
      });
      meterLab.text = `${I18N.num(r.I, 1)} %`;
    } else {
      const p = st.phi * RAD, R = 1.2, c = new THREE.Vector3(0, 0.46, 0);
      const lp = new THREE.Vector3(-R * Math.sin(p), 0.46 + R * Math.cos(p), 0), dp = new THREE.Vector3(R * Math.sin(p), 0.46 + R * Math.cos(p), 0);
      lampB.position.copy(lp); lampB.lookAt(c);
      det.position.copy(dp);
      det.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dp.clone().sub(c).normalize());   // disc faces the reflected beam
      anal.userData.rot.rotation.x = st.beta * RAD;
      setBeam(bIn, lp, c, 60); setBeam(bOut, c, dp, (r.Rs + r.Rp) * 400);   // the reflected beam before the analyser
      detLab.text = `${I18N.num(r.I, 2)} %`; phiLab.text = `φ = ${I18N.num(st.phi, 1)}°`;
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.polar3d = function (init) {
  const flat = window.Sims.polar(init);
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
