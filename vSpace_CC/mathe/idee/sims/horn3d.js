/* Mathematische Intuition – Gabriels Horn / 加百利号角 / Gabriel's horn (ES module).
   The curve y = 1/x (x ≥ 1) turned about the x-axis. It is cut into doubling pieces [1, 2], [2, 4], [4, 8] …
   Piece [a, 2a]: volume π/(2a) (halves each time → total π), surface 2π∫ 1/x·√(1 + x⁻⁴) dx ≥ 2π·ln 2 ≈ 4.36
   (about the same for every piece → total ∞). Drawn to scale (1 unit = U) up to x = 32 (5 pieces).
   apply(cfg) keys: mode ('fill' paint inside / 'coat' paint the outside), k (pieces done 0…5), hide (['V'] / ['A'] → '?'), reset, locked
   seen: 'fill-1' … 'fill-5', 'coat-1' … 'coat-5' (piece k finished in that mode)
   Registers window.Sims.horn3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from './wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const KMAX = 5;
const STR = {
  mode: { de: 'Farbe', zh: '颜料', en: 'Paint' },
  fill: { de: 'Hineingießen', zh: '灌进去', en: 'Pour in' },
  coat: { de: 'Außen anstreichen', zh: '刷外表面', en: 'Coat the outside' },
  k: { de: 'Abschnitte', zh: '段数', en: 'Pieces' },
  next: { de: '▶ Nächster Abschnitt', zh: '▶ 下一段', en: '▶ Next piece' },
  head: [{ de: 'Abschnitt x', zh: '区间 x', en: 'piece x' }, { de: 'Volumen', zh: '体积', en: 'volume' }, { de: 'Oberfläche', zh: '表面积', en: 'surface' }],
  sum: { de: 'zusammen', zh: '合计', en: 'total' },
  info: { de: 'x von 1 bis {L}: Volumen {V} · Oberfläche {A}', zh: 'x 从 1 到 {L}：体积 {V} · 表面积 {A}', en: 'x from 1 to {L}: volume {V} · surface {A}' },
  none: { de: 'Noch kein Abschnitt – drücke „Nächster Abschnitt“.', zh: '还没有任何一段——按"下一段"。', en: 'No piece yet – press “Next piece”.' },
  schem: { de: 'y = 1/x um die x-Achse gedreht, in Abschnitte [a, 2a] geteilt', zh: 'y = 1/x 绕 x 轴旋转，分成 [a, 2a] 各段', en: 'y = 1/x turned about the x-axis, cut into pieces [a, 2a]' }
};
const fnA = x => 2 * Math.PI / x * Math.sqrt(1 + x ** -4);
function simpson(f, a, b, n = 400) { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }
export const pieceV = j => Math.PI / 2 ** j;                       // piece j = [2^(j−1), 2^j]
export const pieceA = j => simpson(fnA, 2 ** (j - 1), 2 ** j);
const PA = [0, 1, 2, 3, 4, 5].map(j => (j ? pieceA(j) : 0));
const num = (x, d = 2) => { const s = x.toFixed(d); return I18N.lang === 'de' ? s.replace('.', ',') : s; };

function makeFlat(init) {
  const st = Object.assign({ mode: 'fill', k: 0, t: 1, hide: [], target: null, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, btnNext;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const animT = animator(st, 't', 0.9, () => update());
  function compute() { if (st.k >= 1 && st.t >= 0.999 && st.target == null) see(st.mode + '-' + st.k); }
  function goUp() { if (locked('k') || st.target != null || st.k >= KMAX) return; st.k++; st.t = 0; animT(1); update(); }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'horn-svg');
    stage.append(svg);
    ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode, options: ['fill', 'coat'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('mode') || st.target != null) { ctl.mode.set(st.mode); return; } st.mode = v; st.k = 0; st.t = 1; update(); } });
    ctl.k = Controls.stepper({ label: () => T(STR.k), min: 0, max: KMAX, value: st.k,
      onChange: v => { if (locked('k') || st.target != null) { ctl.k.set(st.k); return; } if (v > st.k) { st.k = v - 1; goUp(); } else { st.k = v; st.t = 1; update(); } } });
    btnNext = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: goUp });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mode.el, el('div', { class: 'lens-ctl' }, ctl.k.el, btnNext), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 222');
    const hv = st.hide.includes('V'), ha = st.hide.includes('A');
    const cx = [36, 92, 228], bx = [122, 258], bw = [64, 64];
    STR.head.forEach((h, i) => s.txt(i ? cx[i] + 30 : cx[0], 16, T(h), 11, 'middle', 'var(--muted)', 600));
    const fin = st.t >= 0.999;
    for (let j = 1; j <= KMAX; j++) {
      const y = 38 + (j - 1) * 24, shown = j < st.k || (j === st.k && fin);
      s.txt(cx[0], y, `${2 ** (j - 1)}–${2 ** j}`, 12, 'middle', shown ? 'var(--text)' : 'var(--muted)', 600);
      if (!shown) continue;
      s.txt(cx[1], y, hv ? '?' : num(pieceV(j)), 12, 'start', '#2f6fae', 600);
      s.txt(cx[2], y, ha ? '?' : num(PA[j]), 12, 'start', '#c44832', 600);
      if (!hv) s.el('rect', { x: bx[0], y: y - 9, width: Math.max(1, bw[0] * pieceV(j) / (Math.PI / 2)), height: 10, rx: 2, style: 'fill:#2f6fae;opacity:.75' });
      if (!ha) s.el('rect', { x: bx[1], y: y - 9, width: bw[1] * PA[j] / PA[1], height: 10, rx: 2, style: 'fill:#c44832;opacity:.75' });
    }
    const done = fin ? st.k : st.k - 1;
    const yS = 38 + KMAX * 24 + 4;
    s.el('line', { x1: 8, x2: 332, y1: yS - 15, y2: yS - 15, style: 'stroke:var(--line);stroke-width:1' });
    s.txt(cx[0], yS, T(STR.sum), 12, 'middle', 'var(--text)', 700);
    if (done >= 1) {
      s.txt(cx[1], yS, hv ? '?' : num(Math.PI * (1 - 2 ** -done)), 12, 'start', '#2f6fae', 700);
      s.txt(cx[2], yS, ha ? '?' : num(PA.slice(1, done + 1).reduce((a, b) => a + b, 0)), 12, 'start', '#c44832', 700);
    }
    if (done === KMAX) {
      const y = yS + 24;
      s.txt(cx[0], y, '→ ∞', 12, 'middle', 'var(--text)', 700);
      s.txt(cx[1], y, hv ? '?' : '→ π ≈ 3,14'.replace(',', I18N.lang === 'de' ? ',' : '.'), 12, 'start', '#2f6fae', 700);
      s.txt(cx[2], y, ha ? '?' : '→ ∞', 12, 'start', '#c44832', 700);
    }
  }
  function update() {
    compute();
    const busy = st.target != null;
    ctl.mode.set(st.mode); ctl.mode.disable(locked('mode') || busy);
    ctl.k.set(st.k); ctl.k.disable(locked('k') || busy);
    btnNext.textContent = T(STR.next); btnNext.disabled = locked('k') || busy || st.k >= KMAX;
    const done = st.t >= 0.999 ? st.k : st.k - 1;
    if (done < 1) readout.textContent = T(STR.none);
    else {
      const V = Math.PI * (1 - 2 ** -done), A = PA.slice(1, done + 1).reduce((a, b) => a + b, 0);
      readout.textContent = T(STR.info).replace('{L}', 2 ** done).replace('{V}', st.hide.includes('V') ? '?' : num(V)).replace('{A}', st.hide.includes('A') ? '?' : num(A));
    }
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('mode' in cfg) st.mode = cfg.mode;
      if ('k' in cfg) { st.k = cfg.k; st.t = 1; st.target = null; }
      st.hide = cfg.hide ? cfg.hide.slice() : [];
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    finish() { if (st.target != null) { st.t = st.target; st.target = null; update(); } },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const U = 0.058, X0 = -0.92, AXY = 0.36, XMAX = 32;
const sx = x => X0 + (x - 1) * U;

// a lathe solid of y = f·1/x around the x-axis from a to b (closed at both ends)
function hornGeo(a, b, f, n = 48) {
  const pts = [new THREE.Vector2(0, sx(a))];
  for (let i = 0; i <= n; i++) { const x = a * (b / a) ** (i / n); pts.push(new THREE.Vector2(U * f / x, sx(x))); }
  pts.push(new THREE.Vector2(0, sx(b)));
  const g = new THREE.LatheGeometry(pts, 40);
  g.rotateZ(-Math.PI / 2); // lathe axis y → x
  g.translate(0, AXY, 0);
  return g;
}
function shellGeo(a, b, f, n = 60) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const x = a * (b / a) ** (i / n); pts.push(new THREE.Vector2(U * f / x, sx(x))); }
  const g = new THREE.LatheGeometry(pts, 48);
  g.rotateZ(-Math.PI / 2); g.translate(0, AXY, 0);
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(-0.05, 0.95, 2.15), target: V3(-0.02, 0.3, 0), fov: 34, minDistance: 0.4, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const glass = new THREE.Mesh(shellGeo(1, XMAX, 1), new THREE.MeshStandardMaterial({ color: 0xcfd8dc, roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));
  scene.add(glass);
  // the horn goes on for ever: a faint tail after x = 32
  const tail = new THREE.Mesh(shellGeo(XMAX, 40, 1, 12), new THREE.MeshStandardMaterial({ color: 0xcfd8dc, transparent: true, opacity: 0.15, depthWrite: false }));
  scene.add(tail);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(U, 0.004, 8, 48), new THREE.MeshStandardMaterial({ color: 0x8a8f86, roughness: 0.4 }));
  rim.rotation.y = Math.PI / 2; rim.position.set(sx(1), AXY, 0); scene.add(rim);
  // stand
  const standMat = new THREE.MeshStandardMaterial({ color: 0x6b5a48, roughness: 0.6 });
  [1.5, 6].forEach(x => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, AXY - U / x, 12), standMat); p.position.set(sx(x), (AXY - U / x) / 2, 0); p.castShadow = true; scene.add(p); });
  const FILL = [0x2f6fae, 0x5b8fd0], COAT = [0xd9822b, 0xc44832];
  const pieces = [];
  for (let j = 1; j <= KMAX; j++) {
    const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({ roughness: 0.45, side: THREE.DoubleSide }));
    m.castShadow = true; scene.add(m); pieces.push(m);
  }
  let key = '';
  function sync() {
    const st = flat.state, sm = st.t * st.t * (3 - 2 * st.t);
    const k2 = [st.mode, st.k, st.t >= 0.999 ? 1 : st.t.toFixed(3)].join('|');
    if (k2 === key) return; key = k2;
    pieces.forEach((m, i) => {
      const j = i + 1, a = 2 ** (j - 1);
      if (j > st.k) { m.visible = false; return; }
      const b = j === st.k ? a + a * Math.max(0.02, sm) : 2 * a;
      m.geometry.dispose();
      m.geometry = st.mode === 'fill' ? hornGeo(a, b, 0.93) : shellGeo(a, b, 1.06);
      m.material.color.setHex((st.mode === 'fill' ? FILL : COAT)[i % 2]);
      m.visible = true;
    });
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.horn3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
