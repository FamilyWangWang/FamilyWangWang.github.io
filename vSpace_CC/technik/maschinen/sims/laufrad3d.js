/* Bicycle wheel: tensioned spokes and freewheel – lesson TM-B09, built on mathe/idee/sims/kit3d.js (ES module).
   model: 32 spokes; a load F on the hub takes F / 4 from each of the four lowest spokes, the others keep their tension; a spoke cannot push (tension ≥ 0).
   freewheel: ring with 24 teeth in the hub (turns with the wheel, 120 rpm), three pawls on the cog side click together.
   keys teil 'last' (F 0 … 800 N, tension 1000 N) | 'spann' (T 200 … 1000 N, pothole 1200 N) | 'frei' (n cog −60 | 0 | 60 | 120 rpm)
   seen 'l:<F>' · 's:<T>' · 'f:<n>'. Registers window.Sims.laufrad3d(init). */
import { T, L3, V, COL, THREE, fill, nz, sg, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { gruppe, hinein } from '../../shared/teile.js';
const w = (...x) => s => x.includes(s.teil), N = 32, TIEF = i => i < 2 || i > N - 3, last = s => (s.teil === 'spann' ? 1200 : s.F), vor = s => (s.teil === 'spann' ? s.T : 1000);
const zug = (s, i) => Math.max(0, vor(s) - (TIEF(i) ? last(s) / 4 : 0)), klick = n => (120 - n) / 60 * 24;
const Z = 24, R1 = 0.42, R2 = 0.5, tief = a => { const u = ((a / (2 * Math.PI) * Z) % 1 + 1) % 1; return R2 - (R2 - R1) * u; };
const modell = {
  cam: [V(0.55, 1.1, 3.25), V(0, 0.83, 0)], schem: s => (s.teil === 'frei' ? L3('Drehzahlen', '转速', 'Rotation speeds') : L3('Zugkraft in jeder der 32 Speichen', '32 根辐条各自的拉力', 'Pull in each of the 32 spokes')), init: { teil: 'last', F: 0, T: 1000, n: 0 },
  ctl: {
    F: { t: 'sl', min: 0, max: 800, step: 200, fmt: v => nz(v) + ' N', label: L3('Last auf dem Rad', '车轮承受的重量', 'Load on the wheel'), vis: w('last') },
    T: { t: 'sl', min: 200, max: 1000, step: 200, fmt: v => nz(v) + ' N', label: L3('Spannung beim Einspeichen', '装配时的预紧力', 'Tension when built'), vis: w('spann') },
    n: { t: 'seg', label: L3('Ritzel (Umdrehungen je Minute)', '飞轮链轮（每分钟转数）', 'Cog (turns per minute)'), opts: [-60, 0, 60, 120].map(x => [x, sg(x)]), vis: w('frei') }
  },
  see: s => (s.hide ? [] : [s.teil === 'last' ? 'l:' + s.F : s.teil === 'spann' ? 's:' + s.T : 'f:' + s.n]),
  ro(s) {
    if (s.teil === 'frei') return s.n === 120 ? T(L3('Die Klinken greifen: Das Ritzel treibt das Rad an.', '棘爪卡住：链轮带动车轮。', 'The pawls grip: the cog drives the wheel.')) : fill(L3('Freilauf: {k} Klicks je Sekunde. Die Kette treibt nicht an.', '空转：每秒 {k} 下咔哒声。链条没有带动车轮。', 'Freewheel: {k} clicks per second. The chain does not drive.'), { k: nz(klick(s.n)) });
    const u = zug(s, 0); return u > 0 ? fill(L3('Unterste Speichen: {u} N. Alle anderen: {a} N.', '最下面的辐条：{u} N。其余：{a} N。', 'Lowest spokes: {u} N. All the others: {a} N.'), { u: nz(u), a: nz(vor(s)) }) : T(L3('Die untersten Speichen sind schlaff! Das Rad kann sich verziehen.', '最下面的辐条松了！车轮可能变形。', 'The lowest spokes are slack! The wheel can go out of true.'));
  },
  draw(s, g) {
    if (s.teil === 'frei') {
      const X = n => 130 + n * 1.35; g.line(X(0), 20, X(0), 140, 'stroke:var(--text);stroke-width:1.2'); [-60, 0, 60, 120].forEach(n => g.tx(X(n), 154, sg(n), 10)); g.tx(X(120), 170, T(L3('Umdrehungen je Minute', '转/分', 'turns per minute')), 10, 'end');
      [[L3('Rad', '车轮', 'Wheel'), 120, 34, COL.blue], [L3('Ritzel', '链轮', 'Cog'), s.n, 84, COL.gold]].forEach(([t, n, y, c]) => { g.rect(Math.min(X(0), X(n)), y, Math.abs(n) * 1.35, 30, 'fill:' + c); g.tx(60, y + 19, T(t), 11, 'end', 'var(--text)', 700); });
      if (s.hide) g.tx(310, 104, '?', 24, 'middle', COL.red, 700); return;
    }
    const Y = f => 140 - f * 0.105; [0, 400, 800, 1200].forEach(f => { g.line(34, Y(f), 332, Y(f), 'stroke:var(--line);stroke-width:.7'); g.tx(30, Y(f) + 3, nz(f), 9, 'end'); }); g.tx(34, 10, 'N', 9, 'start', 'var(--text)', 700);
    for (let j = 0; j < N; j++) { const i = (j + N / 2) % N, da = TIEF(i), f = s.hide && da ? vor(s) : zug(s, i); g.rect(37 + j * 9.2, Y(f), 7.4, 140 - Y(f), `fill:${da ? COL.red : COL.blue};opacity:${s.hide && da ? 0.25 : 0.9}`); }
    g.line(34, 140, 332, 140, 'stroke:var(--text);stroke-width:1.2'); if (s.hide) g.tx(37 + 16 * 9.2, 90, '?', 24, 'middle', COL.red, 700); g.tx(37 + 16 * 9.2, 156, T(L3('die vier untersten', '最下面四根', 'the four lowest')), 10, 'middle', COL.red, 700);
  },
  build(s, k) {
    k.box(2.6, 0.04, 1.2, 0xb98d5c, 0, 0.0, 0);
    if (s.teil === 'frei') {
      const G = gruppe(k, 0, 0.78, 0), K = gruppe(k, 0, 0.78, 0), sh = new THREE.Shape(), pts = []; for (let i = 0; i < Z; i++) { const a = 2 * Math.PI * i / Z; pts.push([a, R2], [a + 2 * Math.PI / Z * 0.995, R1]); } sh.absarc(0, 0, 0.62, 0, 2 * Math.PI, false); const h = new THREE.Path(); pts.reverse().forEach(([a, r], i) => h[i ? 'lineTo' : 'moveTo'](r * Math.cos(a), r * Math.sin(a))); h.closePath(); sh.holes.push(h);
      hinein(G, k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: false, curveSegments: 60 }), 0x2f6fae, 0, 0, -0.06), k.ball(0.03, 0xffffff, 0, 0.56, 0.06)); const c = k.cyl(0.3, 0.14, 0xc99a3c, 0, 0, 0, 40); c.rotation.x = Math.PI / 2; const a = k.cyl(0.05, 0.3, 0x3f464d, 0, 0, 0); a.rotation.x = Math.PI / 2; hinein(K, c, a, k.ball(0.025, 0xffffff, 0, 0.2, 0.07));
      const P = [0, 1, 2].map(() => { const o = k.box(1, 0.045, 0.1, 0xc44832, 0, 0, 0); K.add(o); return o; }); k.label(V(0.66, 1.25, 0), T(L3('Rad', '车轮', 'wheel'))); k.label(V(0, 0.84, 0.1), T(L3('Ritzel', '链轮', 'cog'))); if (s.hide) k.label(V(-0.66, 1.25, 0), '?');
      return { G, K, P, g: 0, c: 0 };
    }
    const y = 0.76, R = 0.64, F = last(s), ring = (r, d, m) => k.add(new THREE.TorusGeometry(r, d, 14, 80), m, 0, y, 0); ring(0.7, 0.035, 0x24282c); ring(R, 0.022, 0xc3cad0); const nabe = k.cyl(0.045, 0.18, 0x3f464d, 0, y, 0); nabe.rotation.x = Math.PI / 2;
    for (let i = 0; i < N; i++) { const a = (i + 0.5) * 2 * Math.PI / N, z = i % 2 ? 0.06 : -0.06, A = V(0.05 * Math.sin(a), y - 0.05 * Math.cos(a), z), B = V(R * Math.sin(a), y - R * Math.cos(a), 0), t = s.hide ? vor(s) : zug(s, i), da = TIEF(i);
      if (t <= 0) { k.tube([...Array(13)].map((_, j) => A.clone().lerp(B, j / 12).add(V(0.018 * Math.sin(j * 1.6), 0, 0.03 * Math.sin(j * Math.PI / 12)))), 0.005, 0xc44832); continue; } k.rod(A, B, 0.0035 + 0.0045 * t / 1000, da ? 0xc44832 : 0x2f6fae); }
    if (F) { k.arrow(V(0, y + 0.62, 0.16), V(0, y + 0.62 - 0.0005 * F, 0.16), 0.014, 0xe0a020); k.label(V(0.1, y + 0.4, 0.16), nz(F) + ' N'); } k.label(V(0.3, 0.3, 0.1), s.hide ? '?' : nz(zug(s, 0)) + ' N'); k.label(V(-0.45, y + 0.15, 0.05), nz(vor(s)) + ' N'); return null;
  },
  frame(s, dt, r) { if (s.teil !== 'frei') return; const d = Math.min(dt, 0.1) * 2 * Math.PI / 60 * 0.06; r.g -= 120 * d; r.c -= (s.hide ? 0 : s.n) * d; if (s.n === 120 && !s.hide) r.c = r.g - 0.02; r.G.rotation.z = r.g; r.K.rotation.z = r.c; r.P.forEach((o, i) => { const f = i * 2 * Math.PI / 3 + 0.3, q = tief(f + r.c - r.g) - 0.012, a = [0.3 * Math.cos(f + 0.55), 0.3 * Math.sin(f + 0.55)], b = [q * Math.cos(f), q * Math.sin(f)]; o.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0); o.scale.x = Math.hypot(b[0] - a[0], b[1] - a[1]); o.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); }); }
};
window.Sims = window.Sims || {};
window.Sims.laufrad3d = makeSim({ modell });
