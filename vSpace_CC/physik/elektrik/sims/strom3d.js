/* Physik Elektrizität Kl. 7–10 – Ladung, Elektroskop, Schutzleiter/FI, Drahtwiderstand, Ørsted (ES module).
   mode 'ladung': two hanging balloons, charge a, b ∈ neutral/plus/minus. Like charges repel (18° outward each), unlike attract
       (10° inward), one charged + one neutral attract weakly by influence (5° inward), both neutral: nothing.
   mode 'elektroskop': charge q = −6 … 6 portions; pointer deflection 8° · |q| (independent of the sign).
   mode 'schutz': appliance with metal housing. defekt: live wire touches housing; pe: protective earth connected; fi: residual
       current device (trips at 30 mA within 0.03 s); p: person touches housing. outcome():
       ok (no fault) · fi (fault current via PE, RCD trips) · sich (fault current via PE, fuse trips) · fip (person touches, RCD trips
       within 0.03 s) · tod (230 V across body, about 1 kΩ → 230 mA, life-threatening) · live (housing at 230 V, nothing has tripped).
   mode 'draht': R = ρ · l / A, ρ in Ω·mm²/m: kupfer 0.017, eisen 0.10, konstantan 0.50; l = 0.5 … 4 m (0.5), A ∈ 0.5/1/2 mm².
   mode 'oersted': aufbau kompass (wire along north–south, compass under or above it: pos unter/ueber) or ring (vertical wire,
       8 compasses around it). I = −5 … 5 A (step 1; + = northwards resp. upwards). Earth field 1, wire field |I|/2 at the
       compass (kompass) resp. 1.5·|I| (ring); needle = direction of the sum. Kompass: below the wire and I > 0 the field points
       west, above it east (right-hand rule); deflection atan(|I|/2).
   apply(cfg) keys: mode, a, b, q, defekt, pe, fi, p, mat, l, A, aufbau, pos, I, hide, reset, locked
   seen: 'q:<a>:<b>' · 'e:<q>' · 's:<defekt>:<pe>:<fi>:<p>' (0/1) · 'r:<mat>:<l>:<A>' · 'o:<aufbau>:<pos>:<I>' (ring: pos '-')
   Registers window.Sims.strom3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  a: L3('linker Ballon', '左边的气球', 'left balloon'), b: L3('rechter Ballon', '右边的气球', 'right balloon'),
  chO: { neutral: L3('neutral', '不带电', 'neutral'), plus: L3('positiv (+)', '正电（+）', 'positive (+)'), minus: L3('negativ (−)', '负电（−）', 'negative (−)') },
  q: L3('Ladung (Portionen, − = negativ)', '电荷（份数，− 表示负电）', 'Charge (portions, − = negative)'),
  defekt: L3('Defekt: Außenleiter berührt das Gehäuse', '故障：火线碰到外壳', 'Fault: live wire touches the housing'), pe: L3('Schutzleiter angeschlossen', '接上保护地线', 'Protective earth connected'),
  fi: L3('FI-Schalter eingebaut', '装有漏电保护器', 'RCD installed'), p: L3('Person fasst das Gehäuse an', '有人摸外壳', 'Person touches the housing'),
  mat: L3('Material', '材料', 'Material'), matO: { kupfer: L3('Kupfer', '铜', 'copper'), eisen: L3('Eisen', '铁', 'iron'), konstantan: L3('Konstantan', '康铜', 'constantan') },
  l: L3('Länge l (m)', '长度 l（m）', 'Length l (m)'), A: L3('Querschnitt A', '横截面积 A', 'Cross-section A'),
  aufbau: L3('Aufbau', '装置', 'Set-up'), aufbauO: { kompass: L3('Kompass am Draht', '导线旁的指南针', 'compass by the wire'), ring: L3('senkrechter Draht', '竖直导线', 'vertical wire') },
  pos: L3('Kompass', '指南针', 'Compass'), posO: { unter: L3('unter dem Draht', '在导线下方', 'below the wire'), ueber: L3('über dem Draht', '在导线上方', 'above the wire') },
  I: L3('Stromstärke I (A)', '电流 I（A）', 'Current I (A)'),
  roQ: L3('links {a}, rechts {b}: {r}', '左边{a}，右边{b}：{r}', 'left {a}, right {b}: {r}'),
  abst: L3('Sie stoßen sich ab.', '互相排斥。', 'They repel each other.'), anz: L3('Sie ziehen sich an.', '互相吸引。', 'They attract each other.'),
  anzS: L3('Sie ziehen sich schwach an.', '互相微弱地吸引。', 'They attract each other weakly.'), nix: L3('Nichts passiert.', '什么也没发生。', 'Nothing happens.'),
  roE: L3('Ladung {q} Portionen · Zeiger schlägt um {w}° aus', '电荷 {q} 份 · 指针偏转 {w}°', 'charge {q} portions · pointer deflects by {w}°'),
  out: { ok: L3('Normalbetrieb: Strom fließt über Außenleiter und Neutralleiter, das Gehäuse hat 0 V.', '正常工作：电流经火线和零线流动，外壳为 0 V。', 'Normal operation: current flows through the live and neutral wires; the housing is at 0 V.'),
    fi: L3('Fehlerstrom über den Schutzleiter – der FI-Schalter schaltet sofort ab. Gerät stromlos, Gehäuse 0 V.', '故障电流经保护地线流走——漏电保护器立即断电。电器断电，外壳 0 V。', 'Fault current through the protective earth – the RCD switches off at once. Appliance dead, housing 0 V.'),
    sich: L3('Großer Strom über den Schutzleiter – die Sicherung löst aus. Gerät stromlos, Gehäuse 0 V.', '很大的电流经保护地线流走——保险丝断开。电器断电，外壳 0 V。', 'Large current through the protective earth – the fuse trips. Appliance dead, housing 0 V.'),
    fip: L3('Strom durch den Körper – der FI-Schalter bemerkt den Fehlerstrom und schaltet in weniger als 0,03 s ab. Ein kurzer Schlag, aber nicht lebensgefährlich.', '电流流过人体——漏电保护器发现故障电流，在 0.03 s 内断电。会被电一下，但不致命。', 'Current through the body – the RCD detects the fault current and switches off in less than 0.03 s. A brief shock, but not life-threatening.'),
    tod: L3('Das Gehäuse hat 230 V. Etwa 230 mA fließen durch den Körper zur Erde – lebensgefährlich! Nichts schaltet ab.', '外壳带 230 V 电压。约 230 mA 的电流经人体流入大地——有生命危险！没有任何装置断电。', 'The housing is at 230 V. About 230 mA flow through the body to earth – life-threatening! Nothing switches off.'),
    live: L3('Das Gehäuse hat 230 V, aber noch fließt kein Fehlerstrom – nichts schaltet ab. Gefahr für den Nächsten, der es anfasst.', '外壳带 230 V 电压，但还没有故障电流——没有装置断电。下一个摸到它的人有危险。', 'The housing is at 230 V, but no fault current flows yet – nothing switches off. Danger for the next person who touches it.') },
  roR: L3('{m}, l = {l} m, A = {A} mm²: R = {r} Ω · bei 1 V fließen {i} A', '{m}，l = {l} m，A = {A} mm²：R = {r} Ω · 加 1 V 时电流 {i} A', '{m}, l = {l} m, A = {A} mm²: R = {r} Ω · at 1 V a current of {i} A flows'),
  roO: L3('I = {i} A {d} · {w}', 'I = {i} A {d} · {w}', 'I = {i} A {d} · {w}'),
  nord: L3('nach Norden', '向北', 'northwards'), sued: L3('nach Süden', '向南', 'southwards'), auf: L3('nach oben', '向上', 'upwards'), ab: L3('nach unten', '向下', 'downwards'),
  nadN: L3('Nadel zeigt nach Norden', '磁针指北', 'needle points north'), nadW: L3('Nadel um {w}° nach Westen gedreht', '磁针向西偏转 {w}°', 'needle turned {w}° to the west'), nadE: L3('Nadel um {w}° nach Osten gedreht', '磁针向东偏转 {w}°', 'needle turned {w}° to the east'),
  ringW: L3('die Nadeln stellen sich im Kreis um den Draht ({r})', '磁针围绕导线排成圆圈（{r}）', 'the needles line up in a circle around the wire ({r})'), ccw: L3('von oben gesehen gegen den Uhrzeigersinn', '从上往下看为逆时针', 'anticlockwise seen from above'), cw: L3('von oben gesehen im Uhrzeigersinn', '从上往下看为顺时针', 'clockwise seen from above'),
  tQ: L3('Kräfte zwischen den Ballons', '气球之间的力', 'Forces between the balloons'), tE: L3('Ausschlag in Abhängigkeit von der Ladung', '偏转与电荷的关系', 'Deflection as a function of charge'), tS: L3('Schaltplan: Wege des Stroms', '电路图：电流的路径', 'Circuit: paths of the current'),
  tR: L3('Widerstand R in Abhängigkeit von der Länge', '电阻 R 与长度的关系', 'Resistance R as a function of length'), tO: L3('Draufsicht (Norden oben)', '俯视图（上为北）', 'Top view (north at the top)'),
  geraet: L3('Gerät', '电器', 'appliance'), erde: L3('Erde', '大地', 'earth'), sich: L3('Sicherung', '保险丝', 'fuse'), fiK: L3('FI', '漏保', 'RCD'), gehaeuse: L3('Gehäuse', '外壳', 'housing'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- models ---------- */
const SIGN = { neutral: 0, plus: 1, minus: -1 };
export function swing(a, b) { const x = SIGN[a], y = SIGN[b]; if (!x && !y) return 0; if (!x || !y) return -5; return x === y ? 18 : -10; }
export function outcome(d, pe, fi, p) { if (!d) return 'ok'; if (pe) return fi ? 'fi' : 'sich'; if (!p) return 'live'; return fi ? 'fip' : 'tod'; }
const RHO = { kupfer: 0.017, eisen: 0.10, konstantan: 0.50 };
export const resist = (mat, l, A) => RHO[mat] * l / A;
export const deflect = I => Math.atan(Math.abs(I) / 2) * 180 / Math.PI;
const sig3 = x => { if (x === 0) return N(0, 0); let d = Math.min(5, Math.max(0, 2 - Math.floor(Math.log10(Math.abs(x))))); const r = Math.round(x * 10 ** d) / 10 ** d; while (d > 0 && Math.abs(Math.round(r * 10 ** (d - 1)) - r * 10 ** (d - 1)) < 1e-9) d--; return N(r, d); };
export function needleKompass(pos, I) { const w = (pos === 'unter' ? -1 : 1) * I / 2; return [w, -1]; }  /* [east, north-as-−z] → x, z */
export function needleRing(px, pz, I) { const r = Math.hypot(px, pz), k = 1.5 * I; return [k * pz / r, -1 - k * px / r]; }

function makeFlat(init) {
  const st = Object.assign({ mode: 'ladung', a: 'neutral', b: 'neutral', q: 0, defekt: false, pe: false, fi: false, p: false, mat: 'konstantan', l: 1, A: 0.5, aufbau: 'kompass', pos: 'unter', I: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    const sg = (k, opts, lab, num) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = num ? +v : v; }) });
    ctl.a = sg('a', ['neutral', 'plus', 'minus'], o => T(STR.chO[o])); ctl.b = sg('b', ['neutral', 'plus', 'minus'], o => T(STR.chO[o]));
    ctl.q = sl('q', -6, 6, 1, v => N(v, 0));
    ctl.defekt = tg('defekt'); ctl.pe = tg('pe'); ctl.fi = tg('fi'); ctl.p = tg('p');
    ctl.mat = sg('mat', ['kupfer', 'eisen', 'konstantan'], o => T(STR.matO[o]));
    ctl.l = sl('l', 0.5, 4, 0.5, v => N(v, 1));
    ctl.A = sg('A', [0.5, 1, 2], o => N(o, o < 1 ? 1 : 0) + ' mm²', true);
    ctl.aufbau = sg('aufbau', ['kompass', 'ring'], o => T(STR.aufbauO[o])); ctl.pos = sg('pos', ['unter', 'ueber'], o => T(STR.posO[o]));
    ctl.I = sl('I', -5, 5, 1, v => N(v, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ ladung: ['a', 'b'], elektroskop: ['q'], schutz: ['defekt', 'pe', 'fi', 'p'], draht: ['mat', 'l', 'A'], oersted: st.aufbau === 'kompass' ? ['aufbau', 'pos', 'I'] : ['aufbau', 'I'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'ladung') { see(`q:${st.a}:${st.b}`); const w = swing(st.a, st.b); ro = T(STR.roQ).replace('{a}', T(STR.chO[st.a])).replace('{b}', T(STR.chO[st.b])).replace('{r}', T(w === 0 ? STR.nix : w > 0 ? STR.abst : w === -5 ? STR.anzS : STR.anz)); }
    else if (M === 'elektroskop') { see(`e:${st.q}`); ro = T(STR.roE).replace('{q}', N(st.q, 0)).replace('{w}', N(8 * Math.abs(st.q), 0)); }
    else if (M === 'schutz') { const b = x => x ? 1 : 0; see(`s:${b(st.defekt)}:${b(st.pe)}:${b(st.fi)}:${b(st.p)}`); ro = T(STR.out[outcome(st.defekt, st.pe, st.fi, st.p)]); }
    else if (M === 'draht') { see(`r:${st.mat}:${st.l}:${st.A}`); const r = resist(st.mat, st.l, st.A); ro = T(STR.roR).replace('{m}', T(STR.matO[st.mat])).replace('{l}', N(st.l, 1)).replace('{A}', N(st.A, st.A < 1 ? 1 : 0)).replace('{r}', sig3(r)).replace('{i}', sig3(1 / r)); }
    else { const ring = st.aufbau === 'ring'; see(`o:${st.aufbau}:${ring ? '-' : st.pos}:${st.I}`);
      const dir = T(st.I === 0 ? { de: '', zh: '', en: '' } : ring ? (st.I > 0 ? STR.auf : STR.ab) : (st.I > 0 ? STR.nord : STR.sued));
      let w; if (st.I === 0) w = T(STR.nadN); else if (ring) w = T(STR.ringW).replace('{r}', T(st.I > 0 ? STR.ccw : STR.cw));
      else { const [e] = needleKompass(st.pos, st.I); w = T(e < 0 ? STR.nadW : STR.nadE).replace('{w}', N(deflect(st.I), 0)); }
      ro = T(STR.roO).replace('{i}', N(st.I, 0)).replace(' {d}', dir ? ' ' + dir : '').replace('{w}', w); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const title = k => tx(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const arrow = (x1, y1, x2, y2, c, sw = 2) => { line(x1, y1, x2, y2, `stroke:${c};stroke-width:${sw}`); const a = Math.atan2(y2 - y1, x2 - x1), h = 6;
      s.el('path', { d: `M${x2},${y2}L${x2 - h * Math.cos(a - 0.45)},${y2 - h * Math.sin(a - 0.45)}L${x2 - h * Math.cos(a + 0.45)},${y2 - h * Math.sin(a + 0.45)}Z`, style: `fill:${c}` }); };
    const sym = c => ({ neutral: '0', plus: '+', minus: '−' })[c];
    if (M === 'ladung') {
      title('tQ'); const w = st.hide ? 0 : swing(st.a, st.b);
      [[st.a, 130], [st.b, 210]].forEach(([c, x]) => { s.el('circle', { cx: x, cy: 85, r: 22, style: `fill:${c === 'plus' ? '#e8a0a0' : c === 'minus' ? '#9fb8d6' : '#ddd'};stroke:var(--muted)` }); tx(x, 92, sym(c), 20, 'middle', 'var(--text)', 700); });
      if (w > 0) { arrow(106, 85, 76, 85, '#c0392b'); arrow(234, 85, 264, 85, '#c0392b'); } else if (w < 0) { const L = w === -5 ? 12 : 24; arrow(154, 125, 154 + L, 125, '#2f8f5b'); arrow(186, 125, 186 - L, 125, '#2f8f5b'); }
    } else if (M === 'elektroskop') {
      title('tE'); const X = q => 40 + (q + 6) * 22, Y = w => 150 - w * 2.2;
      line(40, 150, 304, 150, 'stroke:var(--muted)'); line(170, 150, 170, 40, 'stroke:var(--muted);stroke-dasharray:2 2');
      s.el('path', { d: `M${X(-6)},${Y(48)}L${X(0)},${Y(0)}L${X(6)},${Y(48)}`, style: 'fill:none;stroke:#2f6fae;stroke-width:1.5' });
      for (const q of [-6, -3, 0, 3, 6]) tx(X(q), 162, N(q, 0), 7.5);
      if (!st.hide) s.el('circle', { cx: X(st.q), cy: Y(8 * Math.abs(st.q)), r: 4, style: 'fill:#d0632c' });
      tx(44, 40, '48°', 7.5, 'start');
    } else if (M === 'schutz') {
      title('tS'); const o = st.hide ? '' : outcome(st.defekt, st.pe, st.fi, st.p), red = '#c0392b';
      const L = (x1, y1, x2, y2, c, on) => line(x1, y1, x2, y2, `stroke:${c};stroke-width:${on ? 3.5 : 1.8}`);
      L(20, 40, 230, 40, '#8b5a2b', o === 'ok' || o === 'tod' || o === 'fip'); tx(20, 34, 'L', 8, 'start', '#8b5a2b', 700);
      L(20, 70, 230, 70, '#2f6fae', o === 'ok'); tx(20, 64, 'N', 8, 'start', '#2f6fae', 700);
      L(20, 100, 230, 100, '#b5a800', false); if (!st.pe) { line(150, 96, 160, 104, 'stroke:' + red + ';stroke-width:2'); line(150, 104, 160, 96, 'stroke:' + red + ';stroke-width:2'); } tx(20, 94, 'PE', 8, 'start', '#8a8200', 700);
      s.el('rect', { x: 50, y: 33, width: 24, height: 14, style: 'fill:var(--bg);stroke:var(--muted)' }); tx(62, 56, T(STR.sich), 7);
      if (st.fi) { s.el('rect', { x: 90, y: 30, width: 22, height: 46, style: 'fill:var(--bg);stroke:var(--muted)' }); tx(101, 86, T(STR.fiK), 7.5, 'middle', 'var(--text)', 700); }
      s.el('rect', { x: 230, y: 30, width: 70, height: 80, style: `fill:${o === 'live' || o === 'tod' ? '#f3c6c0' : 'var(--bg)'};stroke:var(--text);stroke-width:1.5` });
      tx(265, 74, T(STR.geraet), 8, 'middle', 'var(--text)', 600);
      if (st.defekt) line(230, 40, 245, 55, `stroke:${red};stroke-width:2.5`);
      if (st.p) { line(300, 90, 325, 120, 'stroke:var(--text);stroke-width:2'); line(325, 120, 325, 160, `stroke:${o === 'tod' || o === 'fip' ? red : 'var(--text)'};stroke-width:${o === 'tod' || o === 'fip' ? 3 : 2}`); }
      line(200, 160, 335, 160, 'stroke:var(--muted)'); tx(210, 156, T(STR.erde), 7, 'start');
      if (o === 'sich' || o === 'fi') line(20, 100, 230, 100, `stroke:${red};stroke-width:3.5`);
    } else if (M === 'draht') {
      title('tR'); const X = l => 40 + l * 64, rMax = resist(st.mat, 4, st.A), Y = r => 150 - r / rMax * 110;
      line(40, 150, 310, 150, 'stroke:var(--muted)'); line(40, 150, 40, 30, 'stroke:var(--muted)');
      if (!st.hide) line(X(0), Y(0), X(4), Y(rMax), 'stroke:#2f6fae;stroke-width:1.5'); for (const l of [1, 2, 3, 4]) tx(X(l), 162, N(l, 0) + ' m', 7);
      if (!st.hide) tx(44, 36, sig3(rMax) + ' Ω', 7.5, 'start');
      if (!st.hide) s.el('circle', { cx: X(st.l), cy: Y(resist(st.mat, st.l, st.A)), r: 4, style: 'fill:#d0632c' });
    } else {
      title('tO'); const cx = 170, cy = 92, red = '#c0392b';
      const needle = (x, y, v, len = 20) => { if (st.hide) v = [0, -1]; const n = Math.hypot(v[0], v[1]), ux = v[0] / n, uz = v[1] / n;
        line(x - ux * len, y - uz * len, x, y, 'stroke:#888;stroke-width:3'); line(x, y, x + ux * len, y + uz * len, `stroke:${red};stroke-width:3`); };
      if (st.aufbau === 'kompass') { s.el('circle', { cx, cy, r: 30, style: 'fill:none;stroke:var(--muted)' }); needle(cx, cy, needleKompass(st.pos, st.I), 24);
        line(cx, 25, cx, 160, `stroke:#b87333;stroke-width:${st.pos === 'ueber' ? 3 : 5};opacity:${st.pos === 'ueber' ? 0.5 : 0.9}`);
        if (st.I && !st.hide) arrow(cx + 40, st.I > 0 ? 70 : 40, cx + 40, st.I > 0 ? 40 : 70, '#b87333');
      } else { s.el('circle', { cx, cy, r: 6, style: 'fill:#b87333' }); tx(cx, cy + 3, st.I > 0 ? '•' : st.I < 0 ? '×' : '', 9, 'middle', '#fff', 700);
        for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, px = Math.cos(a), pz = -Math.sin(a); needle(cx + px * 52, cy + pz * 52, needleRing(px, pz, st.I), 12); } }
      tx(320, 30, 'N ↑', 9, 'end', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'a', 'b', 'q', 'defekt', 'pe', 'fi', 'p', 'mat', 'l', 'A', 'aufbau', 'pos', 'I'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { ladung: [V(0, 0.42, 1.3), V(0, 0.34, 0)], elektroskop: [V(0.2, 0.38, 1.0), V(0, 0.24, 0)], schutz: [V(0.15, 0.5, 1.15), V(0.05, 0.2, 0)], draht: [V(0, 0.32, 0.62), V(0, 0.05, 0)], oersted: [V(0.25, 0.45, 0.52), V(0, 0.06, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.ladung[0], target: CAM.ladung[1], fov: 38, minDistance: 0.3, maxDistance: 8, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5 }, o));
  const lb = Array.from({ length: 6 }, () => bench.label(V(0, 0, 0), { offset: V(0, 0.03, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const rod = (a, b, r, m, parent = dyn) => { const d = b.clone().sub(a), o = add(new THREE.CylinderGeometry(r, r, d.length(), 12), m, 0, 0, 0, parent); o.position.copy(a).add(b).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return o; };
  const compass = (x, y, z, v, sc = 1) => { add(new THREE.CylinderGeometry(0.045 * sc, 0.045 * sc, 0.012, 32), mat(0xf4f1ea), x, y, z); const g = new THREE.Group(); g.position.set(x, y + 0.012, z); dyn.add(g);
    const nn = add(new THREE.ConeGeometry(0.008 * sc, 0.04 * sc, 8), mat(0xc0392b), 0, 0, -0.02 * sc, g); nn.rotation.x = -Math.PI / 2;
    const ss = add(new THREE.ConeGeometry(0.008 * sc, 0.04 * sc, 8), mat(0x777777), 0, 0, 0.02 * sc, g); ss.rotation.x = Math.PI / 2; g.rotation.y = Math.atan2(-v[0], -v[1]); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const kk = JSON.stringify([M, st.a, st.b, st.q, st.defekt, st.pe, st.fi, st.p, st.mat, st.l, st.A, st.aufbau, st.pos, st.I, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (M === 'ladung') {
      const wood = mat(0x8a6a3a); add(new THREE.BoxGeometry(0.02, 0.62, 0.02), wood, -0.4, 0.31, -0.05); add(new THREE.BoxGeometry(0.02, 0.62, 0.02), wood, 0.4, 0.31, -0.05); add(new THREE.BoxGeometry(0.84, 0.02, 0.02), wood, 0, 0.62, -0.05);
      const w = (st.hide ? 0 : swing(st.a, st.b)) * Math.PI / 180, len = 0.32, col = c => c === 'plus' ? 0xe06a5a : c === 'minus' ? 0x4f86c6 : 0xd9d2c3;
      [[st.a, -0.14, 1], [st.b, 0.14, -1]].forEach(([c, x0, sgn], i) => { const g = new THREE.Group(); g.position.set(x0, 0.61, -0.05); g.rotation.z = -sgn * w; dyn.add(g);
        rod(V(0, 0, 0), V(0, -len, 0), 0.0012, mat(0x333333), g); const bl = add(new THREE.SphereGeometry(0.065, 28, 20), mat(col(c), { roughness: 0.3 }), 0, -len - 0.065, 0, g); bl.scale.y = 1.2;
        const wp = V(0, -len - 0.065, 0).applyAxisAngle(V(0, 0, 1), -sgn * w).add(g.position); label(i, V(wp.x, wp.y + 0.1, wp.z + 0.07), ({ neutral: '0', plus: '+ + +', minus: '− − −' })[c]); });
    } else if (M === 'elektroskop') {
      add(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 32), mat(0x444444), 0, 0.01, 0);
      add(new THREE.TorusGeometry(0.14, 0.01, 12, 56), mat(0x555555, { metalness: 0.5 }), 0, 0.16, 0);
      add(new THREE.CylinderGeometry(0.14, 0.14, 0.004, 48), mat(0xf4f1ea), 0, 0.16, -0.02).rotation.x = Math.PI / 2;
      rod(V(0, 0.16, 0.005), V(0, 0.38, 0.005), 0.006, mat(0xb0b6bb, { metalness: 0.8, roughness: 0.3 }));
      add(new THREE.SphereGeometry(0.025, 20, 14), mat(0xb0b6bb, { metalness: 0.8, roughness: 0.3 }), 0, 0.4, 0.005);
      const g = new THREE.Group(); g.position.set(0, 0.16, 0.012); g.rotation.z = -(st.hide ? 0 : 8 * Math.abs(st.q)) * Math.PI / 180; dyn.add(g);
      add(new THREE.BoxGeometry(0.006, 0.2, 0.003), mat(0xd0632c), 0, 0.02, 0, g);
      for (let k = 0; k <= 6; k++) { const a = -k * 8 * Math.PI / 180; add(new THREE.BoxGeometry(0.003, 0.012, 0.002), mat(0x222222), 0.115 * Math.sin(-a), 0.16 + 0.115 * Math.cos(a), 0.017); }
      label(0, V(0, 0.45, 0), 'Q = ' + (st.q > 0 ? '+' : '') + N(st.q, 0));
    } else if (M === 'schutz') {
      const o = st.hide ? '' : outcome(st.defekt, st.pe, st.fi, st.p), liveH = o === 'live' || o === 'tod';
      const hm = mat(liveH ? 0xc8604f : 0xb8bec5, { metalness: 0.7, roughness: 0.3, emissive: liveH ? 0x401010 : 0x000000 });
      add(new THREE.BoxGeometry(0.26, 0.18, 0.16), hm, 0.15, 0.09, 0); add(new THREE.BoxGeometry(0.2, 0.01, 0.03), mat(0x222222), 0.15, 0.185, -0.03); add(new THREE.BoxGeometry(0.2, 0.01, 0.03), mat(0x222222), 0.15, 0.185, 0.03);
      label(0, V(0.15, 0.24, 0), T(STR.gehaeuse) + (st.hide ? '' : ': ' + (liveH ? '230 V' : '0 V')));
      add(new THREE.BoxGeometry(0.16, 0.3, 0.04), mat(0xeeeeee), -0.35, 0.3, -0.12);
      const lamp = (x, y, ok, txt, i) => { add(new THREE.SphereGeometry(0.014, 14, 10), new THREE.MeshBasicMaterial({ color: st.hide ? 0x999999 : ok ? 0x2ecc71 : 0xe74c3c }), x, y, -0.095); label(i, V(x, y + 0.03, -0.09), txt); };
      lamp(-0.38, 0.38, o !== 'sich', T(STR.sich), 1); if (st.fi) lamp(-0.32, 0.26, !(o === 'fi' || o === 'fip'), T(STR.fiK), 2);
      const cols = [[0x8b5a2b, 0.0], [0x2f6fae, 0.012], [0xd4c21a, 0.024]];
      cols.forEach(([c, dz], i) => { if (i === 2 && !st.pe) { rod(V(-0.3, 0.2, -0.1 + dz), V(-0.12, 0.03, 0.02 + dz), 0.004, mat(c)); return; } rod(V(-0.3, 0.2, -0.1 + dz), V(0.02, 0.05, -0.02 + dz), 0.004, mat(c)); });
      if (st.p) { const arm = mat(0xf2c9a0); rod(V(0.45, 0.35, 0.05), V(0.29, 0.12, 0.02), 0.018, arm); add(new THREE.SphereGeometry(0.022, 14, 10), arm, 0.285, 0.115, 0.02);
        if (o === 'tod' || o === 'fip') { add(new THREE.SphereGeometry(0.03, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.7 }), 0.285, 0.115, 0.02); } }
    } else if (M === 'draht') {
      add(new THREE.BoxGeometry(0.9, 0.02, 0.24), mat(0x5d4a36), 0, 0.01, 0);
      const len = 0.08 + st.l * 0.18, x0 = -len / 2, x1 = len / 2, r = 0.0025 * Math.sqrt(st.A / 0.5);
      [x0, x1].forEach(x => add(new THREE.CylinderGeometry(0.012, 0.012, 0.07, 16), mat(0x333333), x, 0.055, 0));
      const wc = { kupfer: 0xd07a3c, eisen: 0x60656b, konstantan: 0xc8ccd0 }[st.mat];
      rod(V(x0, 0.08, 0), V(x1, 0.08, 0), r * 1.6, mat(wc, { metalness: 0.85, roughness: 0.3 }));
      add(new THREE.BoxGeometry(0.16, 0.08, 0.05), mat(0xf1c40f), 0, 0.06, -0.08);
      label(0, V(0, 0.11, -0.08), st.hide ? 'R = ?' : 'R = ' + sig3(resist(st.mat, st.l, st.A)) + ' Ω');
      label(1, V(0, 0.16, -0.08), T(STR.matO[st.mat]) + ', ' + N(st.l, 1) + ' m, ' + N(st.A, st.A < 1 ? 1 : 0) + ' mm²');
    } else {
      add(new THREE.BoxGeometry(0.6, 0.015, 0.6), mat(0xe8e2d6), 0, 0.008, 0);
      label(5, V(0, 0.03, -0.33), 'N');
      const I = st.hide ? 0 : st.I, cu = mat(0xb87333, { metalness: 0.7, roughness: 0.35 });
      if (st.aufbau === 'kompass') {
        const wy = 0.1; rod(V(0, wy, 0.3), V(0, wy, -0.3), 0.004, cu); [0.3, -0.3].forEach(z => add(new THREE.BoxGeometry(0.03, wy, 0.03), mat(0x8a6a3a), 0, wy / 2, z));
        const cy = st.pos === 'unter' ? 0.03 : wy + 0.03; if (st.pos === 'ueber') add(new THREE.BoxGeometry(0.12, 0.006, 0.12), mat(0xcccccc, { transparent: true, opacity: 0.5 }), 0, wy + 0.02, 0);
        compass(0, cy, 0, needleKompass(st.pos, I), 1.4);
        if (st.I && !st.hide) label(0, V(0.03, wy + 0.03, st.I > 0 ? -0.2 : 0.2), 'I ' + (st.I > 0 ? '↑ N' : '↓ S'));
      } else {
        rod(V(0, 0.015, 0), V(0, 0.4, 0), 0.005, cu);
        for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, px = Math.cos(a), pz = -Math.sin(a); compass(px * 0.16, 0.016, pz * 0.16, needleRing(px, pz, I), 1.1); }
        if (st.I && !st.hide) label(0, V(0, 0.42, 0), 'I ' + (st.I > 0 ? '↑' : '↓'));
      }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.strom3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
