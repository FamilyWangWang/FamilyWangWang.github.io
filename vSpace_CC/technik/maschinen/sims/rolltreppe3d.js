/* Escalator – lesson TM-B11, built on mathe/idee/sims/kit3d.js (ES module).
   model: 0.5 m/s, steps 0.4 m deep (75 steps a minute), 30°, slope 4 m long = 10 steps; people of 70 kg, 10 N/kg; motor 1.4 kW without people, ±0.175 kW per person on the slope.
   walkers climb with 0.5 m/s on top of that and keep a steps distance.
   keys teil 'stufe' (k 1 | 2 rails) | 'menge' (a 0 = all stand | 2 | 3 | 4 steps between walkers) | 'motor' (r 'auf' | 'ab', n 0 … 20 people)
   seen 'k:<k>' · 'a:<a>' · '<r>:<n>'. Registers window.Sims.rolltreppe3d(init). */
import { T, L3, V, COL, THREE, fill, nz, sg, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), menge = a => (a ? 75 + 150 / a : 150), kW = (r, n) => 1.4 + (r === 'auf' ? 0.175 : -0.175) * n;
const S = 0.4, W = Math.PI / 6, E1 = 0.5, H = 4 * S, GES = 2 * E1 + H, D = 0.16, WEICH = 0.25;
/** rail: [x, y, slope] at length u; flat – 30° – flat with soft bends */
const PFAD = (() => { const P = []; let x = -1.2, y = 0.16; const n = 400, d = GES / n; for (let i = 0; i <= n; i++) { const u = i * d, g = W * Math.max(0, Math.min(1, (u - E1 + WEICH / 2) / WEICH)) * Math.max(0, Math.min(1, (GES - E1 + WEICH / 2 - u) / WEICH)); P.push([x, y, g]); x += d * Math.cos(g); y += d * Math.sin(g); } return u => { const q = Math.max(0, Math.min(1, u / GES)) * n, i = Math.min(n - 1, Math.floor(q)), f = q - i; return P[i].map((v, j) => v + (P[i + 1][j] - v) * f); }; })();
const modell = {
  cam: [V(-0.5, 1.5, 3.5), V(0.02, 0.76, 0)], schem: s => ({ stufe: L3('Eine Stufe von der Seite', '从侧面看一级台阶', 'One step from the side'), menge: L3('Menschen in einer Minute', '每分钟运送的人数', 'People in one minute'), motor: L3('Leistung des Motors', '电动机的功率', 'Power of the motor') })[s.teil], init: { teil: 'stufe', k: 2, a: 0, r: 'auf', n: 0 },
  ctl: {
    k: { t: 'seg', label: L3('Die zwei Rollenpaare laufen auf', '两对滚轮行走在', 'The two pairs of rollers run on'), opts: [[1, L3('derselben Schiene', '同一条轨道', 'the same rail')], [2, L3('zwei Schienen', '两条轨道', 'two rails')]], vis: w('stufe') },
    a: { t: 'seg', label: L3('Linke Seite', '左侧', 'Left side'), opts: [[0, L3('alle stehen', '都站着', 'all stand')], ...[2, 3, 4].map(x => [x, L3(`gehen, alle ${x} Stufen`, `走动，每隔 ${x} 级`, `walk, every ${x} steps`)])], many: true, vis: w('menge') },
    r: { t: 'seg', label: L3('Richtung', '方向', 'Direction'), opts: [['auf', L3('aufwärts', '向上', 'up')], ['ab', L3('abwärts', '向下', 'down')]], vis: w('motor') }, n: { t: 'sl', min: 0, max: 20, step: 4, label: L3('Menschen auf der Schräge', '斜坡上的人数', 'People on the slope'), vis: w('motor') }
  },
  see: s => (s.hide ? [] : [s.teil === 'stufe' ? 'k:' + s.k : s.teil === 'menge' ? 'a:' + s.a : s.r + ':' + s.n]),
  ro(s) {
    if (s.teil === 'stufe') return s.k === 2 ? T(L3('Die Stufe bleibt überall waagerecht.', '台阶在任何地方都保持水平。', 'The step stays level everywhere.')) : T(L3('Auf der Schräge kippt die Stufe um 30°.', '在斜坡上台阶倾斜 30°。', 'On the slope the step tilts by 30°.'));
    if (s.teil === 'menge') return fill(s.a ? L3('Rechts 75, links {l}: zusammen {n} Menschen je Minute.', '右侧 75，左侧 {l}：每分钟共 {n} 人。', 'Right 75, left {l}: together {n} people per minute.') : L3('Rechts 75, links 75: zusammen 150 Menschen je Minute.', '右侧 75，左侧 75：每分钟共 150 人。', 'Right 75, left 75: together 150 people per minute.'), { l: nz(150 / s.a, 1), n: nz(menge(s.a), 1) });
    const p = kW(s.r, s.n); return p < -1e-9 ? fill(L3('Die Menschen treiben an. Der Motor bremst und liefert {p} kW.', '乘客带动扶梯。电动机制动并送出 {p} kW。', 'The people drive it. The motor brakes and delivers {p} kW.'), { p: nz(-p, 2) }) : fill(L3('Der Motor braucht {p} kW.', '电动机需要 {p} kW。', 'The motor needs {p} kW.'), { p: nz(Math.abs(p), 2) });
  },
  draw(s, g) {
    if (s.teil === 'stufe') {
      const P = [...Array(61)].map((_, i) => PFAD(GES * i / 60)), X = x => 168 + x * 118, Y = y => 158 - y * 118; g.path(P.map(p => [X(p[0]), Y(p[1])]), `stroke:${COL.gold};stroke-width:2.4`); if (s.k === 2) g.path(P.map(p => [X(p[0] - 0.1), Y(p[1] - 0.09)]), `stroke:${COL.blue};stroke-width:2.4`); if (s.hide) { g.tx(150, 60, '?', 24, 'middle', COL.red, 700); return; }
      [0.25, 1.3, 2.35].forEach(u => { const p = PFAD(u), a = s.k === 1 ? p[2] : 0, q = (x, y) => [X(p[0] + x * Math.cos(a) - y * Math.sin(a)), Y(p[1] + x * Math.sin(a) + y * Math.cos(a))]; g.poly([q(-D, 0.1), q(0, 0.1), q(0, 0), q(-D, -0.0)], 'fill:var(--text);opacity:.75'); const r = s.k === 2 ? [X(p[0] - 0.1), Y(p[1] - 0.09)] : q(-0.14, 0); g.dot(...q(0, 0), COL.gold, 4); g.dot(...r, COL.blue, 4); }); return;
    }
    if (s.teil === 'menge') { g.line(34, 142, 332, 142, 'stroke:var(--text);stroke-width:1.2'); [0, 2, 3, 4].forEach((a, i) => { const x = 46 + i * 74, da = a === s.a; g.tx(x + 24, 156, a ? T(L3(`geht, ${a}`, `走，隔${a}级`, `walk, ${a}`)) : T(L3('steht', '站', 'stand')), 10, 'middle', 'var(--text)', da ? 700 : 500); if (da && s.hide) { g.tx(x + 24, 110, '?', 24, 'middle', COL.red, 700); return; } if (!da && !s.seen.includes('a:' + a) && !(s.hide && a === 0)) return; const o = da ? 1 : 0.4, h = menge(a) * 0.72; g.rect(x, 142 - 54, 48, 54, `fill:${COL.blue};opacity:${o}`); g.rect(x, 142 - h, 48, h - 54, `fill:${COL.gold};opacity:${o}`); g.tx(x + 24, 136 - h, nz(menge(a), 1), 11, 'middle', 'var(--text)', 700); }); g.tx(34, 12, T(L3('blau: rechts · gelb: links', '蓝：右侧 · 黄：左侧', 'blue: right · yellow: left')), 10, 'start'); return; }
    const a = g.axes({ x0: 0, x1: 20, y0: -3, y1: 6, xs: [0, 4, 8, 12, 16, 20], ys: [-2, 0, 2, 4, 6], xl: '', yl: 'kW', t: 16, b: 156 }); a.txt(20, 0, T(L3('Menschen', '人数', 'people')), 'var(--muted)', 9, 'end', 0, -5); if (s.hide) { a.seg(s.n, -3, s.n, 6, `stroke:${COL.red};stroke-width:1.2;stroke-dasharray:4 3`); g.tx(a.X(s.n) - 14, a.Y(-1.7), '?', 24, 'middle', COL.red, 700); return; } a.fn(n => kW(s.r, n), s.r === 'auf' ? COL.red : COL.green, 2.2); a.dot(s.n, kW(s.r, s.n), 'var(--text)', 4.5);
  },
  build(s, k) {
    k.box(3.0, 0.04, 1.1, 0xb9b2a4, 0.1, 0, 0); const B = 0.2, Z0 = [0.1, -0.1], st = [], leute = []; const rail = (dx, dy, c) => [-1, 1].forEach(v => k.tube([...Array(50)].map((_, i) => { const p = PFAD(GES * i / 49); return V(p[0] + dx, p[1] + dy, v * (B + 0.02)); }), 0.009, c)); rail(0, 0, 0xe0a020); if (s.k === 2 && s.teil === 'stufe') rail(-0.1, -0.09, 0x2f6fae);
    const o1 = PFAD(GES); k.box(0.5, o1[1] + 0.1, 0.5, 0x9aa1a6, o1[0] + 0.25, (o1[1] + 0.1) / 2, 0); k.box(0.3, 0.26, 0.5, 0x9aa1a6, -1.2 - 0.3, 0.13, 0); if (s.teil !== 'stufe') k.tube([...Array(50)].map((_, i) => { const p = PFAD(GES * i / 49); return V(p[0], p[1] + 0.44, -B - 0.05); }), 0.022, 0x24282c);
    const figur = (g, c) => { const b = k.cyl(0.042, 0.2, c, 0, 0.1, 0), h = k.ball(0.036, 0xe8b98f, 0, 0.24, 0); g.add(b, h); };
    for (let i = 0; i < 17; i++) { const g = new THREE.Group(); k.dyn.add(g); const a = k.box(D * 0.97, 0.025, 2 * B, 0x5d666d, -D / 2, 0.1, 0), b = k.box(0.02, 0.1, 2 * B, 0x7b858c, -0.01, 0.05, 0); g.add(a, b); [[0, 0, 0xe0a020], ...(s.k === 2 ? [[-0.1, -0.09, 0x2f6fae]] : [[-0.14, 0, 0x2f6fae]])].forEach(([x, y, c]) => [-1, 1].forEach(v => { const r = k.cyl(0.02, 0.02, c, x, y, v * (B + 0.005)); r.rotation.x = Math.PI / 2; g.add(r); }));
      const C = [0xc44832, 0x2e8a6e, 0x7a4fa3, 0x2f6fae][i % 4], setz = z => { const q = new THREE.Group(); q.position.set(-D / 2, 0.112, z); figur(q, C); g.add(q); }; if (s.teil === 'stufe' ? i % 4 === 0 : s.teil === 'menge') setz(Z0[0]); if (s.teil === 'menge' && !s.a && !s.hide) setz(Z0[1]); st.push({ g, u: i * D }); }
    if (s.teil === 'menge' && s.a && !s.hide) for (let i = 0; i < Math.ceil(GES / (s.a * D)); i++) { const q = new THREE.Group(); k.dyn.add(q); figur(q, 0xe0a020); leute.push({ q, u: i * s.a * D }); }
    if (s.teil === 'motor') for (let i = 0; i < s.n; i++) { const j = Math.floor(i / 2), q = new THREE.Group(); k.dyn.add(q); figur(q, [0xc44832, 0x2e8a6e, 0x7a4fa3, 0x2f6fae][i % 4]); leute.push({ q, j, z: Z0[i % 2] }); }
    if (s.teil === 'motor') { k.label(V(1.2, 1.35, 0), s.hide ? '?' : sg(kW(s.r, s.n), 2) + ' kW'); k.box(0.16, 0.16, 0.2, 0x2f6fae, o1[0] + 0.25, o1[1] + 0.18, 0); } else if (s.hide) k.label(V(0, 1.2, 0), '?'); else if (s.teil === 'menge') k.label(V(0, 1.3, 0), nz(menge(s.a), 1) + ' / min'); return { st, leute, t: 0 };
  },
  frame(s, dt, r) {
    r.t += Math.min(dt, 0.1); const v = 0.5 * S, ab = s.teil === 'motor' && s.r === 'ab' ? -1 : 1, m = 17 * D, mod = u => ((u % m) + m) % m; if (s.hide && s.teil === 'stufe') r.t = 0;
    r.st.forEach(o => { const u = mod(o.u + ab * v * r.t), p = PFAD(u); o.g.position.set(p[0], p[1], 0); o.g.rotation.z = s.teil === 'stufe' && s.k === 1 ? p[2] : 0; o.g.visible = u <= GES && !(s.hide && s.teil === 'stufe'); });
    r.leute.forEach(l => { if (l.j === undefined) { const M = Math.ceil(GES / (s.a * D)) * s.a * D, u = (l.u + 2 * v * r.t) % M, p = PFAD(Math.min(u, GES)); l.q.visible = u <= GES; l.q.position.set(p[0], p[1] + 0.112, Z0B); return; } const u0 = E1 + D * (0.5 + l.j), h = ((ab * v * r.t) % D + D) % D, p = PFAD(u0 + h); l.q.position.set(p[0] - D / 2, p[1] + 0.112, l.z); });
  }
};
const Z0B = -0.1;
window.Sims = window.Sims || {};
window.Sims.rolltreppe3d = makeSim({ modell });
