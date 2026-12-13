/* Kerze, Dose, Rolle, Pyramide (Kl. 7–10).
   mode 'kerze': candle of initial height h0 (cm) burns v (cm/h); after t hours h(t) = h0 − v · t (0 once burnt down at t = h0 / v).
   mode 'dose': cylinder of fixed volume V (cm³) with radius r (cm): h = V / (π r²), surface O = 2πr² + 2πrh.
   mode 'rolle': paper roll on a core of radius 2 cm, outer radius R (cm), paper thickness d (mm): length L = π (R² − 2²) / d.
   mode 'pyra': square pyramid with base edge a (cm) and height h (cm); slant height hs = √(h² + (a/2)²), O = a² + 2 · a · hs; netz: unfolded.
   apply(cfg) keys: mode, h0, v, t, V, r, R, d, a, h, netz, hide, reset, locked
   seen: 'k:<h0>:<v>:<t>' · 'd:<V>:<r>' · 'r:<R>:<d>' · 'p:<a>:<h>:<0|1>'
   Registers window.Sims.mess3_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const rd = (x, d) => Math.round(x * 10 ** d) / 10 ** d, f1 = x => { const r = rd(x, 1); return N(r, Number.isInteger(r) ? 0 : 1); };
export const candleH = (h0, v, t) => Math.max(0, h0 - v * t);
export const canH = (V, r) => V / (Math.PI * r * r), canO = (V, r) => 2 * Math.PI * r * r + 2 * V / r;
export const rollL = (R, d) => Math.PI * (R * R - 4) / (d / 10) / 100;
export const slant = (a, h) => Math.hypot(h, a / 2), pyrO = (a, h) => a * a + 2 * a * slant(a, h);
const STR = {
  h0: L3('Anfangshöhe', '初始高度', 'Initial height'), v: L3('Abbrand pro Stunde', '每小时燃烧', 'Burnt per hour'), t: L3('Brenndauer', '燃烧时间', 'Burning time'),
  V: L3('Volumen der Dose', '罐子的容积', 'Volume of the can'), r: L3('Radius', '半径', 'Radius'),
  R: L3('Außenradius der Rolle', '卷筒外半径', 'Outer radius of the roll'), d: L3('Papierdicke', '纸的厚度', 'Paper thickness'),
  a: L3('Grundkante a', '底边 a', 'Base edge a'), h: L3('Höhe h', '高 h', 'Height h'), netz: L3('Netz aufklappen', '展开成展开图', 'Unfold the net'),
  roK: L3('h(t) = {h0} − {v} · t · nach {t} h: {h} cm · ganz abgebrannt nach {e} h', 'h(t) = {h0} − {v} · t · {t} h 后：{h} cm · {e} h 后燃尽', 'h(t) = {h0} − {v} · t · after {t} h: {h} cm · burnt down after {e} h'),
  roD: L3('r = {r} cm · h = {h} cm · Oberfläche O = {o} cm²', 'r = {r} cm · h = {h} cm · 表面积 O = {o} cm²', 'r = {r} cm · h = {h} cm · surface O = {o} cm²'),
  roR: L3('R = {R} cm, Hülse 2 cm, Papier {d} mm · L = π · ({R}² − 2²) : {dc} cm ≈ {L} m', 'R = {R} cm，芯筒 2 cm，纸厚 {d} mm · L = π · ({R}² − 2²) ÷ {dc} cm ≈ {L} m', 'R = {R} cm, core 2 cm, paper {d} mm · L = π · ({R}² − 2²) ÷ {dc} cm ≈ {L} m'),
  roP: L3('a = {a} cm, h = {h} cm · Seitenhöhe h_s = √({h}² + {a2}²) = {s} cm · O = {a}² + 4 · ½ · {a} · {s} = {o} cm²', 'a = {a} cm，h = {h} cm · 侧面高 h_s = √({h}² + {a2}²) = {s} cm · O = {a}² + 4 · ½ · {a} · {s} = {o} cm²', 'a = {a} cm, h = {h} cm · slant height h_s = √({h}² + {a2}²) = {s} cm · O = {a}² + 4 · ½ · {a} · {s} = {o} cm²'),
  tK: L3('Höhe der Kerze über der Zeit', '蜡烛高度随时间的变化', 'Height of the candle over time'), tD: L3('Oberfläche bei gleichem Volumen', '容积相同时的表面积', 'Surface for the same volume'),
  tR: L3('Querschnitt der Rolle', '卷筒的横截面', 'Cross-section of the roll'), tP: L3('Schnitt durch die Pyramide', '棱锥的截面', 'Section through the pyramid'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'kerze', h0: 20, v: 2, t: 0, V: 500, r: 3, R: 4, d: 0.1, a: 6, h: 4, netz: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    ctl.h0 = sl('h0', 10, 30, 2, v => N(v, 0) + ' cm'); ctl.v = sl('v', 0.5, 3, 0.5, v => f1(v) + ' cm'); ctl.t = sl('t', 0, 20, 0.5, v => f1(v) + ' h');
    ctl.V = Controls.segmented({ label: () => T(STR.V), value: st.V, options: [250, 500, 1000].map(o => ({ value: o, label: () => N(o, 0) + ' cm³' })), onChange: guard('V', v => { st.V = +v; }) });
    ctl.r = sl('r', 2, 8, 0.5, v => f1(v) + ' cm'); ctl.R = sl('R', 3, 6, 0.5, v => f1(v) + ' cm');
    ctl.d = Controls.segmented({ label: () => T(STR.d), value: st.d, options: [0.1, 0.2, 0.5].map(o => ({ value: o, label: () => f1(o) + ' mm' })), onChange: guard('d', v => { st.d = +v; }) });
    ctl.a = sl('a', 4, 12, 1, v => N(v, 0) + ' cm'); ctl.h = sl('h', 3, 12, 1, v => N(v, 0) + ' cm');
    ctl.netz = Controls.toggle({ label: () => T(STR.netz), value: st.netz, onChange: guard('netz', v => { st.netz = !!v; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ kerze: ['h0', 'v', 't'], dose: ['V', 'r'], rolle: ['R', 'd'], pyra: ['a', 'h', 'netz'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'kerze') { see(`k:${st.h0}:${st.v}:${st.t}`); ro = T(STR.roK).replace('{h0}', N(st.h0, 0)).replace('{v}', f1(st.v)).replace('{t}', f1(st.t)).replace('{h}', f1(candleH(st.h0, st.v, st.t))).replace('{e}', f1(st.h0 / st.v)); }
    else if (Mo === 'dose') { see(`d:${st.V}:${st.r}`); ro = T(STR.roD).replace('{r}', f1(st.r)).replace('{h}', f1(canH(st.V, st.r))).replace('{o}', f1(canO(st.V, st.r))); }
    else if (Mo === 'rolle') { see(`r:${st.R}:${st.d}`); ro = T(STR.roR).replace(/\{R\}/g, f1(st.R)).replace('{d}', f1(st.d)).replace('{dc}', N(st.d / 10, 2)).replace('{L}', f1(rollL(st.R, st.d))); }
    else { see(`p:${st.a}:${st.h}:${st.netz ? 1 : 0}`); ro = T(STR.roP).replace(/\{a\}/g, N(st.a, 0)).replace(/\{h\}/g, N(st.h, 0)).replace('{a2}', f1(st.a / 2)).replace(/\{s\}/g, f1(slant(st.a, st.h))).replace('{o}', f1(pyrO(st.a, st.h))); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ kerze: 'tK', dose: 'tD', rolle: 'tR', pyra: 'tP' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    const axes = (x0, y0, W, H) => { line(x0, y0, x0 + W, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y0 - H, 'stroke:var(--muted)'); };
    if (Mo === 'kerze') {
      const x0 = 45, y0 = 145, W = 270, H = 115, X = t => x0 + t / 20 * W, Y = h => y0 - h / 30 * H; axes(x0, y0, W, H);
      [0, 5, 10, 15, 20].forEach(t => tx(X(t), y0 + 11, N(t, 0) + ' h', 7)); [0, 10, 20, 30].forEach(h => tx(x0 - 4, Y(h) + 3, N(h, 0) + ' cm', 7, 'end'));
      if (!st.hide) { const e = Math.min(20, st.h0 / st.v); s.el('polyline', { points: `${X(0)},${Y(st.h0)} ${X(e)},${Y(candleH(st.h0, st.v, e))}` + (e < 20 ? ` ${X(20)},${Y(0)}` : ''), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
        const h = candleH(st.h0, st.v, st.t); s.el('circle', { cx: X(st.t), cy: Y(h), r: 4, style: 'fill:#d0632c' }); tx(X(st.t) + 6, Y(h) - 6, f1(h) + ' cm', 8, 'start', 'var(--text)', 700); }
      else tx(170, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else if (Mo === 'dose') {
      const x0 = 45, y0 = 145, W = 270, H = 115, Om = canO(st.V, 2) * 1.05, Omin = canO(st.V, Math.cbrt(st.V / (2 * Math.PI))) * 0.9, X = r => x0 + (r - 2) / 6 * W, Y = o => y0 - (o - Omin) / (Om - Omin) * H; axes(x0, y0, W, H);
      [2, 4, 6, 8].forEach(r => tx(X(r), y0 + 11, N(r, 0) + ' cm', 7)); tx(x0 - 4, Y(Omin) + 3, N(Math.round(Omin), 0) + ' cm²', 7, 'end');
      if (!st.hide) { const pts = []; for (let r = 2; r <= 8.001; r += 0.1) pts.push(X(r) + ',' + Y(Math.min(Om, canO(st.V, r)))); s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
        s.el('circle', { cx: X(st.r), cy: Y(Math.min(Om, canO(st.V, st.r))), r: 4, style: 'fill:#d0632c' }); tx(X(st.r) + 7, Y(Math.min(Om, canO(st.V, st.r))) - 6, f1(canO(st.V, st.r)) + ' cm²', 8, 'start', 'var(--text)', 700); }
      else tx(170, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else if (Mo === 'rolle') {
      const cx = 90, cy = 90, u = 10; s.el('circle', { cx, cy, r: st.R * u, style: 'fill:#f3ede0;stroke:var(--muted)' }); s.el('circle', { cx, cy, r: 2 * u, style: 'fill:#b08a6a;stroke:var(--muted)' }); s.el('circle', { cx, cy, r: 1.8 * u, style: 'fill:var(--bg, #fff)' });
      line(cx, cy, cx + st.R * u, cy, 'stroke:#d0632c;stroke-width:1.5'); tx(cx + st.R * u / 2 + 6, cy - 4, 'R', 8, 'middle', '#d0632c', 700);
      tx(240, 70, 'A = π · (R² − 2²)', 9, 'middle', 'var(--text)', 600); tx(240, 88, 'L = A : d', 9, 'middle', 'var(--text)', 600);
      tx(240, 115, st.hide ? 'L = ?' : 'L ≈ ' + f1(rollL(st.R, st.d)) + ' m', 11, 'middle', 'var(--text)', 700);
    } else {
      const cx = 170, y0 = 150, u = Math.min(110 / st.h, 200 / st.a), a2 = st.a / 2 * u, H = st.h * u;
      s.el('path', { d: `M${cx - a2} ${y0} L${cx + a2} ${y0} L${cx} ${y0 - H} Z`, style: 'fill:#2f6fae;fill-opacity:0.15;stroke:#2f6fae;stroke-width:1.5' });
      line(cx, y0, cx, y0 - H, 'stroke:#d0632c;stroke-dasharray:4 3'); line(cx, y0, cx + a2, y0, 'stroke:#d0632c'); line(cx + a2, y0, cx, y0 - H, 'stroke:#e0a020;stroke-width:2.5');
      tx(cx - 4, y0 - H / 2, 'h = ' + N(st.h, 0), 7.5, 'end', 'var(--text)', 600); tx(cx + a2 / 2, y0 + 11, 'a/2 = ' + f1(st.a / 2), 7.5, 'middle', 'var(--text)', 600);
      tx(cx + a2 / 2 + 10, y0 - H / 2, 'h_s = ' + (st.hide ? '?' : f1(slant(st.a, st.h))), 8, 'start', '#c08000', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'h0', 'v', 't', 'V', 'r', 'R', 'd', 'a', 'h', 'netz'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { kerze: [V3(0.2, 0.25, 0.45), V3(0, 0.1, 0)], dose: [V3(0.22, 0.22, 0.42), V3(0, 0.09, 0)], rolle: [V3(0.2, 0.3, 0.55), V3(0.12, 0.03, 0)], pyra: [V3(0.25, 0.3, 0.42), V3(0, 0.05, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.kerze[0], target: CAM.kerze[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.02, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  let mode0 = '', k0 = '', flame = null;
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.h0, st.v, st.t, st.V, st.r, st.R, st.d, st.a, st.h, st.netz, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false)); flame = null;
    if (Mo === 'kerze') {
      const u = 0.007, hh = st.hide ? st.h0 : candleH(st.h0, st.v, st.t), H = hh * u;
      add(new THREE.CylinderGeometry(0.05, 0.055, 0.008, 32), mat(0xb8bdc4, { metalness: 0.6, roughness: 0.3 }), 0, 0.004, 0);
      add(new THREE.CylinderGeometry(0.024, 0.024, st.h0 * u, 32), mat(0xf3ead8, { transparent: true, opacity: 0.15, depthWrite: false }), 0, 0.008 + st.h0 * u / 2, 0);
      if (H > 0) { add(new THREE.CylinderGeometry(0.024, 0.024, H, 32), mat(0xf3ead8, { roughness: 0.7 }), 0, 0.008 + H / 2, 0);
        add(new THREE.CylinderGeometry(0.0012, 0.0012, 0.01, 6), mat(0x222222), 0, 0.008 + H + 0.005, 0);
        flame = add(new THREE.SphereGeometry(0.006, 14, 10), mat(0xffb030, { emissive: 0xff8800, emissiveIntensity: 0.9 }), 0, 0.008 + H + 0.016, 0); flame.scale.y = 1.8; }
      for (let c = 0; c <= 30; c += 5) add(new THREE.BoxGeometry(c % 10 ? 0.006 : 0.012, 0.001, 0.001), mat(0x333333), 0.06, 0.008 + c * u, 0);
      add(new THREE.BoxGeometry(0.004, 30 * u, 0.004), mat(0x8a8f96), 0.06, 0.008 + 15 * u, 0);
      label(0, V3(0.09, 0.008 + st.h0 * u, 0), N(st.h0, 0) + ' cm'); if (!st.hide) label(1, V3(-0.06, 0.008 + H, 0), f1(hh) + ' cm');
    } else if (Mo === 'dose') {
      const u = 0.006, R = st.r * u, H = canH(st.V, st.r) * u, metal = mat(0xc9ced4, { metalness: 0.75, roughness: 0.3 });
      add(new THREE.CylinderGeometry(R, R, H, 48), metal, 0, H / 2, 0);
      add(new THREE.CylinderGeometry(R * 1.01, R * 1.01, H * 0.6, 48, 1, true), mat(0xc0392b, { side: THREE.DoubleSide }), 0, H / 2, 0);
      label(0, V3(R + 0.02, H / 2, 0), 'h = ' + f1(canH(st.V, st.r)) + ' cm'); label(1, V3(0, H + 0.02, 0), 'r = ' + f1(st.r) + ' cm');
      if (!st.hide) label(2, V3(-R - 0.03, H * 0.2, 0), 'O = ' + f1(canO(st.V, st.r)) + ' cm²');
    } else if (Mo === 'rolle') {
      const u = 0.012, R = st.R * u, w = 0.1, paper = mat(0xf6f2ea, { roughness: 0.9 });
      const outer = add(new THREE.CylinderGeometry(R, R, w, 48, 1, true), paper, 0, R, 0); outer.rotation.x = Math.PI / 2;
      const ring = new THREE.RingGeometry(2 * u, R, 48); [w / 2, -w / 2].forEach(z => add(ring, mat(0xece4d4, { side: THREE.DoubleSide }), 0, R, z));
      const core = add(new THREE.CylinderGeometry(2 * u, 2 * u, w * 1.01, 32, 1, true), mat(0xb08a6a, { side: THREE.DoubleSide }), 0, R, 0); core.rotation.x = Math.PI / 2;
      const L = st.hide ? 0.05 : Math.min(0.6, rollL(st.R, st.d) * 0.006); add(new THREE.BoxGeometry(L, 0.0015, w), paper, L / 2, 0.001, 0);
      if (!st.hide) label(0, V3(Math.min(L, 0.6) / 2 + 0.02, 0.01, 0.06), f1(rollL(st.R, st.d)) + ' m'); label(1, V3(0, 2 * R + 0.015, 0), 'R = ' + f1(st.R) + ' cm');
    } else {
      const u = 0.02, a = st.a * u, H = st.h * u, hs = slant(st.a, st.h) * u, al = Math.atan2(H, a / 2);
      add(new THREE.BoxGeometry(a, 0.002, a), mat(0x2f6fae, { transparent: true, opacity: 0.6 }), 0, 0.001, 0);
      const fm = mat(0xe0a020, { side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
      for (let i = 0; i < 4; i++) { const g = new THREE.Group(), ang = i * Math.PI / 2; g.position.set(a / 2 * Math.sin(ang), 0.002, a / 2 * Math.cos(ang)); g.rotation.y = ang; dyn.add(g);
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([-a / 2, 0, 0, a / 2, 0, 0, 0, hs, 0], 3)); geo.computeVertexNormals();
        const f = add(geo, fm, 0, 0, 0, g); f.rotation.x = st.netz ? Math.PI / 2 : -(Math.PI / 2 - al); }
      if (!st.netz) { add(new THREE.CylinderGeometry(0.0012, 0.0012, H, 6), mat(0xd0632c), 0, H / 2, 0); label(0, V3(0, H + 0.02, 0), 'h = ' + N(st.h, 0) + ' cm'); }
      label(1, V3(0, 0.01, a / 2 + (st.netz ? hs / 2 : 0.02)), (st.hide ? 'h_s = ?' : 'h_s = ' + f1(slant(st.a, st.h)) + ' cm')); label(2, V3(a / 2 + 0.03, 0.01, 0), 'a = ' + N(st.a, 0) + ' cm');
    }
  }
  bench.onFrame(() => { if (flame) flame.scale.y = 1.6 + 0.4 * Math.random(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.mess3_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
