/* Take-off: stop or go on after an engine failure – lesson M-C38, built on mathe/idee/sims/kit3d.js (ES module).
   model: runway; acceleration 2 m/s² with both engines, 1 m/s² with one; lift-off at 80 m/s; stopping: 2 s reaction at constant speed, then braking 3 m/s² (dry) or 1.5 m/s² (wet).
   go: v²/(2·2) + (80² − v²)/(2·1); stop: v²/(2·2) + 2 v + v²/(2 b). v = speed at the moment of the failure.
   keys teil 'wahl' (v 40 … 80, L 2400, b 3) | 'nass' (v, b 3 | 1.5, L 2400) | 'kurz' (L 1900 … 2700, v 70, b 3)
   seen 'v:<v>' · 'n:<b>:<v>' · 'L:<L>'. Registers window.Sims.startbahn3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), VR = 80, an = v => v * v / 4, weiter = v => an(v) + (VR * VR - v * v) / 2, halt = (v, b) => an(v) + 2 * v + v * v / (2 * b);
const La = s => (s.teil === 'kurz' ? s.L : 2400), Br = s => (s.teil === 'nass' ? s.b : 3), vw = s => (s.teil === 'kurz' ? 70 : s.v);
const grenze = (L, b) => { const a = 0.25 + 1 / (2 * b); return [Math.sqrt(Math.max(0, 4 * (3200 - L))), (-2 + Math.sqrt(4 + 4 * a * L)) / (2 * a)]; };
const modell = {
  cam: [V(0.1, 1.15, 2.35), V(0, 0.12, 0.05)], schem: () => L3('Nötige Strecke je nach Tempo beim Ausfall', '所需跑道长度与故障时的速度', 'Distance needed by speed at the failure'), init: { teil: 'wahl', v: 50, b: 3, L: 2400 },
  ctl: {
    v: { t: 'sl', min: 40, max: 80, step: 5, fmt: v => nz(v) + ' m/s', label: L3('Tempo, wenn ein Triebwerk ausfällt', '一台发动机失效时的速度', 'Speed when one engine fails'), vis: w('wahl', 'nass') },
    b: { t: 'seg', label: L3('Bahn', '跑道', 'Runway'), opts: [[3, L3('trocken', '干', 'dry')], [1.5, L3('nass', '湿', 'wet')]], vis: w('nass') },
    L: { t: 'sl', min: 1900, max: 2700, step: 100, fmt: v => nz(v) + ' m', label: L3('Länge der Bahn', '跑道长度', 'Length of the runway'), vis: w('kurz') }
  },
  see: s => (s.hide ? [] : [s.teil === 'wahl' ? 'v:' + s.v : s.teil === 'nass' ? 'n:' + s.b + ':' + s.v : 'L:' + s.L]),
  ro: s => {
    const L = La(s), b = Br(s); if (s.teil === 'kurz') { const [a, e] = grenze(L, b); return a > e ? fill(L3('Lücke: Zwischen {e} und {a} m/s reicht die Bahn weder zum Anhalten noch zum Abheben.', '缺口：速度在 {e} 到 {a} m/s 之间时，跑道既不够停下，也不够起飞。', 'Gap: between {e} and {a} m/s the runway is enough neither for stopping nor for taking off.'), { a: nz(a, 1), e: nz(e, 1) }) : T(L3('Keine Lücke: Bei jedem Tempo geht mindestens eines von beiden.', '没有缺口：在任何速度下，至少有一种办法可行。', 'No gap: at every speed at least one of the two works.')); }
    const h = halt(s.v, b) <= L, c = weiter(s.v) <= L; return fill(L3('Anhalten: {h} m. Weiter starten: {w} m. Möglich: {x}.', '停下：{h} m。继续起飞：{w} m。可行：{x}。', 'Stopping: {h} m. Going on: {w} m. Possible: {x}.'), { h: nz(halt(s.v, b), 0), w: nz(weiter(s.v), 0), x: T(h && c ? L3('beides', '两种都行', 'both') : h ? L3('nur anhalten', '只能停下', 'only stopping') : c ? L3('nur weiter', '只能继续', 'only going on') : L3('nichts von beiden', '都不行', 'neither')) });
  },
  draw(s, g) {
    const X = v => 42 + (v - 40) / 40 * 250, Y = d => 148 - (d - 600) / 2400 * 130, L = La(s), b = Br(s), st = 'stroke:var(--muted);stroke-width:0.5;opacity:0.45'; [1000, 1500, 2000, 2500].forEach(d => { g.line(42, Y(d), 292, Y(d), st); g.tx(38, Y(d) + 3, nz(d), 9.5, 'end'); }); [40, 50, 60, 70, 80].forEach(v => { g.line(X(v), 148, X(v), 18, st); g.tx(X(v), 160, nz(v), 9.5); });
    g.line(42, 148, 298, 148, 'stroke:var(--text);stroke-width:1.4'); g.line(42, 148, 42, 14, 'stroke:var(--text);stroke-width:1.4'); g.tx(46, 12, T(L3('Strecke in m', '距离，m', 'distance in m')), 10, 'start', 'var(--text)', 700); g.tx(292, 174, T(L3('Tempo beim Ausfall in m/s', '故障时的速度，m/s', 'speed at the failure in m/s')), 10, 'end', 'var(--text)', 700);
    g.line(42, Y(L), 292, Y(L), `stroke:${COL.red};stroke-width:1.8;stroke-dasharray:6 4`); g.tx(296, Y(L) + 3, T(L3('Bahn', '跑道', 'runway')), 9.5, 'start', COL.red, 700); if (s.hide) { g.line(X(vw(s)), 148, X(vw(s)), 18, 'stroke:var(--text);stroke-width:1;stroke-dasharray:3 3'); g.tx(X(vw(s)) + (vw(s) > 60 ? -14 : 14), 110, '?', 28, 'middle', COL.red, 700); return; }
    const k = (f, c) => { const q = []; for (let v = 40; v <= 80; v++) if (f(v) <= 3000) q.push([X(v), Y(f(v))]); g.path(q, `stroke:${c};stroke-width:2.4`); }; if (s.teil === 'kurz') { const [a, e] = grenze(L, b); if (a > e) g.rect(X(e), 18, X(a) - X(e), 130, `fill:${COL.red};opacity:0.25`); }
    k(weiter, COL.blue); k(v => halt(v, b), COL.gold); g.tx(X(47), Y(weiter(46)) - 7, T(L3('weiter', '继续', 'go on')), 10.5, 'start', COL.blue, 700); g.tx(X(51), Y(halt(50, b)) + 14, T(L3('anhalten', '停下', 'stop')), 10.5, 'start', COL.gold, 700);
    const v = vw(s); if (s.teil !== 'kurz') g.line(X(v), 148, X(v), 18, 'stroke:var(--text);stroke-width:1;stroke-dasharray:3 3'); [[weiter(v), COL.blue], [halt(v, b), COL.gold]].forEach(([d, c]) => { if (s.teil !== 'kurz' && d <= 3000) g.dot(X(v), Y(d), c, 4.5); });
  },
  build(s, k) {
    const X = d => -1.25 + d / 3000 * 2.6, L = La(s), v = vw(s), b = Br(s), nass = s.teil === 'nass' && s.b < 2; k.box(3.4, 0.04, 1.5, 0x7ca35e, 0.05, -0.017, 0.05); k.box(X(L) - X(0), 0.012, 0.34, nass ? 0x3c4854 : 0x70767b, (X(0) + X(L)) / 2, 0.002, -0.2); for (let d = 100; d < L - 50; d += 200) k.box(0.07, 0.004, 0.014, 0xffffff, X(d), 0.012, -0.2); k.box(0.02, 0.03, 0.34, 0xd32f2f, X(L), 0.01, -0.2);
    k.label(V(X(L), 0.03, -0.42), nz(L) + ' m'); const P = new THREE.Group(), q = o => { P.add(o); return o; }, R = (a, e, r, m) => q(k.rod(a, e, r, m)); k.dyn.add(P);
    R(V(-0.2, 0, 0), V(0.14, 0, 0), 0.032, 0xf4f6f8); const n = q(k.ball(0.032, 0xf4f6f8, 0.14, 0, 0)); n.scale.set(1.9, 1, 1); const tl = q(k.ball(0.032, 0xf4f6f8, -0.2, 0.004, 0)); tl.scale.set(2, 0.8, 0.8); [1, -1].forEach(z => { const f = q(k.box(0.07, 0.008, 0.25, 0xcfd6dc, -0.05, -0.008, z * 0.14)); f.rotation.y = z * 0.42; const h = q(k.box(0.04, 0.006, 0.09, 0xcfd6dc, -0.22, 0.01, z * 0.05)); h.rotation.y = z * 0.4; R(V(-0.05, -0.03, z * 0.11), V(0.03, -0.03, z * 0.11), 0.014, z > 0 ? 0xd84315 : 0x5c6b78); }); const fin = q(k.box(0.06, 0.1, 0.008, 0x1e66b0, -0.23, 0.06, 0)); fin.rotation.z = 0.35; [[0.1, 0], [-0.06, 0.04], [-0.06, -0.04]].forEach(([x, z]) => q(k.cyl(0.006, 0.03, 0x333333, x, -0.045, z, 8)));
    P.position.set(X(an(v)), 0.075, -0.2); k.label(V(X(an(v)), 0.17, -0.2), nz(v) + ' m/s');
    if (s.hide) { k.label(V(X(Math.min(2300, an(v) + 700)), 0.05, 0.28), '?'); return; }
    [[0.16, weiter(v), 0x2f6fae, L3('abgehoben', '离地', 'airborne')], [0.42, halt(v, b), 0xb8862b, L3('steht', '停住', 'stopped')]].forEach(([z, d, c, t]) => { k.rod(V(X(0), 0.01, z), V(X(Math.min(an(v), 3050)), 0.01, z), 0.008, 0x888888); k.rod(V(X(an(v)), 0.01, z), V(X(Math.min(d, 3080)), 0.01, z), 0.02, c); k.ball(0.035, d <= L ? 0x2e8a6e : 0xd32f2f, X(Math.min(d, 3080)), 0.03, z); k.label(V(X(Math.min(d, 2750)), 0.03, z + 0.03), T(t) + ' ' + nz(d, 0) + ' m'); });
  }
};
window.Sims = window.Sims || {};
window.Sims.startbahn3d = makeSim({ modell });
