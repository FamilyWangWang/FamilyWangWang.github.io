/* Mathematik – small kit for sims with several modes (ES module).
   makeSim(modes, defaults) → init => sim object for the lesson player. A lesson uses exactly one mode (init.mode).
   A mode is { cam: [position, target], schem: {de,zh,en} | st → {de,zh,en}, ctl: { key: spec }, flags?: ['hideX'], see(st) → ['…'],
               ro(st) → string, draw(st, g), build(st, k) → refs?, act?: { key(st, update) },
               frame?(st, dt, refs, svg) }   frame runs on every rendered frame and moves objects of the last build
                                              (and elements of the 2D view); it must not change the state
   ctl spec: { t: 'sl', min, max, step, fmt, label } · { t: 'seg', opts: [[value, {de,zh,en}], …], label, many? } ·
             { t: 'tog', label } · { t: 'btn', label }  (button: calls mode.act[key]); optional vis(st) → bool
   Every ctl key is a state key; apply(cfg) sets them, plus reset (clears seen), locked (hides controls), hide and the flags
   (these are off unless the step sets them). g = 2D helpers (axes, curves), k = 3D helpers (everything built is disposed
   before the next build).
   k.text(t, x, y, z, h, { color, up, parent }) writes a number on a surface: use it when there are many numbers (labels push each other away).
   Tapping: k.tap(object, fn) in build and g.tap(svgElement, fn, name) in draw make things clickable; fn(st) changes the state.
   Nothing reacts while st.hide is set or 'tap' is in locked. mode.hint: own text under the 3D view. */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from './wrap3d.js';
const { I18N, el } = window.CC;
export const T = I18N.t;
export const L3 = (de, zh, en) => ({ de, zh, en });
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export { THREE };
export const COL = { gold: '#b8862b', blue: '#2f6fae', red: '#c44832', green: '#2e8a6e', violet: '#7a4fa3', grey: '#8a8f94' };
const rnd = (x, d) => Math.sign(x) * Math.round(Math.abs(x) * 10 ** d + 1e-9) / 10 ** d;
/** number with a real minus sign and d decimals; nz: at most d decimals, no trailing zeros */
export const sg = (x, d = 0) => { const r = rnd(x, d); return (r < 0 ? '−' : '') + I18N.num(Math.abs(r), d); };
export const nz = (x, d = 2) => { const r = rnd(x, d); let k = 0; while (k < d && Math.abs(r * 10 ** k - Math.round(r * 10 ** k)) > 1e-7) k++; return sg(r, k); };
export const fill = (s, o) => T(s).replace(/\{(\w+)\}/g, (m, k) => (k in o ? o[k] : m));

function kit2d(svg, onTap) {
  const s = svgKit(svg);
  const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
  const path = (pts, style) => pts.length > 1 && s.el('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L'), style: 'fill:none;' + style });
  const poly = (pts, style) => s.el('polygon', { points: pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' '), style });
  const tx = (x, y, t, size = 8, anchor = 'middle', color = 'var(--muted)', weight = 500) => s.txt(x, y, t, size, anchor, color, weight);
  const dot = (x, y, color, r = 3) => s.el('circle', { cx: x, cy: y, r, style: 'fill:' + color });
  const rect = (x, y, w, h, style) => s.el('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), style });
  /** coordinate axes in the box l…r × t…b; xs / ys = tick lists */
  function axes({ x0, x1, y0, y1, l = 34, r = 326, t = 12, b = 164, xs = [], ys = [], xl = 'x', yl = '', dx = 0, dy = 0 }) {
    const X = x => l + (x - x0) / (x1 - x0) * (r - l), Y = y => b - (y - y0) / (y1 - y0) * (b - t);
    const by = Math.min(b, Math.max(t, Y(0))), bx = Math.min(r, Math.max(l, X(0)));
    ys.forEach(y => { line(l, Y(y), r, Y(y), 'stroke:var(--line);stroke-width:.6'); tx(l - 4, Y(y) + 3, nz(y, dy || 2), 8, 'end'); });
    xs.forEach(x => { line(X(x), t, X(x), b, 'stroke:var(--line);stroke-width:.6'); if (x || y0 >= 0) tx(X(x), Math.min(b, by) + 10, nz(x, dx || 2), 8); });
    line(l, by, r, by, 'stroke:var(--text);stroke-width:1'); line(bx, b, bx, t, 'stroke:var(--text);stroke-width:1');
    if (xl) tx(r, by - 4, xl, 8, 'end', 'var(--muted)', 600);
    if (yl) tx(bx + 5, t + 2, yl, 8, 'start', 'var(--muted)', 600);
    const clampY = y => Math.max(y0 - (y1 - y0) * 0.02, Math.min(y1 + (y1 - y0) * 0.02, y));
    return {
      X, Y,
      fn(f, color, w = 2, a = x0, e = x1, dash = '') {
        let cur = []; const flush = () => { path(cur, `stroke:${color};stroke-width:${w}` + (dash ? ';stroke-dasharray:' + dash : '')); cur = []; };
        for (let i = 0; i <= 240; i++) { const x = a + (e - a) * i / 240, y = f(x); if (isFinite(y) && y >= y0 - 1e-9 && y <= y1 + 1e-9) cur.push([X(x), Y(y)]); else flush(); }
        flush();
      },
      area(f, g, a, e, style) { if (e <= a) return; const p = [], q = []; for (let i = 0; i <= 80; i++) { const x = a + (e - a) * i / 80; p.push([X(x), Y(clampY(f(x)))]); q.unshift([X(x), Y(clampY(g(x)))]); } poly([...p, ...q], style); },
      tan(x, y, m, len, color, w = 1.6) { const h = len / Math.hypot(1, m * (Y(0) - Y(1)) / (X(1) - X(0))); line(X(x - h), Y(y - m * h), X(x + h), Y(y + m * h), `stroke:${color};stroke-width:${w}`); },
      seg(a, b2, c, d, style) { line(X(a), Y(b2), X(c), Y(d), style); },
      dot(x, y, color, rad = 3) { if (y >= y0 - 1e-9 && y <= y1 + 1e-9) dot(X(x), Y(y), color, rad); },
      txt(x, y, t2, color, size = 9, anchor = 'start', ox = 5, oy = -4) { tx(X(x) + ox, Y(y) + oy, t2, size, anchor, color, 700); }
    };
  }
  const tap = (e, fn, name = '') => { e.setAttribute('role', 'button'); e.setAttribute('tabindex', '0'); if (name) e.setAttribute('aria-label', name); e.style.cursor = 'pointer'; e.addEventListener('click', () => onTap(fn)); e.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onTap(fn); } }); return e; };
  return { s, line, path, poly, tx, dot, rect, axes, tap };
}

function makeFlat(mode, defaults, init) {
  const st = Object.assign({ hide: false, seen: [], locked: [] }, defaults, mode.init, init);
  const flags = ['hide', ...(mode.flags || [])], ctl = {};
  let api = null, svg, g, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); svg.setAttribute('viewBox', '0 0 340 180'); stage.append(svg);
    g = kit2d(svg, tap);
    for (const k in mode.ctl) {
      const c = mode.ctl[k], set = v => { if (locked(k)) return update(); st[k] = v; if (c.on) c.on(st); update(); }, label = () => T(c.label);
      if (c.t === 'sl') ctl[k] = Controls.slider({ label, min: c.min, max: c.max, step: c.step, value: st[k], format: c.fmt || (v => nz(v)), onChange: v => set(Math.round(Math.round((v - c.min) / c.step) * c.step * 1e6 + c.min * 1e6) / 1e6) });
      else if (c.t === 'seg') ctl[k] = Controls.segmented({ label, value: st[k], options: c.opts.map(([value, l]) => ({ value, label: () => (typeof l === 'object' ? T(l) : l) })), onChange: set });
      else if (c.t === 'tog') ctl[k] = Controls.toggle({ label, value: !!st[k], onChange: v => set(!!v) });
      else { const b = el('button', { type: 'button', class: 'btn', onclick: () => { if (!locked(k)) { mode.act[k](st, update); update(); } } }); ctl[k] = { el: b, set() {}, relabel() { b.textContent = label(); } }; }
    }
    readout = el('p', { class: 'sim-readout ray-readout' });
    for (const k in ctl) if (mode.ctl[k].many) ctl[k].el.classList.add('is-many');
    controls.append(...Object.values(ctl).map(c => c.el), readout);
  }
  function update() {
    for (const k in ctl) { const c = mode.ctl[k]; ctl[k].el.style.display = !locked(k) && (!c.vis || c.vis(st)) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); }
    (mode.see ? mode.see(st) : []).forEach(see);
    const ro = st.hide ? '' : mode.ro(st);
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    svg.innerHTML = ''; mode.draw(st, g);
    if (api) api.changed();
  }
  function tap(fn) { if (st.hide || locked('tap')) return; fn(st); update(); }
  return {
    tap,
    get state() { return st; },
    get svg() { return svg; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; if (mode.reset) mode.reset(st); }
      for (const k in cfg) if (!['reset', 'locked', 'seen'].includes(k)) st[k] = cfg[k];
      flags.forEach(k => { st[k] = !!cfg[k]; });
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      if (mode.ready) mode.ready(st);
      update();
    },
    relabel() { update(); }
  };
}

function kit3d(bench, dyn, onTap) {
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const glass = (color, opacity = 0.35) => new THREE.MeshStandardMaterial({ color, transparent: true, opacity, roughness: 0.25, depthWrite: false, side: THREE.DoubleSide });
  const add = (geo, m, x, y, z, shadow = true) => { const o = new THREE.Mesh(geo, m.isMaterial ? m : mat(m)); o.position.set(x, y, z); o.castShadow = shadow && !(o.material.transparent); o.receiveShadow = true; dyn.add(o); return o; };
  const labels = [], taps = [];
  let used = 0;
  const k = {
    dyn, mat, glass, add,
    box: (w, h, d, m, x, y, z) => add(new THREE.BoxGeometry(Math.max(w, 1e-4), Math.max(h, 1e-4), Math.max(d, 1e-4)), m, x, y, z),
    ball: (r, m, x, y, z) => add(new THREE.SphereGeometry(r, 20, 14), m, x, y, z),
    cyl: (r, h, m, x, y, z, seg = 24) => add(new THREE.CylinderGeometry(r, r, Math.max(h, 1e-4), seg), m, x, y, z),
    rod(a, b, r, m) { const d = b.clone().sub(a), L = d.length(); if (L < 1e-4) return null; const o = add(new THREE.CylinderGeometry(r, r, L, r > 0.05 ? 32 : 10), m, 0, 0, 0); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return o; },
    arrow(a, b, r, m) { const d = b.clone().sub(a), L = d.length(); if (L < r * 6) return k.rod(a, b, r, m); const n = d.clone().normalize(), e = b.clone().addScaledVector(n, -r * 5); k.rod(a, e, r, m); const c = add(new THREE.ConeGeometry(r * 2.6, r * 5, 14), m, 0, 0, 0); c.position.copy(e).addScaledVector(n, r * 2.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), n); return c; },
    tube(pts, r, m) { if (pts.length < 2) return null; return add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.min(500, pts.length * 2), r, 8, false), m, 0, 0, 0); },
    /** body between two curves lo(x) and hi(x), P(x, y) → scene x/y, extruded from z0 to z1 */
    slab(hi, lo, a, e, P, z0, z1, m, n = 100) {
      const sh = new THREE.Shape(); for (let i = 0; i <= n; i++) { const x = a + (e - a) * i / n, p = P(x, lo(x)); i ? sh.lineTo(p.x, p.y) : sh.moveTo(p.x, p.y); }
      for (let i = n; i >= 0; i--) { const x = a + (e - a) * i / n, p = P(x, hi(x)); sh.lineTo(p.x, p.y); } sh.closePath();
      return add(new THREE.ExtrudeGeometry(sh, { depth: z1 - z0, bevelEnabled: false }), m, 0, 0, z0);
    },
    label(pos, text) { if (!labels[used]) labels[used] = bench.label(V(0, 0, 0), { offset: V(0, 0.035, 0) }); const l = labels[used++]; l.retarget(pos); l.text = text; l.show(true); return l; },
    tap(obj, fn) { taps.push(obj); bench.pickable(obj, () => onTap(fn)); return obj; },
    /** text written on a small plate (no shadow): lying flat, or standing upright facing +z if o.up; h = letter height; o.parent: group */
    text(t, x, y, z, h, o = {}) {
      const c = document.createElement('canvas'), n = String(t); c.width = 64 * Math.max(1, n.length * 0.62 + 0.3); c.height = 64; const q = c.getContext('2d'); q.font = '700 54px system-ui, sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = o.color || '#ffffff'; q.fillText(n, c.width / 2, 35);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(h * c.width / 64, h), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); m.position.set(x, y, z); if (!o.up) m.rotation.x = -Math.PI / 2; (o.parent || dyn).add(m); return m;
    },
    begin() { taps.splice(0).forEach(o => bench.unpick(o)); while (dyn.children.length) { const o = dyn.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); if (c.material && !Array.isArray(c.material)) { if (c.material.map) c.material.map.dispose(); c.material.dispose(); } }); } used = 0; },
    end() { labels.forEach((l, i) => { if (i >= used) l.show(false); }); }
  };
  return k;
}

export function makeSim(modes, defaults = {}) {
  return init => {
    const mode = modes[init.mode];
    const createView = (container, flat) => {
      const bench = createBench(container, { cameraPos: mode.cam[0], target: mode.cam[1], fov: 36, minDistance: 0.5, maxDistance: 7, maxPolar: 1.52, designAspect: 1.6 });
      const dyn = new THREE.Group(); bench.scene.add(dyn);
      const k = kit3d(bench, dyn, flat.tap); let last = '', refs = null;
      if (mode.frame) bench.onFrame(dt => { if (refs) mode.frame(flat.state, dt, refs, flat.svg); });
      return { bench, sync() {
        const st = flat.state, now = JSON.stringify([Object.keys(st).filter(x => x !== 'seen' && x !== 'locked').map(x => st[x]), I18N.lang]);
        if (now === last) return; last = now;
        k.begin(); refs = mode.build(st, k) || null; k.end();
      } };
    };
    return wrap3d(makeFlat(mode, defaults, init), createView, st => (typeof mode.schem === 'function' ? mode.schem(st) : mode.schem), mode.hint || L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'));
  };
}
