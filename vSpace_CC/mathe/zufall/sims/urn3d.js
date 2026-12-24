/* Wahrscheinlichkeit – Urne in 3D (ES module). Logic, controls and tree diagram from sims/urn.js.
   A glass jar with red and blue balls; next to it a tray with two numbered hollows for the 1st and 2nd draw.
   An animated run lifts a ball out of the jar into hollow 1, then one into hollow 2. Without replacement the
   drawn balls stay out of the jar until the next run. Registers window.Sims.urn3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · Klick auf die Urne: zweimal ziehen', zh: '拖动：旋转视角 · 点击罐子：摸两次', en: 'Drag: rotate the view · click the jar: draw twice' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Baumdiagramm', zh: '树状图', en: 'Tree diagram' }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const BR = 0.075, JX = -0.55, TX = 0.55;
const COL = { R: 0xc0392b, B: 0x2c63b8 };
const mats = { R: new THREE.MeshStandardMaterial({ color: COL.R, roughness: 0.3 }), B: new THREE.MeshStandardMaterial({ color: COL.B, roughness: 0.3 }) };

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.1, 1.5, 2.3), target: V3(0, 0.22, 0),
    fov: 34, minDistance: 1.2, maxDistance: 8, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  // jar
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.2, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.28, 0.5, 48, 1, true), glass); jar.position.set(JX, 0.25, 0);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.008, 8, 64), new THREE.MeshStandardMaterial({ color: 0xb8c4cc, roughness: 0.2 })); rim.rotation.x = Math.PI / 2; rim.position.set(JX, 0.5, 0);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.012, 48), glass); base.position.set(JX, 0.006, 0);
  scene.add(jar, rim, base);
  const jarHit = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.55, 16), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); jarHit.position.copy(jar.position); scene.add(jarHit);
  bench.pickable(jarHit, () => { if (!flat.state.locked.includes('draw')) flat.drawN(1, true); });
  // tray with two hollows
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a33, roughness: 0.6 });
  const tray = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.05, 0.32, 2, 0.02), wood); tray.position.set(TX, 0.025, 0); tray.receiveShadow = true; scene.add(tray);
  const slots = [TX - 0.15, TX + 0.15].map((x, i) => {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.012, 32), new THREE.MeshStandardMaterial({ color: 0x5c3b21, roughness: 0.8 })); d.position.set(x, 0.052, 0); scene.add(d);
    const tex = makeCanvasTexture(64, 64, (g, w) => { g.fillStyle = '#f4efe2'; g.font = '700 40px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), w / 2, w / 2 + 2); });
    const num = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.08), new THREE.MeshBasicMaterial({ map: tex, transparent: true })); num.rotation.x = -Math.PI / 2; num.position.set(x, 0.0515, 0.135); scene.add(num);
    return V3(x, 0.06 + BR, 0);
  });
  const resultBalls = slots.map(p => { const m = new THREE.Mesh(new THREE.SphereGeometry(BR, 24, 16), mats.R); m.position.copy(p); m.castShadow = true; m.visible = false; scene.add(m); return m; });
  // balls in the jar
  let balls = [], builtFor = '';
  function buildBalls() {
    const st = flat.state;
    balls.forEach(b => scene.remove(b.mesh));
    const colors = [...Array(st.r).fill('R'), ...Array(st.b).fill('B')];
    let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    balls = colors.map((c, i) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(BR, 24, 16), mats[c]); m.castShadow = true;
      const ring = i < 6 ? 0 : 1, k = ring ? i - 6 : i, n = ring ? Math.max(1, colors.length - 6) : Math.min(6, colors.length);
      const a = k / n * Math.PI * 2 + rnd() * 0.3, r = ring ? 0.08 : 0.17;
      const home = V3(JX + Math.cos(a) * r, BR + 0.012 + ring * 0.13, Math.sin(a) * r);
      m.position.copy(home); scene.add(m);
      return { mesh: m, c, home };
    });
    builtFor = `${st.r}|${st.b}`;
  }
  buildBalls();

  let anim = null, seenId = flat.state.drawId;
  function startRun() {
    const res = flat.state.last, taken = [];
    const pick = c => { const i = balls.findIndex((b, j) => b.c === c && !taken.includes(j)); taken.push(i); return i; };
    const i1 = pick(res[0]);
    if (flat.state.replace) taken.length = 0;
    const i2 = pick(res[1]);
    anim = { t0: performance.now(), res, idx: [i1, i2], replace: flat.state.replace };
  }
  const arc = (a, b, u) => { const p = a.clone().lerp(b, u); p.y += Math.sin(u * Math.PI) * 0.45; return p; };
  function frame() {
    if (!anim) return;
    const t = (performance.now() - anim.t0) / 1000, D = 0.75;
    balls.forEach(b => { b.mesh.visible = true; b.mesh.position.copy(b.home); });
    resultBalls.forEach(m => { m.visible = false; });
    for (let s = 0; s < 2; s++) {
      const u = (t - s * D) / D, b = balls[anim.idx[s]];
      if (u < 0) continue;
      if (u < 1) { b.mesh.position.copy(arc(b.home, slots[s], u)); }
      else {
        resultBalls[s].material = mats[anim.res[s]]; resultBalls[s].visible = true;
        // without replacement a drawn ball stays out of the jar until the next run; with replacement it is back in the jar
        b.mesh.position.copy(b.home);
        b.mesh.visible = anim.replace;
      }
    }
    if (t >= 2 * D) { anim = null; showResult(); }
  }
  function showResult() {
    const st = flat.state;
    resultBalls.forEach((m, s) => { m.visible = !!st.last; if (st.last) m.material = mats[st.last[s]]; });
    // without replacement the two balls on the tray are missing from the jar
    const need = st.last && !st.replace ? st.last.slice() : [];
    balls.forEach(b => { const k = need.indexOf(b.c); b.mesh.position.copy(b.home); b.mesh.visible = k < 0; if (k >= 0) need.splice(k, 1); });
  }
  bench.onFrame(frame);
  function sync() {
    const st = flat.state;
    if (builtFor !== `${st.r}|${st.b}`) buildBalls();
    if (st.drawId !== seenId && st.last) { seenId = st.drawId; startRun(); }
    if (!anim) showResult();
  }
  return { sync, bench, finish() { if (anim) { anim.t0 = -1e9; frame(); } } };
}

window.Sims = window.Sims || {};
window.Sims.urn3d = function (init) {
  const flat = window.Sims.urn(init);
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
