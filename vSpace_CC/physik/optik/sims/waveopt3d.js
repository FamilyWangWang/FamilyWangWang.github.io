/* Wellenoptik im Raum – dünne Schichten, Michelson-Interferometer, Kreisblende, Bragg-Reflexion (ES module).
   mode 'film': sub 'soap' – vertical soap film (n = 1.33, air on both sides), thickness d(h) = 1400 nm · h^1.3 (h = 0 top … 1 bottom),
       marker at yp % of the height. Reflectance from the exact two-interface formula (r = −0.142 at the front, +0.142 at the back):
       dark where 2nd = mλ, bright where 2nd = (m + ½)λ. light 'white' | 450 | 550 | 650 nm.
       sub 'coat' – MgF₂ layer (n = 1.38, thickness d = 0 … 300 nm) on glass (n = 1.52); minimum R(550) at d = λ/(4n) = 99.6 nm
       (R = 1.26 % instead of 4.26 % for bare glass).
   mode 'mich': Michelson interferometer, mirror M2 shifted by s = −3 … 3 µm (step 0.01 µm); M1 slightly tilted, so the screen shows
       straight fringes I(x) = cos²(π·(2s + 2αx)/λ), 6 fringes (at 633 nm) across the screen. Counter N = ⌊|2s|/λ⌋ fringes passed the mark.
       light 633 | 532 | 'unk' (594 nm, not displayed) | 'white'.
   mode 'airy': circular aperture D = 0.2 … 1.0 mm, λ = 450 | 550 | 650 nm, screen at L = 1 m. I = (2J₁(x)/x)², x = π·D·r/(λL);
       first dark ring r₁ = 1.22·λL/D. Optional second point source at screen distance a = 0 … 4 mm; Rayleigh: resolved if a ≥ r₁.
   mode 'bragg': X-rays (Cu Kα 0.154 nm | Mo Kα 0.071 nm) on NaCl (d = 0.282 nm) or LiF (d = 0.201 nm), glancing angle θ = 2 … 60°
       (step 0.1°); 40 lattice planes: I = (sin(Nφ/2)/(N·sin(φ/2)))², φ = 4π·d·sin θ/λ. Peaks at 2d·sin θ = nλ.
   apply(cfg) keys: mode, sub, light, yp, d, s, mlight, D, lam, two, a, cryst, xray, th, hide, reset, locked
   seen: 'f:<light>:<yp>' + 'dark:<light>' (mono, marker in a dark band below the top) + 'black' (white light, d < 30 nm) ·
         'c:<d>' + 'cmin' (|d − 100| ≤ 5) · 'm:<mlight>:<s>' + 'n:<mlight>:<N>' · 'a:<D>:<lam>' + 'two' + 'sep:<D>:<lam>:<a>' + 'res' (a ≥ r₁) + 'unres' (0 < a < 0.75·r₁) ·
         'b:<cryst>:<xray>:<th>' + 'pk:<cryst>:<xray>:<n>' (|θ − θ_n| ≤ 0.2°). Registers window.Sims.waveopt3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180;
/* ---------- physics ---------- */
export function wlRGB(l) { let r = 0, g = 0, b = 0;
  if (l < 440) { r = -(l - 440) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = -(l - 510) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = -(l - 645) / 65; } else r = 1;
  const f = l < 420 ? 0.3 + 0.7 * (l - 380) / 40 : l > 680 ? 0.3 + 0.7 * (750 - l) / 70 : 1; return [r * f, g * f, b * f]; }
const SPEC = []; for (let l = 400; l <= 700; l += 10) SPEC.push(l);
const WSUM = SPEC.reduce((a, l) => { const c = wlRGB(l); return [a[0] + c[0], a[1] + c[1], a[2] + c[2]]; }, [0, 0, 0]);
export function mixRGB(fn, gain = 1) { const s = [0, 0, 0]; SPEC.forEach(l => { const c = wlRGB(l), w = fn(l); s[0] += c[0] * w; s[1] += c[1] * w; s[2] += c[2] * w; }); return s.map((v, i) => Math.min(1, Math.pow(Math.max(0, v / WSUM[i] * gain), 1 / 2.2))); }
export function filmR(n1, n0, n2, d, l) { const r1 = (n0 - n1) / (n0 + n1), r2 = (n1 - n2) / (n1 + n2), c = Math.cos(4 * Math.PI * n1 * d / l); return (r1 * r1 + r2 * r2 + 2 * r1 * r2 * c) / (1 + r1 * r1 * r2 * r2 + 2 * r1 * r2 * c); }
export const soapR = (d, l) => filmR(1.33, 1, 1, d, l);
export const coatR = (d, l) => filmR(1.38, 1, 1.52, d, l);
export const soapD = h => 1400 * Math.pow(h, 1.3);
export const MLAM = { 633: 633, 532: 532, unk: 594 };
export function J1(x) { if (Math.abs(x) < 1e-9) return 0; let s = 0; const n = 80; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n * Math.PI; s += Math.cos(t - x * Math.sin(t)); } return s / n; }
export const airyI = (r, D, lam) => { const x = Math.PI * D * 1e-3 * r * 1e-3 / (lam * 1e-9 * 1); if (Math.abs(x) < 1e-6) return 1; const v = 2 * J1(x) / x; return v * v; };
export const ring1 = (D, lam) => 1.22 * lam * 1e-9 / (D * 1e-3) * 1e3; // mm
export const CRYST = { NaCl: 0.282, LiF: 0.201 }, XRAY = { Cu: 0.154, Mo: 0.071 };
export function braggI(d, lam, th) { const phi = 4 * Math.PI * d * Math.sin(th * R) / lam, n = 40, s = Math.sin(phi / 2); if (Math.abs(s) < 1e-9) return 1; const v = Math.sin(n * phi / 2) / (n * s); return v * v; }
export function braggPeaks(d, lam) { const P = []; for (let n = 1; n * lam / (2 * d) <= 1; n++) { const t = Math.asin(n * lam / (2 * d)) / R; if (t <= 60) P.push([n, t]); } return P; }

const STR = {
  sub: L3('Schicht', '薄膜', 'Layer'), subO: { soap: L3('Seifenhaut', '肥皂膜', 'soap film'), coat: L3('Entspiegelung auf Glas', '玻璃上的增透膜', 'anti-reflection coating on glass') },
  light: L3('Licht', '光', 'Light'), white: L3('weiß', '白光', 'white'),
  yp: L3('Markierung (von oben)', '标记位置（从上往下）', 'Marker (from the top)'), d: L3('Schichtdicke d', '膜厚 d', 'Layer thickness d'),
  s: L3('Verschiebung s des Spiegels M2', '反射镜 M2 的移动距离 s', 'Shift s of mirror M2'), mlight: L3('Lichtquelle', '光源', 'Light source'),
  unk: L3('unbekannter Laser', '未知激光', 'unknown laser'),
  D: L3('Durchmesser der Blende D', '圆孔直径 D', 'Aperture diameter D'), lam: L3('Wellenlänge', '波长', 'Wavelength'), two: L3('zweite Lichtquelle daneben', '旁边加第二个光源', 'second light source next to it'),
  a: L3('Abstand der Bilder a', '两像间距 a', 'Image separation a'),
  cryst: L3('Kristall', '晶体', 'Crystal'), xray: L3('Röntgenstrahlung', 'X 射线', 'X-rays'), th: L3('Glanzwinkel θ', '掠射角 θ', 'Glancing angle θ'),
  roSoap: L3('Dicke an der Markierung d = {d} nm · {r}', '标记处膜厚 d = {d} nm · {r}', 'thickness at the marker d = {d} nm · {r}'),
  roMono: L3('reflektierte Intensität {I} % des Maximums', '反射强度为最大值的 {I} %', 'reflected intensity {I} % of the maximum'),
  roWhite: L3('verstärkt (2nd = (m + ½)λ): {amp} · ausgelöscht (2nd = mλ): {ext}', '加强（2nd = (m + ½)λ）：{amp} · 抵消（2nd = mλ）：{ext}', 'reinforced (2nd = (m + ½)λ): {amp} · cancelled (2nd = mλ): {ext}'),
  none: L3('keine sichtbare Wellenlänge', '无可见波长', 'no visible wavelength'),
  roCoat: L3('d = {d} nm · Reflexion bei 450 / 550 / 650 nm: {r1} / {r2} / {r3} % · unbeschichtetes Glas: 4,26 %', 'd = {d} nm · 在 450 / 550 / 650 nm 处的反射率：{r1} / {r2} / {r3} % · 无膜玻璃：4.26 %', 'd = {d} nm · reflection at 450 / 550 / 650 nm: {r1} / {r2} / {r3} % · uncoated glass: 4.26 %'),
  roMich: L3('s = {s} µm · Gangunterschied 2s = {g} µm · Zähler: {n} Streifen an der Marke vorbeigelaufen', 's = {s} µm · 光程差 2s = {g} µm · 计数：{n} 条条纹经过标记', 's = {s} µm · path difference 2s = {g} µm · counter: {n} fringes have passed the mark'),
  roMichL: L3(' · λ = {l} nm', ' · λ = {l} nm', ' · λ = {l} nm'),
  roMichW: L3('s = {s} µm · weißes Licht: farbige Streifen nur, solange 2s kleiner als etwa 1 µm ist', 's = {s} µm · 白光：只有当 2s 小于约 1 µm 时才有彩色条纹', 's = {s} µm · white light: coloured fringes only while 2s is less than about 1 µm'),
  roAiry: L3('D = {D} mm, λ = {l} nm · Radius des ersten dunklen Rings r₁ = 1,22·λ·L/D = {r} mm', 'D = {D} mm，λ = {l} nm · 第一暗环半径 r₁ = 1.22·λ·L/D = {r} mm', 'D = {D} mm, λ = {l} nm · radius of the first dark ring r₁ = 1.22·λ·L/D = {r} mm'),
  roAiry2: L3(' · Abstand a = {a} mm: {res}', ' · 间距 a = {a} mm：{res}', ' · separation a = {a} mm: {res}'),
  resY: L3('getrennt erkennbar (a ≥ r₁), Einsenkung in der Mitte auf {dip} %', '可以分辨（a ≥ r₁），中间凹陷到 {dip} %', 'resolved (a ≥ r₁), dip in the middle to {dip} %'),
  resN: L3('nicht getrennt (a < r₁)', '不能分辨（a < r₁）', 'not resolved (a < r₁)'),
  roBragg: L3('θ = {t}° · Gangunterschied 2d·sin θ = {g} nm = {k} · λ · reflektierte Intensität {I} %', 'θ = {t}° · 光程差 2d·sin θ = {g} nm = {k} · λ · 反射强度 {I} %', 'θ = {t}° · path difference 2d·sin θ = {g} nm = {k} · λ · reflected intensity {I} %'),
  tSoap: L3('Reflexion in Abhängigkeit von der Dicke', '反射与膜厚的关系', 'Reflection against thickness'), tCoat: L3('Reflexionsgrad R in Abhängigkeit von der Wellenlänge', '反射率 R 与波长的关系', 'Reflectance R against wavelength'),
  tMich: L3('Intensität auf dem Schirm (Marke in der Mitte)', '屏上的光强（标记在中间）', 'Intensity on the screen (mark in the middle)'), tAiry: L3('Intensität entlang der Verbindungslinie', '沿连线方向的光强', 'Intensity along the connecting line'),
  tBragg: L3('reflektierte Intensität in Abhängigkeit von θ', '反射强度与 θ 的关系', 'Reflected intensity against θ'),
  laser: L3('Laser', '激光器', 'laser'), split: L3('Strahlteiler', '分束镜', 'beam splitter'), screen: L3('Schirm', '屏', 'screen'), mag: L3('M2 (Verschiebung stark vergrößert)', 'M2（位移大幅放大）', 'M2 (shift greatly magnified)'),
  det: L3('Detektor', '探测器', 'detector'), glass: L3('Glas', '玻璃', 'glass'), mgf: L3('MgF₂-Schicht', 'MgF₂ 膜', 'MgF₂ layer'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
const lightCol = l => l === 'white' ? [1, 1, 1] : wlRGB(+l);
const hex = c => '#' + c.map(v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join('');

function makeFlat(init) {
  const st = Object.assign({ mode: 'film', sub: 'soap', light: 'white', yp: 50, d: 0, s: 0, mlight: 633, D: 0.5, lam: 550, two: false, a: 2, cryst: 'NaCl', xray: 'Cu', th: 10, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); return; } fn(v); update(); };
    const seg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = v; }) });
    const sl = (k, min, max, step, fmt, d = 0) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = +(Math.round(v / step) * step).toFixed(d); }) });
    ctl.sub = seg('sub', ['soap', 'coat'], v => T(STR.subO[v]));
    ctl.light = seg('light', ['white', 450, 550, 650], v => v === 'white' ? T(STR.white) : v + ' nm');
    ctl.yp = sl('yp', 0, 100, 2, v => N(v, 0) + ' %');
    ctl.d = sl('d', 0, 300, 5, v => N(v, 0) + ' nm');
    ctl.mlight = seg('mlight', [633, 532, 'unk', 'white'], v => v === 'unk' ? T(STR.unk) : v === 'white' ? T(STR.white) : v + ' nm');
    ctl.s = sl('s', -3, 3, 0.01, v => N(v, 2) + ' µm', 2);
    ctl.D = sl('D', 0.2, 1, 0.1, v => N(v, 1) + ' mm', 1);
    ctl.lam = seg('lam', [450, 550, 650], v => v + ' nm');
    ctl.two = Controls.toggle({ label: () => T(STR.two), value: st.two, onChange: guard('two', v => { st.two = v; }) });
    ctl.a = sl('a', 0, 4, 0.1, v => N(v, 1) + ' mm', 1);
    ctl.cryst = seg('cryst', ['NaCl', 'LiF'], v => v + ' (d = ' + N(CRYST[v], 3) + ' nm)');
    ctl.xray = seg('xray', ['Cu', 'Mo'], v => v + '-Kα (' + N(XRAY[v], 3) + ' nm)');
    ctl.th = sl('th', 2, 60, 0.1, v => N(v, 1) + '°', 1);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { film: ['sub', 'light', 'yp', 'd'], mich: ['mlight', 's'], airy: ['D', 'lam', 'two', 'a'], bragg: ['cryst', 'xray', 'th'] };
  function update() {
    const M = st.mode;
    Object.keys(ctl).forEach(k => { const show = VIS[M].includes(k) && !locked(k) && !(k === 'yp' && st.sub !== 'soap') && !(k === 'd' && st.sub !== 'coat') && !(k === 'light' && st.sub !== 'soap') && !(k === 'a' && !st.two); ctl[k].el.style.display = show ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'film' && st.sub === 'soap') { const d = soapD(st.yp / 100); see(`f:${st.light}:${st.yp}`);
      if (st.light === 'white') { if (d < 30) see('black'); const amp = [], ext = [];
        for (let m = 0; m < 8; m++) { const la = 2 * 1.33 * d / (m + 0.5), le = m ? 2 * 1.33 * d / m : 0; if (la >= 400 && la <= 700) amp.push(N(la, 0) + ' nm'); if (le >= 400 && le <= 700) ext.push(N(le, 0) + ' nm'); }
        ro = T(STR.roSoap).replace('{d}', N(d, 0)).replace('{r}', T(STR.roWhite).replace('{amp}', amp.join(', ') || T(STR.none)).replace('{ext}', ext.join(', ') || T(STR.none))); }
      else { const I = soapR(d, +st.light) / soapR(+st.light / (4 * 1.33), +st.light); if (I < 0.05 && d > 50) see('dark:' + st.light); ro = T(STR.roSoap).replace('{d}', N(d, 0)).replace('{r}', T(STR.roMono).replace('{I}', N(I * 100, 0))); } }
    else if (M === 'film') { see('c:' + st.d); if (Math.abs(st.d - 100) <= 5) see('cmin');
      ro = T(STR.roCoat).replace('{d}', st.d).replace('{r1}', N(coatR(st.d, 450) * 100, 2)).replace('{r2}', N(coatR(st.d, 550) * 100, 2)).replace('{r3}', N(coatR(st.d, 650) * 100, 2)); }
    else if (M === 'mich') { see(`m:${st.mlight}:${st.s}`);
      if (st.mlight === 'white') ro = T(STR.roMichW).replace('{s}', N(st.s, 2));
      else { const l = MLAM[st.mlight], n = Math.floor(Math.abs(2 * st.s) * 1000 / l + 1e-9); see(`n:${st.mlight}:${n}`);
        ro = T(STR.roMich).replace('{s}', N(st.s, 2)).replace('{g}', N(2 * st.s, 2)).replace('{n}', n) + (st.mlight === 'unk' ? '' : T(STR.roMichL).replace('{l}', l)); } }
    else if (M === 'airy') { const r1 = ring1(st.D, st.lam); see(`a:${st.D}:${st.lam}`);
      ro = T(STR.roAiry).replace('{D}', N(st.D, 1)).replace('{l}', st.lam).replace('{r}', N(r1, 2));
      if (st.two) { see('two'); see(`sep:${st.D}:${st.lam}:${st.a}`); const res = st.a >= r1 - 1e-9; if (res) see('res'); if (st.a > 0 && st.a < 0.75 * r1) see('unres');
        const dip = 2 * airyI(st.a / 2, st.D, st.lam) / (1 + airyI(st.a, st.D, st.lam));
        ro += T(STR.roAiry2).replace('{a}', N(st.a, 1)).replace('{res}', res ? T(STR.resY).replace('{dip}', N(Math.min(100, dip * 100), 0)) : T(STR.resN)); } }
    else { const d = CRYST[st.cryst], l = XRAY[st.xray], g = 2 * d * Math.sin(st.th * R); see(`b:${st.cryst}:${st.xray}:${st.th}`);
      braggPeaks(d, l).forEach(([n, t]) => { if (Math.abs(st.th - t) <= 0.2) see(`pk:${st.cryst}:${st.xray}:${n}`); });
      ro = T(STR.roBragg).replace('{t}', N(st.th, 1)).replace('{g}', N(g, 4)).replace('{k}', N(g / l, 2)).replace('{I}', N(braggI(d, l, st.th) * 100, 0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const ax = (x0, x1, y0, y1, xl) => { s.el('line', { x1: x0, y1: y0, x2: x1, y2: y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: x0, y1: y0, x2: x0, y2: y1, style: 'stroke:var(--muted)' }); s.txt(x1, y0 - 5, xl, 8, 'end', 'var(--muted)', 600); };
    const path = (pts, style) => { let d = ''; pts.forEach((p, i) => { d += (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }); s.el('path', { d, style }); };
    if (M === 'film' && st.sub === 'soap') {
      s.txt(170, 13, T(STR.tSoap), 9.5, 'middle', 'var(--muted)', 600); const X = d => 40 + d / 1400 * 280; ax(40, 324, 150, 22, 'd in nm');
      [0, 350, 700, 1050, 1400].forEach(d => s.txt(X(d), 160, String(d), 7.5, 'middle', 'var(--muted)', 500));
      for (let i = 0; i < 140; i++) { const d = i * 10, c = st.light === 'white' ? mixRGB(l => soapR(d, l) / 0.08, 1.6) : lightCol(st.light).map(v => v * soapR(d, +st.light) / 0.0795); s.el('rect', { x: X(d), y: 30, width: 2.1, height: 26, style: `fill:${hex(c)}` }); }
      if (st.light !== 'white') { const l = +st.light, P = []; for (let d = 0; d <= 1400; d += 5) P.push([X(d), 145 - soapR(d, l) / 0.0795 * 80]); path(P, `fill:none;stroke:${hex(wlRGB(l))};stroke-width:1.8`); }
      else [450, 550, 650].forEach(l => { const P = []; for (let d = 0; d <= 1400; d += 5) P.push([X(d), 145 - soapR(d, l) / 0.0795 * 80]); path(P, `fill:none;stroke:${hex(wlRGB(l))};stroke-width:1;opacity:0.8`); });
      if (st.hide) return; const d = soapD(st.yp / 100); s.el('line', { x1: X(d), y1: 26, x2: X(d), y2: 150, style: 'stroke:var(--text);stroke-dasharray:3 3' });
    } else if (M === 'film') {
      s.txt(170, 13, T(STR.tCoat), 9.5, 'middle', 'var(--muted)', 600); const X = l => 40 + (l - 400) / 300 * 280, Y = r => 150 - r / 0.06 * 120; ax(40, 324, 150, 22, 'λ in nm');
      [400, 500, 600, 700].forEach(l => s.txt(X(l), 160, String(l), 7.5, 'middle', 'var(--muted)', 500)); [2, 4, 6].forEach(r => s.txt(36, Y(r / 100) + 3, r + ' %', 7.5, 'end', 'var(--muted)', 500));
      s.el('line', { x1: 40, y1: Y(0.0426), x2: 324, y2: Y(0.0426), style: 'stroke:var(--muted);stroke-dasharray:4 3' }); s.txt(322, Y(0.0426) - 4, T(STR.glass), 7.5, 'end', 'var(--muted)', 600);
      if (st.hide) return; const P = []; for (let l = 400; l <= 700; l += 4) P.push([X(l), Y(coatR(st.d, l))]); path(P, 'fill:none;stroke:#6b4fb3;stroke-width:2');
    } else if (M === 'mich') {
      s.txt(170, 13, T(STR.tMich), 9.5, 'middle', 'var(--muted)', 600); ax(40, 324, 150, 22, 'x');
      const I = michI(st), P = []; for (let i = 0; i <= 140; i++) { const x = -1 + i / 70; const c = I(x); P.push([40 + i * 2, 145 - (c[0] + c[1] + c[2]) / 3 * 100]); s.el('rect', { x: 40 + i * 2, y: 26, width: 2.1, height: 14, style: `fill:${hex(c)}` }); }
      if (!st.hide) path(P, 'fill:none;stroke:#444;stroke-width:1.6'); s.el('line', { x1: 180, y1: 22, x2: 180, y2: 150, style: 'stroke:#c0392b;stroke-dasharray:3 2' });
    } else if (M === 'airy') {
      s.txt(170, 13, T(STR.tAiry), 9.5, 'middle', 'var(--muted)', 600); const X = x => 182 + x / 5 * 140, Y = v => 150 - v * 115; ax(42, 324, 150, 22, 'x in mm');
      [-4, -2, 0, 2, 4].forEach(x => s.txt(X(x), 160, sgn(x), 7.5, 'middle', 'var(--muted)', 500));
      if (st.hide) return; const off = st.two ? st.a / 2 : 0, P = [], Q = [];
      for (let i = 0; i <= 200; i++) { const x = -5 + i / 20, i1 = airyI(x + off, st.D, st.lam), i2 = st.two ? airyI(x - off, st.D, st.lam) : 0; P.push([X(x), Y(i1 + i2)]); if (st.two) Q.push([X(x), Y(i1)]); }
      if (st.two) { path(Q, 'fill:none;stroke:#999;stroke-width:1;stroke-dasharray:3 2'); }
      path(P, `fill:none;stroke:${hex(wlRGB(st.lam))};stroke-width:2`); const r1 = ring1(st.D, st.lam);
      s.el('line', { x1: X(-off + r1), y1: 150, x2: X(-off + r1), y2: 40, style: 'stroke:var(--muted);stroke-dasharray:2 2' }); s.txt(X(-off + r1) + 3, 46, 'r₁', 8, 'start', 'var(--muted)', 600);
    } else {
      s.txt(170, 13, T(STR.tBragg), 9.5, 'middle', 'var(--muted)', 600); const X = t => 40 + (t - 2) / 58 * 284, Y = v => 150 - v * 115; ax(40, 324, 150, 22, 'θ');
      [10, 20, 30, 40, 50, 60].forEach(t => s.txt(X(t), 160, t + '°', 7.5, 'middle', 'var(--muted)', 500));
      const d = CRYST[st.cryst], l = XRAY[st.xray]; if (!st.hide) { const P = []; for (let t = 2; t <= 60; t += 0.05) P.push([X(t), Y(braggI(d, l, t))]); path(P, 'fill:none;stroke:#6b4fb3;stroke-width:1.6'); }
      s.el('line', { x1: X(st.th), y1: 150, x2: X(st.th), y2: 24, style: 'stroke:#c0392b;stroke-dasharray:3 2' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'sub', 'light', 'yp', 'd', 's', 'mlight', 'D', 'lam', 'two', 'a', 'cryst', 'xray', 'th'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}
const sgn = x => (x < 0 ? '−' : '') + Math.abs(x);
/* screen intensity of the Michelson fringes, x = −1 … 1 across the screen; 2α·(half width) = 3·633 nm */
export function michI(st) { const tilt = 3 * 633;
  if (st.mlight === 'white') return x => mixRGB(l => Math.pow(Math.cos(Math.PI * (2 * st.s * 1000 + tilt * x) / l), 2), 2);
  const l = MLAM[st.mlight], c = wlRGB(l); return x => { const v = Math.pow(Math.cos(Math.PI * (2 * st.s * 1000 + tilt * x) / l), 2); return c.map(k => k * v); }; }

/* ---------- 3D ---------- */
const CAM = { film: [V3(0.9, 0.55, 1.35), V3(0, 0.35, 0)], coat: [V3(0.75, 0.55, 1.05), V3(0, 0.22, 0)], mich: [V3(0.25, 1.15, 1.3), V3(0.05, 0.12, -0.1)], airy: [V3(0.0, 0.74, 0.98), V3(0, 0.05, 0.02)], bragg: [V3(0.15, 0.6, 1.45), V3(0, 0.25, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.film[0], target: CAM.film[1], fov: 34, minDistance: 0.3, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const G = { film: new THREE.Group(), coat: new THREE.Group(), mich: new THREE.Group(), airy: new THREE.Group(), bragg: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g));
  const line = (pts, col, op = 1) => new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op }));
  const beam = (a, b, col, r = 0.004) => { const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 8), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9 })); m.userData.set = (p, q) => { const e = q.clone().sub(p), L = e.length(); m.scale.set(1, Math.max(1e-4, L), 1); m.position.copy(p).add(q).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), e.normalize()); }; m.userData.set(a, b); return m; };
  const canvasTex = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return { c, ctx: c.getContext('2d'), t }; };
  const metal = new THREE.MeshStandardMaterial({ color: 0x8a8f96, metalness: 0.6, roughness: 0.35 });
  /* film: soap */
  const FR = 0.32; const ring = new THREE.Mesh(new THREE.TorusGeometry(FR, 0.008, 10, 64), metal); ring.position.set(0, 0.42, 0); G.film.add(ring);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.12, 8), metal); handle.position.set(0, 0.04, 0); G.film.add(handle);
  const fT = canvasTex(64, 256); const filmMesh = new THREE.Mesh(new THREE.CircleGeometry(FR - 0.004, 64), new THREE.MeshBasicMaterial({ map: fT.t, side: THREE.DoubleSide })); filmMesh.position.copy(ring.position); G.film.add(filmMesh);
  const mark = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.003, 8, 24), new THREE.MeshBasicMaterial({ color: 0x222222 })); G.film.add(mark);
  const lampDir = beam(V3(-0.6, 0.85, 0.6), V3(0, 0.42, 0.01), 0xffffff, 0.003); G.film.add(lampDir);
  /* film: coating */
  const glassM = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.12, 0.4), new THREE.MeshStandardMaterial({ color: 0xbfe0e8, transparent: true, opacity: 0.45, roughness: 0.1 })); glassM.position.set(0, 0.06, 0); G.coat.add(glassM);
  const layer = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1, 0.4), new THREE.MeshStandardMaterial({ color: 0xd8c8f0, transparent: true, opacity: 0.6 })); G.coat.add(layer);
  const patch = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.14), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })); patch.position.set(0.32, 0.48, -0.1); G.coat.add(patch);
  const rIn = beam(V3(-0.4, 0.6, 0), V3(0, 0.15, 0), 0xffffff), rOut1 = beam(V3(0, 0.15, 0), V3(0.3, 0.48, 0), 0xffffff), rOut2 = beam(V3(0, 0.15, 0), V3(0.3, 0.48, 0), 0xffffff); G.coat.add(rIn, rOut1, rOut2);
  const lGlass = bench.label(V3(-0.32, 0.06, 0.2), { offset: V3(0, 0, 0), fixed: true }), lLayer = bench.label(V3(-0.32, 0.2, 0.2), { offset: V3(0, 0.02, 0), fixed: true });
  /* mich */
  const laserBox = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.07), new THREE.MeshStandardMaterial({ color: 0x3a3f46 })); laserBox.position.set(-0.55, 0.08, 0); G.mich.add(laserBox);
  const bs = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.008), new THREE.MeshStandardMaterial({ color: 0xbfe0e8, transparent: true, opacity: 0.55 })); bs.position.set(0, 0.08, 0); bs.rotation.y = Math.PI / 4; G.mich.add(bs);
  const m1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.01), metal); m1.position.set(0, 0.08, -0.4); m1.rotation.y = 0.04; G.mich.add(m1);
  const m2 = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.1, 0.1), metal); G.mich.add(m2);
  const mT = canvasTex(256, 32); const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.14), new THREE.MeshBasicMaterial({ map: mT.t, side: THREE.DoubleSide })); scr.position.set(0, 0.1, 0.42); G.mich.add(scr);
  const scrMark = line([V3(0, 0.02, 0.421), V3(0, 0.18, 0.421)], 0xc0392b); G.mich.add(scrMark);
  const bA = beam(V3(-0.44, 0.08, 0), V3(0, 0.08, 0), 0xff0000, 0.003), bB = beam(V3(0, 0.08, 0), V3(0, 0.08, -0.395), 0xff0000, 0.003), bC = beam(V3(0, 0.08, 0), V3(0.4, 0.08, 0), 0xff0000, 0.003), bD = beam(V3(0, 0.08, 0), V3(0, 0.08, 0.415), 0xff0000, 0.003); G.mich.add(bA, bB, bC, bD);
  const lLaser = bench.label(V3(-0.55, 0.12, 0), { offset: V3(0, 0.03, 0), fixed: true }), lSplit = bench.label(V3(0, 0.14, 0), { offset: V3(0, 0.03, 0), fixed: true }), lM2 = bench.label(V3(0.42, 0.14, 0), { offset: V3(0, 0.03, 0), fixed: true }), lM1 = bench.label(V3(0, 0.14, -0.4), { offset: V3(0, 0.03, 0), fixed: true }), lScr = bench.label(V3(0, 0.18, 0.42), { offset: V3(0, 0.03, 0), fixed: true });
  /* airy */
  const AS = 0.07; // world per mm
  const aT = canvasTex(256, 256); const aScr = new THREE.Mesh(new THREE.PlaneGeometry(10 * AS, 10 * AS), new THREE.MeshBasicMaterial({ map: aT.t })); aScr.rotation.x = -Math.PI / 2; aScr.position.y = 0.002; G.airy.add(aScr);
  const NA = 90; const aGeo = new THREE.PlaneGeometry(10 * AS, 10 * AS, NA, NA); aGeo.rotateX(-Math.PI / 2); const aCol = new Float32Array((NA + 1) * (NA + 1) * 3); aGeo.setAttribute('color', new THREE.BufferAttribute(aCol, 3));
  const aMesh = new THREE.Mesh(aGeo, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6, transparent: true, opacity: 0.85 })); G.airy.add(aMesh);
  const aFrame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(10 * AS, 0.001, 10 * AS)), new THREE.LineBasicMaterial({ color: 0x777777 })); G.airy.add(aFrame);
  const aRing = new THREE.Mesh(new THREE.TorusGeometry(1, 0.0025, 6, 80), new THREE.MeshBasicMaterial({ color: 0xffffff })); aRing.rotation.x = Math.PI / 2; aRing.position.y = 0.004; G.airy.add(aRing);
  /* bragg */
  const BG = new THREE.Group(); G.bragg.add(BG); const atomA = new THREE.SphereGeometry(0.018, 12, 8), matNa = new THREE.MeshStandardMaterial({ color: 0x8e6bd8 }), matCl = new THREE.MeshStandardMaterial({ color: 0x5fae5a });
  const NL = 5, PS = 0.07; for (let j = 0; j < NL; j++) for (let i = -5; i <= 5; i++) for (let k = -2; k <= 2; k++) { const a = new THREE.Mesh(atomA, (i + j + k) % 2 ? matNa : matCl); a.position.set(i * PS, 0.3 - j * PS, k * PS); BG.add(a); }
  for (let j = 0; j < NL; j++) BG.add(line([V3(-0.4, 0.3 - j * PS, 0.18), V3(0.4, 0.3 - j * PS, 0.18)], 0x888888, 0.5));
  const xIn1 = beam(V3(0, 0, 0), V3(0, 1, 0), 0xe0a020, 0.004), xOut1 = beam(V3(0, 0, 0), V3(0, 1, 0), 0xe0a020, 0.004), xIn2 = beam(V3(0, 0, 0), V3(0, 1, 0), 0xe0a020, 0.004), xOut2 = beam(V3(0, 0, 0), V3(0, 1, 0), 0xe0a020, 0.004);
  const xPath1 = beam(V3(0, 0, 0), V3(0, 1, 0), 0xe0201b, 0.009), xPath2 = beam(V3(0, 0, 0), V3(0, 1, 0), 0xe0201b, 0.009); G.bragg.add(xIn1, xOut1, xIn2, xOut2, xPath1, xPath2);
  const det = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.06), new THREE.MeshStandardMaterial({ color: 0x444444 })); G.bragg.add(det); const detGlow = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffd040, transparent: true })); G.bragg.add(detGlow);
  const tube0 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.14, 16), new THREE.MeshStandardMaterial({ color: 0x555555 })); G.bragg.add(tube0);
  const lDet = bench.label(V3(0, 0, 0), { offset: V3(0, 0.06, 0) });
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode, MM = M === 'film' && st.sub === 'coat' ? 'coat' : M;
    if (MM !== mode0) { mode0 = MM; camera.position.copy(CAM[MM][0]); controls.target.copy(CAM[MM][1]); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === MM; });
    lGlass.text = T(STR.glass); lLayer.text = T(STR.mgf); lLaser.text = T(STR.laser); lSplit.text = T(STR.split); lM2.text = T(STR.mag); lM1.text = 'M1'; lScr.text = T(STR.screen); lDet.text = T(STR.det);
    [lGlass, lLayer].forEach(l => l.show(MM === 'coat')); [lLaser, lSplit, lM2, lM1, lScr].forEach(l => l.show(MM === 'mich')); lDet.show(MM === 'bragg');
    const key = JSON.stringify([MM, st.light, st.yp, st.d, st.s, st.mlight, st.D, st.lam, st.two, st.a, st.cryst, st.xray, st.th, st.hide]); if (key === k0) return; k0 = key;
    if (MM === 'film') {
      const { ctx, c, t } = fT; const img = ctx.createImageData(c.width, c.height);
      for (let y = 0; y < c.height; y++) { const d = soapD(y / (c.height - 1)), col = st.light === 'white' ? mixRGB(l => soapR(d, l) / 0.08, 1.6) : lightCol(st.light).map(v => Math.pow(Math.min(1, v * soapR(d, +st.light) / 0.0795), 1 / 1.4));
        for (let x = 0; x < c.width; x++) { const q = (y * c.width + x) * 4; img.data[q] = col[0] * 255; img.data[q + 1] = col[1] * 255; img.data[q + 2] = col[2] * 255; img.data[q + 3] = 255; } }
      ctx.putImageData(img, 0, 0); t.needsUpdate = true;
      const h = st.yp / 100; mark.position.set(0, ring.position.y + FR - 2 * FR * h, 0.004); mark.visible = !st.hide;
      lampDir.material.color.setRGB(...lightCol(st.light));
    } else if (MM === 'coat') {
      const th = Math.max(0.002, st.d / 300 * 0.06); layer.scale.y = th; layer.position.y = 0.12 + th / 2; layer.visible = st.d > 0;
      const c = mixRGB(l => coatR(st.d, l) / 0.0426, 1); patch.material.color.setRGB(...c);
      const top = 0.12 + th; rIn.userData.set(V3(-0.4, 0.6, 0), V3(0, top, 0)); rOut1.userData.set(V3(0, top, 0), V3(0.3, 0.46, -0.1)); rOut2.userData.set(V3(0.012, 0.12, 0), V3(0.31, 0.46, -0.1)); rOut2.visible = st.d > 0;
    } else if (MM === 'mich') {
      const { ctx, c, t } = mT, I = michI(st); for (let x = 0; x < c.width; x++) { const v = I(-1 + 2 * x / (c.width - 1)); ctx.fillStyle = hex(v); ctx.fillRect(x, 0, 1, c.height); } t.needsUpdate = true;
      const xm = 0.4 + st.s * 0.02; m2.position.set(xm, 0.08, 0); bC.userData.set(V3(0, 0.08, 0), V3(xm - 0.005, 0.08, 0)); lM2.retarget(V3(xm, 0.14, 0));
      const lc = st.mlight === 'white' ? 0xffffff : new THREE.Color(...wlRGB(MLAM[st.mlight])).getHex(); [bA, bB, bC, bD].forEach(b => b.material.color.setHex(lc));
    } else if (MM === 'airy') {
      const off = st.two ? st.a / 2 : 0, pos = aGeo.attributes.position, col0 = new THREE.Color(...wlRGB(st.lam)), Ic = (x, z) => airyI(Math.hypot(x + off, z), st.D, st.lam) + (st.two ? airyI(Math.hypot(x - off, z), st.D, st.lam) : 0);
      for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) / AS, z = pos.getZ(i) / AS, I = st.hide ? 0 : Ic(x, z); pos.setY(i, 0.003 + I * 0.25); const k = 0.1 + 0.9 * Math.min(1, Math.pow(I, 0.45)); aCol[i * 3] = col0.r * k + 0.04; aCol[i * 3 + 1] = col0.g * k + 0.04; aCol[i * 3 + 2] = col0.b * k + 0.04; }
      pos.needsUpdate = true; aGeo.attributes.color.needsUpdate = true; aGeo.computeVertexNormals();
      const { ctx, c, t } = aT, img = ctx.createImageData(c.width, c.height);
      for (let j = 0; j < c.height; j++) for (let i = 0; i < c.width; i++) { const x = -5 + 10 * i / (c.width - 1), z = -5 + 10 * j / (c.height - 1), v = Math.min(1, Math.pow(Ic(x, z), 0.45)), q = (j * c.width + i) * 4; img.data[q] = col0.r * v * 255; img.data[q + 1] = col0.g * v * 255; img.data[q + 2] = col0.b * v * 255; img.data[q + 3] = 255; }
      ctx.putImageData(img, 0, 0); t.needsUpdate = true;
      const r1 = ring1(st.D, st.lam); aRing.scale.setScalar(r1 * AS); aRing.position.x = -off * AS; aRing.visible = !st.hide;
    } else {
      const th = st.th * R, d = CRYST[st.cryst], l = XRAY[st.xray], I = braggI(d, l, st.th), Lb = 0.55, ds = PS * Math.sin(th);
      const inDir = V3(Math.cos(th), -Math.sin(th), 0), outDir = V3(Math.cos(th), Math.sin(th), 0), p1 = V3(0, 0.3, 0.15), q2 = V3(0, 0.3 - PS, 0.15);
      xIn1.userData.set(p1.clone().sub(inDir.clone().multiplyScalar(Lb)), p1); xOut1.userData.set(p1, p1.clone().add(outDir.clone().multiplyScalar(Lb)));
      xIn2.userData.set(q2.clone().sub(inDir.clone().multiplyScalar(Lb + ds)), q2); xOut2.userData.set(q2, q2.clone().add(outDir.clone().multiplyScalar(Lb + ds)));
      xPath1.userData.set(q2.clone().sub(inDir.clone().multiplyScalar(ds)), q2); xPath2.userData.set(q2, q2.clone().add(outDir.clone().multiplyScalar(ds))); xPath1.visible = xPath2.visible = !st.hide;
      const dp = p1.clone().add(outDir.clone().multiplyScalar(Lb + 0.06)); det.position.copy(dp); det.rotation.z = th; detGlow.position.copy(dp); detGlow.material.opacity = st.hide ? 0 : I; detGlow.scale.setScalar(0.3 + I); lDet.retarget(dp);
      const tp = p1.clone().sub(inDir.clone().multiplyScalar(Lb + 0.07)); tube0.position.copy(tp); tube0.quaternion.setFromUnitVectors(V3(0, 1, 0), inDir);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.waveopt3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
