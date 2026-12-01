/* Wahrscheinlichkeit – ein oder zwei Würfel in 3D (ES module). Logic, controls and 2D view from sims/dice.js.
   A wooden dice tray with green felt; a red and a blue die with white pips (opposite faces add up to 7).
   A single throw is animated (fly in, tumble, settle on the thrown faces); many throws only update the result.
   Registers window.Sims.dice3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · Klick auf die Würfel: werfen', zh: '拖动：旋转视角 · 点击骰子：掷骰', en: 'Drag: rotate the view · click the dice: throw' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Häufigkeiten und Ergebnisse', zh: '频率和全部结果', en: 'Frequencies and results' },
  throws:{ de: '{n} Würfe', zh: '{n} 次', en: '{n} throws' }
};
const D = 0.32; // edge of a die
// face value → outward normal (opposite faces add up to 7)
const NORMAL = { 1: [0, 1, 0], 6: [0, -1, 0], 3: [1, 0, 0], 4: [-1, 0, 0], 2: [0, 0, 1], 5: [0, 0, -1] };
const ORDER = [3, 4, 1, 6, 2, 5]; // BoxGeometry material order: +x, −x, +y, −y, +z, −z
const PIPS = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [0, 2], [2, 0], [2, 2]],
  5: [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]], 6: [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]] };

function faceTex(bg, v) {
  return makeCanvasTexture(128, 128, (g, w) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, w);
    g.fillStyle = '#fbf9f3';
    PIPS[v].forEach(([r, c]) => { g.beginPath(); g.arc(26 + c * 38, 26 + r * 38, 11, 0, 2 * Math.PI); g.fill(); });
  });
}
function makeDie(bg) {
  const mats = ORDER.map(v => new THREE.MeshStandardMaterial({ map: faceTex(bg, v), roughness: 0.35 }));
  const m = new THREE.Mesh(new THREE.BoxGeometry(D, D, D), mats);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
const UP = new THREE.Vector3(0, 1, 0);
function restQuat(v, yaw) {
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(...NORMAL[v]), UP);
  return new THREE.Quaternion().setFromAxisAngle(UP, yaw).multiply(q);
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.2, 2.6, 2.9), target: new THREE.Vector3(0, 0.1, 0),
    fov: 34, minDistance: 1.8, maxDistance: 9, designAspect: 1.6, maxPolar: 1.35
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  // tray
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a33, roughness: 0.6 });
  const felt = new THREE.MeshStandardMaterial({ color: 0x2f6b3a, roughness: 0.95 });
  const TW = 2.2, TD = 1.4, WH = 0.16, WT = 0.06;
  const base = new THREE.Mesh(new RoundedBoxGeometry(TW, 0.04, TD, 2, 0.01), wood); base.position.y = 0.02; base.receiveShadow = true;
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(TW - 2 * WT, TD - 2 * WT), felt); cloth.rotation.x = -Math.PI / 2; cloth.position.y = 0.041; cloth.receiveShadow = true;
  scene.add(base, cloth);
  [[0, -TD / 2 + WT / 2, TW, WT], [0, TD / 2 - WT / 2, TW, WT], [-TW / 2 + WT / 2, 0, WT, TD], [TW / 2 - WT / 2, 0, WT, TD]].forEach(([x, z, w, d]) => {
    const wall = new THREE.Mesh(new RoundedBoxGeometry(w, WH, d, 2, 0.01), wood); wall.position.set(x, WH / 2 + 0.02, z); wall.castShadow = true; wall.receiveShadow = true; scene.add(wall);
  });
  const dice = [makeDie('#c0392b'), makeDie('#2c63b8')];
  const FLOOR = 0.041 + D / 2;
  const rest = [new THREE.Vector3(-0.3, FLOOR, 0.05), new THREE.Vector3(0.3, FLOOR, -0.05)];
  dice.forEach((d, i) => { d.position.copy(rest[i]); d.quaternion.copy(restQuat(i ? 3 : 5, 0.3)); scene.add(d); });
  dice.forEach(d => bench.pickable(d, () => { if (!flat.state.locked.includes('throw')) flat.throwN(1, true); }));
  const mark = new THREE.Object3D(); mark.position.set(0, 0.62, 0); scene.add(mark);
  const sumLab = bench.label(mark, { offset: new THREE.Vector3(0, 0, 0), className: 'is-big' });

  let anim = null, seenId = flat.state.throwId;
  function startThrow() {
    const t0 = performance.now();
    anim = { t0, dur: 1100, parts: flat.state.last.map((v, i) => {
      const end = new THREE.Vector3((i ? 0.25 : -0.25) + (Math.random() - 0.5) * 0.5, FLOOR, (Math.random() - 0.5) * 0.6);
      const start = new THREE.Vector3(-1.4 + i * 0.15, 0.9 + i * 0.1, 0.9);
      const spin = new THREE.Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1).normalize();
      return { start, end, spin, turns: 3 + Math.random() * 2, q1: restQuat(v, Math.random() * Math.PI * 2) };
    }) };
  }
  bench.onFrame(() => {
    if (!anim) return;
    const u = Math.min(1, (performance.now() - anim.t0) / anim.dur);
    anim.parts.forEach((p, i) => {
      const d = dice[i];
      // flight: arc onto the felt, then two little bounces
      const k = Math.min(1, u / 0.6);
      d.position.lerpVectors(p.start, p.end, 1 - Math.pow(1 - k, 2));
      const hop = u < 0.6 ? Math.sin(k * Math.PI) * 0.35 : Math.abs(Math.sin((u - 0.6) / 0.4 * Math.PI * 2)) * 0.08 * (1 - u) / 0.4;
      d.position.y = (u < 0.6 ? p.start.y * (1 - k) + FLOOR * k : FLOOR) + hop;
      const rem = Math.pow(1 - u, 2) * p.turns * Math.PI * 2;
      d.quaternion.copy(new THREE.Quaternion().setFromAxisAngle(p.spin, rem).multiply(p.q1));
    });
    if (u >= 1) { anim = null; sync(); }
  });

  function sync() {
    const st = flat.state;
    if (st.throwId !== seenId && st.last) { seenId = st.throwId; startThrow(); }
    if (!anim && st.last) {
      // many throws: dice simply lie on the last result
      dice.forEach((d, i) => { if (st.last[i] == null) return; const want = restQuat(st.last[i], 0); const up = new THREE.Vector3(...NORMAL[st.last[i]]).applyQuaternion(d.quaternion); if (up.y < 0.99) d.quaternion.copy(want); });
    }
    dice[1].visible = st.n !== 1;
    sumLab.show(!!st.last);
    const res = !st.last ? '' : st.n === 1 ? `${st.last[0]}` : `${st.last[0]} + ${st.last[1]} = ${st.last[0] + st.last[1]}`;
    if (st.last) sumLab.text = anim ? '…' : res + (st.total > 1 ? ` · ${T(STR.throws).replace('{n}', st.total)}` : '');
  }
  return { sync, bench, finish() { if (anim) { anim.t0 = -1e9; bench.tick(); } } };
}

window.Sims = window.Sims || {};
window.Sims.dice3d = function (init) {
  const flat = window.Sims.dice(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { hint.textContent = T(STR.view); schemTitle.textContent = T(STR.schem); };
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
    finish() { if (view) view.finish(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
