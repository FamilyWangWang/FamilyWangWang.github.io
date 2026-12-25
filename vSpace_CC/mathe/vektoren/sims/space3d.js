/* Vektoren – Geraden, Ebenen, Winkel und Lagebeziehungen in 3D (ES module). Logic, controls and info from sims/space.js.
   Uses the coordinate system of sims/coords3d.js (setupSpace). Lines are drawn as rods clipped to the box
   −4.5…4.5 (x₁, x₂) × −1…4.5 (x₃); planes as a see-through patch with parameter lines.
   Registers window.Sims.space3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { setupSpace, arrow, W, sprite, rod, V3, U } from './coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · Scrollen: zoomen', zh: '拖动：旋转视角 · 滚轮：缩放', en: 'Drag: rotate the view · scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Gleichungen', zh: '方程', en: 'Equations' }
};
const RED = 0xc44832, BLUE = 0x2c63b8, VIOLET = 0x7a3fb0, ORANGE = 0xe08a1e, DARK = 0x24302c;
const BOX = [[-4.5, 4.5], [-4.5, 4.5], [-1, 4.5]];

/** parameter interval of a + t·u inside the box (or null) */
function clip(a, u) {
  let lo = -1e9, hi = 1e9;
  for (let i = 0; i < 3; i++) {
    if (Math.abs(u[i]) < 1e-12) { if (a[i] < BOX[i][0] || a[i] > BOX[i][1]) return null; continue; }
    const t1 = (BOX[i][0] - a[i]) / u[i], t2 = (BOX[i][1] - a[i]) / u[i];
    lo = Math.max(lo, Math.min(t1, t2)); hi = Math.min(hi, Math.max(t1, t2));
  }
  return lo < hi ? [lo, hi] : null;
}
const at = (a, u, t) => a.map((x, i) => x + t * u[i]);

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(2.6, 2.0, 3.3), target: V3(0.05, 0.6, 0.15),
    fov: 34, minDistance: 1.5, maxDistance: 10, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  setupSpace(scene);
  const dyn = new THREE.Group(); scene.add(dyn);

  const ball = (p, color, r = 0.04) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), new THREE.MeshStandardMaterial({ color, roughness: 0.3 })); m.position.copy(W(...p)); m.castShadow = true; dyn.add(m); return m; };
  const label = (p, text, color, dx = 0.07) => { const s = sprite(text, '#' + color.toString(16).padStart(6, '0'), 0.15); s.position.copy(W(...p)).add(V3(dx, 0.1, 0)); dyn.add(s); };
  const lineRod = (a, u, color, r = 0.009) => { const iv = clip(a, u); if (iv) dyn.add(rod(W(...at(a, u, iv[0])), W(...at(a, u, iv[1])), color, r)); };
  function dashed(p, q, color) {
    const n = 14;
    for (let k = 0; k < n; k++) { const a = W(...p).lerp(W(...q), k / n), b = W(...p).lerp(W(...q), (k + 0.55) / n); dyn.add(rod(a, b, color, 0.012)); }
  }

  function sync() {
    const st = flat.state, r = st.res;
    dyn.clear();
    if (st.mode === 'line') {
      lineRod(st.a, st.u, VIOLET);
      ball(st.a, DARK, 0.03); label(st.a, 'A', DARK);
      if (st.u.some(x => x)) dyn.add(arrow(W(...st.a), W(...at(st.a, st.u, 1)), ORANGE, 0.013));
      if (st.B) { ball(st.B, BLUE, 0.05); label(st.B, 'B', BLUE, -0.12); }
      if (st.C) { ball(st.C, 0x3e7d3a, 0.05); label(st.C, 'C', 0x3e7d3a, -0.12); }
      ball(r.X, RED); label(r.X, 'X', RED);
    } else if (st.mode === 'plane') {
      // see-through patch over s, t ∈ [−1, 2.5], cells dropped where they leave the box
      const N = 14, pos = [];
      const P = (s, t) => at(at(st.a, st.u, s), st.v, t);
      const inside = p => p[0] >= -4.6 && p[0] <= 4.6 && p[1] >= -4.6 && p[1] <= 4.6 && p[2] >= -1.05 && p[2] <= 4.6;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const s0 = -1 + 3.5 * i / N, s1 = -1 + 3.5 * (i + 1) / N, t0 = -1 + 3.5 * j / N, t1 = -1 + 3.5 * (j + 1) / N;
        const q = [P(s0, t0), P(s1, t0), P(s1, t1), P(s0, t1)];
        if (!q.every(inside)) continue;
        [[0, 1, 2], [0, 2, 3]].forEach(tri => tri.forEach(k => { const w = W(...q[k]); pos.push(w.x, w.y, w.z); }));
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      dyn.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x7fb3d5, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false })));
      dyn.add(arrow(W(...st.a), W(...at(st.a, st.u, 1)), ORANGE, 0.013), arrow(W(...st.a), W(...at(st.a, st.v, 1)), 0x3e7d3a, 0.013));
      ball(st.a, DARK, 0.03); label(st.a, 'A', DARK);
      if (st.trace && r.n) {
        const d = r.n.reduce((s, x, i) => s + x * st.a[i], 0), pts = [];
        [0, 1, 2].forEach(i => { if (Math.abs(r.n[i]) > 1e-9) { const p = [0, 0, 0]; p[i] = d / r.n[i]; pts.push(p); ball(p, VIOLET, 0.04); label(p, ['S₁', 'S₂', 'S₃'][i], VIOLET, -0.14); } });
        if (pts.length === 3) for (let k = 0; k < 3; k++) dyn.add(rod(W(...pts[k]), W(...pts[(k + 1) % 3]), VIOLET, 0.008));
      }
      if (st.B) { ball(st.B, BLUE, 0.05); label(st.B, st.Bn || 'P', BLUE, -0.12); }
      ball(r.X, RED); label(r.X, 'X', RED);
    } else if (st.mode === 'dot') {
      const O = [0, 0, 0];
      dyn.add(arrow(W(...O), W(...st.a), RED, 0.014)); label(st.a, 'a⃗', RED);
      if (r.lb > 0) {
        dyn.add(arrow(W(...O), W(...st.b), BLUE, 0.014)); label(st.b, 'b⃗', BLUE);
        // angle arc between the two directions
        const ua = V3(st.a[1], st.a[2], st.a[0]).normalize(), ub = V3(st.b[1], st.b[2], st.b[0]).normalize(), pts = [];
        const ang = ua.angleTo(ub), ax = new THREE.Vector3().crossVectors(ua, ub);
        if (ax.length() > 1e-6 && ang > 1e-3) {
          ax.normalize();
          for (let k = 0; k <= 24; k++) pts.push(W(0, 0, 0).add(ua.clone().applyAxisAngle(ax, ang * k / 24).multiplyScalar(0.32)));
          for (let k = 0; k < 24; k++) dyn.add(rod(pts[k], pts[k + 1], ORANGE, 0.007));
          const mid = W(0, 0, 0).add(ua.clone().applyAxisAngle(ax, ang / 2).multiplyScalar(0.45));
          const s = sprite('φ', '#b07c14', 0.14); s.position.copy(mid); dyn.add(s);
        } else if (ang <= 1e-3) { /* same direction: no arc */ }
      }
    } else {
      lineRod(flat.G.a, flat.G.u, RED, 0.011); lineRod(r.hb, r.hv, BLUE, 0.011);
      const gEnd = clip(flat.G.a, flat.G.u), hEnd = clip(r.hb, r.hv);
      if (gEnd) label(at(flat.G.a, flat.G.u, gEnd[1] - 0.4), 'g', RED);
      if (hEnd) label(at(r.hb, r.hv, hEnd[1] - 0.4), 'h', BLUE);
      if (r.kind === 'cut') { ball(r.P, VIOLET, 0.05); label(r.P, 'S', VIOLET); }
      if (st.dist && (r.kind === 'skew' || r.kind === 'par')) { dashed(r.P, r.Q, ORANGE); ball(r.P, ORANGE, 0.03); ball(r.Q, ORANGE, 0.03); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.space3d = function (init) {
  const flat = window.Sims.space(init);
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
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
