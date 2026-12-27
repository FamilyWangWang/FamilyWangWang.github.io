/* Elektrizität – 3D circuit board with two holders (ES module). Power supply with a draggable knob, an ammeter in the
   main line, one voltmeter whose red and black leads move to whatever it measures, and two holders with a resistor
   (colour bands) or a bulb that glows (and burns out above 1.4 × its rated voltage). The leads are re-laid when the
   circuit changes between one part, series and parallel. Click the supply, a holder or the connecting lead to clip
   the voltmeter there. Physics, controls and diagram from sims/network.js. Registers window.Sims.network3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';
import { M, mesh, makePSU, makeMultimeter, makeLead, makeFrontLead } from './ohm3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Drehknopf ziehen: Spannung · Klick auf Netzgerät, Bauteil oder Kabel: Voltmeter dort anschließen · sonst ziehen: drehen',
           zh: '拖动旋钮：调电压 · 点击电源、元件或导线：把电压表接到那里 · 拖动其他地方：旋转视角',
           en: 'Drag the knob: voltage · click the supply, a part or the lead: clip the voltmeter there · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Schaltplan', zh: '电路图', en: 'Circuit diagram' },
  amp:   { de: 'Amperemeter', zh: '电流表', en: 'ammeter' },
  volt:  { de: 'Voltmeter', zh: '电压表', en: 'voltmeter' },
  blown: { de: 'durchgebrannt', zh: '烧断了', en: 'burnt out' }
};

const BAND = { r50: [0x2e8b57, 0x000000, 0x000000, 0xc9a04a], r100: [0x8b4513, 0x000000, 0x8b4513, 0xc9a04a], r200: [0xd42a1e, 0x000000, 0x8b4513, 0xc9a04a] };
const W_MAT = new THREE.MeshStandardMaterial({ color: 0x2f8f4e, roughness: 0.4 });   // the connecting lead (green)

/* Holder: black block, two posts with front sockets, a resistor or a bulb on top. */
function makeHolder() {
  const g = new THREE.Group();
  const hb = mesh(new RoundedBoxGeometry(2.2, 0.3, 0.9, 3, 0.04), M.block);
  hb.position.y = 0.15;
  g.add(hb);
  const posts = [-0.8, 0.8].map(x => {
    const p = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 14), M.contact); p.position.set(x, 0.5, 0); g.add(p);
    const s = mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.1, 18), M.contact); s.position.set(x, 0.32, 0.32); g.add(s);
    return s;
  });
  const resistor = new THREE.Group();
  const rBody = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.9, 24), M.beige);
  rBody.rotation.z = Math.PI / 2; rBody.position.y = 0.72;
  const wire = mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.6, 8), M.contact);
  wire.rotation.z = Math.PI / 2; wire.position.y = 0.72;
  resistor.add(rBody, wire);
  const bandMats = [0, 1, 2, 3].map(() => new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.5 }));
  [-0.27, -0.12, 0.03, 0.3].forEach((x, i) => { const b = mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.06, 24), bandMats[i]); b.rotation.z = Math.PI / 2; b.position.set(x, 0.72, 0); resistor.add(b); });
  const lamp = new THREE.Group();
  const sock = mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.3, 24), M.contact);
  sock.position.y = 0.45;
  const glassMat = M.glass.clone();
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 28, 20), glassMat);
  bulb.position.y = 0.88;
  const filMat = new THREE.MeshStandardMaterial({ color: 0x553311, emissive: 0x000000 });
  const fil = mesh(new THREE.TorusGeometry(0.08, 0.012, 6, 16, Math.PI), filMat, { cast: false });
  fil.position.y = 0.86;
  const filBroken = mesh(new THREE.TorusGeometry(0.08, 0.012, 6, 8, Math.PI * 0.35), filMat, { cast: false });
  filBroken.position.y = 0.86;
  const glow = new THREE.PointLight(0xffc870, 0, 4);
  glow.position.y = 0.9;
  const lw = [-1, 1].map(s => { const w = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.7, 6), M.contact); w.rotation.z = s * 1.1; w.position.set(s * 0.45, 0.55, 0); return w; });
  lamp.add(sock, bulb, fil, filBroken, glow, ...lw);
  const rodMat = new THREE.MeshPhysicalMaterial({ color: 0xc8743a, roughness: 0.4, metalness: 0.5, transparent: true, opacity: 1 });
  const rod = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.7, 16), rodMat);
  rod.rotation.z = Math.PI / 2; rod.position.y = 0.6;
  g.add(resistor, lamp, rod);
  const ROD = { wire: [0xc8743a, 0.07, 0.7, 1], cu: [0xc8743a, 0.025, 0.8, 1], fe: [0x7d848c, 0.05, 0.8, 1], graph: [0x2b2b2b, 0.03, 0.2, 1],
    salt: [0x6ab6ea, 0.12, 0, 0.55], plast: [0x2c7fd0, 0.07, 0, 1], wood: [0xb07a3e, 0.08, 0, 1], glass: [0xcfe8f5, 0.06, 0, 0.45], rubber: [0x1b1b1b, 0.07, 0, 1] };
  return {
    group: g, posts,
    set(k, b, blown, isLamp, hot) {
      const rd = ROD[k];
      rod.visible = !!rd;
      if (rd) {
        rodMat.color.setHex(rd[0]); rod.scale.set(rd[1] / 0.05, 1, rd[1] / 0.05); rodMat.metalness = rd[2]; rodMat.opacity = rd[3];
        rodMat.emissive.setRGB(hot ? 0.9 : 0, hot ? 0.25 : 0, 0);
      }
      if (rd) { resistor.visible = false; lamp.visible = false; return; }
      resistor.visible = !isLamp && k !== 'none';
      lamp.visible = isLamp;
      if (!isLamp && BAND[k]) BAND[k].forEach((c, i) => bandMats[i].color.setHex(c));
      fil.visible = !blown; filBroken.visible = blown;
      glassMat.color.setHex(blown ? 0xb8b4a8 : 0xeef3fa);
      const kk = blown ? 0 : Math.min(1.3, b);
      filMat.emissive.setRGB(1.0 * Math.min(1, kk), 0.6 * Math.min(1, kk), 0.2 * Math.min(1, kk));
      const ke = Math.min(1, kk);
      glassMat.emissive.setRGB(1.0 * ke, 0.5 * ke, 0.1 * ke);
      glassMat.emissiveIntensity = 1.5;
      glassMat.opacity = 0.45 + 0.4 * ke;
      glow.intensity = isLamp ? 4 * kk * kk : 0;
    }
  };
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.3, 8.6, 10.4), target: new THREE.Vector3(0.3, 0.3, 0.5),
    fov: 34, minDistance: 5, maxDistance: 24, designAspect: 1.6
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  const psu = makePSU();
  psu.group.position.set(-4.6, 0, -1.4);
  psu.group.rotation.y = 0.15;
  const am = makeMultimeter('A');
  am.group.position.set(4.9, 0, -1.3);
  am.group.rotation.y = -0.3;
  const vm = makeMultimeter('V');
  vm.group.position.set(0.3, 0, 3.2);
  scene.add(psu.group, am.group, vm.group);
  const amLab = bench.label(am.group, { offset: new THREE.Vector3(0, 1.0, -0.6) });
  const vmLab = bench.label(vm.group, { offset: new THREE.Vector3(0, 0.9, -0.7) });

  const H = [makeHolder(), makeHolder()];
  H.forEach(h => scene.add(h.group));
  const hLab = H.map(h => bench.label(h.group, { offset: new THREE.Vector3(0, 1.45, 0) }));
  const locked = k => flat.state.locked.includes(k);
  bench.pickable(psu.group, () => flat.setVAt('src'), { isEnabled: () => !locked('vAt') });
  H.forEach((h, i) => bench.pickable(h.group, () => flat.setVAt(i ? 's2' : 's1'), { isEnabled: () => !locked('vAt') }));

  let u0 = 0, x0d = 0;
  bench.draggable(psu.knobG, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { u0 = flat.state.U; x0d = p.x; },
    onDrag: p => flat.setU(u0 + (p.x - x0d) * 6),
    isEnabled: () => !locked('U')
  });

  const mRed = M.red.clone(), mBlack = M.black.clone(), mBlue = M.blue.clone(), mainMats = [mRed, mBlack, mBlue];
  const fuse = new THREE.Group();
  const fb = mesh(new RoundedBoxGeometry(0.9, 0.18, 0.4, 2, 0.03), M.block); fb.position.y = 0.09;
  const fuseGlass = new THREE.MeshPhysicalMaterial({ color: 0xeef3fa, roughness: 0.1, transparent: true, opacity: 0.5 });
  const ft = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 18), fuseGlass); ft.rotation.z = Math.PI / 2; ft.position.y = 0.3;
  const fuseWire = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.5, 6), M.contact, { cast: false }); fuseWire.rotation.z = Math.PI / 2; fuseWire.position.y = 0.3;
  const fcaps = [-0.27, 0.27].map(x => { const c = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 18), M.contact); c.rotation.z = Math.PI / 2; c.position.set(x, 0.3, 0); fuse.add(c); return c; });
  const fsock = [-0.38, 0.38].map(x => { const c = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 12), M.contact); c.position.set(x, 0.2, 0.12); fuse.add(c); return c; });
  void fcaps;
  fuse.add(fb, ft, fuseWire);
  fuse.position.set(-2.1, 0, 0.9);
  scene.add(fuse);
  const fuseLab = bench.label(fuse, { offset: new THREE.Vector3(0, 0.65, 0) });
  bench.pickable(fuse, () => flat.newFuse(), { isEnabled: () => flat.state.fuseBlown });
  const wires = new THREE.Group();
  scene.add(wires);
  let wLead = null, layoutKey = '';
  const wp = o => o.getWorldPosition(new THREE.Vector3());
  const off = (p, x, z = 0) => p.clone().add(new THREE.Vector3(x, 0, z));

  function relayout() {
    const st = flat.state;
    const key = [st.topo, st.vAt, st.c1 === 'none', st.c2 === 'none', !!st.showFuse && st.fuse > 0].join('|');
    if (key === layoutKey) return;
    layoutKey = key;
    const POS = { single: [[0.3, 0], null], series: [[-1.3, 0], [1.9, 0]], parallel: [[0.3, -1.75], [0.3, 0.85]] }[st.topo];
    H[0].group.position.set(POS[0][0], 0, POS[0][1]);
    H[1].group.visible = !!POS[1];
    if (POS[1]) H[1].group.position.set(POS[1][0], 0, POS[1][1]);
    scene.updateMatrixWorld(true);
    wires.children.slice().forEach(c => { wires.remove(c); c.traverse(o => o.geometry && o.geometry.dispose()); });
    if (wLead) { bench.unpick(wLead); wLead = null; }
    const [l1, r1] = H[0].posts.map(wp), [l2, r2] = H[1].posts.map(wp);
    const plus = wp(psu.sockets.plus), minus = wp(psu.sockets.minus);
    fuse.visible = !!st.showFuse && st.fuse > 0;
    fuseLab.show(fuse.visible);
    if (fuse.visible) {
      wires.add(makeFrontLead(plus, wp(fsock[0]), mRed));
      wires.add(makeLead(wp(fsock[1]), wp(am.sockets.hi), mRed, 0.8, 0));
    } else wires.add(makeFrontLead(plus, wp(am.sockets.hi), mRed));
    if (st.topo === 'single') {
      wires.add(makeLead(wp(am.sockets.com), r1, mBlack, 1.2, -0.6));
      wires.add(makeFrontLead(minus, l1, mBlue));
    } else if (st.topo === 'series') {
      wires.add(makeLead(wp(am.sockets.com), r2, mBlack, 1.2, -0.6));
      wLead = makeLead(off(l2, -0.05), off(r1, 0.05), W_MAT, 0.7, -0.35);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(r1.x - l2.x) + 0.2, 0.5, 0.5), new THREE.MeshBasicMaterial({ visible: false }));
      grip.position.copy(l2).lerp(r1, 0.5).add(new THREE.Vector3(0, 0.45, -0.15));
      wLead.add(grip);
      wires.add(wLead);
      bench.pickable(wLead, () => flat.setVAt('w'), { isEnabled: () => !locked('vAt') });
      wires.add(makeFrontLead(minus, l1, mBlue));
    } else {
      wires.add(makeLead(wp(am.sockets.com), r1, mBlack, 1.2, -0.6));
      wires.add(makeLead(off(r1, 0.05), off(r2, 0.05), mBlack, 0.5, 0.25));
      wires.add(makeFrontLead(minus, l1, mBlue));
      wires.add(makeLead(off(l1, -0.05), off(l2, -0.05), mBlue, 0.5, 0.25));
    }
    // voltmeter leads: red to the + side, black to the − side
    const tgt = {
      src: [off(plus, 0.16, 0.12), off(minus, 0.16, 0.12)],
      s1: [off(r1, 0.12), off(l1, -0.12)],
      s2: [off(r2, 0.12), off(l2, -0.12)],
      w: [off(r1, 0.16), off(l2, -0.16)],
      both: [off(r2, 0.12), off(l1, -0.12)]
    }[st.vAt];
    if (tgt) {
      wires.add(makeLead(wp(vm.sockets.hi), tgt[0], M.red, 0.8, 0.5));
      wires.add(makeLead(wp(vm.sockets.com), tgt[1], M.black, 0.8, 0.5));
    }
  }

  const meterLabels = () => {
    const r = flat.state.res;
    amLab.text = `${T(STR.amp)}: ${I18N.num(r.shownI, 1)} mA`;
    vmLab.text = `${T(STR.volt)}: ${I18N.num(r.shownU, 2)} V`;
  };
  bench.onFrame(() => {
    const st = flat.state, r = st.res;
    psu.set(st.U);
    am.set(r.shownI);
    vm.set(r.shownU);
    meterLabels();
    H[0].set(st.c1, r.b1, st.blown[0], flat.isLamp(st.c1), r.I1 > 3);
    H[1].set(st.c2, r.b2, st.blown[1], flat.isLamp(st.c2), r.I2 > 3);
    mainMats.forEach(m => m.emissive.setRGB(r.hot ? 0.8 : 0, r.hot ? 0.2 : 0, 0));
    fuseWire.visible = !st.fuseBlown; fuseGlass.color.setHex(st.fuseBlown ? 0x6b5a48 : 0xeef3fa);
  });

  function sync() {
    const st = flat.state;
    relayout();
    meterLabels();
    fuseLab.text = `${T({ de: 'Sicherung', zh: '保险丝', en: 'fuse' })} ${st.fuse > 0 ? st.fuse + ' A' : ''}` + (st.fuseBlown ? ' ✗' : '');
    [st.c1, st.c2].forEach((k, i) => {
      const name = (flat.isLamp(k) ? 'L' : flat.PARTS[k].mat ? 'X' : 'R') + (i ? '₂' : '₁');
      hLab[i].text = k === 'none' ? '' : `${name}: ${T(flat.PARTS[k].name)}` + (st.blown[i] ? ` – ${T(STR.blown)}` : '');
      hLab[i].show(k !== 'none' && !(i === 1 && st.topo === 'single'));
    });
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.network3d = function (init) {
  const flat = window.Sims.network(init);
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
