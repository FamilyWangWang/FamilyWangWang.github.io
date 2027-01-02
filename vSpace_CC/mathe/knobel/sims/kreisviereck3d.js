/* Cyclic quadrilateral – lesson MK-C09, built on mathe/idee/sims/kit3d.js (ES module).
   keys E (positions of A B C D on a ring of 36 posts, rising), akt (chosen corner, -1 none), r 6 … 14 (distance of D from the centre in tenths of the radius; 10 = on the circle), mitte (radii shown)
   Tap a corner, then a post between its neighbours. Angles of the quadrilateral are whole multiples of 5° as long as r = 10.
   seen 'k:<α>:<β>' (r = 10; angles at A and B) · 'innen' · 'aussen' · 'mitte'. Registers window.Sims.kreisviereck3d(init). */
import { T, L3, V, COL, THREE, fill, makeSim } from '../../idee/sims/kit3d.js';
const NA = 'ABCD', FH = [0x2f6fae, 0xc44832, 0x2f6fae, 0xc44832], FA = [COL.blue, COL.red, COL.blue, COL.red], rad = s => i => (i === 3 ? s.r / 10 : 1), pt = (s, i) => { const a = s.E[i] * Math.PI / 18, r = rad(s)(i); return [r * Math.sin(a), -r * Math.cos(a)]; };
const winkel = s => { const P = [0, 1, 2, 3].map(i => pt(s, i)); return P.map((p, i) => { const a = P[(i + 3) % 4], b = P[(i + 1) % 4], u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]]; return Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)))) * 180 / Math.PI; }); };
const waehle = i => s => { s.akt = s.akt === i ? -1 : i; }, setze = n => s => { const i = s.akt; if (i < 0) return; const v = s.E[(i + 3) % 4], h = s.E[(i + 1) % 4], m = x => (x + 36) % 36, span = m(h - v), q = m(n - v); if (q > 0 && q < span) s.E = s.E.map((e, j) => (j === i ? n : e)); };
const grad = x => Math.round(x) + '°';
const modell = {
  cam: [V(0.05, 2.1, 1.8), V(0, 0.05, -0.08)], schem: L3('Vier Ecken auf dem Ring', '环上的四个顶点', 'Four corners on the ring'), hint: L3('Ecke antippen, dann einen Pfosten', '点一个顶点，再点一根柱子', 'Tap a corner, then a post'), init: { E: [2, 10, 19, 30], akt: -1, r: 10, mitte: false }, reset(s) { s.E = [2, 10, 19, 30]; s.akt = -1; s.r = 10; },
  ctl: { r: { t: 'sl', min: 6, max: 14, step: 1, label: L3('Ecke D: Abstand von der Mitte', '顶点 D 到圆心的距离', 'Corner D: distance from the centre'), fmt: x => (x === 10 ? T(L3('auf dem Kreis', '在圆上', 'on the circle')) : x < 10 ? T(L3('innen', '圆内', 'inside')) : T(L3('außen', '圆外', 'outside'))) }, mitte: { t: 'tog', label: L3('Radien zeigen', '显示半径', 'show the radii') } },
  see(s) { if (s.hide) return []; const w = winkel(s); return [s.r === 10 && `k:${Math.round(w[0])}:${Math.round(w[1])}`, s.r < 10 && 'innen', s.r > 10 && 'aussen', s.mitte && 'mitte'].filter(Boolean); },
  ro(s) { const w = winkel(s), q = w.map(x => Math.round(x)); return `A + C = ${q[0]}° + ${q[2]}° = ${Math.round(w[0] + w[2])}° · B + D = ${q[1]}° + ${q[3]}° = ${Math.round(w[1] + w[3])}°`; },
  draw(s, g) {
    const R = 62, X = ([x, y]) => [120 + x * R, 90 + y * R], P = [0, 1, 2, 3].map(i => X(pt(s, i))), w = winkel(s); g.s.el('circle', { cx: 120, cy: 90, r: R, style: 'fill:none;stroke:var(--muted);stroke-width:1.5' });
    for (let n = 0; n < 36; n++) { const a = n * Math.PI / 18, c = g.s.el('circle', { cx: 120 + R * Math.sin(a), cy: 90 - R * Math.cos(a), r: 5, style: 'fill:transparent' }); g.dot(120 + R * Math.sin(a), 90 - R * Math.cos(a), 'var(--muted)', 1.5); g.tap(c, setze(n), String(n)); }
    g.poly(P, 'fill:var(--accent, #2f6fae);fill-opacity:.14;stroke:var(--text);stroke-width:2;pointer-events:none'); if (s.mitte && !s.hide) P.forEach(p => g.line(120, 90, ...p, `stroke:${COL.gold};stroke-width:1.5`));
    P.forEach((p, i) => { const c = g.s.el('circle', { cx: p[0], cy: p[1], r: 9, style: `fill:${i === s.akt ? '#f2c230' : '#f4f1ea'};stroke:${FA[i]};stroke-width:2.5` }); g.tap(c, waehle(i), NA[i]); const t = g.tx(p[0], p[1] + 4, NA[i], 10, 'middle', '#22262b', 700); t.style.pointerEvents = 'none'; g.tx(252, 46 + i * 26, `${NA[i]}: ${s.hide ? '?' : grad(w[i])}`, 13, 'middle', FA[i], 700); });
  },
  build(s, k) {
    const q = 0.66, X = ([x, z], h = 0.12) => V(x * q, h, z * q); k.cyl(1.0, 0.05, 0xd9cfbd, 0, 0, 0, 48); const ring = k.add(new THREE.TorusGeometry(q, 0.008, 8, 72), 0x8a8f94, 0, 0.03, 0); ring.rotation.x = Math.PI / 2;
    for (let n = 0; n < 36; n++) { const a = n * Math.PI / 18, x = q * Math.sin(a), z = -q * Math.cos(a); k.tap(k.cyl(0.013, 0.09, 0x9c8f78, x, 0.07, z, 10), setze(n)); const f = k.cyl(0.05, 0.01, 0xe6ddca, x, 0.031, z, 16); k.tap(f, setze(n)); }
    const P = [0, 1, 2, 3].map(i => pt(s, i)); P.forEach((p, i) => { k.rod(X(p), X(P[(i + 1) % 4]), 0.014, 0x3b4046); const o = X(p); k.tap(k.cyl(0.04, 0.16, i === s.akt ? 0xf2c230 : FH[i], o.x, 0.1, o.z), waehle(i)); k.label(V(o.x, 0.2, o.z), NA[i]); if (s.mitte && !s.hide) k.rod(V(0, 0.08, 0), X(p, 0.08), 0.008, 0xe0a030); }); if (s.mitte) k.ball(0.025, 0x22262b, 0, 0.08, 0);
    if (!s.hide) { P.forEach((p, i) => { const a = P[(i + 3) % 4], b = P[(i + 1) % 4], u = V(a[0] - p[0], 0, a[1] - p[1]).normalize(), v = V(b[0] - p[0], 0, b[1] - p[1]).normalize(), sh = [X(p, 0.125)]; for (let j = 0; j <= 14; j++) { const d = u.clone().multiplyScalar(1 - j / 14).addScaledVector(v, j / 14); if (d.length() < 1e-3) continue; sh.push(X(p, 0.125).addScaledVector(d.normalize(), 0.17)); } const pos = []; for (let j = 1; j < sh.length - 1; j++) pos.push(...sh[0].toArray(), ...sh[j].toArray(), ...sh[j + 1].toArray()); const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.computeVertexNormals(); k.add(G, k.mat(FH[i], { side: THREE.DoubleSide }), 0, 0, 0); }); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.kreisviereck3d = makeSim({ modell });
