/* Organik – Biomoleküle / 生物分子 / biomolecules (ES module). Schematic 3D models with real proportions where stated.
   mode 'enz'  : enzyme (cluster of spheres with a wedge-shaped active site) and substrate particles. sub 'fit' (wedge) or 'wrong'
                 (cube, does not bind). Michaelis–Menten: v = Vmax·[S]/(Km + [S]), Vmax = 100 %, Km = 2 mmol/L; a competitive
                 inhibitor (inh) raises the apparent Km to 6 mmol/L, Vmax unchanged. [S] 0…40 mmol/L.
   mode 'dna'  : B-DNA, 10 base pairs per turn (36°), rise 0.34 nm, diameter 2 nm; sequence 5'-ATGCGTACGA-3' (strand 1).
                 twist 0…1 (0 = flat ladder), hb shows hydrogen bonds (A–T 2, G–C 3), pair highlights all A–T or all G–C pairs.
   mode 'prot' : α-helix (3.6 residues per turn, rise 0.15 nm, C=O(i)···H–N(i+4)) or antiparallel β-sheet (3 strands, H-bonds between
                 neighbouring strands). hb shows the hydrogen bonds.
   mode 'gly'  : amylose (α-1,4, helix with 6 glucose units per turn) or cellulose (β-1,4, straight chain, every unit turned by 180°).
                 iod adds iodine: in the amylose helix the iodine molecules sit in the channel (blue colour); cellulose has no channel.
                 chains shows two neighbouring cellulose chains with hydrogen bonds between them.
   apply(cfg) keys: mode, sub, S, inh, twist, hb, pair ('none'|'AT'|'GC'), str ('alpha'|'beta'), poly ('amy'|'cel'), iod, chains, reset,
     locked (any of 'sub', 'S', 'inh', 'twist', 'hb', 'pair', 'str', 'poly', 'iod', 'chains')
   seen: enz 'sub:<s>', 'sat' (v ≥ 90 %), 'inh:40' (inhibitor at [S] = 40) · dna 'hb', 'pair:<p>', 'flat' · prot 'str:<s>', 'hb:<s>'
         · gly 'poly:<p>', 'iod:<p>', 'chains'. Registers window.Sims.bio3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  sub: L3('Substrat', '底物', 'Substrate'), fit: L3('passend', '匹配的', 'fitting'), wrong: L3('anders geformt', '形状不同的', 'different shape'),
  S: L3('Substratkonzentration', '底物浓度', 'Substrate concentration'), inh: L3('Hemmstoff (kompetitiv)', '抑制剂（竞争性）', 'Inhibitor (competitive)'),
  twist: L3('Verdrillung', '螺旋扭转', 'Twist'), hb: L3('Wasserstoffbrücken zeigen', '显示氢键', 'Show hydrogen bonds'),
  pair: L3('Basenpaare hervorheben', '突出显示碱基对', 'Highlight base pairs'), none: L3('keine', '无', 'none'),
  str: L3('Struktur', '结构', 'Structure'), alpha: L3('α-Helix', 'α 螺旋', 'α-helix'), beta: L3('β-Faltblatt', 'β 折叠', 'β-sheet'),
  poly: L3('Polysaccharid', '多糖', 'Polysaccharide'), amy: L3('Amylose (Stärke)', '直链淀粉', 'amylose (starch)'), cel: L3('Cellulose', '纤维素', 'cellulose'),
  iod: L3('Iod-Lösung zugeben', '加入碘液', 'Add iodine solution'), chains: L3('Nachbarketten zeigen', '显示相邻链', 'Show neighbouring chains'),
  roEnz: L3('[S] = {S} mmol/L · v = {v} % von v_max{k}{w}', '[S] = {S} mmol/L · v = v_max 的 {v}%{k}{w}', '[S] = {S} mmol/L · v = {v} % of v_max{k}{w}'),
  kmT: L3(' · K_M = {k} mmol/L', ' · K_M = {k} mmol/L', ' · K_M = {k} mmol/L'), noBind: L3(' · Substrat passt nicht ins aktive Zentrum: v = 0', ' · 底物不能进入活性中心：v = 0', ' · substrate does not fit the active site: v = 0'),
  roDna: L3('Strang 1: 5\'-{s}-3\' · Strang 2: 3\'-{c}-5\' · {n} Basenpaare · {h}', '链 1：5\'-{s}-3\' · 链 2：3\'-{c}-5\' · {n} 个碱基对 · {h}', 'strand 1: 5\'-{s}-3\' · strand 2: 3\'-{c}-5\' · {n} base pairs · {h}'),
  hbN: L3('{a} Wasserstoffbrücken (A–T: 2, G–C: 3)', '{a} 个氢键（A–T：2，G–C：3）', '{a} hydrogen bonds (A–T: 2, G–C: 3)'),
  roA: L3('α-Helix: 3,6 Aminosäuren pro Windung · Ganghöhe 0,54 nm · H-Brücke C=O (i) ··· H–N (i+4)', 'α 螺旋：每圈 3.6 个氨基酸 · 螺距 0.54 nm · 氢键 C=O (i) ··· H–N (i+4)', 'α-helix: 3.6 amino acids per turn · pitch 0.54 nm · H-bond C=O (i) ··· H–N (i+4)'),
  roB: L3('β-Faltblatt: 3 antiparallele Stränge · H-Brücken zwischen benachbarten Strängen · Seitenketten abwechselnd oben und unten', 'β 折叠：3 条反平行的链 · 相邻链之间形成氢键 · 侧链交替朝上和朝下', 'β-sheet: 3 antiparallel strands · H-bonds between neighbouring strands · side chains alternately up and down'),
  roAmy: L3('Amylose: α-1,4-glykosidisch verknüpft · Schraube mit 6 Glucose-Einheiten pro Windung{i}', '直链淀粉：α-1,4-糖苷键连接 · 每圈 6 个葡萄糖单元的螺旋{i}', 'amylose: α-1,4-glycosidic links · helix with 6 glucose units per turn{i}'),
  roCel: L3('Cellulose: β-1,4-glykosidisch verknüpft · gestreckte Kette, jede Einheit um 180° gedreht{i}', '纤维素：β-1,4-糖苷键连接 · 伸展的链，每个单元旋转 180°{i}', 'cellulose: β-1,4-glycosidic links · straight chain, every unit turned by 180°{i}'),
  iBlue: L3(' · mit Iod: tiefblau', ' · 加碘：深蓝色', ' · with iodine: deep blue'), iNo: L3(' · mit Iod: keine Blaufärbung', ' · 加碘：不变蓝', ' · with iodine: no blue colour'),
  axS: L3('[S] in mmol/L', '[S] / (mmol/L)', '[S] in mmol/L'), axV: L3('v in % von v_max', 'v / v_max (%)', 'v in % of v_max'),
  hint: L3('Ziehen: drehen', '拖动：旋转', 'Drag: rotate'),
  schem: L3('Übersicht', '概览', 'Overview')
};
export const VMAX = 100, KM = 2, KMI = 6;
export const rate = (S, inh) => VMAX * S / ((inh ? KMI : KM) + S);
export const SEQ = 'ATGCGTACGA';
const COMP = { A: 'T', T: 'A', G: 'C', C: 'G' };
const BASEC = { A: 0x3fae4a, T: 0xd8392c, G: 0xf2b21b, C: 0x3a6fd6 };

function makeFlat(init) {
  const st = Object.assign({ mode: 'enz', sub: 'fit', S: 4, inh: false, twist: 1, hb: false, pair: 'none', str: 'alpha', poly: 'amy', iod: false, chains: false, seen: [], locked: [] }, init);
  let api = null, svg, readout, ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const seg = (k, opts, lab, label) => {
    ctl[k] = Controls.segmented({ label: () => T(label), value: st[k], options: opts.map(v => ({ value: v, label: lab(v) })),
      onChange: v => { if (locked(k)) { ctl[k].set(st[k]); return; } st[k] = v; if (k === 'poly') st.iod = false; update(); } });
  };
  const tog = (k, label) => { ctl[k] = Controls.toggle({ label: () => T(label), value: st[k], onChange: v => { if (locked(k)) { ctl[k].set(st[k]); return; } st[k] = v; update(); } }); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    seg('sub', ['fit', 'wrong'], v => () => T(STR[v]), STR.sub);
    ctl.S = Controls.slider({ label: () => T(STR.S), min: 0, max: 40, step: 1, value: st.S, format: v => Math.round(v) + ' mmol/L', onChange: v => { if (locked('S')) return; st.S = Math.round(v); update(); } });
    tog('inh', STR.inh);
    ctl.twist = Controls.slider({ label: () => T(STR.twist), min: 0, max: 1, step: 0.05, value: st.twist, format: v => Math.round(v * 100) + ' %', onChange: v => { if (locked('twist')) return; st.twist = Math.round(v * 20) / 20; update(); } });
    tog('hb', STR.hb);
    seg('pair', ['none', 'AT', 'GC'], v => () => v === 'none' ? T(STR.none) : v === 'AT' ? 'A–T' : 'G–C', STR.pair);
    seg('str', ['alpha', 'beta'], v => () => T(STR[v]), STR.str);
    seg('poly', ['amy', 'cel'], v => () => T(STR[v]), STR.poly);
    tog('iod', STR.iod); tog('chains', STR.chains);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...['sub', 'S', 'inh', 'twist', 'hb', 'pair', 'str', 'poly', 'iod', 'chains'].map(k => ctl[k].el), readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg);
    if (st.mode === 'enz') {
      const X0 = 40, Y0 = 160, W = 245, H = 135, px = S => X0 + W * S / 40, py = v => Y0 - H * v / 100;
      s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - H, style: 'stroke:var(--muted)' });
      s.txt(4, 12, T(STR.axV), 9.5, 'start', 'var(--muted)', 600); s.txt(X0 + W, Y0 + 24, T(STR.axS), 9.5, 'end', 'var(--muted)', 600);
      [0, 10, 20, 30, 40].forEach(S => s.txt(px(S), Y0 + 12, String(S), 9, 'middle', 'var(--muted)', 600));
      [50, 100].forEach(v => { s.txt(X0 - 4, py(v) + 3, String(v), 9, 'end', 'var(--muted)', 600); s.el('line', { x1: X0, y1: py(v), x2: X0 + W, y2: py(v), style: 'stroke:var(--muted);stroke-dasharray:3 3;stroke-opacity:0.5' }); });
      const curve = inh => { const p = []; for (let i = 0; i <= 80; i++) { const S = 40 * i / 80; p.push(`${px(S)},${py(rate(S, inh))}`); } return p.join(' '); };
      s.el('polyline', { points: curve(false), style: `fill:none;stroke:#2f6fae;stroke-width:${st.inh ? 1.2 : 2};stroke-opacity:${st.inh ? 0.5 : 1}` });
      if (st.inh) s.el('polyline', { points: curve(true), style: 'fill:none;stroke:#c0392b;stroke-width:2' });
      const km = st.inh ? KMI : KM;
      s.el('line', { x1: px(km), y1: py(50), x2: px(km), y2: Y0, style: 'stroke:#d0632c;stroke-dasharray:2 2' }); s.txt(px(km) + 3, Y0 - 4, 'K_M', 9.5, 'start', '#b4521f', 700);
      const v = st.sub === 'fit' ? rate(st.S, st.inh) : 0;
      s.el('circle', { cx: px(st.S), cy: py(v), r: 5, style: 'fill:#ffc928;stroke:#6a4a00' });
    } else if (st.mode === 'dna') {
      const n = SEQ.length, x = i => 22 + i * 26;
      s.txt(6, 40, "5'", 10, 'start', 'var(--muted)', 700); s.txt(6, 120, "3'", 10, 'start', 'var(--muted)', 700);
      s.txt(294, 40, "3'", 10, 'end', 'var(--muted)', 700); s.txt(294, 120, "5'", 10, 'end', 'var(--muted)', 700);
      [...SEQ].forEach((b, i) => {
        const c = COMP[b], hl = st.pair !== 'none' && (st.pair === 'AT' ? 'AT'.includes(b) : 'GC'.includes(b));
        const col = k => '#' + new THREE.Color(BASEC[k]).getHexString();
        s.el('rect', { x: x(i) - 10, y: 28, width: 20, height: 18, rx: 3, style: `fill:${col(b)};fill-opacity:${hl ? 0.9 : 0.35}` });
        s.el('rect', { x: x(i) - 10, y: 108, width: 20, height: 18, rx: 3, style: `fill:${col(c)};fill-opacity:${hl ? 0.9 : 0.35}` });
        s.txt(x(i), 41, b, 11, 'middle', 'var(--ink)', 700); s.txt(x(i), 121, c, 11, 'middle', 'var(--ink)', 700);
        const nh = 'GC'.includes(b) ? 3 : 2;
        if (st.hb) for (let k = 0; k < nh; k++) { const xx = x(i) + (k - (nh - 1) / 2) * 5; s.el('line', { x1: xx, y1: 50, x2: xx, y2: 104, style: 'stroke:#7a8a99;stroke-dasharray:2 3;stroke-width:1.4' }); }
        else s.el('line', { x1: x(i), y1: 50, x2: x(i), y2: 104, style: 'stroke:var(--muted);stroke-opacity:0.4' });
      });
      s.txt(150, 150, st.hb ? 'A=T   G≡C' : '', 12, 'middle', '#7a8a99', 700);
      s.txt(150, 172, I18N.lang === 'zh' ? '' : '', 9, 'middle', 'var(--muted)', 600);
    } else if (st.mode === 'prot') {
      if (st.str === 'alpha') {
        // residue list with i → i+4 arcs
        const x = i => 18 + i * 22;
        for (let i = 0; i < 12; i++) { s.el('circle', { cx: x(i), cy: 120, r: 8, style: 'fill:#5a8fd0;fill-opacity:0.6' }); s.txt(x(i), 124, String(i + 1), 9, 'middle', 'var(--ink)', 700); }
        if (st.hb) for (let i = 0; i + 4 < 12; i++) s.el('path', { d: `M${x(i)},110 Q${(x(i) + x(i + 4)) / 2},${60 - (i % 2) * 14} ${x(i + 4)},110`, style: 'fill:none;stroke:#e0a020;stroke-dasharray:3 2;stroke-width:1.4' });
        s.txt(150, 152, 'C=O (i) ··· H–N (i+4)', 11, 'middle', st.hb ? '#b07a10' : 'var(--muted)', 700);
      } else {
        const y = k => 50 + k * 40;
        for (let k = 0; k < 3; k++) {
          s.el('line', { x1: 30, y1: y(k), x2: 270, y2: y(k), style: 'stroke:#5a8fd0;stroke-width:3' });
          const dir = k % 2 === 0; s.el('path', { d: dir ? `M270,${y(k)} l-8,-5 v10 Z` : `M30,${y(k)} l8,-5 v10 Z`, style: 'fill:#5a8fd0' });
          s.txt(dir ? 18 : 282, y(k) + 4, 'N', 9, 'middle', 'var(--muted)', 700); s.txt(dir ? 282 : 18, y(k) + 4, 'C', 9, 'middle', 'var(--muted)', 700);
        }
        if (st.hb) for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) { const xx = 50 + i * 40; s.el('line', { x1: xx, y1: y(k) + 4, x2: xx, y2: y(k + 1) - 4, style: 'stroke:#e0a020;stroke-dasharray:3 2;stroke-width:1.4' }); }
      }
    } else {
      const x = i => 30 + i * 40, cel = st.poly === 'cel';
      for (let i = 0; i < 6; i++) {
        const cx = x(i), up = cel && i % 2 === 1;
        s.el('polygon', { points: [0, 1, 2, 3, 4, 5].map(k => { const a = Math.PI / 3 * k + Math.PI / 6; return `${cx + 13 * Math.cos(a)},${80 + 11 * Math.sin(a) * (up ? -1 : 1)}`; }).join(' '), style: 'fill:#f3e6c4;stroke:#a07a30;stroke-width:1.2' });
        if (i < 5) { s.el('line', { x1: cx + 13, y1: 80, x2: x(i + 1) - 13, y2: 80, style: 'stroke:#d8392c;stroke-width:2' }); s.el('circle', { cx: cx + 20, cy: cel ? 80 : 84, r: 3, style: 'fill:#d8392c' }); }
      }
      s.txt(150, 130, cel ? 'β-1,4' : 'α-1,4', 13, 'middle', '#a07a30', 700);
      if (st.iod) s.el('rect', { x: 120, y: 145, width: 60, height: 26, rx: 4, style: `fill:${!cel ? '#1b2a8a' : '#e9c46a'};stroke:var(--muted)` });
    }
  }
  function update() {
    const show = (k, on) => { ctl[k].el.style.display = on && !locked(k) ? '' : 'none'; };
    show('sub', st.mode === 'enz'); show('S', st.mode === 'enz'); show('inh', st.mode === 'enz');
    show('twist', st.mode === 'dna'); show('hb', st.mode === 'dna' || st.mode === 'prot'); show('pair', st.mode === 'dna');
    show('str', st.mode === 'prot'); show('poly', st.mode === 'gly'); show('iod', st.mode === 'gly'); show('chains', st.mode === 'gly' && st.poly === 'cel');
    ['sub', 'pair', 'str', 'poly'].forEach(k => ctl[k].set(st[k])); ['inh', 'hb', 'iod', 'chains'].forEach(k => ctl[k].set(st[k])); ctl.S.set(st.S); ctl.twist.set(st.twist);
    let ro = '';
    if (st.mode === 'enz') {
      see('sub:' + st.sub);
      const v = st.sub === 'fit' ? rate(st.S, st.inh) : 0;
      if (st.sub === 'fit' && v >= 90) see('sat');
      if (st.sub === 'fit' && st.inh && st.S >= 40) see('inh:40');
      ro = T(STR.roEnz).replace('{S}', st.S).replace('{v}', Math.round(v)).replace('{k}', st.sub === 'fit' ? T(STR.kmT).replace('{k}', st.inh ? KMI : KM) : '').replace('{w}', st.sub === 'fit' ? '' : T(STR.noBind));
    } else if (st.mode === 'dna') {
      if (st.hb) see('hb'); if (st.pair !== 'none') see('pair:' + st.pair); if (st.twist === 0) see('flat');
      const nh = [...SEQ].reduce((a, b) => a + ('GC'.includes(b) ? 3 : 2), 0);
      ro = T(STR.roDna).replace('{s}', SEQ).replace('{c}', [...SEQ].map(b => COMP[b]).join('')).replace('{n}', SEQ.length).replace(' · {h}', st.hb ? ' · ' + T(STR.hbN).replace('{a}', nh) : '');
    } else if (st.mode === 'prot') {
      see('str:' + st.str); if (st.hb) see('hb:' + st.str);
      ro = T(st.str === 'alpha' ? STR.roA : STR.roB);
    } else {
      see('poly:' + st.poly); if (st.iod) see('iod:' + st.poly); if (st.chains && st.poly === 'cel') see('chains');
      ro = T(st.poly === 'amy' ? STR.roAmy : STR.roCel).replace('{i}', st.iod ? T(st.poly === 'amy' ? STR.iBlue : STR.iNo) : '');
    }
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'sub', 'S', 'inh', 'twist', 'hb', 'pair', 'str', 'poly', 'iod', 'chains'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 0.9, 2.2), target: V(0, 0.5, 0), fov: 34, minDistance: 0.9, maxDistance: 6, designAspect: 1.6, maxPolar: 1.55 });
  const { scene } = bench;
  const sph = new THREE.SphereGeometry(1, 20, 14), cyl = new THREE.CylinderGeometry(1, 1, 1, 10);
  const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45 });
  const stick = (A, B, r, m, g) => { const d = B.clone().sub(A), mm = new THREE.Mesh(cyl, m); mm.position.copy(A).add(B).multiplyScalar(0.5); mm.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); mm.scale.set(r, d.length(), r); g.add(mm); return mm; };
  const dashM = new THREE.LineDashedMaterial({ color: 0xe0a020, dashSize: 0.012, gapSize: 0.01 });
  const dash = (A, B, g) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([A, B]), dashM); l.computeLineDistances(); g.add(l); return l; };
  const G = { enz: new THREE.Group(), dna: new THREE.Group(), prot: new THREE.Group(), gly: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));

  /* --- enzyme: three enzymes in a row; each is a sphere cluster with a wedge-shaped notch on top --- */
  const enzM = mat(0x8fb7d9), subM = mat(0xe07a2a), wrongM = mat(0x9b59b6), inhM = mat(0xc0392b), prodM = mat(0xf2b21b);
  const wedgeGeo = (() => { const g = new THREE.CylinderGeometry(0.055, 0.055, 0.06, 3); g.rotateX(Math.PI / 2); g.rotateZ(Math.PI / 6 + Math.PI); return g; })();
  const ENZ = [-0.5, 0, 0.5].map((x, k) => {
    const g = new THREE.Group(); g.position.set(x, 0.28, 0); G.enz.add(g);
    const r0 = (() => { let s = 7 + k; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
    for (let i = 0; i < 70; i++) {
      const th = r0() * Math.PI * 2, ph = Math.acos(2 * r0() - 1), R = 0.16 + 0.02 * r0(), p = V(R * Math.sin(ph) * Math.cos(th), R * Math.cos(ph), R * Math.sin(ph) * Math.sin(th));
      if (p.y > 0.06 && Math.abs(p.x) < 0.075 + (0.16 - p.y) * 0 && Math.abs(p.x) < 0.06 * (p.y + 0.02) / 0.18 + 0.03) continue;   // wedge-shaped notch
      const m = new THREE.Mesh(sph, enzM); m.scale.setScalar(0.05 + 0.015 * r0()); m.position.copy(p); m.castShadow = true; g.add(m);
    }
    const slot = new THREE.Mesh(wedgeGeo, subM); slot.position.set(0, 0.14, 0); g.add(slot);
    return { g, slot, ph: k / 3 };
  });
  const FREE = 14, free = [...Array(FREE)].map((_, i) => { const m = new THREE.Mesh(wedgeGeo, subM); G.enz.add(m); return { m, a: i * 2.4, r: 0.75 + (i % 3) * 0.1, y: 0.55 + (i % 4) * 0.08 }; });
  const cubeGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
  const freeW = [...Array(FREE)].map((_, i) => { const m = new THREE.Mesh(cubeGeo, wrongM); G.enz.add(m); return { m, a: i * 2.4 + 1, r: 0.75 + (i % 3) * 0.1, y: 0.55 + (i % 4) * 0.08 }; });
  const prods = ENZ.map(() => [0, 1].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), prodM); G.enz.add(m); return m; }));

  /* --- DNA --- */
  const NB = SEQ.length, RISE = 0.34, RAD = 1.0, S_D = 0.22;   // nm, scaled
  const dnaRoot = new THREE.Group(); dnaRoot.scale.setScalar(S_D); dnaRoot.position.set(0, 0.02, 0); G.dna.add(dnaRoot);
  const bbM = mat(0x8a929c), pM = mat(0xe8a33a);
  const dnaParts = [...SEQ].map((b, i) => {
    const c = COMP[b], mb = new THREE.Mesh(cyl, mat(BASEC[b])), mc = new THREE.Mesh(cyl, mat(BASEC[c]));
    const s1 = new THREE.Mesh(sph, pM), s2 = new THREE.Mesh(sph, pM); s1.scale.setScalar(0.14); s2.scale.setScalar(0.14);
    dnaRoot.add(mb, mc, s1, s2);
    const nh = 'GC'.includes(b) ? 3 : 2, hbs = [...Array(nh)].map(() => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(0, 0, 0)]), new THREE.LineDashedMaterial({ color: 0x5a6a7a, dashSize: 0.05, gapSize: 0.04 })); dnaRoot.add(l); return l; });
    return { b, c, mb, mc, s1, s2, hbs };
  });
  const bb1 = new THREE.Group(), bb2 = new THREE.Group(); dnaRoot.add(bb1, bb2);

  /* --- protein --- */
  const protRoot = new THREE.Group(); protRoot.position.set(0, 0.5, 0); G.prot.add(protRoot);
  const caM = mat(0x5a8fd0), scM = mat(0x8fbf6a), oM = mat(0xd8392c), nM = mat(0x3558d6), tubeM = mat(0x9fb8d8);
  const alpha = new THREE.Group(), beta = new THREE.Group(), hbA = new THREE.Group(), hbB = new THREE.Group(); protRoot.add(alpha, beta, hbA, hbB);
  const SA = 0.11;   // world units per 0.1 nm-ish
  (() => {   // α-helix along y: Cα radius 0.23 nm, 100°/residue, rise 0.15 nm
    const N = 15, ca = [];
    for (let i = 0; i < N; i++) { const a = i * 100 * Math.PI / 180; ca.push(V(2.3 * Math.cos(a) * SA * 0.36, (i - N / 2) * 1.5 * SA * 0.36, -2.3 * Math.sin(a) * SA * 0.36)); }
    const curve = new THREE.CatmullRomCurve3(ca); alpha.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.012, 8), tubeM));
    ca.forEach((p, i) => {
      const m = new THREE.Mesh(sph, caM); m.scale.setScalar(0.022); m.position.copy(p); alpha.add(m);
      const out = V(p.x, 0, p.z).normalize(), sc = p.clone().addScaledVector(out, 0.09); stick(p, sc, 0.006, scM, alpha); const s = new THREE.Mesh(sph, scM); s.scale.setScalar(0.026); s.position.copy(sc); alpha.add(s);
    });
    // C=O of residue i (between i and i+1, pointing up the axis) to N–H of residue i+4 (between i+3 and i+4)
    for (let i = 0; i + 4 < N; i++) {
      const o = ca[i].clone().lerp(ca[i + 1], 0.4).add(V(0, 0.03, 0)), h = ca[i + 3].clone().lerp(ca[i + 4], 0.6).add(V(0, -0.03, 0));
      const mo = new THREE.Mesh(sph, oM); mo.scale.setScalar(0.012); mo.position.copy(o); hbA.add(mo);
      const mn = new THREE.Mesh(sph, nM); mn.scale.setScalar(0.012); mn.position.copy(h); hbA.add(mn);
      dash(o, h, hbA);
    }
  })();
  (() => {   // β-sheet: 3 antiparallel zig-zag strands in the x–z plane, side chains alternately up and down
    const N = 9;
    for (let k = 0; k < 3; k++) {
      const z = (k - 1) * 0.2, pts = [];
      for (let i = 0; i < N; i++) pts.push(V((i - (N - 1) / 2) * 0.11, (i % 2 ? 0.02 : -0.02), z));
      beta.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0), 80, 0.012, 8), tubeM));
      const dir = k % 2 === 0 ? 1 : -1, tip = pts[dir > 0 ? N - 1 : 0], cone = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.06, 12), tubeM);
      cone.position.copy(tip).add(V(0.03 * dir, 0, 0)); cone.rotation.z = -dir * Math.PI / 2; beta.add(cone);
      pts.forEach((p, i) => { const m = new THREE.Mesh(sph, caM); m.scale.setScalar(0.022); m.position.copy(p); beta.add(m); const sc = p.clone().add(V(0, i % 2 ? 0.09 : -0.09, 0)); stick(p, sc, 0.006, scM, beta); const s = new THREE.Mesh(sph, scM); s.scale.setScalar(0.026); s.position.copy(sc); beta.add(s); });
      if (k < 2) for (let i = 0; i < N - 1; i += 2) { const a = V((i + 0.5 - (N - 1) / 2) * 0.11, 0, z + 0.035), b = V((i + 0.5 - (N - 1) / 2) * 0.11, 0, z + 0.2 - 0.035); dash(a, b, hbB); const sw = i % 4 === 2, mo = new THREE.Mesh(sph, oM); mo.scale.setScalar(0.012); mo.position.copy(sw ? b : a);   // donor and acceptor alternate along the strand
         hbB.add(mo); const mn = new THREE.Mesh(sph, nM); mn.scale.setScalar(0.012); mn.position.copy(sw ? a : b); hbB.add(mn); }
    }
  })();

  /* --- polysaccharides --- */
  const glyRoot = new THREE.Group(); glyRoot.position.set(0, 0.5, 0); G.gly.add(glyRoot);
  const ringM = mat(0xf3e6c4), ringO = mat(0xd8392c), iodM = mat(0x6b2fa0);
  const ringGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.018, 6);
  const ring = (g, p, axis, flip) => {
    const m = new THREE.Mesh(ringGeo, ringM); m.position.copy(p); m.quaternion.setFromUnitVectors(V(0, 1, 0), axis); if (flip) m.rotateY(Math.PI); g.add(m);
    const o = new THREE.Mesh(sph, ringO); o.scale.setScalar(0.014); o.position.copy(p).add(V(0.06, 0, 0).applyQuaternion(m.quaternion)); g.add(o);
  };
  const amy = new THREE.Group(), cel = new THREE.Group(), celN = new THREE.Group(), iodG = new THREE.Group(); glyRoot.add(amy, cel, celN, iodG);
  (() => {   // amylose: left-handed helix, 6 units per turn, radius 0.07, pitch 0.16 (world)
    const N = 18, P = [];
    for (let i = 0; i < N; i++) { const a = i * Math.PI / 3; P.push(V(0.11 * Math.cos(a), (i - N / 2) * 0.16 / 6 * 1.6, 0.11 * Math.sin(a))); }
    P.forEach((p, i) => { const tang = (P[i + 1] || p.clone().add(p.clone().sub(P[i - 1]))).clone().sub(p).normalize(); ring(amy, p, V(p.x, 0, p.z).normalize().cross(tang).normalize(), false); if (i + 1 < N) { const o = new THREE.Mesh(sph, ringO); o.scale.setScalar(0.016); o.position.copy(p).lerp(P[i + 1], 0.5); amy.add(o); } });
    for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(sph, iodM); m.scale.setScalar(0.03); m.position.set(0, (i - 4) * 0.075, 0); iodG.add(m); }
  })();
  const celChain = (g, z, dy = 0) => {
    const N = 10;
    for (let i = 0; i < N; i++) {
      const p = V((i - (N - 1) / 2) * 0.13, dy, z); ring(g, p, V(0, 1, 0), i % 2 === 1);
      if (i + 1 < N) { const o = new THREE.Mesh(sph, ringO); o.scale.setScalar(0.016); o.position.set(p.x + 0.065, dy + (i % 2 ? 0.02 : -0.02), z); g.add(o); }
    }
  };
  celChain(cel, 0); celChain(celN, 0.22); celChain(celN, -0.22);
  for (const z0 of [0.03, -0.19]) for (let i = 0; i < 10; i++) dash(V((i - 4.5) * 0.13, 0, z0 + 0.03), V((i - 4.5) * 0.13, 0, z0 + 0.16), celN);
  const vialM = new THREE.MeshStandardMaterial({ color: 0xf6f3e8, transparent: true, opacity: 0.8, depthWrite: false });
  const tubeG = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.42, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }));
  tubeG.position.set(0.85, 0.27, 0.1); G.gly.add(tubeG);
  const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.064, 0.24, 24), vialM); vial.position.set(0.85, 0.18, 0.1); G.gly.add(vial);

  let t = 0, last = performance.now(), key = '';
  bench.onFrame(() => {
    const st = flat.state, now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now; t += dt;
    Object.entries(G).forEach(([k, g]) => { g.visible = st.mode === k; });
    if (st.mode === 'enz') {
      const fit = st.sub === 'fit', occ = fit ? st.S / ((st.inh ? KMI : KM) + st.S) : 0, inhOcc = st.inh && fit ? (1 - occ) * 0.6 : 0;
      ENZ.forEach((e, k) => {
        // each enzyme spends the share `occ` of its cycle with a bound substrate; a cycle ends by releasing two products
        const cyc = 2.2, ph = ((t / cyc + e.ph) % 1);
        const bound = ph < occ, blocked = !bound && (k / 3 + 0.17) % 1 < inhOcc;
        e.slot.visible = bound || blocked; e.slot.material = blocked ? inhM : subM;
        e.slot.scale.setScalar(bound ? 1 : 1);
        prods[k].forEach((m, j) => { const q = ph - occ; m.visible = fit && occ > 0.02 && q >= 0 && q < 0.25; m.position.set(e.g.position.x + (j ? 0.06 : -0.06) * (1 + q * 8), 0.45 + q * 0.8, 0); });
      });
      const nFree = Math.round(Math.min(FREE, st.S / 40 * FREE + (st.S > 0 ? 1 : 0)));
      free.forEach((f, i) => { f.m.visible = fit && i < nFree; const a = f.a + t * 0.3; f.m.position.set(f.r * Math.cos(a), f.y + 0.05 * Math.sin(t + i), -0.15 + 0.25 * Math.sin(a)); f.m.rotation.set(t + i, t * 0.7, 0); });
      freeW.forEach((f, i) => { f.m.visible = !fit && i < nFree; const a = f.a + t * 0.3; f.m.position.set(f.r * Math.cos(a), f.y + 0.05 * Math.sin(t + i), -0.15 + 0.25 * Math.sin(a)); f.m.rotation.set(t + i, t * 0.7, 0); });
    } else if (st.mode === 'dna') {
      const k = st.mode + st.twist;
      if (k !== key) {
        key = k;
        const tw = st.twist * 36 * Math.PI / 180, P1 = [], P2 = [];
        dnaParts.forEach((p, i) => {
          const a = i * tw, y = i * RISE * 1.0 + 0.3;
          // flat ladder at twist 0: both backbones in the x–y plane; offset angle between the strands 150° (minor/major groove)
          const off = (150 + 30 * (1 - st.twist)) * Math.PI / 180;
          const A = V(RAD * Math.cos(a), y, -RAD * Math.sin(a)), B = V(RAD * Math.cos(a + off), y, -RAD * Math.sin(a + off));   // right-handed (B-DNA)
          const M = A.clone().lerp(B, 0.5);
          P1.push(A); P2.push(B);
          const place = (m, from, to) => { const d = to.clone().sub(from); m.position.copy(from).add(to).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); m.scale.set(0.11, d.length(), 0.11); };
          place(p.mb, A, M.clone().lerp(A, 0.06)); place(p.mc, M.clone().lerp(B, 0.06), B);
          p.s1.position.copy(A); p.s2.position.copy(B);
          p.hbs.forEach((l, j) => { const dy = (j - (p.hbs.length - 1) / 2) * 0.09, a1 = M.clone().lerp(A, 0.06).add(V(0, dy, 0)), b1 = M.clone().lerp(B, 0.06).add(V(0, dy, 0)); l.geometry.setFromPoints([a1, b1]); l.computeLineDistances(); });
          p.A = A; p.B = B;
        });
        bb1.clear(); bb2.clear();
        bb1.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P1), 80, 0.07, 8), bbM));
        bb2.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P2), 80, 0.07, 8), bbM));
      }
      dnaParts.forEach(p => {
        const hl = st.pair !== 'none' && (st.pair === 'AT' ? 'AT'.includes(p.b) : 'GC'.includes(p.b));
        [p.mb, p.mc].forEach(m => { m.material.emissive = m.material.emissive || new THREE.Color(); m.material.emissive.setHex(hl ? 0x333333 : 0x000000); m.material.opacity = 1; });
        const dim = st.pair !== 'none' && !hl; [p.mb, p.mc].forEach(m => { m.material.transparent = dim; m.material.opacity = dim ? 0.3 : 1; });
        p.hbs.forEach(l => { l.visible = st.hb; });
      });
      dnaRoot.rotation.y = t * 0.15;
    } else if (st.mode === 'prot') {
      alpha.visible = st.str === 'alpha'; beta.visible = st.str === 'beta'; beta.rotation.x = hbB.rotation.x = 0.5;
      hbA.visible = st.str === 'alpha' && st.hb; hbB.visible = st.str === 'beta' && st.hb;
    } else {
      amy.visible = st.poly === 'amy'; cel.visible = st.poly === 'cel'; celN.visible = st.poly === 'cel' && st.chains;
      iodG.visible = st.iod && st.poly === 'amy';
      vialM.color.setHex(!st.iod ? 0xf6f3e8 : st.poly === 'amy' ? 0x1b2a8a : 0xc98a2e);
      cel.rotation.x = celN.rotation.x = 0.9;
    }
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.bio3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
