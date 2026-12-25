/* Komplexe Zahlen im Raum (ES module).
   Gauss plane lies flat on a plinth: Re → world +x, Im → world −z, 1 unit = 0.16 (range −4 … 4).
   mode 'plane': z = a + b·i (a, b: −4 … 4, step 0.5) as point + arrow (red). sum: w = c + d·i (blue) and z + w (purple, parallelogram).
                 conj: z̄ = a − b·i (grey), mirror image at the real axis.
   mode 'mult' : z = a + b·i (a, b: −2 … 2, step 0.5), w = r·(cos φ + i·sin φ) (r 0.5 … 2 step 0.25, φ 0 … 345° step 15°), product z·w (purple)
                 with the arcs for arg z and φ. pow: instead the powers w¹ … wⁿ (n = 1 … 12) as a chain of points (polygon / spiral).
   mode 'euler': e^(it) = cos t + i·sin t with t = k·π/12 (k = 0 … 48): a helix along the t axis (Re → world z, Im → world y).
                 proj: its shadows on the floor (cos t) and on the back wall (sin t).
   mode 'land' : the modulus landscape |f(z)| over −2 ≤ x, y ≤ 2 (height 0.5·(1 − e^(−|f|/2)), so zeros touch the floor), coloured by arg f(z).
                 poly: 'q1' z² + 1 · 'q2' z² − 2z + 2 · 'q3' z³ − 1 · 'q4' z⁴ + 4. Probe z = x + y·i (step 0.05).
   apply(cfg) keys: mode, a, b, c, d, sum, conj, r, phi, n, pow, k, proj, poly, x, y, hide, reset, locked
   seen: plane 'z:<a>:<b>' · 'zw:<a>:<b>:<c>:<d>' (sum on) · 'cj:<a>:<b>' (conj on)
         mult  'm:<a>:<b>:<r>:<phi>' · 'pw:<r>:<phi>:<n>' (pow on) · 'one:<r>:<phi>:<n>' (pow on, wⁿ = 1 within 1e−9)
         euler 'e:<k>' · 'proj' · land 'l:<poly>:<x>:<y>' · 'root:<poly>:<j>' (probe within 0.04 of root j) · 'all:<poly>' (all roots found).
   Registers window.Sims.complex3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
import { sprite, rod, arrow } from '../../vektoren/sims/coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
/* ---------- complex helpers ---------- */
const cmul = (p, q) => [p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0]];
const cabs = p => Math.hypot(p[0], p[1]);
const deg = p => { let a = Math.atan2(p[1], p[0]) * 180 / Math.PI; if (a < 0) a += 360; return a; };
export const POLY = { // coefficients from the highest power down
  q1: { c: [[1, 0], [0, 0], [1, 0]], roots: [[0, 1], [0, -1]], tx: 'z² + 1' },
  q2: { c: [[1, 0], [-2, 0], [2, 0]], roots: [[1, 1], [1, -1]], tx: 'z² − 2z + 2' },
  q3: { c: [[1, 0], [0, 0], [0, 0], [-1, 0]], roots: [[1, 0], [-0.5, Math.sqrt(3) / 2], [-0.5, -Math.sqrt(3) / 2]], tx: 'z³ − 1' },
  q4: { c: [[1, 0], [0, 0], [0, 0], [0, 0], [4, 0]], roots: [[1, 1], [-1, 1], [-1, -1], [1, -1]], tx: 'z⁴ + 4' }
};
export const fval = (poly, z) => { let r = [0, 0]; POLY[poly].c.forEach(k => { r = cmul(r, z); r = [r[0] + k[0], r[1] + k[1]]; }); return r; };
const clean = (x, d) => { const v = +x.toFixed(d); return Math.abs(v) < Math.pow(10, -d) / 2 ? 0 : v; };
/** "3 − 2i", "−i", "0", "1,5 + 0,87i" */
export function fmtC(re, im, d = 2) {
  re = clean(re, d); im = clean(im, d); const nf = v => N(Math.abs(v), Number.isInteger(v) ? 0 : d).replace(/([.,]\d*?)0+$/, '$1').replace(/[.,]$/, '');
  const ip = Math.abs(im) === 1 ? 'i' : nf(im) + 'i';
  if (im === 0) return (re < 0 ? '−' : '') + nf(re);
  if (re === 0) return (im < 0 ? '−' : '') + ip;
  return (re < 0 ? '−' : '') + nf(re) + (im < 0 ? ' − ' : ' + ') + ip;
}
/** k·π/12 as a fraction: 0, π/12, π/6, π/4, …, 2π */
export function fmtPi(k) {
  if (k === 0) return '0'; let g = 12, a = k; const gcd = (x, y) => y ? gcd(y, x % y) : x; const q = gcd(a, g); a /= q; g /= q;
  return (a === 1 ? '' : a) + 'π' + (g === 1 ? '' : '/' + g);
}
const fmtDeg = a => N(Math.round(a * 10) / 10, Number.isInteger(Math.round(a * 10) / 10) ? 0 : 1) + '°';

const STR = {
  a: L3('Realteil a von z', 'z 的实部 a', 'Real part a of z'), b: L3('Imaginärteil b von z', 'z 的虚部 b', 'Imaginary part b of z'),
  c: L3('Realteil c von w', 'w 的实部 c', 'Real part c of w'), d: L3('Imaginärteil d von w', 'w 的虚部 d', 'Imaginary part d of w'),
  sum: L3('w und die Summe z + w zeigen', '显示 w 和 z + w', 'Show w and the sum z + w'), conj: L3('konjugierte Zahl z̄ zeigen', '显示共轭复数 z̄', 'Show the conjugate z̄'),
  r: L3('Betrag r von w', 'w 的模 r', 'Modulus r of w'), phi: L3('Winkel φ von w', 'w 的辐角 φ', 'Angle φ of w'),
  pow: L3('Potenzen w, w², …, wⁿ zeigen', '显示幂 w, w², …, wⁿ', 'Show the powers w, w², …, wⁿ'), n: L3('höchste Potenz n', '最高次数 n', 'Highest power n'),
  k: L3('Parameter t', '参数 t', 'Parameter t'), proj: L3('Schatten auf Boden und Rückwand', '地面和后墙上的影子', 'Shadows on floor and back wall'),
  poly: L3('Polynom f(z)', '多项式 f(z)', 'Polynomial f(z)'), x: L3('Realteil x der Sonde', '探针的实部 x', 'Real part x of the probe'), y: L3('Imaginärteil y der Sonde', '探针的虚部 y', 'Imaginary part y of the probe'),
  roZ: L3('z = {z} · |z| = {abs} · arg z = {arg}', 'z = {z} · |z| = {abs} · arg z = {arg}', 'z = {z} · |z| = {abs} · arg z = {arg}'),
  roSum: L3(' · w = {w} · z + w = {s}', ' · w = {w} · z + w = {s}', ' · w = {w} · z + w = {s}'),
  roCj: L3(' · z̄ = {cj} · z · z̄ = {zz}', ' · z̄ = {cj} · z · z̄ = {zz}', ' · z̄ = {cj} · z · z̄ = {zz}'),
  roM: L3('z = {z} (|z| = {az}, arg z = {gz}) · w = {w} (r = {r}, φ = {phi}) · z · w = {p} (|z·w| = {ap}, arg = {gp})', 'z = {z}（|z| = {az}，arg z = {gz}）· w = {w}（r = {r}，φ = {phi}）· z · w = {p}（|z·w| = {ap}，arg = {gp}）', 'z = {z} (|z| = {az}, arg z = {gz}) · w = {w} (r = {r}, φ = {phi}) · z · w = {p} (|z·w| = {ap}, arg = {gp})'),
  roP: L3('w = {w} (r = {r}, φ = {phi}) · wⁿ = {wn} (Betrag {an}, Winkel {gn})', 'w = {w}（r = {r}，φ = {phi}）· wⁿ = {wn}（模 {an}，辐角 {gn}）', 'w = {w} (r = {r}, φ = {phi}) · wⁿ = {wn} (modulus {an}, angle {gn})'),
  roE: L3('t = {t} ≈ {tv} · e^(it) = cos t + i·sin t = {e}', 't = {t} ≈ {tv} · e^(it) = cos t + i·sin t = {e}', 't = {t} ≈ {tv} · e^(it) = cos t + i·sin t = {e}'),
  roL: L3('f(z) = {f} · z = {z} · f(z) = {v} · |f(z)| = {a}', 'f(z) = {f} · z = {z} · f(z) = {v} · |f(z)| = {a}', 'f(z) = {f} · z = {z} · f(z) = {v} · |f(z)| = {a}'),
  roRoot: L3(' · Nullstelle gefunden ({k} von {n})', ' · 找到零点（{k} / {n}）', ' · zero found ({k} of {n})'),
  tPlane: L3('Gaußsche Zahlenebene', '复平面（高斯平面）', 'Gauss plane'), tPow: L3('Potenzen von w', 'w 的幂', 'Powers of w'),
  tE: L3('Schatten der Schraube: cos t (blau) und sin t (rot)', '螺旋线的影子：cos t（蓝）和 sin t（红）', 'Shadows of the helix: cos t (blue) and sin t (red)'),
  tL: L3('Draufsicht: Farbe = Winkel von f(z), dunkel = |f| klein', '俯视图：颜色 = f(z) 的辐角，暗 = |f| 小', 'Top view: colour = angle of f(z), dark = |f| small'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
const RED = '#c44832', BLUE = '#2f6fae', PURP = '#7b4fb3', GREY = '#8a8f8c';

function makeFlat(init) {
  const st = Object.assign({ mode: 'plane', a: 3, b: 2, c: 1, d: -1, sum: false, conj: false, r: 1, phi: 90, n: 4, pow: false, k: 0, proj: false, poly: 'q1', x: 0.5, y: 0.5, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt, dd = 2) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = +(Math.round(v / step) * step).toFixed(dd); }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    const num = v => N(v, Number.isInteger(v) ? 0 : 2).replace(/([.,]\d*?)0+$/, '$1').replace(/[.,]$/, '');
    const sgnN = v => (v < 0 ? '−' : '') + num(Math.abs(v));
    ctl.a = sl('a', -4, 4, 0.5, sgnN); ctl.b = sl('b', -4, 4, 0.5, sgnN);
    ctl.c = sl('c', -4, 4, 0.5, sgnN); ctl.d = sl('d', -4, 4, 0.5, sgnN);
    ctl.sum = tg('sum'); ctl.conj = tg('conj');
    ctl.r = sl('r', 0.5, 2, 0.25, num); ctl.phi = sl('phi', 0, 345, 15, v => v + '°', 0);
    ctl.pow = tg('pow'); ctl.n = sl('n', 1, 12, 1, v => String(v), 0);
    ctl.k = sl('k', 0, 48, 1, v => fmtPi(v), 0); ctl.proj = tg('proj');
    ctl.poly = Controls.segmented({ label: () => T(STR.poly), value: st.poly, options: Object.keys(POLY).map(k => ({ value: k, label: () => POLY[k].tx })), onChange: guard('poly', v => { st.poly = v; }) });
    ctl.x = sl('x', -2, 2, 0.05, sgnN); ctl.y = sl('y', -2, 2, 0.05, sgnN);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  function visible(k) {
    const M = st.mode;
    if (M === 'plane') return ['a', 'b', 'sum', 'conj'].includes(k) || (st.sum && ['c', 'd'].includes(k));
    if (M === 'mult') return st.pow ? ['pow', 'r', 'phi', 'n'].includes(k) : ['a', 'b', 'r', 'phi', 'pow'].includes(k);
    if (M === 'euler') return ['k', 'proj'].includes(k);
    return ['poly', 'x', 'y'].includes(k);
  }
  function update() {
    const M = st.mode;
    if (M === 'mult') { st.a = Math.max(-2, Math.min(2, st.a)); st.b = Math.max(-2, Math.min(2, st.b)); }
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = visible(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    ctl.a.el.querySelector('input').min = M === 'mult' ? -2 : -4; ctl.a.el.querySelector('input').max = M === 'mult' ? 2 : 4;
    ctl.b.el.querySelector('input').min = M === 'mult' ? -2 : -4; ctl.b.el.querySelector('input').max = M === 'mult' ? 2 : 4;
    ctl.a.set(st.a); ctl.b.set(st.b);
    let ro = '';
    if (M === 'plane') {
      const z = [st.a, st.b]; see(`z:${st.a}:${st.b}`);
      ro = T(STR.roZ).replace('{z}', fmtC(st.a, st.b)).replace('{abs}', N(cabs(z), Number.isInteger(cabs(z)) ? 0 : 2)).replace('{arg}', cabs(z) ? fmtDeg(deg(z)) : '–');
      if (st.sum) { see(`zw:${st.a}:${st.b}:${st.c}:${st.d}`); ro += T(STR.roSum).replace('{w}', fmtC(st.c, st.d)).replace('{s}', fmtC(st.a + st.c, st.b + st.d)); }
      if (st.conj) { see(`cj:${st.a}:${st.b}`); ro += T(STR.roCj).replace('{cj}', fmtC(st.a, -st.b)).replace('{zz}', N(st.a * st.a + st.b * st.b, Number.isInteger(st.a * st.a + st.b * st.b) ? 0 : 2)); }
    } else if (M === 'mult') {
      const w = [st.r * Math.cos(st.phi * Math.PI / 180), st.r * Math.sin(st.phi * Math.PI / 180)];
      if (!st.pow) { const z = [st.a, st.b], p = cmul(z, w); see(`m:${st.a}:${st.b}:${st.r}:${st.phi}`);
        ro = T(STR.roM).replace('{z}', fmtC(st.a, st.b)).replace('{az}', N(cabs(z), 2)).replace('{gz}', cabs(z) ? fmtDeg(deg(z)) : '–').replace('{w}', fmtC(w[0], w[1])).replace('{r}', N(st.r, 2)).replace('{phi}', st.phi + '°')
          .replace('{p}', fmtC(p[0], p[1])).replace('{ap}', N(cabs(p), 2)).replace('{gp}', cabs(p) > 1e-9 ? fmtDeg(deg(p)) : '–'); }
      else { let p = [1, 0]; for (let i = 0; i < st.n; i++) p = cmul(p, w); see(`pw:${st.r}:${st.phi}:${st.n}`); if (Math.abs(p[0] - 1) < 1e-9 && Math.abs(p[1]) < 1e-9) see(`one:${st.r}:${st.phi}:${st.n}`);
        ro = T(STR.roP).replace('{w}', fmtC(w[0], w[1])).replace('{r}', N(st.r, 2)).replace('{phi}', st.phi + '°').replace('{wn}', fmtC(p[0], p[1])).replace('{an}', N(cabs(p), 2)).replace('{gn}', fmtDeg(deg(p))); }
    } else if (M === 'euler') {
      const t = st.k * Math.PI / 12; see(`e:${st.k}`); if (st.proj) see('proj');
      ro = T(STR.roE).replace('{t}', fmtPi(st.k)).replace('{tv}', N(t, 2)).replace('{e}', fmtC(Math.cos(t), Math.sin(t)));
    } else {
      const z = [st.x, st.y], v = fval(st.poly, z), R = POLY[st.poly].roots; see(`l:${st.poly}:${st.x}:${st.y}`);
      ro = T(STR.roL).replace('{f}', POLY[st.poly].tx).replace('{z}', fmtC(st.x, st.y)).replace('{v}', fmtC(v[0], v[1])).replace('{a}', N(cabs(v), 3));
      R.forEach((q, j) => { if (Math.hypot(q[0] - st.x, q[1] - st.y) <= 0.04) see(`root:${st.poly}:${j}`); });
      const found = R.filter((q, j) => st.seen.includes(`root:${st.poly}:${j}`)).length; if (found === R.length) see('all:' + st.poly);
      if (R.some(q => Math.hypot(q[0] - st.x, q[1] - st.y) <= 0.04)) ro += T(STR.roRoot).replace('{k}', found).replace('{n}', R.length);
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 190'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const arr = (x1, y1, x2, y2, col, dash) => { if (Math.hypot(x2 - x1, y2 - y1) < 1) return; const a = Math.atan2(y2 - y1, x2 - x1), h = 7;
      line(x1, y1, x2 - Math.cos(a) * h * 0.7, y2 - Math.sin(a) * h * 0.7, `stroke:${col};stroke-width:2${dash ? ';stroke-dasharray:4 3' : ''}`);
      s.el('path', { d: `M${x2},${y2} L${x2 - h * Math.cos(a - 0.4)},${y2 - h * Math.sin(a - 0.4)} L${x2 - h * Math.cos(a + 0.4)},${y2 - h * Math.sin(a + 0.4)} Z`, style: `fill:${col}` }); };
    if (M === 'plane' || M === 'mult') {
      const sc = 20, cx = 170, cy = 100, X = a => cx + a * sc, Y = b => cy - b * sc;
      s.txt(8, 14, T(st.pow && M === 'mult' ? STR.tPow : STR.tPlane), 9.5, 'start', 'var(--muted)', 600);
      for (let k = -4; k <= 4; k++) { line(X(k), Y(-4), X(k), Y(4), 'stroke:var(--muted);opacity:0.18'); line(X(-4), Y(k), X(4), Y(k), 'stroke:var(--muted);opacity:0.18'); }
      line(X(-4.3), cy, X(4.3), cy, 'stroke:var(--muted)'); line(cx, Y(-4.3), cx, Y(4.3), 'stroke:var(--muted)');
      s.txt(X(4.3), cy - 4, 'Re', 8, 'end', 'var(--muted)', 600); s.txt(cx + 4, Y(4.3) + 8, 'Im', 8, 'start', 'var(--muted)', 600);
      [-4, -2, 2, 4].forEach(k => { s.txt(X(k), cy + 10, String(k).replace('-', '−'), 7, 'middle', 'var(--muted)', 500); s.txt(cx - 3, Y(k) + 3, String(k).replace('-', '−') + 'i', 7, 'end', 'var(--muted)', 500); });
      if (M === 'plane') {
        if (st.conj) { arr(cx, cy, X(st.a), Y(-st.b), GREY, true); s.txt(X(st.a) + 6, Y(-st.b) + 4, 'z̄', 10, 'start', GREY, 700); }
        arr(cx, cy, X(st.a), Y(st.b), RED); s.txt(X(st.a) + 6, Y(st.b) - 4, 'z', 10, 'start', RED, 700);
        if (st.sum) { arr(cx, cy, X(st.c), Y(st.d), BLUE); s.txt(X(st.c) + 6, Y(st.d) - 4, 'w', 10, 'start', BLUE, 700);
          if (!st.hide) { arr(X(st.a), Y(st.b), X(st.a + st.c), Y(st.b + st.d), BLUE, true); arr(cx, cy, X(st.a + st.c), Y(st.b + st.d), PURP); s.txt(X(st.a + st.c) + 6, Y(st.b + st.d) - 4, 'z + w', 9, 'start', PURP, 700); } }
      } else {
        s.el('circle', { cx, cy, r: sc, style: 'fill:none;stroke:var(--muted);stroke-dasharray:2 3' });
        const w = [st.r * Math.cos(st.phi * Math.PI / 180), st.r * Math.sin(st.phi * Math.PI / 180)];
        if (!st.pow) { arr(cx, cy, X(st.a), Y(st.b), RED); s.txt(X(st.a) + 6, Y(st.b) - 4, 'z', 10, 'start', RED, 700); arr(cx, cy, X(w[0]), Y(w[1]), BLUE); s.txt(X(w[0]) + 6, Y(w[1]) - 4, 'w', 10, 'start', BLUE, 700);
          if (!st.hide) { const p = cmul([st.a, st.b], w); arr(cx, cy, X(p[0]), Y(p[1]), PURP); s.txt(X(p[0]) + 6, Y(p[1]) - 4, 'z·w', 9, 'start', PURP, 700); } }
        else { let p = [1, 0]; const P = [[X(1), Y(0)]]; for (let i = 1; i <= st.n; i++) { p = cmul(p, w); P.push([X(p[0]), Y(p[1])]); }
          if (!st.hide) { s.el('path', { d: P.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(''), style: `fill:none;stroke:${PURP};stroke-width:1.4` });
            let last = null; P.forEach((q, i) => { if (i) { s.el('circle', { cx: q[0], cy: q[1], r: 3, style: `fill:${PURP}` }); if (st.n <= 8 && (!last || Math.hypot(q[0] - last[0], q[1] - last[1]) > 22) && (last = q)) s.txt(q[0] + 5, q[1] - 4, i === 1 ? 'w' : 'w' + ['', '', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸'][i], 8, 'start', PURP, 700); } }); }
          s.el('circle', { cx: X(1), cy: Y(0), r: 3, style: 'fill:#222' }); s.txt(X(1) + 4, Y(0) + 10, '1', 8, 'start', '#222', 700); }
      }
    } else if (M === 'euler') {
      const noSin = st.hide && st.proj; s.txt(170, 14, noSin ? 'cos t' : T(STR.tE), 9, 'middle', 'var(--muted)', 600); const X = t => 30 + t / (4 * Math.PI) * 300, Y = v => 100 - v * 60;
      line(30, 100, 334, 100, 'stroke:var(--muted)'); line(30, 35, 30, 165, 'stroke:var(--muted)');
      [1, 2, 3, 4].forEach(k => { line(X(k * Math.PI), 97, X(k * Math.PI), 103, 'stroke:var(--muted)'); s.txt(X(k * Math.PI), 114, (k === 1 ? '' : k) + 'π', 8, 'middle', 'var(--muted)', 500); });
      s.txt(26, Y(1) + 3, '1', 8, 'end', 'var(--muted)', 500); s.txt(26, Y(-1) + 3, '−1', 8, 'end', 'var(--muted)', 500); s.txt(334, 94, 't', 9, 'end', 'var(--muted)', 600);
      (noSin ? ['cos'] : ['cos', 'sin']).forEach((f, i) => { let d = ''; for (let j = 0; j <= 120; j++) { const t = j / 120 * 4 * Math.PI; d += (j ? 'L' : 'M') + X(t).toFixed(1) + ',' + Y(Math[f](t)).toFixed(1); } s.el('path', { d, style: `fill:none;stroke:${i ? RED : BLUE};stroke-width:1.6` }); });
      const t = st.k * Math.PI / 12; line(X(t), 35, X(t), 165, 'stroke:#222;stroke-dasharray:3 3');
      if (!st.hide) { s.el('circle', { cx: X(t), cy: Y(Math.cos(t)), r: 3.5, style: `fill:${BLUE}` }); s.el('circle', { cx: X(t), cy: Y(Math.sin(t)), r: 3.5, style: `fill:${RED}` }); }
    } else {
      s.txt(170, 12, T(STR.tL), 8.5, 'middle', 'var(--muted)', 600); const n = 48, sz = 170 / n, x0 = 85, y0 = 18;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const z = [-2 + (i + 0.5) / n * 4, 2 - (j + 0.5) / n * 4], v = fval(st.poly, z), a = cabs(v), L = Math.round(18 + 52 * (1 - Math.exp(-a / 1.5)));
        s.el('rect', { x: (x0 + i * sz).toFixed(2), y: (y0 + j * sz).toFixed(2), width: (sz + 0.3).toFixed(2), height: (sz + 0.3).toFixed(2), style: `fill:hsl(${Math.round(deg(v))},70%,${L}%)` }); }
      const X = x => x0 + (x + 2) / 4 * 170, Y = y => y0 + (2 - y) / 4 * 170;
      line(X(-2), Y(0), X(2), Y(0), 'stroke:#fff;opacity:0.6'); line(X(0), Y(-2), X(0), Y(2), 'stroke:#fff;opacity:0.6');
      s.txt(X(2) + 4, Y(0) + 3, 'Re', 8, 'start', 'var(--muted)', 600); s.txt(X(0) + 4, Y(2) + 9, 'Im', 8, 'start', '#fff', 700);
      [-2, 2].forEach(k => { s.txt(X(k), Y(-2) + 9, String(k).replace('-', '−'), 7, 'middle', 'var(--muted)', 500); s.txt(X(-2) - 3, Y(k) + 3, String(k).replace('-', '−') + 'i', 7, 'end', 'var(--muted)', 500); });
      s.el('circle', { cx: X(st.x), cy: Y(st.y), r: 4, style: 'fill:none;stroke:#fff;stroke-width:2' }); s.el('circle', { cx: X(st.x), cy: Y(st.y), r: 4, style: 'fill:none;stroke:#222;stroke-width:1' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'a', 'b', 'c', 'd', 'sum', 'conj', 'r', 'phi', 'n', 'pow', 'k', 'proj', 'poly', 'x', 'y'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const S = 0.16, Y0 = 0.36, G = (a, b) => V3(a * S, Y0, -b * S); // Gauss plane
const LS = 0.34, LY = 0.04; // landscape: x, y scale, base height; height 0.5·(1 − e^(−|f|/2))
const CAM = { plane: [V3(0.2, 1.9, 1.6), V3(0, 0.25, -0.12)], mult: [V3(0.2, 1.9, 1.6), V3(0, 0.25, -0.12)], euler: [V3(0.45, 1.4, 2.0), V3(0, 0.42, -0.1)], land: [V3(0.75, 2.0, 1.55), V3(0, 0.12, -0.05)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.plane[0], target: CAM.plane[1], fov: 34, minDistance: 0.6, maxDistance: 7, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const Gr = { plane: new THREE.Group(), euler: new THREE.Group(), land: new THREE.Group() }; Object.values(Gr).forEach(g => scene.add(g));
  const col = h => new THREE.Color(h).getHex();
  /* Gauss plane (shared by plane and mult) */
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(9.6 * S, Y0 - 0.005, 9.6 * S), new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.9 })); plinth.position.y = (Y0 - 0.005) / 2; Gr.plane.add(plinth);
  const gm = new THREE.LineBasicMaterial({ color: 0x9aa5a0, transparent: true, opacity: 0.55 });
  for (let k = -4; k <= 4; k++) { Gr.plane.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([G(k, -4), G(k, 4)]), gm)); Gr.plane.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([G(-4, k), G(4, k)]), gm)); }
  Gr.plane.add(arrow(G(-4.6, 0), G(4.7, 0), 0x4c5a55, 0.006), arrow(G(0, -4.6), G(0, 4.7), 0x4c5a55, 0.006));
  const sRe = sprite('Re', '#4c5a55', 0.1); sRe.position.copy(G(4.75, 0)).add(V3(0.06, 0.04, 0)); const sIm = sprite('Im', '#4c5a55', 0.1); sIm.position.copy(G(0, 4.75)).add(V3(0.07, 0.04, 0)); Gr.plane.add(sRe, sIm);
  for (let k = -4; k <= 4; k++) { if (!k) continue; const t1 = sprite(String(k).replace('-', '−'), '#4c5a55', 0.07); t1.position.copy(G(k, 0)).add(V3(0, 0.03, 0.04)); const t2 = sprite(k === 1 ? 'i' : k === -1 ? '−i' : String(k).replace('-', '−') + 'i', '#4c5a55', 0.07); t2.position.copy(G(0, k)).add(V3(-0.06, 0.03, 0)); Gr.plane.add(t1, t2); }
  const unit = new THREE.Mesh(new THREE.TorusGeometry(S, 0.003, 6, 90), new THREE.MeshBasicMaterial({ color: 0x6b7570 })); unit.rotation.x = Math.PI / 2; unit.position.y = Y0 + 0.002; Gr.plane.add(unit);
  const dyn = new THREE.Group(); Gr.plane.add(dyn);
  const lab = {}; ['z', 'w', 's', 'c', 'p'].forEach(k => { lab[k] = bench.label(V3(0, 0, 0), { offset: V3(0, 0.05, 0), fixed: true }); });
  const dispose = g => { while (g.children.length) { const c = g.children.pop(); c.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) o.material.map.dispose(); if (o.material) o.material.dispose(); }); } };
  const ball = (p, c, r = 0.016) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshStandardMaterial({ color: c })); m.position.copy(p); return m; };
  const lift = p => p.clone().add(V3(0, 0.012, 0));
  /* euler */
  const EX = t => -0.95 + t / (4 * Math.PI) * 1.9, ER = 0.26, EY = 0.62, EF = 0.24, EW = -0.42; // t → x, radius, axis height, floor y, wall z
  const EP = t => V3(EX(t), EY + ER * Math.sin(t), ER * Math.cos(t));
  { const pts = []; for (let j = 0; j <= 480; j++) pts.push(EP(j / 480 * 4 * Math.PI)); Gr.euler.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 480, 0.006, 6), new THREE.MeshStandardMaterial({ color: 0x7b4fb3 }))); }
  Gr.euler.add(arrow(V3(-1.0, EY, 0), V3(1.05, EY, 0), 0x4c5a55, 0.006));
  const sT = sprite('t', '#4c5a55', 0.1); sT.position.set(1.1, EY + 0.04, 0); Gr.euler.add(sT);
  const eFloor = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.75), new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.9, side: THREE.DoubleSide })); eFloor.rotation.x = -Math.PI / 2; eFloor.position.set(0, EF - 0.002, -0.03); Gr.euler.add(eFloor);
  const eWall = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.75), new THREE.MeshStandardMaterial({ color: 0xeef2f4, roughness: 0.9, side: THREE.DoubleSide })); eWall.position.set(0, EY, EW - 0.002); Gr.euler.add(eWall);
  const shF = [], shW = []; for (let j = 0; j <= 240; j++) { const t = j / 240 * 4 * Math.PI; shF.push(V3(EX(t), EF, ER * Math.cos(t))); shW.push(V3(EX(t), EY + ER * Math.sin(t), EW)); }
  const cosL = new THREE.Line(new THREE.BufferGeometry().setFromPoints(shF), new THREE.LineBasicMaterial({ color: 0x2f6fae })), sinL = new THREE.Line(new THREE.BufferGeometry().setFromPoints(shW), new THREE.LineBasicMaterial({ color: 0xc44832 })); Gr.euler.add(cosL, sinL);
  const fAx = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V3(-1, EF, 0), V3(1.05, EF, 0)]), new THREE.LineBasicMaterial({ color: 0x9aa5a0 })), wAx = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V3(-1, EY, EW), V3(1.05, EY, EW)]), new THREE.LineBasicMaterial({ color: 0x9aa5a0 })); Gr.euler.add(fAx, wAx);
  const eRing = new THREE.Mesh(new THREE.TorusGeometry(ER, 0.003, 6, 90), new THREE.MeshBasicMaterial({ color: 0x9aa5a0 })); eRing.rotation.y = Math.PI / 2; eRing.position.set(EX(0), EY, 0); Gr.euler.add(eRing);
  const eTk = []; for (let k = 1; k <= 4; k++) { const sp = sprite((k === 1 ? '' : k) + 'π', '#4c5a55', 0.08); sp.position.set(EX(k * Math.PI), EY - 0.05, 0.03); Gr.euler.add(sp); eTk.push(sp); }
  const eLab = [['1', V3(EX(0) - 0.03, EY, ER + 0.05)], ['i', V3(EX(0) - 0.03, EY + ER + 0.05, 0)], ['−1', V3(EX(0) - 0.03, EY, -ER - 0.05)]].map(([t, p]) => { const sp = sprite(t, '#4c5a55', 0.08); sp.position.copy(p); Gr.euler.add(sp); return sp; });
  const eDyn = new THREE.Group(); Gr.euler.add(eDyn);
  /* landscape */
  const NS = 90, lGeo = new THREE.PlaneGeometry(4 * LS, 4 * LS, NS, NS); lGeo.rotateX(-Math.PI / 2); lGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(lGeo.attributes.position.count * 3), 3));
  const lMesh = new THREE.Mesh(lGeo, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); Gr.land.add(lMesh);
  const lBase = new THREE.Mesh(new THREE.BoxGeometry(4 * LS + 0.06, LY, 4 * LS + 0.06), new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.9 })); lBase.position.y = LY / 2 - 0.002; Gr.land.add(lBase);
  Gr.land.add(arrow(V3(-2.2 * LS, LY + 0.003, 0), V3(2.35 * LS, LY + 0.003, 0), 0x4c5a55, 0.005), arrow(V3(0, LY + 0.003, 2.2 * LS), V3(0, LY + 0.003, -2.35 * LS), 0x4c5a55, 0.005));
  const sRe2 = sprite('Re', '#4c5a55', 0.1); sRe2.position.set(2.45 * LS, LY + 0.04, 0); const sIm2 = sprite('Im', '#4c5a55', 0.1); sIm2.position.set(0.05, LY + 0.04, -2.45 * LS); Gr.land.add(sRe2, sIm2);
  const probe = ball(V3(0, 0, 0), 0xffffff, 0.03); probe.material.emissive = new THREE.Color(0x333333); Gr.land.add(probe);
  const pLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V3(0, 0, 0), V3(0, 1, 0)]), new THREE.LineBasicMaterial({ color: 0x222222 })); Gr.land.add(pLine);
  const pFoot = new THREE.Mesh(new THREE.RingGeometry(0.012, 0.02, 24), new THREE.MeshBasicMaterial({ color: 0x222222, side: THREE.DoubleSide })); pFoot.rotation.x = -Math.PI / 2; Gr.land.add(pFoot);
  const hgt = a => 0.5 * (1 - Math.exp(-a / 2)), lH = (poly, x, y) => LY + hgt(cabs(fval(poly, [x, y])));
  let poly0 = '', mode0 = '', k0 = '';
  function buildLand(poly) {
    const P = lGeo.attributes.position, C = lGeo.attributes.color, c = new THREE.Color();
    for (let i = 0; i < P.count; i++) { const x = P.getX(i) / LS, y = -P.getZ(i) / LS, v = fval(poly, [x, y]), a = cabs(v); P.setY(i, LY + hgt(a));
      c.setHSL(deg(v) / 360, 0.85, 0.12 + 0.3 * (1 - Math.exp(-a / 1.5))); C.setXYZ(i, c.r, c.g, c.b); }
    P.needsUpdate = true; C.needsUpdate = true; lGeo.computeVertexNormals();
  }
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Gr.plane.visible = M === 'plane' || M === 'mult'; Gr.euler.visible = M === 'euler'; Gr.land.visible = M === 'land';
    const key = JSON.stringify([M, st.a, st.b, st.c, st.d, st.sum, st.conj, st.r, st.phi, st.n, st.pow, st.k, st.proj, st.poly, st.x, st.y, st.hide]);
    if (key === k0) return; k0 = key;
    Object.values(lab).forEach(l => l.show(false));
    if (M === 'plane' || M === 'mult') {
      dispose(dyn); unit.visible = M === 'mult';
      const put = (k, txt, p) => { lab[k].text = txt; lab[k].retarget(lift(p)); lab[k].show(true); };
      const vec = (re, im, c, k, txt, from = [0, 0]) => { if (Math.hypot(re - from[0], im - from[1]) > 0.01) dyn.add(arrow(lift(G(from[0], from[1])), lift(G(re, im)), c, 0.008)); dyn.add(ball(lift(G(re, im)), c, 0.014)); if (k) put(k, txt, G(re, im)); };
      if (M === 'plane') {
        vec(st.a, st.b, col(RED), 'z', 'z');
        if (st.conj) { vec(st.a, -st.b, col(GREY), 'c', 'z̄'); if (st.b) { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([lift(G(st.a, st.b)), lift(G(st.a, -st.b))]), new THREE.LineDashedMaterial({ color: 0x8a8f8c, dashSize: 0.02, gapSize: 0.015 })); l.computeLineDistances(); dyn.add(l); } }
        if (st.sum) { vec(st.c, st.d, col(BLUE), 'w', 'w'); if (!st.hide) { vec(st.a + st.c, st.b + st.d, col(BLUE), null, null, [st.a, st.b]); vec(st.a + st.c, st.b + st.d, col(PURP), 's', 'z + w'); } }
      } else {
        const w = [st.r * Math.cos(st.phi * Math.PI / 180), st.r * Math.sin(st.phi * Math.PI / 180)];
        if (!st.pow) { vec(st.a, st.b, col(RED), 'z', 'z'); vec(w[0], w[1], col(BLUE), 'w', 'w'); if (!st.hide) { const p = cmul([st.a, st.b], w); if (Math.abs(p[0]) <= 4.6 && Math.abs(p[1]) <= 4.6) vec(p[0], p[1], col(PURP), 'p', 'z·w'); } }
        else { dyn.add(ball(lift(G(1, 0)), 0x222222, 0.012)); if (!st.hide) { let p = [1, 0]; const pts = [lift(G(1, 0))]; for (let i = 1; i <= st.n; i++) { p = cmul(p, [w[0], w[1]]); if (Math.abs(p[0]) > 4.6 || Math.abs(p[1]) > 4.6) break; pts.push(lift(G(p[0], p[1]))); dyn.add(ball(lift(G(p[0], p[1])), i === st.n ? col(PURP) : 0xa98bd6, i === st.n ? 0.016 : 0.011)); }
          if (pts.length > 1) dyn.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x7b4fb3 }))); if (pts.length === st.n + 1) put('p', 'wⁿ', G(p[0], p[1])); }
          vec(w[0], w[1], col(BLUE), 'w', 'w'); }
      }
    } else if (M === 'euler') {
      dispose(eDyn); const t = st.k * Math.PI / 12, p = EP(t), ax = V3(EX(t), EY, 0);
      eDyn.add(arrow(ax, p, 0x7b4fb3, 0.007), ball(p, 0x7b4fb3, 0.02));
      const ring = new THREE.Mesh(new THREE.TorusGeometry(ER, 0.002, 6, 72), new THREE.MeshBasicMaterial({ color: 0x7b4fb3, transparent: true, opacity: 0.5 })); ring.rotation.y = Math.PI / 2; ring.position.copy(ax); eDyn.add(ring);
      [cosL, sinL, fAx, wAx, eFloor, eWall].forEach(o => { o.visible = st.proj; }); if (st.hide) sinL.visible = false;
      if (st.proj) { const pf = V3(EX(t), EF, ER * Math.cos(t)), pw = V3(EX(t), EY + ER * Math.sin(t), EW); eDyn.add(ball(pf, 0x2f6fae, 0.014)); if (!st.hide) eDyn.add(ball(pw, 0xc44832, 0.014));
        const dl = (a, b, c) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), new THREE.LineDashedMaterial({ color: c, dashSize: 0.02, gapSize: 0.015 })); l.computeLineDistances(); eDyn.add(l); };
        dl(p, pf, 0x2f6fae); if (!st.hide) dl(p, pw, 0xc44832); }
    } else {
      if (st.poly !== poly0) { poly0 = st.poly; buildLand(st.poly); }
      const h = lH(st.poly, st.x, st.y), px = st.x * LS, pz = -st.y * LS; probe.position.set(px, h + 0.012, pz);
      pLine.geometry.setFromPoints([V3(px, LY + 0.002, pz), V3(px, h, pz)]); pFoot.position.set(px, LY + 0.004, pz);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.complex3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
