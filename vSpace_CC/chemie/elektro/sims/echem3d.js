/* Elektrochemie – Potentiale, Nernst, Akku, Faraday / 电极电势、能斯特、电池、法拉第 / potentials, Nernst, battery, Faraday (ES module).
   mode 'she'    : standard hydrogen electrode (Pt, H₂ 1013 hPa, H⁺ 1 mol/L) against a metal in a 1 mol/L solution of its ions.
                   E⁰ (V): Mg −2.37, Zn −0.76, Fe −0.44, Pb −0.13, Cu +0.34, Ag +0.80. The voltmeter shows |E⁰|; the metal is the
                   negative pole if E⁰ < 0. The redox series on the right fills in as metals are measured.
   mode 'nernst' : concentration cell M | Mⁿ⁺ (c₁) ‖ Mⁿ⁺ (c₂ = 1 mol/L) | M, M = Cu (z 2, E⁰ +0.34) or Ag (z 1, E⁰ +0.80).
                   E = E⁰ + (0.059 V / z) · lg c (25 °C), lg c₁ from −4 to 0 in steps of 1. The dilute side is the negative pole.
   mode 'liion'  : lithium-ion cell, graphite (−) | electrolyte + separator | LiCoO₂ (+). State of charge 0…100 %;
                   typical voltage 3.0 V (empty) … 4.2 V (full), interpolated from 0 % 3.0, 10 % 3.5, 50 % 3.75, 90 % 4.0, 100 % 4.2.
                   Discharge: Li⁺ move through the electrolyte from graphite to LiCoO₂, electrons through the wire (lamp);
                   charge: the other way round (charger). 10 % per second of animation.
   mode 'far'    : electrolysis of CuSO₄ (z 2, M 63.55 g/mol) or AgNO₃ (z 1, M 107.87 g/mol) with inert anode;
                   I 0.2…2.0 A, t 0…60 min. Q = I·t, n(e⁻) = Q/F, m = M·I·t/(z·F), F = 96 485 C/mol.
   apply(cfg) keys: mode, metal, lgc, soc, act ('dis'|'chg'|null), el ('Cu'|'Ag'), I, t, hideE (she: hide the voltage and the
     series), hideM (far: hide the mass), reset, locked (any of 'metal', 'lgc', 'act', 'el', 'I', 't')
   seen: 'E:<M>' · 'c:<M>:<lgc>' · 'soc:0' / 'soc:100' (reached by discharging / charging), 'dis', 'chg' · 'm:<el>:<I>:<t>'. Registers window.Sims.echem3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  metal: L3('Metall-Halbzelle', '金属半电池', 'Metal half-cell'), lgc: L3('c(Mⁿ⁺) links', '左边 c(Mⁿ⁺)', 'c(Mⁿ⁺) left'), el: L3('Elektrolyt', '电解液', 'Electrolyte'),
  I: L3('Stromstärke I', '电流 I', 'Current I'), t: L3('Zeit t', '时间 t', 'Time t'),
  dis: L3('▶ Entladen (Lampe)', '▶ 放电（灯泡）', '▶ Discharge (lamp)'), chg: L3('▶ Laden (Ladegerät)', '▶ 充电（充电器）', '▶ Charge (charger)'), stop: L3('■ Stopp', '■ 停止', '■ Stop'),
  roShe: L3('Pt | H₂ | H⁺ (1 mol/L) ‖ {ion} (1 mol/L) | {m} · U = {u} · Minuspol: {neg} → E⁰({m}/{ion}) = {e}', 'Pt | H₂ | H⁺（1 mol/L）‖ {ion}（1 mol/L）| {m} · U = {u} · 负极：{neg} → E⁰({m}/{ion}) = {e}', 'Pt | H₂ | H⁺ (1 mol/L) ‖ {ion} (1 mol/L) | {m} · U = {u} · negative pole: {neg} → E⁰({m}/{ion}) = {e}'),
  roN: L3('links: c = {c1} mol/L, E = {e1} V · rechts: c = 1 mol/L, E = {e2} V · U = {u} V{pole}', '左：c = {c1} mol/L，E = {e1} V · 右：c = 1 mol/L，E = {e2} V · U = {u} V{pole}', 'left: c = {c1} mol/L, E = {e1} V · right: c = 1 mol/L, E = {e2} V · U = {u} V{pole}'),
  poleL: L3(' · Minuspol: links (verdünnt)', ' · 负极：左边（稀溶液）', ' · negative pole: left (dilute)'),
  roLi: L3('Ladezustand {s} % · Spannung ≈ {u} V · {a}', '充电状态 {s}% · 电压 ≈ {u} V · {a}', 'state of charge {s} % · voltage ≈ {u} V · {a}'),
  idle: L3('kein Strom', '无电流', 'no current'), aDis: L3('Entladen: Li⁺ wandern zum LiCoO₂', '放电：Li⁺ 移向 LiCoO₂', 'discharging: Li⁺ move to LiCoO₂'), aChg: L3('Laden: Li⁺ wandern in den Graphit', '充电：Li⁺ 移入石墨', 'charging: Li⁺ move into the graphite'),
  roF: L3('I = {I} A · t = {t} min · Q = {Q} C · n(e⁻) = {ne} mol · n({el}) = {nm} mol · m = {m} g', 'I = {I} A · t = {t} min · Q = {Q} C · n(e⁻) = {ne} mol · n({el}) = {nm} mol · m = {m} g', 'I = {I} A · t = {t} min · Q = {Q} C · n(e⁻) = {ne} mol · n({el}) = {nm} mol · m = {m} g'),
  series: L3('Redoxreihe (E⁰ in V)', '电极电势序（E⁰ / V）', 'Redox series (E⁰ in V)'), eLine: L3('E in V', 'E / V', 'E in V'),
  soc: L3('Ladezustand', '充电状态', 'State of charge'), U: L3('Spannung', '电压', 'Voltage'),
  graph: L3('Graphit (−)', '石墨（−）', 'graphite (−)'), lco: L3('LiCoO₂ (+)', 'LiCoO₂（+）', 'LiCoO₂ (+)'), sep: L3('Separator', '隔膜', 'separator'),
  lamp: L3('Lampe', '灯泡', 'lamp'), charger: L3('Ladegerät', '充电器', 'charger'),
  anode: L3('Anode (+)', '阳极（+）', 'anode (+)'), cath: L3('Kathode (−): ', '阴极（−）：', 'cathode (−): '), mass: L3('abgeschiedene Masse', '析出的质量', 'mass deposited'),
  hint0: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  hint: L3('Ziehen: drehen · gelb: Elektronen im Draht', '拖动：旋转 · 黄色：导线中的电子', 'Drag: rotate · yellow: electrons in the wire'),
  schem: L3('Messwerte', '测量值', 'Measurements')
};
export const E0 = { Mg: -2.37, Zn: -0.76, Fe: -0.44, Pb: -0.13, Cu: 0.34, Ag: 0.80 };
const ION = { Mg: 'Mg²⁺', Zn: 'Zn²⁺', Fe: 'Fe²⁺', Pb: 'Pb²⁺', Cu: 'Cu²⁺', Ag: 'Ag⁺' };
const ZZ = { Cu: 2, Ag: 1 }, MM = { Cu: 63.55, Ag: 107.87 }, F = 96485;
const COL = { Mg: 0xc9ccd0, Zn: 0x9aa7b4, Fe: 0x6f7378, Pb: 0x5c6470, Cu: 0xc8743a, Ag: 0xd9dde2, Pt: 0xb8bcc2 };
const SOL = { Mg: 0xeaf2f6, Zn: 0xeaf2f6, Fe: 0xcfe6c2, Pb: 0xeaf2f6, Cu: 0x4f9fe0, Ag: 0xeaf2f6, H: 0xeaf2f6 };
export const nernst = (m, lgc) => E0[m] + 0.059 / ZZ[m] * lgc;
const LI = [[0, 3.0], [0.1, 3.5], [0.5, 3.75], [0.9, 4.0], [1, 4.2]];
export const uLi = s => { for (let i = 1; i < LI.length; i++) if (s <= LI[i][0]) { const [a, ua] = LI[i - 1], [b, ub] = LI[i]; return ua + (ub - ua) * (s - a) / (b - a); } return 4.2; };
export const mass = (el, I, tmin) => MM[el] * I * tmin * 60 / (ZZ[el] * F);
const sg = (x, d = 2) => (x > 0 ? '+' : x < 0 ? '−' : '±') + I18N.num(Math.abs(x), d);

function makeFlat(init) {
  const st = Object.assign({ mode: 'she', metal: 'Zn', lgc: -2, soc: 0.5, act: null, el: 'Cu', I: 1, t: 30, hideE: false, hideM: false, seen: [], locked: [] }, init);
  let api = null, svg, readout, ctl = {}, bDis, bChg, row, timer = null;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function loop() {
    if (timer) return;
    let last = performance.now();
    timer = setInterval(() => {
      if (!svg || !svg.isConnected) { clearInterval(timer); timer = null; return; }
      const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (st.mode === 'liion' && st.act) {
        st.soc += (st.act === 'chg' ? 1 : -1) * 0.1 * dt;
        if (st.soc >= 1) { st.soc = 1; st.act = null; see('soc:100'); } else if (st.soc <= 0) { st.soc = 0; st.act = null; see('soc:0'); }
        update();
      }
    }, 50);
  }
  const seg = (k, opts, lab, label, lock) => {
    ctl[k] = Controls.segmented({ label: () => T(label), value: st[k], options: opts.map(v => ({ value: v, label: lab(v) })),
      onChange: v => { if (locked(lock)) { ctl[k].set(st[k]); return; } st[k] = v; update(); } });
  };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    seg('metal', ['Mg', 'Zn', 'Fe', 'Pb', 'Cu', 'Ag'], v => () => v, STR.metal, 'metal');
    seg('el', ['Cu', 'Ag'], v => () => v === 'Cu' ? (st.mode === 'far' ? 'CuSO₄' : 'Cu | Cu²⁺') : (st.mode === 'far' ? 'AgNO₃' : 'Ag | Ag⁺'), STR.el, 'el');
    ctl.lgc = Controls.slider({ label: () => T(STR.lgc), min: -4, max: 0, step: 1, value: st.lgc, format: v => '10' + (v < 0 ? '⁻' + '⁰¹²³⁴⁵⁶⁷⁸⁹'[-v] : '⁰') + ' mol/L', onChange: v => { if (locked('lgc')) return; st.lgc = Math.round(v); update(); } });
    ctl.I = Controls.slider({ label: () => T(STR.I), min: 0.2, max: 2, step: 0.1, value: st.I, format: v => I18N.num(v, 1) + ' A', onChange: v => { if (locked('I')) return; st.I = Math.round(v * 10) / 10; update(); } });
    ctl.t = Controls.slider({ label: () => T(STR.t), min: 0, max: 60, step: 5, value: st.t, format: v => Math.round(v) + ' min', onChange: v => { if (locked('t')) return; st.t = Math.round(v); update(); } });
    bDis = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('act')) return; st.act = st.act === 'dis' ? null : 'dis'; if (st.act) see('dis'); update(); } });
    bChg = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('act')) return; st.act = st.act === 'chg' ? null : 'chg'; if (st.act) see('chg'); update(); } });
    row = el('div', { class: 'lens-ctl' }, bDis, bChg);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.metal.el, ctl.el.el, ctl.lgc.el, ctl.I.el, ctl.t.el, row, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg);
    if (st.mode === 'she') {
      const X = 150, py = e => 100 - e * 36;
      s.txt(150, 12, T(STR.series), 10, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: X, y1: py(1.0), x2: X, y2: py(-2.5), style: 'stroke:var(--muted);stroke-width:1.2' });
      s.el('line', { x1: X - 6, y1: py(0), x2: X + 6, y2: py(0), style: 'stroke:var(--ink);stroke-width:1.6' });
      s.txt(X - 10, py(0) + 4, I18N.num(0, 2) + '   H₂ / H⁺', 10, 'end', 'var(--ink)', 700);
      Object.keys(E0).forEach((m, i) => {
        const known = st.seen.includes('E:' + m) && !(st.hideE && m === st.metal), on = m === st.metal, y = py(E0[m]);
        s.el('line', { x1: X - 5, y1: y, x2: X + 5, y2: y, style: `stroke:${on ? '#2f6fae' : 'var(--muted)'};stroke-width:${on ? 2 : 1.2}` });
        const left = i % 2 === 0;
        s.txt(left ? X - 10 : X + 10, y + 4, left ? `${known ? sg(E0[m]) : '?'}   ${m} / ${ION[m]}` : `${m} / ${ION[m]}   ${known ? sg(E0[m]) : '?'}`, 10, left ? 'end' : 'start', on ? '#2f6fae' : 'var(--ink)', on ? 700 : 500);
      });
    } else if (st.mode === 'nernst') {
      const X0 = 40, Y0 = 160, W = 240, H = 130, z = ZZ[st.el];
      const lo = nernst(st.el, -4) - 0.02, hi = E0[st.el] + 0.02, px = l => X0 + W * (l + 4) / 4, py = e => Y0 - H * (e - lo) / (hi - lo);
      s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - H, style: 'stroke:var(--muted)' });
      s.txt(4, 12, T(STR.eLine), 9.5, 'start', 'var(--muted)', 600); s.txt(X0 + W, Y0 + 24, 'lg c', 9.5, 'end', 'var(--muted)', 600);
      for (let l = -4; l <= 0; l++) s.txt(px(l), Y0 + 12, String(l).replace('-', '−'), 9, 'middle', 'var(--muted)', 600);
      [lo + 0.02, hi - 0.02].forEach(e => s.txt(X0 - 4, py(e) + 3, I18N.num(e, 3), 8.5, 'end', 'var(--muted)', 600));
      s.el('line', { x1: px(-4), y1: py(nernst(st.el, -4)), x2: px(0), y2: py(E0[st.el]), style: 'stroke:#2f6fae;stroke-width:2' });
      s.txt(px(-2), py(nernst(st.el, -2)) - 8, `E = ${I18N.num(E0[st.el], 2)} + ${I18N.num(0.059 / z, 4)} · lg c`, 9.5, 'middle', '#2f6fae', 700);
      const e1 = nernst(st.el, st.lgc), e2 = E0[st.el];
      s.el('circle', { cx: px(0), cy: py(e2), r: 5, style: 'fill:#d0632c' });
      s.el('circle', { cx: px(st.lgc), cy: py(e1), r: 5, style: 'fill:#ffc928;stroke:#6a4a00' });
      if (st.lgc < 0) { s.el('line', { x1: px(0) - 14, y1: py(e1), x2: px(0) - 14, y2: py(e2), style: 'stroke:#d0632c;stroke-width:1.4' }); s.txt(px(0) - 18, (py(e1) + py(e2)) / 2 + 3, 'U', 10, 'end', '#b4521f', 700); }
    } else if (st.mode === 'liion') {
      const X0 = 40, Y0 = 160, W = 240, H = 130, px = s2 => X0 + W * s2, py = u => Y0 - H * (u - 2.9) / 1.4;
      s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - H, style: 'stroke:var(--muted)' });
      s.txt(4, 12, T(STR.U) + ' in V', 9.5, 'start', 'var(--muted)', 600); s.txt(X0 + W, Y0 + 24, T(STR.soc) + ' in %', 9.5, 'end', 'var(--muted)', 600);
      [0, 50, 100].forEach(p => s.txt(px(p / 100), Y0 + 12, String(p), 9, 'middle', 'var(--muted)', 600));
      [3.0, 3.5, 4.0].forEach(u => s.txt(X0 - 4, py(u) + 3, I18N.num(u, 1), 9, 'end', 'var(--muted)', 600));
      const pts = []; for (let i = 0; i <= 50; i++) pts.push(`${px(i / 50)},${py(uLi(i / 50))}`);
      s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      s.el('circle', { cx: px(st.soc), cy: py(uLi(st.soc)), r: 5, style: 'fill:#ffc928;stroke:#6a4a00' });
    } else {
      const m = mass(st.el, st.I, st.t), mmax = mass(st.el, 2, 60), X0 = 40, Y0 = 160, W = 240, H = 130, px = t => X0 + W * t / 60, py = g => Y0 - H * g / mmax;
      s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - H, style: 'stroke:var(--muted)' });
      s.txt(4, 12, T(STR.mass) + ' in g', 9.5, 'start', 'var(--muted)', 600); s.txt(X0 + W, Y0 + 24, 't in min', 9.5, 'end', 'var(--muted)', 600);
      [0, 20, 40, 60].forEach(t => s.txt(px(t), Y0 + 12, String(t), 9, 'middle', 'var(--muted)', 600));
      [0, mmax / 2, mmax].forEach(g => s.txt(X0 - 4, py(g) + 3, I18N.num(g, 1), 9, 'end', 'var(--muted)', 600));
      if (!st.hideM) {
        s.el('line', { x1: px(0), y1: py(0), x2: px(60), y2: py(mass(st.el, st.I, 60)), style: 'stroke:#2f6fae;stroke-width:2' });
        s.el('circle', { cx: px(st.t), cy: py(m), r: 5, style: 'fill:#ffc928;stroke:#6a4a00' });
        s.txt(px(st.t) + 7, py(m) - 6, I18N.num(m, 3) + ' g', 10, 'start', '#b4521f', 700);
      } else s.txt(150, 90, 'm = ?', 14, 'middle', 'var(--muted)', 700);
    }
  }
  function update() {
    const show = (c, on) => { c.style.display = on ? '' : 'none'; };
    show(ctl.metal.el, st.mode === 'she' && !locked('metal'));
    show(ctl.el.el, (st.mode === 'nernst' || st.mode === 'far') && !locked('el'));
    show(ctl.lgc.el, st.mode === 'nernst' && !locked('lgc'));
    show(ctl.I.el, st.mode === 'far' && !locked('I')); show(ctl.t.el, st.mode === 'far' && !locked('t'));
    show(row, st.mode === 'liion' && !locked('act'));
    ctl.metal.set(st.metal); ctl.el.set(st.el); ctl.lgc.set(st.lgc); ctl.I.set(st.I); ctl.t.set(st.t); ctl.el.relabel();
    bDis.textContent = T(st.act === 'dis' ? STR.stop : STR.dis); bChg.textContent = T(st.act === 'chg' ? STR.stop : STR.chg);
    bDis.disabled = st.soc <= 0 && st.act !== 'dis'; bChg.disabled = st.soc >= 1 && st.act !== 'chg';
    let ro = '';
    if (st.mode === 'she') {
      if (!st.hideE) see('E:' + st.metal);
      const e = E0[st.metal];
      ro = T(STR.roShe).replaceAll('{m}', st.metal).replaceAll('{ion}', ION[st.metal]).replace('{u}', st.hideE ? '?' : I18N.num(Math.abs(e), 2) + ' V')
        .replace('{neg}', st.hideE ? '?' : e < 0 ? st.metal : 'Pt (H₂)').replace('{e}', st.hideE ? '?' : sg(e) + ' V');
    } else if (st.mode === 'nernst') {
      see(`c:${st.el}:${st.lgc}`);
      const e1 = nernst(st.el, st.lgc), e2 = E0[st.el];
      ro = T(STR.roN).replace('{c1}', st.lgc === 0 ? '1' : '10' + '⁻' + '⁰¹²³⁴⁵⁶⁷⁸⁹'[-st.lgc]).replace('{e1}', I18N.num(e1, 3)).replace('{e2}', I18N.num(e2, 3)).replace('{u}', I18N.num(e2 - e1, 3)).replace('{pole}', st.lgc < 0 ? T(STR.poleL) : '');
    } else if (st.mode === 'liion') {
      ro = T(STR.roLi).replace('{s}', Math.round(st.soc * 100)).replace('{u}', I18N.num(uLi(st.soc), 2)).replace('{a}', T(st.act === 'dis' ? STR.aDis : st.act === 'chg' ? STR.aChg : STR.idle));
    } else {
      see(`m:${st.el}:${st.I}:${st.t}`);
      const Q = st.I * st.t * 60, ne = Q / F, m = mass(st.el, st.I, st.t);
      ro = T(STR.roF).replace('{I}', I18N.num(st.I, 1)).replace('{t}', st.t).replace('{Q}', Math.round(Q)).replace('{ne}', I18N.num(ne, 4)).replace('{el}', st.el).replace('{nm}', I18N.num(ne / ZZ[st.el], 4)).replace('{m}', st.hideM ? '?' : I18N.num(m, 3));
    }
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; loop(); },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'metal', 'lgc', 'soc', 'act', 'el', 'I', 't'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hideE = !!cfg.hideE; st.hideM = !!cfg.hideM;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update(); loop();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.2, 2.6), target: V(0, 0.5, 0), fov: 34, minDistance: 1.2, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const glassM = new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false });
  const ball = new THREE.SphereGeometry(1, 14, 10);
  const eM = new THREE.MeshStandardMaterial({ color: 0xffd21a, emissive: 0xffb000, emissiveIntensity: 0.6 });
  const wireM = new THREE.MeshStandardMaterial({ color: 0xb8302a, roughness: 0.5 });
  const TOP = 0.95, LIQ = 0.4;
  const groups = { two: new THREE.Group(), li: new THREE.Group(), far: new THREE.Group() };
  Object.values(groups).forEach(g => scene.add(g));
  // ---- two half-cells (she, nernst)
  const BX = [-0.42, 0.42];
  const half = BX.map((bx, k) => {
    const g = groups.two;
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.56, 36, 1, true), glassM); b.position.set(bx, 0.29, 0); g.add(b);
    const bot = new THREE.Mesh(new THREE.CircleGeometry(0.25, 36), glassM); bot.rotation.x = -Math.PI / 2; bot.position.set(bx, 0.011, 0); g.add(bot);
    const lm = new THREE.MeshStandardMaterial({ color: 0xeaf2f6, transparent: true, opacity: 0.4, roughness: 0.15, depthWrite: false });
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, LIQ, 36), lm); liq.position.set(bx, 0.012 + LIQ / 2, 0); g.add(liq);
    const pm = new THREE.MeshStandardMaterial({ color: COL.Zn, metalness: 0.75, roughness: 0.35 });
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.62, 0.016), pm); plate.position.set(bx + (k ? -0.06 : 0.06), 0.41, 0); g.add(plate);
    const lab = bench.label(V(bx, 0.82, 0), { offset: V(0, 0, 0) });
    return { lm, pm, plate, lab, liq };
  });
  // hydrogen electrode extras (left): glass bell around the Pt plate, gas inlet, bubbles
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.62, 24, 1, true), glassM); bell.position.set(BX[0] + 0.06, 0.45, 0); groups.two.add(bell);
  const inlet = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 10), glassM); inlet.position.set(BX[0] + 0.15, 0.85, 0); inlet.rotation.z = 0.5; groups.two.add(inlet);
  const bubM = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 });
  const bubbles = [...Array(14)].map((_, i) => { const m = new THREE.Mesh(ball, bubM); m.scale.setScalar(0.012); groups.two.add(m); return { m, ph: i / 14, x: (Math.random() - 0.5) * 0.06 }; });
  [-1, 1].forEach(s => { const c = new THREE.CatmullRomCurve3([V(BX[s > 0 ? 1 : 0] + (s > 0 ? -0.06 : 0.06), 0.72, 0), V(BX[s > 0 ? 1 : 0] + (s > 0 ? -0.06 : 0.06), TOP, 0), V(0.16 * s, TOP, 0)], false, 'catmullrom', 0.05); groups.two.add(new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.008, 8), wireM)); });
  const meter = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.08), new THREE.MeshStandardMaterial({ color: 0x2b3440, roughness: 0.6 })); meter.position.set(0, TOP, 0); groups.two.add(meter);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.1), new THREE.MeshStandardMaterial({ color: 0xbfd8b8, emissive: 0x405a3a, emissiveIntensity: 0.4 })); scr.position.set(0, TOP + 0.02, 0.041); groups.two.add(scr);
  const labV = bench.label(V(0, TOP + 0.02, 0.05), { offset: V(0, 0, 0) });
  const bpath = new THREE.CatmullRomCurve3([V(-0.36, 0.2, -0.1), V(-0.36, 0.6, -0.1), V(-0.26, 0.7, -0.1), V(0.26, 0.7, -0.1), V(0.36, 0.6, -0.1), V(0.36, 0.2, -0.1)], false, 'catmullrom', 0.3);
  groups.two.add(new THREE.Mesh(new THREE.TubeGeometry(bpath, 60, 0.035, 14), new THREE.MeshStandardMaterial({ color: 0xf2f2ee, transparent: true, opacity: 0.55, roughness: 0.3, depthWrite: false })));
  const pathTwo = new THREE.CatmullRomCurve3([V(BX[0] + 0.06, 0.6, 0.02), V(BX[0] + 0.06, TOP, 0.02), V(-0.16, TOP, 0.02), V(0, TOP + 0.13, 0.06), V(0.16, TOP, 0.02), V(BX[1] - 0.06, TOP, 0.02), V(BX[1] - 0.06, 0.6, 0.02)], false, 'catmullrom', 0.02);
  // ---- lithium-ion cell
  const LG = groups.li, cellW = 1.3, cellH = 0.5, cellD = 0.4, cy = 0.33;
  const shell = new THREE.Mesh(new THREE.BoxGeometry(cellW, cellH, cellD), glassM); shell.position.set(0, cy, 0); LG.add(shell);
  const elyte = new THREE.Mesh(new THREE.BoxGeometry(cellW - 0.02, cellH - 0.02, cellD - 0.02), new THREE.MeshStandardMaterial({ color: 0xfff6d8, transparent: true, opacity: 0.18, depthWrite: false })); elyte.position.copy(shell.position); LG.add(elyte);
  const sepM = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false });
  const sepP = new THREE.Mesh(new THREE.PlaneGeometry(cellD - 0.04, cellH - 0.04), sepM); sepP.rotation.y = Math.PI / 2; sepP.position.set(0, cy, 0); LG.add(sepP);
  const grM = new THREE.MeshStandardMaterial({ color: 0x2e3238, roughness: 0.6 }), coM = new THREE.MeshStandardMaterial({ color: 0x3b5fa8, roughness: 0.5 }), oM = new THREE.MeshStandardMaterial({ color: 0xc9473a, roughness: 0.5 });
  const LAY = 5, layY = i => cy - 0.18 + i * 0.09;
  for (let i = 0; i < LAY; i++) {
    const g1 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, cellD - 0.06), grM); g1.position.set(-0.36, layY(i), 0); LG.add(g1);
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, cellD - 0.06), coM); c1.position.set(0.36, layY(i) - 0.012, 0); LG.add(c1);
    const o1 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.006, cellD - 0.06), oM); o1.position.set(0.36, layY(i) + 0.012, 0); LG.add(o1);
  }
  [-0.62, 0.62].forEach(x => { const cc = new THREE.Mesh(new THREE.BoxGeometry(0.02, cellH - 0.04, cellD - 0.04), new THREE.MeshStandardMaterial({ color: x < 0 ? 0xc8743a : 0xc0c4c8, metalness: 0.7, roughness: 0.35 })); cc.position.set(x, cy, 0); LG.add(cc); });
  const liM = new THREE.MeshStandardMaterial({ color: 0xa25ee0, emissive: 0x3a1060, emissiveIntensity: 0.3 });
  const NLI = 24, r0 = rng(5), slots = [...Array(NLI)].map((_, i) => ({ lay: i % (LAY - 1), u: (r0() - 0.5) * 0.36, w: (r0() - 0.5) * (cellD - 0.12), ph: r0() }));
  const lis = slots.map(() => { const m = new THREE.Mesh(ball, liM); m.scale.setScalar(0.017); LG.add(m); return m; });
  const liTop = 0.62 + 0.25;
  [-1, 1].forEach(s => { const c = new THREE.CatmullRomCurve3([V(0.62 * s, cy + cellH / 2, 0), V(0.62 * s, liTop, 0), V(0.14 * s, liTop, 0)], false, 'catmullrom', 0.05); LG.add(new THREE.Mesh(new THREE.TubeGeometry(c, 30, 0.008, 8), wireM)); });
  const lampG = new THREE.Mesh(new THREE.SphereGeometry(0.07, 20, 14), new THREE.MeshStandardMaterial({ color: 0xfff3c0, emissive: 0xffc030, emissiveIntensity: 0, transparent: true, opacity: 0.85 })); lampG.position.set(0, liTop + 0.02, 0); LG.add(lampG);
  const chgBox = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.1), new THREE.MeshStandardMaterial({ color: 0x3a4450, roughness: 0.6 })); chgBox.position.set(0, liTop, 0); LG.add(chgBox);
  const labG = bench.label(V(-0.36, cy - cellH / 2 - 0.02, cellD / 2), { offset: V(0, -0.03, 0) }), labC = bench.label(V(0.36, cy - cellH / 2 - 0.02, cellD / 2), { offset: V(0, -0.03, 0) });
  const labL = bench.label(V(0, liTop + 0.1, 0), { offset: V(0, 0.02, 0) });
  const pathLi = new THREE.CatmullRomCurve3([V(-0.62, cy + 0.2, 0.03), V(-0.62, liTop, 0.03), V(-0.14, liTop, 0.03), V(0, liTop + 0.1, 0.05), V(0.14, liTop, 0.03), V(0.62, liTop, 0.03), V(0.62, cy + 0.2, 0.03)], false, 'catmullrom', 0.02);
  // ---- Faraday electrolysis
  const FG = groups.far;
  const fb = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.56, 40, 1, true), glassM); fb.position.set(0, 0.29, 0); FG.add(fb);
  const fbot = new THREE.Mesh(new THREE.CircleGeometry(0.4, 40), glassM); fbot.rotation.x = -Math.PI / 2; fbot.position.set(0, 0.011, 0); FG.add(fbot);
  const flm = new THREE.MeshStandardMaterial({ color: SOL.Cu, transparent: true, opacity: 0.45, roughness: 0.15, depthWrite: false });
  const fliq = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, LIQ, 40), flm); fliq.position.set(0, 0.012 + LIQ / 2, 0); FG.add(fliq);
  const anode = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.62, 0.016), new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.7 })); anode.position.set(0.22, 0.41, 0); FG.add(anode);
  const cathM = new THREE.MeshStandardMaterial({ color: 0xb8bcc2, metalness: 0.7, roughness: 0.3 });
  const cath = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.62, 0.016), cathM); cath.position.set(-0.22, 0.41, 0); FG.add(cath);
  const depM = new THREE.MeshStandardMaterial({ color: COL.Cu, metalness: 0.5, roughness: 0.55 });
  const dep = new THREE.Mesh(new THREE.BoxGeometry(0.124, LIQ - 0.04, 0.02), depM); dep.position.set(-0.22, 0.012 + (LIQ - 0.04) / 2 + 0.02, 0); FG.add(dep);
  [-1, 1].forEach(s => { const c = new THREE.CatmullRomCurve3([V(0.22 * s, 0.72, 0), V(0.22 * s, TOP, 0), V(0.16 * s, TOP, 0)], false, 'catmullrom', 0.05); FG.add(new THREE.Mesh(new THREE.TubeGeometry(c, 30, 0.008, 8), wireM)); });
  const src = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.1), new THREE.MeshStandardMaterial({ color: 0x2b3440, roughness: 0.6 })); src.position.set(0, TOP, 0); FG.add(src);
  const labA = bench.label(V(0, TOP + 0.02, 0.06), { offset: V(0, 0, 0) }), labK = bench.label(V(-0.22, 0.78, 0), { offset: V(0, 0, 0) }), labAn = bench.label(V(0.22, 0.78, 0), { offset: V(0, 0, 0) });
  const pathFar = new THREE.CatmullRomCurve3([V(0.22, 0.6, 0.02), V(0.22, TOP, 0.02), V(0.16, TOP, 0.02), V(0, TOP + 0.12, 0.06), V(-0.16, TOP, 0.02), V(-0.22, TOP, 0.02), V(-0.22, 0.6, 0.02)], false, 'catmullrom', 0.02);
  // electrons (shared)
  const NE = 16, elecs = [...Array(NE)].map(() => { const m = new THREE.Mesh(ball, eM); m.scale.setScalar(0.016); scene.add(m); return m; });
  let t = 0, last = performance.now(), liPos = slots.map(() => 0);
  bench.onFrame(() => {
    const st = flat.state, now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now; t += dt;
    const two = st.mode === 'she' || st.mode === 'nernst';
    groups.two.visible = two; groups.li.visible = st.mode === 'liion'; groups.far.visible = st.mode === 'far';
    labV.show(two); half.forEach(h => h.lab.show(two)); [labG, labC, labL].forEach(l => l.show(st.mode === 'liion')); [labA, labK, labAn].forEach(l => l.show(st.mode === 'far'));
    let path = null, dir = 1, speed = 0;
    if (two) {
      let left, right, uv, leftNeg;
      if (st.mode === 'she') {
        const e = E0[st.metal];
        half[0].pm.color.setHex(COL.Pt); half[0].lm.color.setHex(SOL.H); half[0].lm.opacity = 0.3;
        half[1].pm.color.setHex(COL[st.metal]); half[1].lm.color.setHex(SOL[st.metal]); half[1].lm.opacity = st.metal === 'Cu' ? 0.55 : 0.35;
        left = 'Pt | H₂ | H⁺'; right = st.metal + ' | ' + ION[st.metal]; uv = st.hideE ? '? V' : I18N.num(Math.abs(e), 2) + ' V'; leftNeg = e > 0;
        bell.visible = inlet.visible = true; bubbles.forEach(b => { b.m.visible = true; const f = (b.ph + t * 0.35) % 1; b.m.position.set(BX[0] + 0.06 + b.x, 0.12 + f * 0.3, 0.012); });
        if (!st.hideE) { left += leftNeg ? ' (−)' : ' (+)'; right += leftNeg ? ' (+)' : ' (−)'; }
      } else {
        const e1 = nernst(st.el, st.lgc), e2 = E0[st.el], m = st.el;
        half.forEach(h => { h.pm.color.setHex(COL[m]); h.lm.color.setHex(SOL[m]); });
        half[0].lm.opacity = m === 'Cu' ? 0.12 + 0.43 * (st.lgc + 4) / 4 : 0.3; half[1].lm.opacity = m === 'Cu' ? 0.55 : 0.3;
        left = `${ION[m]}: ${st.lgc === 0 ? '1' : '10' + '⁻' + '⁰¹²³⁴⁵⁶⁷⁸⁹'[-st.lgc]} mol/L` + (st.lgc < 0 ? ' (−)' : ''); right = `${ION[m]}: 1 mol/L` + (st.lgc < 0 ? ' (+)' : '');
        uv = I18N.num(e2 - e1, 3) + ' V'; leftNeg = true;
        bell.visible = inlet.visible = false; bubbles.forEach(b => { b.m.visible = false; });
      }
      half[0].lab.text = left; half[1].lab.text = right; labV.text = uv;
      path = null;   // voltmeter: no current
    } else if (st.mode === 'liion') {
      labG.text = T(STR.graph); labC.text = T(STR.lco);
      lampG.visible = st.act !== 'chg'; chgBox.visible = st.act === 'chg';
      lampG.material.emissiveIntensity = st.act === 'dis' ? 1.2 : 0;
      labL.text = T(st.act === 'chg' ? STR.charger : STR.lamp);
      // each Li⁺ belongs to the graphite while its rank < soc·N, otherwise to LiCoO₂; moving ones travel through the electrolyte
      const nG = st.soc * NLI;
      slots.forEach((sl, i) => {
        const target = i < nG ? 0 : 1; liPos[i] += Math.sign(target - liPos[i]) * Math.min(Math.abs(target - liPos[i]), dt * 1.5);
        const f = liPos[i];
        lis[i].position.set((1 - f) * (-0.36 + sl.u) + f * (0.36 + sl.u), layY(sl.lay) + 0.045, sl.w);
      });
      if (st.act) { path = pathLi; dir = st.act === 'dis' ? 1 : -1; speed = 0.25; }
    } else {
      const m = mass(st.el, st.I, st.t), mmax = mass('Ag', 2, 60);
      flm.color.setHex(st.el === 'Cu' ? SOL.Cu : SOL.Ag); flm.opacity = st.el === 'Cu' ? 0.45 : 0.3;
      depM.color.setHex(COL[st.el]); dep.visible = m > 0.001; dep.scale.set(1, 1, 1 + 6 * m / mmax * 2.5);
      labA.text = I18N.num(st.I, 1) + ' A'; labK.text = T(STR.cath) + st.el; labAn.text = T(STR.anode);
      if (st.I > 0) { path = pathFar; dir = 1; speed = 0.1 * st.I; }
    }
    elecs.forEach((e, i) => {
      e.visible = !!path; if (!path) return;
      let f = ((i / NE + t * speed) % 1 + 1) % 1; if (dir < 0) f = 1 - f;
      e.position.copy(path.getPointAt(f));
    });
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.echem3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, st => st.mode === 'she' ? STR.hint0 : STR.hint);
