/* Mechanik – Drehbewegungen / 转动 / rotation (ES module).
   mode 'torque' : torque disc (Momentenscheibe), radius 20 cm, on a horizontal axle. A load of 200 g hangs at r₁ = 10 cm left of
                   the axle (M = m·g·r₁ = 0,196 N·m, g = 9,81 N/kg). A spring balance hooked in at r₂ (5…20 cm) right of the axle
                   pulls at the angle α (90/60/45/30°) to the radius. Equilibrium: F · r₂ · sin α = M → F = M / (r₂ · sin α);
                   lever arm a = r₂ · sin α (distance axle – line of action).
   mode 'inertia': rotor with two masses M = 200 g at the distance d (5/10/15/20 cm) from a vertical axle; I = I₀ + 2·M·d²,
                   I₀ = 0,002 kg·m² (rod and axle). A thread on the drum (r = 3 cm) runs over a pulley to a falling weight
                   m = 50 g; fall height h = 50 cm, no friction. a = m·g / (m + I/r²), t = √(2h/a).
                   d = 5/10/15/20 cm → t = 2,63 / 3,70 / 5,00 / 6,39 s.
   mode 'spin'   : swivel chair (friction neglected), person with two dumbbells of 3 kg at the distance d (0,2…0,8 m) from the axis;
                   model I = 1,5 kg·m² + 2·3 kg·d². "Push" sets ω = 1,5 1/s at the current d; then L = I·ω stays constant:
                   from d = 0,8 m (I = 5,34, L = 8,01) to d = 0,2 m (I = 1,74) → ω = 4,60 1/s. E = ½·I·ω².
   mode 'gyro'   : bicycle-wheel gyroscope: wheel 2 kg (ring, R = 0,3 m, I = 0,18 kg·m²) on an axle supported at one end,
                   centre of the wheel d = 0,2 m from the pivot. Spin f = 0/2/4/8 Hz, direction dir = ±1 (+1: L points
                   outwards along the axle, away from the pivot). M = m·g·d = 3,92 N·m, L = I·2π·f, Ω = M/L (seen from above:
                   dir +1 → anticlockwise, dir −1 → clockwise). f = 0: the wheel tips down.
   apply(cfg) keys: mode, r2, al, hideF, hideE (spin: energy shown as ?), hideP (gyro: hide L/M/Ω arrows in the sketch and the precession in the readout), d, recs (array of {d,t}), dS, spin (bool), f, dir, hold (gyro: back to the start),
     reset, locked (any of 'r2', 'al', 'd', 'run', 'dS', 'push', 'f', 'dir', 'go')
   seen: 'F:<r2>:<al>' · 't:<d>' (fall finished) · 'w:<dS×10>' (spinning at that distance) · 'g:<f>:<dir>' (released, 1 s later),
     'fall' (f = 0 released). Registers window.Sims.rot3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  r2: L3('Angriffspunkt r₂', '作用点 r₂', 'Point of action r₂'), al: L3('Winkel α zum Radius', '与半径的夹角 α', 'Angle α to the radius'),
  d: L3('Abstand der Massen d', '配重到轴的距离 d', 'Distance of the masses d'), run: L3('▶ Gewicht loslassen', '▶ 松开砝码', '▶ Release the weight'),
  again: L3('↺ Zurück an den Start', '↺ 回到起点', '↺ Back to the start'),
  dS: L3('Hanteln: Abstand d zur Achse', '哑铃到转轴的距离 d', 'Dumbbells: distance d to the axis'),
  push: L3('▶ Anstoßen (ω = 1,5 1/s)', '▶ 推动（ω = 1.5 1/s）', '▶ Push (ω = 1.5 1/s)'), stop: L3('■ Anhalten', '■ 停下', '■ Stop'),
  f: L3('Drehfrequenz des Rades f', '轮子的转速 f', 'Spin frequency of the wheel f'), dir: L3('Drehsinn des Rades', '轮子的转动方向', 'Sense of rotation of the wheel'),
  dirP: L3('L zeigt nach außen', 'L 指向外侧', 'L points outwards'), dirM: L3('L zeigt zur Stütze', 'L 指向支点', 'L points to the support'),
  go: L3('▶ Rad loslassen', '▶ 松开轮子', '▶ Release the wheel'), hold: L3('↺ Rad festhalten', '↺ 扶住轮子', '↺ Hold the wheel'),
  roT: L3('Last 200 g bei r₁ = 10 cm → M = 0,196 N·m · Kraftmesser bei r₂ = {r} cm, α = {a}° → Hebelarm a = r₂ · sin α = {h} cm → F = {F}',
    '负载 200 g，r₁ = 10 cm → M = 0.196 N·m · 测力计在 r₂ = {r} cm，α = {a}° → 力臂 a = r₂ · sin α = {h} cm → F = {F}',
    'load 200 g at r₁ = 10 cm → M = 0.196 N·m · spring balance at r₂ = {r} cm, α = {a}° → lever arm a = r₂ · sin α = {h} cm → F = {F}'),
  roI: L3('d = {d} cm · I = {I} kg·m² · Fallstrecke 50 cm · t = {t}', 'd = {d} cm · I = {I} kg·m² · 下落高度 50 cm · t = {t}', 'd = {d} cm · I = {I} kg·m² · drop 50 cm · t = {t}'),
  roS: L3('d = {d} m · I = {I} kg·m² · ω = {w} 1/s · L = I · ω = {L} kg·m²/s · E = ½ · I · ω² = {E} J',
    'd = {d} m · I = {I} kg·m² · ω = {w} 1/s · L = I · ω = {L} kg·m²/s · E = ½ · I · ω² = {E} J',
    'd = {d} m · I = {I} kg·m² · ω = {w} 1/s · L = I · ω = {L} kg·m²/s · E = ½ · I · ω² = {E} J'),
  roG: L3('f = {f} Hz · L = I · ω = {L} kg·m²/s · M = m · g · d = 3,92 N·m · {p}', 'f = {f} Hz · L = I · ω = {L} kg·m²/s · M = m · g · d = 3.92 N·m · {p}', 'f = {f} Hz · L = I · ω = {L} kg·m²/s · M = m · g · d = 3.92 N·m · {p}'),
  prec: L3('Präzession Ω = M / L = {W} 1/s, Umlauf in {T} s ({s})', '进动 Ω = M / L = {W} 1/s，转一圈 {T} s（{s}）', 'precession Ω = M / L = {W} 1/s, one turn in {T} s ({s})'),
  ccw: L3('von oben: gegen den Uhrzeigersinn', '俯视：逆时针', 'from above: anticlockwise'), cw: L3('von oben: im Uhrzeigersinn', '俯视：顺时针', 'from above: clockwise'),
  noL: L3('ohne Drehimpuls kippt das Rad', '没有角动量，轮子会倒下', 'without angular momentum the wheel tips over'),
  meas: L3('Messwerte: Fallzeit t (h = 50 cm)', '测量值：下落时间 t（h = 50 cm）', 'Measurements: fall time t (h = 50 cm)'),
  top: L3('Draufsicht', '俯视图', 'Top view'), lever: L3('Hebelarm a', '力臂 a', 'lever arm a'), load: L3('Last', '负载', 'load'),
  hint: L3('Ziehen: drehen', '拖动：旋转视角', 'Drag: rotate'), schem: L3('Skizze', '示意图', 'Sketch')
};
const G = 9.81;
export const M0 = 0.2 * G * 0.10;
export const forceF = (r2, al) => M0 / (r2 / 100 * Math.sin(al * Math.PI / 180));
export const inertI = d => 0.002 + 2 * 0.2 * (d / 100) ** 2;
export const tFall = d => Math.sqrt(2 * 0.5 / (0.05 * G / (0.05 + inertI(d) / 0.0009)));
export const spinI = d => 1.5 + 6 * d * d;
const IW = 0.18, MG = 2 * G * 0.2;
export const precW = f => MG / (IW * 2 * Math.PI * f);

function makeFlat(init) {
  const st = Object.assign({ mode: 'torque', r2: 20, al: 90, hideF: false, hideE: false, d: 10, phase: 'ready', tRun: 0, recs: [],
    dS: 0.8, spin: false, L: 0, phi: 0, f: 4, dir: 1, hideP: false, gphase: 'hold', tFree: 0, prec: 0, tilt: 0, psi: 0, seen: [], locked: [] }, init);
  let api = null, svg, readout, ctl = {}, bRun, bAgain, bPush, bGo, bHold, rowI, rowS, rowG, timer = null;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) { st.seen.push(x); return true; } return false; };
  const omega = () => st.spin ? st.L / spinI(st.dS) : 0;
  function loop() {
    if (timer) return;
    let last = performance.now();
    timer = setInterval(() => {
      if (!svg || !svg.isConnected) { clearInterval(timer); timer = null; return; }
      const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (st.mode === 'inertia' && st.phase === 'fall') {
        st.tRun += dt;
        const tf = tFall(st.d);
        if (st.tRun >= tf) { st.tRun = tf; st.phase = 'done'; st.recs = st.recs.filter(r => r.d !== st.d).concat([{ d: st.d, t: tf }]); see('t:' + st.d); update(); }
        else readout.textContent = roInertia();
      } else if (st.mode === 'spin' && st.spin) {
        st.phi += omega() * dt;
      } else if (st.mode === 'gyro' && st.gphase !== 'free') {
        st.psi += st.dir * Math.min(2 * Math.PI * st.f, 9) * dt;
      } else if (st.mode === 'gyro') {
        st.tFree += dt;
        st.psi += st.dir * Math.min(2 * Math.PI * st.f, 9) * dt;
        if (st.f > 0) { st.prec += st.dir * precW(st.f) * dt; if (st.tFree > 1 && see(`g:${st.f}:${st.dir}`)) update(); }
        else { st.tilt = Math.max(-1.05, st.tilt - (0.2 + 3 * st.tFree) * dt); if (st.tFree > 0.6 && see('fall')) update(); }
      }
    }, 40);
  }
  const seg = (k, opts, lab, label, lock) => {
    ctl[k] = Controls.segmented({ label: () => T(label), value: st[k], options: opts.map(v => ({ value: v, label: lab(v) })),
      onChange: v => { if (locked(lock)) { ctl[k].set(st[k]); return; } st[k] = v; onSet(k); update(); } });
  };
  function onSet(k) {
    if (k === 'd') { st.phase = 'ready'; st.tRun = 0; }
    if (k === 'f' || k === 'dir') { st.gphase = 'hold'; st.tFree = 0; st.tilt = 0; }
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.r2 = Controls.slider({ label: () => T(STR.r2), min: 5, max: 20, step: 5, value: st.r2, format: v => Math.round(v) + ' cm', onChange: v => { if (locked('r2')) return; st.r2 = Math.round(v / 5) * 5; update(); } });
    seg('al', [90, 60, 45, 30], v => () => v + '°', STR.al, 'al');
    seg('d', [5, 10, 15, 20], v => () => v + ' cm', STR.d, 'd');
    ctl.dS = Controls.slider({ label: () => T(STR.dS), min: 0.2, max: 0.8, step: 0.1, value: st.dS, format: v => N(v, 1) + ' m', onChange: v => { if (locked('dS')) return; st.dS = Math.round(v * 10) / 10; update(); } });
    seg('f', [0, 2, 4, 8], v => () => v + ' Hz', STR.f, 'f');
    seg('dir', [1, -1], v => () => T(v > 0 ? STR.dirP : STR.dirM), STR.dir, 'dir');
    const btn = fn => el('button', { type: 'button', class: 'btn btn-small', onclick: fn });
    bRun = btn(() => { if (locked('run') || st.phase !== 'ready') return; st.phase = 'fall'; st.tRun = 0; update(); });
    bAgain = btn(() => { if (locked('run')) return; st.phase = 'ready'; st.tRun = 0; update(); });
    bPush = btn(() => { if (locked('push')) return; if (st.spin) { st.spin = false; st.L = 0; } else { st.spin = true; st.L = spinI(st.dS) * 1.5; } update(); });
    bGo = btn(() => { if (locked('go') || st.gphase !== 'hold') return; st.gphase = 'free'; st.tFree = 0; update(); });
    bHold = btn(() => { if (locked('go')) return; st.gphase = 'hold'; st.tFree = 0; st.tilt = 0; update(); });
    rowI = el('div', { class: 'lens-ctl' }, bRun, bAgain); rowS = el('div', { class: 'lens-ctl' }, bPush); rowG = el('div', { class: 'lens-ctl' }, bGo, bHold);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.r2.el, ctl.al.el, ctl.d.el, rowI, ctl.dS.el, rowS, ctl.f.el, ctl.dir.el, rowG, readout);
  }
  function arrow(s, x1, y1, x2, y2, col, w = 2) {
    s.el('line', { x1, y1, x2, y2, style: `stroke:${col};stroke-width:${w}` });
    const a = Math.atan2(y2 - y1, x2 - x1), h = 7;
    s.el('polygon', { points: `${x2},${y2} ${x2 - h * Math.cos(a - 0.4)},${y2 - h * Math.sin(a - 0.4)} ${x2 - h * Math.cos(a + 0.4)},${y2 - h * Math.sin(a + 0.4)}`, style: `fill:${col}` });
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg);
    if (st.mode === 'torque') {
      const cx = 150, cy = 80, k = 3.4, R = 20 * k, a = st.al * Math.PI / 180;
      s.el('circle', { cx, cy, r: R, style: 'fill:#f3e6cf;stroke:#a8865a;stroke-width:1.4' });
      [-20, -15, -10, -5, 5, 10, 15, 20].forEach(c => s.el('circle', { cx: cx + c * k, cy, r: 2, style: 'fill:#7a5a32' }));
      s.el('circle', { cx, cy, r: 4, style: 'fill:#555' });
      const lx = cx - 10 * k;
      s.el('line', { x1: lx, y1: cy, x2: lx, y2: cy + 50, style: 'stroke:#666;stroke-width:1' });
      arrow(s, lx, cy + 50, lx, cy + 86, '#2f6fae');
      s.txt(lx - 5, cy + 82, T(STR.load) + ' 1,96 N', 9.5, 'end', '#2f6fae', 700);
      const px = cx + st.r2 * k, ux = Math.cos(a), uy = Math.sin(a), Fl = 48;
      const sP = -st.r2 * k * ux, fx = px + sP * ux, fy = cy + sP * uy;
      s.el('line', { x1: fx - ux * 10, y1: fy - uy * 10, x2: px + ux * 70, y2: cy + uy * 70, style: 'stroke:#b4521f;stroke-width:1;stroke-dasharray:3 3' });
      if (st.al < 90) s.el('line', { x1: cx, y1: cy, x2: px, y2: cy, style: 'stroke:#888;stroke-width:1' });
      s.el('line', { x1: cx, y1: cy, x2: fx, y2: fy, style: 'stroke:#1a9a4a;stroke-width:2.2' });
      s.txt((cx + fx) / 2 - 4, (cy + fy) / 2 - 5, T(STR.lever), 9.5, 'end', '#1a9a4a', 700);
      arrow(s, px, cy, px + ux * Fl, cy + uy * Fl, '#d0632c', 2.4);
      s.txt(px + ux * Fl + 6, cy + uy * Fl + 4, 'F = ' + (st.hideF ? '?' : N(forceF(st.r2, st.al), 2) + ' N'), 10, 'start', '#b4521f', 700);
      if (st.al < 90) s.txt(px + 14, cy - 4, 'α', 10, 'start', '#b4521f', 700);
    } else if (st.mode === 'inertia') {
      const X0 = 40, Y0 = 160, W = 230, H = 125, px = d => X0 + W * d / 20, py = t => Y0 - H * t / 7;
      s.txt(150, 12, T(STR.meas), 10, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - H, style: 'stroke:var(--muted)' });
      [0, 5, 10, 15, 20].forEach(d => s.txt(px(d), Y0 + 12, String(d), 9, 'middle', 'var(--muted)', 600));
      [0, 2, 4, 6].forEach(t => s.txt(X0 - 5, py(t) + 3, String(t), 9, 'end', 'var(--muted)', 600));
      s.txt(X0 + W, Y0 + 24, 'd in cm', 9.5, 'end', 'var(--muted)', 600); s.txt(X0 - 30, 30, 't in s', 9.5, 'start', 'var(--muted)', 600);
      st.recs.forEach(r => { s.el('circle', { cx: px(r.d), cy: py(r.t), r: 4.5, style: 'fill:#d0632c' }); s.txt(px(r.d), py(r.t) - 8, N(r.t, 2) + ' s', 9, 'middle', '#b4521f', 700); });
      s.txt(X0 + 8, 36, 'I = I₀ + 2 · M · d²', 10, 'start', '#2f6fae', 700);
    } else if (st.mode === 'spin') {
      const w = omega(), I = spinI(st.dS), L = st.spin ? st.L : 0, E = 0.5 * I * w * w;
      const bars = [['I', I, 6, 'kg·m²', '#2f6fae'], ['ω', w, 5, '1/s', '#d0632c'], ['L = I·ω', L, 10, 'kg·m²/s', '#1a9a4a'], ['E', E, 20, 'J', '#7a3fb0']];
      bars.forEach(([n, v, mx, u, c], i) => {
        const hid = st.hideE && n === 'E', x = 30 + i * 68, h = hid ? 0 : 120 * Math.min(1, v / mx);
        s.el('rect', { x, y: 150 - 120, width: 40, height: 120, style: 'fill:none;stroke:var(--muted);stroke-dasharray:2 3' });
        s.el('rect', { x, y: 150 - h, width: 40, height: h, style: `fill:${c};opacity:0.85` });
        s.txt(x + 20, 166, n, 10, 'middle', c, 700); s.txt(x + 20, 180, hid ? '?' : N(v, 2) + ' ' + u, 8.5, 'middle', 'var(--muted)', 600);
      });
    } else {
      const cx = 150, cy = 98, Rr = 62;
      s.txt(150, 12, T(STR.top), 10, 'middle', 'var(--muted)', 600);
      s.el('circle', { cx, cy, r: Rr, style: 'fill:none;stroke:var(--muted);stroke-dasharray:3 4' });
      s.el('circle', { cx, cy, r: 4, style: 'fill:#555' });
      const ang = -st.prec, ux = Math.cos(ang), uy = Math.sin(ang);
      s.el('line', { x1: cx, y1: cy, x2: cx + ux * Rr, y2: cy + uy * Rr, style: 'stroke:#555;stroke-width:3' });
      s.el('line', { x1: cx + ux * Rr - uy * 18, y1: cy + uy * Rr + ux * 18, x2: cx + ux * Rr + uy * 18, y2: cy + uy * Rr - ux * 18, style: 'stroke:#333;stroke-width:5' });
      if (st.f > 0 && !st.hideP) {
        const lL = 22 + 5 * st.f, bx = cx + ux * Rr, by = cy + uy * Rr;
        arrow(s, bx, by, bx + st.dir * ux * lL, by + st.dir * uy * lL, '#2f6fae', 2.6);
        s.txt(bx + st.dir * ux * lL + 6, by + st.dir * uy * lL - 4, 'L', 11, 'start', '#2f6fae', 700);
        arrow(s, bx, by, bx + uy * 32, by - ux * 32, '#d0632c', 2.4);
        s.txt(bx + uy * 32 + 5, by - ux * 32 + 4, 'M', 11, 'start', '#b4521f', 700);
        const sgn = st.dir, a0 = ang - sgn * 0.5, a1 = ang - sgn * 1.1, rr = Rr + 14;
        s.el('path', { d: `M${cx + rr * Math.cos(a0)},${cy + rr * Math.sin(a0)} A${rr},${rr} 0 0 ${sgn > 0 ? 0 : 1} ${cx + rr * Math.cos(a1)},${cy + rr * Math.sin(a1)}`, style: 'fill:none;stroke:#1a9a4a;stroke-width:2' });
        const ex = cx + rr * Math.cos(a1), ey = cy + rr * Math.sin(a1), ta = a1 - sgn * Math.PI / 2;
        arrow(s, ex - 4 * Math.cos(ta), ey - 4 * Math.sin(ta), ex, ey, '#1a9a4a', 2);
        s.txt(cx + (rr + 12) * Math.cos(a1), cy + (rr + 12) * Math.sin(a1) + 4, 'Ω', 11, 'middle', '#1a9a4a', 700);
      } else if (!st.hideP) s.txt(150, 180, T(STR.noL), 10, 'middle', '#b4521f', 700);
    }
  }
  function roInertia() {
    const t = st.phase === 'ready' ? '–' : N(st.tRun, 2) + ' s';
    return T(STR.roI).replace('{d}', st.d).replace('{I}', N(inertI(st.d), 4)).replace('{t}', t);
  }
  function update() {
    const show = (c, on) => { c.style.display = on ? '' : 'none'; };
    const m = st.mode;
    show(ctl.r2.el, m === 'torque' && !locked('r2')); show(ctl.al.el, m === 'torque' && !locked('al'));
    show(ctl.d.el, m === 'inertia' && !locked('d')); show(rowI, m === 'inertia' && !locked('run'));
    show(ctl.dS.el, m === 'spin' && !locked('dS')); show(rowS, m === 'spin' && !locked('push'));
    show(ctl.f.el, m === 'gyro' && !locked('f')); show(ctl.dir.el, m === 'gyro' && !locked('dir')); show(rowG, m === 'gyro' && !locked('go'));
    ctl.r2.set(st.r2); ctl.al.set(st.al); ctl.d.set(st.d); ctl.dS.set(st.dS); ctl.f.set(st.f); ctl.dir.set(st.dir); Object.values(ctl).forEach(c => c.relabel());
    bRun.textContent = T(STR.run); bAgain.textContent = T(STR.again); bRun.disabled = st.phase !== 'ready'; bAgain.disabled = st.phase === 'ready';
    bPush.textContent = T(st.spin ? STR.stop : STR.push);
    bGo.textContent = T(STR.go); bHold.textContent = T(STR.hold); bGo.disabled = st.gphase !== 'hold'; bHold.disabled = st.gphase === 'hold';
    let ro = '';
    if (m === 'torque') {
      see(`F:${st.r2}:${st.al}`);
      ro = T(STR.roT).replace('{r}', st.r2).replace('{a}', st.al).replace('{h}', st.hideF ? '?' : N(st.r2 * Math.sin(st.al * Math.PI / 180), 1)).replace('{F}', st.hideF ? '?' : N(forceF(st.r2, st.al), 2) + ' N');
    } else if (m === 'inertia') ro = roInertia();
    else if (m === 'spin') {
      const w = omega(), I = spinI(st.dS);
      if (st.spin) see('w:' + Math.round(st.dS * 10));
      ro = T(STR.roS).replace('{d}', N(st.dS, 1)).replace('{I}', N(I, 2)).replace('{w}', N(w, 2)).replace('{L}', N(st.spin ? st.L : 0, 2)).replace('{E}', st.hideE ? '?' : N(0.5 * I * w * w, 1));
    } else {
      const L = IW * 2 * Math.PI * st.f;
      const p = st.hideP ? '…' : st.f > 0 ? T(STR.prec).replace('{W}', N(precW(st.f), 2)).replace('{T}', N(2 * Math.PI / precW(st.f), 1)).replace('{s}', T(st.dir > 0 ? STR.ccw : STR.cw)) : T(STR.noL);
      ro = T(STR.roG).replace('{f}', st.f).replace('{L}', N(L, 2)).replace('{p}', p);
    }
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  let drawTimer = null;
  return {
    get state() { return st; },
    mount(stage, controls, a) {
      build(stage, controls); update(); api = a; loop();
      drawTimer = setInterval(() => { if (!svg.isConnected) { clearInterval(drawTimer); return; } if ((st.mode === 'gyro' && st.gphase === 'free') || (st.mode === 'spin' && st.spin)) draw(); }, 120);
    },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'r2', 'al', 'd', 'dS', 'f', 'dir'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if ('recs' in cfg) st.recs = cfg.recs.slice();
      if ('d' in cfg || 'mode' in cfg) { st.phase = 'ready'; st.tRun = 0; }
      if ('spin' in cfg) { st.spin = !!cfg.spin; st.L = st.spin ? spinI(st.dS) * 1.5 : 0; }
      if (cfg.hold || 'f' in cfg || 'dir' in cfg) { st.gphase = 'hold'; st.tFree = 0; st.tilt = 0; st.prec = 0; }
      st.hideF = !!cfg.hideF; st.hideE = !!cfg.hideE; st.hideP = !!cfg.hideP;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update(); loop();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.15, 2.7), target: V(0, 0.6, 0), fov: 34, minDistance: 1.2, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const woodM = std(0xc89c64), darkM = std(0x3a3f46), metalM = std(0xb8bcc2, { metalness: 0.7, roughness: 0.3 }), brassM = std(0xc9a13a, { metalness: 0.6, roughness: 0.35 });
  const ball = new THREE.SphereGeometry(1, 18, 12);
  const up = V(0, 1, 0);
  const at = (m, o) => { if (o.position) m.position.copy(o.position); if (o.rotation) m.rotation.copy(o.rotation); if (o.scale) m.scale.copy(o.scale); return m; };
  function rod(a, b, r, mat, parent) {
    const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 12), mat);
    m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(1, d.length(), 1); m.quaternion.setFromUnitVectors(up, d.clone().normalize()); parent.add(m); return m;
  }
  function setRod(m, a, b) { const d = b.clone().sub(a); m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(1, Math.max(1e-4, d.length()), 1); m.quaternion.setFromUnitVectors(up, d.clone().normalize()); }
  const groups = { torque: new THREE.Group(), inertia: new THREE.Group(), spin: new THREE.Group(), gyro: new THREE.Group() };
  Object.values(groups).forEach(g => scene.add(g));

  // ---- torque disc (1 cm = 0.02)
  const TG = groups.torque, DY = 0.72, K = 0.02;
  TG.add(at(new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.45), woodM), { position: V(0, 0.025, -0.05) }));
  TG.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.07, DY, 0.06), darkM), { position: V(0, DY / 2 + 0.03, -0.1) }));
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(20 * K, 20 * K, 0.025, 64), std(0xf0e0c2)); disc.rotation.x = Math.PI / 2; disc.position.set(0, DY, -0.05); TG.add(disc);
  const holeM = std(0x5a4024), holeHi = std(0xd0632c), holes = {};
  [-20, -15, -10, -5, 5, 10, 15, 20].forEach(c => { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.004, 12), holeM); h.rotation.x = Math.PI / 2; h.position.set(c * K, DY, -0.036); TG.add(h); holes[c] = h; });
  [0, 1, 2, 3].forEach(i => { const r = new THREE.Mesh(new THREE.TorusGeometry((5 + 5 * i) * K, 0.0015, 6, 64), std(0xa8865a)); r.position.set(0, DY, -0.036); TG.add(r); });
  TG.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.05, 16), metalM), { position: V(0, DY, -0.03), rotation: new THREE.Euler(Math.PI / 2, 0, 0) }));
  rod(V(-10 * K, DY, -0.03), V(-10 * K, 0.36, -0.03), 0.0025, std(0x777777), TG);
  const wt = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.1, 24), brassM); wt.position.set(-10 * K, 0.31, -0.03); TG.add(wt);
  const labW = bench.label(V(-10 * K, 0.24, -0.03), { offset: V(0, -0.04, 0) });
  const meter = new THREE.Group(); TG.add(meter);
  rod(V(0, 0, 0), V(0.06, 0, 0), 0.0025, std(0x777777), meter);
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.26, 18), std(0xe8eef2, { transparent: true, opacity: 0.6 })); tube.rotation.z = -Math.PI / 2; tube.position.set(0.19, 0, 0); meter.add(tube);
  const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 10), std(0xd0632c)); plunger.rotation.z = -Math.PI / 2; plunger.position.set(0.14, 0, 0); meter.add(plunger);
  const ringM = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.004, 8, 20), metalM); ringM.position.set(0.34, 0, 0); meter.add(ringM);
  const meterTip = V(0.36, 0, 0), labF = bench.label(V(0, 0, 0), { offset: V(0.04, 0.05, 0) });
  const loaM = new THREE.LineDashedMaterial({ color: 0xb4521f, dashSize: 0.02, gapSize: 0.015 });
  const loaGeo = new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(1, 0, 0)]); const loa = new THREE.Line(loaGeo, loaM); TG.add(loa);
  const armM = std(0x1a9a4a, { emissive: 0x0a4a20, emissiveIntensity: 0.4 }); const arm = rod(V(0, 0, 0), V(0.1, 0, 0), 0.004, armM, TG);

  // ---- rotor with falling weight (1 cm = 0.02 for the rotor)
  const IG = groups.inertia, RY = 0.92;
  IG.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.4), darkM), { position: V(-0.15, 0.025, 0) }));
  rod(V(-0.15, 0.05, 0), V(-0.15, RY - 0.06, 0), 0.025, darkM, IG);
  const rotor = new THREE.Group(); rotor.position.set(-0.15, RY, 0); IG.add(rotor);
  rotor.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 32), metalM), { position: V(0, -0.04, 0) }));
  rod(V(-0.5, 0.02, 0), V(0.5, 0.02, 0), 0.008, metalM, rotor);
  const masses = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.07, 24), brassM); m.position.set(s * 0.2, 0.02, 0); rotor.add(m); return m; });
  rotor.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.06), std(0xd0632c)), { position: V(0.48, 0.045, 0) }));
  const PX = 0.6, PY = RY - 0.04;
  rod(V(PX + 0.03, 0.05, -0.05), V(PX + 0.03, PY, -0.05), 0.012, darkM, IG);
  IG.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.04, 0.2), darkM), { position: V(PX + 0.03, 0.02, -0.05) }));
  const pulley = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.015, 24), metalM); pulley.rotation.x = Math.PI / 2; pulley.position.set(PX, PY - 0.035, 0); IG.add(pulley);
  const thM = std(0x444444);
  rod(V(-0.15, PY, 0.0), V(PX, PY, 0), 0.0022, thM, IG);
  const thDown = rod(V(PX + 0.035, PY - 0.035, 0), V(PX + 0.035, 0.6, 0), 0.0022, thM, IG);
  const fw = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.07, 20), brassM); IG.add(fw);
  IG.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 0.12), std(0x9a7a50)), { position: V(PX + 0.035, 0.01, 0) }));
  const Y_TOP = 0.75, Y_BOT = 0.075;
  const labT = bench.label(V(PX + 0.035, 0, 0), { offset: V(0.12, 0, 0) });

  // ---- swivel chair with person (1 m = 0.75)
  const SG = groups.spin, SEAT = 0.42;
  SG.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.04, 32), darkM), { position: V(0, 0.02, 0) }));
  rod(V(0, 0.04, 0), V(0, SEAT - 0.03, 0), 0.025, metalM, SG);
  const person = new THREE.Group(); SG.add(person);
  person.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 32), std(0x2f6fae)), { position: V(0, SEAT, 0) }));
  const skin = std(0xe8c4a0), shirt = std(0xd0632c), pants = std(0x3a4a6a);
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.42, 18), shirt); torso.position.set(0, SEAT + 0.24, 0); person.add(torso);
  const head = new THREE.Mesh(ball, skin); head.scale.setScalar(0.085); head.position.set(0, SEAT + 0.56, 0); person.add(head);
  [-1, 1].forEach(s => { rod(V(0.07 * s, SEAT + 0.04, 0), V(0.08 * s, SEAT + 0.05, 0.3), 0.045, pants, person); rod(V(0.08 * s, SEAT + 0.05, 0.3), V(0.08 * s, 0.07, 0.32), 0.04, pants, person); });
  const SH = SEAT + 0.4, LA = 0.24;
  const arms = [-1, 1].map(s => {
    const up1 = rod(V(0, 0, 0), V(0, 0.1, 0), 0.03, shirt, person), lo1 = rod(V(0, 0, 0), V(0, 0.1, 0), 0.026, skin, person);
    const db = new THREE.Group(); person.add(db);
    rod(V(0, -0.07, 0), V(0, 0.07, 0), 0.012, metalM, db);
    [-0.07, 0.07].forEach(y => db.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.035, 20), darkM), { position: V(0, y, 0) })));
    return { s, up1, lo1, db };
  });
  const labS = bench.label(V(0, SEAT + 0.75, 0), { offset: V(0, 0, 0) });

  // ---- gyroscope (1 m = 1.5)
  const GG = groups.gyro, PIV = 0.78, DW = 0.3, RW = 0.45;
  GG.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 32), darkM), { position: V(0, 0.02, 0) }));
  rod(V(0, 0.04, 0), V(0, PIV - 0.02, 0), 0.02, darkM, GG);
  GG.add(at(new THREE.Mesh(ball, metalM), { position: V(0, PIV, 0), scale: V(0.025, 0.025, 0.025) }));
  const precG = new THREE.Group(); precG.position.set(0, PIV, 0); GG.add(precG);
  const tiltG = new THREE.Group(); precG.add(tiltG);
  rod(V(-0.06, 0, 0), V(DW + 0.08, 0, 0), 0.012, metalM, tiltG);
  const wheel = new THREE.Group(); wheel.position.set(DW, 0, 0); tiltG.add(wheel);
  const tyre = new THREE.Mesh(new THREE.TorusGeometry(RW, 0.03, 12, 64), std(0x2b2b2b)); tyre.rotation.y = Math.PI / 2; wheel.add(tyre);
  const rimT = new THREE.Mesh(new THREE.TorusGeometry(RW - 0.03, 0.012, 8, 64), metalM); rimT.rotation.y = Math.PI / 2; wheel.add(rimT);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; rod(V(0, 0, 0), V(0, Math.cos(a) * (RW - 0.03), Math.sin(a) * (RW - 0.03)), 0.003, metalM, wheel); }
  wheel.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.06, 0.06), std(0xd0632c)), { position: V(0, RW - 0.06, 0) }));
  wheel.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 16), metalM), { rotation: new THREE.Euler(0, 0, Math.PI / 2) }));
  const arrL = new THREE.ArrowHelper(V(1, 0, 0), V(DW + 0.05, 0, 0), 0.3, 0x2f6fae, 0.07, 0.045); tiltG.add(arrL);
  const arrM = new THREE.ArrowHelper(V(0, 0, -1), V(DW + 0.05, 0, 0), 0.3, 0xd0632c, 0.07, 0.045); tiltG.add(arrM);
  const labGL = bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }), labGM = bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) });

  const tmp = V(0, 0, 0);
  bench.onFrame(() => {
    const st = flat.state, m = st.mode;
    Object.entries(groups).forEach(([k, g]) => { g.visible = k === m; });
    labW.show(m === 'torque'); labF.show(m === 'torque'); labT.show(m === 'inertia'); labS.show(m === 'spin'); labGL.show(m === 'gyro' && st.f > 0); labGM.show(m === 'gyro' && st.f > 0);
    if (m === 'torque') {
      const a = st.al * Math.PI / 180, dir = V(Math.cos(a), -Math.sin(a), 0), P = V(st.r2 * K, DY, -0.02);
      meter.position.copy(P); meter.quaternion.setFromUnitVectors(V(1, 0, 0), dir);
      Object.entries(holes).forEach(([c, h]) => h.material = (+c === st.r2 ? holeHi : holeM));
      labW.text = '200 g'; labF.text = 'F = ' + (st.hideF ? '?' : N(forceF(st.r2, st.al), 2) + ' N');
      labF.retarget(tmp.copy(meterTip).applyQuaternion(meter.quaternion).add(P).clone());
      const s0 = -st.r2 * K * dir.x, foot = P.clone().addScaledVector(dir, s0);
      loa.geometry.setFromPoints([foot.clone().addScaledVector(dir, -0.08), P.clone().addScaledVector(dir, 0.42)]); loa.computeLineDistances();
      setRod(arm, V(0, DY, -0.018), V(foot.x, foot.y, -0.018));
    } else if (m === 'inertia') {
      const tf = tFall(st.d), t = st.phase === 'ready' ? 0 : st.tRun, sFall = 0.5 * Math.min(1, (t / tf) ** 2);
      masses.forEach((mm, i) => mm.position.x = (i ? 1 : -1) * st.d * 0.02);
      rotor.rotation.y = -(sFall / 0.03);
      const y = Y_TOP - (Y_TOP - Y_BOT) * sFall / 0.5;
      fw.position.set(PX + 0.035, y, 0); setRod(thDown, V(PX + 0.035, PY - 0.035, 0), V(PX + 0.035, y + 0.035, 0));
      labT.retarget(V(PX + 0.035, y, 0)); labT.text = 't = ' + (st.phase === 'ready' ? '0,00' : N(st.tRun, 2)) + ' s';
    } else if (m === 'spin') {
      person.rotation.y = st.phi;
      const hx = 0.16 + 0.75 * (st.dS - 0.2), hz = 0.16 * (1 - (st.dS - 0.2) / 0.6);
      arms.forEach(({ s, up1, lo1, db }) => {
        const S = V(0.13 * s, SH, 0), Hh = V(hx * s, SH - 0.02, hz), mid = S.clone().add(Hh).multiplyScalar(0.5), D = Hh.clone().sub(S), half = D.length() / 2;
        const off = Math.sqrt(Math.max(0, LA * LA - half * half)), perp = new THREE.Vector3().crossVectors(D, up).normalize(); if (perp.z < 0) perp.negate();
        const E = mid.addScaledVector(perp, off * 0.8).add(V(0, -off * 0.6, 0));
        setRod(up1, S, E); setRod(lo1, E, Hh); db.position.copy(Hh);
      });
      labS.text = 'ω = ' + N(st.spin ? st.L / spinI(st.dS) : 0, 2) + ' 1/s';
    } else {
      precG.rotation.y = st.prec; tiltG.rotation.z = st.tilt; wheel.rotation.x = st.psi;
      const on = st.f > 0;
      arrL.visible = arrM.visible = on;
      if (on) {
        const lL = 0.12 + 0.04 * st.f;
        arrL.setDirection(V(st.dir, 0, 0)); arrL.position.set(DW + (st.dir > 0 ? 0.06 : -0.06), 0, 0); arrL.setLength(lL, 0.07, 0.045);
        arrM.position.set(DW, 0, 0); arrM.setDirection(V(0, 0, -1)); arrM.setLength(0.28, 0.07, 0.045);
        tiltG.updateMatrixWorld(true);
        labGL.retarget(V(DW + (st.dir > 0 ? 0.06 + lL : -0.06 - lL), 0, 0).applyMatrix4(tiltG.matrixWorld)); labGL.text = 'L';
        labGM.retarget(V(DW, 0, -0.3).applyMatrix4(tiltG.matrixWorld)); labGM.text = 'M';
      }
    }
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.rot3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
