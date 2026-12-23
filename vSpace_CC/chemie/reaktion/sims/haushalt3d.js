/* Chemie im Haushalt (Kl. 7–10).
   mode 'silber': tarnished silver spoon in water; alu: aluminium foil in contact, salz: salt/baking soda dissolved, T (°C), t (min).
       Tarnish left = 100 % · e^(−k t) with k = 0 unless alu and salz; k = 0,05 / 0,16 / 0,35 per min at 20 / 60 / 90 °C. Clean below 5 %.
   mode 'kupfer': copper sheet 5,000 g, both sides 50 cm² together, heated t (s); falt: folded into a "letter" (inner half has no air),
       offen: opened to look inside. Oxygen taken up: 0,5 mg per cm² of exposed surface per minute.
   mode 'wunder': sparkler; eisen 'pulver' or 'nagel', nitrat: oxygen carrier in the coating, glas: glass jar over it (no fresh air).
       Burns with sparks if powder and (nitrate or no jar); powder without nitrate under the jar goes out soon; a nail only glows.
   mode 'airbag': m (g) sodium azide, 2 NaN3 → 2 Na + 3 N2, M = 65 g/mol, molar volume 24 L/mol: V = m / 65 · 1,5 · 24 L; bag 60 or 120 L.
   apply(cfg) keys: mode, alu, salz, T, t, falt, offen, ts, eisen, nitrat, glas, m, bag, hide, reset, locked
   seen: 's:<alu>:<salz>:<T>:<t>:<clean 0|1>' · 'k:<falt>:<ts>:<offen>' · 'w:<eisen>:<nitrat>:<glas>' · 'a:<m>:<bag>'
   Registers window.Sims.haushalt3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T_ = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const rd = (x, d) => Math.round(x * 10 ** d) / 10 ** d, f1 = x => { const r = rd(x, 1); return N(r, Number.isInteger(r) ? 0 : 1); };
const b01 = b => b ? 1 : 0;
export const tarnish = (alu, salz, T, t) => 100 * Math.exp(-((alu && salz) ? { 20: 0.05, 60: 0.16, 90: 0.35 }[T] : 0) * t);
export const oxMg = (falt, ts) => 0.5 * (falt ? 25 : 50) * ts / 60;
export const sparkler = (eisen, nitrat, glas) => eisen === 'nagel' ? 'gluehen' : (nitrat || !glas) ? 'brennt' : 'aus';
export const azideV = m => m / 65 * 1.5 * 24;
const STR = {
  alu: L3('Alufolie berührt den Löffel', '铝箔接触勺子', 'Aluminium foil touches the spoon'), salz: L3('Salz im Wasser', '水中加盐', 'Salt in the water'), T: L3('Wassertemperatur', '水温', 'Water temperature'), t: L3('Zeit', '时间', 'Time'),
  falt: L3('Blech zum Brief gefaltet', '铜片折成信封', 'Sheet folded into a letter'), offen: L3('Brief öffnen', '打开信封', 'Open the letter'), ts: L3('Erhitzen', '加热时间', 'Heating'),
  eisen: L3('Eisen', '铁', 'Iron'), eisenO: { pulver: L3('Eisenpulver', '铁粉', 'iron powder'), nagel: L3('Eisennagel', '铁钉', 'iron nail') },
  nitrat: L3('Sauerstoffträger (Nitrat) in der Masse', '药剂中含供氧剂（硝酸盐）', 'Oxygen carrier (nitrate) in the coating'), glas: L3('Glas darüberstülpen', '罩上玻璃杯', 'Put a glass jar over it'),
  m: L3('Natriumazid', '叠氮化钠', 'Sodium azide'), bag: L3('Airbag', '安全气囊', 'Airbag'), bagO: { 60: L3('Fahrer 60 L', '驾驶员 60 L', 'driver 60 L'), 120: L3('Beifahrer 120 L', '副驾驶 120 L', 'passenger 120 L') },
  roS: L3('Anlauf noch {p} % nach {t} min', '{t} min 后还剩 {p}% 的锈斑', 'Tarnish left: {p} % after {t} min'), roSc: L3(' · Der Löffel ist blank.', ' · 勺子亮了。', ' · The spoon is shiny.'),
  roK: L3('Masse 5,000 g → {m} g (+{d} mg Sauerstoff gebunden)', '质量 5.000 g → {m} g（结合了 {d} mg 氧）', 'Mass 5.000 g → {m} g (+{d} mg oxygen bound)'),
  roKi: L3(' · innen: {c}', ' · 内侧：{c}', ' · inside: {c}'), blank: L3('blank', '光亮', 'shiny'), schwarz: L3('schwarz', '黑色', 'black'),
  roW: { brennt: L3('Die Wunderkerze brennt und sprüht Funken.', '烟花棒燃烧并喷出火花。', 'The sparkler burns and throws sparks.'), aus: L3('Sie brennt kurz und geht unter dem Glas bald aus.', '它烧了一会儿，在玻璃杯下很快熄灭。', 'It burns briefly and soon goes out under the jar.'), gluehen: L3('Der Nagel glüht nur, er brennt nicht.', '铁钉只是发红，并不燃烧。', 'The nail only glows; it does not burn.') },
  roA: L3('{m} g Na⁠N₃ = {n} mol → {g} mol N₂ → V ≈ {v} L · Airbag zu {p} % gefüllt', '{m} g Na⁠N₃ = {n} mol → {g} mol N₂ → V ≈ {v} L · 气囊充满 {p}%', '{m} g Na⁠N₃ = {n} mol → {g} mol N₂ → V ≈ {v} L · airbag {p} % full'),
  tS: L3('Anlauf auf dem Silber', '银器上的锈斑', 'Tarnish on the silver'), tK: L3('Gebundener Sauerstoff', '结合的氧', 'Oxygen bound'), tW: L3('Was braucht die Verbrennung?', '燃烧需要什么？', 'What does burning need?'), tA: L3('Gasvolumen aus Natriumazid', '叠氮化钠产生的气体体积', 'Gas volume from sodium azide'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'silber', alu: false, salz: false, T: 20, t: 0, falt: false, offen: false, ts: 0, eisen: 'pulver', nitrat: true, glas: false, m: 50, bag: 60, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T_(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const tg = k => Controls.toggle({ label: () => T_(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.alu = tg('alu'); ctl.salz = tg('salz');
    ctl.T = Controls.segmented({ label: () => T_(STR.T), value: st.T, options: [20, 60, 90].map(o => ({ value: o, label: () => N(o, 0) + ' °C' })), onChange: guard('T', v => { st.T = +v; }) });
    ctl.t = sl('t', 0, 30, 5, v => N(v, 0) + ' min');
    ctl.falt = tg('falt'); ctl.ts = sl('ts', 0, 120, 15, v => N(v, 0) + ' s'); ctl.offen = tg('offen');
    ctl.eisen = Controls.segmented({ label: () => T_(STR.eisen), value: st.eisen, options: ['pulver', 'nagel'].map(o => ({ value: o, label: () => T_(STR.eisenO[o]) })), onChange: guard('eisen', v => { st.eisen = v; }) });
    ctl.nitrat = tg('nitrat'); ctl.glas = tg('glas');
    ctl.m = sl('m', 20, 250, 10, v => N(v, 0) + ' g');
    ctl.bag = Controls.segmented({ label: () => T_(STR.bag), value: st.bag, options: [60, 120].map(o => ({ value: o, label: () => T_(STR.bagO[o]) })), onChange: guard('bag', v => { st.bag = +v; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ silber: ['alu', 'salz', 'T', 't'], kupfer: ['falt', 'ts', 'offen'], wunder: ['eisen', 'nitrat', 'glas'], airbag: ['m', 'bag'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'silber') { const p = tarnish(st.alu, st.salz, st.T, st.t), c = p < 5; see(`s:${b01(st.alu)}:${b01(st.salz)}:${st.T}:${st.t}:${b01(c)}`); ro = T_(STR.roS).replace('{p}', N(Math.round(p), 0)).replace('{t}', N(st.t, 0)) + (c ? T_(STR.roSc) : ''); }
    else if (Mo === 'kupfer') { see(`k:${b01(st.falt)}:${st.ts}:${b01(st.offen)}`); const d = oxMg(st.falt, st.ts); ro = T_(STR.roK).replace('{m}', N(5 + d / 1000, 3)).replace('{d}', f1(d)) + (st.falt && st.offen ? T_(STR.roKi).replace('{c}', T_(STR.blank)) : ''); }
    else if (Mo === 'wunder') { see(`w:${st.eisen}:${b01(st.nitrat)}:${b01(st.glas)}`); ro = T_(STR.roW[sparkler(st.eisen, st.nitrat, st.glas)]); }
    else { see(`a:${st.m}:${st.bag}`); const n = st.m / 65, v = azideV(st.m); ro = T_(STR.roA).replace('{m}', N(st.m, 0)).replace('{n}', N(rd(n, 2), 2)).replace('{g}', N(rd(n * 1.5, 2), 2)).replace('{v}', f1(v)).replace('{p}', N(Math.min(100, Math.round(v / st.bag * 100)), 0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T_(STR[{ silber: 'tS', kupfer: 'tK', wunder: 'tW', airbag: 'tA' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    const x0 = 50, y0 = 145, W = 260, H = 110;
    const axes = () => { line(x0, y0, x0 + W, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y0 - H, 'stroke:var(--muted)'); };
    if (Mo === 'silber') {
      axes(); const X = t => x0 + t / 30 * W, Y = p => y0 - p / 100 * H;
      [0, 10, 20, 30].forEach(t => tx(X(t), y0 + 11, N(t, 0) + ' min', 7)); [0, 50, 100].forEach(p => tx(x0 - 4, Y(p) + 3, N(p, 0) + ' %', 7, 'end'));
      line(x0, Y(5), x0 + W, Y(5), 'stroke:#e0a020;stroke-dasharray:4 3'); tx(x0 + W, Y(5) - 3, '5 %', 7, 'end', '#c08000');
      if (!st.hide) { const pts = []; for (let t = 0; t <= 30; t += 0.5) pts.push(X(t) + ',' + Y(tarnish(st.alu, st.salz, st.T, t))); s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
        s.el('circle', { cx: X(st.t), cy: Y(tarnish(st.alu, st.salz, st.T, st.t)), r: 4, style: 'fill:#d0632c' }); }
      else tx(170, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else if (Mo === 'kupfer') {
      axes(); const X = t => x0 + t / 120 * W, Y = d => y0 - d / 50 * H;
      [0, 30, 60, 90, 120].forEach(t => tx(X(t), y0 + 11, N(t, 0) + ' s', 7)); [0, 25, 50].forEach(d => tx(x0 - 4, Y(d) + 3, N(d, 0) + ' mg', 7, 'end'));
      [[false, 'var(--muted)'], [true, '#2f6fae']].forEach(([f, c]) => { if (f === st.falt || !st.hide) s.el('polyline', { points: `${X(0)},${Y(0)} ${X(120)},${Y(oxMg(f, 120))}`, style: `fill:none;stroke:${c};stroke-width:${f === st.falt ? 2 : 1};opacity:${f === st.falt ? 1 : 0.5}` }); });
      if (!st.hide) s.el('circle', { cx: X(st.ts), cy: Y(oxMg(st.falt, st.ts)), r: 4, style: 'fill:#d0632c' });
    } else if (Mo === 'wunder') {
      const st3 = sparkler(st.eisen, st.nitrat, st.glas), cx = 170, cy = 95, R = 45;
      const corners = [[cx, cy - R], [cx - R * 0.87, cy + R / 2], [cx + R * 0.87, cy + R / 2]];
      const ok = [st.eisen === 'pulver', st.nitrat || !st.glas, st.eisen === 'pulver'], labs = [L3('fein verteilter Brennstoff', '充分分散的燃料', 'finely divided fuel'), L3('Sauerstoff', '氧气', 'oxygen'), L3('Zündtemperatur', '着火点', 'ignition temperature')];
      [[0, 1], [1, 2], [2, 0]].forEach(([i, j]) => line(corners[i][0], corners[i][1], corners[j][0], corners[j][1], 'stroke:var(--muted);stroke-width:2'));
      const col = k => st.hide ? 'var(--text)' : ok[k] ? '#2f6fae' : '#d0632c';
      tx(cx, cy - R - 6, T_(labs[0]), 8, 'middle', col(0), 700); tx(cx - R - 6, cy + R / 2 + 14, T_(labs[1]), 8, 'middle', col(1), 700); tx(cx + R + 6, cy + R / 2 + 14, T_(labs[2]), 8, 'middle', col(2), 700);
      if (!st.hide) tx(cx, cy + 8, st3 === 'brennt' ? '✓' : '✗', 18, 'middle', st3 === 'brennt' ? '#2f6fae' : '#d0632c', 700);
    } else {
      axes(); const X = m => x0 + m / 250 * W, Y = v => y0 - v / 140 * H;
      [0, 50, 100, 150, 200, 250].forEach(m => tx(X(m), y0 + 11, N(m, 0) + ' g', 7)); [0, 60, 120].forEach(v => tx(x0 - 4, Y(v) + 3, N(v, 0) + ' L', 7, 'end'));
      line(x0, Y(st.bag), x0 + W, Y(st.bag), 'stroke:#e0a020;stroke-dasharray:4 3');
      if (!st.hide) { s.el('polyline', { points: `${X(0)},${Y(0)} ${X(250)},${Y(azideV(250))}`, style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
        s.el('circle', { cx: X(st.m), cy: Y(azideV(st.m)), r: 4, style: 'fill:#d0632c' }); tx(X(st.m) + 6, Y(azideV(st.m)) + 12, f1(azideV(st.m)) + ' L', 8, 'start', 'var(--text)', 700); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'alu', 'salz', 'T', 't', 'falt', 'offen', 'ts', 'eisen', 'nitrat', 'glas', 'm', 'bag'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { silber: [V3(0.2, 0.28, 0.42), V3(0, 0.05, 0)], kupfer: [V3(0.2, 0.3, 0.42), V3(0, 0.08, 0)], wunder: [V3(0.25, 0.28, 0.5), V3(0, 0.12, 0)], airbag: [V3(0.4, 0.3, 0.6), V3(0, 0.12, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.silber[0], target: CAM.silber[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const glass = () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.2, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.02, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const mix = (a, b, f) => new THREE.Color(a).lerp(new THREE.Color(b), Math.max(0, Math.min(1, f)));
  let mode0 = '', k0 = '', sparks = null, flame = null;
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.alu, st.salz, st.T, st.t, st.falt, st.offen, st.ts, st.eisen, st.nitrat, st.glas, st.m, st.bag, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false)); sparks = null; flame = null;
    if (Mo === 'silber') {
      add(new THREE.CylinderGeometry(0.12, 0.1, 0.07, 48, 1, true), glass(), 0, 0.035, 0); add(new THREE.CylinderGeometry(0.1, 0.1, 0.003, 48), mat(0xdde2e6), 0, 0.0015, 0);
      add(new THREE.CylinderGeometry(0.115, 0.1, 0.05, 48), mat(st.T >= 60 ? 0x8cc4e8 : 0x9ccbe6, { transparent: true, opacity: 0.35, depthWrite: false }), 0, 0.027, 0);
      if (st.alu) add(new THREE.BoxGeometry(0.16, 0.001, 0.12), mat(0xd8dcdf, { metalness: 0.8, roughness: 0.35 }), 0, 0.004, 0);
      const p = st.hide ? 100 : tarnish(st.alu, st.salz, st.T, st.t), sm = mat(mix(0xe6e8ea, 0x3a3226, p / 100), { metalness: 0.9 - 0.6 * p / 100, roughness: 0.15 + 0.5 * p / 100 });
      add(new THREE.BoxGeometry(0.12, 0.004, 0.016), sm, 0.02, 0.008, 0); const bowl = add(new THREE.SphereGeometry(0.02, 24, 12), sm, -0.055, 0.012, 0); bowl.scale.set(1.3, 0.4, 1);
      if (st.salz) for (let i = 0; i < 12; i++) add(new THREE.BoxGeometry(0.003, 0.003, 0.003), mat(0xffffff), (Math.sin(i * 7) * 0.07), 0.004, Math.cos(i * 5) * 0.06);
      if (st.T >= 60) for (let i = 0; i < 6; i++) add(new THREE.SphereGeometry(0.01, 10, 8), mat(0xffffff, { transparent: true, opacity: 0.15, depthWrite: false }), Math.sin(i * 2) * 0.05, 0.08 + i * 0.012, Math.cos(i * 3) * 0.04);
      label(0, V3(0.1, 0.06, 0), N(st.T, 0) + ' °C'); if (!st.hide) label(1, V3(0.02, 0.03, 0.03), N(Math.round(p), 0) + ' %');
    } else if (Mo === 'kupfer') {
      add(new THREE.CylinderGeometry(0.03, 0.035, 0.06, 32), mat(0x3a3f46), 0, 0.03, 0); const fl = add(new THREE.ConeGeometry(0.014, 0.06, 24), mat(0x4a7cff, { emissive: 0x2244ff, emissiveIntensity: 0.6, transparent: true, opacity: 0.7 }), 0, 0.09, 0);
      flame = st.ts > 0 ? fl : null; if (!flame) fl.visible = false;
      const f = Math.min(1, st.ts / 60), outside = mix(0xc87533, 0x1d1a18, f), inside = st.falt ? 0xc87533 : outside;
      const cu = (c, met) => mat(c, { metalness: met, roughness: 0.4, side: THREE.DoubleSide });
      if (st.falt && !st.offen) { add(new THREE.BoxGeometry(0.06, 0.004, 0.05), cu(outside, 0.5 - 0.4 * f), 0, 0.13, 0); }
      else if (st.falt && st.offen) { [-1, 1].forEach(s => { const g = new THREE.Group(); g.position.set(0, 0.13, 0); g.rotation.z = s * 0.25; dyn.add(g);
          add(new THREE.BoxGeometry(0.06, 0.0015, 0.05), cu(outside, 0.5 - 0.4 * f), s * 0.03, -0.001, 0, g); add(new THREE.BoxGeometry(0.06, 0.0015, 0.05), cu(inside, 0.6), s * 0.03, 0.0008, 0, g); }); }
      else add(new THREE.BoxGeometry(0.12, 0.002, 0.05), cu(outside, 0.5 - 0.4 * f), 0, 0.13, 0);
      add(new THREE.CylinderGeometry(0.0015, 0.0015, 0.12, 6), mat(0x777777), -0.09, 0.13, 0).rotation.z = Math.PI / 2;
      if (st.falt && st.offen) label(0, V3(0, 0.16, 0), T_(STR.blank)); label(1, V3(0.06, 0.08, 0), N(st.ts, 0) + ' s');
    } else if (Mo === 'wunder') {
      const s3 = sparkler(st.eisen, st.nitrat, st.glas);
      add(new THREE.CylinderGeometry(0.04, 0.04, 0.01, 32), mat(0x666b70), 0, 0.005, 0);
      if (st.eisen === 'pulver') { add(new THREE.CylinderGeometry(0.0012, 0.0012, 0.2, 6), mat(0x888888), 0, 0.1, 0); add(new THREE.CylinderGeometry(0.004, 0.004, 0.1, 10), mat(0x4a4a4a, { roughness: 0.95 }), 0, 0.14, 0); }
      else add(new THREE.CylinderGeometry(0.003, 0.003, 0.18, 10), mat(0x9ea3a8, { metalness: 0.7, roughness: 0.4 }), 0, 0.1, 0);
      const tip = V3(0, 0.19, 0);
      if (!st.hide) {
        if (s3 === 'brennt') { add(new THREE.SphereGeometry(0.009, 14, 10), mat(0xffe0a0, { emissive: 0xffb040, emissiveIntensity: 1 }), tip.x, tip.y, tip.z); sparks = new THREE.Group(); sparks.position.copy(tip); dyn.add(sparks); for (let i = 0; i < 60; i++) { const d = V3(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).normalize(), sp = add(new THREE.SphereGeometry(0.003, 6, 4), mat(0xffd070, { emissive: 0xffa020, emissiveIntensity: 1 }), 0, 0, 0, sparks); sp.userData = { d, r: Math.random() }; } }
        else flame = add(new THREE.SphereGeometry(s3 === 'aus' ? 0.004 : 0.006, 12, 8), mat(0xff4010, { emissive: 0xff2000, emissiveIntensity: s3 === 'aus' ? 0.4 : 0.8 }), tip.x, tip.y, tip.z);
      }
      if (st.glas) add(new THREE.CylinderGeometry(0.08, 0.08, 0.28, 40, 1, false), glass(), 0, 0.14, 0);
      label(0, V3(0.05, 0.12, 0), T_(STR.eisenO[st.eisen]));
    } else {
      const v = st.hide ? 0 : azideV(st.m), f = Math.min(1, v / st.bag), Rb = Math.cbrt(st.bag / 120) * 0.11;
      add(new THREE.TorusGeometry(0.09, 0.012, 12, 40), mat(0x2b2b2b), 0, 0.12, -0.02);
      add(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 24), mat(0x444444), 0, 0.12, -0.02).rotation.x = Math.PI / 2;
      if (f > 0) { const bag = add(new THREE.SphereGeometry(Rb, 32, 20), mat(0xf2f2f0, { roughness: 0.8, transparent: true, opacity: 0.85 }), 0, 0.12, Rb * f * 0.8); bag.scale.set(0.3 + 0.7 * f, 0.3 + 0.7 * f, 0.2 + 0.6 * f); }
      label(0, V3(0.13, 0.05, 0), N(st.m, 0) + ' g Na⁠N₃'); if (!st.hide) label(1, V3(0, 0.25, 0.05), f1(v) + ' L / ' + N(st.bag, 0) + ' L');
    }
  }
  bench.onFrame(dt => { if (flame) flame.scale.y = 1.4 + 0.4 * Math.random(); if (sparks) sparks.children.forEach(c => { c.userData.r = (c.userData.r + dt * 1.5) % 1; c.position.copy(c.userData.d).multiplyScalar(0.09 * c.userData.r); }); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.haushalt3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
