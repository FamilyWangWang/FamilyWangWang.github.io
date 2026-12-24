/* Wahrscheinlichkeit – Das Ziegenproblem / 三门问题 / The Monty Hall problem (ES module).
   A car stands behind one of 3 (or 10) doors, goats behind the others. You pick a door; the host, who knows where the
   car is, opens all other doors but one – always goats – and offers a switch. Stay or switch, then all doors open.
   "+100 Spiele" plays 100 games at once with the chosen strategy. The chart compares the win rates of both strategies
   (staying wins 1/n, switching (n − 1)/n).
   apply(cfg) keys: n (3 / 10; a change starts a new game), strat ('stay' / 'sw'), reset (clears seen and the stats),
   locked ('n', 'play', 'auto')
   state.stats[n][strat] = [games, wins]; seen: 'hand:<strat>' (a game finished by hand), 'auto:<n>:<strat>'
   Registers window.Sims.monty3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  n: { de: 'Anzahl der Türen', zh: '门的数量', en: 'Number of doors' },
  door: { de: 'Tür wählen:', zh: '选一扇门：', en: 'Pick a door:' },
  stay: { de: 'Bleiben', zh: '不换', en: 'Stay' },
  sw: { de: 'Wechseln', zh: '换门', en: 'Switch' },
  again: { de: 'Neues Spiel', zh: '再玩一局', en: 'New game' },
  strat: { de: 'Strategie für viele Spiele', zh: '多局游戏的策略', en: 'Strategy for many games' },
  auto: { de: '+100 Spiele', zh: '+100 局', en: '+100 games' },
  pick: { de: 'Wähle eine Tür.', zh: '请选一扇门。', en: 'Pick a door.' },
  decide: { de: 'Du hast Tür {p}. Der Moderator öffnet {k} und zeigt {g}. Bleibst du bei Tür {p} oder wechselst du zu Tür {o}?', zh: '你选了 {p} 号门。主持人打开了 {k}，后面{g}。你坚持 {p} 号门，还是换到 {o} 号门？', en: 'You have door {p}. The host opens {k} and shows {g}. Do you stay with door {p} or switch to door {o}?' },
  g1: { de: 'eine Ziege', zh: '是一只山羊', en: 'a goat' },
  gn: { de: 'lauter Ziegen', zh: '全是山羊', en: 'only goats' },
  one: { de: 'Tür {d}', zh: '{d} 号门', en: 'door {d}' },
  many: { de: '{c} Türen', zh: '{c} 扇门', en: '{c} doors' },
  win: { de: 'Das Auto steht hinter Tür {c}. Du hast Tür {f} – gewonnen!', zh: '汽车在 {c} 号门后面。你最后选的是 {f} 号门——赢了！', en: 'The car is behind door {c}. You have door {f} – you win!' },
  lose: { de: 'Das Auto steht hinter Tür {c}. Du hast Tür {f} – eine Ziege.', zh: '汽车在 {c} 号门后面。你最后选的是 {f} 号门——是山羊。', en: 'The car is behind door {c}. You have door {f} – a goat.' },
  bar: { de: '{w} von {g} gewonnen', zh: '{g} 局赢了 {w} 局', en: '{w} of {g} won' },
  none: { de: 'noch keine Spiele', zh: '还没有玩过', en: 'no games yet' },
  yours: { de: 'deine Wahl', zh: '你的选择', en: 'your pick' },
  schem: { de: 'Gewinnquote der beiden Strategien', zh: '两种策略的获胜比例', en: 'Win rate of the two strategies' }
};
const fmt = (x, d = 0) => { const s = x.toFixed(d); return I18N.lang === 'de' ? s.replace('.', ',') : s; };
const rnd = k => Math.floor(Math.random() * k);

function makeFlat(init) {
  const st = Object.assign({ n: 3, strat: 'sw', car: 0, pick: null, other: null, opened: [], final: null, phase: 'pick', stats: null, seen: [], locked: [] }, init);
  const blank = () => ({ 3: { stay: [0, 0], sw: [0, 0] }, 10: { stay: [0, 0], sw: [0, 0] } });
  if (!st.stats) st.stats = blank();
  let api = null, ctl = {}, svg, readout, doorRow, doorBtns = [], btnStay, btnSw, btnNew, btnAuto;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function newGame() { st.car = rnd(st.n); st.pick = null; st.other = null; st.opened = []; st.final = null; st.phase = 'pick'; }
  function host(pick) {
    let other = st.car;
    if (other === pick) { other = rnd(st.n - 1); if (other >= pick) other++; }
    return { other, opened: [...Array(st.n).keys()].filter(i => i !== pick && i !== other) };
  }
  function choose(i) { st.pick = i; const h = host(i); st.other = h.other; st.opened = h.opened; st.phase = 'decide'; }
  function decide(strat) {
    st.final = strat === 'stay' ? st.pick : st.other; st.phase = 'done';
    const s = st.stats[st.n][strat]; s[0]++; if (st.final === st.car) s[1]++;
    if (st.n === 3) see('hand:' + strat);
  }
  function auto() {
    const s = st.stats[st.n][st.strat]; let last;
    for (let g = 0; g < 100; g++) {
      const car = rnd(st.n), pick = rnd(st.n);
      const win = st.strat === 'stay' ? pick === car : pick !== car; // switching wins exactly when the first pick was wrong
      s[0]++; if (win) s[1]++;
      last = [car, pick];
    }
    // show the last game of the batch on the stage
    newGame(); st.car = last[0]; choose(last[1]); st.final = st.strat === 'stay' ? st.pick : st.other; st.phase = 'done';
  }
  function compute() { for (const n of [3, 10]) for (const k of ['stay', 'sw']) if (st.stats[n][k][0] >= 100) see('auto:' + n + ':' + k); }
  function makeDoorButtons() {
    doorRow.innerHTML = ''; doorBtns = [];
    doorRow.append(el('span', { class: 'ctl-label' }, T(STR.door)));
    for (let i = 0; i < st.n; i++) { const b = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('play') || st.phase !== 'pick') return; choose(i); update(); } }, String(i + 1)); doorBtns.push(b); doorRow.append(b); }
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'monty-svg');
    stage.append(svg);
    ctl.n = Controls.segmented({ label: () => T(STR.n), value: String(st.n), options: [3, 10].map(v => ({ value: String(v), label: () => String(v) })), onChange: v => { if (locked('n')) { ctl.n.set(String(st.n)); return; } st.n = +v; newGame(); makeDoorButtons(); update(); } });
    doorRow = el('div', { class: 'lens-ctl monty-doors' });
    btnStay = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('play') || st.phase !== 'decide') return; decide('stay'); update(); } });
    btnSw = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('play') || st.phase !== 'decide') return; decide('sw'); update(); } });
    btnNew = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('play') || st.phase !== 'done') return; newGame(); update(); } });
    ctl.strat = Controls.segmented({ label: () => T(STR.strat), value: st.strat, options: [{ value: 'stay', label: () => T(STR.stay) }, { value: 'sw', label: () => T(STR.sw) }], onChange: v => { if (locked('auto')) { ctl.strat.set(st.strat); return; } st.strat = v; update(); } });
    btnAuto = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('auto')) return; auto(); update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    makeDoorButtons();
    controls.append(ctl.n.el, doorRow, el('div', { class: 'lens-ctl' }, btnStay, btnSw, btnNew), el('div', { class: 'lens-ctl' }, ctl.strat.el, btnAuto), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 180');
    const X0 = 40, Y0 = 140, Hh = 122, Y = q => Y0 - q * Hh;
    for (let q = 0; q <= 1.001; q += 0.25) { s.el('line', { x1: X0, y1: Y(q), x2: 330, y2: Y(q), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X0 - 6, Y(q) + 4, Math.round(q * 100) + ' %', 10, 'end', 'var(--muted)', 500); }
    s.el('line', { x1: X0, y1: Y0, x2: 330, y2: Y0, style: 'stroke:var(--text);stroke-width:1.2' });
    [['stay', '#2f6fae', 110], ['sw', '#c4502f', 250]].forEach(([k, col, cx]) => {
      const [g, w] = st.stats[st.n][k], q = g ? w / g : 0;
      if (g) s.el('rect', { x: cx - 40, y: Y(q), width: 80, height: Y0 - Y(q), style: `fill:${col};fill-opacity:.8` });
      s.txt(cx, Y0 + 14, T(STR[k]), 11, 'middle', 'var(--text)', 700);
      s.txt(cx, g ? Y(q) - 6 : Y0 - 6, g ? fmt(q * 100) + ' %' : '', 12, 'middle', col, 700);
      s.txt(cx, 172, g ? T(STR.bar).replace('{w}', w).replace('{g}', g) : T(STR.none), 10, 'middle', 'var(--muted)', 500);
    });
  }
  function update() {
    compute();
    ctl.n.set(String(st.n)); ctl.n.disable(locked('n'));
    ctl.strat.set(st.strat); ctl.strat.disable(locked('auto'));
    doorRow.firstChild.textContent = T(STR.door);
    doorBtns.forEach(b => { b.disabled = locked('play') || st.phase !== 'pick'; });
    btnStay.textContent = T(STR.stay); btnSw.textContent = T(STR.sw); btnNew.textContent = T(STR.again); btnAuto.textContent = T(STR.auto);
    btnStay.disabled = btnSw.disabled = locked('play') || st.phase !== 'decide';
    btnNew.disabled = locked('play') || st.phase !== 'done';
    btnAuto.disabled = locked('auto');
    if (st.phase === 'pick') readout.textContent = T(STR.pick);
    else if (st.phase === 'decide') {
      const k = st.opened.length === 1 ? T(STR.one).replace('{d}', st.opened[0] + 1) : T(STR.many).replace('{c}', st.opened.length);
      readout.textContent = T(STR.decide).replaceAll('{p}', st.pick + 1).replace('{k}', k).replace('{g}', T(st.opened.length === 1 ? STR.g1 : STR.gn)).replace('{o}', st.other + 1);
    } else readout.textContent = T(st.final === st.car ? STR.win : STR.lose).replace('{c}', st.car + 1).replace('{f}', st.final + 1);
    draw();
    if (api) api.changed();
  }
  newGame();
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; st.stats = blank(); }
      if ('n' in cfg && cfg.n !== st.n) { st.n = cfg.n; newGame(); if (doorRow) makeDoorButtons(); }
      if (cfg.fresh) newGame();
      if ('strat' in cfg) st.strat = cfg.strat;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); makeDoorButtons(); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const NMAX = 10, DW = 0.26, DH = 0.44;

function goat() {
  const g = new THREE.Group(), white = new THREE.MeshStandardMaterial({ color: 0xf1ede4, roughness: 0.8 }), dark = new THREE.MeshStandardMaterial({ color: 0x5b4a3a, roughness: 0.7 });
  const body = new THREE.Mesh(new RoundedBoxGeometry(0.15, 0.075, 0.07, 2, 0.02), white); body.position.y = 0.1; g.add(body);
  const head = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.05, 0.045, 2, 0.012), white); head.position.set(0.085, 0.155, 0); head.rotation.z = -0.3; g.add(head);
  [-0.012, 0.012].forEach(z => { const h = new THREE.Mesh(new THREE.ConeGeometry(0.007, 0.04, 8), dark); h.position.set(0.08, 0.19, z); h.rotation.z = 0.5; g.add(h); });
  const beard = new THREE.Mesh(new THREE.ConeGeometry(0.008, 0.025, 8), dark); beard.position.set(0.1, 0.12, 0); beard.rotation.z = Math.PI; g.add(beard);
  [[0.05, 0.025], [0.05, -0.025], [-0.05, 0.025], [-0.05, -0.025]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.006, 0.07, 8), white); l.position.set(x, 0.035, z); g.add(l); });
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}
function car() {
  const g = new THREE.Group(), red = new THREE.MeshStandardMaterial({ color: 0xc8322a, roughness: 0.3, metalness: 0.3 }), glass = new THREE.MeshStandardMaterial({ color: 0x9cc7e0, roughness: 0.1 }), tyre = new THREE.MeshStandardMaterial({ color: 0x23282c, roughness: 0.7 });
  const body = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.05, 0.1, 2, 0.015), red); body.position.y = 0.045; g.add(body);
  const cab = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.045, 0.088, 2, 0.014), glass); cab.position.set(-0.01, 0.085, 0); g.add(cab);
  [[0.06, 0.05], [0.06, -0.05], [-0.06, 0.05], [-0.06, -0.05]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.016, 18), tyre); w.rotation.x = Math.PI / 2; w.position.set(x, 0.022, z); g.add(w); });
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0, 0.66, 1.95), target: V3(0, 0.2, -0.06), fov: 34, minDistance: 0.6, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x3d4f73, roughness: 0.8 });
  let wall = null, wallKey = '';
  function buildWall(n, s, gap) { // a front wall with one opening per door
    if (wallKey === n + '') return; wallKey = n + '';
    if (wall) { wall.geometry.dispose(); scene.remove(wall); }
    const sh = new THREE.Shape(); sh.moveTo(-0.75, 0); sh.lineTo(0.75, 0); sh.lineTo(0.75, 0.56); sh.lineTo(-0.75, 0.56); sh.closePath();
    for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * gap, w = DW * s / 2, h = DH * s; const p = new THREE.Path(); p.moveTo(x - w, 0.001); p.lineTo(x - w, h); p.lineTo(x + w, h); p.lineTo(x + w, 0.001); p.closePath(); sh.holes.push(p); }
    wall = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: false }), wallMat); wall.position.z = -0.015; wall.receiveShadow = true; scene.add(wall);
  }
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.56, 0.02), new THREE.MeshStandardMaterial({ color: 0x2a3550, roughness: 0.9 }));
  back.position.set(0, 0.28, -0.3); scene.add(back);
  const stage = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.01, 0.3), new THREE.MeshStandardMaterial({ color: 0x6b4a30, roughness: 0.7 }));
  stage.position.set(0, 0.005, -0.15); scene.add(stage);
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xd9b45a, roughness: 0.4, metalness: 0.5 });
  const tex = [...Array(NMAX).keys()].map(i => makeCanvasTexture(128, 216, (g, w, h) => {
    g.fillStyle = '#b8462e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7d2a1a'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
    g.fillStyle = '#f6e7b0'; g.font = '700 70px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), w / 2, h * 0.42);
    g.beginPath(); g.arc(w * 0.8, h * 0.58, 7, 0, 7); g.fill();
  }));
  const plain = new THREE.MeshStandardMaterial({ color: 0x9e3a26, roughness: 0.6 });
  const doors = [...Array(NMAX).keys()].map(i => {
    const root = new THREE.Group(); scene.add(root);
    [[0, DH + 0.012, DW + 0.05, 0.024], [-DW / 2 - 0.013, DH / 2, 0.024, DH + 0.02], [DW / 2 + 0.013, DH / 2, 0.024, DH + 0.02]].forEach(([x, y, w, h]) => { const f = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.04), frameMat); f.position.set(x, y, 0.02); root.add(f); });
    const hinge = new THREE.Group(); hinge.position.set(-DW / 2, 0, 0.03); root.add(hinge);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(DW, DH, 0.016), [plain, plain, plain, plain, new THREE.MeshStandardMaterial({ map: tex[i], roughness: 0.55 }), plain]);
    panel.position.set(DW / 2, DH / 2, 0); panel.castShadow = true; hinge.add(panel);
    const prize = new THREE.Group(); prize.position.set(0, 0.01, -0.12); root.add(prize);
    const c = car(), gt = goat(); c.rotation.y = 0.5; gt.rotation.y = -0.5; prize.add(c, gt);
    return { root, hinge, c, gt, ang: 0 };
  });
  const labs = doors.map(d => bench.label(V3(), { offset: V3(0, 0.05, 0) }));
  let want = [];
  function sync() {
    const st = flat.state, n = st.n, s = n === 3 ? 1 : 0.46, gap = (n === 3 ? 0.4 : 0.135);
    buildWall(n, s, gap);
    doors.forEach((d, i) => {
      const on = i < n; d.root.visible = on; labs[i].show(false);
      if (!on) return;
      d.root.scale.setScalar(s); d.root.position.set((i - (n - 1) / 2) * gap, 0, 0.0);
      d.c.visible = i === st.car; d.gt.visible = i !== st.car;
      want[i] = st.phase === 'done' || st.opened.includes(i) ? -1.9 : 0;
    });
    if (st.pick != null) {
      const i = st.phase === 'done' ? st.final : st.pick, d = doors[i];
      labs[i].retarget(V3(d.root.position.x, (DH + 0.03) * s, 0.03)); labs[i].text = st.phase === 'done' ? (i === st.car ? '🚗 ✓' : '🐐') : '▼ ' + T(STR.yours); labs[i].show(true);
    }
  }
  bench.onFrame(() => { doors.forEach((d, i) => { const w = want[i] || 0; if (Math.abs(d.ang - w) > 0.001) { d.ang += Math.sign(w - d.ang) * Math.min(Math.abs(w - d.ang), 0.08); d.hinge.rotation.y = d.ang; } }); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.monty3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
